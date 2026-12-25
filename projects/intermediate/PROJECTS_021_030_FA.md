# بستهٔ پروژه‌های پایتون ۰۲۱ تا ۰۳۰
## سطح: مقدماتیِ پیشرفته تا متوسط

این بسته ۱۰ پروژهٔ عملی دارد. همهٔ نمونه‌ها با کتابخانه‌های استاندارد پایتون نوشته شده‌اند و برای اجرای آن‌ها به نصب کتابخانهٔ اضافی نیاز نیست. داده‌های نمونه ساختگی‌اند؛ هنگام تمرین از اطلاعات واقعی و خصوصی دیگران استفاده نکنید.

## روش عمومی اجرا در ویندوز
1. Python را نصب کنید و در ترمینال دستور `python --version` را اجرا کنید.
2. برای هر پروژه یک پوشه بسازید.
3. کد را در فایلی با نام گفته‌شده ذخیره کنید.
4. در ترمینال وارد همان پوشه شوید و اجرا کنید: `python filename.py`

در لینوکس، اگر دستور بالا کار نکرد، از `python3 filename.py` استفاده کنید.

---

# پروژهٔ ۰۲۱: دفترچهٔ مخاطبان با SQLite

**هدف:** آشنایی با پایگاه داده، ساخت جدول، افزودن، نمایش و جست‌وجوی رکوردها.  
**فایل:** `contacts.py`  
**پیش‌نیاز:** متغیر، تابع، شرط، حلقه.  
**کتابخانه:** `sqlite3` (همراه پایتون).

### کد کامل
```python
import sqlite3
from contextlib import contextmanager

DB_NAME = "contacts.db"


@contextmanager
def connect():
    db = sqlite3.connect(DB_NAME)
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


def create_table():
    with connect() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phone TEXT NOT NULL
            )
        """)


def add_contact():
    name = input("نام: ").strip()
    phone = input("شمارهٔ نمونه: ").strip()
    if not name or not phone:
        print("نام و شماره نباید خالی باشند.")
        return

    with connect() as db:
        db.execute(
            "INSERT INTO contacts (name, phone) VALUES (?, ?)",
            (name, phone)
        )
    print("مخاطب ذخیره شد.")


def show_contacts():
    with connect() as db:
        rows = db.execute(
            "SELECT id, name, phone FROM contacts ORDER BY name"
        ).fetchall()

    if not rows:
        print("دفترچه خالی است.")
        return

    for row in rows:
        print(f"{row[0]} | {row[1]} | {row[2]}")


def search_contact():
    keyword = input("نام مورد جست‌وجو: ").strip()
    with connect() as db:
        rows = db.execute(
            "SELECT id, name, phone FROM contacts WHERE name LIKE ?",
            (f"%{keyword}%",)
        ).fetchall()

    for row in rows:
        print(f"{row[0]} | {row[1]} | {row[2]}")
    if not rows:
        print("موردی پیدا نشد.")


def main():
    create_table()
    while True:
        print("\n1 افزودن | 2 نمایش | 3 جست‌وجو | 0 خروج")
        choice = input("انتخاب: ").strip()

        if choice == "1":
            add_contact()
        elif choice == "2":
            show_contacts()
        elif choice == "3":
            search_contact()
        elif choice == "0":
            break
        else:
            print("گزینه نامعتبر است.")


if __name__ == "__main__":
    main()
```

### توضیح بخش‌های مهم
- `sqlite3.connect` اتصال به فایل پایگاه داده را می‌سازد.
- `CREATE TABLE IF NOT EXISTS` جدول را فقط در صورت نبودن ایجاد می‌کند.
- علامت‌های `?` جای‌نگهدار پارامترهای SQL هستند؛ مقدار ورودی را مستقیم به متن دستور نچسبانید.
- `fetchall()` تمام نتیجه‌ها را به شکل فهرست برمی‌گرداند.
- `with` کمک می‌کند تغییرات پایگاه داده به‌درستی ثبت و اتصال مدیریت شود.

### آزمون
1. سه مخاطب ساختگی اضافه کنید.
2. همه را نمایش دهید.
3. بخشی از یکی از نام‌ها را جست‌وجو کنید.
4. برنامه را ببندید و دوباره باز کنید؛ داده‌ها باید باقی مانده باشند.

**تمرین توسعه:** تابع حذف مخاطب را با شناسه اضافه کنید؛ پیش از حذف، شناسه را از کاربر بگیرید و با دستور پارامتری `DELETE` کار کنید.

