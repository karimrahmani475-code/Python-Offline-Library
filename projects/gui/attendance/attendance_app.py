"""
سیستم حاضری دیجیتالی کارمندان
نسخه آموزشی دسکتاپ با Tkinter و SQLite
اجرا: python attendance_app.py
"""

import csv
import sqlite3
from contextlib import contextmanager
import tkinter as tk
from datetime import datetime, date
from pathlib import Path
from tkinter import ttk, messagebox, filedialog

APP_DIR = Path(__file__).resolve().parent
DATA_DIR = APP_DIR / "data"
DATA_DIR.mkdir(exist_ok=True)
DB_PATH = DATA_DIR / "attendance.db"



# کلاس اصلی برنامه؛ پنجره‌ها، رویدادها و جریان کلی حاضری را مدیریت می‌کند.
class AttendanceApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("سیستم حاضری دیجیتالی کارمندان | حالت آفلاین")
        self.geometry("1120x720")
        self.minsize(900, 600)
        self.configure(bg="#f3f6fb")
        self._configure_style()
        self._create_database()
        self._build_interface()
        self.refresh_employees()
        self.refresh_attendance()

    # تنظیم ظاهر جدول‌ها، برچسب‌ها و دکمه‌های رابط گرافیکی.
    def _configure_style(self):
        style = ttk.Style(self)
        try:
            style.theme_use("clam")
        except tk.TclError:
            pass
        style.configure("Treeview", rowheight=30, font=("Tahoma", 9))
        style.configure("Treeview.Heading", font=("Tahoma", 9, "bold"))
        style.configure("TButton", font=("Tahoma", 9), padding=7)
        style.configure("TLabel", font=("Tahoma", 9))
        style.configure("Title.TLabel", font=("Tahoma", 18, "bold"), foreground="#17324d")
        style.configure("Card.TLabelframe", padding=12)
        style.configure("Card.TLabelframe.Label", font=("Tahoma", 10, "bold"))

    # اتصال امن و کوتاه‌مدت به SQLite؛ در خطا تراکنش بازگردانده می‌شود.
    @contextmanager
    def _connect(self):
        connection = sqlite3.connect(DB_PATH)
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

    # ساخت جدول‌های کارمندان و حاضری در اولین اجرا.
    def _create_database(self):
        with self._connect() as db:
            db.execute("""
                CREATE TABLE IF NOT EXISTS employees (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    employee_code TEXT NOT NULL UNIQUE,
                    full_name TEXT NOT NULL,
                    department TEXT NOT NULL,
                    active INTEGER NOT NULL DEFAULT 1
                )
            """)
            db.execute("""
                CREATE TABLE IF NOT EXISTS attendance (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    employee_id INTEGER NOT NULL,
                    work_date TEXT NOT NULL,
                    check_in TEXT,
                    check_out TEXT,
                    FOREIGN KEY(employee_id) REFERENCES employees(id),
                    UNIQUE(employee_id, work_date)
                )
            """)
            db.execute("""
                CREATE TABLE IF NOT EXISTS leaves (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    employee_id INTEGER NOT NULL,
                    leave_type TEXT NOT NULL,
                    start_date TEXT NOT NULL,
                    end_date TEXT NOT NULL,
                    reason TEXT NOT NULL DEFAULT '',
                    created_at TEXT NOT NULL,
                    FOREIGN KEY(employee_id) REFERENCES employees(id)
                )
            """)

    # چیدن اجزای رابط: فرم کارمند، دکمه‌ها و جدول‌های اطلاعات.
    def _build_interface(self):
        header = tk.Frame(self, bg="#17324d", padx=22, pady=18)
        header.pack(fill="x")
        tk.Label(
            header, text="سیستم حاضری دیجیتالی",
            bg="#17324d", fg="white", font=("Tahoma", 18, "bold")
        ).pack(anchor="e")
        tk.Label(
            header, text="حالت آفلاین • اطلاعات روی همین رایانه • بدون نیاز به اینترنت",
            bg="#17324d", fg="#d8e7f5", font=("Tahoma", 9)
        ).pack(anchor="e", pady=(5, 0))

        body = ttk.Frame(self, padding=14)
        body.pack(fill="both", expand=True)

        employee_box = ttk.LabelFrame(body, text="ثبت کارمند جدید", style="Card.TLabelframe")
        employee_box.pack(fill="x", pady=(0, 12))

        self.code_var = tk.StringVar()
        self.name_var = tk.StringVar()
        self.department_var = tk.StringVar()

        fields = ttk.Frame(employee_box)
        fields.pack(fill="x")
        self._add_field(fields, "کد کارمند", self.code_var, 0)
        self._add_field(fields, "نام کامل", self.name_var, 1)
        self._add_field(fields, "بخش / اداره", self.department_var, 2)
        ttk.Button(fields, text="افزودن کارمند", command=self.add_employee).grid(
            row=0, column=3, padx=6, pady=4, sticky="ew"
        )
        for col in range(4):
            fields.columnconfigure(col, weight=1)

        action_row = ttk.Frame(body)
        action_row.pack(fill="x", pady=(0, 10))
        ttk.Button(action_row, text="ثبت ورود", command=self.mark_check_in).pack(side="right", padx=4)
        ttk.Button(action_row, text="ثبت خروج", command=self.mark_check_out).pack(side="right", padx=4)
        ttk.Button(action_row, text="ثبت چهره کارمند", command=self.enroll_face).pack(side="right", padx=4)
        ttk.Button(action_row, text="حذف الگوی چهره", command=self.delete_face).pack(side="right", padx=4)
        ttk.Button(action_row, text="ورود با چهره", command=lambda: self.verify_and_mark("in")).pack(side="right", padx=4)
        ttk.Button(action_row, text="خروج با چهره", command=lambda: self.verify_and_mark("out")).pack(side="right", padx=4)
        ttk.Button(action_row, text="به‌روزرسانی", command=self.refresh_all).pack(side="right", padx=4)
        ttk.Button(action_row, text="خروجی CSV", command=self.export_csv).pack(side="left", padx=4)
        ttk.Button(action_row, text="گزارش روزانه / ماهانه", command=self.show_report).pack(side="left", padx=4)
        ttk.Button(action_row, text="مدیریت مرخصی", command=self.manage_leaves).pack(side="left", padx=4)

        split = ttk.Panedwindow(body, orient="horizontal")
        split.pack(fill="both", expand=True)

        employee_panel = ttk.LabelFrame(split, text="فهرست کارمندان", style="Card.TLabelframe")
        attendance_panel = ttk.LabelFrame(split, text="حاضری امروز", style="Card.TLabelframe")
        split.add(employee_panel, weight=1)
        split.add(attendance_panel, weight=2)

        self.employee_tree = self._make_tree(
            employee_panel,
            ("code", "name", "department"),
            ("کد", "نام کارمند", "بخش"),
            (90, 170, 120)
        )
        self.attendance_tree = self._make_tree(
            attendance_panel,
            ("code", "name", "check_in", "check_out", "status"),
            ("کد", "نام", "زمان ورود", "زمان خروج", "وضعیت"),
            (75, 145, 100, 100, 90)
        )

        footer = ttk.Label(
            body,
            text=f"تاریخ امروز: {date.today().isoformat()}  |  اطلاعات به‌صورت محلی در SQLite ذخیره می‌شود.",
            foreground="#60758a"
        )
        footer.pack(anchor="e", pady=(9, 0))

    def _add_field(self, parent, label, variable, column):
        frame = ttk.Frame(parent)
        frame.grid(row=0, column=column, padx=5, sticky="ew")
        ttk.Label(frame, text=label).pack(anchor="e")
        ttk.Entry(frame, textvariable=variable, justify="right").pack(fill="x", pady=(4, 0))

    def _make_tree(self, parent, columns, headings, widths):
        wrapper = ttk.Frame(parent)
        wrapper.pack(fill="both", expand=True)
        tree = ttk.Treeview(wrapper, columns=columns, show="headings", height=12)
        for col, heading, width in zip(columns, headings, widths):
            tree.heading(col, text=heading, anchor="center")
            tree.column(col, width=width, minwidth=60, anchor="center")
        y_scroll = ttk.Scrollbar(wrapper, orient="vertical", command=tree.yview)
        tree.configure(yscrollcommand=y_scroll.set)
        tree.pack(side="left", fill="both", expand=True)
        y_scroll.pack(side="right", fill="y")
        return tree

    # اعتبارسنجی فرم و ثبت کارمند با پرس‌وجوی پارامتری SQL.
    def add_employee(self):
        code = self.code_var.get().strip()
        name = self.name_var.get().strip()
        department = self.department_var.get().strip()
        if not code or not name or not department:
            messagebox.showwarning("اطلاعات ناقص", "کد، نام و بخش کارمند را وارد کن.")
            return
        try:
            with self._connect() as db:
                db.execute(
                    "INSERT INTO employees (employee_code, full_name, department) VALUES (?, ?, ?)",
                    (code, name, department)
                )
        except sqlite3.IntegrityError:
            messagebox.showerror("کد تکراری", "این کد کارمند قبلاً ثبت شده است.")
            return
        self.code_var.set("")
        self.name_var.set("")
        self.department_var.set("")
        self.refresh_employees()
        messagebox.showinfo("ثبت شد", "کارمند با موفقیت اضافه شد.")

    # خواندن کد کارمند انتخاب‌شده از جدول؛ بدون انتخاب ادامه نمی‌دهیم.
    def _selected_employee(self):
        selected = self.employee_tree.selection()
        if not selected:
            messagebox.showwarning("انتخاب کارمند", "ابتدا یک کارمند را از فهرست انتخاب کن.")
            return None
        values = self.employee_tree.item(selected[0], "values")
        return values[0]

    # منطق مشترک ثبت ورود/خروج؛ از ثبت دوباره در همان روز جلوگیری می‌کند.
    def _mark_attendance(self, action):
        code = self._selected_employee()
        if code is None:
            return
        now = datetime.now()
        today = now.date().isoformat()
        clock = now.strftime("%H:%M:%S")

        with self._connect() as db:
            employee = db.execute(
                "SELECT id FROM employees WHERE employee_code = ? AND active = 1",
                (code,)
            ).fetchone()
            if employee is None:
                messagebox.showerror("کارمند پیدا نشد", "این کارمند فعال نیست یا وجود ندارد.")
                return

            record = db.execute(
                "SELECT id, check_in, check_out FROM attendance WHERE employee_id = ? AND work_date = ?",
                (employee["id"], today)
            ).fetchone()

            if action == "in":
                if record and record["check_in"]:
                    messagebox.showwarning("ورود تکراری", "ورود امروز قبلاً ثبت شده است.")
                    return
                if record:
                    db.execute("UPDATE attendance SET check_in = ? WHERE id = ?", (clock, record["id"]))
                else:
                    db.execute(
                        "INSERT INTO attendance (employee_id, work_date, check_in) VALUES (?, ?, ?)",
                        (employee["id"], today, clock)
                    )
                message = f"زمان ورود {clock} ثبت شد."
            else:
                if not record or not record["check_in"]:
                    messagebox.showwarning("ورود ثبت نشده", "ابتدا باید ورود این کارمند ثبت شود.")
                    return
                if record["check_out"]:
                    messagebox.showwarning("خروج تکراری", "خروج امروز قبلاً ثبت شده است.")
                    return
                db.execute("UPDATE attendance SET check_out = ? WHERE id = ?", (clock, record["id"]))
                message = f"زمان خروج {clock} ثبت شد."

        self.refresh_attendance()
        messagebox.showinfo("ثبت حاضری", message)

    # ثبت الگوی چهره فقط پس از گرفتن تأیید صریح کارمند.
    def enroll_face(self):
        code = self._selected_employee()
        if code is None:
            return
        if not messagebox.askyesno(
            "رضایت ثبت چهره",
            "ثبت الگوی بیومتریک چهره فقط با رضایت آگاهانه کارمند مجاز است. "
            "الگو روی همین رایانه ذخیره می‌شود و عکس خام نگهداری نمی‌شود. "
            "کارمند می‌تواند هر زمان درخواست حذف کند. آیا رضایت داده است؟"
        ):
            return
        try:
            from face_auth import enroll_employee
            enroll_employee(code)
            messagebox.showinfo("ثبت چهره", "الگوی چهره ثبت شد. عکس خام ذخیره نشده است.")
        except ImportError:
            messagebox.showerror("کتابخانه موجود نیست", "ابتدا وابستگی‌های اختیاری OpenCV را نصب کن.")
        except Exception as exc:
            messagebox.showerror("ثبت چهره ناموفق", str(exc))

    # حذف الگوی بیومتریک محلی به درخواست کارمند.
    def delete_face(self):
        code = self._selected_employee()
        if code is None:
            return
        if not messagebox.askyesno("حذف الگوی چهره", "الگوی بیومتریک این کارمند از این رایانه حذف شود؟"):
            return
        try:
            from face_auth import delete_employee
            deleted = delete_employee(code)
            messagebox.showinfo("حذف الگو", "الگو حذف شد." if deleted else "برای این کارمند الگویی ثبت نشده بود.")
        except Exception as exc:
            messagebox.showerror("خطا", str(exc))

    # ابتدا تأیید یک‌به‌یک چهره؛ سپس فراخوانی منطق عادی ورود یا خروج.
    def verify_and_mark(self, action):
        code = self._selected_employee()
        if code is None:
            return
        try:
            from face_auth import verify_employee
            if not verify_employee(code):
                messagebox.showwarning("تأیید نشد", "چهره با الگوی ثبت‌شده تطبیق نداشت.")
                return
            self._mark_attendance(action)
        except ImportError:
            messagebox.showerror("کتابخانه موجود نیست", "ابتدا وابستگی‌های اختیاری OpenCV را نصب کن.")
        except Exception as exc:
            messagebox.showerror("خطای دوربین یا تشخیص", str(exc))

    def mark_check_in(self):
        self._mark_attendance("in")

    def mark_check_out(self):
        self._mark_attendance("out")

    # تازه‌سازی فهرست کارمندان فعال در جدول رابط.
    def refresh_employees(self):
        for item in self.employee_tree.get_children():
            self.employee_tree.delete(item)
        with self._connect() as db:
            rows = db.execute(
                "SELECT employee_code, full_name, department FROM employees WHERE active = 1 ORDER BY full_name"
            ).fetchall()
        for row in rows:
            self.employee_tree.insert("", "end", values=(row["employee_code"], row["full_name"], row["department"]))

    # نمایش رکوردهای حاضری مربوط به تاریخ امروز.
    def refresh_attendance(self):
        for item in self.attendance_tree.get_children():
            self.attendance_tree.delete(item)
        today = date.today().isoformat()
        with self._connect() as db:
            rows = db.execute("""
                SELECT e.employee_code, e.full_name, a.check_in, a.check_out
                FROM attendance a
                JOIN employees e ON e.id = a.employee_id
                WHERE a.work_date = ?
                ORDER BY e.full_name
            """, (today,)).fetchall()
        for row in rows:
            status = "حاضر" if row["check_in"] else "ثبت نشده"
            self.attendance_tree.insert(
                "", "end",
                values=(row["employee_code"], row["full_name"], row["check_in"] or "—",
                        row["check_out"] or "—", status)
            )

    def refresh_all(self):
        self.refresh_employees()
        self.refresh_attendance()

    # نمایش گزارش در بازه زمانی انتخاب‌شده؛ داده‌ها فقط از SQLite محلی خوانده می‌شوند.
    def show_report(self):
        dialog = tk.Toplevel(self)
        dialog.title("گزارش روزانه و ماهانه حاضری")
        dialog.geometry("980x620")
        dialog.minsize(760, 480)
        dialog.transient(self)

        filters = ttk.LabelFrame(dialog, text="بازه گزارش (YYYY-MM-DD)", padding=12)
        filters.pack(fill="x", padx=14, pady=12)
        start_var = tk.StringVar(value=date.today().replace(day=1).isoformat())
        end_var = tk.StringVar(value=date.today().isoformat())
        ttk.Label(filters, text="از تاریخ").pack(side="right", padx=(6, 3))
        ttk.Entry(filters, textvariable=start_var, width=14, justify="center").pack(side="right", padx=5)
        ttk.Label(filters, text="تا تاریخ").pack(side="right", padx=(12, 3))
        ttk.Entry(filters, textvariable=end_var, width=14, justify="center").pack(side="right", padx=5)

        summary_var = tk.StringVar(value="برای مشاهده گزارش، بازه زمانی را انتخاب کن.")
        ttk.Label(dialog, textvariable=summary_var, padding=8).pack(fill="x", padx=14)

        columns = ("code", "name", "department", "day", "in", "out")
        headings = ("کد کارمند", "نام", "بخش", "تاریخ", "ورود", "خروج")
        table_wrap = ttk.Frame(dialog, padding=(14, 0, 14, 8))
        table_wrap.pack(fill="both", expand=True)
        table = ttk.Treeview(table_wrap, columns=columns, show="headings")
        for column, heading, width in zip(columns, headings, (100, 180, 130, 110, 100, 100)):
            table.heading(column, text=heading, anchor="center")
            table.column(column, width=width, minwidth=70, anchor="center")
        scroll = ttk.Scrollbar(table_wrap, orient="vertical", command=table.yview)
        table.configure(yscrollcommand=scroll.set)
        table.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

        report_rows = []

        def load_report():
            nonlocal report_rows
            try:
                start_date = date.fromisoformat(start_var.get().strip())
                end_date = date.fromisoformat(end_var.get().strip())
                if start_date > end_date:
                    raise ValueError("تاریخ آغاز نباید بعد از تاریخ پایان باشد.")
            except ValueError as exc:
                messagebox.showerror("بازه نامعتبر", f"تاریخ‌ها را با قالب YYYY-MM-DD وارد کن.\n{exc}", parent=dialog)
                return

            with self._connect() as db:
                report_rows = db.execute("""
                    SELECT e.employee_code, e.full_name, e.department,
                           a.work_date, a.check_in, a.check_out
                    FROM attendance a
                    JOIN employees e ON e.id = a.employee_id
                    WHERE a.work_date BETWEEN ? AND ?
                    ORDER BY a.work_date DESC, e.full_name
                """, (start_date.isoformat(), end_date.isoformat())).fetchall()

            for item in table.get_children():
                table.delete(item)
            for row in report_rows:
                table.insert("", "end", values=(
                    row["employee_code"], row["full_name"], row["department"],
                    row["work_date"], row["check_in"] or "—", row["check_out"] or "—"
                ))

            check_ins = sum(1 for row in report_rows if row["check_in"])
            completed = sum(1 for row in report_rows if row["check_in"] and row["check_out"])
            summary_var.set(
                f"تعداد رکوردها: {len(report_rows)}  |  ورودهای ثبت‌شده: {check_ins}  |  ورود و خروج کامل: {completed}"
            )

        def save_report():
            if not report_rows:
                messagebox.showwarning("گزارش خالی", "برای این بازه رکوردی وجود ندارد.", parent=dialog)
                return
            path = filedialog.asksaveasfilename(
                parent=dialog, title="ذخیره گزارش بازه انتخاب‌شده",
                defaultextension=".csv", filetypes=[("CSV", "*.csv")]
            )
            if not path:
                return
            with open(path, "w", newline="", encoding="utf-8-sig") as file:
                writer = csv.writer(file)
                writer.writerow(["کد کارمند", "نام", "بخش", "تاریخ", "ورود", "خروج"])
                for row in report_rows:
                    writer.writerow([
                        row["employee_code"], row["full_name"], row["department"],
                        row["work_date"], row["check_in"] or "", row["check_out"] or ""
                    ])
            messagebox.showinfo("گزارش ذخیره شد", f"فایل CSV ذخیره شد:\n{path}", parent=dialog)

        actions = ttk.Frame(dialog, padding=(14, 0, 14, 14))
        actions.pack(fill="x")
        ttk.Button(actions, text="نمایش گزارش", command=load_report).pack(side="right", padx=4)
        ttk.Button(actions, text="ذخیره گزارش CSV", command=save_report).pack(side="right", padx=4)
        ttk.Button(actions, text="بستن", command=dialog.destroy).pack(side="left", padx=4)
        load_report()

    # پنجره ثبت، مشاهده و حذف مرخصی؛ داده‌ها در جدول مستقل SQLite نگهداری می‌شوند.
    def manage_leaves(self):
        selected_code = self._selected_employee()
        if selected_code is None:
            return

        with self._connect() as db:
            employee = db.execute(
                "SELECT id, full_name FROM employees WHERE employee_code = ?",
                (selected_code,)
            ).fetchone()
        if employee is None:
            messagebox.showerror("کارمند پیدا نشد", "اطلاعات کارمند انتخاب‌شده موجود نیست.")
            return

        dialog = tk.Toplevel(self)
        dialog.title(f"مدیریت مرخصی | {employee['full_name']}")
        dialog.geometry("900x590")
        dialog.minsize(720, 460)
        dialog.transient(self)

        form = ttk.LabelFrame(dialog, text=f"ثبت مرخصی برای {employee['full_name']}", padding=12)
        form.pack(fill="x", padx=14, pady=12)

        type_var = tk.StringVar(value="استحقاقی")
        start_var = tk.StringVar(value=date.today().isoformat())
        end_var = tk.StringVar(value=date.today().isoformat())
        reason_var = tk.StringVar()

        ttk.Label(form, text="نوع مرخصی").grid(row=0, column=0, padx=5, pady=5, sticky="e")
        ttk.Combobox(
            form, textvariable=type_var,
            values=("استحقاقی", "استعلاجی", "بدون حقوق", "ساعتی", "سایر"),
            state="readonly", width=16
        ).grid(row=0, column=1, padx=5, pady=5)
        ttk.Label(form, text="از تاریخ").grid(row=0, column=2, padx=5, pady=5, sticky="e")
        ttk.Entry(form, textvariable=start_var, width=14, justify="center").grid(row=0, column=3, padx=5, pady=5)
        ttk.Label(form, text="تا تاریخ").grid(row=0, column=4, padx=5, pady=5, sticky="e")
        ttk.Entry(form, textvariable=end_var, width=14, justify="center").grid(row=0, column=5, padx=5, pady=5)
        ttk.Label(form, text="دلیل (اختیاری)").grid(row=1, column=0, padx=5, pady=5, sticky="e")
        ttk.Entry(form, textvariable=reason_var, justify="right").grid(
            row=1, column=1, columnspan=5, padx=5, pady=5, sticky="ew"
        )
        for column in range(6):
            form.columnconfigure(column, weight=1)

        table_frame = ttk.LabelFrame(dialog, text="سوابق مرخصی این کارمند", padding=10)
        table_frame.pack(fill="both", expand=True, padx=14, pady=(0, 10))
        columns = ("type", "start", "end", "days", "reason")
        headings = ("نوع", "از تاریخ", "تا تاریخ", "روزها", "دلیل")
        widths = (120, 120, 120, 70, 300)
        table = ttk.Treeview(table_frame, columns=columns, show="headings", height=10)
        for column, heading, width in zip(columns, headings, widths):
            table.heading(column, text=heading, anchor="center")
            table.column(column, width=width, minwidth=60, anchor="center")
        scroll = ttk.Scrollbar(table_frame, orient="vertical", command=table.yview)
        table.configure(yscrollcommand=scroll.set)
        table.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

        def refresh_leaves():
            for item in table.get_children():
                table.delete(item)
            with self._connect() as db:
                rows = db.execute("""
                    SELECT id, leave_type, start_date, end_date, reason
                    FROM leaves WHERE employee_id = ?
                    ORDER BY start_date DESC, id DESC
                """, (employee["id"],)).fetchall()
            for row in rows:
                first = date.fromisoformat(row["start_date"])
                last = date.fromisoformat(row["end_date"])
                days = (last - first).days + 1
                table.insert("", "end", iid=str(row["id"]), values=(
                    row["leave_type"], row["start_date"], row["end_date"], days, row["reason"] or "—"
                ))

        def save_leave():
            try:
                first = date.fromisoformat(start_var.get().strip())
                last = date.fromisoformat(end_var.get().strip())
                if first > last:
                    raise ValueError("تاریخ آغاز نباید بعد از تاریخ پایان باشد.")
            except ValueError as exc:
                messagebox.showerror(
                    "تاریخ نامعتبر", f"تاریخ‌ها را با قالب YYYY-MM-DD وارد کن.\\n{exc}", parent=dialog
                )
                return

            with self._connect() as db:
                overlap = db.execute("""
                    SELECT 1 FROM leaves
                    WHERE employee_id = ? AND start_date <= ? AND end_date >= ?
                    LIMIT 1
                """, (employee["id"], last.isoformat(), first.isoformat())).fetchone()
                if overlap:
                    messagebox.showwarning(
                        "تداخل مرخصی", "برای این کارمند در این بازه، مرخصی دیگری ثبت شده است.", parent=dialog
                    )
                    return
                db.execute("""
                    INSERT INTO leaves
                    (employee_id, leave_type, start_date, end_date, reason, created_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (
                    employee["id"], type_var.get(), first.isoformat(), last.isoformat(),
                    reason_var.get().strip(), datetime.now().isoformat(timespec="seconds")
                ))
            refresh_leaves()
            messagebox.showinfo("ثبت مرخصی", "مرخصی با موفقیت ثبت شد.", parent=dialog)
            reason_var.set("")

        def delete_leave():
            selected = table.selection()
            if not selected:
                messagebox.showwarning("انتخاب مرخصی", "ابتدا یک ردیف از سوابق را انتخاب کن.", parent=dialog)
                return
            if not messagebox.askyesno("حذف مرخصی", "مرخصی انتخاب‌شده حذف شود؟", parent=dialog):
                return
            with self._connect() as db:
                db.execute("DELETE FROM leaves WHERE id = ?", (int(selected[0]),))
            refresh_leaves()

        actions = ttk.Frame(dialog, padding=(14, 0, 14, 14))
        actions.pack(fill="x")
        ttk.Button(actions, text="ثبت مرخصی", command=save_leave).pack(side="right", padx=4)
        ttk.Button(actions, text="حذف مورد انتخاب‌شده", command=delete_leave).pack(side="right", padx=4)
        ttk.Button(actions, text="بستن", command=dialog.destroy).pack(side="left", padx=4)
        refresh_leaves()

    # تهیه خروجی CSV با UTF-8-SIG برای نمایش بهتر فارسی در Excel.
    def export_csv(self):
        path = filedialog.asksaveasfilename(
            title="ذخیره گزارش حاضری",
            defaultextension=".csv",
            filetypes=[("CSV", "*.csv")]
        )
        if not path:
            return
        with self._connect() as db:
            rows = db.execute("""
                SELECT e.employee_code, e.full_name, e.department,
                       a.work_date, a.check_in, a.check_out
                FROM attendance a
                JOIN employees e ON e.id = a.employee_id
                ORDER BY a.work_date DESC, e.full_name
            """).fetchall()
        with open(path, "w", newline="", encoding="utf-8-sig") as file:
            writer = csv.writer(file)
            writer.writerow(["کد کارمند", "نام", "بخش", "تاریخ", "ورود", "خروج"])
            for row in rows:
                writer.writerow([
                    row["employee_code"], row["full_name"], row["department"],
                    row["work_date"], row["check_in"] or "", row["check_out"] or ""
                ])
        messagebox.showinfo("گزارش آماده شد", f"گزارش در این مسیر ذخیره شد:\n{path}")


if __name__ == "__main__":
    AttendanceApp().mainloop()
