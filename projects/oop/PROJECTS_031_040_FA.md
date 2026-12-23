# بستهٔ پروژه‌های پایتون ۰۳۱ تا ۰۴۰
## موضوع اصلی: برنامه‌نویسی شیءگرا (OOP)

در این بسته یاد می‌گیری داده‌ها و رفتارهای مرتبط را در کلاس‌ها کنار هم قرار بدهی. هر پروژه مستقل است و با پایتون استاندارد اجرا می‌شود.

## مفاهیم کلیدی پیش از شروع
- **Class (کلاس):** الگو یا نقشهٔ ساخت اشیا.
- **Object (شیء):** نمونه‌ای ساخته‌شده از یک کلاس.
- **Attribute (ویژگی):** داده‌ای که به شیء تعلق دارد.
- **Method (متد):** تابعی که داخل کلاس تعریف می‌شود.
- **`__init__`:** متدی که هنگام ساخت شیء اجرا می‌شود.
- **`self`:** اشاره به همان شیء فعلی.
- **Inheritance (وراثت):** ساخت کلاس تازه بر پایهٔ کلاس دیگر.
- **Encapsulation (کپسوله‌سازی):** کنترل دسترسی و محافظت از وضعیت داخلی شیء.
- **Polymorphism (چندریختی):** رفتار مشترک با پیاده‌سازی‌های متفاوت.

## روش اجرا
هر پروژه را در پوشهٔ جداگانه و در فایلی با نام پیشنهادی ذخیره کن. در ترمینال همان پوشه اجرا کن:
```powershell
python project_name.py
```
هیچ‌یک از پروژه‌های این بسته به نصب کتابخانهٔ اضافی نیاز ندارد.

---

# ۰۳۱ ـ کلاس کتاب

**فایل:** `book.py`  
**هدف:** ساخت کلاس، ویژگی‌ها و متدها.

```python
class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages
        self.is_read = False

    def mark_as_read(self):
        self.is_read = True

    def describe(self):
        status = "خوانده شده" if self.is_read else "خوانده نشده"
        return f"{self.title}، نوشتهٔ {self.author}، {self.pages} صفحه؛ {status}"


first_book = Book("آموزش پایتون", "نویسندهٔ نمونه", 180)
second_book = Book("الگوریتم‌ها", "نویسندهٔ فرضی", 240)

print(first_book.describe())
first_book.mark_as_read()
print(first_book.describe())
print(second_book.describe())
```

### توضیح
1. `class Book` الگوی ساخت کتاب را تعریف می‌کند.
2. `__init__` سه مقدار را می‌گیرد و در ویژگی‌های شیء قرار می‌دهد.
3. `self.is_read` در آغاز برای هر کتاب جداگانه False است.
4. `mark_as_read` وضعیت همان کتاب را تغییر می‌دهد.
5. دو شیء مستقل ساخته‌ایم؛ تغییر اولی دومی را تغییر نمی‌دهد.

**خروجی نمونه**
```text
آموزش پایتون، نوشتهٔ نویسندهٔ نمونه، 180 صفحه؛ خوانده نشده
آموزش پایتون، نوشتهٔ نویسندهٔ نمونه، 180 صفحه؛ خوانده شده
الگوریتم‌ها، نوشتهٔ نویسندهٔ فرضی، 240 صفحه؛ خوانده نشده
```

**تمرین:** متدی به نام `summary` بساز که تعداد صفحه‌ها را نیز به شکل جمله نمایش دهد.

---

# ۰۳۲ ـ حساب تمرینی با کنترل موجودی

**فایل:** `practice_account.py`  
**هدف:** کپسوله‌سازی و اعتبارسنجی. این فقط شبیه‌سازی آموزشی است و حساب بانکی واقعی نیست.

