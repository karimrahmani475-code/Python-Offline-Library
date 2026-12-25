"""آزمون‌های خودکار بک‌اند کتابخانه؛ فقط از کتابخانه استاندارد Python استفاده می‌کنند."""

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi import HTTPException

from backend import main as backend


class BackendApiFunctionTests(unittest.TestCase):
    """آزمون توابع API با یک پایگاه داده موقت و جدا از اطلاعات واقعی."""

    def setUp(self):
        # برای هر آزمون یک دیتابیس تازه می‌سازیم تا داده‌ها با هم تداخل نکنند.
        self.temp_dir = tempfile.TemporaryDirectory()
        self.database_path = Path(self.temp_dir.name) / "test-library.db"
        self.db_patch = patch.object(backend, "DB_PATH", self.database_path)
        self.db_patch.start()
        backend.initialize_database()

        # ایجاد یک پروفایل آزمایشی؛ شناسه نخست باید ۱۰۱ باشد.
        self.student = backend.create_student(
            backend.StudentCreate(full_name="کاربر آزمایشی")
        )
        self.student_id = self.student["id"]

    def tearDown(self):
        # مقدار DB_PATH را به حالت اصلی برمی‌گردانیم و پوشه موقت را پاک می‌کنیم.
        self.db_patch.stop()
        self.temp_dir.cleanup()

    def test_create_student_assigns_id_101(self):
        """ثبت اولین دانشجو باید شناسه ۱۰۱ بسازد."""
        self.assertEqual(self.student_id, 101)

    def test_get_student_returns_saved_name(self):
        """پروفایل ثبت‌شده باید قابل بازیابی باشد."""
        result = backend.get_student(self.student_id)
        self.assertEqual(result["full_name"], "کاربر آزمایشی")

    def test_quiz_result_updates_progress(self):
        """نتیجه آزمون باید هم در تاریخچه و هم در پیشرفت ثبت شود."""
        result = backend.save_quiz_result(
            self.student_id,
            backend.QuizResult(lesson_id=1, score=85),
        )
        progress = backend.get_progress(self.student_id)

        self.assertTrue(result["passed"])
        self.assertEqual(progress["lessons"][0]["best_score"], 85)
        self.assertEqual(progress["lessons"][0]["completed"], 1)

    def test_failed_quiz_does_not_mark_lesson_complete(self):
        """نمره کمتر از ۷۰ نباید درس را تکمیل‌شده علامت بزند."""
        backend.save_quiz_result(
            self.student_id,
            backend.QuizResult(lesson_id=2, score=60),
        )
        progress = backend.get_progress(self.student_id)
        self.assertEqual(progress["lessons"][0]["completed"], 0)

    def test_settings_are_saved_and_loaded(self):
        """تنظیمات باید پس از ذخیره از SQLite دوباره خوانده شوند."""
        payload = backend.SettingsPayload(theme="dark", accent="teal")
        backend.save_settings(self.student_id, payload)
        result = backend.get_settings(self.student_id)

        self.assertEqual(result["theme"], "dark")
        self.assertEqual(result["accent"], "teal")

    def test_progress_sync_removes_duplicate_lesson_ids(self):
        """همگام‌سازی باید شناسه‌های تکراری را یک بار ثبت کند."""
        result = backend.sync_local_progress(
            self.student_id,
            backend.ProgressSyncPayload(lesson_ids=[1, 1, 2]),
        )
        progress = backend.get_progress(self.student_id)

        self.assertEqual(result["synced"], 2)
        self.assertEqual(len(progress["lessons"]), 2)

    def test_unknown_student_returns_404(self):
        """درخواست برای شناسه ناموجود باید خطای ۴۰۴ بدهد."""
        with self.assertRaises(HTTPException) as error:
            backend.get_student(999999)
        self.assertEqual(error.exception.status_code, 404)

    def test_unsupported_photo_format_is_rejected(self):
        """نوع تصویر ناشناخته نباید پذیرفته شود."""
        with self.assertRaises(HTTPException) as error:
            backend.validate_photo("data:image/svg+xml;base64,AAAA")
        self.assertEqual(error.exception.status_code, 422)


if __name__ == "__main__":
    # امکان اجرای مستقیم همین فایل نیز وجود دارد.
    unittest.main()
