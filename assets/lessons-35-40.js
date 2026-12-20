/* Python curriculum lessons 35–40 */
(function () {
 const lessons = {
 35:{title:"درس سی‌وپنجم: مقادیر پیش‌فرض و آرگومان‌های کلیدی",lead:"با مقدار پیش‌فرض می‌توان پارامتر اختیاری ساخت؛ با آرگومان کلیدی نیز مقدار را با نام پارامتر می‌فرستیم.",sections:`
<h2>۱. مقدار پیش‌فرض چیست؟</h2><p>در تعریف تابع می‌توان برای یک پارامتر مقدار پیش‌فرض تعیین کرد. اگر هنگام فراخوانی برای آن آرگومان نفرستیم، همان مقدار استفاده می‌شود.</p><pre><code>def welcome(name, language="Dari"):
    if language == "Dari":
        print("سلام", name)
    else:
        print("Hello", name)

welcome("Karim")
welcome("Sara", "English")</code></pre><p>خروجی: سلام Karim و Hello Sara. پارامتر name اجباری و language اختیاری است.</p>
<h2>۲. آرگومان کلیدی</h2><pre><code>def make_profile(name, city, level):
    print(name, city, level)

make_profile(level="Beginner", name="Karim", city="Herat")</code></pre><p>با نام پارامتر مقدار را مشخص می‌کنیم؛ ترتیب آرگومان‌های کلیدی مهم نیست. نام باید درست نوشته شود.</p>
<h2>۳. قانون ترتیب پارامترها</h2><pre><code># درست
def book(title, pages=100, language="Dari"):
    print(title, pages, language)

book("Python", language="English")</code></pre><p>پارامترهای بدون مقدار پیش‌فرض باید پیش از پارامترهای دارای مقدار پیش‌فرض بیایند. تعریف <code>def f(a=1, b)</code> خطای SyntaxError می‌دهد.</p>
<h2>۴. مراقب مقدار پیش‌فرض mutable باش</h2><pre><code># الگوی نامناسب
def add_item(item, items=[]):
    items.append(item)
    return items

# الگوی مناسب
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items

print(add_item("Pen"))
print(add_item("Book"))</code></pre><p>مقدار پیش‌فرض تابع فقط یک بار هنگام تعریف ساخته می‌شود؛ بنابراین List یا Dictionary مشترک می‌تواند بین فراخوانی‌ها باقی بماند. الگوی None راه معمول جلوگیری از این مشکل است.</p>
<h2>۵. الگوریتم و شبه‌کد</h2><p>تابعی بساز که قیمت و تعداد را بگیرد؛ تعداد اگر داده نشد یک باشد.</p><pre><code>START
 DEFINE invoice(price, quantity = 1)
   total = price * quantity
   RETURN total
 END FUNCTION
 DISPLAY invoice(20)
 DISPLAY invoice(20, 3)
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Receive price, optional quantity</div><div class="flow-arrow">↓</div><div class="flow-node">Use quantity = 1 if omitted</div><div class="flow-arrow">↓</div><div class="flow-node">Calculate price × quantity</div><div class="flow-arrow">↓</div><div class="flow-node">Return total → END</div></div>
<h2>۶. پروژه اول: فاکتور با تخفیف اختیاری</h2><pre><code>def invoice(item, price, quantity=1, discount=0):
    subtotal = price * quantity
    final_total = subtotal - subtotal * discount / 100
    return final_total

print(invoice("Notebook", 40))
print(invoice("Pen", 10, quantity=5, discount=10))</code></pre><p>پارامترهای quantity و discount اختیاری‌اند. مقدار تخفیف درصدی است. در نسخه کامل باید ورودی منفی یا تخفیف بیشتر از ۱۰۰ را رد کنی.</p>
<h2>۷. پروژه دوم: پیام چندزبانه</h2><pre><code>def greeting(name, language="fa", punctuation="!"):
    messages = {"fa": "سلام", "en": "Hello"}
    word = messages.get(language, "Hello")
    return f"{word} {name}{punctuation}"

print(greeting("Karim"))
print(greeting("Sara", language="en", punctuation="."))</code></pre><p>Dictionary متن آغازین را انتخاب می‌کند؛ مقدار پیش‌فرض زبان فارسی است و f-string پیام را می‌سازد.</p>
<h2>۸. تمرین‌ها</h2><ol><li>تابع جمع با پارامتر دوم پیش‌فرض صفر بساز.</li><li>تابع معرفی شاگرد با شهر پیش‌فرض بساز.</li><li>تابع را با آرگومان کلیدی و ترتیب متفاوت فراخوانی کن.</li><li>یک تعریف نادرست با پارامتر اجباری پس از اختیاری را اصلاح کن.</li><li>مشکل List پیش‌فرض را با آزمایش نشان بده.</li><li>تابع فاکتور را برای تخفیف اعتبارسنجی کن.</li><li>تابع پیام چندزبانه را به سه زبان گسترش بده.</li><li>تفاوت positional و keyword argument را توضیح بده.</li></ol><h2>۹. خطاهای رایج</h2><ul><li>قرار دادن پارامتر اجباری پس از پارامتر پیش‌فرض.</li><li>فرستادن نام کلیدی اشتباه.</li><li>استفاده از List خالی به‌عنوان مقدار پیش‌فرض قابل تغییر.</li><li>فراموش‌کردن اینکه آرگومان‌های موقعیتی باید با ترتیب پارامترها مطابقت داشته باشند.</li></ul>`,
quiz:[["مقدار پیش‌فرض چه زمانی استفاده می‌شود؟",["وقتی آرگومان داده نشود","همیشه صفر","فقط در حلقه"],0],["کدام فراخوانی keyword است؟",["f(3)","f(name='Ali')","f()"],1],["پارامتر اجباری باید کجا باشد؟",["پس از پارامتر پیش‌فرض","پیش از پارامتر پیش‌فرض","هرجا"],1],["چرا List پیش‌فرض می‌تواند خطرناک باشد؟",["بین فراخوانی‌ها مشترک می‌ماند","قابل پیمایش نیست","عدد می‌شود"],0],["الگوی امن برای مقدار پیش‌فرض List چیست؟",["items=[]","items=None و ساخت داخل تابع","items=0"],1]]},
 36:{title:"درس سی‌وششم: محدوده متغیرها و Scope",lead:"Scope مشخص می‌کند یک نام متغیر در کدام بخش برنامه قابل دسترسی است و عمر آن چگونه مدیریت می‌شود.",sections:`
<h2>۱. متغیر محلی (Local)</h2><pre><code>def show_score():
    score = 95
    print(score)

show_score()</code></pre><p>متغیر score داخل تابع ساخته شده و محلی است. بیرون تابع نمی‌توان مستقیماً به آن دسترسی داشت.</p>
<h2>۲. متغیر سراسری (Global)</h2><pre><code>school = "Python Academy"

def show_school():
    print(school)

show_school()
print(school)</code></pre><p>تابع می‌تواند مقدار متغیر سراسری را بخواند. اما برای انتساب به نام سراسری درون تابع، باید آگاهانه از global استفاده شود؛ معمولاً طراحی بهتر این است که مقدار را به تابع بدهیم.</p>
<h2>۳. تفاوت خواندن و تغییر global</h2><pre><code>counter = 0

def increase():
    global counter
    counter += 1

increase()
print(counter)</code></pre><p>global می‌گوید نام داخل تابع به متغیر سطح ماژول اشاره کند. استفاده زیاد از global وابستگی پنهان می‌سازد؛ برای برنامه‌های بزرگ پارامتر و return را ترجیح بده.</p>
<h2>۴. محدوده تو در تو و nonlocal</h2><pre><code>def outer():
    message = "Hello"
    def inner():
        nonlocal message
        message = "Welcome"
    inner()
    print(message)

outer()</code></pre><p>nonlocal به متغیری در نزدیک‌ترین تابع بیرونی اشاره می‌کند، نه متغیر سطح ماژول.</p>
<h2>۵. قانون LEGB</h2><p>Python برای پیدا کردن نام‌ها معمولاً این ترتیب را دنبال می‌کند: Local، Enclosing، Global، Built-in. نام‌هایی مثل len در محدوده Built-in هستند. بهتر است نام متغیرها را با نام توابع داخلی مثل list یا sum یکسان نگذاری.</p>
<h2>۶. الگوریتم بررسی نمره با پارامتر</h2><pre><code>START
 INPUT score
 CALL check_score(score)
 FUNCTION check_score(value)
   IF value >= 70
     RETURN "Pass"
   ELSE
     RETURN "Review"
   END IF
 END FUNCTION
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START → Input score</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">score ≥ 70?</div><div class="flow-arrow">Yes ↓</div><div class="flow-node">Return Pass</div><div class="flow-arrow">No → Return Review</div><div class="flow-node">END</div></div>
<h2>۷. پروژه اول: شمارنده بدون global</h2><pre><code>def increase(value):
    return value + 1

counter = 0
counter = increase(counter)
counter = increase(counter)
print(counter)</code></pre><p>خروجی ۲ است. تابع ورودی می‌گیرد و نتیجه را برمی‌گرداند؛ تغییر وضعیت بیرون تابع روشن و قابل پیگیری است.</p>
<h2>۸. پروژه دوم: ساخت گزارش با محدوده محلی</h2><pre><code>def make_report(name, scores):
    total = sum(scores)
    average = total / len(scores)
    status = "Pass" if average >= 70 else "Review"
    return {"name": name, "average": average, "status": status}

report = make_report("Karim", [80, 90, 85])
print(report)</code></pre><p>متغیرهای total، average و status محلی‌اند. خروجی به شکل Dictionary بازگردانده می‌شود. تمرین توسعه: فهرست خالی را مدیریت کن تا تقسیم بر صفر رخ ندهد.</p>
<h2>۹. تمرین‌ها</h2><ol><li>تابعی بساز و متغیر محلی داخل آن تعریف کن.</li><li>آزمایش کن که متغیر محلی بیرون تابع قابل دسترسی نیست.</li><li>تابعی بنویس که متغیر سراسری را فقط بخواند.</li><li>counter را یک بار با global و یک بار با return پیاده کن.</li><li>مثال nonlocal را اجرا و توضیح بده.</li><li>چهار بخش LEGB را نام ببر.</li><li>در تابع گزارش، ورودی خالی را مدیریت کن.</li><li>توضیح بده چرا وابستگی زیاد به global نگهداری برنامه را دشوار می‌کند.</li></ol><h2>۱۰. خطاهای رایج</h2><ul><li>فکرکردن متغیر تعریف‌شده داخل تابع بیرون آن نیز همیشه دیده می‌شود.</li><li>استفاده از global بدون نیاز.</li><li>اشتباه‌گرفتن nonlocal با global.</li><li>پوشاندن نام تابع داخلی با متغیر هم‌نام.</li></ul>`,quiz:[["متغیر تعریف‌شده داخل تابع معمولاً چیست؟",["Local","Global","Built-in"],0],["برای انتساب به متغیر سطح ماژول از چه استفاده می‌شود؟",["nonlocal","global","local"],1],["nonlocal به کجا اشاره می‌کند؟",["نزدیک‌ترین تابع بیرونی","سطح سیستم","فایل دیگر"],0],["اولین بخش جست‌وجوی LEGB چیست؟",["Global","Local","Built-in"],1],["کدام طراحی معمولاً بهتر از global است؟",["پارامتر و return","متغیرهای سراسری زیاد","نام‌های مبهم"],0]]},
 37:{title:"درس سی‌وهفتم: طراحی توابع قابل استفاده مجدد",lead:"تابع خوب کوچک، واضح، قابل آزمایش و دارای مسئولیت مشخص است؛ طراحی درست، برنامه را آسان‌تر برای توسعه و نگهداری می‌سازد.",sections:`
<h2>۱. اصل یک مسئولیت</h2><p>هر تابع بهتر است یک کار مشخص انجام دهد. تابعی که هم ورودی می‌گیرد، هم محاسبه می‌کند، هم فایل می‌نویسد و هم گزارش چاپ می‌کند، دشوارتر آزمایش می‌شود.</p><h2>۲. تقسیم مسئله به بخش‌ها</h2><pre><code>def calculate_total(prices):
    return sum(prices)

def calculate_average(total, count):
    if count == 0:
        return None
    return total / count

def show_result(total, average):
    print("Total:", total)
    print("Average:", average)

prices = [20, 30, 50]
total = calculate_total(prices)
average = calculate_average(total, len(prices))
show_result(total, average)</code></pre><p>هر تابع مسئولیت جدا دارد: محاسبه مجموع، محاسبه میانگین و نمایش. نتیجه‌ها میان توابع ردوبدل می‌شوند.</p>
<h2>۳. ورودی معتبر و خروجی قابل پیش‌بینی</h2><pre><code>def calculate_discount(price, percent):
    if price < 0:
        raise ValueError("price cannot be negative")
    if not 0 <= percent <= 100:
        raise ValueError("invalid discount")
    return price * (1 - percent / 100)</code></pre><p>تابع قرارداد روشن دارد: قیمت منفی و درصد خارج از محدوده پذیرفته نیست. در درس مدیریت خطاها درباره مدیریت این Exception بیشتر می‌آموزی.</p>
<h2>۴. نام‌گذاری و Docstring</h2><pre><code>def rectangle_area(width, height):
    """Return the area of a rectangle."""
    return width * height</code></pre><p>نام تابع فعل یا عملی را نشان می‌دهد و docstring هدف را توضیح می‌دهد. نام‌های کوتاه اما مبهم مانند x1 یا doStuff برای تابع عمومی مناسب نیستند.</p>
<h2>۵. توابع خالص (Pure Functions)</h2><p>تابع خالص برای ورودی یکسان، خروجی یکسان دارد و بیرون از خودش اثر جانبی ایجاد نمی‌کند. همه توابع مجبور نیستند خالص باشند، اما برای محاسبات خالص، آزمون و پیش‌بینی رفتار آسان‌تر است.</p><pre><code>def square(number):
    return number * number

print(square(5))</code></pre>
<h2>۶. الگوریتم طراحی تابع</h2><ol><li>مسئله را با یک جمله تعریف کن.</li><li>ورودی‌های لازم را مشخص کن.</li><li>خروجی مورد انتظار را تعیین کن.</li><li>حالت‌های نامعتبر و مرزی را شناسایی کن.</li><li>یک مسئولیت را پیاده کن.</li><li>با چند ورودی آن را آزمایش کن.</li></ol><h3>English Pseudocode</h3><pre><code>FUNCTION rectangle_area(width, height)
    IF width < 0 OR height < 0
        REPORT invalid input
    END IF
    RETURN width * height
END FUNCTION</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Receive width and height</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Any value negative?</div><div class="flow-arrow">Yes → Report invalid input</div><div class="flow-node">No → Calculate area</div><div class="flow-arrow">↓</div><div class="flow-node">Return result → END</div></div>
<h2>۷. پروژه اول: ابزار محاسبه هندسی</h2><pre><code>def rectangle_area(width, height):
    if width < 0 or height < 0:
        return None
    return width * height

def triangle_area(base, height):
    if base < 0 or height < 0:
        return None
    return base * height / 2

print(rectangle_area(5, 4))
print(triangle_area(6, 3))</code></pre><p>دو تابع دو مسئولیت محاسباتی جدا دارند. None نشان می‌دهد ورودی نامعتبر بوده است؛ در پروژه واقعی می‌توان Exception اختصاصی‌تر ایجاد کرد.</p>
<h2>۸. پروژه دوم: تبدیل متن به گزارش ساده</h2><pre><code>def clean_name(name):
    return name.strip().title()

def make_student_record(name, score):
    if not 0 <= score <= 100:
        return None
    return {"name": clean_name(name), "score": score}

def display_record(record):
    if record is None:
        print("Invalid record")
    else:
        print(record["name"], record["score"])

student = make_student_record("  karim rahmani ", 92)
display_record(student)</code></pre><p>تمیزکردن نام، ساخت رکورد و نمایش آن جدا شده‌اند. هر بخش مستقل قابل آزمایش است.</p>
<h2>۹. تمرین‌ها</h2><ol><li>تابع واحدی بنویس که فقط مساحت مستطیل را محاسبه کند.</li><li>تابع محاسبه را از تابع چاپ جدا کن.</li><li>برای تابع جمع docstring بنویس.</li><li>یک تابع خالص و یک تابع دارای اثر جانبی مثال بزن.</li><li>حالت ورودی منفی را مدیریت کن.</li><li>تابع ساخت رکورد شاگرد را گسترش بده.</li><li>برای هر تابع سه ورودی آزمایشی طراحی کن.</li><li>یک تابع طولانی از پروژه قبلی را به توابع کوچک تقسیم کن.</li></ol><h2>۱۰. خطاهای رایج</h2><ul><li>ترکیب چند مسئولیت نامرتبط در یک تابع.</li><li>چاپ‌کردن به‌جای برگرداندن داده، وقتی بخش دیگری به نتیجه نیاز دارد.</li><li>نداشتن قرارداد روشن برای ورودی و خروجی.</li><li>تکرار کد به‌جای ساخت تابع مشترک.</li></ul>`,quiz:[["تابع خوب معمولاً چه ویژگی دارد؟",["مسئولیت روشن","کارهای نامرتبط زیاد","نام مبهم"],0],["تابع خالص برای ورودی یکسان چه می‌دهد؟",["خروجی یکسان","خروجی تصادفی","همیشه None"],0],["Docstring چه می‌کند؟",["هدف تابع را مستند می‌کند","تابع را حذف می‌کند","حلقه می‌سازد"],0],["چرا محاسبه و نمایش را جدا کنیم؟",["آزمون و استفاده مجدد آسان‌تر می‌شود","کد طولانی‌تر شود","سرعت همیشه صفر شود"],0],["برای ورودی نامعتبر چه باید کرد؟",["نادیده‌گرفتن همیشگی","تعریف رفتار روشن مانند خطا یا مقدار مشخص","تغییر بی‌خبر ورودی"],1]]},
 38:{title:"درس سی‌وهشتم: الگوریتم، شبه‌کد و فلوچارت",lead:"پیش از نوشتن کد، مسئله را به گام‌های دقیق تبدیل کن؛ الگوریتم، شبه‌کد و فلوچارت ابزارهای طراحی راه‌حل هستند.",sections:`
<h2>۱. الگوریتم چیست؟</h2><p>Algorithm مجموعه‌ای محدود و مرتب از دستورهای روشن برای حل مسئله است. الگوریتم باید ورودی و خروجی مشخص داشته باشد و در شرایط تعریف‌شده پایان یابد.</p><h2>۲. ویژگی‌های الگوریتم</h2><ul><li>ورودی: صفر یا چند داده.</li><li>خروجی: حداقل یک نتیجه مورد انتظار برای مسئله.</li><li>وضوح: هر گام قابل فهم و بدون ابهام باشد.</li><li>پایان‌پذیری: پس از تعداد محدودی گام تمام شود.</li><li>اثربخشی: گام‌ها قابل اجرا باشند.</li></ul>
<h2>۳. شبه‌کد (Pseudocode)</h2><p>شبه‌کد، راه‌حل را با زبان ساده و ساختار نزدیک به برنامه‌نویسی بیان می‌کند، اما به دستورهای دقیق یک زبان وابسته نیست.</p><pre><code>START
    INPUT number
    IF number MOD 2 = 0
        DISPLAY "Even"
    ELSE
        DISPLAY "Odd"
    END IF
END</code></pre><p>MOD باقیمانده تقسیم را نشان می‌دهد. اگر باقیمانده تقسیم بر ۲ صفر باشد، عدد زوج است.</p>
<h2>۴. نمادهای معمول فلوچارت</h2><ul><li>بیضی: شروع و پایان.</li><li>مستطیل: عملیات یا محاسبه.</li><li>متوازی‌الاضلاع: ورودی و خروجی.</li><li>لوزی: تصمیم با شاخه‌هایی مانند Yes و No.</li><li>پیکان: جهت جریان.</li></ul>
<h2>۵. تبدیل الگوریتم به Python</h2><pre><code>number = 12
if number % 2 == 0:
    print("Even")
else:
    print("Odd")</code></pre><p>شبه‌کد مفهوم را مستقل از زبان نشان می‌دهد؛ کد Python همان منطق را با نحو مشخص پیاده می‌کند.</p>
<h2>۶. روش حل مسئله</h2><ol><li>صورت مسئله را دقیق بخوان.</li><li>ورودی و خروجی را بنویس.</li><li>یک نمونه دستی حل کن.</li><li>گام‌ها را به ترتیب طراحی کن.</li><li>شبه‌کد بنویس.</li><li>فلوچارت رسم کن.</li><li>کد بزن و حالت‌های مرزی را آزمایش کن.</li></ol>
<h2>۷. پروژه اول: بیشترین عدد از سه عدد</h2><pre><code>def maximum_of_three(a, b, c):
    largest = a
    if b > largest:
        largest = b
    if c > largest:
        largest = c
    return largest

print(maximum_of_three(8, 15, 11))</code></pre><p>الگوریتم با فرض اینکه a بزرگ‌ترین است آغاز می‌کند، سپس b و c را مقایسه می‌کند. خروجی ۱۵ است.</p><h3>English Pseudocode</h3><pre><code>START
 INPUT A, B, C
 SET largest = A
 IF B > largest THEN largest = B
 IF C > largest THEN largest = C
 DISPLAY largest
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START / Input A, B, C</div><div class="flow-arrow">↓</div><div class="flow-node">largest = A</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">B > largest?</div><div class="flow-arrow">Yes → largest = B</div><div class="flow-node flow-decision">C > largest?</div><div class="flow-arrow">Yes → largest = C</div><div class="flow-node">Display largest → END</div></div>
<h2>۸. پروژه دوم: محاسبه مجموع تا n</h2><pre><code>def sum_to_n(n):
    if n < 1:
        return 0
    total = 0
    for number in range(1, n + 1):
        total += number
    return total

print(sum_to_n(5))</code></pre><p>خروجی ۱۵ است. حلقه عددهای ۱ تا ۵ را جمع می‌کند. شرط اولیه ورودی صفر یا منفی را مدیریت می‌کند.</p>
<h2>۹. تمرین‌ها</h2><ol><li>الگوریتم مساحت مربع را با کلمات بنویس.</li><li>شبه‌کد تشخیص مثبت، منفی یا صفر را بنویس.</li><li>فلوچارت تصمیم قبولی شاگرد را رسم کن.</li><li>بزرگ‌ترین عدد از چهار عدد را پیدا کن.</li><li>مجموع عددهای زوج تا n را محاسبه کن.</li><li>برای مسئله جست‌وجو ورودی و خروجی را مشخص کن.</li><li>برای الگوریتم خود یک حالت مرزی طراحی کن.</li><li>تفاوت کد، الگوریتم و شبه‌کد را توضیح بده.</li></ol><h2>۱۰. خطاهای رایج</h2><ul><li>شروع کدنویسی بدون فهم ورودی و خروجی.</li><li>نوشتن گام مبهم مانند «عددها را درست کن».</li><li>فراموش‌کردن حالت‌های مرزی.</li><li>طراحی حلقه بدون شرط پایان.</li></ul>`,quiz:[["الگوریتم چیست؟",["گام‌های روشن برای حل مسئله","فقط یک زبان برنامه‌نویسی","یک نوع متغیر"],0],["نماد تصمیم در فلوچارت چیست؟",["مستطیل","لوزی","بیضی"],1],["شبه‌کد به چه چیزی وابسته نیست؟",["منطق","زبان برنامه‌نویسی خاص","گام‌ها"],1],["MOD چه چیزی را می‌دهد؟",["حاصل‌ضرب","باقیمانده تقسیم","توان"],1],["کدام ویژگی لازم است؟",["ابهام","بی‌پایانی","پایان‌پذیری"],2]]},
 39:{title:"درس سی‌ونهم: جست‌وجوی خطی (Linear Search)",lead:"جست‌وجوی خطی عناصر را یکی‌یکی بررسی می‌کند تا مقدار هدف پیدا شود یا فهرست به پایان برسد.",sections:`
<h2>۱. مسئله جست‌وجو</h2><p>فرض کن فهرستی از نمره‌ها داری و می‌خواهی بفهمی عدد ۸۵ در آن وجود دارد یا خیر. Linear Search از نخستین عضو شروع می‌کند و تا پیدا شدن مقدار یا پایان فهرست پیش می‌رود.</p>
<h2>۲. پیاده‌سازی با حلقه</h2><pre><code>numbers = [12, 7, 25, 85, 31]
target = 85
found = False

for number in numbers:
    if number == target:
        found = True
        break

print(found)</code></pre><p>خروجی True است. هر عضو با target مقایسه می‌شود. وقتی مقدار پیدا شد، found برابر True شده و break حلقه را پایان می‌دهد.</p>
<h2>۳. بازگرداندن اندیس</h2><pre><code>def linear_search(items, target):
    for index in range(len(items)):
        if items[index] == target:
            return index
    return -1

data = [4, 9, 2, 9]
print(linear_search(data, 2))
print(linear_search(data, 7))</code></pre><p>خروجی ۲ و سپس ۱- است. اندیس از صفر آغاز می‌شود. اگر مقدار پیدا نشود، تابع -1 می‌دهد؛ این قرارداد را در برنامه خود روشن نگه دار.</p>
<h2>۴. نسخه ساده‌تر با enumerate</h2><pre><code>def find_item(items, target):
    for index, value in enumerate(items):
        if value == target:
            return index
    return -1</code></pre><p><code>enumerate()</code> هم اندیس و هم مقدار هر عضو را می‌دهد. این روش از مدیریت دستی range و اندیس خواناتر است.</p>
<h2>۵. تحلیل پیچیدگی</h2><ul><li>بهترین حالت: هدف در نخستین خانه باشد؛ یک مقایسه، O(1).</li><li>بدترین حالت: هدف در آخر باشد یا وجود نداشته باشد؛ n مقایسه، O(n).</li><li>حافظه اضافی: در نسخه معمولی O(1).</li></ul><p>جست‌وجوی خطی روی فهرست مرتب یا نامرتب کار می‌کند. برای داده بزرگ و مرتب، الگوریتم‌های دیگری مانند Binary Search می‌توانند مناسب‌تر باشند؛ آن‌ها را بعداً جداگانه می‌آموزیم.</p>
<h2>۶. شبه‌کد و فلوچارت</h2><pre><code>START
 INPUT target
 FOR each item in list
   IF item = target
     RETURN current index
   END IF
 END FOR
 RETURN -1
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Set index = 0</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">More items?</div><div class="flow-arrow">No → Return -1 / END</div><div class="flow-node flow-decision">Current item = target?</div><div class="flow-arrow">Yes → Return index / END</div><div class="flow-node">No → Next index → Repeat</div></div>
<h2>۷. پروژه اول: یافتن شاگرد</h2><pre><code>students = ["Karim", "Sara", "Omid", "Lina"]

def find_student(names, target):
    for index, name in enumerate(names):
        if name.lower() == target.lower():
            return index
    return -1

position = find_student(students, "sara")
if position == -1:
    print("Student not found")
else:
    print("Found at index:", position)</code></pre><p>lower مقایسه را نسبت به بزرگی و کوچکی حروف انگلیسی مستقل می‌کند. خروجی اندیس ۱ است.</p>
<h2>۸. پروژه دوم: شمارش تعداد تکرار هدف</h2><pre><code>def count_matches(items, target):
    count = 0
    for item in items:
        if item == target:
            count += 1
    return count

print(count_matches([2, 5, 2, 7, 2], 2))</code></pre><p>خروجی ۳ است. برخلاف جست‌وجوی اول، این تابع پس از یافتن نخستین مورد متوقف نمی‌شود؛ همه عناصر را می‌سنجد.</p>
<h2>۹. تمرین‌ها</h2><ol><li>عدد ۱۰ را در یک List پیدا کن.</li><li>تابع جست‌وجو را طوری بنویس که اندیس را برگرداند.</li><li>اگر هدف وجود نداشت -1 برگردان.</li><li>نام را بدون حساسیت به حروف جست‌وجو کن.</li><li>تعداد تکرار یک عدد را بشمار.</li><li>تعداد مقایسه‌ها را نیز در تابع ثبت کن.</li><li>جست‌وجو را برای List خالی آزمایش کن.</li><li>بهترین و بدترین حالت را با مثال توضیح بده.</li></ol><h2>۱۰. خطاهای رایج</h2><ul><li>دسترسی به items[index] پس از تمام‌شدن محدوده.</li><li>برگرداندن اندیس اشتباه به‌جای مقدار.</li><li>فراموش‌کردن مقدار «پیدا نشد».</li><li>استفاده از break وقتی لازم است تمام موارد تکراری شمرده شوند.</li></ul>`,quiz:[["جست‌وجوی خطی چگونه کار می‌کند؟",["نیمه‌کردن پی‌درپی فهرست","بررسی عضو به عضو","مرتب‌سازی اجباری"],1],["پیچیدگی بدترین حالت چیست؟",["O(1)","O(n)","O(n²)"],1],["اندیس نخستین عضو List چیست؟",["0","1","-1"],0],["enumerate چه می‌دهد؟",["فقط مقدار","اندیس و مقدار","فقط طول"],1],["برای یافتن همه تکرارها چه باید کرد؟",["پس از اولین مورد توقف","تمام فهرست را بررسی کن","فهرست را پاک کن"],1]]},
 40:{title:"درس چهلم: شمارش و محاسبه مجموع با حلقه",lead:"با الگوی شمارنده و انباشته‌ساز می‌توان تعداد اعضا، مجموع، میانگین و آمار ساده داده‌ها را محاسبه کرد.",sections:`
<h2>۱. شمارنده (Counter)</h2><p>شمارنده متغیری است که تعداد رخدادها را نگه می‌دارد. معمولاً از صفر آغاز می‌شود و هنگام رخداد شرط، یک واحد افزایش می‌یابد.</p><pre><code>numbers = [3, 8, 5, 8, 2]
count = 0
for number in numbers:
    if number == 8:
        count += 1
print(count)</code></pre><p>خروجی ۲ است. count فقط زمانی افزایش می‌یابد که عضو برابر ۸ باشد.</p>
<h2>۲. انباشته‌ساز (Accumulator)</h2><p>انباشته‌ساز نتیجه‌ای مانند مجموع را مرحله‌به‌مرحله نگه می‌دارد. برای مجموع عددها معمولاً با صفر آغاز می‌شود.</p><pre><code>numbers = [4, 6, 10]
total = 0
for number in numbers:
    total += number
print(total)</code></pre><p>خروجی ۲۰ است. هر بار مقدار عضو به total افزوده می‌شود.</p>
<h2>۳. میانگین و فهرست خالی</h2><pre><code>def average(numbers):
    if len(numbers) == 0:
        return None
    total = 0
    for number in numbers:
        total += number
    return total / len(numbers)

print(average([70, 80, 90]))
print(average([]))</code></pre><p>خروجی ۸۰ و سپس None است. پیش از تقسیم، خالی‌بودن فهرست بررسی شده تا ZeroDivisionError رخ ندهد.</p>
<h2>۴. شمارش بر اساس شرط</h2><pre><code>scores = [45, 80, 67, 92, 70]
passed = 0
for score in scores:
    if score >= 70:
        passed += 1
print("Passed:", passed)</code></pre><p>خروجی Passed: 3 است. شرط قبولی را می‌توان تغییر داد؛ مهم آن است که شرط واضح باشد.</p>
<h2>۵. الگوریتم و شبه‌کد</h2><pre><code>START
 SET total = 0
 SET count = 0
 FOR each value in values
   total = total + value
   count = count + 1
 END FOR
 IF count > 0
   DISPLAY total / count
 ELSE
   DISPLAY "No data"
 END IF
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START / total=0, count=0</div><div class="flow-arrow">↓</div><div class="flow-node">Read next value; add to total; increase count</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">More values?</div><div class="flow-arrow">Yes → Repeat</div><div class="flow-node flow-decision">count > 0?</div><div class="flow-arrow">Yes → Display average</div><div class="flow-node">No → Display no data → END</div></div>
<h2>۶. پروژه اول: گزارش نمرات</h2><pre><code>scores = [78, 91, 64, 85, 70]
total = 0
passed = 0
for score in scores:
    total += score
    if score >= 70:
        passed += 1

if len(scores) > 0:
    avg = total / len(scores)
    print("Average:", avg)
    print("Passed:", passed)
    print("Not passed:", len(scores) - passed)</code></pre><p>مجموع و تعداد قبولی‌ها در یک پیمایش محاسبه می‌شوند. سپس میانگین و تعداد افراد دیگر به دست می‌آید.</p>
<h2>۷. پروژه دوم: آمار خریدها</h2><pre><code>purchases = [120, 45, 80, 200, 55]
total = 0
largest = None
for price in purchases:
    total += price
    if largest is None or price > largest:
        largest = price

print("Total:", total)
print("Largest purchase:", largest)
print("Count:", len(purchases))</code></pre><p>total مجموع هزینه‌هاست؛ largest بزرگ‌ترین خرید را نگه می‌دارد. مقدار اولیه None باعث می‌شود فهرست خالی نیز بدون مقایسه نامعتبر مدیریت شود.</p>
<h2>۸. تمرین‌ها</h2><ol><li>تعداد اعضای مثبت List را بشمار.</li><li>مجموع عددهای زوج را حساب کن.</li><li>میانگین نمره‌ها را محاسبه کن.</li><li>تعداد نمره‌های بالاتر از ۸۰ را بشمار.</li><li>کمترین و بیشترین عدد را پیدا کن.</li><li>فهرست خالی را برای تمام توابع آزمایش کن.</li><li>گزارش تعداد خریدها و مجموع آن‌ها را بساز.</li><li>در یک پیمایش، تعداد، مجموع و بیشترین مقدار را محاسبه کن.</li></ol><h2>۹. خطاهای رایج</h2><ul><li>آغاز مجموع با عدد نادرست.</li><li>فراموش‌کردن افزایش شمارنده.</li><li>تقسیم بر تعداد صفر.</li><li>استفاده از مقدار اولیه نامناسب برای بیشترین یا کمترین مقدار.</li><li>تغییر متغیر انباشته‌ساز در جای نادرست حلقه.</li></ul>`,quiz:[["شمارنده معمولاً برای چه استفاده می‌شود؟",["نگهداری تعداد رخدادها","نگهداری متن","ساخت تابع"],0],["انباشته‌ساز مجموع معمولاً با چه مقداری آغاز می‌شود؟",["0","1","None همیشه"],0],["چرا پیش از میانگین فهرست خالی را بررسی می‌کنیم؟",["جلوگیری از تقسیم بر صفر","افزایش سرعت اینترنت","مرتب‌سازی"],0],["کدام عمل شمارنده را یک واحد افزایش می‌دهد؟",["count += 1","count = 0","count -= 5"],0],["برای بیشترین مقدار با فهرست خالی چه راهی مناسب است؟",["فرض عدد دلخواه","استفاده از None و بررسی","دسترسی به عضو اول"],1]]}
 };
 const previous=window.openLesson;
 window.openLesson=function(number){
  const lesson=lessons[number];
  if(!lesson)return previous(number);
  if(number>state.unlocked){toast("ابتدا درس‌های قبلی را تکمیل کن.");return;}
  showPage("lesson");
  const quiz=lesson.quiz.map((q,i)=>'<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((v,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+v+'</label>').join("")+'</div>').join("");
  $("#lessonContent").innerHTML='<section class="lesson-reading"><span class="eyebrow">توابع و الگوریتم‌ها · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>هدف یادگیری:</b> مثال‌ها را اجرا کن، کدها را تغییر بده و دو پروژه را خودت از نو بنویس. زمان پیشنهادی: ۶۰ تا ۹۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ حد نصاب قبولی ۸۰ از ۱۰۰ است.</p><form>'+quiz+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>تکمیل درس</h2><p>پس از حل تمرین‌ها و اجرای پروژه‌ها، آزمون را با حداقل ۸۰ امتیاز بگذران.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button></div></section>';
  let passed=false;
  $("#submitDetailedQuiz").onclick=async()=>{
   let score=0,answered=0;
   lesson.quiz.forEach((q,i)=>{const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}});
   if(answered!==5){$("#detailedQuizResult").textContent="لطفاً به هر پنج پرسش پاسخ بده.";passed=false;$("#completeDetailedLesson").disabled=true;return;}
   passed=score>= 80;$("#detailedQuizResult").textContent="نمره: "+score+" از ۱۰۰. "+(passed?"آزمون را قبول شدی.":"درس را مرور کن و دوباره تلاش کن.");
   if(backendOnline&&backendStudentId){try{await apiRequest("/api/students/"+backendStudentId+"/quiz",{method:"POST",body:JSON.stringify({lesson_id:number,score})});}catch(e){toast("نمره بررسی شد؛ ذخیره در پایگاه داده انجام نشد.");}}
   $("#completeDetailedLesson").disabled=!passed;
  };
  $("#completeDetailedLesson").onclick=()=>{if(!passed)return;if(!state.done.includes(number))state.done.push(number);state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));save();renderLessons();toast("درس "+fa(number)+" تکمیل شد.");showPage("courses");};
 };
})();