---

### خروجی نمونه
```text
1 افزودن | 2 نمایش | 3 جست‌وجو | 0 خروج
انتخاب: 1
نام: Mina
شمارهٔ نمونه: 0700000000
مخاطب ذخیره شد.
انتخاب: 2
101 | Mina | 0700000000
```
شناسه ممکن است در پایگاه داده قبلی متفاوت باشد.

### الگوریتم و English Pseudocode
```text
START
CONNECT to SQLite and create table
REPEAT: show menu and read choice
IF add: validate fields and INSERT with parameters
IF list: SELECT and display contacts
IF search: SELECT matching names
IF exit: stop loop
CLOSE connection
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[اتصال و ساخت جدول]
 B --> C[نمایش منو]
 C --> D{انتخاب}
 D -- افزودن --> E[اعتبارسنجی و درج]
 D -- نمایش --> F[خواندن مخاطبان]
 D -- جست‌وجو --> G[جست‌وجوی نام]
 E --> C
 F --> C
 G --> C
 D -- خروج --> H([پایان])
```


# پروژهٔ ۰۲۲: مدیریت کتابخانهٔ کوچک

**هدف:** تمرین چند جدول ساده و وضعیت امانت کتاب.  
**فایل:** `library.py`  
**پیش‌نیاز:** پروژهٔ ۰۲۱.

### کد کامل
```python
import sqlite3
from contextlib import contextmanager

DB = "library.db"


@contextmanager
def database():
    db = sqlite3.connect(DB)
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


def setup():
    with database() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS books (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                author TEXT NOT NULL,
                borrowed INTEGER NOT NULL DEFAULT 0
            )
        """)


def add_book():
    title = input("عنوان کتاب: ").strip()
    author = input("نویسنده: ").strip()
    if not title or not author:
        print("هر دو بخش لازم است.")
        return
    with database() as db:
        db.execute(
            "INSERT INTO books (title, author) VALUES (?, ?)",
            (title, author)
        )
    print("کتاب ثبت شد.")


def list_books():
    with database() as db:
        books = db.execute(
            "SELECT id, title, author, borrowed FROM books ORDER BY id"
        ).fetchall()
    for book in books:
        status = "امانت داده شده" if book[3] else "موجود"
        print(f"{book[0]} - {book[1]} / {book[2]} [{status}]")
    if not books:
        print("کتابی ثبت نشده است.")


def change_status(borrowed):
    try:
        book_id = int(input("شناسهٔ کتاب: "))
    except ValueError:
        print("شناسه باید عدد باشد.")
        return

    with database() as db:
        cursor = db.execute(
            "UPDATE books SET borrowed = ? WHERE id = ?",
            (borrowed, book_id)
        )
    print("وضعیت تغییر کرد." if cursor.rowcount else "شناسه پیدا نشد.")


def main():
    setup()
    while True:
        print("\n1 افزودن کتاب | 2 فهرست | 3 امانت | 4 بازگشت | 0 خروج")
        choice = input("انتخاب: ").strip()
        if choice == "1":
            add_book()
        elif choice == "2":
            list_books()
        elif choice == "3":
            change_status(1)
        elif choice == "4":
            change_status(0)
        elif choice == "0":
            break
        else:
            print("گزینه نامعتبر است.")


if __name__ == "__main__":
    main()
```

### نکتهٔ آموزشی
در این برنامه مقدار `borrowed` فقط دو حالت دارد: صفر یعنی موجود و یک یعنی امانت‌داده‌شده. تابع `change_status` یک مقدار دریافت می‌کند تا از تکرار دو تابع مشابه جلوگیری شود.

### آزمون و تمرین
دو کتاب خیالی ثبت کنید، یکی را امانت دهید و سپس بازگردانید. تمرین: جست‌وجوی کتاب بر اساس بخشی از عنوان را اضافه کنید.

---

### خروجی نمونه
```text
عنوان کتاب: Python Basics
نویسنده: نویسنده نمونه
کتاب ثبت شد.
1 - Python Basics / نویسنده نمونه [موجود]
شناسهٔ کتاب: 1
وضعیت تغییر کرد.
1 - Python Basics / نویسنده نمونه [امانت داده شده]
```

