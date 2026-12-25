# بستهٔ دوم پروژه‌های عملی پایتون
## پروژه‌های ۰۱۱ تا ۰۲۰ | توابع، فایل‌ها، خطاها و ماژول‌ها

این بسته ادامهٔ پروژه‌های مقدماتی است. پیش از شروع، بستهٔ اول را انجام بده و با متغیر، شرط، حلقه و فهرست آشنا باش. همهٔ پروژه‌ها با کتابخانهٔ استاندارد پایتون اجرا می‌شوند.

**روش اجرا در ویندوز:** فایل را با پسوند `.py` ذخیره کن؛ سپس در ترمینال VS Code دستور `python filename.py` را اجرا کن.

---

## پروژهٔ ۰۱۱: ماشین‌حساب تابع‌محور
**شناسه:** PY-011 | **سطح:** مقدماتی | **فایل:** `project_011.py`

### مسئله
ماشین‌حساب چهارعملی را با تابع‌های جداگانه طراحی کن تا کد منظم و قابل استفادهٔ مجدد باشد.

### کد کامل
```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return None
    return a / b

first = float(input("عدد اول: "))
operator = input("عملگر (+ - * /): ")
second = float(input("عدد دوم: "))

if operator == "+":
    answer = add(first, second)
elif operator == "-":
    answer = subtract(first, second)
elif operator == "*":
    answer = multiply(first, second)
elif operator == "/":
    answer = divide(first, second)
else:
    answer = "عملگر نامعتبر است"

if answer is None:
    print("تقسیم بر صفر مجاز نیست.")
else:
    print("نتیجه:", answer)
```

### توضیح
- `def` برای تعریف تابع استفاده می‌شود.
- `a` و `b` پارامترهای تابع هستند.
- `return` نتیجه را به محل فراخوانی برمی‌گرداند.
- تابع `divide` پیش از تقسیم، صفر بودن مقسوم‌علیه را بررسی می‌کند.
- در پایان، بر اساس عملگر انتخاب‌شده، تابع مناسب فراخوانی می‌شود.

### آزمایش
ورودی‌های ۱۲، `*` و ۳ باید نتیجهٔ ۳۶ بدهند. تقسیم بر صفر باید پیام هشدار نشان دهد.

### تمرین توسعه
تابع توان و باقی‌ماندهٔ تقسیم اضافه کن.

---

### خروجی نمونه
```text
عدد اول: 12
عملگر (+ - * /): *
عدد دوم: 3
نتیجه: 36.0
```

### الگوریتم و English Pseudocode
۱. چهار تابع محاسباتی را تعریف کن.
۲. دو عدد و عملگر را دریافت کن.
۳. تابع مربوط به عملگر را فراخوانی کن.
۴. اگر تقسیم بر صفر بود پیام مناسب نشان بده.

```text
START
DEFINE add, subtract, multiply, divide
INPUT first, operator, second
SELECT function by operator
CALL selected function
IF result is None
    DISPLAY division error
ELSE
    DISPLAY result
END IF
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[تعریف تابع‌های محاسباتی]
 B --> C[دریافت دو عدد و عملگر]
 C --> D{انتخاب عملگر}
 D --> E[فراخوانی تابع مناسب]
 E --> F{نتیجه None است؟}
 F -- بله --> G[نمایش خطای تقسیم]
 F -- خیر --> H[نمایش نتیجه]
 G --> I([پایان])
 H --> I
```

---

## پروژهٔ ۰۱۲: اعتبارسنجی نام کاربری
**شناسه:** PY-012 | **سطح:** مقدماتی | **فایل:** `project_012.py`

### مسئله
یک نام کاربری را بررسی کن: خالی نباشد، حداقل ۴ نویسه داشته باشد و فقط شامل حروف انگلیسی، رقم و زیرخط باشد.

