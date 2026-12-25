# بستهٔ پروژه‌های ۰۵۱ تا ۰۶۰: رابط گرافیکی با Tkinter

این بسته ۱۰ برنامهٔ آموزشی برای آشنایی با رابط گرافیکی دسکتاپ در پایتون است. همهٔ مثال‌ها با کتابخانهٔ استاندارد Tkinter نوشته شده‌اند و به نصب بستهٔ بیرونی نیاز ندارند.

## پیش‌نیاز و روش اجرا
- پایتون ۳ روی ویندوز نصب باشد. در بیشتر نسخه‌های رسمی ویندوز، Tkinter همراه پایتون ارائه می‌شود.
- هر پروژه را در یک فایل مستقل با پسوند `.py` ذخیره کن؛ مثلاً `project_051.py`.
- در PowerShell به پوشهٔ فایل برو و اجرا کن: `python project_051.py`
- در صورت خطای نبودن Tkinter، نصب پایتون را با گزینهٔ Tcl/Tk اصلاح کن.
- برنامه‌های این بسته پنجرهٔ گرافیکی باز می‌کنند؛ اجرای آن‌ها در محیط‌های صرفاً متنی ممکن نیست.

## قالب هر پروژه
هر پروژه شامل هدف، پیش‌نیاز، الگوریتم، کد کامل، توضیح، آزمایش و تمرین توسعه است. فایل‌های داده‌ای مانند یادداشت در پوشهٔ اجرای برنامه ساخته می‌شوند؛ پیش از ذخیره، محل فایل را بررسی کن.

## پروژهٔ 051: پنجرهٔ نخستین برنامه

**سطح:** مبتدی تا متوسط  
**هدف:** ساخت پنجرهٔ Tkinter و عنوان  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_051.py`:**

```python
import tkinter as tk

root = tk.Tk()
root.title("اولین برنامه")
root.geometry("420x260")

message = tk.Label(root, text="سلام! به پایتون خوش آمدی", font=("Arial", 16))
message.pack(pady=35)

root.mainloop()
```

**خروجی مورد انتظار:** پنجره‌ای با عنوان «اولین برنامه» و پیام خوشامدگویی باز می‌شود.

**توضیح کد:** Tk() پنجرهٔ اصلی را می‌سازد؛ title عنوان پنجره را تنظیم می‌کند؛ geometry اندازهٔ اولیه را می‌دهد؛ Label متن را نمایش می‌دهد؛ pack ابزار را در پنجره می‌چیند؛ mainloop رویدادهای پنجره را مدیریت می‌کند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
رنگ پس‌زمینه و اندازهٔ پنجره را تغییر بده.

### English Pseudocode
```text
START
IMPORT tkinter
CREATE main window
SET title and size
CREATE and place welcome label
START event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت پنجره]
 B --> C[تنظیم عنوان و اندازه]
 C --> D[ساخت و نمایش برچسب]
 D --> E[اجرای mainloop]
 E --> F([پایان با بستن پنجره])
```

## پروژهٔ 052: دکمهٔ تغییر پیام

**سطح:** مبتدی تا متوسط  
**هدف:** اتصال رویداد کلیک به تابع  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_052.py`:**

```python
import tkinter as tk

def change_message():
    label.config(text="دکمه کلیک شد!")

root = tk.Tk()
root.title("رویداد دکمه")
label = tk.Label(root, text="هنوز کلیک نکرده‌ای")
label.pack(pady=15)
button = tk.Button(root, text="کلیک کن", command=change_message)
button.pack()
root.mainloop()
```

**خروجی مورد انتظار:** با کلیک روی دکمه، متن برچسب تغییر می‌کند.

**توضیح کد:** تابع change_message رفتار دکمه را تعریف می‌کند؛ config ویژگی متن Label را عوض می‌کند؛ command تابع را هنگام کلیک اجرا می‌کند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
یک دکمهٔ پاک‌کردن پیام اضافه کن.

