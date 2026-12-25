from __future__ import annotations

import json
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

# ------------------------------------------------------------
# ۱) مسیرهای پروژه و محل ذخیره داده‌های محلی
# ------------------------------------------------------------
ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = Path(__file__).resolve().parent / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = DATA_DIR / "library.db"

# ------------------------------------------------------------
# ۲) ساخت برنامه اصلی FastAPI
# ------------------------------------------------------------
app = FastAPI(
    title="Python Offline Library API",
    version="1.0.0",
    description="Local API for student profiles, learning progress, quiz results and settings.",
)


# ------------------------------------------------------------
# ۳) مدیریت اتصال پایگاه داده و تراکنش‌ها
# ------------------------------------------------------------
@contextmanager
def db_connection():
    connection = sqlite3.connect(DB_PATH, timeout=15)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


# ساخت جدول‌ها در اولین اجرا؛ IF NOT EXISTS داده قبلی را حفظ می‌کند.
def initialize_database() -> None:
    with db_connection() as db:
        db.executescript(
            """
            PRAGMA foreign_keys = ON;

            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY,
                full_name TEXT NOT NULL,
                display_name TEXT NOT NULL DEFAULT '',
                education TEXT NOT NULL DEFAULT 'مبتدی',
                goal TEXT NOT NULL DEFAULT '',
                photo_data TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS lesson_progress (
                student_id INTEGER NOT NULL,
                lesson_id INTEGER NOT NULL,
                best_score INTEGER NOT NULL DEFAULT 0,
                completed INTEGER NOT NULL DEFAULT 0,
                attempts INTEGER NOT NULL DEFAULT 0,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (student_id, lesson_id),
                FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS quiz_attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id INTEGER NOT NULL,
                lesson_id INTEGER NOT NULL,
                score INTEGER NOT NULL,
                passed INTEGER NOT NULL,
                attempted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS student_settings (
                student_id INTEGER PRIMARY KEY,
                settings_json TEXT NOT NULL,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
            );
            """
        )
                    # اگر دیتابیس از نسخه قدیمی باشد، ستون عکس را بدون حذف داده‌های قبلی اضافه کن.
        columns = {row["name"] for row in db.execute("PRAGMA table_info(students)").fetchall()}
        if "photo_data" not in columns:
            db.execute("ALTER TABLE students ADD COLUMN photo_data TEXT NOT NULL DEFAULT ''")


@app.on_event("startup")
def on_startup() -> None:
    initialize_database()


# ------------------------------------------------------------
# ۴) مدل‌های ورودی و اعتبارسنجی داده‌ها
# ------------------------------------------------------------
class StudentCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    display_name: str = Field(default="", max_length=60)
    education: Literal["مبتدی", "آشنایی ابتدایی با پایتون", "متوسط"] = "مبتدی"
    goal: str = Field(default="", max_length=500)
    photo: str = Field(default="", max_length=1_400_000)


class StudentUpdate(StudentCreate):
    pass


class QuizResult(BaseModel):
    lesson_id: int = Field(ge=1, le=100)
    score: int = Field(ge=0, le=100)


class SettingsPayload(BaseModel):
    theme: Literal["light", "dark", "system"] = "light"
    accent: Literal["purple", "blue", "teal", "green"] = "purple"
    fontSize: Literal["normal", "large", "larger"] = "normal"
    comfort: bool = False
    reduceMotion: bool = False

class ProgressSyncPayload(BaseModel):
    lesson_ids: list[int] = Field(default_factory=list)