### الگوریتم و English Pseudocode
```text
START
CONNECT and create books table
REPEAT: display menu and read choice
IF add: validate title and author; INSERT book
IF list: SELECT books and show availability
IF borrow or return: UPDATE status by id and check row count
IF exit: stop loop
CLOSE connection
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[اتصال و ساخت جدول]
 B --> C[نمایش منو]
 C --> D{انتخاب}
 D -- افزودن --> E[ثبت کتاب]
 D -- فهرست --> F[نمایش کتاب‌ها]
 D -- امانت یا بازگشت --> G[تغییر وضعیت]
 G --> H{شناسه پیدا شد؟}
 H -- بله --> I[نمایش موفقیت]
 H -- خیر --> J[نمایش شناسه ناموجود]
 E --> C
 F --> C
 I --> C
 J --> C
 D -- خروج --> K([پایان])
```


# پروژهٔ ۰۲۳: مدیریت موجودی فروشگاه

**هدف:** افزودن کالا، مشاهدهٔ موجودی و ثبت تغییر تعداد.  
**فایل:** `inventory.py`

### کد کامل
```python
import sqlite3
from contextlib import contextmanager

DB = "inventory.db"


@contextmanager
def database():
    db = sqlite3.connect(DB)
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


def setup():
    with database() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                quantity INTEGER NOT NULL CHECK(quantity >= 0),
                price REAL NOT NULL CHECK(price >= 0)
            )
        """)


def add_product():
    name = input("نام کالا: ").strip()
    try:
        quantity = int(input("تعداد: "))
        price = float(input("قیمت نمونه: "))
        if not name or quantity < 0 or price < 0:
            raise ValueError
    except ValueError:
        print("ورودی نامعتبر است.")
        return

    try:
        with database() as db:
            db.execute(
                "INSERT INTO products(name, quantity, price) VALUES (?, ?, ?)",
                (name, quantity, price)
            )
        print("کالا ثبت شد.")
    except sqlite3.IntegrityError:
        print("این نام قبلاً ثبت شده است.")


def show_products():
    with database() as db:
        rows = db.execute(
            "SELECT id, name, quantity, price FROM products ORDER BY name"
        ).fetchall()
    for item in rows:
        print(f"{item[0]} | {item[1]} | تعداد: {item[2]} | قیمت: {item[3]:.2f}")
    if not rows:
        print("موجودی خالی است.")


def update_quantity():
    try:
        product_id = int(input("شناسهٔ کالا: "))
        change = int(input("تغییر تعداد (مثلاً 5 یا -2): "))
    except ValueError:
        print("فقط عدد وارد کنید.")
        return

    with database() as db:
        cursor = db.execute(
            """UPDATE products
               SET quantity = quantity + ?
               WHERE id = ? AND quantity + ? >= 0""",
            (change, product_id, change)
        )
        row = db.execute(
            "SELECT quantity FROM products WHERE id = ?",
            (product_id,)
        ).fetchone()

    if row is None:
        print("کالا پیدا نشد.")
    elif cursor.rowcount == 0:
        print("تغییر پذیرفته نشد؛ موجودی نباید منفی شود.")
    else:
        print("تعداد جدید:", row[0])


def main():
    setup()
    while True:
        print("\n1 افزودن کالا | 2 نمایش | 3 تغییر موجودی | 0 خروج")
        choice = input("انتخاب: ").strip()
        if choice == "1":
            add_product()
        elif choice == "2":
            show_products()
        elif choice == "3":
            update_quantity()
        elif choice == "0":
            break
        else:
            print("گزینه نامعتبر است.")


if __name__ == "__main__":
    main()
```

### توضیح
- قید `UNIQUE` نام تکراری را نمی‌پذیرد.
- قید `CHECK` مانع تعداد و قیمت منفی می‌شود.
- تغییر موجودی با یک دستور انجام می‌شود؛ شرط SQL اجازه نمی‌دهد موجودی منفی شود.

**تمرین:** تابعی بنویسید که ارزش کل موجودی را حساب کند: مجموعِ تعداد ضرب‌در قیمت هر کالا.

---

### خروجی نمونه
```text
نام کالا: دفتر
تعداد: 10
قیمت نمونه: 25
کالا ثبت شد.
شناسه کالا: 1
تغییر تعداد (مثلاً 5 یا -2): -3
تعداد جدید: 7
```

### الگوریتم و English Pseudocode
```text
START
CONNECT and create products table with constraints
REPEAT: read menu choice
IF add: validate and INSERT product; handle duplicate name
IF update: apply change only if new quantity >= 0
CHECK affected row count and display result
IF list: SELECT and display products
UNTIL exit
CLOSE connection
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[اتصال و ساخت جدول]
 B --> C[انتخاب عملیات]
 C --> D{عملیات}
 D -- افزودن --> E[اعتبارسنجی و درج]
 D -- تغییر --> F[محاسبه موجودی جدید]
 F --> G{موجودی منفی نمی‌شود؟}
 G -- بله --> H[ثبت تغییر]
 G -- خیر --> I[رد تغییر]
 D -- نمایش --> J[نمایش کالاها]
 E --> C
 H --> C
 I --> C
 J --> C
 C --> K([خروج])
```


