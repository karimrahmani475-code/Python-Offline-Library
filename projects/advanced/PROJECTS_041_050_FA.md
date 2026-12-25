# بستهٔ پنجم پروژه‌های پایتون: ساختار حرفه‌ای، تست و گزارش‌گیری
## پروژه‌های ۰۴۱ تا ۰۵۰

این بسته کمک می‌کند از نوشتن چند دستور پراکنده به ساخت برنامه‌های منظم‌تر برسید. تمام نمونه‌ها با کتابخانهٔ استاندارد پایتون نوشته شده‌اند و برای اجرای آن‌ها به نصب بستهٔ اضافی نیاز نیست.

> روش یادگیری: هر پروژه را در پوشهٔ جداگانه بسازید. ابتدا کد را خودتان تایپ کنید، سپس اجرا کنید، خروجی را با نمونه مقایسه کنید و در پایان تمرین توسعه را انجام دهید.

---

## پروژه ۰۴۱ — دفترچهٔ مخاطبان با ماژول جداگانه
**موضوع:** ماژول، تابع، اعتبارسنجی ساده و JSON  
**هدف:** جداکردن منطق برنامه از فایل اصلی.

**ساختار فایل‌ها**
```
project_041/
  main.py
  contacts.py
  contacts.json   # هنگام ذخیره ساخته می‌شود
```

**فایل `contacts.py`**
```python
import json
from pathlib import Path

DATA_FILE = Path(__file__).with_name("contacts.json")

def load_contacts():
    if not DATA_FILE.exists():
        return []
    try:
        return json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return []

def save_contacts(contacts):
    DATA_FILE.write_text(
        json.dumps(contacts, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

def add_contact(contacts, name, phone):
    name = name.strip()
    phone = phone.strip()
    if not name or not phone:
        raise ValueError("نام و شماره نباید خالی باشند.")
    contacts.append({"name": name, "phone": phone})
```

**فایل `main.py`**
```python
from contacts import load_contacts, save_contacts, add_contact

contacts = load_contacts()
name = input("نام مخاطب: ")
phone = input("شماره تماس: ")

try:
    add_contact(contacts, name, phone)
    save_contacts(contacts)
    print("مخاطب ذخیره شد.")
except ValueError as error:
    print("خطا:", error)

print("تعداد مخاطبان:", len(contacts))
```

**توضیح:** `Path(__file__)` مسیر همین فایل را مبنا می‌گیرد؛ بنابراین فایل داده به محل اجرای ترمینال وابسته نیست. تابع `load_contacts` در نبود فایل، فهرست خالی برمی‌گرداند. `add_contact` داده را پاک‌سازی و اعتبارسنجی می‌کند و در صورت ورودی خالی خطای مشخص می‌دهد. فایل اصلی فقط جریان برنامه را مدیریت می‌کند.

**اجرای برنامه:** در پوشهٔ `project_041` دستور `python main.py` را اجرا کنید.  
**خروجی نمونه:** `مخاطب ذخیره شد.` و سپس `تعداد مخاطبان: 1`.  
**تمرین:** تابعی به نام `find_contact` بنویسید که بر اساس نام جست‌وجو کند.

---

### الگوریتم و English Pseudocode
```text
START
LOAD contacts from JSON or use empty list
INPUT name and phone
VALIDATE both values
IF valid: append contact and SAVE JSON
ELSE: DISPLAY validation error
DISPLAY contact count
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[بارگذاری مخاطبان]
 B --> C[دریافت نام و شماره]
 C --> D{هر دو معتبرند؟}
 D -- بله --> E[افزودن و ذخیره JSON]
 D -- خیر --> F[نمایش خطا]
 E --> G([پایان])
 F --> G
```

---

## پروژه ۰۴۲ — مدیریت کارها با کلاس و ماژول
**موضوع:** کلاس، ماژول و ذخیره‌سازی JSON  
**هدف:** تقسیم مسئولیت بین مدل داده و رابط خط فرمان.

**ساختار فایل‌ها**
```
project_042/
  task.py
  main.py
```

