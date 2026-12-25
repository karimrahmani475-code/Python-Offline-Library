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
from tkinter import ttk, messagebox, filedialog, simpledialog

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
            db.execute("""
                CREATE TABLE IF NOT EXISTS payroll (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    employee_id INTEGER NOT NULL,
                    period TEXT NOT NULL,
                    base_salary REAL NOT NULL DEFAULT 0,
                    overtime_amount REAL NOT NULL DEFAULT 0,
                    deductions REAL NOT NULL DEFAULT 0,
                    advance REAL NOT NULL DEFAULT 0,
                    notes TEXT NOT NULL DEFAULT '',
                    created_at TEXT NOT NULL,
                    FOREIGN KEY(employee_id) REFERENCES employees(id),
                    UNIQUE(employee_id, period)
                )
            """)
            db.execute("""
                CREATE TABLE IF NOT EXISTS finance_transactions (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    transaction_date TEXT NOT NULL,
                    transaction_type TEXT NOT NULL CHECK(transaction_type IN ('income', 'expense')),
                    category TEXT NOT NULL,
                    title TEXT NOT NULL,
                    amount REAL NOT NULL CHECK(amount > 0),
                    notes TEXT NOT NULL DEFAULT '',
                    created_at TEXT NOT NULL
                )
            """)


            db.execute("""CREATE TABLE IF NOT EXISTS inventory_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT, sku TEXT NOT NULL UNIQUE,
                item_name TEXT NOT NULL, category TEXT NOT NULL DEFAULT '',
                unit TEXT NOT NULL DEFAULT 'عدد', min_quantity REAL NOT NULL DEFAULT 0 CHECK(min_quantity >= 0),
                created_at TEXT NOT NULL)""")
            db.execute("""CREATE TABLE IF NOT EXISTS inventory_movements (
                id INTEGER PRIMARY KEY AUTOINCREMENT, item_id INTEGER NOT NULL,
                movement_type TEXT NOT NULL CHECK(movement_type IN ('in', 'out')),
                quantity REAL NOT NULL CHECK(quantity > 0), movement_date TEXT NOT NULL,
                notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL,
                FOREIGN KEY(item_id) REFERENCES inventory_items(id))""")

            db.execute("""CREATE TABLE IF NOT EXISTS customers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                customer_code TEXT NOT NULL UNIQUE,
                full_name TEXT NOT NULL,
                phone TEXT NOT NULL DEFAULT '',
                address TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            )""")
            db.execute("""CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_code TEXT NOT NULL UNIQUE,
                customer_id INTEGER NOT NULL,
                product_type TEXT NOT NULL,
                description TEXT NOT NULL DEFAULT '',
                quantity REAL NOT NULL CHECK(quantity > 0),
                unit_price REAL NOT NULL CHECK(unit_price >= 0),
                total_amount REAL NOT NULL CHECK(total_amount >= 0),
                advance_amount REAL NOT NULL DEFAULT 0 CHECK(advance_amount >= 0),
                status TEXT NOT NULL DEFAULT 'در انتظار',
                order_date TEXT NOT NULL,
                due_date TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                FOREIGN KEY(customer_id) REFERENCES customers(id)
            )""")
            db.execute("""CREATE TABLE IF NOT EXISTS order_payments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL,
                payment_date TEXT NOT NULL,
                amount REAL NOT NULL CHECK(amount > 0),
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                FOREIGN KEY(order_id) REFERENCES orders(id)
            )""")
            db.execute("""CREATE TABLE IF NOT EXISTS order_materials (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL,
                item_id INTEGER NOT NULL,
                required_quantity REAL NOT NULL CHECK(required_quantity > 0),
                issued_quantity REAL NOT NULL DEFAULT 0 CHECK(issued_quantity >= 0),
                created_at TEXT NOT NULL,
                UNIQUE(order_id, item_id),
                FOREIGN KEY(order_id) REFERENCES orders(id),
                FOREIGN KEY(item_id) REFERENCES inventory_items(id)
            )""")
            db.execute("""CREATE TABLE IF NOT EXISTS order_measurements (
                id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL,
                measurement_name TEXT NOT NULL, width REAL, height REAL, depth REAL,
                unit TEXT NOT NULL DEFAULT 'cm', quantity REAL NOT NULL DEFAULT 1 CHECK(quantity > 0),
                notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL,
                FOREIGN KEY(order_id) REFERENCES orders(id)
            )""")

            db.execute("""CREATE TABLE IF NOT EXISTS workshop_tools (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                tool_code TEXT NOT NULL UNIQUE,
                tool_name TEXT NOT NULL,
                category TEXT NOT NULL DEFAULT '',
                total_quantity REAL NOT NULL CHECK(total_quantity > 0),
                unit TEXT NOT NULL DEFAULT 'عدد',
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            )""")
            db.execute("""CREATE TABLE IF NOT EXISTS tool_assignments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                tool_id INTEGER NOT NULL,
                employee_id INTEGER NOT NULL,
                assigned_quantity REAL NOT NULL CHECK(assigned_quantity > 0),
                returned_quantity REAL NOT NULL DEFAULT 0 CHECK(returned_quantity >= 0),
                assigned_date TEXT NOT NULL,
                due_date TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL DEFAULT 'نزد کارمند',
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                FOREIGN KEY(tool_id) REFERENCES workshop_tools(id),
                FOREIGN KEY(employee_id) REFERENCES employees(id)
            )""")
            db.execute("""CREATE TABLE IF NOT EXISTS tool_assignment_returns (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                assignment_id INTEGER NOT NULL,
                return_quantity REAL NOT NULL CHECK(return_quantity > 0),
                return_date TEXT NOT NULL,
                notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                FOREIGN KEY(assignment_id) REFERENCES tool_assignments(id)
            )""")

            db.execute("""CREATE TABLE IF NOT EXISTS production_steps (
                id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL,
                step_name TEXT NOT NULL, assigned_to TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL DEFAULT 'در انتظار', start_date TEXT NOT NULL DEFAULT '',
                end_date TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
                UNIQUE(order_id, step_name), FOREIGN KEY(order_id) REFERENCES orders(id)
            )""")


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
        ttk.Button(action_row, text="مدیریت کارمندان", command=self.manage_employees).pack(side="left", padx=4)
        ttk.Button(action_row, text="حقوق و معاش", command=self.manage_payroll).pack(side="left", padx=4)
        ttk.Button(action_row, text="مدیریت مالی", command=self.manage_finance).pack(side="left", padx=4)
        ttk.Button(action_row, text="مدیریت انبار", command=self.manage_inventory).pack(side="left", padx=4)
        ttk.Button(action_row, text="مشتریان و سفارش‌ها", command=self.manage_customers_orders).pack(side="left", padx=4)
        ttk.Button(action_row, text="ابزارهای کارگاه", command=self.manage_workshop_tools).pack(side="left", padx=4)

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

    # پنجره مدیریت کارمندان؛ ویرایش و تغییر وضعیت بدون حذف سوابق.
    def manage_employees(self):
        dialog = tk.Toplevel(self)
        dialog.title("مدیریت کارمندان")
        dialog.geometry("980x650")
        dialog.minsize(780, 520)
        dialog.transient(self)

        filters = ttk.LabelFrame(dialog, text="جست‌وجو و فیلتر", padding=10)
        filters.pack(fill="x", padx=12, pady=10)
        search_var = tk.StringVar()
        status_var = tk.StringVar(value="همه")
        ttk.Label(filters, text="نام، کد یا بخش").pack(side="right", padx=5)
        search_entry = ttk.Entry(filters, textvariable=search_var, justify="right", width=28)
        search_entry.pack(side="right", padx=5)
        ttk.Label(filters, text="وضعیت").pack(side="right", padx=(15, 5))
        status_box = ttk.Combobox(
            filters, textvariable=status_var,
            values=("همه", "فعال", "غیرفعال"), state="readonly", width=12
        )
        status_box.pack(side="right", padx=5)

        columns = ("code", "name", "department", "status")
        table_frame = ttk.LabelFrame(dialog, text="فهرست کارمندان", padding=8)
        table_frame.pack(fill="both", expand=True, padx=12, pady=(0, 8))
        tree = ttk.Treeview(table_frame, columns=columns, show="headings", height=10)
        for column, heading, width in zip(
            columns, ("کد", "نام کامل", "بخش", "وضعیت"), (130, 260, 220, 100)
        ):
            tree.heading(column, text=heading, anchor="center")
            tree.column(column, width=width, minwidth=70, anchor="center")
        scroll = ttk.Scrollbar(table_frame, orient="vertical", command=tree.yview)
        tree.configure(yscrollcommand=scroll.set)
        tree.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

        editor = ttk.LabelFrame(dialog, text="ویرایش کارمند انتخاب‌شده", padding=10)
        editor.pack(fill="x", padx=12, pady=(0, 8))
        code_var, name_var, department_var = tk.StringVar(), tk.StringVar(), tk.StringVar()
        for index, (label, variable) in enumerate((
            ("کد کارمند", code_var), ("نام کامل", name_var), ("بخش / اداره", department_var)
        )):
            ttk.Label(editor, text=label).grid(row=0, column=index, padx=5, sticky="e")
            ttk.Entry(editor, textvariable=variable, justify="right").grid(
                row=1, column=index, padx=5, pady=4, sticky="ew"
            )
            editor.columnconfigure(index, weight=1)

        selected_id = {"value": None}
        selected_active = {"value": 1}

        def refresh_list():
            for item in tree.get_children():
                tree.delete(item)
            query = search_var.get().strip()
            status = status_var.get()
            sql = """
                SELECT id, employee_code, full_name, department, active
                FROM employees
                WHERE (employee_code LIKE ? OR full_name LIKE ? OR department LIKE ?)
            """
            params = [f"%{query}%", f"%{query}%", f"%{query}%"]
            if status == "فعال":
                sql += " AND active = 1"
            elif status == "غیرفعال":
                sql += " AND active = 0"
            sql += " ORDER BY active DESC, full_name COLLATE NOCASE"
            with self._connect() as db:
                rows = db.execute(sql, params).fetchall()
            for row in rows:
                tree.insert(
                    "", "end", iid=str(row["id"]),
                    values=(row["employee_code"], row["full_name"], row["department"],
                            "فعال" if row["active"] else "غیرفعال")
                )

        def load_selected(_event=None):
            selection = tree.selection()
            if not selection:
                selected_id["value"] = None
                return
            selected_id["value"] = int(selection[0])
            with self._connect() as db:
                row = db.execute(
                    "SELECT employee_code, full_name, department, active FROM employees WHERE id = ?",
                    (selected_id["value"],)
                ).fetchone()
            if row is None:
                return
            code_var.set(row["employee_code"])
            name_var.set(row["full_name"])
            department_var.set(row["department"])
            selected_active["value"] = row["active"]

        def save_changes():
            employee_id = selected_id["value"]
            code = code_var.get().strip()
            name = name_var.get().strip()
            department = department_var.get().strip()
            if employee_id is None:
                messagebox.showwarning("انتخاب کارمند", "ابتدا یک کارمند را انتخاب کن.", parent=dialog)
                return
            if not code or not name or not department:
                messagebox.showwarning("اطلاعات ناقص", "هر سه فیلد باید تکمیل شوند.", parent=dialog)
                return
            try:
                with self._connect() as db:
                    db.execute("""
                        UPDATE employees
                        SET employee_code = ?, full_name = ?, department = ?
                        WHERE id = ?
                    """, (code, name, department, employee_id))
            except sqlite3.IntegrityError:
                messagebox.showerror("کد تکراری", "این کد برای کارمند دیگری ثبت شده است.", parent=dialog)
                return
            refresh_list()
            tree.selection_set(str(employee_id))
            tree.focus(str(employee_id))
            load_selected()
            self.refresh_all()
            messagebox.showinfo("ذخیره شد", "اطلاعات کارمند به‌روزرسانی شد.", parent=dialog)

        def toggle_active():
            employee_id = selected_id["value"]
            if employee_id is None:
                messagebox.showwarning("انتخاب کارمند", "ابتدا یک کارمند را انتخاب کن.", parent=dialog)
                return
            old_active = selected_active["value"]
            new_active = 0 if old_active else 1
            action = "غیرفعال" if new_active == 0 else "فعال"
            if not messagebox.askyesno(
                "تغییر وضعیت کارمند",
                f"وضعیت این کارمند به «{action}» تغییر کند؟\nسوابق قبلی حفظ می‌شوند.",
                parent=dialog
            ):
                return
            with self._connect() as db:
                db.execute("UPDATE employees SET active = ? WHERE id = ?", (new_active, employee_id))
            refresh_list()
            tree.selection_set(str(employee_id))
            tree.focus(str(employee_id))
            load_selected()
            self.refresh_all()
            messagebox.showinfo("وضعیت تغییر کرد", f"کارمند اکنون {action} است.", parent=dialog)

        def show_history():
            employee_id = selected_id["value"]
            if employee_id is None:
                messagebox.showwarning("انتخاب کارمند", "ابتدا یک کارمند را انتخاب کن.", parent=dialog)
                return
            with self._connect() as db:
                employee = db.execute(
                    "SELECT employee_code, full_name FROM employees WHERE id = ?", (employee_id,)
                ).fetchone()
                attendance_rows = db.execute("""
                    SELECT work_date, check_in, check_out FROM attendance
                    WHERE employee_id = ? ORDER BY work_date DESC
                """, (employee_id,)).fetchall()
                leave_rows = db.execute("""
                    SELECT leave_type, start_date, end_date, reason FROM leaves
                    WHERE employee_id = ? ORDER BY start_date DESC
                """, (employee_id,)).fetchall()

            history = tk.Toplevel(dialog)
            history.title(f"تاریخچه | {employee['full_name']}")
            history.geometry("850x570")
            history.transient(dialog)
            summary = ttk.Label(
                history,
                text=f"کارمند: {employee['full_name']}  |  کد: {employee['employee_code']}  |  "
                     f"حاضری: {len(attendance_rows)}  |  مرخصی: {len(leave_rows)}",
                padding=10
            )
            summary.pack(fill="x")
            tabs = ttk.Notebook(history)
            tabs.pack(fill="both", expand=True, padx=10, pady=8)
            attendance_tab = ttk.Frame(tabs, padding=8)
            leave_tab = ttk.Frame(tabs, padding=8)
            tabs.add(attendance_tab, text="سوابق ورود و خروج")
            tabs.add(leave_tab, text="سوابق مرخصی")
            attendance_tree = ttk.Treeview(
                attendance_tab, columns=("day", "in", "out"), show="headings"
            )
            for col, label, width in zip(
                ("day", "in", "out"), ("تاریخ", "ورود", "خروج"), (180, 150, 150)
            ):
                attendance_tree.heading(col, text=label, anchor="center")
                attendance_tree.column(col, width=width, anchor="center")
            attendance_tree.pack(fill="both", expand=True)
            for row in attendance_rows:
                attendance_tree.insert("", "end", values=(
                    row["work_date"], row["check_in"] or "—", row["check_out"] or "—"
                ))
            leave_tree = ttk.Treeview(
                leave_tab, columns=("type", "start", "end", "reason"), show="headings"
            )
            for col, label, width in zip(
                ("type", "start", "end", "reason"),
                ("نوع", "از تاریخ", "تا تاریخ", "دلیل"), (130, 130, 130, 300)
            ):
                leave_tree.heading(col, text=label, anchor="center")
                leave_tree.column(col, width=width, anchor="center")
            leave_tree.pack(fill="both", expand=True)
            for row in leave_rows:
                leave_tree.insert("", "end", values=(
                    row["leave_type"], row["start_date"], row["end_date"], row["reason"] or "—"
                ))

        tree.bind("<<TreeviewSelect>>", load_selected)
        search_var.trace_add("write", lambda *_: refresh_list())
        status_box.bind("<<ComboboxSelected>>", lambda _event: refresh_list())
        actions = ttk.Frame(dialog, padding=(12, 0, 12, 12))
        actions.pack(fill="x")
        ttk.Button(actions, text="ذخیره ویرایش", command=save_changes).pack(side="right", padx=4)
        ttk.Button(actions, text="فعال / غیرفعال‌سازی", command=toggle_active).pack(side="right", padx=4)
        ttk.Button(actions, text="مشاهده تاریخچه", command=show_history).pack(side="right", padx=4)
        ttk.Button(actions, text="بستن", command=dialog.destroy).pack(side="left", padx=4)
        refresh_list()
        search_entry.focus_set()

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

    # مدیریت پرداخت ماهانه کارمند؛ یک ردیف برای هر کارمند در هر ماه.
    def manage_payroll(self):
        employee_code = self._selected_employee()
        if employee_code is None:
            return
        with self._connect() as db:
            employee = db.execute(
                "SELECT id, employee_code, full_name FROM employees WHERE employee_code = ?",
                (employee_code,)
            ).fetchone()
        if employee is None:
            messagebox.showerror("کارمند پیدا نشد", "اطلاعات کارمند انتخاب‌شده موجود نیست.")
            return

        dialog = tk.Toplevel(self)
        dialog.title(f"حقوق و معاش | {employee['full_name']}")
        dialog.geometry("980x650")
        dialog.minsize(800, 540)
        dialog.transient(self)

        form = ttk.LabelFrame(dialog, text="ثبت یا ویرایش پرداخت ماهانه (افغانی)", padding=12)
        form.pack(fill="x", padx=12, pady=10)
        period_var = tk.StringVar(value=date.today().strftime("%Y-%m"))
        base_var = tk.StringVar(value="0")
        overtime_var = tk.StringVar(value="0")
        deductions_var = tk.StringVar(value="0")
        advance_var = tk.StringVar(value="0")
        notes_var = tk.StringVar()
        fields = (
            ("ماه (YYYY-MM)", period_var), ("معاش پایه", base_var),
            ("اضافه‌کاری", overtime_var), ("کسورات", deductions_var),
            ("پیش‌پرداخت", advance_var)
        )
        for index, (label, variable) in enumerate(fields):
            row, col = divmod(index, 3)
            ttk.Label(form, text=label).grid(row=row * 2, column=col, padx=6, pady=(4, 0), sticky="e")
            ttk.Entry(form, textvariable=variable, justify="center", width=18).grid(
                row=row * 2 + 1, column=col, padx=6, pady=(2, 6), sticky="ew"
            )
            form.columnconfigure(col, weight=1)
        ttk.Label(form, text="یادداشت (اختیاری)").grid(row=4, column=0, padx=6, sticky="e")
        ttk.Entry(form, textvariable=notes_var, justify="right").grid(
            row=4, column=1, columnspan=2, padx=6, pady=5, sticky="ew"
        )
        net_var = tk.StringVar(value="خالص قابل پرداخت: 0 افغانی")
        ttk.Label(form, textvariable=net_var, foreground="#17324d").grid(
            row=5, column=0, columnspan=3, padx=6, pady=6, sticky="e"
        )

        def calculate_preview(*_args):
            try:
                base = float(base_var.get().strip() or 0)
                overtime = float(overtime_var.get().strip() or 0)
                deductions = float(deductions_var.get().strip() or 0)
                advance = float(advance_var.get().strip() or 0)
                values = (base, overtime, deductions, advance)
                if any(value < 0 for value in values):
                    raise ValueError
                net = base + overtime - deductions - advance
                if net < 0:
                    net_var.set("خالص قابل پرداخت نمی‌تواند منفی باشد.")
                else:
                    net_var.set(f"خالص قابل پرداخت: {net:,.2f} افغانی")
            except ValueError:
                net_var.set("مقدارها باید عددی و غیرمنفی باشند.")

        for variable in (base_var, overtime_var, deductions_var, advance_var):
            variable.trace_add("write", calculate_preview)

        columns = ("period", "base", "overtime", "deductions", "advance", "net")
        table_box = ttk.LabelFrame(dialog, text="سوابق پرداخت این کارمند", padding=8)
        table_box.pack(fill="both", expand=True, padx=12, pady=(0, 8))
        table = ttk.Treeview(table_box, columns=columns, show="headings", height=9)
        headings = ("ماه", "معاش پایه", "اضافه‌کاری", "کسورات", "پیش‌پرداخت", "خالص پرداخت")
        widths = (100, 125, 125, 110, 120, 135)
        for col, label, width in zip(columns, headings, widths):
            table.heading(col, text=label, anchor="center")
            table.column(col, width=width, minwidth=75, anchor="center")
        scroll = ttk.Scrollbar(table_box, orient="vertical", command=table.yview)
        table.configure(yscrollcommand=scroll.set)
        table.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

        def refresh_payroll():
            for item in table.get_children():
                table.delete(item)
            with self._connect() as db:
                rows = db.execute("""
                    SELECT id, period, base_salary, overtime_amount, deductions, advance
                    FROM payroll WHERE employee_id = ? ORDER BY period DESC
                """, (employee["id"],)).fetchall()
            for row in rows:
                net = row["base_salary"] + row["overtime_amount"] - row["deductions"] - row["advance"]
                table.insert("", "end", iid=str(row["id"]), values=(
                    row["period"], f"{row['base_salary']:,.2f}", f"{row['overtime_amount']:,.2f}",
                    f"{row['deductions']:,.2f}", f"{row['advance']:,.2f}", f"{net:,.2f}"
                ))

        def load_payment(_event=None):
            selection = table.selection()
            if not selection:
                return
            with self._connect() as db:
                row = db.execute(
                    "SELECT period, base_salary, overtime_amount, deductions, advance, notes "
                    "FROM payroll WHERE id = ? AND employee_id = ?",
                    (int(selection[0]), employee["id"])
                ).fetchone()
            if row:
                period_var.set(row["period"])
                base_var.set(str(row["base_salary"]))
                overtime_var.set(str(row["overtime_amount"]))
                deductions_var.set(str(row["deductions"]))
                advance_var.set(str(row["advance"]))
                notes_var.set(row["notes"])
                calculate_preview()

        def save_payment():
            try:
                period = period_var.get().strip()
                datetime.strptime(period, "%Y-%m")
                base = float(base_var.get().strip())
                overtime = float(overtime_var.get().strip())
                deductions = float(deductions_var.get().strip())
                advance = float(advance_var.get().strip())
                if any(value < 0 for value in (base, overtime, deductions, advance)):
                    raise ValueError("مبلغ‌ها نباید منفی باشند.")
                net = base + overtime - deductions - advance
                if net < 0:
                    raise ValueError("مجموع کسورات و پیش‌پرداخت از مجموع معاش و اضافه‌کاری بیشتر است.")
            except ValueError as exc:
                messagebox.showerror(
                    "اطلاعات نامعتبر",
                    f"ماه را با قالب YYYY-MM و مبلغ‌ها را به‌صورت عدد غیرمنفی وارد کن.\n{exc}",
                    parent=dialog
                )
                return
            with self._connect() as db:
                db.execute("""
                    INSERT INTO payroll
                    (employee_id, period, base_salary, overtime_amount, deductions, advance, notes, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    ON CONFLICT(employee_id, period) DO UPDATE SET
                        base_salary = excluded.base_salary,
                        overtime_amount = excluded.overtime_amount,
                        deductions = excluded.deductions,
                        advance = excluded.advance,
                        notes = excluded.notes,
                        created_at = excluded.created_at
                """, (
                    employee["id"], period, base, overtime, deductions, advance,
                    notes_var.get().strip(), datetime.now().isoformat(timespec="seconds")
                ))
            refresh_payroll()
            messagebox.showinfo("ذخیره شد", "اطلاعات پرداخت این ماه ذخیره شد.", parent=dialog)

        def export_payroll():
            with self._connect() as db:
                rows = db.execute("""
                    SELECT period, base_salary, overtime_amount, deductions, advance, notes
                    FROM payroll WHERE employee_id = ? ORDER BY period
                """, (employee["id"],)).fetchall()
            if not rows:
                messagebox.showwarning("گزارش خالی", "برای این کارمند پرداختی ثبت نشده است.", parent=dialog)
                return
            path = filedialog.asksaveasfilename(
                parent=dialog, title="ذخیره گزارش حقوق و معاش",
                defaultextension=".csv", filetypes=[("CSV", "*.csv")]
            )
            if not path:
                return
            with open(path, "w", newline="", encoding="utf-8-sig") as file:
                writer = csv.writer(file)
                writer.writerow([
                    "ماه", "کد کارمند", "نام", "معاش پایه", "اضافه‌کاری",
                    "کسورات", "پیش‌پرداخت", "خالص پرداخت", "یادداشت"
                ])
                for row in rows:
                    net = row["base_salary"] + row["overtime_amount"] - row["deductions"] - row["advance"]
                    writer.writerow([
                        row["period"], employee["employee_code"], employee["full_name"],
                        row["base_salary"], row["overtime_amount"], row["deductions"],
                        row["advance"], net, row["notes"]
                    ])
            messagebox.showinfo("گزارش آماده شد", f"گزارش ذخیره شد:\n{path}", parent=dialog)

        table.bind("<<TreeviewSelect>>", load_payment)
        actions = ttk.Frame(dialog, padding=(12, 0, 12, 12))
        actions.pack(fill="x")
        ttk.Button(actions, text="ذخیره پرداخت ماه", command=save_payment).pack(side="right", padx=4)
        ttk.Button(actions, text="پاک‌کردن فرم", command=lambda: [
            period_var.set(date.today().strftime("%Y-%m")), base_var.set("0"),
            overtime_var.set("0"), deductions_var.set("0"), advance_var.set("0"), notes_var.set("")
        ]).pack(side="right", padx=4)
        ttk.Button(actions, text="خروجی CSV", command=export_payroll).pack(side="right", padx=4)
        ttk.Button(actions, text="بستن", command=dialog.destroy).pack(side="left", padx=4)
        refresh_payroll()
        calculate_preview()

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
            values=("استحقاقی", "استعلاجی", "بدون حقوق", "سایر"),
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
                    "تاریخ نامعتبر", f"تاریخ‌ها را با قالب YYYY-MM-DD وارد کن.\n{exc}", parent=dialog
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

    # دفتر مستقل درآمد و هزینه شرکت؛ اطلاعات در SQLite محلی ذخیره می‌شود.
    def manage_finance(self):
        dialog = tk.Toplevel(self)
        dialog.title("مدیریت مالی شرکت | افغانی")
        dialog.geometry("1080x720")
        dialog.minsize(850, 600)
        dialog.transient(self)

        form = ttk.LabelFrame(dialog, text="ثبت درآمد یا هزینه (افغانی)", padding=12)
        form.pack(fill="x", padx=12, pady=10)
        date_var = tk.StringVar(value=date.today().isoformat())
        type_var = tk.StringVar(value="درآمد")
        category_var = tk.StringVar(value="عمومی")
        title_var, amount_var, notes_var = tk.StringVar(), tk.StringVar(), tk.StringVar()
        fields = (("تاریخ (YYYY-MM-DD)", date_var), ("دسته‌بندی", category_var),
                  ("عنوان", title_var), ("مبلغ به افغانی", amount_var), ("یادداشت", notes_var))
        for index, (label, variable) in enumerate(fields):
            cell = ttk.Frame(form)
            cell.grid(row=0, column=index, padx=5, sticky="ew")
            ttk.Label(cell, text=label).pack(anchor="e")
            ttk.Entry(cell, textvariable=variable, justify="right", width=18).pack(fill="x", pady=(4, 0))
            form.columnconfigure(index, weight=1)
        ttk.Label(form, text="نوع تراکنش").grid(row=1, column=4, sticky="e", padx=5, pady=(8, 0))
        ttk.Combobox(form, textvariable=type_var, values=("درآمد", "هزینه"),
                     state="readonly", width=15).grid(row=2, column=4, sticky="ew", padx=5)

        filters = ttk.LabelFrame(dialog, text="فیلتر گزارش", padding=10)
        filters.pack(fill="x", padx=12, pady=(0, 8))
        start_var = tk.StringVar(value=date.today().replace(day=1).isoformat())
        end_var = tk.StringVar(value=date.today().isoformat())
        filter_type_var = tk.StringVar(value="همه")
        for label, variable in (("از تاریخ", start_var), ("تا تاریخ", end_var)):
            ttk.Label(filters, text=label).pack(side="right", padx=4)
            ttk.Entry(filters, textvariable=variable, width=13, justify="center").pack(side="right", padx=4)
        ttk.Label(filters, text="نوع").pack(side="right", padx=4)
        ttk.Combobox(filters, textvariable=filter_type_var, values=("همه", "درآمد", "هزینه"),
                     state="readonly", width=10).pack(side="right", padx=4)

        summary = ttk.LabelFrame(dialog, text="خلاصه مالی بازه انتخاب‌شده (افغانی)", padding=10)
        summary.pack(fill="x", padx=12, pady=(0, 8))
        income_label = ttk.Label(summary, text="مجموع درآمد: ۰")
        expense_label = ttk.Label(summary, text="مجموع هزینه: ۰")
        balance_label = ttk.Label(summary, text="تراز: ۰")
        for label in (income_label, expense_label, balance_label):
            label.pack(side="right", padx=18)

        table_box = ttk.LabelFrame(dialog, text="تراکنش‌های ثبت‌شده", padding=8)
        table_box.pack(fill="both", expand=True, padx=12, pady=(0, 8))
        columns = ("date", "type", "category", "title", "amount", "notes")
        tree = ttk.Treeview(table_box, columns=columns, show="headings", height=11)
        for column, heading, width in zip(columns,
            ("تاریخ", "نوع", "دسته‌بندی", "عنوان", "مبلغ (افغانی)", "یادداشت"),
            (110, 85, 130, 220, 130, 200)):
            tree.heading(column, text=heading, anchor="center")
            tree.column(column, width=width, minwidth=65, anchor="center")
        scroll = ttk.Scrollbar(table_box, orient="vertical", command=tree.yview)
        tree.configure(yscrollcommand=scroll.set)
        tree.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

        def get_range():
            try:
                start = date.fromisoformat(start_var.get().strip())
                end = date.fromisoformat(end_var.get().strip())
                if start > end:
                    raise ValueError("تاریخ آغاز باید پیش از تاریخ پایان باشد.")
                return start.isoformat(), end.isoformat()
            except ValueError as error:
                messagebox.showerror("بازه نامعتبر", str(error), parent=dialog)
                return None

        def load_transactions():
            period = get_range()
            if period is None:
                return
            sql = """SELECT id, transaction_date, transaction_type, category, title, amount, notes
                     FROM finance_transactions WHERE transaction_date BETWEEN ? AND ?"""
            params = list(period)
            if filter_type_var.get() in ("درآمد", "هزینه"):
                sql += " AND transaction_type = ?"
                params.append("income" if filter_type_var.get() == "درآمد" else "expense")
            sql += " ORDER BY transaction_date DESC, id DESC"
            with self._connect() as db:
                rows = db.execute(sql, params).fetchall()
                totals = db.execute("""
                    SELECT COALESCE(SUM(CASE WHEN transaction_type='income' THEN amount ELSE 0 END), 0) AS income,
                           COALESCE(SUM(CASE WHEN transaction_type='expense' THEN amount ELSE 0 END), 0) AS expense
                    FROM finance_transactions WHERE transaction_date BETWEEN ? AND ?
                """, period).fetchone()
            for item in tree.get_children():
                tree.delete(item)
            for row in rows:
                tree.insert("", "end", iid=str(row["id"]), values=(
                    row["transaction_date"], "درآمد" if row["transaction_type"] == "income" else "هزینه",
                    row["category"], row["title"], f'{row["amount"]:,.2f}', row["notes"]))
            income, expense = float(totals["income"]), float(totals["expense"])
            income_label.config(text=f"مجموع درآمد: {income:,.2f}")
            expense_label.config(text=f"مجموع هزینه: {expense:,.2f}")
            balance_label.config(text=f"تراز: {income - expense:,.2f}")

        def save_transaction():
            try:
                transaction_date = date.fromisoformat(date_var.get().strip()).isoformat()
                amount = float(amount_var.get().strip().replace(",", ""))
                if amount <= 0:
                    raise ValueError("مبلغ باید بیشتر از صفر باشد.")
            except ValueError as error:
                messagebox.showerror("اطلاعات نامعتبر", str(error), parent=dialog)
                return
            category, title = category_var.get().strip(), title_var.get().strip()
            if not category or not title:
                messagebox.showwarning("اطلاعات ناقص", "دسته‌بندی و عنوان را وارد کن.", parent=dialog)
                return
            kind = "income" if type_var.get() == "درآمد" else "expense"
            with self._connect() as db:
                db.execute("""INSERT INTO finance_transactions
                    (transaction_date, transaction_type, category, title, amount, notes, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)""",
                    (transaction_date, kind, category, title, amount, notes_var.get().strip(),
                     datetime.now().isoformat(timespec="seconds")))
            title_var.set("")
            amount_var.set("")
            notes_var.set("")
            load_transactions()
            messagebox.showinfo("ثبت شد", "تراکنش مالی با موفقیت ذخیره شد.", parent=dialog)

        def delete_transaction():
            selected = tree.selection()
            if not selected:
                messagebox.showwarning("انتخاب تراکنش", "ابتدا یک تراکنش را انتخاب کن.", parent=dialog)
                return
            if messagebox.askyesno("حذف تراکنش", "این تراکنش حذف شود؟", parent=dialog):
                with self._connect() as db:
                    db.execute("DELETE FROM finance_transactions WHERE id = ?", (int(selected[0]),))
                load_transactions()

        def export_finance():
            path = filedialog.asksaveasfilename(title="ذخیره گزارش مالی", defaultextension=".csv",
                filetypes=[("CSV", "*.csv")], parent=dialog)
            if not path:
                return
            period = get_range()
            if period is None:
                return
            with self._connect() as db:
                rows = db.execute("""SELECT transaction_date, transaction_type, category, title, amount, notes
                    FROM finance_transactions WHERE transaction_date BETWEEN ? AND ?
                    ORDER BY transaction_date, id""", period).fetchall()
            with open(path, "w", newline="", encoding="utf-8-sig") as output:
                writer = csv.writer(output)
                writer.writerow(["تاریخ", "نوع", "دسته‌بندی", "عنوان", "مبلغ افغانی", "یادداشت"])
                for row in rows:
                    writer.writerow([row["transaction_date"],
                        "درآمد" if row["transaction_type"] == "income" else "هزینه",
                        row["category"], row["title"], row["amount"], row["notes"]])
            messagebox.showinfo("گزارش آماده شد", f"گزارش مالی ذخیره شد:\n{path}", parent=dialog)

        actions = ttk.Frame(dialog)
        actions.pack(fill="x", padx=12, pady=(0, 12))
        ttk.Button(actions, text="ثبت تراکنش", command=save_transaction).pack(side="right", padx=4)
        ttk.Button(actions, text="به‌روزرسانی گزارش", command=load_transactions).pack(side="right", padx=4)
        ttk.Button(actions, text="حذف تراکنش انتخاب‌شده", command=delete_transaction).pack(side="right", padx=4)
        ttk.Button(actions, text="خروجی CSV", command=export_finance).pack(side="left", padx=4)
        ttk.Button(actions, text="بستن", command=dialog.destroy).pack(side="left", padx=4)
        load_transactions()


    # مدیریت کالاها و گردش ورود و خروج؛ مانده از روی گردش‌ها محاسبه می‌شود.
    def manage_inventory(self):
        dialog = tk.Toplevel(self)
        dialog.title("مدیریت انبار شرکت")
        dialog.geometry("1080x700")
        dialog.minsize(880, 580)
        dialog.transient(self)

        product = ttk.LabelFrame(dialog, text="تعریف کالای جدید", padding=10)
        product.pack(fill="x", padx=12, pady=10)
        sku, name = tk.StringVar(), tk.StringVar()
        category, unit = tk.StringVar(), tk.StringVar(value="عدد")
        minimum = tk.StringVar(value="0")
        for col, (label, var) in enumerate((("کد یکتا", sku), ("نام کالا", name),
                ("دسته‌بندی", category), ("واحد", unit), ("حد هشدار", minimum))):
            cell = ttk.Frame(product); cell.grid(row=0, column=col, padx=5, sticky="ew")
            ttk.Label(cell, text=label).pack(anchor="e")
            ttk.Entry(cell, textvariable=var, justify="right", width=17).pack(fill="x", pady=4)
            product.columnconfigure(col, weight=1)

        movement = ttk.LabelFrame(dialog, text="ثبت ورود یا خروج", padding=10)
        movement.pack(fill="x", padx=12, pady=(0, 8))
        selected, qty = tk.StringVar(), tk.StringVar()
        move_date, notes = tk.StringVar(value=date.today().isoformat()), tk.StringVar()
        move_type = tk.StringVar(value="ورود")
        for col, (label, var) in enumerate((("کالا", selected), ("مقدار", qty),
                ("تاریخ YYYY-MM-DD", move_date), ("یادداشت", notes))):
            cell = ttk.Frame(movement); cell.grid(row=0, column=col, padx=5, sticky="ew")
            ttk.Label(cell, text=label).pack(anchor="e")
            if col == 0:
                combo = ttk.Combobox(cell, textvariable=var, state="readonly", width=23)
                combo.pack(fill="x", pady=4)
            else:
                ttk.Entry(cell, textvariable=var, justify="right", width=20).pack(fill="x", pady=4)
            movement.columnconfigure(col, weight=1)
        ttk.Label(movement, text="نوع").grid(row=1, column=3, sticky="e", padx=5)
        ttk.Combobox(movement, textvariable=move_type, values=("ورود", "خروج"),
                     state="readonly", width=12).grid(row=2, column=3, sticky="ew", padx=5)

        search_var = tk.StringVar()
        searchbox = ttk.Frame(dialog); searchbox.pack(fill="x", padx=14, pady=4)
        ttk.Label(searchbox, text="جست‌وجوی کد یا نام کالا").pack(side="right", padx=5)
        ttk.Entry(searchbox, textvariable=search_var, justify="right", width=28).pack(side="right")

        box = ttk.LabelFrame(dialog, text="موجودی فعلی انبار", padding=8)
        box.pack(fill="both", expand=True, padx=12, pady=8)
        cols = ("sku","name","category","unit","incoming","outgoing","balance","minimum","status")
        tree = ttk.Treeview(box, columns=cols, show="headings", height=11)
        for col, title, width in zip(cols, ("کد","نام کالا","دسته‌بندی","واحد","ورود","خروج","موجودی","حد هشدار","وضعیت"),
                                     (85,160,110,60,85,85,85,85,90)):
            tree.heading(col, text=title, anchor="center"); tree.column(col, width=width, anchor="center")
        scroll=ttk.Scrollbar(box,orient="vertical",command=tree.yview)
        tree.configure(yscrollcommand=scroll.set); tree.pack(side="left",fill="both",expand=True); scroll.pack(side="right",fill="y")
        status_label=ttk.Label(dialog,text=""); status_label.pack(anchor="e",padx=16)
        item_ids={}

        def refresh():
            with self._connect() as db:
                rows=db.execute("""SELECT i.id,i.sku,i.item_name,i.category,i.unit,i.min_quantity,
                    COALESCE(SUM(CASE WHEN m.movement_type='in' THEN m.quantity ELSE 0 END),0) incoming,
                    COALESCE(SUM(CASE WHEN m.movement_type='out' THEN m.quantity ELSE 0 END),0) outgoing
                    FROM inventory_items i LEFT JOIN inventory_movements m ON m.item_id=i.id
                    GROUP BY i.id ORDER BY i.item_name""").fetchall()
            for node in tree.get_children(): tree.delete(node)
            item_ids.clear(); choices=[]; low=0; query=search_var.get().strip().casefold()
            for row in rows:
                balance=float(row["incoming"])-float(row["outgoing"])
                warning=balance <= float(row["min_quantity"])
                low += int(warning)
                if query and query not in row["sku"].casefold() and query not in row["item_name"].casefold(): continue
                label=f'{row["sku"]} | {row["item_name"]}'; choices.append(label); item_ids[label]=row["id"]
                tree.insert("","end",iid=str(row["id"]),values=(row["sku"],row["item_name"],row["category"],row["unit"],
                    f'{row["incoming"]:,.2f}',f'{row["outgoing"]:,.2f}',f'{balance:,.2f}',f'{row["min_quantity"]:,.2f}',
                    "کمبود" if warning else "موجود"))
            combo["values"]=choices
            if selected.get() not in choices: selected.set(choices[0] if choices else "")
            status_label.config(text=f"تعداد کالاها: {len(rows)} | کالاهای در حد هشدار یا کمتر: {low}")

        def add_product():
            try:
                limit=float(minimum.get().strip().replace(",",""))
                if limit < 0: raise ValueError("حد هشدار نمی‌تواند منفی باشد.")
            except ValueError as err:
                messagebox.showerror("مقدار نامعتبر",str(err),parent=dialog); return
            if not sku.get().strip() or not name.get().strip() or not unit.get().strip():
                messagebox.showwarning("اطلاعات ناقص","کد، نام و واحد کالا الزامی است.",parent=dialog); return
            try:
                with self._connect() as db:
                    db.execute("""INSERT INTO inventory_items(sku,item_name,category,unit,min_quantity,created_at)
                        VALUES(?,?,?,?,?,?)""",(sku.get().strip(),name.get().strip(),category.get().strip(),
                        unit.get().strip(),limit,datetime.now().isoformat(timespec="seconds")))
            except sqlite3.IntegrityError:
                messagebox.showerror("کد تکراری","این کد کالا قبلاً ثبت شده است.",parent=dialog); return
            sku.set(""); name.set(""); category.set(""); minimum.set("0"); refresh()

        def add_movement():
            item_id=item_ids.get(selected.get())
            if item_id is None:
                messagebox.showwarning("انتخاب کالا","ابتدا یک کالا تعریف و انتخاب کن.",parent=dialog); return
            try:
                amount=float(qty.get().strip().replace(",",""))
                day=date.fromisoformat(move_date.get().strip()).isoformat()
                if amount <= 0: raise ValueError("مقدار باید بیشتر از صفر باشد.")
            except ValueError as err:
                messagebox.showerror("اطلاعات نامعتبر",str(err),parent=dialog); return
            kind="in" if move_type.get()=="ورود" else "out"
            with self._connect() as db:
                current=db.execute("""SELECT COALESCE(SUM(CASE WHEN movement_type='in' THEN quantity ELSE -quantity END),0)
                    FROM inventory_movements WHERE item_id=?""",(item_id,)).fetchone()[0]
                if kind=="out" and amount > float(current):
                    messagebox.showerror("موجودی ناکافی",f"موجودی فعلی {float(current):,.2f} است.",parent=dialog); return
                db.execute("""INSERT INTO inventory_movements(item_id,movement_type,quantity,movement_date,notes,created_at)
                    VALUES(?,?,?,?,?,?)""",(item_id,kind,amount,day,notes.get().strip(),datetime.now().isoformat(timespec="seconds")))
            qty.set(""); notes.set(""); refresh()

        def export_csv():
            path=filedialog.asksaveasfilename(title="ذخیره گزارش انبار",defaultextension=".csv",
                filetypes=[("CSV","*.csv")],parent=dialog)
            if not path: return
            with self._connect() as db:
                rows=db.execute("""SELECT i.sku,i.item_name,i.category,i.unit,
                    COALESCE(SUM(CASE WHEN m.movement_type='in' THEN m.quantity ELSE 0 END),0) incoming,
                    COALESCE(SUM(CASE WHEN m.movement_type='out' THEN m.quantity ELSE 0 END),0) outgoing,i.min_quantity
                    FROM inventory_items i LEFT JOIN inventory_movements m ON m.item_id=i.id
                    GROUP BY i.id ORDER BY i.item_name""").fetchall()
            with open(path,"w",newline="",encoding="utf-8-sig") as output:
                writer=csv.writer(output); writer.writerow(["کد","نام","دسته‌بندی","واحد","ورود","خروج","موجودی","حد هشدار"])
                for row in rows: writer.writerow([row["sku"],row["item_name"],row["category"],row["unit"],
                    row["incoming"],row["outgoing"],row["incoming"]-row["outgoing"],row["min_quantity"]])
            messagebox.showinfo("گزارش آماده",f"گزارش ذخیره شد:\n{path}",parent=dialog)

        actions=ttk.Frame(dialog); actions.pack(fill="x",padx=12,pady=10)
        ttk.Button(actions,text="ثبت کالای جدید",command=add_product).pack(side="right",padx=4)
        ttk.Button(actions,text="ثبت ورود / خروج",command=add_movement).pack(side="right",padx=4)
        ttk.Button(actions,text="به‌روزرسانی",command=refresh).pack(side="right",padx=4)
        ttk.Button(actions,text="خروجی CSV",command=export_csv).pack(side="left",padx=4)
        ttk.Button(actions,text="بستن",command=dialog.destroy).pack(side="left",padx=4)
        search_var.trace_add("write",lambda *_:refresh())
        refresh()


    # مدیریت مستقل مشتریان، سفارش‌های ساخت و دریافت اقساط/پرداخت‌ها.
    def manage_customers_orders(self):
        dialog = tk.Toplevel(self)
        dialog.title("مدیریت مشتریان و سفارش‌های شرکت")
        dialog.geometry("1160x760")
        dialog.minsize(920, 620)
        dialog.transient(self)

        customer_box = ttk.LabelFrame(dialog, text="ثبت مشتری جدید", padding=10)
        customer_box.pack(fill="x", padx=12, pady=10)
        code_var, name_var = tk.StringVar(), tk.StringVar()
        phone_var, address_var = tk.StringVar(), tk.StringVar()
        for col, (label, var) in enumerate((("کد مشتری", code_var), ("نام مشتری", name_var),
                ("شماره تماس", phone_var), ("آدرس", address_var))):
            cell=ttk.Frame(customer_box); cell.grid(row=0,column=col,padx=5,sticky="ew")
            ttk.Label(cell,text=label).pack(anchor="e")
            ttk.Entry(cell,textvariable=var,justify="right",width=20).pack(fill="x",pady=4)
            customer_box.columnconfigure(col,weight=1)

        order_box=ttk.LabelFrame(dialog,text="ثبت سفارش جدید (مبالغ به افغانی)",padding=10)
        order_box.pack(fill="x",padx=12,pady=(0,8))
        customer_var, order_code_var = tk.StringVar(), tk.StringVar()
        product_var=tk.StringVar(value="دروازه")
        description_var=tk.StringVar()
        quantity_var=tk.StringVar(value="1")
        price_var, advance_var = tk.StringVar(value="0"), tk.StringVar(value="0")
        order_date_var=tk.StringVar(value=date.today().isoformat())
        due_date_var=tk.StringVar()
        order_fields=(("مشتری",customer_var),("کد سفارش",order_code_var),("نوع محصول",product_var),
            ("شرح سفارش",description_var),("تعداد",quantity_var),("قیمت واحد",price_var),
            ("پیش‌پرداخت",advance_var),("تاریخ سفارش",order_date_var),("تاریخ تحویل",due_date_var))
        customer_combo=None
        for col,(label,var) in enumerate(order_fields):
            cell=ttk.Frame(order_box); cell.grid(row=col//5,column=col%5,padx=5,pady=3,sticky="ew")
            ttk.Label(cell,text=label).pack(anchor="e")
            if col==0:
                customer_combo=ttk.Combobox(cell,textvariable=var,state="readonly",width=19)
                customer_combo.pack(fill="x",pady=3)
            elif col==2:
                ttk.Combobox(cell,textvariable=var,values=("دروازه","پنجره","PVC","سایر"),
                    state="readonly",width=17).pack(fill="x",pady=3)
            else:
                ttk.Entry(cell,textvariable=var,justify="right",width=18).pack(fill="x",pady=3)
            order_box.columnconfigure(col%5,weight=1)

        list_box=ttk.LabelFrame(dialog,text="سفارش‌ها و وضعیت پرداخت",padding=8)
        list_box.pack(fill="both",expand=True,padx=12,pady=8)
        search_var=tk.StringVar()
        searchrow=ttk.Frame(list_box); searchrow.pack(fill="x",pady=(0,6))
        ttk.Label(searchrow,text="جست‌وجو بر اساس کد سفارش یا مشتری").pack(side="right",padx=5)
        ttk.Entry(searchrow,textvariable=search_var,justify="right",width=30).pack(side="right")
        columns=("code","customer","product","quantity","total","paid","remaining","status","due")
        tree=ttk.Treeview(list_box,columns=columns,show="headings",height=10)
        for col,title,width in zip(columns,("کد سفارش","مشتری","محصول","تعداد","مجموع","پرداخت‌شده",
            "باقی‌مانده","وضعیت","تحویل"),(95,150,100,65,100,100,100,100,100)):
            tree.heading(col,text=title,anchor="center"); tree.column(col,width=width,anchor="center")
        scroll=ttk.Scrollbar(list_box,orient="vertical",command=tree.yview)
        tree.configure(yscrollcommand=scroll.set); tree.pack(side="left",fill="both",expand=True); scroll.pack(side="right",fill="y")
        status_var=tk.StringVar(value="در انتظار")
        ttk.Label(dialog,text="وضعیت سفارش انتخاب‌شده:").pack(anchor="e",padx=16)
        ttk.Combobox(dialog,textvariable=status_var,values=("در انتظار","در حال ساخت","آماده تحویل","تحویل‌شده","لغوشده"),
            state="readonly",width=18).pack(anchor="e",padx=16,pady=3)
        payment_row=ttk.Frame(dialog); payment_row.pack(fill="x",padx=12,pady=5)
        payment_var=tk.StringVar()
        ttk.Label(payment_row,text="مبلغ پرداخت جدید (افغانی)").pack(side="right",padx=5)
        ttk.Entry(payment_row,textvariable=payment_var,justify="center",width=16).pack(side="right",padx=5)
        payment_note_var=tk.StringVar()
        ttk.Label(payment_row,text="یادداشت پرداخت").pack(side="right",padx=5)
        ttk.Entry(payment_row,textvariable=payment_note_var,justify="right",width=25).pack(side="right",padx=5)

        customer_map={}
        def refresh_customers():
            with self._connect() as db:
                rows=db.execute("SELECT id,customer_code,full_name FROM customers ORDER BY full_name").fetchall()
            customer_map.clear()
            choices=[]
            for row in rows:
                label=f'{row["customer_code"]} | {row["full_name"]}'
                choices.append(label); customer_map[label]=row["id"]
            customer_combo["values"]=choices
            if customer_var.get() not in choices: customer_var.set(choices[0] if choices else "")

        def refresh_orders():
            with self._connect() as db:
                rows=db.execute("""SELECT o.id,o.order_code,c.full_name,o.product_type,o.quantity,o.total_amount,
                    o.status,o.due_date,o.advance_amount+COALESCE((SELECT SUM(p.amount) FROM order_payments p
                    WHERE p.order_id=o.id),0) AS paid
                    FROM orders o JOIN customers c ON c.id=o.customer_id ORDER BY o.id DESC""").fetchall()
            for node in tree.get_children(): tree.delete(node)
            query=search_var.get().strip().casefold()
            for row in rows:
                if query and query not in row["order_code"].casefold() and query not in row["full_name"].casefold():
                    continue
                remaining=float(row["total_amount"])-float(row["paid"])
                tree.insert("","end",iid=str(row["id"]),values=(row["order_code"],row["full_name"],
                    row["product_type"],f'{row["quantity"]:g}',f'{row["total_amount"]:,.2f}',
                    f'{row["paid"]:,.2f}',f'{remaining:,.2f}',row["status"],row["due_date"] or "—"))

        def add_customer():
            code,customer_name=code_var.get().strip(),name_var.get().strip()
            if not code or not customer_name:
                messagebox.showwarning("اطلاعات ناقص","کد و نام مشتری الزامی است.",parent=dialog); return
            try:
                with self._connect() as db:
                    db.execute("""INSERT INTO customers(customer_code,full_name,phone,address,created_at)
                        VALUES(?,?,?,?,?)""",(code,customer_name,phone_var.get().strip(),address_var.get().strip(),
                        datetime.now().isoformat(timespec="seconds")))
            except sqlite3.IntegrityError:
                messagebox.showerror("کد تکراری","این کد مشتری قبلاً ثبت شده است.",parent=dialog); return
            code_var.set(""); name_var.set(""); phone_var.set(""); address_var.set("")
            refresh_customers()

        def add_order():
            customer_id=customer_map.get(customer_var.get())
            if customer_id is None:
                messagebox.showwarning("انتخاب مشتری","ابتدا یک مشتری ثبت و انتخاب کن.",parent=dialog); return
            order_code=order_code_var.get().strip()
            description=description_var.get().strip()
            try:
                quantity=float(quantity_var.get().strip().replace(",",""))
                price=float(price_var.get().strip().replace(",",""))
                advance=float(advance_var.get().strip().replace(",",""))
                order_day=date.fromisoformat(order_date_var.get().strip()).isoformat()
                due_day=due_date_var.get().strip()
                if due_day: due_day=date.fromisoformat(due_day).isoformat()
                if quantity<=0 or price<0 or advance<0: raise ValueError("تعداد باید مثبت و قیمت و پیش‌پرداخت منفی نباشند.")
                total=quantity*price
                if advance>total: raise ValueError("پیش‌پرداخت نمی‌تواند از مجموع سفارش بیشتر باشد.")
                if not order_code: raise ValueError("کد سفارش الزامی است.")
            except ValueError as err:
                messagebox.showerror("اطلاعات نامعتبر",str(err),parent=dialog); return
            try:
                with self._connect() as db:
                    db.execute("""INSERT INTO orders(order_code,customer_id,product_type,description,quantity,
                        unit_price,total_amount,advance_amount,status,order_date,due_date,created_at)
                        VALUES(?,?,?,?,?,?,?,?,?,?,?,?)""",(order_code,customer_id,product_var.get(),description,
                        quantity,price,total,advance,"در انتظار",order_day,due_day,
                        datetime.now().isoformat(timespec="seconds")))
            except sqlite3.IntegrityError:
                messagebox.showerror("کد تکراری","این کد سفارش قبلاً ثبت شده است.",parent=dialog); return
            order_code_var.set(""); description_var.set(""); quantity_var.set("1"); price_var.set("0"); advance_var.set("0")
            refresh_orders()

        def selected_order():
            selected=tree.selection()
            if not selected:
                messagebox.showwarning("انتخاب سفارش","ابتدا یک سفارش را از جدول انتخاب کن.",parent=dialog); return None
            return int(selected[0])

        def change_status():
            order_id=selected_order()
            if order_id is None: return
            with self._connect() as db:
                db.execute("UPDATE orders SET status=? WHERE id=?",(status_var.get(),order_id))
            refresh_orders()

        def add_payment():
            order_id=selected_order()
            if order_id is None: return
            try:
                amount=float(payment_var.get().strip().replace(",",""))
                if amount<=0: raise ValueError("مبلغ پرداخت باید بیشتر از صفر باشد.")
            except ValueError as err:
                messagebox.showerror("مبلغ نامعتبر",str(err),parent=dialog); return
            with self._connect() as db:
                order=db.execute("""SELECT total_amount,advance_amount+COALESCE(
                    (SELECT SUM(amount) FROM order_payments WHERE order_id=orders.id),0) paid
                    FROM orders WHERE id=?""",(order_id,)).fetchone()
                remaining=float(order["total_amount"])-float(order["paid"])
                if amount>remaining:
                    messagebox.showerror("مبلغ بیش از باقی‌مانده",f"باقی‌مانده سفارش {remaining:,.2f} افغانی است.",parent=dialog); return
                db.execute("""INSERT INTO order_payments(order_id,payment_date,amount,notes,created_at)
                    VALUES(?,?,?,?,?)""",(order_id,date.today().isoformat(),amount,payment_note_var.get().strip(),
                    datetime.now().isoformat(timespec="seconds")))
            payment_var.set(""); payment_note_var.set(""); refresh_orders()

        def export_orders():
            path=filedialog.asksaveasfilename(title="ذخیره گزارش سفارش‌ها",defaultextension=".csv",
                filetypes=[("CSV","*.csv")],parent=dialog)
            if not path: return
            with self._connect() as db:
                rows=db.execute("""SELECT o.order_code,c.customer_code,c.full_name,o.product_type,o.description,
                    o.quantity,o.unit_price,o.total_amount,o.advance_amount+COALESCE(
                    (SELECT SUM(p.amount) FROM order_payments p WHERE p.order_id=o.id),0) paid,
                    o.status,o.order_date,o.due_date FROM orders o JOIN customers c ON c.id=o.customer_id
                    ORDER BY o.id DESC""").fetchall()
            with open(path,"w",newline="",encoding="utf-8-sig") as output:
                writer=csv.writer(output); writer.writerow(["کد سفارش","کد مشتری","مشتری","محصول","شرح",
                    "تعداد","قیمت واحد","مجموع","پرداخت‌شده","باقی‌مانده","وضعیت","تاریخ سفارش","تاریخ تحویل"])
                for row in rows: writer.writerow([row["order_code"],row["customer_code"],row["full_name"],
                    row["product_type"],row["description"],row["quantity"],row["unit_price"],row["total_amount"],
                    row["paid"],row["total_amount"]-row["paid"],row["status"],row["order_date"],row["due_date"]])
            messagebox.showinfo("گزارش آماده",f"گزارش سفارش‌ها ذخیره شد:\n{path}",parent=dialog)

        actions=ttk.Frame(dialog); actions.pack(fill="x",padx=12,pady=10)
        ttk.Button(actions,text="ثبت مشتری",command=add_customer).pack(side="right",padx=4)
        ttk.Button(actions,text="ثبت سفارش",command=add_order).pack(side="right",padx=4)
        ttk.Button(actions,text="ثبت پرداخت",command=add_payment).pack(side="right",padx=4)
        ttk.Button(actions,text="مواد و مصرف انبار",command=lambda: self.manage_order_materials(selected_order(), dialog)).pack(side="right",padx=4)
        ttk.Button(actions,text="تولید و اندازه‌گیری",command=lambda: self.manage_order_production(selected_order(), dialog)).pack(side="right",padx=4)
        ttk.Button(actions,text="گزارش کلی تولید",command=self.manage_production_report).pack(side="right",padx=4)
        ttk.Button(actions,text="تغییر وضعیت سفارش",command=change_status).pack(side="right",padx=4)
        ttk.Button(actions,text="به‌روزرسانی",command=refresh_orders).pack(side="right",padx=4)
        ttk.Button(actions,text="خروجی CSV",command=export_orders).pack(side="left",padx=4)
        ttk.Button(actions,text="بستن",command=dialog.destroy).pack(side="left",padx=4)
        search_var.trace_add("write",lambda *_:refresh_orders())
        refresh_customers(); refresh_orders()


    # مدیریت مستقل اندازه‌گیری‌ها و مراحل تولید هر سفارش.
    def manage_order_production(self, order_id, parent=None):
        if order_id is None: return
        with self._connect() as db:
            order=db.execute("SELECT order_code,product_type,description FROM orders WHERE id=?",(order_id,)).fetchone()
            if not order:
                messagebox.showerror("سفارش پیدا نشد","سفارش انتخاب‌شده وجود ندارد.",parent=parent); return
            now=datetime.now().isoformat(timespec="seconds")
            for step in ("اندازه‌گیری","برش","جوشکاری","مونتاژ","رنگ‌کاری و پرداخت","کنترل کیفیت","آماده تحویل"):
                db.execute("""INSERT OR IGNORE INTO production_steps(order_id,step_name,created_at,updated_at) VALUES(?,?,?,?)""",(order_id,step,now,now))
        dialog=tk.Toplevel(self); dialog.title(f"تولید و اندازه‌گیری | سفارش {order['order_code']}")
        dialog.geometry("1120x760"); dialog.minsize(900,620); dialog.transient(parent or self)
        ttk.Label(dialog,text=f"سفارش: {order['order_code']} | محصول: {order['product_type']} | {order['description']}",font=("Tahoma",11,"bold")).pack(anchor="e",padx=14,pady=9)
        progress=tk.StringVar(value="پیشرفت تولید: ۰٪")
        ttk.Label(dialog,textvariable=progress,font=("Tahoma",11,"bold")).pack(anchor="e",padx=14)
        box=ttk.LabelFrame(dialog,text="مراحل تولید و مسئول هر مرحله",padding=8); box.pack(fill="both",expand=True,padx=12,pady=7)
        cols=("step","person","status","start","end","notes"); tree=ttk.Treeview(box,columns=cols,show="headings",height=8)
        for c,t,w in zip(cols,("مرحله","مسئول","وضعیت","شروع","پایان","یادداشت"),(150,130,110,105,105,230)):
            tree.heading(c,text=t); tree.column(c,width=w,anchor="center")
        tree.pack(fill="both",expand=True,side="left")
        sc=ttk.Scrollbar(box,orient="vertical",command=tree.yview); tree.configure(yscrollcommand=sc.set); sc.pack(side="right",fill="y")
        edit=ttk.LabelFrame(dialog,text="ویرایش مرحله انتخاب‌شده",padding=8); edit.pack(fill="x",padx=12,pady=5)
        person,status,start,end,notes=[tk.StringVar() for _ in range(5)]; status.set("در انتظار")
        for i,(label,var) in enumerate((("مسئول",person),("وضعیت",status),("تاریخ شروع YYYY-MM-DD",start),("تاریخ پایان YYYY-MM-DD",end),("یادداشت",notes))):
            cell=ttk.Frame(edit); cell.grid(row=0,column=i,padx=4,sticky="ew"); ttk.Label(cell,text=label).pack(anchor="e")
            if i==1: ttk.Combobox(cell,textvariable=var,values=("در انتظار","در حال انجام","تکمیل‌شده"),state="readonly",width=17).pack(fill="x",pady=3)
            else: ttk.Entry(cell,textvariable=var,justify="right",width=22).pack(fill="x",pady=3)
            edit.columnconfigure(i,weight=1)
        def refresh_steps():
            with self._connect() as db: rows=db.execute("SELECT * FROM production_steps WHERE order_id=? ORDER BY id",(order_id,)).fetchall()
            for n in tree.get_children(): tree.delete(n)
            for r in rows: tree.insert("","end",iid=str(r["id"]),values=(r["step_name"],r["assigned_to"],r["status"],r["start_date"] or "—",r["end_date"] or "—",r["notes"]))
            done=sum(r["status"]=="تکمیل‌شده" for r in rows); total=len(rows)
            progress.set(f"پیشرفت تولید: {int(done*100/total) if total else 0}٪  ({done} از {total} مرحله)")
        def load_step(_event=None):
            sel=tree.selection()
            if not sel:return
            with self._connect() as db:r=db.execute("SELECT * FROM production_steps WHERE id=? AND order_id=?",(int(sel[0]),order_id)).fetchone()
            if r:
                for var,key in ((person,"assigned_to"),(status,"status"),(start,"start_date"),(end,"end_date"),(notes,"notes")):var.set(r[key])
        def save_step():
            sel=tree.selection()
            if not sel:messagebox.showwarning("انتخاب مرحله","ابتدا یک مرحله را انتخاب کن.",parent=dialog);return
            s,e=start.get().strip(),end.get().strip()
            try:
                if s:date.fromisoformat(s)
                if e:date.fromisoformat(e)
                if s and e and e<s:raise ValueError("تاریخ پایان نمی‌تواند پیش از تاریخ شروع باشد.")
                if status.get()=="تکمیل‌شده" and not s:raise ValueError("برای تکمیل مرحله، تاریخ شروع را وارد کن.")
                if status.get()=="تکمیل‌شده" and not e:e=date.today().isoformat();end.set(e)
            except ValueError as err:messagebox.showerror("تاریخ نامعتبر",str(err),parent=dialog);return
            with self._connect() as db:db.execute("""UPDATE production_steps SET assigned_to=?,status=?,start_date=?,end_date=?,notes=?,updated_at=? WHERE id=? AND order_id=?""",(person.get().strip(),status.get(),s,e,notes.get().strip(),datetime.now().isoformat(timespec="seconds"),int(sel[0]),order_id))
            refresh_steps()
        tree.bind("<<TreeviewSelect>>",load_step)
        ttk.Button(edit,text="ذخیره تغییرات مرحله",command=save_step).grid(row=1,column=0,columnspan=5,pady=5)
        mb=ttk.LabelFrame(dialog,text="ثبت اندازه‌گیری محصول (واحد پیش‌فرض cm)",padding=8);mb.pack(fill="both",expand=True,padx=12,pady=7)
        name,width,height,depth,unit,qty,mnote=[tk.StringVar() for _ in range(7)];unit.set("cm");qty.set("1")
        for i,(label,var) in enumerate((("نام قطعه/محل",name),("عرض",width),("ارتفاع",height),("عمق",depth),("واحد",unit),("تعداد",qty),("یادداشت",mnote))):
            cell=ttk.Frame(mb);cell.grid(row=0,column=i,padx=3,sticky="ew");ttk.Label(cell,text=label).pack(anchor="e");ttk.Entry(cell,textvariable=var,justify="right",width=13).pack(fill="x",pady=3);mb.columnconfigure(i,weight=1)
        mcols=("name","width","height","depth","unit","qty","notes");mt=ttk.Treeview(mb,columns=mcols,show="headings",height=5)
        for c,t,w in zip(mcols,("قطعه/محل","عرض","ارتفاع","عمق","واحد","تعداد","یادداشت"),(150,80,80,80,65,65,250)):mt.heading(c,text=t);mt.column(c,width=w,anchor="center")
        mt.grid(row=1,column=0,columnspan=7,sticky="nsew",pady=5)
        def refresh_measurements():
            with self._connect() as db:rows=db.execute("SELECT * FROM order_measurements WHERE order_id=? ORDER BY id DESC",(order_id,)).fetchall()
            for n in mt.get_children():mt.delete(n)
            for r in rows:mt.insert("","end",iid=str(r["id"]),values=(r["measurement_name"],r["width"] if r["width"] is not None else "",r["height"] if r["height"] is not None else "",r["depth"] if r["depth"] is not None else "",r["unit"],r["quantity"],r["notes"]))
        def add_measurement():
            if not name.get().strip():messagebox.showwarning("نام اندازه","نام قطعه یا محل را وارد کن.",parent=dialog);return
            try:
                def num(v):return None if not v.strip() else float(v.strip().replace(",",""))
                w,h,d=num(width.get()),num(height.get()),num(depth.get());q=float(qty.get().strip().replace(",",""))
                if q<=0 or any(v is not None and v<0 for v in (w,h,d)):raise ValueError("تعداد باید مثبت و اندازه‌ها منفی نباشند.")
            except ValueError as err:messagebox.showerror("اندازه نامعتبر",str(err),parent=dialog);return
            with self._connect() as db:db.execute("""INSERT INTO order_measurements(order_id,measurement_name,width,height,depth,unit,quantity,notes,created_at) VALUES(?,?,?,?,?,?,?,?,?)""",(order_id,name.get().strip(),w,h,d,unit.get().strip() or "cm",q,mnote.get().strip(),datetime.now().isoformat(timespec="seconds")))
            for v in (name,width,height,depth,mnote):v.set("")
            qty.set("1");refresh_measurements()
        def delete_measurement():
            sel=mt.selection()
            if not sel:messagebox.showwarning("انتخاب اندازه","ابتدا یک اندازه را انتخاب کن.",parent=dialog);return
            if not messagebox.askyesno("تأیید حذف","اندازه انتخاب‌شده حذف شود؟",parent=dialog):return
            with self._connect() as db:db.execute("DELETE FROM order_measurements WHERE id=? AND order_id=?",(int(sel[0]),order_id))
            refresh_measurements()
        actions=ttk.Frame(mb);actions.grid(row=2,column=0,columnspan=7,sticky="e")
        ttk.Button(actions,text="ثبت اندازه‌گیری",command=add_measurement).pack(side="right",padx=4)
        ttk.Button(actions,text="حذف اندازه انتخاب‌شده",command=delete_measurement).pack(side="right",padx=4)
        ttk.Label(dialog,text="وضعیت کلی سفارش خودکار تغییر نمی‌کند؛ آن را جداگانه در بخش سفارش‌ها مدیریت کن.",foreground="#8a4b08").pack(anchor="e",padx=14,pady=5)
        refresh_steps();refresh_measurements()


    # گزارش تجمیعی تولید برای همه سفارش‌ها، همراه با خروجی CSV.
    def manage_production_report(self):
        dialog = tk.Toplevel(self)
        dialog.title("گزارش کلی تولید و کارگاه")
        dialog.geometry("1120x680")
        dialog.minsize(900, 560)
        dialog.transient(self)
        summary_var = tk.StringVar(value="در حال بارگذاری گزارش...")
        ttk.Label(dialog, textvariable=summary_var, font=("Tahoma", 11, "bold")).pack(anchor="e", padx=14, pady=10)
        search_var = tk.StringVar()
        search_row = ttk.Frame(dialog)
        search_row.pack(fill="x", padx=12, pady=5)
        ttk.Label(search_row, text="جست‌وجو (کد سفارش، مشتری یا مسئول)").pack(side="right", padx=5)
        ttk.Entry(search_row, textvariable=search_var, justify="right", width=34).pack(side="right")
        columns = ("code", "customer", "product", "progress", "completed", "pending", "assignees", "due", "status")
        tree = ttk.Treeview(dialog, columns=columns, show="headings")
        headings = ("کد سفارش", "مشتری", "محصول", "پیشرفت", "تکمیل", "باقی‌مانده", "مسئولان", "تحویل مورد انتظار", "وضعیت سفارش")
        widths = (100, 135, 90, 85, 70, 80, 190, 115, 105)
        for col, title, width in zip(columns, headings, widths):
            tree.heading(col, text=title)
            tree.column(col, width=width, anchor="center")
        tree.pack(fill="both", expand=True, padx=12, pady=6)
        scroll = ttk.Scrollbar(dialog, orient="vertical", command=tree.yview)
        tree.configure(yscrollcommand=scroll.set)
        scroll.pack(side="right", fill="y", padx=(0, 8), pady=6)
        report_rows = []

        def refresh_tree():
            for node in tree.get_children():
                tree.delete(node)
            query = search_var.get().strip().casefold()
            visible = []
            for row in report_rows:
                searchable = " ".join((row["code"], row["customer"], row["assignees"])).casefold()
                if query and query not in searchable:
                    continue
                visible.append(row)
                tree.insert("", "end", iid=str(row["id"]), values=(
                    row["code"], row["customer"], row["product"], f'{row["progress"]}٪',
                    row["completed"], row["pending"], row["assignees"] or "—",
                    row["due"] or "—", row["status"]))
            total = len(report_rows)
            complete = sum(1 for row in report_rows if row["progress"] == 100)
            summary_var.set(f"کل سفارش‌ها: {total} | تکمیل تولید: {complete} | نیازمند ادامه کار: {total-complete} | نمایش فعلی: {len(visible)}")

        def load_report():
            report_rows.clear()
            with self._connect() as db:
                orders = db.execute("""SELECT o.id,o.order_code,c.full_name,o.product_type,o.due_date,o.status
                    FROM orders o JOIN customers c ON c.id=o.customer_id ORDER BY o.id DESC""").fetchall()
                for order in orders:
                    steps = db.execute("SELECT status,assigned_to FROM production_steps WHERE order_id=? ORDER BY id",
                                       (order["id"],)).fetchall()
                    total = len(steps)
                    done = sum(1 for step in steps if step["status"] == "تکمیل‌شده")
                    assignees = sorted({step["assigned_to"].strip() for step in steps if step["assigned_to"].strip()})
                    report_rows.append({
                        "id": order["id"], "code": order["order_code"], "customer": order["full_name"],
                        "product": order["product_type"], "progress": int(done * 100 / total) if total else 0,
                        "completed": done, "pending": total-done, "assignees": "، ".join(assignees),
                        "due": order["due_date"] or "", "status": order["status"]
                    })
            refresh_tree()

        def open_selected():
            selected = tree.selection()
            if not selected:
                messagebox.showwarning("انتخاب سفارش", "ابتدا یک سفارش را انتخاب کن.", parent=dialog)
                return
            self.manage_order_production(int(selected[0]), dialog)

        def export_report():
            path = filedialog.asksaveasfilename(title="ذخیره گزارش کلی تولید", defaultextension=".csv",
                filetypes=[("CSV", "*.csv")], parent=dialog)
            if not path:
                return
            query = search_var.get().strip().casefold()
            with open(path, "w", newline="", encoding="utf-8-sig") as output:
                writer = csv.writer(output)
                writer.writerow(["کد سفارش", "مشتری", "محصول", "پیشرفت درصدی", "مراحل تکمیل‌شده",
                                 "مراحل باقی‌مانده", "مسئولان", "تاریخ تحویل مورد انتظار", "وضعیت سفارش"])
                for row in report_rows:
                    searchable = " ".join((row["code"], row["customer"], row["assignees"])).casefold()
                    if query and query not in searchable:
                        continue
                    writer.writerow([row["code"], row["customer"], row["product"], row["progress"],
                                     row["completed"], row["pending"], row["assignees"], row["due"], row["status"]])
            messagebox.showinfo("گزارش آماده", f"گزارش تولید ذخیره شد:\n{path}", parent=dialog)

        actions = ttk.Frame(dialog)
        actions.pack(fill="x", padx=12, pady=10)
        ttk.Button(actions, text="بازکردن مراحل سفارش", command=open_selected).pack(side="right", padx=4)
        ttk.Button(actions, text="به‌روزرسانی", command=load_report).pack(side="right", padx=4)
        ttk.Button(actions, text="خروجی CSV", command=export_report).pack(side="left", padx=4)
        ttk.Button(actions, text="بستن", command=dialog.destroy).pack(side="left", padx=4)
        search_var.trace_add("write", lambda *_: refresh_tree())
        load_report()


    # برنامه‌ریزی مواد هر سفارش و ثبت خروج فقط پس از تأیید صریح کاربر.
    def manage_order_materials(self, order_id, parent=None):
        if order_id is None:
            return
        with self._connect() as db:
            order = db.execute("SELECT order_code FROM orders WHERE id=?", (order_id,)).fetchone()
        if not order:
            messagebox.showerror("سفارش پیدا نشد", "سفارش انتخاب‌شده دیگر وجود ندارد.", parent=parent)
            return

        dialog = tk.Toplevel(self)
        dialog.title(f"مواد و مصرف انبار | سفارش {order['order_code']}")
        dialog.geometry("980x650")
        dialog.minsize(780, 520)
        dialog.transient(parent or self)

        form = ttk.LabelFrame(dialog, text="تعریف مواد موردنیاز سفارش", padding=10)
        form.pack(fill="x", padx=12, pady=10)
        item_var, required_var = tk.StringVar(), tk.StringVar()
        ttk.Label(form, text="کالای انبار").grid(row=0, column=3, padx=5, sticky="e")
        item_combo = ttk.Combobox(form, textvariable=item_var, state="readonly", width=35)
        item_combo.grid(row=1, column=3, padx=5, pady=4, sticky="ew")
        ttk.Label(form, text="مقدار موردنیاز").grid(row=0, column=2, padx=5, sticky="e")
        ttk.Entry(form, textvariable=required_var, justify="right", width=18).grid(row=1, column=2, padx=5, pady=4)
        form.columnconfigure(3, weight=1)

        cols=("sku","name","unit","required","issued","remaining","stock")
        tree=ttk.Treeview(dialog,columns=cols,show="headings",height=13)
        for col,title,width in zip(cols,("کد کالا","نام کالا","واحد","موردنیاز","مصرف‌شده","باقی‌مانده","موجودی فعلی"),
                                   (100,190,80,110,110,110,110)):
            tree.heading(col,text=title,anchor="center"); tree.column(col,width=width,anchor="center")
        scroll=ttk.Scrollbar(dialog,orient="vertical",command=tree.yview)
        tree.configure(yscrollcommand=scroll.set)
        tree.pack(side="left",fill="both",expand=True,padx=(12,0),pady=8)
        scroll.pack(side="left",fill="y",pady=8)
        item_map={}

        def load_items():
            with self._connect() as db:
                rows=db.execute("""SELECT i.id,i.sku,i.item_name,i.unit,
                    COALESCE(SUM(CASE WHEN m.movement_type='in' THEN m.quantity ELSE -m.quantity END),0) balance
                    FROM inventory_items i LEFT JOIN inventory_movements m ON m.item_id=i.id
                    GROUP BY i.id ORDER BY i.item_name""").fetchall()
            item_map.clear(); choices=[]
            for row in rows:
                label=f'{row["sku"]} | {row["item_name"]} ({row["unit"]})'
                choices.append(label); item_map[label]=row["id"]
            item_combo["values"]=choices
            if item_var.get() not in choices: item_var.set(choices[0] if choices else "")

        def refresh():
            with self._connect() as db:
                rows=db.execute("""SELECT om.id,i.sku,i.item_name,i.unit,om.required_quantity,om.issued_quantity,
                    om.required_quantity-om.issued_quantity remaining,
                    COALESCE((SELECT SUM(CASE WHEN im.movement_type='in' THEN im.quantity ELSE -im.quantity END)
                    FROM inventory_movements im WHERE im.item_id=i.id),0) balance
                    FROM order_materials om JOIN inventory_items i ON i.id=om.item_id
                    WHERE om.order_id=? ORDER BY i.item_name""",(order_id,)).fetchall()
            for node in tree.get_children(): tree.delete(node)
            for row in rows:
                tree.insert("","end",iid=str(row["id"]),values=(row["sku"],row["item_name"],row["unit"],
                    f'{row["required_quantity"]:g}',f'{row["issued_quantity"]:g}',
                    f'{row["remaining"]:g}',f'{row["balance"]:g}'))

        def add_requirement():
            item_id=item_map.get(item_var.get())
            if item_id is None:
                messagebox.showwarning("انتخاب کالا","ابتدا کالا را در بخش انبار تعریف کن.",parent=dialog); return
            try:
                amount=float(required_var.get().strip().replace(",",""))
                if amount<=0: raise ValueError("مقدار موردنیاز باید بیشتر از صفر باشد.")
            except ValueError as err:
                messagebox.showerror("مقدار نامعتبر",str(err),parent=dialog); return
            try:
                with self._connect() as db:
                    db.execute("""INSERT INTO order_materials(order_id,item_id,required_quantity,issued_quantity,created_at)
                        VALUES(?,?,?,0,?) ON CONFLICT(order_id,item_id) DO UPDATE SET
                        required_quantity=order_materials.required_quantity+excluded.required_quantity""",
                        (order_id,item_id,amount,datetime.now().isoformat(timespec="seconds")))
            except sqlite3.IntegrityError as err:
                messagebox.showerror("ثبت ناموفق",str(err),parent=dialog); return
            required_var.set(""); refresh()

        def issue_selected():
            selected=tree.selection()
            if not selected:
                messagebox.showwarning("انتخاب مواد","یک ردیف از مواد سفارش را انتخاب کن.",parent=dialog); return
            material_id=int(selected[0])
            with self._connect() as db:
                # قفل نوشتن پیش از خواندن موجودی؛ جلوگیری از صدور هم‌زمان و دوباره.
                db.execute("BEGIN IMMEDIATE")
                row=db.execute("""SELECT om.item_id,om.required_quantity,om.issued_quantity,
                    i.sku,i.item_name,
                    COALESCE((SELECT SUM(CASE WHEN movement_type='in' THEN quantity ELSE -quantity END)
                    FROM inventory_movements WHERE item_id=i.id),0) balance
                    FROM order_materials om JOIN inventory_items i ON i.id=om.item_id
                    WHERE om.id=? AND om.order_id=?""",(material_id,order_id)).fetchone()
                if not row:
                    messagebox.showerror("یافت نشد","ردیف مواد پیدا نشد.",parent=dialog); return
                remaining=float(row["required_quantity"])-float(row["issued_quantity"])
                if remaining<=0:
                    messagebox.showinfo("تکمیل شده","تمام مقدار موردنیاز قبلاً از انبار صادر شده است.",parent=dialog); return
                if remaining>float(row["balance"]):
                    messagebox.showerror("موجودی ناکافی",
                        f'برای {row["item_name"]} مقدار {remaining:g} نیاز است، اما موجودی {float(row["balance"]):g} است.',
                        parent=dialog); return
                if not messagebox.askyesno("تأیید خروج از انبار",
                    f'آیا خروج {remaining:g} {row["item_name"]} برای سفارش {order["order_code"]} ثبت شود؟',
                    parent=dialog):
                    return
                db.execute("""INSERT INTO inventory_movements(item_id,movement_type,quantity,movement_date,notes,created_at)
                    VALUES(?,'out',?,?,?,?)""",(row["item_id"],remaining,date.today().isoformat(),
                    f'مصرف سفارش {order["order_code"]}',datetime.now().isoformat(timespec="seconds")))
                db.execute("UPDATE order_materials SET issued_quantity=issued_quantity+? WHERE id=?",
                    (remaining,material_id))
            refresh()

        actions=ttk.Frame(dialog); actions.pack(fill="x",padx=12,pady=10)
        ttk.Button(actions,text="افزودن مقدار موردنیاز",command=add_requirement).pack(side="right",padx=4)
        ttk.Button(actions,text="ثبت خروج مقدار باقی‌مانده با تأیید",command=issue_selected).pack(side="right",padx=4)
        ttk.Button(actions,text="به‌روزرسانی",command=refresh).pack(side="right",padx=4)
        ttk.Button(actions,text="بستن",command=dialog.destroy).pack(side="left",padx=4)
        load_items(); refresh()


    # مدیریت مستقل ابزارهای بادوام کارگاه؛ جدا از مواد مصرفی انبار.
    def manage_workshop_tools(self):
        dialog = tk.Toplevel(self)
        dialog.title("مدیریت ابزارهای کارگاه")
        dialog.geometry("1120x720")
        dialog.minsize(900, 600)
        dialog.transient(self)

        tabs = ttk.Notebook(dialog)
        tools_tab = ttk.Frame(tabs, padding=10)
        assign_tab = ttk.Frame(tabs, padding=10)
        report_tab = ttk.Frame(tabs, padding=10)
        tabs.add(tools_tab, text="تعریف ابزار")
        tabs.add(assign_tab, text="تحویل و بازگشت")
        tabs.add(report_tab, text="گزارش ابزارها")
        tabs.pack(fill="both", expand=True, padx=10, pady=10)

        tool_code_var, tool_name_var = tk.StringVar(), tk.StringVar()
        category_var, total_var = tk.StringVar(), tk.StringVar(value="1")
        unit_var, tool_notes_var = tk.StringVar(value="عدد"), tk.StringVar()
        form = ttk.LabelFrame(tools_tab, text="ثبت ابزار جدید", padding=10)
        form.pack(fill="x", pady=(0, 10))
        fields = (("کد یکتای ابزار", tool_code_var), ("نام ابزار", tool_name_var),
                  ("دسته‌بندی", category_var), ("تعداد کل", total_var),
                  ("واحد", unit_var), ("یادداشت", tool_notes_var))
        for index, (label, variable) in enumerate(fields):
            box = ttk.Frame(form)
            box.grid(row=0, column=index, padx=4, sticky="ew")
            ttk.Label(box, text=label).pack(anchor="e")
            ttk.Entry(box, textvariable=variable, justify="right", width=16).pack(fill="x")
            form.columnconfigure(index, weight=1)

        tool_tree = self._make_tree(tools_tab,
            ("code", "name", "category", "total", "assigned", "available", "unit"),
            ("کد", "نام ابزار", "دسته", "کل", "نزد کارمندان", "موجود", "واحد"),
            (90, 180, 120, 75, 110, 75, 65))

        employee_map, tool_map = {}, {}
        employee_var, tool_var = tk.StringVar(), tk.StringVar()
        quantity_var, due_var, assignment_notes_var = tk.StringVar(value="1"), tk.StringVar(), tk.StringVar()
        assign_form = ttk.LabelFrame(assign_tab, text="تحویل ابزار به کارمند فعال", padding=10)
        assign_form.pack(fill="x", pady=(0, 10))
        for index, (label, variable) in enumerate((
            ("ابزار", tool_var), ("کارمند", employee_var),
            ("تعداد", quantity_var), ("موعد بازگشت YYYY-MM-DD", due_var),
            ("یادداشت", assignment_notes_var)
        )):
            box = ttk.Frame(assign_form)
            box.grid(row=0, column=index, padx=4, sticky="ew")
            ttk.Label(box, text=label).pack(anchor="e")
            if index < 2:
                widget = ttk.Combobox(box, textvariable=variable, state="readonly", width=20)
            else:
                widget = ttk.Entry(box, textvariable=variable, justify="right", width=18)
            widget.pack(fill="x")
            assign_form.columnconfigure(index, weight=1)

        assignment_tree = self._make_tree(assign_tab,
            ("id", "tool", "employee", "assigned", "returned", "remaining", "date", "due", "status"),
            ("شناسه", "ابزار", "کارمند", "تحویلی", "برگشتی", "نزد کارمند", "تاریخ تحویل", "موعد", "وضعیت"),
            (55, 140, 140, 70, 70, 85, 100, 100, 100))

        report_search = tk.StringVar()
        report_bar = ttk.Frame(report_tab)
        report_bar.pack(fill="x", pady=(0, 8))
        ttk.Label(report_bar, text="جست‌وجو در ابزار، کارمند یا کد").pack(side="right", padx=5)
        ttk.Entry(report_bar, textvariable=report_search, justify="right", width=32).pack(side="right")
        report_tree = self._make_tree(report_tab,
            ("tool", "code", "employee", "remaining", "due", "status"),
            ("ابزار", "کد ابزار", "کارمند", "نزد کارمند", "موعد بازگشت", "وضعیت"),
            (180, 100, 180, 100, 120, 110))
        report_status = ttk.Label(report_tab, text="")
        report_status.pack(anchor="e", pady=5)

        def refresh_tools():
            with self._connect() as db:
                rows = db.execute("""SELECT t.id,t.tool_code,t.tool_name,t.category,t.total_quantity,t.unit,
                    COALESCE(SUM(a.assigned_quantity-a.returned_quantity),0) assigned
                    FROM workshop_tools t LEFT JOIN tool_assignments a ON a.tool_id=t.id
                    GROUP BY t.id ORDER BY t.tool_name""").fetchall()
            for node in tool_tree.get_children(): tool_tree.delete(node)
            tool_map.clear()
            choices=[]
            for row in rows:
                available=float(row["total_quantity"])-float(row["assigned"])
                label=f'{row["tool_code"]} | {row["tool_name"]}'
                tool_map[label]=row["id"]; choices.append(label)
                tool_tree.insert("", "end", iid=str(row["id"]), values=(
                    row["tool_code"],row["tool_name"],row["category"],
                    f'{row["total_quantity"]:g}',f'{row["assigned"]:g}',
                    f'{available:g}',row["unit"]))
            tool_var.set(tool_var.get() if tool_var.get() in choices else (choices[0] if choices else ""))

        def refresh_employees_for_tools():
            with self._connect() as db:
                rows=db.execute("SELECT id,employee_code,full_name FROM employees WHERE active=1 ORDER BY full_name").fetchall()
            employee_map.clear(); choices=[]
            for row in rows:
                label=f'{row["employee_code"]} | {row["full_name"]}'
                employee_map[label]=row["id"]; choices.append(label)
            employee_box["values"]=choices
            if employee_var.get() not in choices: employee_var.set(choices[0] if choices else "")

        def refresh_assignments():
            with self._connect() as db:
                rows=db.execute("""SELECT a.*,t.tool_name,e.full_name,
                    a.assigned_quantity-a.returned_quantity remaining
                    FROM tool_assignments a JOIN workshop_tools t ON t.id=a.tool_id
                    JOIN employees e ON e.id=a.employee_id
                    WHERE a.returned_quantity<a.assigned_quantity ORDER BY a.assigned_date DESC,a.id DESC""").fetchall()
            for node in assignment_tree.get_children(): assignment_tree.delete(node)
            for row in rows:
                assignment_tree.insert("","end",iid=str(row["id"]),values=(
                    row["id"],row["tool_name"],row["full_name"],f'{row["assigned_quantity"]:g}',
                    f'{row["returned_quantity"]:g}',f'{row["remaining"]:g}',row["assigned_date"],
                    row["due_date"],row["status"]))

        def refresh_report():
            query=report_search.get().strip()
            with self._connect() as db:
                rows=db.execute("""SELECT t.tool_name,t.tool_code,e.full_name,
                    a.assigned_quantity-a.returned_quantity remaining,a.due_date,a.status
                    FROM tool_assignments a JOIN workshop_tools t ON t.id=a.tool_id
                    JOIN employees e ON e.id=a.employee_id
                    WHERE a.returned_quantity<a.assigned_quantity
                    AND (t.tool_name LIKE ? OR t.tool_code LIKE ? OR e.full_name LIKE ?)
                    ORDER BY CASE WHEN a.due_date<>'' AND a.due_date<? THEN 0 ELSE 1 END,a.due_date""",
                    (f"%{query}%",f"%{query}%",f"%{query}%",date.today().isoformat())).fetchall()
            for node in report_tree.get_children(): report_tree.delete(node)
            overdue=0
            for row in rows:
                late=bool(row["due_date"] and row["due_date"]<date.today().isoformat())
                overdue+=int(late)
                report_tree.insert("","end",values=(row["tool_name"],row["tool_code"],row["full_name"],
                    f'{row["remaining"]:g}',row["due_date"],"دیرکرد" if late else "نزد کارمند"))
            report_status.config(text=f"تعداد ردیف‌ها: {len(rows)} | موارد دارای دیرکرد: {overdue}")

        def refresh_all_tools():
            refresh_tools(); refresh_employees_for_tools(); refresh_assignments(); refresh_report()

        def add_tool():
            code,name=tool_code_var.get().strip(),tool_name_var.get().strip()
            if not code or not name:
                messagebox.showwarning("اطلاعات ناقص","کد و نام ابزار را وارد کن.",parent=dialog); return
            try:
                total=float(total_var.get().strip().replace(",",""))
                if total<=0: raise ValueError("تعداد کل باید بیشتر از صفر باشد.")
            except ValueError as err:
                messagebox.showerror("تعداد نامعتبر",str(err),parent=dialog); return
            try:
                with self._connect() as db:
                    db.execute("""INSERT INTO workshop_tools(tool_code,tool_name,category,total_quantity,unit,notes,created_at)
                        VALUES(?,?,?,?,?,?,?)""",(code,name,category_var.get().strip(),total,
                        unit_var.get().strip() or "عدد",tool_notes_var.get().strip(),datetime.now().isoformat(timespec="seconds")))
            except sqlite3.IntegrityError:
                messagebox.showerror("کد تکراری","این کد ابزار قبلاً ثبت شده است.",parent=dialog); return
            for variable in (tool_code_var,tool_name_var,category_var,tool_notes_var): variable.set("")
            total_var.set("1"); refresh_all_tools()

        def assign_tool():
            tool_id=tool_map.get(tool_var.get()); employee_id=employee_map.get(employee_var.get())
            if tool_id is None or employee_id is None:
                messagebox.showwarning("انتخاب لازم است","ابزار و کارمند فعال را انتخاب کن.",parent=dialog); return
            try:
                amount=float(quantity_var.get().strip().replace(",",""))
                if amount<=0: raise ValueError("تعداد تحویل باید بیشتر از صفر باشد.")
                due=due_var.get().strip()
                if due: date.fromisoformat(due)
            except ValueError as err:
                messagebox.showerror("مقدار یا تاریخ نامعتبر",str(err),parent=dialog); return
            with self._connect() as db:
                db.execute("BEGIN IMMEDIATE")
                tool=db.execute("""SELECT t.total_quantity-COALESCE(SUM(a.assigned_quantity-a.returned_quantity),0) available
                    FROM workshop_tools t LEFT JOIN tool_assignments a ON a.tool_id=t.id
                    WHERE t.id=? GROUP BY t.id""",(tool_id,)).fetchone()
                if not tool or amount>float(tool["available"]):
                    messagebox.showerror("موجودی ناکافی",f"مقدار قابل تحویل: {float(tool['available']) if tool else 0:g}",parent=dialog); return
                db.execute("""INSERT INTO tool_assignments(tool_id,employee_id,assigned_quantity,returned_quantity,
                    assigned_date,due_date,status,notes,created_at) VALUES(?,?,?,0,?,?,'نزد کارمند',?,?)""",
                    (tool_id,employee_id,amount,date.today().isoformat(),due,assignment_notes_var.get().strip(),
                    datetime.now().isoformat(timespec="seconds")))
            quantity_var.set("1"); assignment_notes_var.set(""); refresh_all_tools()

        def return_tool():
            selected=assignment_tree.selection()
            if not selected:
                messagebox.showwarning("انتخاب تحویل","یک ردیف تحویل باز را انتخاب کن.",parent=dialog); return
            assignment_id=int(selected[0])
            amount_text=simpledialog.askstring("بازگشت ابزار","چه تعداد ابزار بازگردانده شد؟",parent=dialog)
            if amount_text is None: return
            try:
                amount=float(amount_text.strip().replace(",",""))
                if amount<=0: raise ValueError("تعداد بازگشت باید بیشتر از صفر باشد.")
            except ValueError as err:
                messagebox.showerror("تعداد نامعتبر",str(err),parent=dialog); return
            with self._connect() as db:
                db.execute("BEGIN IMMEDIATE")
                row=db.execute("SELECT assigned_quantity,returned_quantity FROM tool_assignments WHERE id=?",
                    (assignment_id,)).fetchone()
                if not row: return
                remaining=float(row["assigned_quantity"])-float(row["returned_quantity"])
                if amount>remaining:
                    messagebox.showerror("تعداد بیش از حد",f"حداکثر مقدار قابل بازگشت: {remaining:g}",parent=dialog); return
                returned_on=date.today().isoformat()
                db.execute("""INSERT INTO tool_assignment_returns(assignment_id,return_quantity,return_date,notes,created_at)
                    VALUES(?,?,?,'',?)""",(assignment_id,amount,returned_on,datetime.now().isoformat(timespec="seconds")))
                new_returned=float(row["returned_quantity"])+amount
                status="برگشت داده شده" if new_returned>=float(row["assigned_quantity"]) else "بازگشت جزئی"
                db.execute("UPDATE tool_assignments SET returned_quantity=?,status=? WHERE id=?",
                    (new_returned,status,assignment_id))
            refresh_all_tools()

        def export_tools_report():
            path=filedialog.asksaveasfilename(parent=dialog,title="ذخیره گزارش ابزارهای نزد کارمندان",
                defaultextension=".csv",filetypes=[("CSV","*.csv")])
            if not path: return
            with self._connect() as db:
                rows=db.execute("""SELECT t.tool_code,t.tool_name,e.employee_code,e.full_name,
                    a.assigned_quantity,a.returned_quantity,a.assigned_quantity-a.returned_quantity remaining,
                    a.assigned_date,a.due_date,a.status
                    FROM tool_assignments a JOIN workshop_tools t ON t.id=a.tool_id
                    JOIN employees e ON e.id=a.employee_id
                    WHERE a.returned_quantity<a.assigned_quantity ORDER BY a.due_date""").fetchall()
            with open(path,"w",newline="",encoding="utf-8-sig") as output:
                writer=csv.writer(output)
                writer.writerow(["کد ابزار","نام ابزار","کد کارمند","نام کارمند","تحویلی","برگشتی","نزد کارمند","تاریخ تحویل","موعد بازگشت","وضعیت"])
                for row in rows: writer.writerow([row[key] for key in ("tool_code","tool_name","employee_code","full_name",
                    "assigned_quantity","returned_quantity","remaining","assigned_date","due_date","status")])
            messagebox.showinfo("گزارش آماده شد",f"فایل CSV ذخیره شد:\n{path}",parent=dialog)

        actions=ttk.Frame(tools_tab); actions.pack(fill="x",pady=8)
        ttk.Button(actions,text="ثبت ابزار",command=add_tool).pack(side="right",padx=4)
        ttk.Button(actions,text="به‌روزرسانی",command=refresh_all_tools).pack(side="right",padx=4)
        assign_actions=ttk.Frame(assign_tab); assign_actions.pack(fill="x",pady=8)
        ttk.Button(assign_actions,text="ثبت تحویل ابزار",command=assign_tool).pack(side="right",padx=4)
        ttk.Button(assign_actions,text="ثبت بازگشت / بازگشت جزئی",command=return_tool).pack(side="right",padx=4)
        ttk.Button(assign_actions,text="به‌روزرسانی",command=refresh_all_tools).pack(side="right",padx=4)
        report_actions=ttk.Frame(report_tab); report_actions.pack(fill="x",pady=8)
        ttk.Button(report_actions,text="خروجی CSV",command=export_tools_report).pack(side="right",padx=4)
        ttk.Button(report_actions,text="به‌روزرسانی",command=refresh_all_tools).pack(side="right",padx=4)
        report_search.trace_add("write",lambda *_:refresh_report())
        # مرجع کمبوباکس کارمند برای به‌روزرسانی فهرست فعال‌ها
        employee_box=next(child for child in assign_form.winfo_children()[1].winfo_children()
                          if isinstance(child,ttk.Combobox))
        refresh_all_tools()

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