# پروژهٔ ۰۲۴: ثبت هزینه‌ها با CSV

**هدف:** کار با فایل جدولی و محاسبهٔ مجموع هزینه‌ها.  
**فایل:** `expenses.py`

### کد کامل
```python
import csv
from pathlib import Path

FILE = Path("expenses.csv")


def ensure_file():
    if not FILE.exists():
        with FILE.open("w", newline="", encoding="utf-8") as file:
            writer = csv.writer(file)
            writer.writerow(["date", "category", "amount", "note"])


def add_expense():
    date = input("تاریخ (مثلاً 2026-12-23): ").strip()
    category = input("دسته‌بندی: ").strip()
    note = input("یادداشت کوتاه: ").strip()
    try:
        amount = float(input("مبلغ: "))
        if amount <= 0 or not date or not category:
            raise ValueError
    except ValueError:
        print("تاریخ و دسته‌بندی لازم است و مبلغ باید مثبت باشد.")
        return

    with FILE.open("a", newline="", encoding="utf-8") as file:
        csv.writer(file).writerow([date, category, amount, note])
    print("هزینه ثبت شد.")


def report():
    total = 0.0
    categories = {}
    with FILE.open("r", newline="", encoding="utf-8") as file:
        for row in csv.DictReader(file):
            amount = float(row["amount"])
            total += amount
            categories[row["category"]] = categories.get(row["category"], 0) + amount

    print(f"مجموع هزینه‌ها: {total:.2f}")
    for category, amount in sorted(categories.items()):
        print(f"{category}: {amount:.2f}")


def main():
    ensure_file()
    while True:
        print("\n1 ثبت هزینه | 2 گزارش | 0 خروج")
        choice = input("انتخاب: ").strip()
        if choice == "1":
            add_expense()
        elif choice == "2":
            report()
        elif choice == "0":
            break
        else:
            print("گزینه نامعتبر است.")


if __name__ == "__main__":
    main()
```

### نکته
فایل CSV را می‌توان با صفحه‌گسترده‌ها نیز باز کرد. فایل `expenses.csv` را با ویرایشگر متن یا برنامهٔ صفحه‌گسترده بررسی کنید.

**آزمون:** سه هزینه در دو دسته ثبت کنید و گزارش را ببینید. تمرین: گزارش هزینه‌ها را برای هر تاریخ نیز گروه‌بندی کنید.

---

### خروجی نمونه
```text
هزینه ثبت شد.
مجموع هزینه‌ها: 200.00
خوراک: 120.00
رفت‌وآمد: 80.00
```
مقادیر به رکوردهای CSV وابسته‌اند.

### الگوریتم و English Pseudocode
```text
START
CREATE CSV header if missing
REPEAT: read expense fields
VALIDATE date, category and positive amount
APPEND valid row
UNTIL exit
READ all rows
CALCULATE total and category totals
DISPLAY report
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[آماده‌سازی CSV]
 B --> C[دریافت اطلاعات هزینه]
 C --> D{ورودی معتبر است؟}
 D -- خیر --> E[نمایش خطا]
 D -- بله --> F[ثبت ردیف]
 E --> G{ادامه؟}
 F --> G
 G -- بله --> C
 G -- خیر --> H[محاسبه گزارش]
 H --> I[نمایش مجموع‌ها]
 I --> J([پایان])
```


# پروژهٔ ۰۲۵: برنامهٔ پیگیری کارهای روزانه

**هدف:** ذخیرهٔ فهرست کارها در JSON و تغییر وضعیت انجام‌شدن.  
**فایل:** `tasks.py`