### کد کامل
```python
def validate_username(username):
    if len(username) < 4:
        return False, "نام کاربری باید دست‌کم ۴ نویسه داشته باشد."

    allowed = username.replace("_", "").isalnum()

    if not allowed or not username.isascii():
        return False, "فقط حروف انگلیسی، رقم و زیرخط مجاز است."

    return True, "نام کاربری معتبر است."

username = input("نام کاربری: ").strip()
valid, message = validate_username(username)

print(message)
```

### توضیح
- تابع دو نتیجه برمی‌گرداند: مقدار درست/نادرست و پیام.
- `replace("_", "")` زیرخط‌ها را موقتاً حذف می‌کند تا `isalnum()` بقیهٔ نویسه‌ها را بررسی کند.
- `isascii()` بررسی می‌کند نویسه‌ها در محدودهٔ ASCII باشند.
- `strip()` فاصله‌های ابتدا و انتهای ورودی را حذف می‌کند.

### آزمایش
- `student_01` باید معتبر باشد.
- `ab` باید رد شود.
- `نامکاربر` باید رد شود.

### نکته
این فقط تمرین اعتبارسنجی نام کاربری است و سامانهٔ ورود امن یا جایگزین کنترل سمت سرور نیست.

### تمرین
حداکثر طول ۲۰ نویسه را نیز بررسی کن.

---

### خروجی نمونه
```text
نام کاربری: student_01
نام کاربری معتبر است.
```

### الگوریتم و English Pseudocode
```text
START
INPUT username
REMOVE leading and trailing spaces
IF length is less than 4
    RETURN invalid
REMOVE underscores temporarily
CHECK remaining characters are alphanumeric ASCII
IF valid
    DISPLAY accepted
ELSE
    DISPLAY rejected
END IF
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت و پاک‌سازی نام]
 B --> C{طول حداقل ۴ است؟}
 C -- خیر --> D[نمایش نام کوتاه]
 C -- بله --> E{فقط نویسه مجاز است؟}
 E -- بله --> F[نمایش معتبر]
 E -- خیر --> G[نمایش نامعتبر]
 D --> H([پایان])
 F --> H
 G --> H
```

---

## پروژهٔ ۰۱۳: شمارش واژه‌های یک متن
**شناسه:** PY-013 | **سطح:** مقدماتی | **فایل:** `project_013.py`

### مسئله
متن را از کاربر بگیر و تعداد واژه‌ها، تعداد نویسه‌ها و تعداد خط‌ها را نمایش بده.

### کد کامل
```python
def analyze_text(text):
    words = text.split()
    lines = text.splitlines()

    return {
        "characters": len(text),
        "words": len(words),
        "lines": len(lines)
    }

paragraph = input("متن را وارد کن: ")
result = analyze_text(paragraph)

print("تعداد نویسه‌ها:", result["characters"])
print("تعداد واژه‌ها:", result["words"])
print("تعداد خط‌ها:", result["lines"])
```

### توضیح
- `split()` متن را بر اساس فاصله‌ها به واژه‌ها تقسیم می‌کند.
- `splitlines()` متن را به خط‌ها تقسیم می‌کند.
- دیکشنری نتیجه‌ها را با کلیدهای مشخص نگه می‌دارد.
- تابع باعث می‌شود تحلیل متن را از بخش‌های دیگر برنامه نیز فراخوانی کنی.

### تمرین
تعداد دفعات تکرار یک واژهٔ انتخابی را نیز محاسبه کن. برای جست‌وجوی ساده می‌توانی متن را با `lower()` یکسان‌سازی کنی.

---

### خروجی نمونه
```text
متن را وارد کن: Python is fun
تعداد نویسه‌ها: 13
تعداد واژه‌ها: 3
تعداد خط‌ها: 1
```

