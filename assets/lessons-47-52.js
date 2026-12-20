/* Python curriculum lessons 47–52 — detailed Dari edition */
(function(){
const lessons={
47:{title:'درس چهل‌وهفتم: finally، raise و مدیریت کامل جریان خطا',lead:'در این درس یاد می‌گیری پس از موفقیت یا شکست، کارهای پایانی را انجام بدهی، خطا را آگاهانه ایجاد کنی و مسیر انتقال استثنا را در توابع بشناسی.',sections:`
<h2>۱. یادآوری چرخه مدیریت استثنا</h2><p>وقتی Python به خطایی برسد که مدیریت نشده باشد، اجرای عادی برنامه متوقف می‌شود و اطلاعاتی درباره نوع خطا و محل رخداد نمایش داده می‌شود. با try/except می‌توانیم برای خطاهای قابل پیش‌بینی پاسخ مناسب بنویسیم. اما گاهی یک کار باید در هر حالت انجام شود؛ چه عملیات موفق باشد و چه خطا رخ بدهد. برای چنین کاری از finally استفاده می‌کنیم.</p>
<h2>۲. بلوک finally</h2><pre><code>try:
    number = int(input("Enter an integer: "))
    result = 100 / number
    print("Result:", result)
except ValueError:
    print("The input was not an integer.")
except ZeroDivisionError:
    print("Zero cannot be a divisor.")
finally:
    print("The calculation attempt has ended.")</code></pre><p>کد داخل try اجرا می‌شود. اگر ورودی غیرعددی باشد ValueError رخ می‌دهد؛ اگر صفر باشد ZeroDivisionError رخ می‌دهد. finally در هر دو حالت و نیز وقتی هیچ خطایی رخ ندهد اجرا می‌شود. این ویژگی آن را برای آزادسازی منابع یا نمایش پیام پایان مناسب می‌سازد.</p>
<h2>۳. ترتیب اجرای بخش‌ها</h2><pre><code>try:
    print("A: start")
    value = int("25")
except ValueError:
    print("B: error")
else:
    print("C: success", value)
finally:
    print("D: always")</code></pre><p>خروجی به ترتیب A، سپس C و در پایان D است. چون تبدیل موفق شد، except اجرا نمی‌شود؛ else فقط در نبود استثنا اجرا می‌شود؛ finally در پایان اجرا می‌شود. اگر متن "hello" را به int بدهی، به‌جای C، پیام B نمایش داده می‌شود و سپس D.</p>
<h2>۴. دستور raise برای ایجاد آگاهانه خطا</h2><p>گاهی ورودی از نظر نوع درست است، اما از نظر قانون برنامه پذیرفتنی نیست؛ مثلاً سن منفی یا تعداد کالا صفر باشد. می‌توانیم با raise یک استثنا ایجاد کنیم تا کد فراخواننده متوجه وضعیت نامعتبر شود.</p><pre><code>def calculate_discount(price):
    if price < 0:
        raise ValueError("Price cannot be negative.")
    return price * 0.10

print(calculate_discount(200))</code></pre><p>قیمت ۲۰۰ پذیرفته می‌شود و نتیجه ۲۰ است. اگر مقدار منفی بفرستی، raise اجرای تابع را در همان نقطه متوقف می‌کند و ValueError را به فراخواننده می‌فرستد. متن داخل پرانتز توضیح خطاست.</p>
<h2>۵. raise و مدیریت خطا در محل فراخوانی</h2><pre><code>def get_percentage(value):
    if not 0 <= value <= 100:
        raise ValueError("Percentage must be from 0 to 100.")
    return value

try:
    score = get_percentage(125)
    print("Accepted:", score)
except ValueError as error:
    print("Invalid score:", error)</code></pre><p>تابع فقط قانون خود را بررسی می‌کند و خطا را اعلام می‌کند. بخش بیرونی تصمیم می‌گیرد چگونه به کاربر پیام بدهد. این جداسازی باعث می‌شود تابع در برنامه‌های مختلف قابل استفاده باشد.</p>
<h2>۶. انتقال استثنا میان توابع</h2><pre><code>def convert(text):
    return int(text)

def load_score(text):
    score = convert(text)
    if score < 0 or score > 100:
        raise ValueError("Score out of range.")
    return score

try:
    print(load_score("85"))
except ValueError as error:
    print("Could not load score:", error)</code></pre><p>اگر convert نتواند متن را به عدد تبدیل کند، استثنا از convert به load_score و سپس به try بیرونی منتقل می‌شود. اگر هیچ بخش مناسبی آن را نگیرد، برنامه با خطای مدیریت‌نشده متوقف می‌شود. لازم نیست در هر تابع همان خطا را دوباره بگیری؛ فقط جایی آن را مدیریت کن که واقعاً می‌دانی چه واکنشی مناسب است.</p>
<h2>۷. پاک‌سازی و آزادسازی منابع</h2><p>فایل‌ها، اتصال‌های شبکه و منابع دیگر باید پس از استفاده درست بسته یا آزاد شوند. در درس فایل‌ها می‌آموزی که with معمولاً راه ساده‌تر و مطمئن‌تری برای فایل است؛ اما finally مفهوم عمومی پاک‌سازی را روشن می‌کند.</p><pre><code>resource_open = False
try:
    print("Preparing a resource...")
    resource_open = True
    print("Working with the resource...")
finally:
    if resource_open:
        print("Releasing the resource...")</code></pre><p>این مثال فقط مفهوم را شبیه‌سازی می‌کند و منبع واقعی سیستم را باز نمی‌کند. در برنامه واقعی بهتر است برای فایل از with استفاده کنی تا بسته‌شدن فایل خودکار مدیریت شود.</p>
<h2>۸. الگوریتم و فلوچارت</h2><p>مسئله: درصد را دریافت کن، بازه آن را اعتبارسنجی کن و در پایان پیام پایان عملیات را نشان بده.</p><pre><code>START
INPUT percentage
TRY
    CONVERT percentage TO number
    IF number < 0 OR number > 100
        RAISE ValueError
    DISPLAY accepted percentage
EXCEPT ValueError
    DISPLAY invalid percentage
FINALLY
    DISPLAY operation finished
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Read percentage</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Valid number and range?</div><div class="flow-arrow">Yes → Show accepted value</div><div class="flow-arrow">No → Raise / catch ValueError</div><div class="flow-node">finally: show finish message</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۹. پروژه اول: اعتبارسنج نمره</h2><pre><code>def validate_score(raw_value):
    try:
        score = float(raw_value)
        if not 0 <= score <= 100:
            raise ValueError("Score must be between 0 and 100.")
        return score
    finally:
        print("Validation attempt completed.")

try:
    entered = input("Enter a score: ")
    accepted = validate_score(entered)
    print("Saved score:", accepted)
except ValueError as error:
    print("Cannot save:", error)</code></pre><p>تابع مقدار ورودی را تبدیل می‌کند، بازه را بررسی می‌کند و در صورت نامعتبر بودن raise می‌کند. finally پیام پایان بررسی را نمایش می‌دهد. try بیرونی خطا را می‌گیرد. نکته مهم: finally در این مثال حتی هنگام خطا نیز اجرا می‌شود. آزمایش‌ها: ۷۵، صفر، ۱۰۰، ۱۰۱ و متن abc.</p>
<h2>۱۰. پروژه دوم: محاسبه‌گر با قانون‌های روشن</h2><pre><code>def divide(first, second):
    if second == 0:
        raise ZeroDivisionError("The second number cannot be zero.")
    return first / second

def read_number(prompt):
    raw = input(prompt)
    return float(raw)

try:
    a = read_number("First number: ")
    b = read_number("Second number: ")
    print("Answer:", divide(a, b))
except ValueError as error:
    print("Enter numeric values:", error)
except ZeroDivisionError as error:
    print("Calculation rule:", error)
finally:
    print("Calculator session finished.")</code></pre><p>هر تابع مسئولیت جدا دارد: read_number تبدیل ورودی را انجام می‌دهد و divide قانون تقسیم را بررسی می‌کند. بخش اصلی خطاها را مدیریت می‌کند. پروژه را با ورودی عددی، متن و مقسوم‌علیه صفر امتحان کن؛ سپس قابلیت جمع و تفریق را اضافه کن.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>برنامه‌ای بساز که در هر حالت پیام پایان را با finally نمایش دهد.</li><li>تابعی بنویس که عدد منفی را با raise ValueError رد کند.</li><li>یک خطا را در تابع داخلی ایجاد و در تابع اصلی مدیریت کن.</li><li>تفاوت else و finally را با یک آزمایش توضیح بده.</li><li>تابع validate_age بنویس که مقدار خارج از بازه منطقی را رد کند.</li><li>برای تقسیم، خطای صفر را با پیام روشن مدیریت کن.</li><li>نشان بده اگر استثنا گرفته نشود چه اتفاقی می‌افتد؛ فقط در محیط تمرین.</li><li>در پروژه دوم، سه عمل ریاضی دیگر اضافه کن.</li></ol>
<h2>۱۲. اشتباه‌های رایج و جمع‌بندی</h2><ul><li>فکر کردن به اینکه finally فقط هنگام خطا اجرا می‌شود؛ در واقع در پایان مسیر عادی نیز اجرا می‌شود.</li><li>استفاده از raise برای کنترل عادی جریان برنامه، در حالی که شرط ساده کافی است.</li><li>گرفتن خطا در تابعی که نمی‌داند چگونه آن را اصلاح یا گزارش کند.</li><li>نوشتن پیام خطا بدون توضیح اینکه چه مقدار یا قانونی نامعتبر بوده است.</li><li>قرار دادن کدهای زیاد و نامرتبط در یک try که پیدا کردن محل خطا را دشوار می‌کند.</li></ul><p>به خاطر بسپار: raise خطا را ایجاد یا دوباره ارسال می‌کند؛ except آن را مدیریت می‌کند؛ else در نبود خطا اجرا می‌شود؛ finally برای کار پایانی است. در درس بعدی کلاس استثنای اختصاصی می‌سازیم.</p>
`,quiz:[['finally چه زمانی اجرا می‌شود؟',['در پایان مسیر try، چه خطا باشد چه نباشد','فقط هنگام خطا','فقط در حلقه'],0],['raise چه کاری می‌کند؟',['یک استثنا ایجاد یا دوباره ارسال می‌کند','فایل را حذف می‌کند','متغیر را چاپ می‌کند'],0],['اگر تابع داخلی خطا بدهد و نگیرد چه می‌شود؟',['ممکن است به فراخواننده منتقل شود','همیشه ناپدید می‌شود','به صفر تبدیل می‌شود'],0],['else در try چه زمانی اجرا می‌شود؟',['وقتی خطایی رخ ندهد','همیشه قبل از except','فقط با raise'],0],['بهترین محل مدیریت خطا کجاست؟',['جایی که واکنش مناسب را می‌شناسیم','در همه خطوط بدون دلیل','هیچ‌وقت'],0]]},
48:{title:'درس چهل‌وهشتم: ساخت استثناهای اختصاصی و اعتبارسنجی حرفه‌ای',lead:'برای قانون‌های ویژه برنامه خودت، نوع خطای روشن و قابل فهم تعریف کن؛ سپس ورودی‌ها را مرحله‌به‌مرحله اعتبارسنجی کن.',sections:`
<h2>۱. چرا استثنای اختصاصی؟</h2><p>ValueError یک خطای عمومی برای مقدار نامناسب است. اما در سیستم کتابخانه آموزشی، ممکن است بخواهیم خطاهای مشخصی مانند StudentNotFoundError یا InvalidStudentIdError داشته باشیم. نام اختصاصی باعث می‌شود کد خواناتر شود و بخش مدیریت بتواند هر وضعیت را جداگانه تشخیص بدهد.</p>
<h2>۲. ساخت کلاس خطای اختصاصی</h2><pre><code>class InvalidScoreError(Exception):
    pass

def validate_score(score):
    if not 0 <= score <= 100:
        raise InvalidScoreError("Score must be from 0 to 100.")
    return score

print(validate_score(88))</code></pre><p>کلاس با class ساخته می‌شود و از Exception ارث می‌برد. pass یعنی فعلاً بدنه اضافی نداریم. تابع اگر مقدار بیرون از بازه باشد، خطای خودمان را ایجاد می‌کند. ارث‌بری از Exception به Python می‌فهماند که این کلاس یک نوع استثنا است.</p>
<h2>۳. گرفتن خطای اختصاصی</h2><pre><code>try:
    result = validate_score(130)
    print(result)
except InvalidScoreError as error:
    print("Score problem:", error)</code></pre><p>فقط خطای InvalidScoreError گرفته می‌شود. این کار بهتر از گرفتن همه خطاها است؛ چون خطاهای برنامه‌نویسی غیرمنتظره پنهان نمی‌شوند.</p>
<h2>۴. چند نوع خطای اختصاصی</h2><pre><code>class InvalidStudentIdError(Exception):
    pass

class StudentNotFoundError(Exception):
    pass

def find_student(student_id, students):
    if student_id < 101:
        raise InvalidStudentIdError("ID must start from 101.")
    if student_id not in students:
        raise StudentNotFoundError("Student does not exist.")
    return students[student_id]

students = {101: "Amina", 102: "Farid"}

try:
    print(find_student(105, students))
except InvalidStudentIdError as error:
    print("ID format problem:", error)
except StudentNotFoundError as error:
    print("Search problem:", error)</code></pre><p>دو وضعیت متفاوت داریم: شناسه از نظر قانون نامعتبر است یا شناسه معتبر است ولی در داده‌ها پیدا نمی‌شود. تفکیک این دو، پیام دقیق‌تری به کاربر می‌دهد. در پروژه واقعی شناسه باید از ورودی تبدیل و بررسی شود.</p>
<h2>۵. افزودن اطلاعات به استثنا</h2><pre><code>class InsufficientBalanceError(Exception):
    def __init__(self, balance, requested):
        self.balance = balance
        self.requested = requested
        message = f"Balance {balance} is less than {requested}."
        super().__init__(message)

try:
    raise InsufficientBalanceError(50, 80)
except InsufficientBalanceError as error:
    print(error)
    print("Current:", error.balance)
    print("Requested:", error.requested)</code></pre><p>متد __init__ هنگام ساخت شیء اجرا می‌شود. self.balance و self.requested اطلاعات خطا را نگه می‌دارند. super().__init__(message) پیام را به کلاس پایه Exception می‌فرستد تا نمایش استاندارد خطا درست کار کند. f-string مقدارها را داخل متن قرار می‌دهد.</p>
<h2>۶. اعتبارسنجی چندمرحله‌ای</h2><p>اعتبارسنجی را به مراحل جدا تقسیم کن: نوع داده، خالی نبودن، قالب، و محدوده. برای مثال نام دانشجو باید متن غیرخالی باشد و شناسه باید عدد صحیح در محدوده تعریف‌شده باشد. هر تابع اعتبارسنجی یک مسئولیت روشن داشته باشد.</p><pre><code>def validate_name(name):
    if not isinstance(name, str):
        raise TypeError("Name must be text.")
    cleaned = name.strip()
    if not cleaned:
        raise ValueError("Name cannot be empty.")
    return cleaned

def validate_id(student_id):
    if not isinstance(student_id, int):
        raise TypeError("ID must be an integer.")
    if student_id < 101:
        raise ValueError("ID must be 101 or greater.")
    return student_id</code></pre><p>isinstance نوع داده را بررسی می‌کند. strip فاصله‌های ابتدا و انتهای متن را حذف می‌کند. not cleaned یعنی متن پس از حذف فاصله خالی است. تابع در صورت معتبر بودن مقدار پاک‌سازی‌شده را برمی‌گرداند.</p>
<h2>۷. مستندسازی خطاها</h2><p>در docstring تابع توضیح بده چه ورودی‌ای می‌پذیرد و چه خطاهایی ممکن است ایجاد کند. این کار برای هم‌تیمی‌ها و برای خودت در آینده مفید است.</p><pre><code>def validate_age(age):
    """Return age if it is valid; raise TypeError or ValueError otherwise."""
    if not isinstance(age, int):
        raise TypeError("Age must be an integer.")
    if age < 0 or age > 120:
        raise ValueError("Age is outside the accepted range.")
    return age</code></pre>
<h2>۸. الگوریتم و فلوچارت</h2><pre><code>START
READ student ID
CHECK data type
IF type is not integer
    RAISE TypeError
ELSE IF ID is below 101
    RAISE InvalidStudentIdError
ELSE IF ID is absent
    RAISE StudentNotFoundError
ELSE
    DISPLAY student
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Read ID</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Integer?</div><div class="flow-arrow">No → TypeError</div><div class="flow-node flow-decision">ID ≥ 101?</div><div class="flow-arrow">No → InvalidStudentIdError</div><div class="flow-node flow-decision">Found?</div><div class="flow-arrow">No → StudentNotFoundError</div><div class="flow-node">Display student → END</div></div>
<h2>۹. پروژه اول: اعتبارسنج پرونده دانشجو</h2><pre><code>class InvalidStudentIdError(Exception):
    pass

class InvalidStudentNameError(Exception):
    pass

def create_student(student_id, name):
    if not isinstance(student_id, int) or student_id < 101:
        raise InvalidStudentIdError("Student ID must be an integer >= 101.")
    if not isinstance(name, str) or not name.strip():
        raise InvalidStudentNameError("Student name is required.")
    return {"id": student_id, "name": name.strip()}

try:
    student = create_student(101, "  Karim  ")
    print(student)
except InvalidStudentIdError as error:
    print("ID:", error)
except InvalidStudentNameError as error:
    print("Name:", error)</code></pre><p>خروجی یک دیکشنری با شناسه ۱۰۱ و نام بدون فاصله اضافی است. مقدارهای ۱۰۰، متن به‌جای شناسه، نام خالی و نامی که فقط فاصله دارد را آزمایش کن. سپس فیلد ایمیل را اضافه کن و قانون ساده غیرخالی بودن را بررسی کن.</p>
<h2>۱۰. پروژه دوم: جست‌وجوی امن دانشجو</h2><pre><code>class StudentNotFoundError(Exception):
    pass

def search_student(student_id, records):
    if student_id not in records:
        raise StudentNotFoundError(f"No student with ID {student_id}.")
    return records[student_id]

records = {101: "Amina", 102: "Farid", 103: "Laila"}

try:
    wanted = int(input("Student ID: "))
    print("Found:", search_student(wanted, records))
except ValueError:
    print("ID must contain digits.")
except StudentNotFoundError as error:
    print("Search failed:", error)</code></pre><p>این برنامه دو خطای جدا را مدیریت می‌کند: ورودی غیرعددی و شناسه پیدا‌نشدنی. توسعه بده تا جست‌وجو نسبت به شناسه‌های بزرگ‌تر نیز کار کند و پیام مناسب نمایش دهد. داده‌ها فعلاً در حافظه هستند و با بسته‌شدن برنامه از بین می‌روند.</p>
<h2>۱۱. تمرین‌ها</h2><ol><li>کلاس InvalidEmailError را تعریف کن.</li><li>تابع اعتبارسنج نمره را طوری تغییر بده که خطای اختصاصی بدهد.</li><li>دو نوع خطا برای شناسه نامعتبر و دانشجوی پیدا‌نشدنی بساز.</li><li>کلاسی بساز که مقدار نامعتبر را همراه مقدار ورودی در خود نگه دارد.</li><li>با isinstance نوع نام و شناسه را بررسی کن.</li><li>تفاوت TypeError و ValueError را با مثال توضیح بده.</li><li>برای تابع اعتبارسنجی docstring بنویس.</li><li>فلوچارت جست‌وجوی دانشجو را روی کاغذ رسم کن.</li></ol>
<h2>۱۲. اشتباه‌های رایج و جمع‌بندی</h2><ul><li>فراموش‌کردن ارث‌بری از Exception.</li><li>نوشتن نام خطای اختصاصی بدون پسوند متداول Error؛ این پسوند الزام فنی نیست اما قرارداد خوانایی است.</li><li>گرفتن Exception عمومی و پنهان‌کردن خطاهای دیگر.</li><li>استفاده از پیام مبهم مانند «مشکل رخ داد» بدون علت.</li><li>اعتبارسنجی فقط در رابط کاربر؛ منطق اصلی نیز باید ورودی را بررسی کند.</li></ul><p>استثنای اختصاصی برای وضعیت‌های معنادار برنامه است. آن را وقتی بساز که نوع خطا برای منطق برنامه اهمیت دارد؛ برای هر شرط ساده یک کلاس جدید نساز.</p>
`,quiz:[['برای ساخت استثنای اختصاصی از چه کلاسی ارث می‌بریم؟',['Exception','str','list'],0],['pass در کلاس خالی چه معنایی دارد؟',['بدنه را فعلاً خالی نگه می‌دارد','برنامه را می‌بندد','خطا را می‌گیرد'],0],['isinstance برای چیست؟',['بررسی نوع شیء','حذف فاصله متن','ذخیره فایل'],0],['super().__init__ در کلاس خطا چه کاربردی دارد؟',['آماده‌سازی پیام پایه استثنا','اجرای حلقه','ساخت فایل'],0],['چرا خطاهای اختصاصی مفیدند؟',['وضعیت‌های ویژه را دقیق تشخیص می‌دهند','همه خطاها را حذف می‌کنند','سرعت اینترنت را زیاد می‌کنند'],0]]},
49:{title:'درس چهل‌ونهم: مفهوم فایل، حالت‌های بازکردن و مدیریت امن',lead:'فایل‌ها داده را پس از بسته‌شدن برنامه نگه می‌دارند. در این درس مسیر فایل، encoding، حالت‌های بازکردن و مدیریت درست فایل را می‌آموزی.',sections:`
<h2>۱. فایل و ذخیره‌سازی پایدار</h2><p>متغیرها و فهرست‌های معمولی در حافظه برنامه نگهداری می‌شوند؛ با پایان برنامه معمولاً از بین می‌روند. فایل روی دیسک ذخیره می‌شود و می‌توان در اجرای بعدی دوباره آن را خواند. برای نمونه یادداشت، تنظیمات، گزارش، فهرست دانشجویان و داده تمرین می‌توانند در فایل باشند.</p>
<h2>۲. تابع open</h2><pre><code>file = open("notes.txt", "w", encoding="utf-8")
file.write("Learning Python")
file.close()</code></pre><p>open فایل را باز می‌کند. آرگومان اول مسیر و نام فایل است؛ آرگومان دوم حالت بازکردن است. encoding="utf-8" کمک می‌کند متن فارسی و انگلیسی درست رمزگذاری شود. write متن را می‌نویسد و close فایل را می‌بندد. در حالت w اگر فایل موجود باشد محتوای قبلی آن جایگزین می‌شود؛ پس در فایل مهم با احتیاط از آن استفاده کن.</p>
<h2>۳. حالت‌های اصلی فایل</h2><ul><li><code>r</code>: خواندن فایل موجود؛ اگر وجود نداشته باشد خطا می‌دهد.</li><li><code>w</code>: نوشتن از ابتدا؛ فایل جدید می‌سازد یا محتوای فایل موجود را جایگزین می‌کند.</li><li><code>a</code>: افزودن در انتهای فایل؛ محتوای قبلی را حفظ می‌کند.</li><li><code>x</code>: ساخت فایل تازه؛ اگر فایل از قبل باشد خطا می‌دهد.</li><li><code>b</code>: حالت باینری که همراه حالت‌هایی مانند rb یا wb می‌آید.</li><li><code>r+</code> و حالت‌های ترکیبی: خواندن و نوشتن؛ برای شروع لازم نیست بی‌دلیل استفاده شوند.</li></ul>
<h2>۴. نمونه حالت append</h2><pre><code>with open("study_log.txt", "a", encoding="utf-8") as file:
    file.write("Today I studied functions.\\n")
    file.write("I solved two exercises.\\n")</code></pre><p>حالت a متن را به پایان فایل اضافه می‌کند. علامت \n خط جدید می‌سازد. اگر این کد را چند بار اجرا کنی، هر بار دو خط دیگر به انتهای فایل افزوده می‌شود.</p>
<h2>۵. چرا with بهتر است؟</h2><pre><code>with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)</code></pre><p>با خروج از بلوک with فایل به‌صورت خودکار بسته می‌شود؛ حتی اگر هنگام اجرای بلوک خطایی رخ بدهد. این روش معمولاً از open و close دستی امن‌تر و خواناتر است. متغیر file فقط در بلوک استفاده می‌شود تا محدوده کار روشن باشد.</p>
<h2>۶. مسیر نسبی و مسیر مطلق</h2><p>مسیر نسبی نسبت به پوشه کاری فعلی تفسیر می‌شود؛ مانند data/notes.txt. مسیر مطلق از ریشه سیستم شروع می‌شود. مسیرهای ویندوز و لینوکس شکل متفاوتی دارند؛ برای پروژه‌های قابل انتقال، در درس pathlib روش مطمئن‌تری می‌آموزی. فایل‌های تمرین را در پوشه پروژه خودت نگه دار.</p>
<h2>۷. خطاهای رایج هنگام بازکردن فایل</h2><pre><code>try:
    with open("missing.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("The file does not exist.")
except PermissionError:
    print("The program has no permission to read it.")</code></pre><p>FileNotFoundError یعنی مسیر یا فایل پیدا نشده است. PermissionError یعنی دسترسی لازم وجود ندارد. خطاهای مربوط به فایل را مشخص بگیر و پیام راهنما بده. برای شروع، از فایل‌های آزمایشی خودت استفاده کن و فایل‌های سیستمی یا مهم را تغییر نده.</p>
<h2>۸. فایل متنی و فایل باینری</h2><p>فایل متنی با رمزگذاری مانند UTF-8 به متن تبدیل می‌شود. فایل باینری داده را به شکل بایت نگه می‌دارد؛ مانند بعضی تصویرها و فایل‌های فشرده. برای فایل متنی از حالت‌های معمولی و encoding استفاده کن. برای خواندن بایت‌ها از rb استفاده می‌شود؛ در این مرحله فقط تفاوت مفهومی را بشناس.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
SET file path
TRY
    OPEN file with UTF-8 in read mode
    READ content
    DISPLAY content
EXCEPT FileNotFoundError
    DISPLAY missing-file message
FINALLY
    COMPLETE file handling
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Open text file in read mode</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">File available?</div><div class="flow-arrow">Yes → Read and display</div><div class="flow-arrow">No → Show clear message</div><div class="flow-node">with closes file automatically</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۰. پروژه اول: دفترچه یادداشت ساده</h2><pre><code>def add_note():
    note = input("Write a note: ").strip()
    if not note:
        print("An empty note was not saved.")
        return
    with open("my_notes.txt", "a", encoding="utf-8") as file:
        file.write(note + "\\n")
    print("Note saved.")

add_note()</code></pre><p>strip فاصله‌های اطراف متن را حذف می‌کند. اگر متن خالی باشد تابع با return پایان می‌یابد. حالت a یادداشت تازه را حفظ می‌کند و به انتهای فایل می‌افزاید. برنامه را چند بار اجرا کن و سپس فایل را با ویرایشگر متن باز کن.</p>
<h2>۱۱. پروژه دوم: ساخت گزارش روزانه</h2><pre><code>from datetime import datetime

topic = input("What did you study? ").strip()
minutes = input("How many minutes? ").strip()

if topic and minutes.isdigit():
    stamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    with open("study_report.txt", "a", encoding="utf-8") as file:
        file.write(f"{stamp} | {topic} | {minutes} minutes\\n")
    print("Report entry saved.")
else:
    print("Enter a topic and a whole number of minutes.")</code></pre><p>datetime زمان فعلی را می‌دهد و strftime آن را به متن قالب‌بندی می‌کند. isdigit بررسی ساده می‌کند که متن از رقم‌ها ساخته شده باشد. این بررسی برای عدد صحیح مثبت ساده مناسب است؛ برای اعداد منفی یا اعشاری باید روش دیگری طراحی کنی.</p>
<h2>۱۲. تمرین‌ها و خطاهای رایج</h2><ol><li>فایلی با حالت w بساز و یک خط داخل آن بنویس.</li><li>همان فایل را با r بخوان.</li><li>با a خط تازه اضافه کن و بررسی کن خط قبلی باقی مانده باشد.</li><li>با x فایل تازه بساز و دوباره اجرا کن؛ خطای وجود فایل را مدیریت کن.</li><li>متن فارسی و انگلیسی را با UTF-8 ذخیره و دوباره بخوان.</li><li>تفاوت r، w و a را با مثال خودت توضیح بده.</li><li>یک مسیر اشتباه را آزمایش و FileNotFoundError را مدیریت کن.</li><li>نشان بده چرا with از فراموش‌کردن close جلوگیری می‌کند.</li></ol><ul><li>فراموش‌کردن encoding برای متن چندزبانه.</li><li>استفاده ناخواسته از w و پاک‌شدن محتوای قبلی.</li><li>فراموش‌کردن newline و چسبیدن چند رکورد به هم.</li><li>بازکردن فایل با r در حالی که وجود ندارد.</li><li>خواندن و نوشتن بیرون از بلوک with.</li></ul>
`,quiz:[['حالت r برای چیست؟',['خواندن فایل موجود','پاک‌کردن فایل','افزودن به انتها'],0],['حالت w چه اثری بر فایل موجود دارد؟',['محتوای قبلی را جایگزین می‌کند','همیشه فقط می‌خواند','فایل را قفل می‌کند'],0],['حالت a چه می‌کند؟',['به انتهای فایل اضافه می‌کند','محتوای قبلی را حذف می‌کند','فقط تصویر می‌خواند'],0],['مزیت with چیست؟',['بسته‌شدن خودکار فایل','افزایش سرعت اینترنت','تبدیل متن به عدد'],0],['UTF-8 چرا مهم است؟',['پشتیبانی درست از متن چندزبانه','ساخت حلقه','حذف خطاهای منطقی'],0]]},
50:{title:'درس پنجاهم: خواندن و نوشتن فایل‌های متنی',lead:'در این درس روش‌های خواندن کامل، خط‌به‌خط و نوشتن متن را یاد می‌گیری و یک دفترچه و فهرست کارها می‌سازی.',sections:`
<h2>۱. خواندن تمام محتوای فایل با read</h2><pre><code>with open("story.txt", "r", encoding="utf-8") as file:
    text = file.read()
    print(text)</code></pre><p>read تمام محتوای باقی‌مانده فایل را به شکل یک رشته برمی‌گرداند. اگر فایل بزرگ باشد، خواندن همه آن یک‌باره ممکن است حافظه زیادی مصرف کند؛ در چنین حالت‌ها خواندن خط‌به‌خط بهتر است.</p>
<h2>۲. خواندن یک خط با readline</h2><pre><code>with open("story.txt", "r", encoding="utf-8") as file:
    first_line = file.readline()
    second_line = file.readline()
    print("First:", first_line)
    print("Second:", second_line)</code></pre><p>هر بار readline خط بعدی را می‌خواند. اگر به پایان فایل برسد، رشته خالی برمی‌گرداند. معمولاً newline در انتهای خط نیز جزو متن خوانده‌شده است.</p>
<h2>۳. خواندن همه خط‌ها با readlines</h2><pre><code>with open("tasks.txt", "r", encoding="utf-8") as file:
    lines = file.readlines()

print(lines)
for line in lines:
    print(line.strip())</code></pre><p>readlines فهرستی از خط‌ها می‌سازد. strip در این مثال فاصله و newline اطراف هر خط را حذف می‌کند. برای فایل بسیار بزرگ، ساخت یک فهرست کامل ممکن است حافظه بیشتری مصرف کند.</p>
<h2>۴. پیمایش مستقیم فایل</h2><pre><code>with open("tasks.txt", "r", encoding="utf-8") as file:
    for line_number, line in enumerate(file, start=1):
        print(line_number, line.strip())</code></pre><p>می‌توان فایل را مستقیماً در حلقه پیمایش کرد؛ هر بار یک خط دریافت می‌شود. enumerate شماره خط را نیز می‌دهد. این روش برای پردازش فایل‌های طولانی مناسب‌تر از readlines است.</p>
<h2>۵. نوشتن با write</h2><pre><code>with open("message.txt", "w", encoding="utf-8") as file:
    file.write("Hello, Python!\\n")
    file.write("سلام، پایتون!\\n")</code></pre><p>write یک رشته را می‌نویسد و خودش خط جدید اضافه نمی‌کند. اگر می‌خواهی هر متن در خط جدا باشد، \n را خودت قرار بده. مقدار برگشتی write تعداد نویسه‌های نوشته‌شده است.</p>
<h2>۶. نوشتن چند رشته با writelines</h2><pre><code>lines = ["Functions\\n", "Files\\n", "CSV\\n"]
with open("topics.txt", "w", encoding="utf-8") as file:
    file.writelines(lines)</code></pre><p>writelines رشته‌های یک مجموعه قابل پیمایش را می‌نویسد، اما بین آن‌ها newline اضافه نمی‌کند. به همین دلیل در نمونه هر رشته از قبل \n دارد. این تفاوت را همیشه به خاطر بسپار.</p>
<h2>۷. افزودن به فایل و جلوگیری از ورودی خالی</h2><pre><code>task = input("New task: ").strip()
if task:
    with open("tasks.txt", "a", encoding="utf-8") as file:
        file.write(task + "\\n")
    print("Task added.")
else:
    print("Task cannot be empty.")</code></pre><p>ابتدا ورودی پاک‌سازی می‌شود؛ سپس اگر خالی نباشد به فایل افزوده می‌شود. این الگو برای ذخیره یادداشت و فهرست ساده مفید است.</p>
<h2>۸. شمارش خط‌ها و واژه‌ها</h2><pre><code>with open("story.txt", "r", encoding="utf-8") as file:
    lines = 0
    words = 0
    for line in file:
        lines += 1
        words += len(line.split())

print("Lines:", lines)
print("Words:", words)</code></pre><p>هر بار که حلقه یک خط می‌خواند شمارنده lines یک واحد زیاد می‌شود. split متن خط را به واژه‌ها تقسیم می‌کند و len تعداد واژه‌ها را می‌دهد. این شمارش ساده است؛ برای زبان‌های مختلف و نشانه‌گذاری پیچیده، تعریف واژه می‌تواند دشوارتر باشد.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
OPEN file in read mode
SET line_count = 0
FOR each line in file
    INCREASE line_count
    DISPLAY line
END FOR
DISPLAY line_count
CLOSE file automatically
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Open file with with</div><div class="flow-arrow">↓</div><div class="flow-node">Set counter = 0</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Another line?</div><div class="flow-arrow">Yes → Read, display, increment</div><div class="flow-arrow">No → Display total</div><div class="flow-node">Close automatically → END</div></div>
<h2>۱۰. پروژه اول: دفترچه یادداشت با نمایش یادداشت‌ها</h2><pre><code>def add_note():
    note = input("Note: ").strip()
    if not note:
        print("Empty note.")
        return
    with open("notes.txt", "a", encoding="utf-8") as file:
        file.write(note + "\\n")

def show_notes():
    try:
        with open("notes.txt", "r", encoding="utf-8") as file:
            for number, line in enumerate(file, start=1):
                print(number, "-", line.strip())
    except FileNotFoundError:
        print("No notes have been saved yet.")

add_note()
show_notes()</code></pre><p>برنامه یادداشت تازه را اضافه می‌کند و سپس همه یادداشت‌ها را شماره‌گذاری می‌کند. اگر فایل هنوز ساخته نشده باشد، پیام مناسب می‌دهد. توسعه: منوی ۱ برای افزودن، ۲ برای نمایش و ۳ برای خروج بساز.</p>
<h2>۱۱. پروژه دوم: فهرست کارهای روزانه</h2><pre><code>def add_task():
    title = input("Task title: ").strip()
    if title:
        with open("todo.txt", "a", encoding="utf-8") as file:
            file.write(title + "\\n")
        print("Saved.")

def list_tasks():
    try:
        with open("todo.txt", "r", encoding="utf-8") as file:
            tasks = [line.strip() for line in file if line.strip()]
        if not tasks:
            print("No tasks.")
        for index, task in enumerate(tasks, start=1):
            print(f"{index}. {task}")
    except FileNotFoundError:
        print("Task file not created yet.")

add_task()
list_tasks()</code></pre><p>این پروژه یک نسخه ابتدایی To-do List است. فهرست‌سازی با comprehension هر خط را پاک‌سازی می‌کند و خط خالی را کنار می‌گذارد. مرحله بعدی می‌تواند علامت انجام‌شدن کارها باشد؛ برای آن بهتر است قالب ذخیره‌سازی مشخص طراحی کنی.</p>
<h2>۱۲. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>یک فایل سه‌خطی بساز و با read بخوان.</li><li>فقط خط اول را با readline چاپ کن.</li><li>همه خط‌ها را با readlines در یک فهرست ذخیره کن.</li><li>فایل را با for پیمایش و شماره‌گذاری کن.</li><li>با write سه خط بنویس و newline را بررسی کن.</li><li>با writelines فهرست رشته‌ها را بنویس.</li><li>تعداد خط و واژه فایل را محاسبه کن.</li><li>پروژه دفترچه را به منوی تکرارشونده تبدیل کن.</li></ol><ul><li>انتظار اینکه write خودش خط جدید بسازد.</li><li>فراموش‌کردن newline در writelines.</li><li>استفاده از readlines برای فایل بسیار بزرگ بدون توجه به حافظه.</li><li>چاپ خط‌ها بدون strip و مشاهده خط خالی اضافی.</li><li>فرض‌کردن اینکه فایل همیشه وجود دارد.</li></ul>
`,quiz:[['read چه برمی‌گرداند؟',['تمام متن باقی‌مانده فایل به صورت رشته','فقط نام فایل','یک عدد تصادفی'],0],['readline چه می‌کند؟',['یک خط می‌خواند','همه فایل را پاک می‌کند','فایل را می‌بندد'],0],['writelines خودش newline اضافه می‌کند؟',['خیر','بله، همیشه','فقط در ویندوز'],0],['enumerate چه کمکی می‌کند؟',['شماره و مقدار پیمایش را می‌دهد','فایل را رمزگذاری می‌کند','خطا را حذف می‌کند'],0],['برای فایل بزرگ کدام روش اغلب حافظه کمتری مصرف می‌کند؟',['پیمایش مستقیم با for','readlines برای همه فایل','خواندن چند نسخه'],0]]},
51:{title:'درس پنجاه‌ویکم: pathlib و مدیریت مسیرها و پوشه‌ها',lead:'مسیر فایل‌ها را بدون چسباندن رشته‌های وابسته به سیستم‌عامل مدیریت کن و پوشه‌ها و فایل‌های پروژه را به شکل منظم بررسی کن.',sections:`
<h2>۱. مشکل مسیرهای متنی</h2><p>مسیر فایل در ویندوز معمولاً با جداکننده \\ و در سیستم‌های شبه‌یونیکس با / نمایش داده می‌شود. چسباندن رشته‌ها با + می‌تواند مسیر اشتباه بسازد. ماژول pathlib ابزار شیءگرا و خوانایی برای مدیریت مسیرها ارائه می‌کند و در Python جدید انتخاب مناسبی است.</p>
<h2>۲. ساخت شیء Path</h2><pre><code>from pathlib import Path

project_folder = Path("PythonCourse")
notes_file = project_folder / "notes.txt"

print(project_folder)
print(notes_file)</code></pre><p>Path مسیر را نمایش می‌دهد و عملگر / دو بخش مسیر را به شکل درست به هم وصل می‌کند؛ این / تقسیم ریاضی نیست. مسیرها تا زمانی که عملیاتی مانند خواندن یا نوشتن انجام ندهی، لزوماً فایل واقعی ایجاد نمی‌کنند.</p>
<h2>۳. مسیر پوشه جاری و مسیر مطلق</h2><pre><code>from pathlib import Path

current_folder = Path.cwd()
print("Current folder:", current_folder)

target = Path("data") / "scores.txt"
print("Absolute path:", target.resolve())</code></pre><p>cwd پوشه کاری فعلی را نشان می‌دهد. resolve مسیر را به شکل مطلق و نرمال‌شده تبدیل می‌کند. توجه کن که پوشه کاری ممکن است با محل فایل پایتون یکسان نباشد؛ هنگام اجرا از VS Code یا ترمینال این موضوع را بررسی کن.</p>
<h2>۴. بررسی وجود فایل و پوشه</h2><pre><code>from pathlib import Path

path = Path("notes.txt")
print("Exists:", path.exists())
print("Is file:", path.is_file())
print("Is directory:", path.is_dir())</code></pre><p>exists وجود مسیر را بررسی می‌کند؛ is_file می‌گوید مسیر یک فایل است و is_dir بررسی می‌کند پوشه باشد. اگر مسیر وجود نداشته باشد، exists مقدار False می‌دهد.</p>
<h2>۵. ساخت پوشه با mkdir</h2><pre><code>from pathlib import Path

folder = Path("practice_data")
folder.mkdir(exist_ok=True)
print("Folder is ready.")</code></pre><p>mkdir پوشه را ایجاد می‌کند. exist_ok=True یعنی اگر پوشه از قبل موجود باشد، خطا ندهد. برای ساخت پوشه‌های تو در تو می‌توان parents=True را نیز به کار برد. این مثال فقط پوشه‌ای در پروژه تمرین می‌سازد.</p>
<h2>۶. نوشتن و خواندن با متدهای Path</h2><pre><code>from pathlib import Path

file_path = Path("practice_data") / "welcome.txt"
file_path.write_text("سلام، Python!\\nWelcome.", encoding="utf-8")

content = file_path.read_text(encoding="utf-8")
print(content)</code></pre><p>write_text متن را در فایل می‌نویسد و read_text آن را می‌خواند. write_text در صورت وجود فایل، محتوای آن را جایگزین می‌کند؛ برای افزودن به انتها از open با حالت a استفاده کن. encoding را برای متن فارسی مشخص کن.</p>
<h2>۷. فهرست‌کردن محتوای پوشه</h2><pre><code>from pathlib import Path

folder = Path("practice_data")
for item in folder.iterdir():
    if item.is_file():
        print("FILE:", item.name)
    elif item.is_dir():
        print("FOLDER:", item.name)</code></pre><p>iterdir موارد مستقیم داخل پوشه را یکی‌یکی می‌دهد. name فقط نام مورد را برمی‌گرداند، نه تمام مسیر. این کد چیزی را حذف یا تغییر نمی‌دهد؛ فقط فهرست می‌کند.</p>
<h2>۸. جست‌وجوی فایل‌ها با glob</h2><pre><code>from pathlib import Path

folder = Path(".")
for python_file in folder.glob("*.py"):
    print(python_file.name)</code></pre><p>glob با الگو فایل‌های هم‌خوان را پیدا می‌کند. *.py یعنی نامی با پسوند py. برای جست‌وجوی بازگشتی در زیرپوشه‌ها می‌توان از rglob استفاده کرد، اما در پروژه بزرگ ممکن است نتایج زیادی تولید کند.</p>
<h2>۹. اندازه فایل و پسوند</h2><pre><code>from pathlib import Path

file_path = Path("welcome.txt")
if file_path.is_file():
    print("Name:", file_path.name)
    print("Suffix:", file_path.suffix)
    print("Bytes:", file_path.stat().st_size)</code></pre><p>suffix پسوند فایل را نشان می‌دهد و stat اطلاعات فایل را می‌گیرد. st_size اندازه را بر حسب بایت می‌دهد. قبل از stat بهتر است وجود فایل را بررسی کنی.</p>
<h2>۱۰. الگوریتم و فلوچارت</h2><pre><code>START
CREATE Path object
IF path exists
    IF it is a file
        DISPLAY file information
    ELSE IF it is a directory
        LIST directory items
ELSE
    DISPLAY path not found
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Create Path object</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Path exists?</div><div class="flow-arrow">No → Display not found</div><div class="flow-node flow-decision">File or directory?</div><div class="flow-arrow">File → Show file info</div><div class="flow-arrow">Directory → List items</div><div class="flow-node">END</div></div>
<h2>۱۱. پروژه اول: سازمان‌دهنده پوشه مطالعه</h2><pre><code>from pathlib import Path

root = Path("my_python_study")
folders = ["lessons", "projects", "notes", "data"]

root.mkdir(exist_ok=True)
for name in folders:
    (root / name).mkdir(exist_ok=True)

readme = root / "notes" / "start_here.txt"
if not readme.exists():
    readme.write_text("My Python study workspace.", encoding="utf-8")

print("Study folders are ready:")
for item in root.iterdir():
    print("-", item.name)</code></pre><p>پروژه یک پوشه اصلی و چهار پوشه فرعی می‌سازد و یک فایل راهنما ایجاد می‌کند. exist_ok مانع خطا در اجرای دوباره می‌شود. شرط exists از جایگزین‌شدن فایل راهنما جلوگیری می‌کند. برنامه را چند بار اجرا کن و ساختار پوشه را در File Explorer ببین.</p>
<h2>۱۲. پروژه دوم: گزارش فایل‌های پوشه</h2><pre><code>from pathlib import Path

folder = Path("my_python_study")
report = folder / "notes" / "file_report.txt"

if not folder.is_dir():
    print("Study folder does not exist.")
else:
    lines = []
    for item in folder.rglob("*"):
        if item.is_file():
            size = item.stat().st_size
            lines.append(f"{item.name} | {size} bytes")
    report.write_text("\\n".join(lines), encoding="utf-8")
    print("Report created:", report)</code></pre><p>rglob همه موارد زیرپوشه‌ها را جست‌وجو می‌کند. فقط فایل‌ها وارد گزارش می‌شوند. stat اندازه را به بایت می‌دهد. join خط‌ها را با newline به هم وصل می‌کند. این پروژه فایل‌ها را فقط می‌خواند و گزارش تازه می‌نویسد؛ هیچ فایل اصلی را حذف نمی‌کند.</p>
<h2>۱۳. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>Path برای پوشه data و فایل scores.txt بساز.</li><li>مسیر مطلق پوشه کاری را چاپ کن.</li><li>وجود فایل و پوشه را جداگانه بررسی کن.</li><li>پوشه‌ای با parents و exist_ok بساز.</li><li>یک فایل متنی را با write_text و read_text آزمایش کن.</li><li>محتوای پوشه را با iterdir فهرست کن.</li><li>فقط فایل‌های py را با glob پیدا کن.</li><li>گزارش نام و اندازه فایل‌ها را ذخیره کن.</li></ol><ul><li>فکرکردن به اینکه ساخت Path خودش فایل را می‌سازد.</li><li>فراموش‌کردن encoding در متن فارسی.</li><li>نادیده‌گرفتن اینکه write_text محتوای قبلی را جایگزین می‌کند.</li><li>استفاده از مسیر نسبی بدون بررسی پوشه کاری.</li><li>فرض‌کردن اینکه هر Path حتماً فایل است؛ ممکن است پوشه باشد یا وجود نداشته باشد.</li></ul>
`,quiz:[['Path از کدام ماژول وارد می‌شود؟',['pathlib','random','statistics'],0],['عملگر / در Path چه می‌کند؟',['بخش‌های مسیر را ترکیب می‌کند','تقسیم عددی انجام می‌دهد','فایل را حذف می‌کند'],0],['cwd چه چیزی می‌دهد؟',['پوشه کاری فعلی','نام کاربر','اندازه فایل'],0],['mkdir(exist_ok=True) چه مزیتی دارد؟',['اگر پوشه موجود باشد خطا نمی‌دهد','فایل را می‌خواند','همه داده‌ها را حذف می‌کند'],0],['write_text در فایل موجود چه می‌کند؟',['محتوای آن را جایگزین می‌کند','همیشه به انتها اضافه می‌کند','فقط اندازه را می‌خواند'],0]]},
52:{title:'درس پنجاه‌ودوم: فایل‌های CSV و کار با داده‌های جدولی',lead:'CSV قالب ساده‌ای برای ذخیره داده‌های ردیفی و ستونی است. با ماژول csv اطلاعات دانشجویان و نمره‌ها را بخوان و بنویس.',sections:`
<h2>۱. CSV چیست؟</h2><p>CSV مخفف Comma-Separated Values است؛ یعنی مقدارهایی که معمولاً با ویرگول از هم جدا می‌شوند. هر خط یک رکورد و هر ستون یک ویژگی است. CSV را می‌توان با ویرایشگر متن یا برنامه صفحه‌گسترده باز کرد. این قالب برای تبادل داده‌های ساده مناسب است، اما نوع داده‌ها را به‌صورت خودکار مانند پایگاه داده تعریف نمی‌کند.</p><pre><code>name,age,score
Amina,20,91
Farid,21,84
Laila,19,95</code></pre><p>خط نخست معمولاً عنوان ستون‌ها است. هر خط بعدی اطلاعات یک دانشجو را نگه می‌دارد. مقادیر در CSV هنگام خواندن معمولاً به شکل رشته دریافت می‌شوند؛ برای محاسبه باید مثلاً score را به float یا int تبدیل کنی.</p>
<h2>۲. واردکردن ماژول csv</h2><pre><code>import csv

with open("students.csv", "r", encoding="utf-8", newline="") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)</code></pre><p>csv ماژول استاندارد Python است و نیازی به نصب جداگانه ندارد. reader هر ردیف را به شکل فهرست رشته‌ها می‌دهد. newline="" هنگام بازکردن فایل CSV توصیه می‌شود تا ماژول csv خودش پایان خط‌ها را درست مدیریت کند.</p>
<h2>۳. ردکردن عنوان ستون‌ها</h2><pre><code>import csv

with open("students.csv", "r", encoding="utf-8", newline="") as file:
    reader = csv.reader(file)
    header = next(reader)
    print("Columns:", header)
    for row in reader:
        print("Student:", row[0], "Score:", row[2])</code></pre><p>next یک مورد بعدی از پیمایش‌گر را می‌گیرد؛ در اینجا ردیف عنوان‌ها را جدا می‌کنیم. اگر فایل کاملاً خالی باشد، next می‌تواند StopIteration ایجاد کند؛ در پروژه واقعی فایل خالی را نیز مدیریت کن.</p>
<h2>۴. خواندن با DictReader</h2><pre><code>import csv

with open("students.csv", "r", encoding="utf-8", newline="") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(row["name"], row["score"])</code></pre><p>DictReader هر ردیف را مانند دیکشنری می‌دهد و عنوان ستون‌ها کلید می‌شوند. به همین دلیل row["score"] از row[2] خواناتر است. نام ستون را دقیق مطابق عنوان فایل بنویس.</p>
<h2>۵. نوشتن ردیف‌ها با writer</h2><pre><code>import csv

rows = [
    ["name", "age", "score"],
    ["Amina", 20, 91],
    ["Farid", 21, 84],
]

with open("students_out.csv", "w", encoding="utf-8", newline="") as file:
    writer = csv.writer(file)
    writer.writerows(rows)</code></pre><p>writer برای نوشتن ردیف‌ها استفاده می‌شود. writerow یک ردیف و writerows چند ردیف را می‌نویسد. newline="" کمک می‌کند در بعضی محیط‌ها خط خالی اضافی میان رکوردها ایجاد نشود. حالت w فایل خروجی را جایگزین می‌کند؛ نام خروجی جدا انتخاب شده است تا فایل ورودی دست‌نخورده بماند.</p>
<h2>۶. نوشتن دیکشنری‌ها با DictWriter</h2><pre><code>import csv

students = [
    {"name": "Amina", "age": 20, "score": 91},
    {"name": "Farid", "age": 21, "score": 84},
]

fields = ["name", "age", "score"]
with open("students_dict.csv", "w", encoding="utf-8", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=fields)
    writer.writeheader()
    writer.writerows(students)</code></pre><p>fieldnames ترتیب و نام ستون‌ها را تعیین می‌کند. writeheader عنوان‌ها را می‌نویسد. هر دیکشنری باید کلیدهای متناسب داشته باشد. اگر کلید اضافی باشد، رفتار پیش‌فرض خطا می‌دهد؛ می‌توان با restval و extrasaction رفتارهای دیگر را تنظیم کرد، اما فعلاً ساختار داده را یکسان نگه دار.</p>
<h2>۷. تبدیل مقدارها و اعتبارسنجی</h2><pre><code>import csv

with open("students.csv", "r", encoding="utf-8", newline="") as file:
    reader = csv.DictReader(file)
    for row in reader:
        try:
            name = row["name"].strip()
            age = int(row["age"])
            score = float(row["score"])
            if not name or age < 0 or not 0 <= score <= 100:
                raise ValueError("Invalid student data.")
            print(name, age, score)
        except (ValueError, TypeError, KeyError) as error:
            print("Skipped invalid row:", error)</code></pre><p>مقادیر CSV متن هستند؛ int و float آن‌ها را تبدیل می‌کنند. سپس قانون‌های داده بررسی می‌شوند. KeyError ممکن است وقتی رخ بدهد که ستون مورد انتظار وجود نداشته باشد. این مثال ردیف نامعتبر را گزارش می‌کند و پردازش ردیف‌های بعدی را ادامه می‌دهد.</p>
<h2>۸. CSV و متن فارسی</h2><p>برای داده فارسی encoding="utf-8" را مشخص کن. بعضی نسخه‌های قدیمی Excel ممکن است فایل UTF-8 را بدون تشخیص درست نمایش دهند؛ در آن حالت می‌توان فایل را از گزینه Import باز کرد و encoding را انتخاب کرد. در این درس از UTF-8 استاندارد استفاده می‌کنیم و فایل را در ویرایشگر متن نیز بررسی می‌کنیم.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
OPEN CSV file with UTF-8 and newline=""
CREATE DictReader
FOR each row
    TRY convert age and score
    VALIDATE values
    IF valid
        DISPLAY student record
    ELSE
        DISPLAY row error
END FOR
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Open CSV and create DictReader</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Another row?</div><div class="flow-arrow">Yes → Convert and validate</div><div class="flow-node flow-decision">Row valid?</div><div class="flow-arrow">Yes → Display / process row</div><div class="flow-arrow">No → Report row problem</div><div class="flow-node">Continue until end → END</div></div>
<h2>۱۰. پروژه اول: ثبت دانشجو در CSV</h2><pre><code>import csv
from pathlib import Path

file_path = Path("class_records.csv")
new_student = {
    "name": input("Name: ").strip(),
    "age": input("Age: ").strip(),
    "score": input("Score: ").strip()
}

try:
    age = int(new_student["age"])
    score = float(new_student["score"])
    if not new_student["name"] or age < 0 or not 0 <= score <= 100:
        raise ValueError("Check name, age and score.")
    exists = file_path.exists()
    with file_path.open("a", encoding="utf-8", newline="") as file:
        fields = ["name", "age", "score"]
        writer = csv.DictWriter(file, fieldnames=fields)
        if not exists:
            writer.writeheader()
        writer.writerow(new_student)
    print("Student saved.")
except ValueError as error:
    print("Invalid information:", error)</code></pre><p>برنامه نام، سن و نمره را می‌گیرد، مقدارهای عددی را بررسی می‌کند و یک ردیف می‌افزاید. اگر فایل هنوز وجود نداشته باشد عنوان ستون‌ها را می‌نویسد. نکته: اگر فایل موجود ولی خالی باشد، exists به‌تنهایی کافی نیست؛ در نسخه پیشرفته‌تر اندازه فایل را نیز بررسی کن. این پروژه را با ورودی‌های درست و نادرست آزمایش کن.</p>
<h2>۱۱. پروژه دوم: گزارش میانگین نمره‌ها</h2><pre><code>import csv

scores = []
try:
    with open("class_records.csv", "r", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            try:
                score = float(row["score"])
                if 0 <= score <= 100:
                    scores.append(score)
                else:
                    print("Out-of-range score skipped.")
            except (ValueError, KeyError):
                print("Invalid row skipped.")

    if scores:
        average = sum(scores) / len(scores)
        print("Students counted:", len(scores))
        print("Average score:", round(average, 2))
    else:
        print("No valid scores found.")
except FileNotFoundError:
    print("Create the class CSV file first.")</code></pre><p>برنامه نمره‌های معتبر را در فهرست جمع می‌کند. اگر فهرست خالی نباشد، میانگین حساب می‌شود؛ در غیر آن تقسیم بر صفر انجام نمی‌شود. خطای نبود فایل جداگانه مدیریت شده است. توسعه: بالاترین و پایین‌ترین نمره را نیز گزارش کن.</p>
<h2>۱۲. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>فایل CSV سه‌ستونی با ویرایشگر متن بساز.</li><li>آن را با csv.reader بخوان.</li><li>عنوان‌ها را با next جدا کن.</li><li>همان فایل را با DictReader بخوان.</li><li>با writer چند ردیف در فایل خروجی بنویس.</li><li>با DictWriter عنوان و دو رکورد بنویس.</li><li>مقادیر عددی را تبدیل و اعتبارسنجی کن.</li><li>میانگین نمره‌ها را با مدیریت فایل خالی حساب کن.</li></ol><ul><li>فراموش‌کردن newline="" هنگام بازکردن CSV.</li><li>فرض‌کردن اینکه اعداد CSV از ابتدا عدد هستند؛ اغلب رشته‌اند.</li><li>اشتباه نوشتن نام کلید در DictReader.</li><li>فراموش‌کردن عنوان ستون‌ها هنگام نوشتن دیکشنری‌ها.</li><li>بازکردن فایل ورودی با حالت w و از دست‌دادن داده قبلی.</li><li>محاسبه میانگین فهرست خالی و ایجاد ZeroDivisionError.</li></ul><p>CSV راهی ساده برای تبادل داده‌های جدولی است. برای برنامه‌های بزرگ‌تر و چندکاربره، پایگاه داده مناسب‌تر است؛ اما CSV برای تمرین فایل، گزارش و انتقال داده بسیار مفید است.</p>
`,quiz:[['CSV معمولاً چگونه داده را سازمان می‌دهد؟',['ردیف و ستون','فقط تصویر','فقط تابع'],0],['csv.reader هر ردیف را چه شکلی می‌دهد؟',['فهرست','عدد اعشاری','کلاس استثنا'],0],['DictReader از چه چیزی به عنوان کلید استفاده می‌کند؟',['عنوان ستون‌ها','شماره خط','نام فایل'],0],['چرا newline="" توصیه می‌شود؟',['برای مدیریت درست پایان خط توسط csv','برای رمزگذاری رمز عبور','برای مرتب‌سازی خودکار'],0],['مقدار score هنگام خواندن CSV معمولاً چیست؟',['رشته و نیازمند تبدیل','همیشه float','همیشه list'],0]]}
};
const previous=window.openLesson;
window.openLesson=function(number){
 const lesson=lessons[number];
 if(!lesson)return previous(number);
 if(number>state.unlocked){toast('ابتدا درس‌های قبلی را تکمیل کن.');return;}
 showPage('lesson');
 const quiz=lesson.quiz.map((q,i)=>'<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((v,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+v+'</label>').join('')+'</div>').join('');
 $('#lessonContent').innerHTML='<section class="lesson-reading"><span class="eyebrow">بخش مدیریت خطا و فایل‌ها · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> هر مثال را خودت تایپ کن؛ ابتدا خروجی را پیش‌بینی کن، سپس اجرا کن. هر دو پروژه را از صفر پیاده‌سازی کن و تمرین‌ها را در فایل جدا ذخیره کن. زمان پیشنهادی: ۹۰ تا ۱۲۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>'+quiz+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>تکمیل درس</h2><p>مثال‌ها را اجرا و دو پروژه را خودت پیاده‌سازی کن. آزمون باید حداقل ۸۰ امتیاز داشته باشد.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button></div></section>';
 let passed=false;
 $('#submitDetailedQuiz').onclick=async()=>{
  let score=0,answered=0;
  lesson.quiz.forEach((q,i)=>{const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}});
  if(answered!==5){$('#detailedQuizResult').textContent='لطفاً به هر پنج پرسش پاسخ بده.';passed=false;$('#completeDetailedLesson').disabled=true;return;}
  passed=score>= 80;$('#detailedQuizResult').textContent='نمره: '+score+' از ۱۰۰. '+(passed?'آزمون را قبول شدی.':'درس را مرور کن و دوباره تلاش کن.');
  if(backendOnline&&backendStudentId){try{await apiRequest('/api/students/'+backendStudentId+'/quiz',{method:'POST',body:JSON.stringify({lesson_id:number,score})});}catch(e){toast('نمره بررسی شد؛ ذخیره در پایگاه داده انجام نشد.');}}
  $('#completeDetailedLesson').disabled=!passed;
 };
 $('#completeDetailedLesson').onclick=()=>{if(!passed)return;if(!state.done.includes(number))state.done.push(number);state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));save();renderLessons();toast('درس '+fa(number)+' تکمیل شد.');showPage('courses');};
};
})();