**فایل `task.py`**
```python
class Task:
    def __init__(self, title, done=False):
        title = title.strip()
        if not title:
            raise ValueError("عنوان کار الزامی است.")
        self.title = title
        self.done = bool(done)

    def complete(self):
        self.done = True

    def to_dict(self):
        return {"title": self.title, "done": self.done}

    @classmethod
    def from_dict(cls, data):
        return cls(data["title"], data.get("done", False))
```

**فایل `main.py`**
```
import json
from pathlib import Path
from task import Task

FILE = Path("tasks.json")

if FILE.exists():
    raw_tasks = json.loads(FILE.read_text(encoding="utf-8"))
    tasks = [Task.from_dict(item) for item in raw_tasks]
else:
    tasks = []

tasks.append(Task(input("کار تازه: ")))
FILE.write_text(
    json.dumps([task.to_dict() for task in tasks],
               ensure_ascii=False, indent=2),
    encoding="utf-8"
)

for number, task in enumerate(tasks, start=1):
    status = "انجام‌شده" if task.done else "باز"
    print(number, task.title, "-", status)
```

**توضیح:** کلاس `Task` داده و رفتار مربوط به یک کار را نگه می‌دارد. `to_dict` شیء را به دادهٔ قابل ذخیره تبدیل می‌کند و `from_dict` مسیر برگشت را انجام می‌دهد. `enumerate` شماره‌گذاری را ساده می‌کند.

**اجرای برنامه:** `python main.py`  
**تمرین:** امکان تکمیل یک کار را با انتخاب شماره اضافه کنید. ورودی شماره را با `try/except` بررسی کنید.

---

### خروجی نمونه
```text
کار تازه: مرور درس OOP
1 مرور درس OOP - باز
```
با اجرای دوباره، کار قبلی نیز از JSON خوانده می‌شود.
### الگوریتم و English Pseudocode
```text
START
LOAD JSON records or create empty list
CONVERT records to Task objects
INPUT new task title
CREATE and append Task
SAVE task list as JSON
DISPLAY numbered tasks and status
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B{فایل JSON موجود است؟}
 B -- بله --> C[خواندن و ساخت اشیا]
 B -- خیر --> D[ساخت فهرست خالی]
 C --> E[دریافت عنوان تازه]
 D --> E
 E --> F[ساخت Task و افزودن]
 F --> G[ذخیره JSON]
 G --> H[نمایش کارها]
 H --> I([پایان])
```

---

## پروژه ۰۴۳ — آزمون خودکار با unittest
**موضوع:** تست واحد و طراحی تابع  
**هدف:** بررسی رفتار کد بدون اجرای دستی هر حالت.

**ساختار فایل‌ها**
```
project_043/
  calculator.py
  test_calculator.py
```

**فایل `calculator.py`**
```python
def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        raise ValueError("تقسیم بر صفر مجاز نیست.")
    return a / b
```

**فایل `test_calculator.py`**
```python
import unittest
from calculator import add, divide

class CalculatorTests(unittest.TestCase):
    def test_add(self):
        self.assertEqual(add(2, 3), 5)

    def test_divide(self):
        self.assertEqual(divide(8, 2), 4)

    def test_divide_by_zero(self):
        with self.assertRaises(ValueError):
            divide(5, 0)

if __name__ == "__main__":
    unittest.main()
```

**توضیح:** هر متدی که نامش با `test_` شروع شود به‌عنوان تست شناسایی می‌شود. `assertEqual` مقدار واقعی و مورد انتظار را مقایسه می‌کند. `assertRaises` بررسی می‌کند که در حالت نامعتبر، خطای درست رخ دهد.

**اجرا:** در پوشهٔ پروژه دستور `python -m unittest -v` را اجرا کنید.  
**خروجی مورد انتظار:** سه تست با وضعیت `ok` و در پایان `OK`.  
**تمرین:** تابع تفریق و دو تست برای آن اضافه کنید؛ یکی برای عدد مثبت و دیگری برای عدد منفی.

---

### الگوریتم و English Pseudocode
```text
START
DEFINE functions and unittest cases
RUN each test method
COMPARE actual and expected values
CHECK expected exception
DISPLAY test summary
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[تعریف تابع‌ها و تست‌ها]
 B --> C[اجرای unittest]
 C --> D[اجرای هر تست]
 D --> E{نتیجه درست است؟}
 E -- بله --> F[ثبت OK]
 E -- خیر --> G[ثبت شکست]
 F --> H{تست دیگری هست؟}
 G --> H
 H -- بله --> D
 H -- خیر --> I[نمایش خلاصه]
 I --> J([پایان])
```