### الگوریتم و English Pseudocode
```text
START
INPUT text
SPLIT text into words
SPLIT text into lines
COUNT characters, words and lines
STORE counts in a dictionary
DISPLAY each count
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت متن]
 B --> C[تقسیم به واژه و خط]
 C --> D[شمارش نویسه‌ها]
 D --> E[ساخت دیکشنری نتیجه]
 E --> F[نمایش گزارش]
 F --> G([پایان])
```

---

## پروژهٔ ۰۱۴: دفترچه یادداشت در فایل متنی
**شناسه:** PY-014 | **سطح:** مقدماتی تا متوسط | **فایل:** `project_014.py`

### مسئله
یادداشت‌های کاربر را در فایل متنی ذخیره کن تا پس از بسته‌شدن برنامه باقی بمانند.

### کد کامل
```python
from pathlib import Path
from datetime import datetime

notes_file = Path("my_notes.txt")

def add_note(note):
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    with notes_file.open("a", encoding="utf-8") as file:
        file.write(f"[{timestamp}] {note}\n")

def show_notes():
    if not notes_file.exists():
        print("هنوز یادداشتی ثبت نشده است.")
        return

    with notes_file.open("r", encoding="utf-8") as file:
        content = file.read()

    print(content if content else "فایل یادداشت خالی است.")

while True:
    print("\n1) افزودن یادداشت")
    print("2) نمایش یادداشت‌ها")
    print("3) خروج")
    choice = input("انتخاب: ")

    if choice == "1":
        note = input("یادداشت: ").strip()
        if note:
            add_note(note)
            print("یادداشت ذخیره شد.")
    elif choice == "2":
        show_notes()
    elif choice == "3":
        break
    else:
        print("گزینه نامعتبر است.")
```

### توضیح
- `Path` راهی مناسب برای کار با مسیر فایل‌ها فراهم می‌کند.
- حالت `"a"` متن را به انتهای فایل اضافه می‌کند و محتوای قبلی را پاک نمی‌کند.
- حالت `"r"` فایل را برای خواندن باز می‌کند.
- `encoding="utf-8"` برای ذخیرهٔ درست متن فارسی مهم است.
- `with` پس از پایان کار فایل را به شکل خودکار می‌بندد.
- زمان ثبت هر یادداشت با `datetime.now()` ساخته می‌شود.

### آزمایش
دو یادداشت اضافه کن، برنامه را ببند و دوباره اجرا کن؛ سپس گزینهٔ نمایش را انتخاب کن.

### تمرین
قابلیت جست‌وجوی یک واژه در یادداشت‌ها را اضافه کن.

---

### خروجی نمونه
```text
1) افزودن یادداشت
2) نمایش یادداشت‌ها
3) خروج
انتخاب: 1
یادداشت: تمرین پایتون
یادداشت ذخیره شد.
```
هنگام نمایش، یادداشت همراه تاریخ و ساعت ثبت‌شده نشان داده می‌شود؛ مقدار زمان در هر اجرا متفاوت است.

### الگوریتم و English Pseudocode
```text
START
SET notes_file path
REPEAT
    DISPLAY menu
    INPUT choice
    IF choice is add
        INPUT note
        IF note is not empty
            ADD timestamp and note to file
        END IF
    ELSE IF choice is show
        IF file exists
            READ and DISPLAY notes
        ELSE
            DISPLAY empty message
        END IF
    ELSE IF choice is exit
        EXIT LOOP
    ELSE
        DISPLAY invalid choice
    END IF
END REPEAT
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[نمایش منو]
 B --> C[دریافت انتخاب]
 C --> D{انتخاب چیست؟}
 D -- افزودن --> E[دریافت و ذخیره یادداشت]
 D -- نمایش --> F[خواندن و نمایش فایل]
 D -- خروج --> G([پایان])
 D -- نامعتبر --> H[نمایش پیام]
 E --> B
 F --> B
 H --> B
```

---

## پروژهٔ ۰۱۵: ذخیره و بازیابی تنظیمات با JSON
**شناسه:** PY-015 | **سطح:** مقدماتی تا متوسط | **فایل:** `project_015.py`

