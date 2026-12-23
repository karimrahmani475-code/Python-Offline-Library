# همراه آموزشی دوره پایتون Neon Learn
## دفتر مستقل درس‌ها، مثال‌ها و تمرین‌های تکمیلی

**منبع ویدیویی:** https://youtu.be/_EHmnmGVSDI  
**مدرس/کانال:** Neon Learn  
**سطح:** از صفر  
**زبان این دفتر:** فارسی

> این دفتر یک همراه آموزشی مستقل است؛ متن گفتار مدرس یا نسخه‌برداری کامل از مثال‌ها و کدهای اختصاصی ویدئو نیست. مفاهیم پایتون را با بیان فارسی، مثال‌های تازه و توضیح‌های تکمیلی آموزش می‌دهد. معرفی عمومی کانال، این دوره را آموزش پایتون از مقدماتی تا پیشرفته و بدون نیاز به پیش‌نیاز معرفی کرده است. فهرست زیر نقشه آموزشی همراه ماست؛ تا زمانی که فصل‌بندی دقیق ویدئو بررسی نشود، ادعا نمی‌کنیم ترتیب آن دقیقاً با دقیقه‌های ویدئو یکسان است.

## روش مطالعه

۱. بخشی از ویدئو را ببین.  
۲. مبحث را در این دفتر بخوان.  
۳. کد را خودت در VS Code تایپ و اجرا کن.  
۴. خروجی را مقایسه کن و مقدارها را تغییر بده.  
۵. تمرین را بدون نگاه‌کردن به پاسخ انجام بده.

## نقشه موضوعی

- آشنایی با پایتون و اجرای فایل
- print، کامنت، متغیر و نام‌گذاری
- انواع داده و تبدیل نوع
- ورودی کاربر و عملگرها
- رشته‌ها و قالب‌بندی متن
- شرط‌ها و حلقه‌ها
- فهرست، تاپل، مجموعه و دیکشنری
- توابع، پارامترها و return
- ماژول‌ها و کتابخانه‌ها
- مدیریت خطا و کار با فایل
- برنامه‌نویسی شیءگرا
- پروژه و تمرین حل مسئله

این نقشه، همراه آموزشی مستقل است و جایگزین فهرست رسمی فصل‌های ویدئو نیست.

---

# بخش ۱ — آشنایی و نخستین برنامه

## ۱.۱ پایتون چیست؟

پایتون (Python) یک زبان برنامه‌نویسی عمومی است. با آن می‌توان ابزارهای ساده، برنامه‌های دسکتاپ، وب‌سایت، تحلیل داده و برنامه‌های هوش مصنوعی ساخت.

- **زبان برنامه‌نویسی:** روشی قانون‌مند برای نوشتن دستورهایی که کمپیوتر اجرا می‌کند.
- **کد منبع:** متن دستورهایی که برنامه‌نویس می‌نویسد.
- **مفسر (Interpreter):** نرم‌افزاری که کد پایتون را اجرا می‌کند.
- **فایل پایتون:** فایلی که معمولاً پسوند .py دارد.

## ۱.۲ نخستین برنامه

یک فایل به نام hello.py بساز:

~~~python
print("سلام! من یادگیری پایتون را آغاز کردم.")
print("این دومین خط برنامه من است.")
~~~

**خروجی:**

~~~text
سلام! من یادگیری پایتون را آغاز کردم.
این دومین خط برنامه من است.
~~~

**توضیح خط‌به‌خط:**

۱. print نام یک تابع آماده پایتون برای نمایش اطلاعات است.  
۲. پرانتز باز، محل ورودی تابع را آغاز می‌کند.  
۳. متن داخل کوتیشن، رشته (String) نام دارد.  
۴. پرانتز بسته، فراخوانی تابع را تمام می‌کند.  
۵. هر دستور در یک خط جدا نوشته شده است؛ پس دو خط خروجی داریم.

برای اجرا در ترمینال VS Code:

~~~powershell
python hello.py
~~~

اگر دستور بالا شناخته نشد، این را امتحان کن:

~~~powershell
py hello.py
~~~

## ۱.۳ کامنت

کامنت یادداشتی برای برنامه‌نویس است و اجرا نمی‌شود.

~~~python
# این خط فقط توضیح است.
print("این خط اجرا می‌شود.")
~~~

خروجی:

~~~text
این خط اجرا می‌شود.
~~~

علامت # از همان نقطه تا پایان خط را به کامنت تبدیل می‌کند.