```python
class PracticeAccount:
    def __init__(self, owner, starting_balance=0):
        if starting_balance < 0:
            raise ValueError("موجودی آغازین نمی‌تواند منفی باشد.")
        self.owner = owner
        self._balance = starting_balance

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            print("مبلغ باید مثبت باشد.")
            return
        self._balance += amount
        print("افزایش موجودی انجام شد.")

    def withdraw(self, amount):
        if amount <= 0:
            print("مبلغ باید مثبت باشد.")
        elif amount > self._balance:
            print("موجودی تمرینی کافی نیست.")
        else:
            self._balance -= amount
            print("کاهش موجودی انجام شد.")

    def show(self):
        print(f"صاحب حساب: {self.owner}")
        print(f"موجودی تمرینی: {self.balance:.2f}")


account = PracticeAccount("کاربر نمونه", 100)
account.deposit(50)
account.withdraw(30)
account.show()
```

### توضیح
- `_balance` قرارداداً ویژگی داخلی کلاس است؛ در پایتون زیرخط به‌تنهایی قفل امنیتی ایجاد نمی‌کند.
- `@property` اجازه می‌دهد موجودی را مانند ویژگی بخوانیم، بدون آن‌که مستقیماً setter تعریف کنیم.
- متدها ورودی را بررسی می‌کنند تا موجودی منفی نشود.

**خروجی نمونه:** موجودی نهایی ۱۲۰ خواهد بود.  
**تمرین:** متدی به نام `transfer_to` بنویس که مبلغی را بین دو حساب تمرینی جابه‌جا کند؛ ابتدا اعتبار مبلغ و موجودی را بررسی کن.

---

# ۰۳۳ ـ شکل‌ها و وراثت

**فایل:** `shapes.py`  
**هدف:** کلاس پایه، وراثت و بازنویسی متد.

```python
class Shape:
    def area(self):
        raise NotImplementedError("هر شکل باید مساحت خود را محاسبه کند.")


class Rectangle(Shape):
    def __init__(self, width, height):
        if width <= 0 or height <= 0:
            raise ValueError("ابعاد باید مثبت باشند.")
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height


class Circle(Shape):
    def __init__(self, radius):
        if radius <= 0:
            raise ValueError("شعاع باید مثبت باشد.")
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2


shapes = [Rectangle(4, 5), Circle(3)]

for shape in shapes:
    print(f"مساحت: {shape.area():.2f}")
```

### توضیح
- `Shape` کلاس پایه است.
- `Rectangle` و `Circle` از آن ارث می‌برند.
- هر دو متد `area` را با فرمول خود بازنویسی کرده‌اند.
- حلقه با هر دو نوع شیء به شکل یکسان کار می‌کند؛ این نمونه‌ای از چندریختی است.

**تمرین:** کلاس `Triangle` را اضافه کن که قاعده و ارتفاع بگیرد و مساحت را محاسبه کند.

---

# ۰۳۴ ـ کارکنان و محاسبهٔ حقوق فرضی

**فایل:** `employees.py`  
**هدف:** وراثت و استفاده از `super()`.

```python
class Employee:
    def __init__(self, name, base_pay):
        if base_pay < 0:
            raise ValueError("مبلغ نمی‌تواند منفی باشد.")
        self.name = name
        self.base_pay = base_pay

    def monthly_pay(self):
        return self.base_pay


class HourlyEmployee(Employee):
    def __init__(self, name, hourly_rate, hours):
        super().__init__(name, 0)
        if hourly_rate < 0 or not 0 <= hours <= 300:
            raise ValueError("مقادیر ساعت یا نرخ معتبر نیست.")
        self.hourly_rate = hourly_rate
        self.hours = hours

    def monthly_pay(self):
        return self.hourly_rate * self.hours


class SalariedEmployee(Employee):
    def monthly_pay(self):
        return self.base_pay


team = [
    SalariedEmployee("آرمان", 1200),
    HourlyEmployee("مینا", 8, 100)
]

for person in team:
    print(person.name, ":", person.monthly_pay())
```

### توضیح
- `super().__init__` سازندهٔ کلاس پایه را فراخوانی می‌کند.
- هر دو نوع کارمند متد یکسان `monthly_pay` دارند، اما محاسبه متفاوت است.
- اعداد صرفاً فرضی و برای تمرین برنامه‌نویسی هستند.

**تمرین:** کلاس `CommissionEmployee` بساز که مبلغ پایه و فروش فرضی بگیرد و درصد مشخصی از فروش را به مبلغ پایه اضافه کند.

