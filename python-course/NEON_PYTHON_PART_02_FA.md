# همراه دوره پایتون Neon Learn — بخش دوم
## مهارت‌های تکمیلی، کدنویسی منظم و پروژه‌های واقعی‌تر

**ویدئوی مرجع:** https://youtu.be/_EHmnmGVSDI  
**زبان آموزش:** فارسی  
**پیش‌نیاز:** بخش اول دفتر همراه پایتون

> این نوشته آموزش تکمیلی مستقل با مثال‌های تازه است؛ رونویسی گفتار مدرس یا بازنشر کامل کدهای اختصاصی ویدئو نیست. چون متن فصل‌بندی و زیرنویس کامل ویدئو در دسترس بررسی نبود، این فصل را به‌عنوان ادامه موضوعی پایتون تنظیم کرده‌ام، نه ادعای تطبیق دقیقه‌به‌دقیقه با ویدئو.

---

# درس ۱ — محدوده متغیرها (Scope)

محدوده مشخص می‌کند یک متغیر در کدام قسمت برنامه قابل دسترسی است.

## ۱.۱ متغیر محلی

متغیری که داخل تابع ساخته شود، معمولاً محلی (Local) است.

~~~python
def show_message():
    message = "Learning Python"
    print(message)

show_message()
~~~

خروجی:

~~~text
Learning Python
~~~

متغیر message داخل تابع ساخته شده است. بیرون از تابع نمی‌توان مستقیماً از آن استفاده کرد.

## ۱.۲ متغیر بیرونی

~~~python
course_name = "Python"

def show_course():
    print(course_name)

show_course()
print(course_name)
~~~

خروجی:

~~~text
Python
Python
~~~

تابع می‌تواند مقدار متغیر بیرونی را بخواند. برای شروع، بهتر است اطلاعات مورد نیاز تابع را از طریق پارامتر به آن بدهیم تا وابستگی پنهان کمتر شود.

## ۱.۳ ارسال مقدار با پارامتر

~~~python
def show_course(name):
    print("Course:", name)

show_course("Python")
show_course("Artificial Intelligence")
~~~

خروجی:

~~~text
Course: Python
Course: Artificial Intelligence
~~~

در این شیوه، تابع برای کارکردن به متغیر سراسری وابسته نیست.

---

# درس ۲ — پارامترهای پیش‌فرض و نام‌دار

## ۲.۱ مقدار پیش‌فرض

اگر هنگام فراخوانی مقداری برای پارامتر نفرستیم، مقدار پیش‌فرض استفاده می‌شود.

~~~python
def greet(name, language="English"):
    if language == "Persian":
        print("سلام", name)
    else:
        print("Hello", name)

greet("Sara")
greet("علی", "Persian")
~~~

خروجی:

~~~text
Hello Sara
سلام علی
~~~

در تعریف تابع، language="English" یعنی اگر مقدار language مشخص نشود، English انتخاب می‌شود.

## ۲.۲ آرگومان نام‌دار

~~~python
def create_profile(name, age, city):
    print(name, age, city)

create_profile(city="Herat", name="Omid", age=19)
~~~

خروجی:

~~~text
Omid 19 Herat
~~~

با نوشتن نام پارامتر می‌توان مقدارها را با ترتیب متفاوت فرستاد.

## ۲.۳ نکته مهم درباره مقدار پیش‌فرض قابل تغییر

از فهرست خالی به‌عنوان مقدار پیش‌فرضی که بین فراخوانی‌ها تغییر می‌کند استفاده نکن.

روش مشکل‌دار:

~~~python
def add_item(item, items=[]):
    items.append(item)
    return items
~~~

روش مناسب:

~~~python
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_item("book"))
print(add_item("pen"))
~~~

خروجی:

~~~text
['book']
['pen']
~~~

None یعنی فعلاً مقدار مشخصی وجود ندارد. با این روش هر بار فهرست تازه‌ای ساخته می‌شود.

---

# درس ۳ — تعداد نامشخص آرگومان‌ها

## ۳.۱ استفاده از *args