### English Pseudocode
```text
START
CREATE window and label
DEFINE change_message callback
CREATE button linked to callback
WHEN clicked: UPDATE label text
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت پنجره و برچسب]
 B --> C[تعریف تابع رویداد]
 C --> D[ساخت دکمه]
 D --> E{دکمه کلیک شد؟}
 E -- بله --> F[تغییر متن برچسب]
 F --> E
 E -- بستن پنجره --> G([پایان])
```

## پروژهٔ 053: دریافت نام در فرم

**سطح:** مبتدی تا متوسط  
**هدف:** استفاده از Entry برای ورودی متنی  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_053.py`:**

```python
import tkinter as tk

def greet():
    name = name_entry.get().strip()
    if name:
        result.config(text=f"سلام {name}!")
    else:
        result.config(text="لطفاً نام را وارد کن.")

root = tk.Tk()
root.title("فرم نام")
name_entry = tk.Entry(root, width=28)
name_entry.pack(pady=10)
tk.Button(root, text="نمایش پیام", command=greet).pack()
result = tk.Label(root, text="")
result.pack(pady=10)
root.mainloop()
```

**خروجی مورد انتظار:** با واردکردن نام، پیام خوشامد نمایش داده می‌شود.

**توضیح کد:** Entry کادر ورودی است؛ get متن را می‌خواند؛ strip فاصله‌های ابتدا و انتها را حذف می‌کند؛ شرط از ورودی خالی جلوگیری می‌کند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
برای ورودی نام، محدودیت طول مناسب تعریف کن.

### English Pseudocode
```text
START
CREATE Entry and result label
WHEN button clicked
    READ and TRIM name
    IF name is empty
        DISPLAY validation message
    ELSE
        DISPLAY greeting
    END IF
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت فرم نام]
 B --> C[دریافت نام]
 C --> D{نام خالی است؟}
 D -- بله --> E[نمایش پیام خطا]
 D -- خیر --> F[نمایش خوشامد]
 E --> C
 F --> C
 C --> G([بستن پنجره])
```

## پروژهٔ 054: شمارندهٔ کلیک

**سطح:** متوسط  
**هدف:** به‌روزرسانی یک مقدار در رابط  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_054.py`:**

```python
import tkinter as tk

count = 0

def increase():
    global count
    count += 1
    counter_label.config(text=f"تعداد کلیک: {count}")

root = tk.Tk()
root.title("شمارنده")
counter_label = tk.Label(root, text="تعداد کلیک: 0")
counter_label.pack(pady=12)
tk.Button(root, text="افزایش", command=increase).pack()
root.mainloop()
```

**خروجی مورد انتظار:** هر کلیک عدد شمارنده را یک واحد افزایش می‌دهد.

**توضیح کد:** count مقدار اولیه را نگه می‌دارد؛ global اجازه می‌دهد تابع همان متغیر سطح بیرونی را تغییر دهد؛ config متن تازه را نشان می‌دهد.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
دکمهٔ بازنشانی شمارنده اضافه کن.

### English Pseudocode
```text
START
SET count = 0
CREATE label and button
WHEN button clicked
    INCREASE count by 1
    UPDATE label
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[تنظیم شمارنده صفر]
 B --> C[نمایش شمارنده و دکمه]
 C --> D{کلیک شد؟}
 D -- بله --> E[افزایش شمارنده]
 E --> F[به‌روزرسانی برچسب]
 F --> C
 D -- بستن پنجره --> G([پایان])
```

## پروژهٔ 055: تبدیل دما در پنجره

**سطح:** متوسط  
**هدف:** گرفتن ورودی و مدیریت ValueError  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_055.py`:**

```python
import tkinter as tk

def convert():
    try:
        celsius = float(entry.get())
        fahrenheit = celsius * 9 / 5 + 32
        result.config(text=f"فارنهایت: {fahrenheit:.1f}")
    except ValueError:
        result.config(text="یک عدد معتبر وارد کن.")