---

## پروژه ۰۴۴ — گزارش رویدادها با logging
**موضوع:** ثبت رویداد و سطح‌بندی پیام‌ها  
**هدف:** به‌جای پراکندگی `print`، ثبت قابل پیگیری رویدادها.

**فایل `main.py`**
```python
import logging

logging.basicConfig(
    filename="app.log",
    level=logging.INFO,
    format="%(asctime)s %(levelname)s: %(message)s",
    encoding="utf-8"
)

def calculate_average(numbers):
    if not numbers:
        logging.warning("فهرست نمره‌ها خالی بود.")
        raise ValueError("حداقل یک نمره وارد کنید.")
    average = sum(numbers) / len(numbers)
    logging.info("میانگین برای %d نمره محاسبه شد.", len(numbers))
    return average

try:
    values = [int(item) for item in input("نمره‌ها با فاصله: ").split()]
    print("میانگین:", calculate_average(values))
except ValueError as error:
    logging.exception("محاسبه ناموفق بود.")
    print("ورودی معتبر نیست:", error)
```

**توضیح:** سطح `INFO` رویداد عادی، `WARNING` وضعیت غیرعادی قابل مدیریت و `ERROR` یا `exception` خطا را ثبت می‌کند. پیام‌ها در فایل `app.log` ذخیره می‌شوند. `logging.exception` همراه پیام، اطلاعات خطای جاری را هم ثبت می‌کند.

**اجرا:** `python main.py` و سپس فایل `app.log` را باز کنید.  
**تمرین:** ثبت تعداد نمره‌های نامعتبر را به برنامه اضافه کنید. اطلاعات خصوصی را در گزارش‌ها ننویسید.

---

### خروجی نمونه
```text
نمره‌ها با فاصله: 10 15 20
میانگین: 15.0
```
رویداد INFO در app.log ثبت می‌شود؛ زمان آن به اجرای واقعی بستگی دارد.
### الگوریتم و English Pseudocode
```text
START
CONFIGURE logging
INPUT scores
TRY conversion and average calculation
LOG successful calculation
IF an error occurs: LOG exception and DISPLAY message
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[تنظیم logging]
 B --> C[دریافت نمره‌ها]
 C --> D{محاسبه موفق است؟}
 D -- بله --> E[ثبت INFO و نمایش میانگین]
 D -- خیر --> F[ثبت خطا و نمایش پیام]
 E --> G([پایان])
 F --> G
```

---

## پروژه ۰۴۵ — تنظیمات برنامه با config.json
**موضوع:** فایل پیکربندی و مقدار پیش‌فرض  
**هدف:** جداکردن تنظیمات قابل تغییر از کد.

**فایل `config.json`**
```json
{
  "language": "fa",
  "student": "دانشجو",
  "items_per_page": 10
}
```

**فایل `main.py`**
```python
import json
from pathlib import Path

CONFIG_FILE = Path("config.json")
DEFAULTS = {
    "language": "fa",
    "student": "دانشجو",
    "items_per_page": 10
}

def load_config():
    if not CONFIG_FILE.exists():
        return DEFAULTS.copy()
    try:
        data = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
        if not isinstance(data, dict):
            raise ValueError("ساختار تنظیمات باید شیء JSON باشد.")
        return {**DEFAULTS, **data}
    except (json.JSONDecodeError, OSError, ValueError) as error:
        print("تنظیمات خوانده نشد؛ مقدار پیش‌فرض استفاده می‌شود:", error)
        return DEFAULTS.copy()

settings = load_config()
print("زبان:", settings["language"])
print("نام:", settings["student"])
print("تعداد در هر صفحه:", settings["items_per_page"])
```

**توضیح:** دیکشنری `DEFAULTS` تضمین می‌کند که تنظیمات ضروری همیشه مقدار داشته باشند. عملگر `**` دیکشنری‌ها را ترکیب می‌کند و مقادیر فایل تنظیمات بر مقدارهای پیش‌فرض اولویت دارند.