---

# بخش ۲ — متغیر و نوع داده

## ۲.۱ متغیر چیست؟

متغیر (Variable) نامی برای نگهداری یک مقدار در برنامه است.

~~~python
student_name = "سارا"
student_age = 18
study_hours = 2.5

print(student_name)
print(student_age)
print(study_hours)
~~~

خروجی:

~~~text
سارا
18
2.5
~~~

- student_name نام متغیر اول است.
- علامت = انتساب است؛ مقدار سمت راست را در متغیر سمت چپ قرار می‌دهد.
- "سارا" یک رشته متنی است.
- 18 عدد صحیح است.
- 2.5 عدد اعشاری است.
- print مقدار متغیر را نمایش می‌دهد.

قواعد نام‌گذاری:
- نام با حرف یا زیرخط آغاز شود.
- نام با عدد آغاز نشود.
- فاصله نداشته باشد؛ برای جداسازی از زیرخط استفاده کن.
- حروف بزرگ و کوچک متفاوت‌اند؛ age با Age یکی نیست.
- نام معنادار مانند total_score انتخاب کن.

## ۲.۲ انواع داده اصلی

| نوع | نام انگلیسی | نمونه |
|---|---|---|
| عدد صحیح | int | 12 |
| عدد اعشاری | float | 3.5 |
| متن | str | "Python" |
| درست/نادرست | bool | True یا False |

~~~python
age = 18
height = 1.72
language = "Python"
is_learning = True

print(type(age))
print(type(height))
print(type(language))
print(type(is_learning))
~~~

خروجی:

~~~text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
~~~

تابع type نوع داده را نشان می‌دهد.

## ۲.۳ تبدیل نوع

~~~python
age_text = "17"
age_number = int(age_text)

print(age_number + 1)
print(type(age_number))
~~~

خروجی:

~~~text
18
<class 'int'>
~~~

int متن عددی را به عدد صحیح تبدیل می‌کند. تبدیل‌های دیگر:
- float("2.75") عدد اعشاری می‌سازد.
- str(25) عدد را به متن تبدیل می‌کند.
- int("سلام") خطا می‌دهد، چون متن عدد نیست.

---

# بخش ۳ — ورودی و خروجی

تابع input برنامه را منتظر ورود متن از سوی کاربر می‌گذارد. نتیجه input همیشه رشته است.

~~~python
name = input("نام خود را بنویس: ")
print("سلام", name)
~~~

نمونه اجرا:

~~~text
نام خود را بنویس: علی
سلام علی
~~~

## دریافت عدد

~~~python
first_text = input("عدد اول: ")
second_text = input("عدد دوم: ")

first_number = float(first_text)
second_number = float(second_text)

result = first_number + second_number
print("حاصل جمع:", result)
~~~

نمونه اجرا:

~~~text
عدد اول: 12
عدد دوم: 3.5
حاصل جمع: 15.5
~~~

چون input متن می‌دهد، برای محاسبه باید آن را با int یا float تبدیل کنیم.

---

# بخش ۴ — عملگرها

## ۴.۱ عملگرهای ریاضی

| عملگر | کاربرد | نمونه |
|---|---|---|
| + | جمع | 8 + 2 = 10 |
| - | تفریق | 8 - 2 = 6 |
| * | ضرب | 8 * 2 = 16 |
| / | تقسیم | 8 / 2 = 4.0 |
| // | تقسیم صحیح رو به پایین | 9 // 2 = 4 |
| % | باقی‌مانده | 9 % 2 = 1 |
| ** | توان | 2 ** 3 = 8 |

~~~python
a = 17
b = 5