root = tk.Tk()
root.title("تبدیل دما")
entry = tk.Entry(root)
entry.pack(pady=8)
tk.Button(root, text="تبدیل", command=convert).pack()
result = tk.Label(root, text="نتیجه اینجا نمایش داده می‌شود")
result.pack(pady=8)
root.mainloop()
```

**خروجی مورد انتظار:** برای ورودی 25 نتیجه فارنهایت: 77.0 است.

**توضیح کد:** float ورودی را اعشاری می‌کند؛ فرمول تبدیل اجرا می‌شود؛ :.1f نتیجه را با یک رقم اعشار نشان می‌دهد؛ except ورودی نامعتبر را مدیریت می‌کند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
برچسب راهنما و نمونهٔ ورودی اضافه کن.

### English Pseudocode
```text
START
CREATE input field and result label
WHEN convert button clicked
    TRY to convert input to float
    CALCULATE Fahrenheit
    DISPLAY formatted result
    IF conversion fails: DISPLAY error
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت دمای سانتی‌گراد]
 B --> C{ورودی عددی است؟}
 C -- بله --> D[محاسبه فارنهایت]
 D --> E[نمایش نتیجه]
 C -- خیر --> F[نمایش خطا]
 E --> B
 F --> B
 B --> G([بستن پنجره])
```

## پروژهٔ 056: فهرست کارهای روزانه

**سطح:** متوسط  
**هدف:** نمایش و افزودن آیتم در Listbox  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_056.py`:**

```python
import tkinter as tk

def add_task():
    task = task_entry.get().strip()
    if task:
        task_list.insert(tk.END, task)
        task_entry.delete(0, tk.END)

root = tk.Tk()
root.title("فهرست کارها")
task_entry = tk.Entry(root, width=30)
task_entry.pack(pady=8)
tk.Button(root, text="افزودن کار", command=add_task).pack()
task_list = tk.Listbox(root, width=38, height=8)
task_list.pack(pady=8)
root.mainloop()
```

**خروجی مورد انتظار:** متن واردشده به انتهای فهرست اضافه و کادر ورودی خالی می‌شود.

**توضیح کد:** Listbox فهرست دیداری می‌سازد؛ insert(tk.END, task) عضو را آخر فهرست قرار می‌دهد؛ delete کادر ورودی را پاک می‌کند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
دکمهٔ پاک‌کردن همهٔ کارها را اضافه کن.

### English Pseudocode
```text
START
CREATE Entry and Listbox
WHEN add button clicked
    READ and TRIM task
    IF task is not empty
        INSERT task at list end
        CLEAR Entry
    END IF
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت ورودی و فهرست]
 B --> C[دریافت کار]
 C --> D{متن خالی نیست؟}
 D -- بله --> E[افزودن به Listbox]
 E --> F[پاک‌کردن ورودی]
 F --> C
 D -- خیر --> C
 C --> G([بستن پنجره])
```

## پروژهٔ 057: حذف مورد انتخاب‌شده

**سطح:** متوسط  
**هدف:** کار با انتخاب در Listbox  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_057.py`:**

```python
import tkinter as tk

def remove_selected():
    selection = items.curselection()
    if selection:
        items.delete(selection[0])

root = tk.Tk()
root.title("مدیریت فهرست")
items = tk.Listbox(root, width=32)
for value in ["کتاب", "دفتر", "قلم"]:
    items.insert(tk.END, value)
items.pack(pady=10)
tk.Button(root, text="حذف انتخاب", command=remove_selected).pack()
root.mainloop()
```

**خروجی مورد انتظار:** با انتخاب یک مورد و فشردن دکمه، همان مورد از فهرست حذف می‌شود.

**توضیح کد:** curselection اندیس انتخاب‌شده را برمی‌گرداند؛ شرط بررسی می‌کند انتخابی وجود داشته باشد؛ delete همان اندیس را حذف می‌کند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
پیش از حذف، نام مورد انتخاب‌شده را در یک برچسب نشان بده.

### English Pseudocode
```text
START
CREATE Listbox with sample items
WHEN remove button clicked
    GET selected indexes
    IF selection exists
        DELETE selected item
    END IF
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت فهرست نمونه]
 B --> C[انتخاب یک مورد]
 C --> D{موردی انتخاب شده؟}
 D -- بله --> E[حذف مورد انتخابی]
 E --> C
 D -- خیر --> C
 C --> F([بستن پنجره])