گاهی تعداد ورودی‌های تابع از قبل معلوم نیست. *args چند آرگومان جایگاهی را در قالب یک تاپل دریافت می‌کند.

~~~python
def calculate_sum(*numbers):
    total = 0
    for number in numbers:
        total += number
    return total

print(calculate_sum(2, 3))
print(calculate_sum(2, 3, 4, 5))
~~~

خروجی:

~~~text
5
14
~~~

علامت * باعث جمع‌آوری ورودی‌های جایگاهی می‌شود. نام args قرارداد رایج است؛ می‌توان نام دیگری هم انتخاب کرد.

## ۳.۲ استفاده از **kwargs

دو ستاره، آرگومان‌های نام‌دار اضافی را در قالب دیکشنری جمع می‌کند.

~~~python
def show_information(**details):
    for key, value in details.items():
        print(key, "=", value)

show_information(name="Sara", city="Herat", level="Beginner")
~~~

خروجی:

~~~text
name = Sara
city = Herat
level = Beginner
~~~

details یک دیکشنری است. متد items جفت‌های کلید و مقدار را برمی‌گرداند.

---

# درس ۴ — توابع کوتاه و lambda

lambda برای ساخت تابع کوچک و ساده در یک عبارت استفاده می‌شود.

~~~python
double = lambda number: number * 2
print(double(6))
~~~

خروجی:

~~~text
12
~~~

این نمونه تقریباً معادل تابع زیر است:

~~~python
def double(number):
    return number * 2

print(double(6))
~~~

برای منطق چندمرحله‌ای، تابع معمولی با def خواناتر است.

## استفاده از lambda برای مرتب‌سازی

~~~python
students = [
    {"name": "Sara", "score": 88},
    {"name": "Omid", "score": 95},
    {"name": "Mina", "score": 79}
]

students_sorted = sorted(students, key=lambda student: student["score"])

for student in students_sorted:
    print(student["name"], student["score"])
~~~

خروجی:

~~~text
Mina 79
Sara 88
Omid 95
~~~

sorted فهرست مرتب‌شده تازه‌ای می‌سازد. key مشخص می‌کند مرتب‌سازی بر اساس کدام مقدار انجام شود.

---

# درس ۵ — List Comprehension

List comprehension روش کوتاه ساخت فهرست از روی یک مجموعه داده است.

روش معمول:

~~~python
squares = []

for number in range(1, 6):
    squares.append(number ** 2)

print(squares)
~~~

روش کوتاه‌تر:

~~~python
squares = [number ** 2 for number in range(1, 6)]
print(squares)
~~~

خروجی هر دو:

~~~text
[1, 4, 9, 16, 25]
~~~

ساختار کلی:

~~~python
new_list = [expression for item in iterable]
~~~

- expression: مقداری که برای هر عضو ساخته می‌شود.
- item: عضو فعلی.
- iterable: چیزی که می‌توان روی اعضای آن پیمایش کرد، مانند فهرست یا range.

## همراه شرط

~~~python
numbers = range(1, 11)
even_numbers = [number for number in numbers if number % 2 == 0]
print(even_numbers)
~~~

خروجی:

~~~text
[2, 4, 6, 8, 10]
~~~

اگر یک comprehension خیلی پیچیده شد، حلقه معمولی خواناتر است.

---

# درس ۶ — enumerate و zip

## ۶.۱ enumerate

enumerate هنگام پیمایش، شماره و مقدار هر عضو را می‌دهد.

~~~python
subjects = ["Python", "Math", "English"]

for index, subject in enumerate(subjects, start=1):
    print(index, subject)
~~~

خروجی:

~~~text
1 Python
2 Math
3 English
~~~

start=1 باعث می‌شود شماره‌گذاری از یک آغاز شود.

## ۶.۲ zip

zip عضوهای چند مجموعه را بر اساس موقعیت کنار هم قرار می‌دهد.

~~~python
names = ["Sara", "Omid", "Mina"]
scores = [90, 82, 96]

for name, score in zip(names, scores):
    print(name, score)
~~~

خروجی:

~~~text
Sara 90
Omid 82
Mina 96
~~~

اگر طول مجموعه‌ها برابر نباشد، zip عادی تا پایان کوتاه‌ترین مجموعه پیش می‌رود.

---

# درس ۷ — مرتب‌سازی و کلید مرتب‌سازی

## ۷.۱ sort و sorted

~~~python
numbers = [8, 2, 5, 1]

new_numbers = sorted(numbers)
print("Original:", numbers)
print("Sorted:", new_numbers)

numbers.sort(reverse=True)
print("Descending:", numbers)
~~~

خروجی:

~~~text
Original: [8, 2, 5, 1]
Sorted: [1, 2, 5, 8]
Descending: [8, 5, 2, 1]
~~~

sorted یک فهرست جدید می‌سازد؛ sort خود فهرست را تغییر می‌دهد.

## ۷.۲ مرتب‌سازی متن بر اساس طول

~~~python
words = ["computer", "AI", "programming", "code"]
result = sorted(words, key=len)
print(result)
~~~

خروجی:

~~~text
['AI', 'code', 'computer', 'programming']
~~~

len طول هر واژه را به sorted می‌دهد.

---

# درس ۸ — مسیر فایل با pathlib

مسیر فایل در سیستم‌عامل‌های مختلف ممکن است شکل متفاوتی داشته باشد. pathlib راهی مناسب برای کار با مسیرها فراهم می‌کند.

~~~python
from pathlib import Path

folder = Path("student_data")
folder.mkdir(exist_ok=True)

file_path = folder / "notes.txt"
file_path.write_text("Python practice", encoding="utf-8")

print(file_path.exists())
print(file_path.name)
print(file_path.read_text(encoding="utf-8"))
~~~

خروجی:

~~~text
True
notes.txt
Python practice
~~~

شرح:
- from pathlib import Path کلاس Path را وارد می‌کند.
- Path("student_data") مسیر پوشه را می‌سازد.
- mkdir پوشه را ایجاد می‌کند.
- exist_ok=True یعنی اگر پوشه از قبل وجود داشت، خطا نده.
- عملگر / دو بخش مسیر را به هم وصل می‌کند.
- write_text متن را در فایل می‌نویسد.
- exists بررسی می‌کند مسیر وجود دارد یا نه.
- name نام آخر مسیر را می‌دهد.
- read_text متن فایل را می‌خواند.

---

# درس ۹ — داده JSON

JSON قالبی متنی برای ذخیره و تبادل داده است. در برنامه‌های وب و بسیاری از ابزارهای داده استفاده می‌شود.

## ۹.۱ تبدیل دیکشنری به JSON

~~~python
import json

student = {
    "name": "Sara",
    "age": 18,
    "skills": ["Python", "Problem Solving"]
}

json_text = json.dumps(student, ensure_ascii=False, indent=4)
print(json_text)
~~~

خروجی:

~~~text
{
    "name": "Sara",
    "age": 18,
    "skills": [
        "Python",
        "Problem Solving"
    ]
}
~~~

- import json ماژول استاندارد JSON را وارد می‌کند.
- dumps داده پایتون را به متن JSON تبدیل می‌کند.
- ensure_ascii=False باعث می‌شود حروف غیرانگلیسی به شکل خوانا بمانند.
- indent=4 خروجی را مرتب و تورفته نمایش می‌دهد.

## ۹.۲ تبدیل JSON به داده پایتون

~~~python
import json

json_text = '{"name": "Omid", "score": 87}'
data = json.loads(json_text)

print(data["name"])
print(data["score"])
~~~

خروجی:

~~~text
Omid
87
~~~

loads متن JSON را به ساختار داده پایتون تبدیل می‌کند.

## ۹.۳ ذخیره JSON در فایل

~~~python
import json
from pathlib import Path

profile = {
    "username": "learner",
    "completed_lessons": 4
}

path = Path("profile.json")
path.write_text(
    json.dumps(profile, indent=4, ensure_ascii=False),
    encoding="utf-8"
)