### مسئله
نام نمایشی و زبان برنامه را در فایل JSON ذخیره کن و در اجرای بعدی بخوان.

### کد کامل
```python
import json
from pathlib import Path

settings_file = Path("settings.json")

def save_settings(settings):
    with settings_file.open("w", encoding="utf-8") as file:
        json.dump(settings, file, ensure_ascii=False, indent=4)

def load_settings():
    if not settings_file.exists():
        return {"display_name": "دانشجو", "language": "fa"}

    try:
        with settings_file.open("r", encoding="utf-8") as file:
            return json.load(file)
    except json.JSONDecodeError:
        print("فایل تنظیمات خراب است؛ تنظیمات پیش‌فرض بارگذاری شد.")
        return {"display_name": "دانشجو", "language": "fa"}

settings = load_settings()
print("تنظیمات فعلی:", settings)

new_name = input("نام نمایشی جدید (خالی برای بدون تغییر): ").strip()
if new_name:
    settings["display_name"] = new_name

save_settings(settings)
print("تنظیمات ذخیره شد.")
```

### توضیح
- ماژول `json` داده‌های پایتون را به قالب JSON تبدیل می‌کند.
- `json.dump()` داده را در فایل می‌نویسد.
- `ensure_ascii=False` باعث می‌شود متن فارسی به شکل خوانا ذخیره شود.
- `json.load()` محتوای JSON را به دادهٔ پایتون تبدیل می‌کند.
- `JSONDecodeError` زمانی رخ می‌دهد که ساختار فایل JSON معتبر نباشد.
- اگر فایل وجود نداشته باشد، تنظیمات پیش‌فرض برگردانده می‌شود.

### تمرین
گزینه‌ای اضافه کن تا زبان برنامه بین `fa` و `en` تغییر کند.

### نکتهٔ امنیتی
در فایل تنظیمات، رمز عبور یا اطلاعات حساس ذخیره نکن.

---

### خروجی نمونه
```text
تنظیمات فعلی: {'display_name': 'دانشجو', 'language': 'fa'}
نام نمایشی جدید (خالی برای بدون تغییر): Mina
تنظیمات ذخیره شد.
```
پس از اجرای دوباره، فایل JSON نام Mina را نگه می‌دارد.

### الگوریتم و English Pseudocode
```text
START
IF settings file exists
    TRY to read JSON
    IF JSON is invalid
        USE default settings
    END IF
ELSE
    USE default settings
END IF
DISPLAY current settings
INPUT new display name
IF input is not empty
    UPDATE display name
END IF
WRITE settings as JSON
DISPLAY saved message
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B{فایل تنظیمات وجود دارد؟}
 B -- خیر --> C[تنظیمات پیش‌فرض]
 B -- بله --> D[خواندن JSON]
 D --> E{JSON معتبر است؟}
 E -- خیر --> C
 E -- بله --> F[تنظیمات خوانده‌شده]
 C --> G[نمایش تنظیمات]
 F --> G
 G --> H[دریافت نام جدید]
 H --> I{نام خالی نیست؟}
 I -- بله --> J[به‌روزرسانی نام]
 I -- خیر --> K[حفظ نام قبلی]
 J --> L[ذخیره JSON]
 K --> L
 L --> M([پایان])
```

---

## پروژهٔ ۰۱۶: پشتیبان‌گیری از فایل متنی
**شناسه:** PY-016 | **سطح:** متوسط | **فایل:** `project_016.py`

### مسئله
از یک فایل متنی موجود نسخهٔ پشتیبان بساز. اگر فایل اصلی پیدا نشد، پیام مناسب بده.