```

## پروژهٔ 058: ذخیره یادداشت متنی

**سطح:** متوسط  
**هدف:** ذخیرهٔ ساده در فایل با pathlib  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_058.py`:**

```python
from pathlib import Path
import tkinter as tk

FILE_PATH = Path("my_note.txt")

def save_note():
    FILE_PATH.write_text(note.get("1.0", tk.END).strip(), encoding="utf-8")
    status.config(text=f"ذخیره شد: {FILE_PATH.resolve()}")

root = tk.Tk()
root.title("یادداشت محلی")
note = tk.Text(root, width=42, height=10)
note.pack(padx=10, pady=10)
tk.Button(root, text="ذخیره یادداشت", command=save_note).pack()
status = tk.Label(root, text="")
status.pack(pady=6)
root.mainloop()
```

**خروجی مورد انتظار:** متن داخل فایل my_note.txt در پوشهٔ اجرای برنامه ذخیره می‌شود.

**توضیح کد:** Path مسیر فایل را نگه می‌دارد؛ Text کادر چندخطی است؛ get متن را می‌خواند؛ write_text فایل را با UTF-8 ذخیره می‌کند؛ resolve مسیر کامل را برای نمایش می‌دهد.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
قابلیت بازکردن فایل یادداشت و نمایش متن قبلی را اضافه کن.

### English Pseudocode
```text
START
CREATE multiline text box
WHEN save button clicked
    READ text content
    REMOVE extra boundary whitespace
    WRITE UTF-8 text to local file
    DISPLAY saved file path
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت کادر یادداشت]
 B --> C[نوشتن متن]
 C --> D[فشردن ذخیره]
 D --> E[خواندن متن و نوشتن فایل]
 E --> F[نمایش مسیر ذخیره]
 F --> C
 C --> G([بستن پنجره])
```

## پروژهٔ 059: ماشین‌حساب گرافیکی

**سطح:** متوسط  
**هدف:** ساخت فرم محاسبه با اعتبارسنجی  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_059.py`:**

```python
import tkinter as tk

def calculate():
    try:
        first = float(first_entry.get())
        second = float(second_entry.get())
        operation = operation_var.get()
        if operation == "+":
            answer = first + second
        elif operation == "-":
            answer = first - second
        elif operation == "*":
            answer = first * second
        elif operation == "/":
            if second == 0:
                raise ZeroDivisionError
            answer = first / second
        result.config(text=f"نتیجه: {answer:g}")
    except ValueError:
        result.config(text="هر دو ورودی باید عدد باشند.")
    except ZeroDivisionError:
        result.config(text="تقسیم بر صفر مجاز نیست.")

root = tk.Tk()
root.title("ماشین حساب")
first_entry = tk.Entry(root)
second_entry = tk.Entry(root)
first_entry.pack(pady=4)
second_entry.pack(pady=4)
operation_var = tk.StringVar(value="+")
tk.OptionMenu(root, operation_var, "+", "-", "*", "/").pack()
tk.Button(root, text="محاسبه", command=calculate).pack(pady=6)
result = tk.Label(root, text="نتیجه")
result.pack()
root.mainloop()
```

**خروجی مورد انتظار:** برای ورودی‌های 12 و 4 و عملگر +، نتیجه: 16 نمایش داده می‌شود.

**توضیح کد:** StringVar انتخاب عملگر را نگه می‌دارد؛ OptionMenu منوی انتخاب می‌سازد؛ if/elif عملیات را تعیین می‌کنند؛ دو except خطاهای ورودی و تقسیم بر صفر را جداگانه می‌گیرند.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
دکمهٔ پاک‌کردن ورودی‌ها و انتخاب عملگر را اضافه کن.

### English Pseudocode
```text
START
CREATE two input fields and operator menu
WHEN calculate button clicked
    TRY to parse both numbers
    SELECT operation
    IF division and second is zero: RAISE error
    DISPLAY result
    HANDLE ValueError and ZeroDivisionError
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[دریافت دو عدد و عملگر]
 B --> C{هر دو ورودی عددی‌اند؟}
 C -- خیر --> D[نمایش خطای ورودی]
 C -- بله --> E{عملگر تقسیم و عدد دوم صفر است؟}
 E -- بله --> F[نمایش خطای تقسیم]
 E -- خیر --> G[اجرای عملیات]
 G --> H[نمایش نتیجه]
 D --> B
 F --> B
 H --> B
 B --> I([بستن پنجره])