---

# ۰۳۵ ـ سبد خرید شیءگرا

**فایل:** `shopping_cart.py`  
**هدف:** ترکیب چند کلاس و نگهداری فهرست اشیا.

```python
class Product:
    def __init__(self, name, price):
        if price < 0:
            raise ValueError("قیمت منفی مجاز نیست.")
        self.name = name
        self.price = price


class Cart:
    def __init__(self):
        self.items = []

    def add(self, product, quantity=1):
        if quantity <= 0:
            print("تعداد باید مثبت باشد.")
            return
        self.items.append((product, quantity))

    def total(self):
        return sum(product.price * quantity
                   for product, quantity in self.items)

    def show(self):
        if not self.items:
            print("سبد خالی است.")
            return
        for product, quantity in self.items:
            print(f"{product.name} × {quantity} = {product.price * quantity:.2f}")
        print(f"مجموع: {self.total():.2f}")


cart = Cart()
cart.add(Product("دفتر", 25), 2)
cart.add(Product("قلم", 8), 3)
cart.show()
```

### توضیح
- هر `Product` یک شیء مستقل است.
- سبد خرید زوج‌های (محصول، تعداد) را در فهرست نگه می‌دارد.
- `sum` مجموع قیمت ضرب‌در تعداد را محاسبه می‌کند.

**تمرین:** متد `remove_product` را با دریافت نام محصول اضافه کن.

---

# ۰۳۶ ـ آزمون چندسؤالی با کلاس‌ها

**فایل:** `quiz_oop.py`  
**هدف:** مدل‌سازی سؤال و آزمون.

```python
class Question:
    def __init__(self, prompt, options, correct_index):
        if not 0 <= correct_index < len(options):
            raise ValueError("شمارهٔ پاسخ درست معتبر نیست.")
        self.prompt = prompt
        self.options = options
        self.correct_index = correct_index

    def ask(self):
        print("\n" + self.prompt)
        for index, option in enumerate(self.options, start=1):
            print(f"{index}. {option}")
        try:
            answer = int(input("پاسخ: ")) - 1
        except ValueError:
            return False
        return answer == self.correct_index


class Quiz:
    def __init__(self, questions):
        self.questions = questions

    def run(self):
        score = 0
        for question in self.questions:
            if question.ask():
                print("درست!")
                score += 1
            else:
                print("این پاسخ درست نبود.")
        print(f"نتیجه: {score} از {len(self.questions)}")


questions = [
    Question("نوع دادهٔ متنی چیست؟", ["int", "str", "bool"], 1),
    Question("برای تعریف کلاس از کدام واژه استفاده می‌شود؟",
             ["class", "loop", "print"], 0)
]

Quiz(questions).run()
```

### توضیح
کلاس `Question` اطلاعات و رفتار هر سؤال را نگه می‌دارد. کلاس `Quiz` مجموعه‌ای از سؤال‌ها را مدیریت می‌کند. این جداسازی باعث می‌شود بتوانی آزمون‌های مختلف را با همان کلاس‌ها بسازی.

**تمرین:** تعداد سؤال‌ها و درصد موفقیت را در پایان نمایش بده.

---

# ۰۳۷ ـ مدیریت کارها با کلاس و ذخیرهٔ JSON

**فایل:** `task_manager_oop.py`  
**هدف:** ترکیب OOP و ذخیره‌سازی فایل.