# ------------------------------------------------------------
# ۵) توابع کمکی برای دسترسی و اعتبارسنجی
# ------------------------------------------------------------
def student_or_404(db: sqlite3.Connection, student_id: int) -> sqlite3.Row:
    row = db.execute("SELECT * FROM students WHERE id = ?", (student_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Student profile was not found.")
    return row


def serialize_student(row: sqlite3.Row) -> dict:
    data = dict(row)
    data["photo"] = data.pop("photo_data", "")
    return data


def validate_photo(photo: str) -> None:
    if photo and not any(
        photo.startswith(f"data:image/{kind};base64,")
        for kind in ("jpeg", "png", "webp", "gif")
    ):
        raise HTTPException(status_code=422, detail="Unsupported profile photo format.")


# ------------------------------------------------------------
# ۶) مسیرهای API مربوط به سلامت سرویس و پروفایل دانشجو
# ------------------------------------------------------------
@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Python Offline Library API", "database": "SQLite"}


@app.post("/api/students", status_code=201)
def create_student(payload: StudentCreate):
    full_name = payload.full_name.strip()
    if len(full_name) < 2:
        raise HTTPException(status_code=422, detail="نام و تخلص باید حداقل دو حرف داشته باشد.")
    validate_photo(payload.photo)

    with db_connection() as db:
            # قفل نوشتن را زودتر می‌گیریم تا دو ثبت هم‌زمان شناسه یکسان نسازند.
        db.execute("BEGIN IMMEDIATE")
        last_id = db.execute("SELECT COALESCE(MAX(id), 100) AS last_id FROM students").fetchone()["last_id"]
        student_id = max(100, int(last_id)) + 1
        db.execute(
            """INSERT INTO students (id, full_name, display_name, education, goal, photo_data)
               VALUES (?, ?, ?, ?, ?, ?)""",
            (student_id, full_name, payload.display_name.strip(), payload.education, payload.goal.strip(), payload.photo),
        )
        row = db.execute("SELECT * FROM students WHERE id = ?", (student_id,)).fetchone()
        return serialize_student(row)


@app.get("/api/students/{student_id}")
def get_student(student_id: int):
    with db_connection() as db:
        return serialize_student(student_or_404(db, student_id))


@app.put("/api/students/{student_id}")
def update_student(student_id: int, payload: StudentUpdate):
    full_name = payload.full_name.strip()
    if len(full_name) < 2:
        raise HTTPException(status_code=422, detail="نام و تخلص باید حداقل دو حرف داشته باشد.")
    validate_photo(payload.photo)
    with db_connection() as db:
        student_or_404(db, student_id)
        db.execute(
            """UPDATE students
               SET full_name = ?, display_name = ?, education = ?, goal = ?, photo_data = ?,
                   updated_at = CURRENT_TIMESTAMP
               WHERE id = ?""",
            (full_name, payload.display_name.strip(), payload.education, payload.goal.strip(), payload.photo, student_id),
        )
        return serialize_student(student_or_404(db, student_id))


# ------------------------------------------------------------
# ۷) مسیرهای آزمون، پیشرفت و تاریخچه یادگیری
# ------------------------------------------------------------
@app.post("/api/students/{student_id}/quiz")
def save_quiz_result(student_id: int, payload: QuizResult):
    passed = payload.score >= 70
    with db_connection() as db:
        student_or_404(db, student_id)
        db.execute(
            "INSERT INTO quiz_attempts (student_id, lesson_id, score, passed) VALUES (?, ?, ?, ?)",
            (student_id, payload.lesson_id, payload.score, int(passed)),
        )
        db.execute(
            """INSERT INTO lesson_progress
               (student_id, lesson_id, best_score, completed, attempts)
               VALUES (?, ?, ?, ?, 1)
               ON CONFLICT(student_id, lesson_id) DO UPDATE SET
                 best_score = MAX(best_score, excluded.best_score),
                 completed = MAX(completed, excluded.completed),
                 attempts = attempts + 1,
                 updated_at = CURRENT_TIMESTAMP""",
            (student_id, payload.lesson_id, payload.score, int(passed)),
        )
        return {
            "student_id": student_id,
            "lesson_id": payload.lesson_id,
            "score": payload.score,
            "passed": passed,
            "minimum_score": 70,
        }


@app.delete("/api/students/{student_id}/progress")
def reset_progress(student_id: int):
    """پیشرفت درس‌ها و تاریخچه آزمون این دانشجو را پاک می‌کند."""
    with db_connection() as db:
        student_or_404(db, student_id)
        db.execute("DELETE FROM lesson_progress WHERE student_id = ?", (student_id,))
        db.execute("DELETE FROM quiz_attempts WHERE student_id = ?", (student_id,))
    return {"student_id": student_id, "reset": True}


@app.get("/api/students/{student_id}/progress")
def get_progress(student_id: int):
    with db_connection() as db:
        student_or_404(db, student_id)
        rows = db.execute(
            """SELECT lesson_id, best_score, completed, attempts, updated_at
               FROM lesson_progress WHERE student_id = ? ORDER BY lesson_id""",
            (student_id,),
        ).fetchall()
        return {"student_id": student_id, "lessons": [dict(row) for row in rows]}


@app.post("/api/students/{student_id}/progress/sync")
def sync_local_progress(student_id: int, payload: ProgressSyncPayload):
    if len(payload.lesson_ids) > 95:
        raise HTTPException(status_code=422, detail="At most 95 lesson IDs may be synchronized.")
    lesson_ids = sorted(set(payload.lesson_ids))
    if any(lesson_id < 1 or lesson_id > 95 for lesson_id in lesson_ids):
        raise HTTPException(status_code=422, detail="Lesson IDs must be between 1 and 95.")

    with db_connection() as db:
        student_or_404(db, student_id)
        for lesson_id in lesson_ids:
            db.execute(
                """INSERT INTO lesson_progress
                   (student_id, lesson_id, best_score, completed, attempts)
                   VALUES (?, ?, 0, 1, 0)
                   ON CONFLICT(student_id, lesson_id) DO UPDATE SET
                     completed = MAX(completed, 1),
                     updated_at = CURRENT_TIMESTAMP""",
                (student_id, lesson_id),
            )
    return {"student_id": student_id, "synced": len(lesson_ids)}


@app.get("/api/students/{student_id}/quiz-history")
def get_quiz_history(student_id: int):
    with db_connection() as db:
        student_or_404(db, student_id)
        rows = db.execute(
            """SELECT lesson_id, score, passed, attempted_at
               FROM quiz_attempts WHERE student_id = ?
               ORDER BY attempted_at DESC, id DESC""",
            (student_id,),
        ).fetchall()
        return {"student_id": student_id, "attempts": [dict(row) for row in rows]}


# ------------------------------------------------------------
# ۸) مسیرهای تنظیمات دانشجو
# ------------------------------------------------------------
@app.get("/api/students/{student_id}/settings")
def get_settings(student_id: int):
    with db_connection() as db:
        student_or_404(db, student_id)
        row = db.execute(
            "SELECT settings_json FROM student_settings WHERE student_id = ?",
            (student_id,),
        ).fetchone()
        if row is None:
            return {"theme": "light", "accent": "purple", "fontSize": "normal",
                    "comfort": False, "reduceMotion": False}
        return json.loads(row["settings_json"])


@app.put("/api/students/{student_id}/settings")
def save_settings(student_id: int, payload: SettingsPayload):
    data = payload.model_dump() if hasattr(payload, "model_dump") else payload.dict()
    with db_connection() as db:
        student_or_404(db, student_id)
        db.execute(
            """INSERT INTO student_settings (student_id, settings_json)
               VALUES (?, ?)
               ON CONFLICT(student_id) DO UPDATE SET
                 settings_json = excluded.settings_json,
                 updated_at = CURRENT_TIMESTAMP""",
            (student_id, json.dumps(data, ensure_ascii=False)),
        )
    return {"saved": True, "settings": data}


# ------------------------------------------------------------
# ۹) نمایش رابط وب و انتشار کنترل‌شده فایل‌های ایستا
# ------------------------------------------------------------
@app.get("/")
def home():
    return FileResponse(ROOT / "index.html")


@app.get("/PROJECT_ROADMAP.md")
def project_roadmap():
    return FileResponse(ROOT / "PROJECT_ROADMAP.md", media_type="text/markdown; charset=utf-8")


@app.get("/WINTER_60_DAY_PLAN_FA.md")
def winter_plan():
    return FileResponse(ROOT / "WINTER_60_DAY_PLAN_FA.md", media_type="text/markdown; charset=utf-8")


@app.get("/PROJECTS_10000_ROADMAP_FA.md")
def projects_10000_roadmap():
    return FileResponse(ROOT / "PROJECTS_10000_ROADMAP_FA.md", media_type="text/markdown; charset=utf-8")


# فقط فایل‌های رابط کاربری و راهنماهای پروژه را منتشر کن؛ پوشه backend و دیتابیس نباید عمومی شوند.
app.mount("/assets", StaticFiles(directory=ROOT / "assets"), name="assets")
app.mount("/projects", StaticFiles(directory=ROOT / "projects", html=False), name="projects")