loaded_profile = json.loads(path.read_text(encoding="utf-8"))
print(loaded_profile["username"])
~~~

خروجی:

~~~text
learner
~~~

---

# درس ۱۰ — CSV و جدول داده

CSV قالب ساده‌ای برای ذخیره داده‌های جدولی است.

~~~python
import csv

rows = [
    ["name", "score"],
    ["Sara", 90],
    ["Omid", 84],
    ["Mina", 96]
]

with open("scores.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerows(rows)

print("CSV file created.")
~~~

خروجی:

~~~text
CSV file created.
~~~

خواندن فایل:

~~~python
import csv

with open("scores.csv", "r", newline="", encoding="utf-8") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)
~~~

خروجی:

~~~text
['name', 'score']
['Sara', '90']
['Omid', '84']
['Mina', '96']
~~~

مقادیر خوانده‌شده از CSV معمولاً رشته‌اند؛ برای محاسبه نمره باید آن‌ها را به عدد تبدیل کنیم.

---

# درس ۱۱ — کلاس، سازنده و متدها

کلاس الگوی ساخت اشیاست. شیء نمونه‌ای ساخته‌شده از کلاس است.

~~~python
class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author

    def describe(self):
        return f"{self.title} by {self.author}"


book_one = Book("Python Basics", "A. Writer")
print(book_one.describe())
~~~

خروجی:

~~~text
Python Basics by A. Writer
~~~

- __init__ هنگام ساخته‌شدن شیء اجرا می‌شود.
- self به نمونه فعلی اشاره می‌کند.
- title و author ویژگی‌های نمونه هستند.
- describe متدی است که توضیح کتاب را برمی‌گرداند.

## ۱۱.۱ ویژگی نمونه و ویژگی کلاس

~~~python
class Student:
    school = "Learning Center"

    def __init__(self, name):
        self.name = name


first = Student("Sara")
second = Student("Omid")

print(first.name)
print(second.name)
print(first.school)
~~~

خروجی:

~~~text
Sara
Omid
Learning Center
~~~

school ویژگی کلاس است و میان نمونه‌ها مشترک است. name برای هر نمونه جداگانه تعیین می‌شود.

---

# درس ۱۲ — وراثت (Inheritance)

وراثت اجازه می‌دهد کلاس تازه‌ای بر اساس کلاس موجود بسازیم و رفتار آن را گسترش دهیم.

~~~python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "Some sound"


class Cat(Animal):
    def speak(self):
        return "Meow"


cat = Cat("Mimi")
print(cat.name)
print(cat.speak())
~~~

خروجی:

~~~text
Mimi
Meow
~~~

Cat از Animal ارث می‌برد. به همین دلیل سازنده Animal را دارد و متد speak را با رفتار تازه بازنویسی کرده است.

## استفاده از super

~~~python
class Person:
    def __init__(self, name):
        self.name = name


class Teacher(Person):
    def __init__(self, name, subject):
        super().__init__(name)
        self.subject = subject


teacher = Teacher("Sara", "Python")
print(teacher.name)
print(teacher.subject)
~~~

خروجی:

~~~text
Sara
Python
~~~

super به کلاس والد دسترسی می‌دهد. اینجا سازنده Person را اجرا می‌کنیم تا name مقداردهی شود.

---

# درس ۱۳ — متدهای ویژه و نمایش شیء

متد __str__ تعیین می‌کند هنگام تبدیل شیء به متن، چه چیزی نمایش داده شود.

~~~python
class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def __str__(self):
        return f"{self.name}: {self.price} AFN"


product = Product("Notebook", 50)
print(product)
~~~

خروجی:

~~~text
Notebook: 50 AFN
~~~

وقتی print یک شیء را دریافت می‌کند، از نمایش متنی آن استفاده می‌کند.

---

# درس ۱۴ — تست ساده با assert

تست کمک می‌کند بررسی کنیم تابع مطابق انتظار کار می‌کند یا نه.

~~~python
def calculate_discount(price, percent):
    return price - (price * percent / 100)


assert calculate_discount(100, 10) == 90
assert calculate_discount(200, 25) == 150