```python
import json
from pathlib import Path


class Task:
    def __init__(self, title, done=False):
        self.title = title
        self.done = done

    def finish(self):
        self.done = True

    def to_dict(self):
        return {"title": self.title, "done": self.done}


class TaskManager:
    def __init__(self, filename="tasks_oop.json"):
        self.path = Path(filename)
        self.tasks = []
        self.load()

    def load(self):
        if not self.path.exists():
            return
        try:
            data = json.loads(self.path.read_text(encoding="utf-8"))
            self.tasks = [Task(item["title"], item["done"]) for item in data]
        except (json.JSONDecodeError, KeyError, TypeError):
            print("فایل کارها قابل خواندن نیست؛ فهرست خالی آغاز می‌شود.")

    def save(self):
        data = [task.to_dict() for task in self.tasks]
        self.path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2),
            encoding="utf-8"
        )

    def add(self, title):
        if title.strip():
            self.tasks.append(Task(title.strip()))
            self.save()

    def show(self):
        for number, task in enumerate(self.tasks, start=1):
            status = "انجام شد" if task.done else "در انتظار"
            print(number, task.title, "-", status)

    def finish(self, number):
        if 1 <= number <= len(self.tasks):
            self.tasks[number - 1].finish()
            self.save()
        else:
            print("شماره نامعتبر است.")


manager = TaskManager()
manager.add("تمرین کلاس و شیء")
manager.show()
```

### توضیح
- `to_dict` شیء را به ساختار قابل ذخیره در JSON تبدیل می‌کند.
- هنگام بارگذاری، دیکشنری‌ها دوباره به اشیای `Task` تبدیل می‌شوند.
- این نسخه رابط سادهٔ برنامه‌نویسی دارد؛ برای تمرین، منوی متنی به آن اضافه کن.

**تمرین:** متد حذف کار و منوی افزودن/نمایش/انجام/خروج را اضافه کن.

---

# ۰۳۸ ـ مدیریت موجودی با کلاس‌ها

**فایل:** `stock_oop.py`  
**هدف:** ترکیب کلاس محصول و انبار.

```python
class Item:
    def __init__(self, code, name, quantity):
        if quantity < 0:
            raise ValueError("تعداد نمی‌تواند منفی باشد.")
        self.code = code
        self.name = name
        self.quantity = quantity

    def change(self, amount):
        if self.quantity + amount < 0:
            print("موجودی کافی نیست.")
            return False
        self.quantity += amount
        return True


class Warehouse:
    def __init__(self):
        self.items = {}

    def add_item(self, item):
        if item.code in self.items:
            print("کد تکراری است.")
            return
        self.items[item.code] = item

    def show_all(self):
        for item in self.items.values():
            print(item.code, item.name, item.quantity)

    def find(self, code):
        return self.items.get(code)


warehouse = Warehouse()
warehouse.add_item(Item("P01", "دفتر", 20))
warehouse.add_item(Item("P02", "قلم", 50))

item = warehouse.find("P01")
if item:
    item.change(-3)

warehouse.show_all()
```

### توضیح
- دیکشنری انبار، کد کالا را به شیء کالا وصل می‌کند.
- جست‌وجو با کد در دیکشنری سریع و ساده است.
- متد `change` جلوی منفی شدن تعداد را می‌گیرد.

**تمرین:** متد تغییر موجودی را از طریق خود کلاس `Warehouse` انجام بده تا کنترل انبار در یک نقطه متمرکز شود.

---

# ۰۳۹ ـ کلاس تاریخچهٔ مطالعه

**فایل:** `study_tracker.py`  
**هدف:** متدهای نمونه، ویژگی کلاس و محاسبهٔ مجموع.

```python
class StudySession:
    sessions_created = 0

    def __init__(self, subject, minutes):
        if minutes <= 0:
            raise ValueError("زمان باید مثبت باشد.")
        self.subject = subject
        self.minutes = minutes
        StudySession.sessions_created += 1

    def describe(self):
        return f"{self.subject}: {self.minutes} دقیقه"


class StudyTracker:
    def __init__(self):
        self.sessions = []

    def add(self, session):
        self.sessions.append(session)

    def total_minutes(self):
        return sum(session.minutes for session in self.sessions)

    def report(self):
        for session in self.sessions:
            print(session.describe())
        print("مجموع دقیقه‌ها:", self.total_minutes())
        print("تعداد جلسه‌های ساخته‌شده:", StudySession.sessions_created)


tracker = StudyTracker()
tracker.add(StudySession("Python", 45))
tracker.add(StudySession("الگوریتم", 30))
tracker.report()
```