print("جمع:", a + b)
print("تفریق:", a - b)
print("ضرب:", a * b)
print("تقسیم:", a / b)
print("تقسیم صحیح:", a // b)
print("باقی‌مانده:", a % b)
print("توان:", a ** 2)
~~~

خروجی:

~~~text
جمع: 22
تفریق: 12
ضرب: 85
تقسیم: 3.4
تقسیم صحیح: 3
باقی‌مانده: 2
توان: 289
~~~

## ۴.۲ مقایسه

| عملگر | معنی |
|---|---|
| == | برابر است |
| != | برابر نیست |
| > | بزرگ‌تر است |
| < | کوچک‌تر است |
| >= | بزرگ‌تر یا برابر است |
| <= | کوچک‌تر یا برابر است |

~~~python
score = 82
print(score >= 50)
print(score == 100)
print(score != 0)
~~~

خروجی:

~~~text
True
False
True
~~~

علامت = برای انتساب است، اما == برای مقایسه دو مقدار است.

## ۴.۳ منطق

- and: هر دو شرط باید درست باشند.
- or: دست‌کم یکی از شرط‌ها درست باشد.
- not: نتیجه را برعکس می‌کند.

~~~python
age = 17
has_card = True

print(age >= 13 and has_card)
print(age < 13 or has_card)
print(not has_card)
~~~

خروجی:

~~~text
True
True
False
~~~

---

# بخش ۵ — رشته‌ها

رشته (String) برای نگهداری متن است.

~~~python
first_name = "مریم"
last_name = "احمدی"

full_name = first_name + " " + last_name
print(full_name)
print(len(full_name))
~~~

خروجی:

~~~text
مریم احمدی
10
~~~

علامت + دو رشته را وصل می‌کند. len تعداد نویسه‌ها را می‌شمارد.

## روش‌های رشته

~~~python
message = "Python Programming"

print(message.upper())
print(message.lower())
print(message.title())
~~~

خروجی:

~~~text
PYTHON PROGRAMMING
python programming
Python Programming
~~~

- upper حروف انگلیسی را بزرگ می‌کند.
- lower حروف انگلیسی را کوچک می‌کند.
- title ابتدای واژه‌ها را بزرگ می‌کند.

## قالب‌بندی با f-string

~~~python
name = "Reza"
score = 91
print(f"Student {name} received {score}.")
~~~

خروجی:

~~~text
Student Reza received 91.
~~~

حرف f پیش از کوتیشن اجازه می‌دهد مقدار متغیر را داخل آکولاد در متن قرار دهیم.

---

# بخش ۶ — شرط‌ها

شرط به برنامه اجازه می‌دهد بر اساس وضعیت، مسیر متفاوتی را اجرا کند.

~~~python
score = 76

if score >= 90:
    print("Excellent")
elif score >= 60:
    print("Passed")
else:
    print("Needs more practice")
~~~

خروجی:

~~~text
Passed
~~~

- if شرط نخست را بررسی می‌کند.
- elif شرط بعدی را فقط وقتی بررسی می‌کند که شرط قبلی درست نبوده باشد.
- else زمانی اجرا می‌شود که هیچ شرط قبلی درست نباشد.
- دونقطه آغاز بدنه شرط را مشخص می‌کند.
- تورفتگی چهار فاصله‌ای نشان می‌دهد کدام دستور متعلق به شرط است.

## تشخیص زوج یا فرد

~~~python
number = 14

if number % 2 == 0:
    print("Even")
else:
    print("Odd")
~~~

خروجی:

~~~text
Even
~~~

عدد زوج هنگام تقسیم بر ۲ باقی‌مانده صفر دارد.

---

# بخش ۷ — حلقه‌ها

حلقه برای تکرار دستورها استفاده می‌شود.

## ۷.۱ حلقه for

~~~python
for number in range(1, 6):
    print(number)
~~~

خروجی:

~~~text
1
2
3
4
5
~~~

range(1, 6) عددهای ۱ تا ۵ را تولید می‌کند؛ عدد پایانی یعنی ۶ در خروجی نیست. متغیر number در هر دور مقدار بعدی را می‌گیرد.

## ۷.۲ حلقه روی فهرست

~~~python
subjects = ["Python", "Math", "English"]

for subject in subjects:
    print("I study", subject)
~~~

خروجی:

~~~text
I study Python
I study Math
I study English
~~~

## ۷.۳ حلقه while

~~~python
count = 1

while count <= 3:
    print("Attempt:", count)
    count = count + 1
~~~

خروجی:

~~~text
Attempt: 1
Attempt: 2
Attempt: 3
~~~

while تا وقتی شرط درست باشد تکرار می‌شود. اگر count را افزایش ندهیم، ممکن است حلقه بی‌پایان شود.

## ۷.۴ break و continue

~~~python
for number in range(1, 6):
    if number == 3:
        continue
    if number == 5:
        break
    print(number)
~~~

خروجی:

~~~text
1
2
4
~~~

continue فقط دور جاری را رد می‌کند؛ break کل حلقه را متوقف می‌کند.

---

# بخش ۸ — ساختمان داده‌ها

## ۸.۱ فهرست (List)

فهرست چند مقدار مرتب و قابل تغییر را نگهداری می‌کند.

~~~python
colors = ["red", "green", "blue"]

print(colors[0])
colors.append("yellow")
print(colors)
print(len(colors))
~~~

خروجی:

~~~text
red
['red', 'green', 'blue', 'yellow']
4
~~~

اندیس از صفر آغاز می‌شود؛ colors[0] عضو اول است. append عضو تازه را به پایان فهرست اضافه می‌کند.

## ۸.۲ تغییر و حذف

~~~python
numbers = [10, 20, 30]
numbers[1] = 25
numbers.remove(30)

for item in numbers:
    print(item)
~~~

خروجی:

~~~text
10
25
~~~

## ۸.۳ تاپل (Tuple)

تاپل شبیه فهرست است، اما پس از ساخته‌شدن عضوهایش تغییر نمی‌کنند.

~~~python
coordinates = (10, 20)
print(coordinates[0])
print(len(coordinates))
~~~

خروجی:

~~~text
10
2
~~~

## ۸.۴ مجموعه (Set)

مجموعه عضوهای یکتا را نگهداری می‌کند.

~~~python
numbers = {1, 2, 2, 3, 3, 3}
print(len(numbers))
print(2 in numbers)
~~~

خروجی:

~~~text
3
True
~~~

## ۸.۵ دیکشنری (Dictionary)

دیکشنری داده را به شکل کلید و مقدار نگهداری می‌کند.

~~~python
book = {
    "title": "Python Basics",
    "pages": 240,
    "available": True
}

print(book["title"])
book["pages"] = 250
book["author"] = "Sample Author"
print(book)
~~~

خروجی:

~~~text
Python Basics
{'title': 'Python Basics', 'pages': 250, 'available': True, 'author': 'Sample Author'}
~~~

کلید مانند برچسب است. با book["pages"] مقدار مربوط به کلید pages خوانده می‌شود. می‌توان مقدار موجود را تغییر داد یا کلید تازه افزود.

---

# بخش ۹ — توابع

تابع (Function) مجموعه‌ای از دستورهاست که نام دارد و می‌توان آن را چند بار فراخوانی کرد.

~~~python
def greet():
    print("Welcome to Python!")

greet()
greet()
~~~

خروجی:

~~~text
Welcome to Python!
Welcome to Python!
~~~

def برای تعریف تابع است. greet نام تابع است. پرانتز محل پارامترهاست. دونقطه آغاز بدنه را مشخص می‌کند و تورفتگی نشان می‌دهد کدام خط داخل تابع است.

## ۹.۱ پارامتر

~~~python
def greet_person(name):
    print("Hello", name)

greet_person("Sara")
greet_person("Omid")
~~~

خروجی:

~~~text
Hello Sara
Hello Omid
~~~

name پارامتر تابع است و مقدار هنگام فراخوانی به آن داده می‌شود.

## ۹.۲ return

return نتیجه را از تابع به محل فراخوانی برمی‌گرداند.

~~~python
def calculate_area(width, height):
    area = width * height
    return area

result = calculate_area(5, 4)
print("Area:", result)
~~~

خروجی:

~~~text
Area: 20
~~~

print نتیجه را نمایش می‌دهد؛ return نتیجه را برای استفاده در بخش دیگر برنامه برمی‌گرداند.

---

# بخش ۱۰ — ماژول‌ها

ماژول فایلی پایتونی است که کدهای قابل استفاده مجدد دارد.

~~~python
import math

print(math.sqrt(81))
print(math.pi)
~~~

خروجی:

~~~text
9.0
3.141592653589793
~~~

import ماژول را وارد می‌کند. math ابزارهای ریاضی استاندارد پایتون را دارد. نقطه برای دسترسی به عضوهای ماژول است. sqrt جذر را حساب می‌کند.

## ماژول random

~~~python
import random

number = random.randint(1, 10)
print(number)
~~~

خروجی یک عدد صحیح تصادفی بین ۱ و ۱۰ است؛ بنابراین در اجراهای مختلف ممکن است فرق کند.

---

# بخش ۱۱ — مدیریت خطا

~~~python
try:
    age = int(input("Enter age: "))
    print("Next year:", age + 1)
except ValueError:
    print("Please enter a whole number.")
~~~

اگر ورودی 17 باشد:

~~~text
Enter age: 17
Next year: 18
~~~

اگر ورودی hello باشد:

~~~text
Enter age: hello
Please enter a whole number.
~~~

try بخش مستعد خطا را مشخص می‌کند. except خطای مشخص‌شده را می‌گیرد. ValueError در این مثال زمانی رخ می‌دهد که متن به عدد صحیح تبدیل نشود.

---

# بخش ۱۲ — کار با فایل

## ۱۲.۱ نوشتن فایل

~~~python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("I am learning Python.\n")
    file.write("Practice is important.\n")

print("File saved.")
~~~

خروجی:

~~~text
File saved.
~~~

open فایل را باز می‌کند یا در حالت نوشتن می‌سازد. w حالت نوشتن است و محتوای قبلی فایل را جایگزین می‌کند. encoding="utf-8" برای متن فارسی مفید است. with کمک می‌کند فایل پس از پایان بلوک بسته شود. write متن را می‌نویسد و \n خط تازه ایجاد می‌کند.

## ۱۲.۲ خواندن فایل

~~~python
with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)
~~~