print("All checks passed.")
~~~

خروجی:

~~~text
All checks passed.
~~~

assert اگر شرط درست نباشد AssertionError ایجاد می‌کند. این روش برای بررسی سریع مثال‌ها مفید است؛ در پروژه‌های بزرگ‌تر از چارچوب‌های تست مانند unittest یا pytest استفاده می‌شود.

---

# پروژه ۱ — مدیریت نمره با JSON

این پروژه نام و نمره چند دانش‌آموز نمونه را در فایل JSON ذخیره می‌کند و میانگین را محاسبه می‌کند.

~~~python
import json
from pathlib import Path

DATA_FILE = Path("student_scores.json")


def load_students():
    if not DATA_FILE.exists():
        return []

    try:
        text = DATA_FILE.read_text(encoding="utf-8")
        return json.loads(text)
    except json.JSONDecodeError:
        print("The data file is not valid JSON.")
        return []


def save_students(students):
    text = json.dumps(students, ensure_ascii=False, indent=4)
    DATA_FILE.write_text(text, encoding="utf-8")


def add_student(students, name, score):
    if not 0 <= score <= 100:
        raise ValueError("Score must be between 0 and 100.")

    students.append({"name": name, "score": score})


def show_report(students):
    if not students:
        print("No student data.")
        return

    total = sum(student["score"] for student in students)
    average = total / len(students)

    print("Student report")
    for student in students:
        print(student["name"], ":", student["score"])

    print("Average:", average)


students = load_students()

add_student(students, "Sara", 90)
add_student(students, "Omid", 82)

save_students(students)
show_report(students)
~~~

خروجی اجرای نخست:

~~~text
Student report
Sara : 90
Omid : 82
Average: 86.0
~~~

**شرح ساختار پروژه:**
۱. DATA_FILE مسیر فایل داده را نگهداری می‌کند.  
۲. load_students فایل را می‌خواند؛ اگر وجود نداشت، فهرست خالی برمی‌گرداند.  
۳. json.loads متن را به فهرست و دیکشنری پایتون تبدیل می‌کند.  
۴. save_students داده را به JSON تبدیل و ذخیره می‌کند.  
۵. add_student نمره را اعتبارسنجی و عضو تازه اضافه می‌کند.  
۶. show_report میانگین را حساب و گزارش را نمایش می‌دهد.  
۷. بخش پایانی توابع را به ترتیب اجرا می‌کند.

**نکته تمرینی:** اگر این فایل را چند بار اجرا کنی، در نسخه فعلی هر بار دو رکورد تازه اضافه می‌شود. این رفتار عمدی است تا تفاوت افزودن داده و پاک‌سازی داده را بررسی کنی. در تمرین بعدی، قبل از افزودن رکوردها امکان بررسی نام تکراری را اضافه کن.

---

# پروژه ۲ — مدیریت کتاب‌ها با کلاس

~~~python
class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author
        self.is_borrowed = False

    def borrow(self):
        if self.is_borrowed:
            print("This book is already borrowed.")
        else:
            self.is_borrowed = True
            print("Book borrowed:", self.title)

    def return_book(self):
        if not self.is_borrowed:
            print("This book was not borrowed.")
        else:
            self.is_borrowed = False
            print("Book returned:", self.title)

    def show_info(self):
        status = "Borrowed" if self.is_borrowed else "Available"
        print(self.title, "-", self.author, "-", status)


book = Book("Python Basics", "A. Writer")
book.show_info()
book.borrow()
book.show_info()
book.return_book()
book.show_info()
~~~

خروجی:

~~~text
Python Basics - A. Writer - Available
Book borrowed: Python Basics
Python Basics - A. Writer - Borrowed
Book returned: Python Basics
Python Basics - A. Writer - Available
~~~

این پروژه مفهوم وضعیت شیء را نشان می‌دهد. is_borrowed یک مقدار بولی است که وضعیت امانت را نگهداری می‌کند.

---

# پروژه ۳ — تحلیل ساده متن

~~~python
text = "Python is useful. Python is readable. Learning Python is fun."