**اجرا:** `python main.py`  
**تمرین:** بررسی کنید `items_per_page` عدد مثبت باشد؛ اگر نبود مقدار ۱۰ را جایگزین کنید.

---

### خروجی نمونه
```text
زبان: fa
نام: دانشجو
تعداد در هر صفحه: 10
```
اگر config.json معتبر باشد، مقدارهای آن جایگزین پیش‌فرض می‌شوند.
### الگوریتم و English Pseudocode
```text
START
DEFINE default settings
IF config file exists
    TRY to read JSON object
    MERGE file values over defaults
    IF invalid: use defaults
ELSE
    USE defaults
DISPLAY settings
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[تعریف پیش‌فرض‌ها]
 B --> C{فایل تنظیمات موجود است؟}
 C -- خیر --> F[استفاده از پیش‌فرض]
 C -- بله --> D[خواندن JSON]
 D --> E{ساختار معتبر است؟}
 E -- بله --> G[ترکیب تنظیمات]
 E -- خیر --> F
 F --> H[نمایش تنظیمات]
 G --> H
 H --> I([پایان])
```

---

## پروژه ۰۴۶ — جست‌وجوی فایل‌های متنی در یک پوشهٔ انتخاب‌شده
**موضوع:** pathlib و پیمایش پوشه  
**هدف:** یافتن فایل بر اساس پسوند و عبارت جست‌وجو، بدون تغییر فایل‌ها.

**فایل `main.py`**
```python
from pathlib import Path

folder_text = input("مسیر پوشه‌ای که اجازهٔ بررسی آن را دارید: ").strip()
keyword = input("عبارت جست‌وجو: ").strip()

folder = Path(folder_text).expanduser()

if not folder.is_dir():
    print("پوشه پیدا نشد.")
elif not keyword:
    print("عبارت جست‌وجو خالی است.")
else:
    matches = 0
    for file_path in folder.glob("*.txt"):
        try:
            text = file_path.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError):
            continue
        if keyword.casefold() in text.casefold():
            print("یافت شد:", file_path.name)
            matches += 1
    print("تعداد فایل‌های مطابق:", matches)
```

**توضیح:** `Path` مسیر را به شیء قابل مدیریت تبدیل می‌کند. `glob("*.txt")` فقط فایل‌های متنی همان پوشه را پیدا می‌کند. `casefold` مقایسهٔ بدون حساسیت به بزرگی و کوچکی حروف را بهتر انجام می‌دهد. این برنامه فقط می‌خواند و هیچ فایلی را حذف یا تغییر نمی‌دهد.

**اجرا:** مسیر یک پوشهٔ آزمایشی شامل چند فایل متنی را وارد کنید.  
**تمرین:** شمارش تعداد دفعات تکرار عبارت در هر فایل را اضافه کنید.

---

### خروجی نمونه
```text
مسیر پوشه: practice_files
عبارت جست‌وجو: python
یافت شد: lesson.txt
تعداد فایل‌های مطابق: 1
```
### الگوریتم و English Pseudocode
```text
START
INPUT authorized folder and keyword
CHECK folder and non-empty keyword
FOR each direct .txt file
    READ UTF-8 text safely
    IF keyword occurs case-insensitively
        DISPLAY filename and increase count
DISPLAY match count
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت مسیر و عبارت]
 B --> C{پوشه و عبارت معتبرند؟}
 C -- خیر --> D[نمایش خطا]
 C -- بله --> E[پیمایش فایل‌های txt]
 E --> F[خواندن فایل]
 F --> G{عبارت پیدا شد؟}
 G -- بله --> H[نمایش نام و افزایش شمارنده]
 G -- خیر --> I[رد فایل]
 H --> J{فایل دیگری هست؟}
 I --> J
 J -- بله --> E
 J -- خیر --> K[نمایش تعداد]
 D --> L([پایان])
 K --> L
```

---

## پروژه ۰۴۷ — مرتب‌سازی و پاک‌سازی داده‌های CSV
**موضوع:** csv، مرتب‌سازی و دادهٔ ناقص  
**هدف:** خواندن جدول نمره‌ها، اعتبارسنجی و ساخت فایل خروجی جدید.