خروجی:

~~~text
I am learning Python.
Practice is important.
~~~

r حالت خواندن و read خواندن محتوای فایل است.

---

# بخش ۱۳ — برنامه‌نویسی شیءگرا

برنامه‌نویسی شیءگرا (OOP) روشی برای سازمان‌دهی کد با کلاس و شیء است.

- **Class:** الگو یا نقشه ساخت اشیا.
- **Object:** نمونه ساخته‌شده از کلاس.
- **Attribute:** داده‌ای که به شیء تعلق دارد.
- **Method:** تابعی که داخل کلاس تعریف می‌شود.

~~~python
class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def introduce(self):
        print("Name:", self.name)
        print("Score:", self.score)


student_one = Student("Sara", 90)
student_one.introduce()
~~~

خروجی:

~~~text
Name: Sara
Score: 90
~~~

شرح:
۱. class Student یک کلاس می‌سازد.  
۲. __init__ متد آغازین ویژه است و هنگام ساخت نمونه اجرا می‌شود.  
۳. self به شیء جاری اشاره می‌کند.  
۴. self.name و self.score ویژگی‌های شیء هستند.  
۵. introduce یک متد است.  
۶. Student("Sara", 90) یک شیء می‌سازد.  
۷. student_one.introduce() متد را برای همان شیء اجرا می‌کند.