words = text.lower().replace(".", "").split()
word_count = len(words)
unique_words = set(words)

frequency = {}
for word in words:
    frequency[word] = frequency.get(word, 0) + 1

print("Word count:", word_count)
print("Unique words:", len(unique_words))
print("Python frequency:", frequency.get("python", 0))

for word, count in sorted(frequency.items()):
    print(word, count)
~~~

خروجی:

~~~text
Word count: 10
Unique words: 6
Python frequency: 3
fun 1
is 3
learning 1
python 3
readable 1
useful 1
~~~

**مفاهیم تازه:**
- lower حروف انگلیسی را کوچک می‌کند.
- replace یک بخش متن را با بخش دیگر جایگزین می‌کند.
- split متن را به فهرست واژه‌ها تبدیل می‌کند.
- set تکراری‌ها را حذف می‌کند.
- dict.get(key, default) مقدار کلید را می‌گیرد و اگر کلید نبود مقدار پیش‌فرض را برمی‌گرداند.
- frequency[word] = ... تعداد تکرار هر واژه را افزایش می‌دهد.
- sorted(frequency.items()) جفت‌های کلید و مقدار را مرتب می‌کند.

---

# تمرین‌های بخش دوم

۱. تابعی بنویس که سه عدد یا بیشتر بگیرد و بزرگ‌ترین را برگرداند.  
۲. تابعی با پارامتر پیش‌فرض برای محاسبه قیمت نهایی پس از تخفیف بساز.  
۳. با *args میانگین تعداد نامشخص نمره‌ها را محاسبه کن.  
۴. با **kwargs مشخصات یک پروفایل را چاپ کن.  
۵. با List comprehension عددهای مضرب ۳ بین ۱ تا ۳۰ را بساز.  
۶. با enumerate فهرست درس‌ها را شماره‌گذاری کن.  
۷. با zip نام‌ها و نمره‌ها را کنار هم نمایش بده.  
۸. فهرست دیکشنری دانش‌آموزان را بر اساس نمره مرتب کن.  
۹. با pathlib یک پوشه و فایل متنی بساز.  
۱۰. یک دیکشنری را به JSON تبدیل و دوباره بازیابی کن.  
۱۱. داده سه دانش‌آموز را در CSV بنویس و بخوان.  
۱۲. کلاس BankAccount با ویژگی balance و متدهای deposit و withdraw طراحی کن.  
۱۳. کلاس پایه Shape و کلاس‌های Circle و Rectangle بساز.  
۱۴. برای تابع جمع دو عدد دو assert بنویس.  
۱۵. پروژه دفتر نمره را تغییر بده تا نام تکراری را قبول نکند.

## پاسخ نمونه تمرین ۳

~~~python
def average(*scores):
    if len(scores) == 0:
        return None

    return sum(scores) / len(scores)


print(average(80, 90, 100))
print(average(70, 75))
print(average())
~~~

خروجی:

~~~text
90.0
72.5
None
~~~

اگر هیچ نمره‌ای ارسال نشود، تابع None برمی‌گرداند تا تقسیم بر صفر رخ ندهد.

## پاسخ نمونه تمرین ۱۲

~~~python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            print("Amount must be positive.")
            return

        self.balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            print("Amount must be positive.")
        elif amount > self.balance:
            print("Not enough balance.")
        else:
            self.balance -= amount

    def show_balance(self):
        print(self.owner, "balance:", self.balance)


account = BankAccount("Sara", 100)
account.deposit(50)
account.withdraw(30)
account.show_balance()
~~~

خروجی:

~~~text
Sara balance: 120
~~~

این مثال آموزشی است و فقط برای تمرین کلاس و شرط نوشته شده است؛ به هیچ حساب یا خدمت مالی واقعی وصل نیست.

---

# خطاها و نکته‌های مهم بخش دوم