```

## پروژهٔ 060: فرم ثبت دانشجو

**سطح:** متوسط  
**هدف:** ترکیب Entry، انتخاب و نمایش داده  
**پیش‌نیاز:** متغیرها، تابع، شرط و کار با رشته‌ها؛ آشنایی مقدماتی با Tkinter مفید است.

**الگوریتم:**
1. کتابخانهٔ Tkinter را وارد کن.
2. پنجره و ابزارهای لازم را بساز.
3. تابع رویداد را برای تعامل کاربر تعریف کن.
4. برنامه را با `mainloop()` فعال نگه دار.

**کد کامل — فایل `project_060.py`:**

```python
import tkinter as tk

def show_student():
    name = name_entry.get().strip()
    course = course_var.get()
    if not name:
        output.config(text="نام را وارد کن.")
        return
    output.config(text=f"نام: {name}\nرشته: {course}")

root = tk.Tk()
root.title("ثبت اطلاعات آموزشی")
name_entry = tk.Entry(root, width=28)
name_entry.pack(pady=6)
course_var = tk.StringVar(value="مهندسی نرم‌افزار")
tk.OptionMenu(root, course_var, "مهندسی نرم‌افزار", "علوم کامپیوتر", "ریاضی").pack()
tk.Button(root, text="نمایش اطلاعات", command=show_student).pack(pady=8)
output = tk.Label(root, text="", justify="left")
output.pack(pady=8)
root.mainloop()
```

**خروجی مورد انتظار:** با واردکردن نام، نام و رشتهٔ انتخاب‌شده در پنجره نمایش داده می‌شود.

**توضیح کد:** StringVar مقدار انتخابی را نگه می‌دارد؛ OptionMenu گزینه‌ها را نمایش می‌دهد؛ return تابع را در صورت نام خالی متوقف می‌کند؛ Label خروجی چندخطی را نشان می‌دهد.

**آزمایش:**
- برنامه را اجرا کن و رفتار پنجره را بررسی کن.
- یک ورودی معتبر و در صورت کاربرد، یک ورودی خالی یا نامعتبر را امتحان کن.
- بررسی کن که برنامه بدون بستن ناخواستهٔ پنجره کار کند.

**تمرین توسعه:**
اطلاعات فرم را در یک فایل CSV ذخیره کن.

### English Pseudocode
```text
START
CREATE name Entry and course OptionMenu
WHEN display button clicked
    READ and TRIM name
    READ selected course
    IF name is empty
        DISPLAY validation message
    ELSE
        DISPLAY name and course
    END IF
RUN event loop
END
```
### فلوچارت
```mermaid
flowchart TD
 A([شروع]) --> B[ساخت فرم دانشجو]
 B --> C[دریافت نام و رشته]
 C --> D{نام خالی است؟}
 D -- بله --> E[نمایش پیام]
 D -- خیر --> F[نمایش اطلاعات]
 E --> C
 F --> C
 C --> G([بستن پنجره])
```

## معیار موفقیت بسته
- هر ۱۰ فایل جداگانه اجرا شود.
- عنوان پنجره و متن ابزارها درست نمایش داده شود.
- خطاهای ورودی در پروژه‌های مربوط مدیریت شوند.
- کد را خودت تغییر بدهی و بتوانی نقش هر تابع را توضیح بدهی.

**نکتهٔ مهم:** این‌ها پروژه‌های آموزشی محلی هستند؛ اطلاعات واقعی و حساس را در فایل‌های تمرینی وارد نکن.