**فایل ورودی `grades.csv`**
```csv
name,score
Ali,17
Sara,19
Reza,invalid
Mina,16
```

**فایل `main.py`**
```python
import csv

valid_rows = []
invalid_count = 0

with open("grades.csv", newline="", encoding="utf-8") as source:
    for row in csv.DictReader(source):
        try:
            score = float(row["score"])
            if not 0 <= score <= 20:
                raise ValueError
            valid_rows.append({"name": row["name"].strip(), "score": score})
        except (ValueError, KeyError):
            invalid_count += 1

valid_rows.sort(key=lambda row: row["score"], reverse=True)

with open("clean_grades.csv", "w", newline="", encoding="utf-8") as target:
    writer = csv.DictWriter(target, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerows(valid_rows)

print("ردیف‌های معتبر:", len(valid_rows))
print("ردیف‌های ردشده:", invalid_count)
print("فایل clean_grades.csv ساخته شد.")
```

**توضیح:** `DictReader` هر ردیف را به شکل دیکشنری می‌خواند. مقدار نمره به عدد تبدیل و بازهٔ ۰ تا ۲۰ بررسی می‌شود. `sort` با `reverse=True` از بیشترین نمره مرتب می‌کند. خروجی در فایل تازه نوشته می‌شود تا فایل ورودی دست‌نخورده بماند.

**خروجی نمونه:** ۳ ردیف معتبر، ۱ ردیف ردشده.  
**تمرین:** میانگین نمره‌های معتبر را محاسبه و در پایان چاپ کنید.

---

### الگوریتم و English Pseudocode
```text
START
READ grades.csv
FOR each row: convert and validate score
IF valid: keep cleaned row
ELSE: increase invalid count
SORT valid rows by score descending
WRITE clean_grades.csv
DISPLAY valid and rejected counts
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[خواندن CSV]
 B --> C[بررسی هر ردیف]
 C --> D{نمره معتبر است؟}
 D -- بله --> E[افزودن ردیف معتبر]
 D -- خیر --> F[افزایش شمارنده ردشده]
 E --> G{ردیف دیگری هست؟}
 F --> G
 G -- بله --> C
 G -- خیر --> H[مرتب‌سازی و ذخیره]
 H --> I[نمایش آمار]
 I --> J([پایان])
```

---

## پروژه ۰۴۸ — دفترچهٔ محاسبه با تاریخچهٔ JSON
**موضوع:** طراحی توابع، تاریخچه و مدیریت ورودی  
**هدف:** ساخت ماشین‌حسابی که نتیجه‌های قبلی را نگه می‌دارد.

**فایل `main.py`**
```python
import json
from pathlib import Path

HISTORY = Path("history.json")

def load_history():
    if not HISTORY.exists():
        return []
    try:
        data = json.loads(HISTORY.read_text(encoding="utf-8"))
        return data if isinstance(data, list) else []
    except (OSError, json.JSONDecodeError):
        return []

def calculate(a, operator, b):
    if operator == "+":
        return a + b
    if operator == "-":
        return a - b
    if operator == "*":
        return a * b
    if operator == "/":
        if b == 0:
            raise ValueError("تقسیم بر صفر ممکن نیست.")
        return a / b
    raise ValueError("عملگر پشتیبانی نمی‌شود.")

history = load_history()
try:
    a = float(input("عدد اول: "))
    operator = input("عملگر (+ - * /): ").strip()
    b = float(input("عدد دوم: "))
    result = calculate(a, operator, b)
    record = {"a": a, "operator": operator, "b": b, "result": result}
    history.append(record)
    HISTORY.write_text(json.dumps(history, indent=2), encoding="utf-8")
    print("نتیجه:", result)
except ValueError as error:
    print("خطا:", error)

print("تعداد محاسبات ذخیره‌شده:", len(history))
```

**توضیح:** تابع `calculate` تنها مسئول محاسبه است و خطاهای قابل فهم می‌دهد. تاریخچه پس از محاسبهٔ موفق ذخیره می‌شود. ورودی عددی با `float` تبدیل می‌شود تا اعشار هم پذیرفته شود.