### کد کامل
```python
import json
from pathlib import Path

FILE = Path("tasks.json")


def load_tasks():
    if not FILE.exists():
        return []
    try:
        return json.loads(FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        print("فایل داده خراب است؛ نسخهٔ تازه ساخته می‌شود.")
        return []


def save_tasks(tasks):
    FILE.write_text(
        json.dumps(tasks, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )


def show_tasks(tasks):
    if not tasks:
        print("کاری ثبت نشده است.")
    for index, task in enumerate(tasks, start=1):
        mark = "✓" if task["done"] else "○"
        print(f"{index}. {mark} {task['title']}")


def main():
    tasks = load_tasks()
    while True:
        print("\n1 افزودن | 2 نمایش | 3 انجام‌شده | 0 خروج")
        choice = input("انتخاب: ").strip()

        if choice == "1":
            title = input("عنوان کار: ").strip()
            if title:
                tasks.append({"title": title, "done": False})
                save_tasks(tasks)
        elif choice == "2":
            show_tasks(tasks)
        elif choice == "3":
            show_tasks(tasks)
            try:
                number = int(input("شمارهٔ کار: "))
                if 1 <= number <= len(tasks):
                    tasks[number - 1]["done"] = True
                    save_tasks(tasks)
                else:
                    print("شماره خارج از محدوده است.")
            except ValueError:
                print("شماره باید عدد باشد.")
        elif choice == "0":
            save_tasks(tasks)
            break
        else:
            print("گزینه نامعتبر است.")


if __name__ == "__main__":
    main()
```

### توضیح
- JSON برای ذخیرهٔ داده‌های ساختاریافته مناسب است.
- `ensure_ascii=False` باعث می‌شود متن فارسی در فایل خوانا بماند.
- `enumerate(..., start=1)` شماره‌گذاری را از یک آغاز می‌کند.

**تمرین:** امکان حذف یک کار و نمایش جداگانهٔ کارهای انجام‌شده را اضافه کنید.

---

### خروجی نمونه
```text
1 افزودن | 2 نمایش | 3 انجام‌شده | 0 خروج
عنوان کار: مرور درس پایتون
1. ○ مرور درس پایتون
1. ✓ مرور درس پایتون
```

### الگوریتم و English Pseudocode
```text
START
LOAD tasks from JSON or use empty list
REPEAT: show menu and read choice
IF add: append task with done = false and save
IF list: display numbered tasks
IF complete: validate number and set done = true
IF exit: save and stop
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[بارگذاری JSON]
 B --> C[نمایش منو]
 C --> D{انتخاب}
 D -- افزودن --> E[افزودن و ذخیره]
 D -- نمایش --> F[نمایش فهرست]
 D -- تکمیل --> G[بررسی شماره]
 G --> H{شماره معتبر است؟}
 H -- بله --> I[تغییر وضعیت و ذخیره]
 H -- خیر --> J[نمایش خطا]
 E --> C
 F --> C
 I --> C
 J --> C
 D -- خروج --> K([پایان])
```


# پروژهٔ ۰۲۶: جست‌وجوی فایل‌های یک پوشه

**هدف:** آشنایی با مسیرها و جست‌وجوی کنترل‌شدهٔ فایل‌ها.  
**فایل:** `find_files.py`

### کد کامل
```python
from pathlib import Path


def main():
    folder_text = input("مسیر پوشه‌ای که خودت انتخاب کرده‌ای: ").strip()
    extension = input("پسوند مورد نظر (مثلاً .txt): ").strip()

    folder = Path(folder_text).expanduser()
    if not folder.exists() or not folder.is_dir():
        print("پوشه پیدا نشد.")
        return

    if extension and not extension.startswith("."):
        extension = "." + extension

    found = 0
    for path in folder.iterdir():
        if path.is_file() and (not extension or path.suffix.lower() == extension.lower()):
            print(path.name)
            found += 1

    print("تعداد فایل‌ها:", found)


if __name__ == "__main__":
    main()
```

### توضیح و ایمنی
- برنامه فقط محتویات مستقیم همان پوشه‌ای را که کاربر انتخاب می‌کند بررسی می‌کند.
- از جست‌وجوی خودکار در کل دیسک یا پوشه‌های سیستمی خودداری کنید.
- `Path` مدیریت مسیرها را در ویندوز و لینوکس ساده‌تر می‌کند.
- `suffix` پسوند فایل را برمی‌گرداند.

**آزمون:** یک پوشهٔ تمرینی بسازید، چند فایل متنی و تصویری داخل آن قرار دهید و فقط `.txt` را جست‌وجو کنید.

---

### خروجی نمونه
```text
مسیر پوشه: practice_files
پسوند: .txt
notes.txt
readme.txt
تعداد فایل‌ها: 2
```