### کد کامل
```python
from pathlib import Path
from shutil import copy2
from datetime import datetime

source = Path("my_notes.txt")
backup_folder = Path("backups")

if not source.exists():
    print("فایل اصلی پیدا نشد:", source)
else:
    backup_folder.mkdir(exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    destination = backup_folder / f"my_notes_{timestamp}.txt"

    copy2(source, destination)
    print("نسخهٔ پشتیبان ساخته شد:", destination)
```

### توضیح
- `Path.exists()` وجود فایل را بررسی می‌کند.
- `mkdir(exist_ok=True)` پوشه را می‌سازد و اگر از قبل وجود داشته باشد خطا نمی‌دهد.
- زمان در نام فایل قرار می‌گیرد تا نسخه‌های قبلی بازنویسی نشوند.
- `copy2()` فایل را همراه با اطلاعات زمانی اصلی کپی می‌کند.

### آزمایش
ابتدا پروژهٔ ۰۱۴ را اجرا کن تا فایل `my_notes.txt` ساخته شود؛ سپس این برنامه را اجرا و پوشهٔ `backups` را بررسی کن.

### تمرین
پشتیبان‌گیری از یک فایل انتخابی توسط کاربر را اضافه کن. مسیرهای ورودی را با دقت بررسی کن و فایل اصلی را حذف نکن.

---

### خروجی نمونه
```text
نسخهٔ پشتیبان ساخته شد: backups/my_notes_20261225_101530.txt
```
نام فایل بر اساس زمان اجرای واقعی ساخته می‌شود و ممکن است متفاوت باشد.

### الگوریتم و English Pseudocode
```text
START
SET source file
IF source does not exist
    DISPLAY missing-file message
ELSE
    CREATE backup folder if needed
    GENERATE timestamp
    SET destination path
    COPY source to destination
    DISPLAY backup path
END IF
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[تعیین فایل اصلی]
 B --> C{فایل وجود دارد؟}
 C -- خیر --> D[نمایش فایل پیدا نشد]
 C -- بله --> E[ساخت پوشه پشتیبان]
 E --> F[ساخت نام یکتا با زمان]
 F --> G[کپی فایل]
 G --> H[نمایش مسیر نسخه پشتیبان]
 D --> I([پایان])
 H --> I
```

---

## پروژهٔ ۰۱۷: مدیریت خطا در ورودی عددی
**شناسه:** PY-017 | **سطح:** مقدماتی تا متوسط | **فایل:** `project_017.py`

### مسئله
برنامه‌ای بنویس که تا دریافت عدد معتبر از کاربر ادامه دهد و در برابر ورودی غیرعددی متوقف نشود.

### کد کامل
```python
def read_number():
    while True:
        raw_value = input("یک عدد وارد کن: ")

        try:
            return float(raw_value)
        except ValueError:
            print("ورودی معتبر نیست؛ نمونه‌ای مانند 12 یا 3.5 وارد کن.")

number = read_number()
print("عدد دریافت‌شده:", number)
print("دو برابر عدد:", number * 2)
```

### توضیح
- حلقه تا زمانی ادامه دارد که تابع با موفقیت عدد دریافت کند.
- `try` دستور تبدیل را آزمایش می‌کند.
- اگر متن قابل تبدیل به عدد نباشد، `ValueError` رخ می‌دهد.
- `except` خطا را مدیریت می‌کند و فرصت ورود دوباره می‌دهد.
- `return` پس از دریافت مقدار معتبر، تابع و حلقه را پایان می‌دهد.

### آزمایش
ورودی‌های `سلام`، `abc` و سپس `4.5` را امتحان کن.

### تمرین
تابعی بنویس که فقط عدد صحیح مثبت را بپذیرد.

---

### خروجی نمونه
```text
یک عدد وارد کن: abc
ورودی معتبر نیست؛ نمونه‌ای مانند 12 یا 3.5 وارد کن.
یک عدد وارد کن: 4.5
عدد دریافت‌شده: 4.5
دو برابر عدد: 9.0
```