**تمرین:** گزینه‌ای بسازید که پنج محاسبهٔ آخر را نمایش دهد.

---

### خروجی نمونه
```text
عدد اول: 12
عملگر (+ - * /): *
عدد دوم: 3
نتیجه: 36.0
تعداد محاسبات ذخیره‌شده: 1
```
### الگوریتم و English Pseudocode
```text
START
LOAD calculation history
INPUT two numbers and operator
TRY to calculate
IF successful: append record and SAVE JSON
ELSE: DISPLAY calculation error
DISPLAY history count
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[بارگذاری تاریخچه]
 B --> C[دریافت دو عدد و عملگر]
 C --> D{محاسبه معتبر است؟}
 D -- خیر --> E[نمایش خطا]
 D -- بله --> F[افزودن رکورد]
 F --> G[ذخیره JSON]
 G --> H[نمایش نتیجه]
 E --> I[نمایش تعداد تاریخچه]
 H --> I
 I --> J([پایان])
```

---

## پروژه ۰۴۹ — تولید گزارش متنی از نتایج آزمون
**موضوع:** قالب‌بندی متن، توابع و فایل  
**هدف:** تولید یک گزارش خوانا از داده‌های یک فهرست.

**فایل `main.py`**
```python
from pathlib import Path
from datetime import datetime

students = [
    {"name": "سارا", "score": 19},
    {"name": "علی", "score": 15},
    {"name": "مینا", "score": 17}
]

def make_report(rows):
    if not rows:
        raise ValueError("برای گزارش حداقل یک دانشجو لازم است.")
    average = sum(row["score"] for row in rows) / len(rows)
    lines = [
        "گزارش نتایج آزمون",
        "زمان تولید: " + datetime.now().strftime("%Y-%m-%d %H:%M"),
        "-" * 30
    ]
    for index, row in enumerate(rows, start=1):
        lines.append(f"{index}. {row['name']}: {row['score']} از ۲۰")
    lines.append("-" * 30)
    lines.append(f"میانگین کلاس: {average:.2f}")
    return "\n".join(lines)

report = make_report(students)
Path("class_report.txt").write_text(report, encoding="utf-8")
print(report)
print("گزارش در class_report.txt ذخیره شد.")
```

**توضیح:** عبارت `sum(...)/len(...)` میانگین را محاسبه می‌کند. `enumerate` شمارهٔ هر دانشجو را می‌دهد. قالب `:.2f` عدد اعشاری را با دو رقم اعشار نشان می‌دهد. `join` خط‌ها را به یک متن تبدیل می‌کند.

**تمرین:** بالاترین و پایین‌ترین نمره را نیز به گزارش اضافه کنید.

---

### خروجی نمونه
```text
گزارش نتایج آزمون
زمان تولید: 2026-12-25 10:30
------------------------------
1. سارا: 19 از ۲۰
2. علی: 15 از ۲۰
3. مینا: 17 از ۲۰
------------------------------
میانگین کلاس: 17.00
گزارش در class_report.txt ذخیره شد.
```
زمان تولید در اجرای واقعی متفاوت است.
### الگوریتم و English Pseudocode
```text
START
PREPARE student records
IF records are empty: DISPLAY error
ELSE
    CALCULATE average
    BUILD report with timestamp and rows
    WRITE UTF-8 text file
    DISPLAY report
END IF
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[آماده‌سازی رکوردها]
 B --> C{رکورد وجود دارد؟}
 C -- خیر --> D[نمایش خطا]
 C -- بله --> E[محاسبه میانگین]
 E --> F[ساخت گزارش و زمان]
 F --> G[ذخیره فایل]
 G --> H[نمایش گزارش]
 D --> I([پایان])
 H --> I
```

---

## پروژه ۰۵۰ — برنامهٔ کوچک چندفایلی با تست
**موضوع:** معماری ساده، جداسازی مسئولیت و تست واحد  
**هدف:** ترکیب آموخته‌های بسته در یک برنامهٔ کوچک قابل نگهداری.

**ساختار فایل‌ها**
```
project_050/
  app.py
  gradebook.py
  test_gradebook.py
```