---

# بخش ۱۴ — سه پروژه تکمیلی

## پروژه ۱: ماشین‌حساب

~~~python
first = float(input("First number: "))
operator = input("Operator (+, -, *, /): ")
second = float(input("Second number: "))

if operator == "+":
    result = first + second
elif operator == "-":
    result = first - second
elif operator == "*":
    result = first * second
elif operator == "/":
    if second == 0:
        result = None
        print("Division by zero is not allowed.")
    else:
        result = first / second
else:
    result = None
    print("Unknown operator.")

if result is not None:
    print("Result:", result)
~~~

نمونه اجرا:

~~~text
First number: 12
Operator (+, -, *, /): *
Second number: 3
Result: 36.0
~~~

این پروژه ورودی، تبدیل نوع، شرط تو در تو و عملگرهای ریاضی را ترکیب می‌کند.

## پروژه ۲: دفتر نمره‌ها

~~~python
scores = []
scores.append(78)
scores.append(85)
scores.append(92)

total = sum(scores)
average = total / len(scores)

print("Scores:", scores)
print("Total:", total)
print("Average:", average)
print("Highest:", max(scores))
print("Lowest:", min(scores))
~~~

خروجی:

~~~text
Scores: [78, 85, 92]
Total: 255
Average: 85.0
Highest: 92
Lowest: 78
~~~

sum مجموع، len تعداد، max بزرگ‌ترین و min کوچک‌ترین مقدار را برمی‌گرداند.

## پروژه ۳: فهرست کارها

~~~python
tasks = []

while True:
    print("1. Add task")
    print("2. Show tasks")
    print("3. Exit")

    choice = input("Choose: ")

    if choice == "1":
        task = input("Task name: ")
        tasks.append(task)
        print("Task added.")
    elif choice == "2":
        if len(tasks) == 0:
            print("No tasks yet.")
        else:
            for index, task in enumerate(tasks, start=1):
                print(index, task)
    elif choice == "3":
        print("Goodbye.")
        break
    else:
        print("Invalid choice.")
~~~

این پروژه حلقه، شرط، فهرست، ورودی و enumerate را تمرین می‌دهد. برای پایان، گزینه ۳ را انتخاب کن.

---

# بخش ۱۵ — تمرین‌های مستقل