### الگوریتم و English Pseudocode
```text
START
REPEAT
    INPUT raw_value
    TRY to convert raw_value to float
    IF conversion succeeds
        RETURN number
    ELSE
        DISPLAY input error
    END IF
UNTIL valid number
DISPLAY number and its double
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت متن]
 B --> C{تبدیل به عدد موفق است؟}
 C -- خیر --> D[نمایش خطا]
 D --> B
 C -- بله --> E[محاسبه دو برابر]
 E --> F[نمایش نتیجه]
 F --> G([پایان])
```

---

## پروژهٔ ۰۱۸: تبدیل‌کنندهٔ واحد با ماژول اختصاصی
**شناسه:** PY-018 | **سطح:** متوسط | **فایل‌ها:** `conversions.py` و `project_018.py`

### مسئله
کد تبدیل واحد را در یک فایل جداگانه قرار بده و از فایل اصلی آن را وارد کن.

### فایل اول: `conversions.py`
```python
def km_to_miles(kilometers):
    return kilometers * 0.621371

def miles_to_km(miles):
    return miles / 0.621371

def kg_to_grams(kilograms):
    return kilograms * 1000
```

### فایل دوم: `project_018.py`
```python
from conversions import km_to_miles, miles_to_km, kg_to_grams

distance = float(input("مسافت به کیلومتر: "))
weight = float(input("وزن به کیلوگرم: "))

print("مایل:", round(km_to_miles(distance), 3))
print("کیلومتر از مایل:", round(miles_to_km(10), 3))
print("گرم:", kg_to_grams(weight))
```

### توضیح
- هر دو فایل باید در یک پوشه باشند.
- فایل `conversions.py` توابع قابل استفادهٔ مجدد را نگه می‌دارد.
- دستور `from ... import ...` توابع مشخصی را وارد فایل اصلی می‌کند.
- فایل اصلی ورودی می‌گیرد و از توابع استفاده می‌کند.

### اجرا
در پوشهٔ پروژه دستور زیر را اجرا کن:
```bash
python project_018.py
```

### تمرین
تابع تبدیل سانتی‌متر به متر و متر به سانتی‌متر اضافه کن.

---

### خروجی نمونه
```text
مسافت به کیلومتر: 5
وزن به کیلوگرم: 2
مایل: 3.107
کیلومتر از مایل: 16.093
گرم: 2000.0
```

### الگوریتم و English Pseudocode
```text
START
IMPORT conversion functions
INPUT distance in kilometers
INPUT weight in kilograms
CONVERT kilometers to miles
CONVERT 10 miles to kilometers
CONVERT kilograms to grams
DISPLAY converted values
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[واردکردن توابع از ماژول]
 B --> C[دریافت مسافت و وزن]
 C --> D[اجرای تابع‌های تبدیل]
 D --> E[گردکردن و نمایش نتیجه]
 E --> F([پایان])
```

---

## پروژهٔ ۰۱۹: گزارش‌ساز ساده با CSV
**شناسه:** PY-019 | **سطح:** متوسط | **فایل:** `project_019.py`

### مسئله
چند رکورد نام و نمره دریافت کن و آن‌ها را در فایل CSV ذخیره کن؛ سپس میانگین نمره‌ها را محاسبه کن.

### کد کامل
```python
import csv
from pathlib import Path

csv_file = Path("scores.csv")
records = []

while True:
    name = input("نام (برای پایان خالی بگذار): ").strip()
    if not name:
        break

    try:
        score = float(input("نمره از 100: "))
    except ValueError:
        print("نمره باید عدد باشد.")
        continue

    if not 0 <= score <= 100:
        print("نمره باید بین صفر و صد باشد.")
        continue

    records.append({"name": name, "score": score})

with csv_file.open("w", newline="", encoding="utf-8-sig") as file:
    writer = csv.DictWriter(file, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerows(records)

if records:
    average = sum(row["score"] for row in records) / len(records)
    print("تعداد رکوردها:", len(records))
    print("میانگین:", round(average, 2))
else:
    print("هیچ رکوردی ثبت نشد.")

print("فایل ذخیره‌شده:", csv_file.resolve())
```