**فایل `gradebook.py`**
```python
def validate_score(score):
    score = float(score)
    if not 0 <= score <= 20:
        raise ValueError("نمره باید بین صفر و بیست باشد.")
    return score

def class_average(scores):
    if not scores:
        raise ValueError("فهرست نمره‌ها خالی است.")
    clean_scores = [validate_score(score) for score in scores]
    return sum(clean_scores) / len(clean_scores)

def result_label(average):
    return "قبول" if average >= 10 else "نیازمند تلاش بیشتر"
```

**فایل `app.py`**
```python
from gradebook import class_average, result_label

scores = []
print("برای پایان ورود، کلمهٔ تمام را بنویسید.")

while True:
    value = input("نمره: ").strip()
    if value.casefold() == "تمام":
        break
    try:
        scores.append(float(value))
    except ValueError:
        print("لطفاً عدد یا کلمهٔ تمام را وارد کنید.")

try:
    average = class_average(scores)
    print(f"میانگین کلاس: {average:.2f}")
    print("وضعیت:", result_label(average))
except ValueError as error:
    print("گزارش ساخته نشد:", error)
```

**فایل `test_gradebook.py`**
```python
import unittest
from gradebook import validate_score, class_average, result_label

class GradebookTests(unittest.TestCase):
    def test_valid_score(self):
        self.assertEqual(validate_score("18"), 18)

    def test_invalid_score(self):
        with self.assertRaises(ValueError):
            validate_score(25)

    def test_average(self):
        self.assertEqual(class_average([10, 20]), 15)

    def test_result_label(self):
        self.assertEqual(result_label(12), "قبول")

if __name__ == "__main__":
    unittest.main()
```

**اجرا و تست:** ابتدا `python -m unittest -v` و سپس `python app.py` را اجرا کنید.  
**توضیح طراحی:** فایل `gradebook.py` منطق اصلی را نگه می‌دارد؛ `app.py` فقط ورودی و خروجی را مدیریت می‌کند؛ فایل تست رفتار توابع را بررسی می‌کند. این جداسازی تغییر و نگهداری برنامه را آسان‌تر می‌سازد.

**تمرین نهایی:** امکان ذخیرهٔ نام دانشجو و نمره در CSV، ثبت رویدادها با logging و ساخت گزارش متنی را اضافه کنید.

---

### خروجی نمونه
```text
....
Ran 4 tests
OK

برای اجرای برنامه:
نمره: 18
نمره: 15
نمره: تمام
میانگین کلاس: 16.50
وضعیت: قبول
```
### الگوریتم و English Pseudocode
```text
START
IMPORT gradebook functions
READ scores until finish word
IGNORE invalid numeric input with a message
RUN unit tests separately
VALIDATE scores and calculate average
DISPLAY average and result label
HANDLE empty or invalid list
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[واردکردن نمره‌ها]
 B --> C{پایان ورود؟}
 C -- خیر --> D{ورودی عددی است؟}
 D -- بله --> E[افزودن نمره]
 D -- خیر --> F[نمایش پیام]
 E --> B
 F --> B
 C -- بله --> G{فهرست خالی نیست؟}
 G -- خیر --> H[نمایش خطا]
 G -- بله --> I[اعتبارسنجی و میانگین]
 I --> J[نمایش نتیجه]
 H --> K([پایان])
 J --> K
```

---

## چک‌لیست تسلط بر بستهٔ پنجم
- [ ] می‌توانم ماژول بسازم و از آن import کنم.
- [ ] می‌توانم کلاس را به دادهٔ JSON تبدیل و دوباره بازیابی کنم.
- [ ] می‌توانم تست واحد با unittest بنویسم.
- [ ] تفاوت print و logging را می‌دانم.
- [ ] می‌توانم تنظیمات را از فایل جداگانه بخوانم.
- [ ] می‌توانم فایل‌های CSV را اعتبارسنجی و مرتب کنم.
- [ ] می‌توانم یک برنامه را به چند فایل با مسئولیت‌های روشن تقسیم کنم.

**یادآوری:** اگر تستی شکست خورد، ابتدا پیام خطا و نام تست را بخوانید؛ سپس فقط همان بخش را اصلاح کنید. هدف، فهمیدن دلیل خطاست، نه صرفاً سبزشدن تست‌ها.