### توضیح
- `sessions_created` ویژگی کلاس است و میان نمونه‌های این کلاس مشترک است.
- `self.minutes` ویژگی هر جلسه است.
- `StudyTracker` مجموعه‌ای از جلسه‌ها را مدیریت می‌کند.

**تمرین:** مجموع زمان را بر اساس نام درس گروه‌بندی کن و برای هر درس گزارش جداگانه بساز.

---

# ۰۴۰ ـ سیستم ثبت و پیگیری سفارش تمرینی

**فایل:** `orders.py`  
**هدف:** ارتباط چند کلاس، وضعیت سفارش و متدهای تغییر وضعیت.

```python
class OrderItem:
    def __init__(self, name, unit_price, quantity):
        if unit_price < 0 or quantity <= 0:
            raise ValueError("قیمت یا تعداد معتبر نیست.")
        self.name = name
        self.unit_price = unit_price
        self.quantity = quantity

    def subtotal(self):
        return self.unit_price * self.quantity


class Order:
    VALID_STATUSES = {"ثبت‌شده", "در حال آماده‌سازی", "تکمیل‌شده"}

    def __init__(self, order_id):
        self.order_id = order_id
        self.items = []
        self.status = "ثبت‌شده"

    def add_item(self, item):
        if self.status != "ثبت‌شده":
            print("پس از شروع آماده‌سازی، افزودن کالا مجاز نیست.")
            return
        self.items.append(item)

    def total(self):
        return sum(item.subtotal() for item in self.items)

    def set_status(self, new_status):
        if new_status not in self.VALID_STATUSES:
            print("وضعیت ناشناخته است.")
            return
        self.status = new_status

    def show(self):
        print("سفارش:", self.order_id)
        for item in self.items:
            print(f"{item.name} × {item.quantity}: {item.subtotal():.2f}")
        print(f"مجموع: {self.total():.2f}")
        print("وضعیت:", self.status)


order = Order("DEMO-001")
order.add_item(OrderItem("دفتر", 25, 2))
order.add_item(OrderItem("قلم", 8, 3))
order.show()
order.set_status("در حال آماده‌سازی")
order.show()
```

### توضیح
- هر سفارش چند شیء `OrderItem` دارد.
- `VALID_STATUSES` مجموعهٔ وضعیت‌های مجاز است.
- متد `set_status` از وارد شدن وضعیت دلخواه و نامعتبر جلوگیری می‌کند.
- شناسهٔ سفارش ساختگی است و این پروژه به سامانهٔ واقعی فروش متصل نیست.

**تمرین:** امکان لغو سفارش را با قانون مشخص اضافه کن؛ سفارش تکمیل‌شده نباید لغو شود.

---

## آزمون پایانی بستهٔ ۰۳۱ تا ۰۴۰

۱. تفاوت کلاس و شیء را با مثال توضیح بده.  
۲. نقش `self` چیست؟  
۳. چرا از `__init__` استفاده می‌کنیم؟  
۴. وراثت چه فایده‌ای دارد؟  
۵. `super()` چه کاری انجام می‌دهد؟  
۶. تفاوت ویژگی نمونه و ویژگی کلاس چیست؟  
۷. چرا ورودی‌ها باید اعتبارسنجی شوند؟  
۸. چندریختی در پروژهٔ شکل‌ها کجا دیده می‌شود؟  
۹. چرا داده‌های JSON را هنگام بارگذاری بررسی کردیم؟  
۱۰. برای یک سامانهٔ مدیریت دانشگاه چه کلاس‌هایی طراحی می‌کنی؟

## معیار تسلط
- هر ده برنامه را اجرا کن.
- دست‌کم پنج تمرین توسعه را خودت پیاده‌سازی کن.
- بتوانی کلاس‌ها، ویژگی‌ها و متدها را روی کاغذ طراحی کنی.
- حداقل دو پروژه را بدون نگاه‌کردن به کد از ابتدا بازنویسی کن.

## گام بعدی
بستهٔ بعدی ۰۴۱ تا ۰۵۰ به طراحی پروژه‌های چندفایلی، ماژول‌ها، بسته‌ها، تست‌نویسی با `unittest`، مدیریت خطا و اصول تمیزنویسی می‌پردازد.