۱. نام و شهر نمونه را دریافت و چاپ کن.  
۲. دو عدد بگیر و جمع، تفریق، ضرب و تقسیم را نمایش بده.  
۳. زوج یا فرد بودن یک عدد را مشخص کن.  
۴. سه نمره را در فهرست قرار بده و میانگین را حساب کن.  
۵. با for عددهای ۱ تا ۲۰ را نمایش بده.  
۶. مجموع عددهای ۱ تا ۱۰۰ را محاسبه کن.  
۷. تابعی به نام square بساز که مربع عدد را برگرداند.  
۸. دیکشنری یک کتاب با عنوان، نویسنده و تعداد صفحه بساز.  
۹. فهرست نام‌ها را مرتب کن.  
۱۰. متن را در فایل ذخیره و دوباره بخوان.  
۱۱. کلاس Book با ویژگی عنوان و نویسنده بساز.  
۱۲. ماشین‌حساب را گسترش بده تا چند محاسبه انجام دهد.

## پاسخ نمونه دو تمرین

~~~python
# زوج یا فرد
number = int(input("Number: "))
if number % 2 == 0:
    print("Even")
else:
    print("Odd")

# تابع مربع
def square(value):
    return value ** 2

print(square(6))
~~~

خروجی تابع:

~~~text
36
~~~

---

# بخش ۱۶ — خطاهای رایج

| خطا | علت معمول | راه‌حل |
|---|---|---|
| NameError | نام متغیر تعریف نشده یا اشتباه است | املای نام را بررسی کن |
| SyntaxError | ساختار دستور نادرست است | کوتیشن، پرانتز و دونقطه را بررسی کن |
| TypeError | عملیات روی نوع‌های ناسازگار است | نوع داده را بررسی یا تبدیل کن |
| ValueError | مقدار قابل تبدیل نیست | ورودی را اعتبارسنجی کن |
| IndentationError | تورفتگی نادرست است | تورفتگی بلوک را یکسان کن |
| ZeroDivisionError | تقسیم بر صفر | پیش از تقسیم، صفر بودن را بررسی کن |
| FileNotFoundError | فایل در مسیر مورد انتظار نیست | نام و مسیر را بررسی کن |

## چک‌لیست پایان

- [ ] می‌توانم فایل پایتون بسازم و اجرا کنم.
- [ ] تفاوت متن، عدد صحیح، اعشاری و بولی را می‌دانم.
- [ ] ورودی می‌گیرم و نوع داده را تبدیل می‌کنم.
- [ ] عملگرهای ریاضی، مقایسه‌ای و منطقی را می‌شناسم.
- [ ] شرط و حلقه می‌نویسم.
- [ ] با فهرست، تاپل، مجموعه و دیکشنری کار می‌کنم.
- [ ] تابع می‌سازم و از return استفاده می‌کنم.
- [ ] ماژول وارد می‌کنم و خطاهای معمول را مدیریت می‌کنم.
- [ ] فایل متنی می‌خوانم و می‌نویسم.
- [ ] یک کلاس ساده می‌سازم.
- [ ] دست‌کم دو پروژه را بدون نگاه‌کردن به کد دوباره می‌نویسم.

## واژه‌نامه

| اصطلاح | معنی |
|---|---|
| Program | برنامه |
| Code | کد |
| Variable | متغیر |
| Data Type | نوع داده |
| String | رشته متنی |
| Integer | عدد صحیح |
| Float | عدد اعشاری |
| Boolean | درست/نادرست |
| Input | ورودی |
| Output | خروجی |
| Operator | عملگر |
| Condition | شرط |
| Loop | حلقه |
| List | فهرست |
| Tuple | تاپل |
| Set | مجموعه |
| Dictionary | دیکشنری |
| Function | تابع |
| Parameter | پارامتر |
| Return | بازگرداندن نتیجه |
| Module | ماژول |
| Library | کتابخانه |
| Exception | استثنا |
| File | فایل |
| Class | کلاس |
| Object | شیء |
| Method | متد |
| Attribute | ویژگی |

---

## تکمیل دقیق مطابق ویدئو

برای تطبیق دقیق ترتیب درس‌ها با ویدئو، لازم است فهرست زمان‌بندی یا فصل‌های نمایش‌داده‌شده در خود ویدئو بررسی شود. این نسخه، همراه آموزشی مستقل و آغازین است؛ هر بخش تکمیلی نیز باید تعریف اصطلاحات، چند مثال تازه، خروجی، شرح خط‌به‌خط، خطاهای رایج، تمرین و پروژه داشته باشد.