| موضوع | اشتباه رایج | اصلاح |
|---|---|---|
| Scope | استفاده از متغیر محلی بیرون تابع | مقدار را return کن یا پارامتر بفرست |
| Default argument | استفاده از [] به‌عنوان مقدار پیش‌فرض قابل تغییر | از None و ساخت فهرست داخل تابع استفاده کن |
| *args | تصور اینکه args یک فهرست است | args یک تاپل است |
| **kwargs | تصور اینکه kwargs یک تاپل است | kwargs یک دیکشنری است |
| JSON | تلاش برای loads روی متن نامعتبر | خطای JSONDecodeError را مدیریت کن |
| CSV | محاسبه مستقیم روی رشته نمره | مقدار را با int یا float تبدیل کن |
| Class | فراموش‌کردن self در متد نمونه | self را به‌عنوان پارامتر نخست بنویس |
| Inheritance | فراموش‌کردن سازنده والد | در صورت نیاز از super() استفاده کن |
| File path | فرض‌کردن اینکه فایل همیشه وجود دارد | پیش از خواندن، exists را بررسی کن |

---

# واژه‌نامه بخش دوم

| اصطلاح | معنی ساده |
|---|---|
| Scope | محدوده دسترسی متغیر |
| Local Variable | متغیر محلی |
| Global Variable | متغیر سراسری |
| Default Argument | آرگومان پیش‌فرض |
| Keyword Argument | آرگومان نام‌دار |
| *args | دریافت آرگومان‌های جایگاهی اضافی |
| **kwargs | دریافت آرگومان‌های نام‌دار اضافی |
| Lambda | تابع کوتاه بی‌نام |
| Comprehension | ساخت فشرده مجموعه |
| Iterable | شیء قابل پیمایش |
| enumerate | شماره‌گذاری همراه پیمایش |
| zip | پیمایش هم‌زمان چند مجموعه |
| Sorting | مرتب‌سازی |
| Path | مسیر فایل |
| JSON | قالب متنی تبادل داده |
| CSV | قالب داده جدولی |
| Serialization | تبدیل داده به قالب ذخیره‌سازی |
| Deserialization | بازیابی داده از قالب ذخیره‌شده |
| Inheritance | وراثت |
| Parent Class | کلاس والد |
| Child Class | کلاس فرزند |
| Override | بازنویسی رفتار متد |
| super | دسترسی به رفتار کلاس والد |
| Assertion | بررسی درست‌بودن یک فرض |
| Test | آزمون برنامه |

---

# آزمون کوتاه بخش دوم

۱. *args چه نوع داده‌ای را در تابع جمع می‌کند؟  
الف) رشته  ب) تاپل  ج) فایل

۲. **kwargs چه نوع داده‌ای می‌سازد؟  
الف) دیکشنری  ب) عدد  ج) مجموعه

۳. کدام تابع یک فهرست مرتب‌شده جدید می‌سازد؟  
الف) sort  ب) sorted  ج) append

۴. برای خواندن JSON از متن از کدام تابع استفاده می‌شود؟  
الف) json.loads  ب) json.dumps  ج) json.write

۵. super() معمولاً برای چه استفاده می‌شود؟  
الف) ساخت رشته  ب) دسترسی به رفتار کلاس والد  ج) مرتب‌سازی

**پاسخ‌ها:** ۱-ب، ۲-الف، ۳-ب، ۴-الف، ۵-ب.

---

# معیار تسلط

پیش از رفتن به موضوع بعدی، باید بتوانی:
- تابعی با پارامتر پیش‌فرض و چند آرگومان بنویسی.
- با comprehension یک فهرست جدید بسازی.
- داده‌ها را با enumerate و zip پردازش کنی.
- داده را در JSON ذخیره و بازیابی کنی.
- یک فایل CSV بخوانی و بنویسی.
- کلاس و شیء بسازی و وراثت را توضیح بدهی.
- پروژه دفتر نمره را بدون کپی‌کردن دوباره بنویسی.

**پیشنهاد تمرین:** هر کد را خودت تایپ کن، خروجی را ببین و سپس دست‌کم دو مقدار را تغییر بده. هدف فقط دیدن کد نیست؛ باید بتوانی دلیل هر خط را توضیح بدهی.