### الگوریتم و English Pseudocode
```text
START
INPUT folder path and extension
CHECK path exists and is a directory
FOR each direct item
IF item is a file and extension matches: display and count
DISPLAY total count
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت مسیر و پسوند]
 B --> C{پوشه معتبر است؟}
 C -- خیر --> D[نمایش خطا]
 C -- بله --> E[بررسی فایل‌های پوشه]
 E --> F{فایل و پسوند مطابق است؟}
 F -- بله --> G[نمایش نام و افزایش شمارنده]
 F -- خیر --> H[رد مورد]
 G --> I[مورد بعد]
 H --> I
 I --> J{مورد دیگری هست؟}
 J -- بله --> E
 J -- خیر --> K[نمایش تعداد]
 D --> L([پایان])
 K --> L
```


# پروژهٔ ۰۲۷: مرتب‌سازی اطلاعات از CSV

**هدف:** مرتب‌سازی داده‌ها بر اساس ستون عددی یا متنی.  
**فایل:** `sort_scores.py`

### فایل ورودی نمونه: `scores.csv`
```csv
name,score
Sara,18
Omid,15
Mina,20
```

### کد کامل
```python
import csv
from pathlib import Path

SOURCE = Path("scores.csv")
OUTPUT = Path("sorted_scores.csv")


def main():
    if not SOURCE.exists():
        print("ابتدا فایل scores.csv را بسازید.")
        return

    with SOURCE.open("r", newline="", encoding="utf-8") as file:
        rows = list(csv.DictReader(file))

    try:
        for row in rows:
            row["score"] = float(row["score"])
    except (KeyError, ValueError):
        print("ساختار یا نمره‌های فایل درست نیست.")
        return

    rows.sort(key=lambda row: row["score"], reverse=True)

    with OUTPUT.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=["name", "score"])
        writer.writeheader()
        writer.writerows(rows)

    print("فایل مرتب‌شده ساخته شد:", OUTPUT)


if __name__ == "__main__":
    main()
```

### توضیح
- `DictReader` هر ردیف را به شکل دیکشنری می‌خواند.
- تبدیل نمره به `float` ضروری است؛ وگرنه مرتب‌سازی ممکن است متنی باشد.
- `reverse=True` ترتیب را نزولی می‌کند.

**تمرین:** مرتب‌سازی صعودی را نیز اجرا کنید و تفاوت را توضیح دهید.

---

### خروجی نمونه
```text
فایل مرتب‌شده ساخته شد: sorted_scores.csv
```
محتوای فایل خروجی:
```csv
name,score
Mina,20.0
Sara,18.0
Omid,15.0
```

### الگوریتم و English Pseudocode
```text
START
CHECK source CSV exists
READ rows and convert score to number
IF data invalid: display error and stop
SORT rows by score descending
WRITE header and rows to output CSV
DISPLAY output path
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B{فایل ورودی موجود است؟}
 B -- خیر --> C[نمایش خطا]
 B -- بله --> D[خواندن CSV]
 D --> E{نمره‌ها معتبرند؟}
 E -- خیر --> C
 E -- بله --> F[مرتب‌سازی نزولی]
 F --> G[نوشتن فایل جدید]
 G --> H[نمایش مسیر]
 C --> I([پایان])
 H --> I
```


# پروژهٔ ۰۲۸: تولید گزارش متنی از CSV

**هدف:** خواندن داده‌ها، محاسبهٔ میانگین و ساخت گزارش خروجی.  
**فایل:** `make_report.py`

### فایل نمونه: `results.csv`
```csv
student,score
Amin,17
Laila,19
Farid,14
```

### کد کامل
```python
import csv
from pathlib import Path

SOURCE = Path("results.csv")
REPORT = Path("report.txt")


def main():
    if not SOURCE.exists():
        print("فایل results.csv وجود ندارد.")
        return

    records = []
    try:
        with SOURCE.open("r", newline="", encoding="utf-8") as file:
            for row in csv.DictReader(file):
                records.append((row["student"], float(row["score"])))
    except (KeyError, ValueError):
        print("ستون‌ها یا نمره‌های فایل معتبر نیستند.")
        return

    if not records:
        print("داده‌ای برای گزارش وجود ندارد.")
        return

    average = sum(score for _, score in records) / len(records)
    best_name, best_score = max(records, key=lambda item: item[1])

    lines = [
        "گزارش نتایج",
        "============",
        f"تعداد رکوردها: {len(records)}",
        f"میانگین: {average:.2f}",
        f"بالاترین نمره: {best_name} ({best_score:g})",
        "",
        "جزئیات:"
    ]

    for name, score in records:
        lines.append(f"- {name}: {score:g}")

    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print("گزارش ساخته شد:", REPORT.resolve())


if __name__ == "__main__":
    main()
```