### توضیح
- ماژول `csv` برای خواندن و نوشتن فایل‌های جدولی است.
- `DictWriter` هر رکورد را با نام ستون‌ها می‌نویسد.
- `writeheader()` سطر عنوان ستون‌ها را می‌سازد.
- `writerows()` همهٔ رکوردها را ذخیره می‌کند.
- `utf-8-sig` معمولاً نمایش متن فارسی در نسخه‌های دسکتاپ Excel را آسان‌تر می‌کند.
- عبارت تولیدی در `sum()` نمره‌ها را جمع می‌کند.

### تمرین
بخش خواندن فایل CSV را اضافه کن و رکوردهای قبلی را در ترمینال نمایش بده.

---

### خروجی نمونه
```text
نام (برای پایان خالی بگذار): Mina
نمره از 100: 80
نام (برای پایان خالی بگذار):
تعداد رکوردها: 1
میانگین: 80.0
فایل ذخیره‌شده: .../scores.csv
```
مسیر کامل فایل به پوشه اجرای برنامه بستگی دارد.

### الگوریتم و English Pseudocode
```text
START
CREATE empty records list
REPEAT
    INPUT name
    IF name is empty
        EXIT LOOP
    END IF
    TRY to read score
    IF score is between 0 and 100
        ADD record
    ELSE
        DISPLAY validation error
    END IF
END REPEAT
WRITE CSV header and records
IF records are not empty
    CALCULATE and DISPLAY average
ELSE
    DISPLAY no-record message
END IF
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت فهرست رکوردها]
 B --> C[دریافت نام]
 C --> D{نام خالی است؟}
 D -- بله --> H[نوشتن فایل CSV]
 D -- خیر --> E[دریافت و بررسی نمره]
 E --> F{نمره معتبر است؟}
 F -- خیر --> C
 F -- بله --> G[افزودن رکورد]
 G --> C
 H --> I{رکورد وجود دارد؟}
 I -- بله --> J[محاسبه میانگین]
 I -- خیر --> K[نمایش نبود رکورد]
 J --> L[نمایش گزارش]
 K --> L
 L --> M([پایان])
```

---

## پروژهٔ ۰۲۰: آزمون چهارگزینه‌ای با ثبت نتیجه
**شناسه:** PY-020 | **سطح:** متوسط | **فایل:** `project_020.py`

### مسئله
یک آزمون کوتاه بساز که پاسخ‌ها را بررسی کند و نتیجه را در فایل JSON ذخیره کند.

### کد کامل
```python
import json
from pathlib import Path

questions = [
    {
        "question": "کدام دستور متن را نمایش می‌دهد؟",
        "options": ["1) input", "2) print", "3) len", "4) type"],
        "answer": "2"
    },
    {
        "question": "برای تعریف تابع از کدام کلمه استفاده می‌شود؟",
        "options": ["1) loop", "2) class", "3) def", "4) return"],
        "answer": "3"
    },
    {
        "question": "کدام نوع داده برای متن است؟",
        "options": ["1) str", "2) int", "3) float", "4) bool"],
        "answer": "1"
    }
]

score = 0

for number, question in enumerate(questions, start=1):
    print(f"\nسؤال {number}: {question['question']}")
    for option in question["options"]:
        print(option)

    choice = input("شماره پاسخ: ").strip()
    if choice == question["answer"]:
        score += 1
        print("درست!")
    else:
        print("پاسخ درست:", question["answer"])

result = {
    "score": score,
    "total": len(questions),
    "percentage": round(score / len(questions) * 100, 1)
}

with Path("quiz_result.json").open("w", encoding="utf-8") as file:
    json.dump(result, file, ensure_ascii=False, indent=4)

print("\nنتیجه:", result["score"], "از", result["total"])
print("درصد:", result["percentage"])
print("نتیجه در quiz_result.json ذخیره شد.")
```

### توضیح
- پرسش‌ها در یک فهرست از دیکشنری‌ها نگهداری می‌شوند.
- هر دیکشنری متن پرسش، گزینه‌ها و پاسخ درست را دارد.
- `enumerate(..., start=1)` شمارهٔ پرسش را تولید می‌کند.
- با پاسخ درست، شمارندهٔ `score` افزایش می‌یابد.
- درصد با تقسیم نمره بر تعداد کل و ضرب در ۱۰۰ محاسبه می‌شود.
- نتیجه در فایل JSON ذخیره می‌شود تا بعداً قابل خواندن باشد.

### آزمایش
به هر سه سؤال پاسخ درست بده؛ درصد باید ۱۰۰ باشد.

### تمرین‌های توسعه
۱. برای هر پاسخ، توضیح کوتاه نمایش بده.  
۲. پرسش‌ها را از فایل JSON بخوان.  
۳. چند آزمون و تاریخ اجرای آن‌ها را در یک فایل تاریخچه نگه‌داری کن.

---

### خروجی نمونه
```text
سؤال 1: کدام دستور متن را نمایش می‌دهد؟
1) input
2) print
3) len
4) type
شماره پاسخ: 2
درست!
...
نتیجه: 3 از 3
درصد: 100.0
نتیجه در quiz_result.json ذخیره شد.
```

### الگوریتم و English Pseudocode
```text
START
PREPARE questions and correct answers
SET score = 0
FOR each question
    DISPLAY question and options
    INPUT choice
    IF choice matches answer
        INCREASE score
    ELSE
        DISPLAY correct answer
    END IF
END FOR
CALCULATE percentage
SAVE result as JSON
DISPLAY score and percentage
END
```

### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[آماده‌سازی پرسش‌ها و نمره صفر]
 B --> C[نمایش پرسش و گزینه‌ها]
 C --> D[دریافت پاسخ]
 D --> E{پاسخ درست است؟}
 E -- بله --> F[افزایش نمره]
 E -- خیر --> G[نمایش پاسخ صحیح]
 F --> H{پرسش دیگری مانده؟}
 G --> H
 H -- بله --> C
 H -- خیر --> I[محاسبه درصد]
 I --> J[ذخیره JSON و نمایش نتیجه]
 J --> K([پایان])
```

---

## جمع‌بندی مهارت‌های بستهٔ دوم

پس از تکمیل این ده پروژه باید بتوانی:
- تابع تعریف کنی و مقدار از آن برگردانی.
- ورودی‌ها را اعتبارسنجی کنی.
- متن را تحلیل کنی.
- فایل متنی، JSON و CSV بخوانی و بنویسی.
- خطاهای معمول را با `try/except` مدیریت کنی.
- از ماژول‌های استاندارد و ماژول اختصاصی استفاده کنی.
- از فایل‌ها نسخهٔ پشتیبان بسازی.

## واژه‌نامه
| واژه | معنی |
|---|---|
| Function | تابع؛ بخش قابل استفادهٔ مجدد برنامه |
| Parameter | پارامتر؛ نام ورودی تابع |
| Return | برگرداندن نتیجه از تابع |
| File Handling | کار با فایل |
| Path | مسیر فایل یا پوشه |
| JSON | قالب متنی برای تبادل داده |
| CSV | قالب جدولی مقادیر جداشده با کاما |
| Exception | خطای زمان اجرا |
| Module | ماژول؛ فایل پایتون قابل واردکردن |
| Backup | نسخهٔ پشتیبان |

**پایان بستهٔ دوم:** ۱۰ پروژهٔ کامل دیگر. با بستهٔ اول، اکنون ۲۰ پروژهٔ کامل در مجموعهٔ پروژه‌های این مسیر منتشر شده است.