### نمونهٔ خروجی
```text
گزارش نتایج
============
تعداد رکوردها: 3
میانگین: 16.67
بالاترین نمره: Laila (19)
```

**تمرین:** تعداد نمره‌های بالاتر از ۱۵ را نیز به گزارش اضافه کنید.

---

### الگوریتم و English Pseudocode
```text
START
CHECK source exists
READ and validate CSV rows
IF no records: display empty message and stop
CALCULATE average and highest score
BUILD report lines
WRITE report.txt
DISPLAY output path
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B{CSV موجود است؟}
 B -- خیر --> C[نمایش خطا]
 B -- بله --> D[خواندن و اعتبارسنجی]
 D --> E{رکوردی وجود دارد؟}
 E -- خیر --> F[نمایش نبود داده]
 E -- بله --> G[محاسبه میانگین و بیشترین نمره]
 G --> H[ذخیره گزارش]
 H --> I[نمایش مسیر]
 C --> J([پایان])
 F --> J
 I --> J
```


# پروژهٔ ۰۲۹: تحلیل‌گر متن فارسی و انگلیسی

**هدف:** شمارش واژه‌ها، خط‌ها و فراوانی واژه‌ها.  
**فایل:** `text_analyzer.py`

### کد کامل
```python
from collections import Counter
from pathlib import Path
import re

FILE = Path("sample.txt")


def main():
    if not FILE.exists():
        FILE.write_text(
            "Python is useful. پایتون برای یادگیری و ساخت برنامه مفید است.",
            encoding="utf-8"
        )
        print("فایل نمونه ساخته شد؛ آن را ویرایش کنید و دوباره اجرا کنید.")
        return

    text = FILE.read_text(encoding="utf-8")
    words = re.findall(r"[^\W_]+", text.lower(), flags=re.UNICODE)
    counts = Counter(words)

    print("تعداد نویسه‌ها:", len(text))
    print("تعداد خط‌ها:", len(text.splitlines()))
    print("تعداد واژه‌ها:", len(words))
    print("پنج واژهٔ پرتکرار:")
    for word, count in counts.most_common(5):
        print(word, ":", count)


if __name__ == "__main__":
    main()
```

### توضیح
- `Counter` تعداد تکرار هر واژه را محاسبه می‌کند.
- عبارت منظم، توالی‌های حروف و ارقام را به‌عنوان واژه استخراج می‌کند؛ قواعد دقیق نیم‌فاصله و نشانه‌گذاری فارسی می‌تواند در نسخهٔ پیشرفته بهتر شود.
- `most_common(5)` پنج مورد پرتکرار را می‌دهد.

**تمرین:** واژه‌های یک‌حرفی را از نتیجه حذف کنید و تعداد واژه‌های یکتا را نمایش دهید.

---

### خروجی نمونه
```text
تعداد خط‌ها: 1
تعداد واژه‌ها: 11
پنج واژهٔ پرتکرار:
python : 1
is : 1
useful : 1
پایتون : 1
برای : 1
```
تعداد نویسه‌ها به متن دقیق فایل بستگی دارد.

### الگوریتم و English Pseudocode
```text
START
IF sample file is missing: create it and stop
READ text as UTF-8
EXTRACT words with regular expression
COUNT words using Counter
DISPLAY character, line and word counts
DISPLAY five most common words
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B{فایل موجود است؟}
 B -- خیر --> C[ساخت فایل نمونه]
 C --> D[درخواست اجرای دوباره]
 B -- بله --> E[خواندن متن]
 E --> F[استخراج واژه‌ها]
 F --> G[شمارش با Counter]
 G --> H[نمایش گزارش]
 D --> I([پایان])
 H --> I
```


# پروژهٔ ۰۳۰: مدیریت دانشجویان با SQLite

**هدف:** ترکیب توابع، اعتبارسنجی، پایگاه داده و گزارش آماری.  
**فایل:** `students.py`

### کد کامل
```python
import sqlite3
from contextlib import contextmanager

DB = "students.db"


@contextmanager
def database():
    db = sqlite3.connect(DB)
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


def setup():
    with database() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                score REAL NOT NULL CHECK(score >= 0 AND score <= 100)
            )
        """)


def add_student():
    name = input("نام ساختگی دانشجو: ").strip()
    try:
        score = float(input("نمره از 0 تا 100: "))
        if not name or not 0 <= score <= 100:
            raise ValueError
    except ValueError:
        print("نام و نمرهٔ معتبر وارد کنید.")
        return

    with database() as db:
        db.execute(
            "INSERT INTO students(name, score) VALUES (?, ?)",
            (name, score)
        )
    print("رکورد ثبت شد.")


def show_students():
    with database() as db:
        rows = db.execute(
            "SELECT id, name, score FROM students ORDER BY score DESC"
        ).fetchall()

    for student in rows:
        print(f"{student[0]} | {student[1]} | {student[2]:.2f}")
    if not rows:
        print("هنوز رکوردی وجود ندارد.")


def show_average():
    with database() as db:
        result = db.execute(
            "SELECT COUNT(*), AVG(score), MAX(score) FROM students"
        ).fetchone()

    count, average, highest = result
    if count == 0:
        print("برای محاسبه داده‌ای وجود ندارد.")
    else:
        print("تعداد:", count)
        print(f"میانگین: {average:.2f}")
        print(f"بالاترین نمره: {highest:.2f}")


def main():
    setup()
    while True:
        print("\n1 افزودن | 2 نمایش | 3 آمار | 0 خروج")
        choice = input("انتخاب: ").strip()
        if choice == "1":
            add_student()
        elif choice == "2":
            show_students()
        elif choice == "3":
            show_average()
        elif choice == "0":
            break
        else:
            print("گزینه نامعتبر است.")


if __name__ == "__main__":
    main()
```

### توضیح
- `COUNT` تعداد رکوردها را می‌شمارد.
- `AVG` میانگین و `MAX` بیشترین نمره را محاسبه می‌کند.
- قید `CHECK` در خود پایگاه داده نیز بازهٔ نمره را کنترل می‌کند.
- برای این تمرین فقط از نام‌ها و نمره‌های خیالی استفاده کنید.

**تمرین:** امکان جست‌وجوی دانشجو با شناسه و ویرایش نمره را اضافه کنید.

---

## نقشهٔ مهارتی این بسته

| پروژه | مهارت اصلی |
|---|---|
| ۰۲۱ | SQLite و عملیات CRUD مقدماتی |
| ۰۲۲ | مدیریت وضعیت رکوردها |
| ۰۲۳ | اعتبارسنجی و محدودیت‌های پایگاه داده |
| ۰۲۴ | CSV و گزارش هزینه |
| ۰۲۵ | JSON و ذخیرهٔ پایدار |
| ۰۲۶ | pathlib و جست‌وجوی فایل |
| ۰۲۷ | مرتب‌سازی داده |
| ۰۲۸ | تولید گزارش |
| ۰۲۹ | پردازش متن و Counter |
| ۰۳۰ | آمار SQL و اعتبارسنجی |

## معیار تکمیل هر پروژه
- برنامه بدون خطای اجرا آغاز شود.
- ورودی درست و نادرست آزمایش شود.
- داده‌ها پس از بستن برنامه، در پروژه‌های ذخیره‌سازی باقی بمانند.
- کاربر بتواند هدف هر تابع را با زبان خودش توضیح دهد.
- دست‌کم دو تمرین توسعه را خودش انجام دهد.

**یادآوری:** این بسته شامل ۱۰ پروژهٔ آموزشی است؛ عدد ۱۰٬۰۰۰ هدف بلندمدت کتابخانه است و فقط پروژه‌های کامل، آزمایش‌شده و مستندشده در شمارش نهایی حساب می‌شوند.

### خروجی نمونه
```text
نام ساختگی دانشجو: Mina
نمره از 0 تا 100: 88
رکورد ثبت شد.
1 | Mina | 88.00
تعداد: 1
میانگین: 88.00
بالاترین نمره: 88.00
```

### الگوریتم و English Pseudocode
```text
START
CONNECT and create students table with score constraint
REPEAT: display menu and read choice
IF add: validate and INSERT student
IF list: SELECT and display records
IF statistics: calculate count, average and maximum
IF exit: stop loop
CLOSE connection
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[اتصال و ساخت جدول]
 B --> C[نمایش منو]
 C --> D{انتخاب}
 D -- افزودن --> E[اعتبارسنجی و ثبت]
 D -- نمایش --> F[خواندن رکوردها]
 D -- آمار --> G[محاسبه COUNT AVG MAX]
 G --> H{رکورد وجود دارد؟}
 H -- بله --> I[نمایش آمار]
 H -- خیر --> J[نمایش نبود داده]
 E --> C
 F --> C
 I --> C
 J --> C
 D -- خروج --> K([پایان])
```

