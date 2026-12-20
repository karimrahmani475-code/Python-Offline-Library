/* Python curriculum: lessons 83-88 */
(function(){
const detailedPythonLessons = {
"83": {
"title":"درس ۸۳: آزمایش وابستگی‌ها با unittest.mock",
"lead":"یاد می‌گیری وابستگی‌های بیرونی مانند سرویس ایمیل، ساعت و پایگاه داده را در آزمایش‌ها به‌صورت موقت شبیه‌سازی کنی.",
"sections":`
<h2>۱. Mock چیست و چرا لازم است؟</h2><p>در برنامه واقعی یک تابع ممکن است برای انجام کار به اینترنت، فایل، پایگاه داده یا سرویس ایمیل نیاز داشته باشد. اگر هدف ما آزمایش منطق همان تابع باشد، وابستگی بیرونی می‌تواند آزمایش را کند یا غیرقابل پیش‌بینی کند. Mock یک شیء آزمایشی است که رفتار وابستگی را موقتاً تقلید می‌کند. Mock جایگزین دائمی کد اصلی نیست و نباید همه چیز را شبیه‌سازی کنیم.</p>
<h2>۲. ساخت نخستین Mock</h2><pre><code>from unittest.mock import Mock

mailer = Mock()
mailer.send.return_value = True

result = mailer.send("student@example.com", "Welcome")

print(result)
print(mailer.send.call_count)
print(mailer.send.call_args)</code></pre><p>Mock را وارد می‌کنیم، مقدار برگشتی متد send را تعیین می‌کنیم، متد را صدا می‌زنیم و سپس نتیجه، تعداد فراخوانی‌ها و آرگومان‌های آخرین فراخوانی را می‌بینیم. call_count تعداد دفعات و call_args آرگومان‌های فراخوانی را نشان می‌دهد.</p>
<h2>۳. بررسی دقیق فراخوانی</h2><pre><code>from unittest.mock import Mock

repository = Mock()
repository.save.return_value = 101

new_id = repository.save({"name": "Karim"})

assert new_id == 101
repository.save.assert_called_once_with({"name": "Karim"})</code></pre><p>assert_called_once_with بررسی می‌کند متد دقیقاً یک بار با آرگومان مورد انتظار صدا زده شده باشد. این بررسی از آن جلوگیری می‌کند که فقط مقدار برگشتی را بسنجیم و فراموش کنیم تابع وابسته چگونه استفاده شده است.</p>
<h2>۴. patch و جایگزینی موقت</h2><pre><code>from unittest.mock import patch
from datetime import date

def report_date():
    return date.today().isoformat()

with patch("my_report.date") as fake_date:
    fake_date.today.return_value = date(2026, 1, 1)
    print(report_date())</code></pre><p>patch نامی را که کد مورد آزمایش استفاده می‌کند موقتاً جایگزین می‌کند. مسیر patch باید همان نامی باشد که در ماژول هدف به آن مراجعه می‌شود. پس از پایان with، جایگزینی برداشته می‌شود.</p>
<h2>۵. شبیه‌سازی خطا با side_effect</h2><pre><code>from unittest.mock import Mock

service = Mock()
service.fetch.side_effect = TimeoutError("Service timed out")

try:
    service.fetch()
except TimeoutError as error:
    print("Handled:", error)</code></pre><p>side_effect می‌تواند خطا ایجاد کند یا برای فراخوانی‌های مختلف خروجی‌های متفاوت بدهد. به این ترتیب مسیرهای خطا را بدون خراب‌کردن سرویس واقعی آزمایش می‌کنیم.</p>
<h2>۶. پروژه اول: آزمایش سرویس اعلان</h2><pre><code># notifier.py
class Notifier:
    def __init__(self, sender):
        self.sender = sender

    def welcome(self, email):
        if "@" not in email:
            raise ValueError("Invalid email")
        return self.sender.send(email, "Welcome")

# test_notifier.py
import unittest
from unittest.mock import Mock
from notifier import Notifier

class NotifierTests(unittest.TestCase):
    def test_welcome_sends_message(self):
        sender = Mock()
        sender.send.return_value = True
        notifier = Notifier(sender)
        result = notifier.welcome("karim@example.com")
        self.assertTrue(result)
        sender.send.assert_called_once_with(
            "karim@example.com", "Welcome"
        )

    def test_invalid_email_is_rejected(self):
        notifier = Notifier(Mock())
        with self.assertRaises(ValueError):
            notifier.welcome("wrong-address")

if __name__ == "__main__":
    unittest.main()</code></pre><p>فایل‌ها را جدا بساز و با فرمان python -m unittest -v اجرا کن. هم مسیر موفق و هم ورودی نامعتبر را آزمایش کن.</p>
<h2>۷. پروژه دوم: آزمایش سرویس هواشناسی بدون اینترنت</h2><p>تابعی طراحی کن که از شیء client داده هوا را دریافت کند. client را با Mock جایگزین کن و پاسخ موفق، پاسخ خالی، Timeout و تعداد فراخوانی‌ها را بررسی کن. آزمایش نباید به شبکه واقعی نیاز داشته باشد.</p>
<h2>۸. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
CREATE fake dependency
SET expected return value
CALL function under test
CHECK returned value
CHECK dependency call
SIMULATE error case
CHECK error handling
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Create Mock dependency</div><div class="flow-arrow">↓</div><div class="flow-node">Run function under test</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Expected result?</div><div class="flow-arrow">Yes: verify calls / No: inspect failure</div><div class="flow-node">Test error path</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۹. تمرین و ارزیابی</h2><ol><li>یک Mock بساز و مقدار برگشتی آن را تنظیم کن.</li><li>تفاوت call_count و call_args را توضیح بده.</li><li>تابع وابسته به ایمیل را آزمایش کن.</li><li>با side_effect خطای Timeout بساز.</li><li>با patch تاریخ را در آزمایش ثابت کن.</li><li>توضیح بده چرا Mock جای آزمایش یکپارچه را کاملاً نمی‌گیرد.</li></ol><p>معیار پروژه: طراحی وابستگی ۲۰، آزمایش موفق ۲۰، آزمایش خطا ۲۰، بررسی فراخوانی‌ها ۲۰ و توضیح کد ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["Mock بیشتر برای چیست؟",["جایگزینی موقت وابستگی در آزمایش","افزایش سرعت اینترنت","ساخت رابط گرافیکی"],0],["assert_called_once_with چه می‌سنجد؟",["یک فراخوانی با آرگومان مشخص","حجم فایل","نسخه Python"],0],["patch چه می‌کند؟",["جایگزینی موقت یک نام در آزمایش","حذف همیشگی تابع","ساخت دیتابیس"],0],["side_effect چه کاربردی دارد؟",["تولید رفتار یا خطای تعیین‌شده","تغییر فونت","مرتب‌سازی فایل"],0],["چرا وابستگی بیرونی را Mock می‌کنیم؟",["آزمایش مستقل و قابل پیش‌بینی","حذف همه آزمایش‌ها","اجرای مرورگر"],0]]
},
"84": {
"title":"درس ۸۴: pytest و نوشتن آزمایش‌های حرفه‌ای",
"lead":"با ابزار pytest آشنا می‌شوی، آزمایش‌ها را خوانا می‌نویسی، داده‌های گوناگون را می‌سنجی و گزارش شکست را تفسیر می‌کنی.",
"sections":`
<h2>۱. pytest چیست؟</h2><p>pytest یک بسته جداگانه است و برخلاف unittest جزو کتابخانه استاندارد Python نیست. آن را در محیط مجازی پروژه نصب می‌کنیم. مزیت آن استفاده از assert ساده، کشف خودکار آزمایش‌ها و امکاناتی مانند fixture و parametrize است.</p><pre><code>python -m venv .venv
# Windows PowerShell
.venv\\Scripts\\Activate.ps1
python -m pip install pytest
python -m pytest --version</code></pre><p>محیط مجازی وابستگی‌های این پروژه را از پروژه‌های دیگر جدا می‌کند. اگر فعال‌سازی PowerShell با محدودیت روبه‌رو شد، تنظیمات امنیتی را بی‌دلیل تغییر نده و از روش اجرای Python در محیط مجازی استفاده کن.</p>
<h2>۲. نخستین آزمایش</h2><pre><code># calculator.py
def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# test_calculator.py
import pytest
from calculator import add, divide

def test_add_two_numbers():
    assert add(2, 3) == 5

def test_divide_numbers():
    assert divide(10, 2) == 5

def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(10, 0)</code></pre><p>نام فایل با test_ شروع شده تا pytest آن را پیدا کند. assert مقدار واقعی را با مقدار مورد انتظار مقایسه می‌کند. pytest.raises بررسی می‌کند خطای مورد انتظار رخ داده باشد.</p>
<h2>۳. اجرای آزمایش و گزارش</h2><pre><code>python -m pytest
python -m pytest -v
python -m pytest -q
python -m pytest test_calculator.py::test_add_two_numbers -v</code></pre><p>فرمان نخست آزمایش‌های قابل کشف را اجرا می‌کند. v جزئیات بیشتر و q خروجی کوتاه می‌دهد. مسیر پس از دو نقطه فقط یک آزمایش مشخص را اجرا می‌کند. PASSED موفقیت و FAILED شکست است؛ پیام خطا را بخوان و علت واقعی را پیدا کن.</p>
<h2>۴. چند ورودی با parametrize</h2><pre><code>import pytest
from calculator import add

@pytest.mark.parametrize(
    "a,b,expected",
    [(1, 2, 3), (0, 0, 0), (-2, 5, 3), (10, -3, 7)],
)
def test_add_cases(a, b, expected):
    assert add(a, b) == expected</code></pre><p>به جای نوشتن چند تابع مشابه، داده‌های مختلف را به یک تابع آزمایش می‌دهیم. pytest هر ردیف را جداگانه اجرا می‌کند و نتیجه هر حالت را گزارش می‌دهد.</p>
<h2>۵. fixture برای داده مشترک</h2><pre><code>import pytest

@pytest.fixture
def sample_students():
    return [
        {"name": "Amina", "score": 88},
        {"name": "Omid", "score": 72},
    ]

def test_student_count(sample_students):
    assert len(sample_students) == 2

def test_average_score(sample_students):
    average = sum(s["score"] for s in sample_students) / len(sample_students)
    assert average == 80</code></pre><p>fixture داده یا منبع آماده را در اختیار آزمایش قرار می‌دهد. نام fixture را به عنوان پارامتر تابع می‌نویسی و pytest آن را فراهم می‌کند. داده مشترک را فقط زمانی بساز که چند آزمایش واقعاً به آن نیاز دارند.</p>
<h2>۶. آماده‌سازی و پاک‌سازی با yield</h2><pre><code>import pytest

@pytest.fixture
def temporary_records():
    records = []
    yield records
    records.clear()

def test_add_record(temporary_records):
    temporary_records.append("Python")
    assert temporary_records == ["Python"]</code></pre><p>کد پیش از yield آماده‌سازی و کد پس از آن پاک‌سازی است. برای فایل و پایگاه داده واقعی، پاک‌سازی مطمئن بنویس تا آزمایش بعدی به داده قبلی وابسته نشود.</p>
<h2>۷. پروژه اول: آزمایش سیستم نمره‌دهی</h2><pre><code># grading.py
def grade(score):
    if not isinstance(score, (int, float)):
        raise TypeError("Score must be numeric")
    if score < 0 or score > 100:
        raise ValueError("Score must be between 0 and 100")
    if score >= 90:
        return "A"
    if score >= 80:
        return "B"
    if score >= 70:
        return "C"
    return "Needs practice"

# test_grading.py
import pytest
from grading import grade

@pytest.mark.parametrize(
    "score,expected",
    [(95, "A"), (85, "B"), (75, "C"), (60, "Needs practice")],
)
def test_grade(score, expected):
    assert grade(score) == expected

@pytest.mark.parametrize("score", [-1, 101])
def test_invalid_score(score):
    with pytest.raises(ValueError):
        grade(score)</code></pre><p>دو حالت TypeError نیز اضافه کن و مرزهای ۶۹، ۷۰، ۷۹، ۸۰، ۸۹ و ۹۰ را آزمایش کن.</p>
<h2>۸. پروژه دوم: دفترچه تماس</h2><p>برنامه‌ای با افزودن، جست‌وجو و حذف تماس بساز. برای هر عملیات آزمایش بنویس؛ داده آزمایش در هر اجرا از نو ساخته شود. حالت نام تکراری، نام خالی و تماس پیدا نشده را بررسی کن.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
DISCOVER test files
PREPARE fixtures
RUN each test case
COMPARE actual and expected
RECORD pass or failure
DISPLAY summary
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Discover tests</div><div class="flow-arrow">↓</div><div class="flow-node">Prepare fixture</div><div class="flow-arrow">↓</div><div class="flow-node">Run test case</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Assertion passed?</div><div class="flow-arrow">Yes: next test / No: record failure</div><div class="flow-node">Show summary</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۰. تمرین و ارزیابی</h2><ol><li>pytest را در محیط مجازی نصب کن.</li><li>یک فایل آزمایش با حداقل سه تابع بنویس.</li><li>یک آزمایش پارامتری با چهار ورودی بساز.</li><li>fixture برای داده دانشجو ایجاد کن.</li><li>یک انتظار نادرست بنویس و گزارش FAILED را بخوان.</li><li>فرق pytest.raises و assert معمولی را توضیح بده.</li></ol><p>معیار پروژه: حالت عادی ۲۰، مرزها ۲۰، خطاها ۲۰، fixture و parametrize بیست و نظم فایل‌ها ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["pytest چه جایگاهی دارد؟",["بسته‌ای جداگانه","بخشی از syntax زبان","ویرایشگر کد"],0],["نام رایج فایل آزمایش چیست؟",["test_module.py","module_test.txt","python.exe"],0],["pytest.raises چه می‌سنجد؟",["رخ‌دادن خطای مورد انتظار","سرعت تابع","اندازه حافظه"],0],["parametrize چه مزیتی دارد؟",["یک آزمایش با چند مجموعه داده","حذف همه assertها","ساخت رابط وب"],0],["fixture معمولاً برای چیست؟",["آماده‌سازی داده یا منبع مشترک","تغییر سیستم عامل","فشرده‌سازی عکس"],0]]
},
"85": {
"title":"درس ۸۵: Type Hints پیشرفته، Union، Optional و Protocol",
"lead":"نوع داده‌ها را دقیق‌تر توضیح می‌دهی تا کد بزرگ خواناتر شود و ابزارهای بررسی نوع بتوانند خطاهای احتمالی را زودتر پیدا کنند.",
"sections":`
<h2>۱. Type Hint چیست؟</h2><p>Type Hint راهنمایی درباره نوع ورودی و خروجی است. Python در اجرای معمولی همه این راهنماها را به صورت خودکار تحمیل نمی‌کند؛ آن‌ها برای خوانایی، ویرایشگرها و ابزارهای بررسی نوع مفیدند.</p><pre><code>def greet(name: str) -> str:
    return f"Hello, {name}"

message: str = greet("Karim")
print(message)</code></pre>
<h2>۲. Union و عملگر |</h2><p>گاهی مقدار می‌تواند یکی از چند نوع باشد. در Python جدید عملگر | برای این کار خواناست؛ مثلاً int | float یعنی عدد صحیح یا اعشاری.</p><pre><code>def format_score(score: int | float) -> str:
    return f"{score:.1f}"

print(format_score(87))
print(format_score(91.25))</code></pre><p>در نسخه‌های قدیمی‌تر می‌توان از Union در ماژول typing استفاده کرد. نسخه هدف پروژه را در نظر بگیر.</p>
<h2>۳. Optional و None</h2><pre><code>def find_email(user_id: int) -> str | None:
    if user_id == 101:
        return "karim@example.com"
    return None

email = find_email(999)
if email is None:
    print("Email not found")
else:
    print(email.lower())</code></pre><p>Optional[str] در شکل سنتی معادل str | None است. پیش از استفاده از مقدار احتمالی None آن را بررسی کن؛ None متد lower ندارد.</p>
<h2>۴. نوع مجموعه‌ها</h2><pre><code>def average(scores: list[float]) -> float:
    if not scores:
        return 0.0
    return sum(scores) / len(scores)

def make_profile(name: str, age: int) -> dict[str, str | int]:
    return {"name": name, "age": age}</code></pre><p>list[float] فهرستی از عددهای اعشاری را توصیف می‌کند. dict[str, str | int] می‌گوید کلیدها رشته و مقدارها رشته یا عدد صحیح هستند. این راهنما جای اعتبارسنجی ورودی واقعی را نمی‌گیرد.</p>
<h2>۵. نام مستعار نوع</h2><pre><code>StudentId = int
Score = int | float
StudentRecord = dict[str, str | StudentId | Score]

def show_student(record: StudentRecord) -> str:
    return f"{record['name']} - {record['score']}"</code></pre><p>Type Alias یک عبارت پیچیده را با نام معنادار نشان می‌دهد. در پروژه‌های بزرگ نام‌های واضح باعث می‌شوند امضای تابع‌ها قابل فهم بماند.</p>
<h2>۶. Protocol و قرارداد رفتاری</h2><p>Protocol به جای اصرار بر یک کلاس مشخص، رفتاری را توصیف می‌کند که یک شیء باید داشته باشد. هر شیئی که متد save را با شکل مناسب فراهم کند، می‌تواند با تابع زیر کار کند.</p><pre><code>from typing import Protocol

class Savable(Protocol):
    def save(self, text: str) -> bool:
        ...

def store_message(target: Savable, message: str) -> bool:
    return target.save(message)

class MemoryStore:
    def save(self, text: str) -> bool:
        print("Saved:", text)
        return True

store_message(MemoryStore(), "Python is useful")</code></pre><p>سه‌نقطه در Protocol فقط امضای مورد انتظار را معرفی می‌کند. MemoryStore بدون ارث‌بری مستقیم از Savable با این قرارداد سازگار است.</p>
<h2>۷. بررسی استاتیک نوع‌ها</h2><p>ابزارهایی مانند mypy یا Pyright می‌توانند ناسازگاری نوع را پیدا کنند. ابزار را در محیط پروژه نصب و پیام‌هایش را بررسی کن؛ خاموش‌کردن بررسی راه‌حل نیست.</p><pre><code>python -m pip install mypy
python -m mypy --strict app.py</code></pre>
<h2>۸. پروژه اول: دفترچه دانشجو با Protocol</h2><pre><code>from typing import Protocol

class StudentStore(Protocol):
    def get(self, student_id: int) -> dict[str, str | int] | None:
        ...

def student_label(store: StudentStore, student_id: int) -> str:
    student = store.get(student_id)
    if student is None:
        return "Student not found"
    return f"{student['name']} (ID: {student_id})"

class DemoStore:
    def get(self, student_id: int) -> dict[str, str | int] | None:
        if student_id == 101:
            return {"name": "Karim", "age": 17}
        return None

print(student_label(DemoStore(), 101))</code></pre><p>پروژه را با داده بیشتر کامل کن و نوع خروجی را ثابت نگه دار. بررسی کن اگر get مقدار نامعتبر برگرداند، ابزار بررسی نوع چه هشداری می‌دهد.</p>
<h2>۹. پروژه دوم: سامانه نمره‌دهی</h2><p>نوع Score، StudentId و StudentRecord تعریف کن. تابع ثبت نمره، میانگین و جست‌وجو بساز. حالت None و فهرست خالی را پوشش بده و حداقل پنج ورودی مختلف را آزمایش کن.</p>
<h2>۱۰. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
RECEIVE value
CHECK if value can be None
IF None
 RETURN fallback message
ELSE
 VALIDATE expected type
 PROCESS value
 RETURN typed result
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Receive value</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Value is None?</div><div class="flow-arrow">Yes: fallback / No: validate type</div><div class="flow-node">Process and return</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۱. تمرین</h2><ol><li>تابعی با ورودی int | float بساز.</li><li>تابعی بنویس که str | None برگرداند.</li><li>نوع فهرست دانشجویان را مشخص کن.</li><li>Protocol با متد load تعریف کن.</li><li>mypy یا Pyright را اجرا و یک خطای نوع را اصلاح کن.</li><li>توضیح بده چرا Type Hint اعتبارسنجی ورودی نیست.</li></ol><p>معیار پروژه: تعریف نوع ۲۰، مدیریت None بیست، Protocol بیست، بررسی استاتیک بیست و مستندسازی بیست امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["Type Hint معمولاً چه می‌کند؟",["راهنمای نوع برای خواننده و ابزارها","اجبار خودکار نوع در زمان اجرا","تبدیل کد به HTML"],0],["str | None یعنی چه؟",["رشته یا None","فقط عدد صحیح","فهرست رشته‌ها"],0],["Protocol بر چه چیزی تمرکز دارد؟",["رفتار و امضای مورد انتظار","نام فایل","رنگ رابط"],0],["آیا Type Hint جای اعتبارسنجی است؟",["خیر","بله همیشه","فقط در حلقه"],0],["mypy چه ابزاری است؟",["بررسی استاتیک نوع‌ها","مدیر عکس","پایگاه داده"],0]]
},
"86": {
"title":"درس ۸۶: بسته‌بندی پروژه Python و pyproject.toml",
"lead":"ساختار یک پروژه قابل نصب را می‌سازی، اطلاعات پروژه و وابستگی‌ها را ثبت می‌کنی و تفاوت اجرای محلی با بسته‌بندی را می‌آموزی.",
"sections":`
<h2>۱. چرا بسته‌بندی؟</h2><p>وقتی برنامه از یک فایل کوچک بزرگ‌تر می‌شود، لازم است ساختار، نام، نسخه، وابستگی‌ها و روش نصب آن مشخص باشد. Packaging یعنی آماده‌کردن پروژه در قالبی استاندارد تا در محیط‌های دیگر نیز قابل نصب و استفاده باشد.</p>
<h2>۲. ساختار پیشنهادی</h2><pre><code>student_tools/
    pyproject.toml
    README.md
    src/
        student_tools/
            __init__.py
            scores.py
    tests/
        test_scores.py</code></pre><p>پوشه src کد قابل نصب را نگه می‌دارد. tests آزمایش‌ها و README توضیح پروژه را نگه می‌دارد. pyproject.toml تنظیمات ساخت و اطلاعات پروژه را معرفی می‌کند.</p>
<h2>۳. نوشتن pyproject.toml</h2><pre><code>[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[project]
name = "student-tools-karim"
version = "0.1.0"
description = "Tools for student score management"
readme = "README.md"
requires-python = ">=3.10"

[tool.setuptools.packages.find]
where = ["src"]</code></pre><p>این نمونه از setuptools برای ساخت استفاده می‌کند. نام بسته باید با قواعد نام‌گذاری سازگار و در صورت انتشار یکتا باشد. شماره نسخه را با هر انتشار معنادار تغییر بده.</p>
<h2>۴. کد بسته</h2><pre><code># src/student_tools/scores.py
def average(values: list[float]) -> float:
    if not values:
        raise ValueError("At least one score is required")
    return sum(values) / len(values)

# src/student_tools/__init__.py
from .scores import average

__all__ = ["average"]</code></pre><p>__init__.py بسته را مشخص می‌کند و می‌تواند API عمومی را معرفی کند. __all__ فهرست نام‌های قابل استفاده در import ستاره‌ای را مشخص می‌کند؛ در پروژه بزرگ بهتر است importها روشن و مستقیم باشند.</p>
<h2>۵. نصب قابل ویرایش</h2><pre><code>python -m venv .venv
python -m pip install --upgrade pip
python -m pip install -e .
python -c "from student_tools import average; print(average([70, 80, 90]))"</code></pre><p>گزینه -e نصب قابل ویرایش است؛ تغییرات کد منبع در زمان توسعه بدون نصب دوباره دیده می‌شود. برای توزیع نهایی می‌توان wheel ساخت.</p>
<h2>۶. ساخت wheel</h2><pre><code>python -m pip install build
python -m build</code></pre><p>ابزار build فایل‌های توزیع را در پوشه dist ایجاد می‌کند. پیش از انتشار آزمایش‌ها را اجرا کن و شماره نسخه را بررسی کن.</p>
<h2>۷. وابستگی‌های پروژه</h2><p>وابستگی مستقیم بسته‌ای است که برنامه مستقیماً از آن استفاده می‌کند. ابزار توسعه مانند pytest برای آزمایش است. نیازمندی‌های نسخه را مستند کن تا نصب در آینده قابل تکرار باشد. برای هر پروژه محیط مجازی جدا داشته باش.</p>
<h2>۸. پروژه اول: بسته student_tools</h2><p>ساختار بالا را ایجاد کن. توابع میانگین، بیشترین نمره و تبدیل نمره به درجه را در فایل‌های جدا بنویس. برای هر تابع آزمایش بساز، README بنویس و بسته را با نصب editable آزمایش کن.</p>
<h2>۹. پروژه دوم: بسته text_tools</h2><p>بسته‌ای بساز که فاصله‌های اضافی را پاک کند، تعداد واژه‌ها را بشمارد و جمله‌ها را جدا کند. pyproject.toml را تکمیل کن، نسخه 0.1.0 بگذار، آزمایش‌ها را اجرا و با python -m build خروجی بساز. نصب wheel را در محیط مجازی جدا آزمایش کن.</p>
<h2>۱۰. الگوریتم و فلوچارت</h2><pre><code>START
CREATE project folders
WRITE package source
DEFINE project metadata
INSTALL in editable mode
RUN tests
BUILD distribution
INSTALL and verify package
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Create src and tests</div><div class="flow-arrow">↓</div><div class="flow-node">Write pyproject.toml</div><div class="flow-arrow">↓</div><div class="flow-node">Install editable</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Tests pass?</div><div class="flow-arrow">No: fix / Yes: build package</div><div class="flow-node">Verify installation</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۱. تمرین</h2><ol><li>ساختار src را ایجاد کن.</li><li>pyproject.toml را با نام و نسخه تکمیل کن.</li><li>یک تابع عمومی در __init__.py معرفی کن.</li><li>پروژه را به شکل editable نصب کن.</li><li>آزمایش‌ها را اجرا کن و wheel بساز.</li><li>تفاوت فایل منبع، بسته نصب‌شده و wheel را توضیح بده.</li></ol><p>معیار پروژه: ساختار ۲۰، تنظیمات ۲۰، API بسته ۲۰، آزمایش ۲۰ و ساخت و نصب ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["pyproject.toml برای چیست؟",["تنظیمات و فراداده پروژه","ذخیره عکس","نگهداری رمز عبور"],0],["پوشه src چه کاربردی دارد؟",["نگهداری کد بسته","نگهداری گزارش آزمون فقط","ذخیره فایل سیستم"],0],["نصب -e چه معنایی دارد؟",["نصب قابل ویرایش در توسعه","حذف بسته","ساخت PDF"],0],["wheel چیست؟",["قالب بسته توزیعی Python","نوع حلقه","نوع متغیر"],0],["چرا محیط مجازی می‌سازیم؟",["جداکردن وابستگی‌های پروژه","افزایش اندازه کد","جایگزینی سیستم عامل"],0]]
},
"87": {
"title":"درس ۸۷: سنجش کارایی و بهینه‌سازی Python",
"lead":"به جای حدس‌زدن، زمان اجرا و نقاط کند برنامه را اندازه می‌گیری و تغییرات را با معیار روشن مقایسه می‌کنی.",
"sections":`
<h2>۱. اول اندازه‌گیری، بعد بهینه‌سازی</h2><p>بهینه‌سازی یعنی کاهش زمان اجرا یا مصرف منابع بدون خراب‌کردن درستی برنامه. کد کوتاه‌تر همیشه سریع‌تر نیست. پیش از تغییر، ورودی نماینده انتخاب کن، زمان پایه را ثبت کن و پس از تغییر همان آزمایش را دوباره اجرا کن.</p>
<h2>۲. time.perf_counter</h2><pre><code>import time

start = time.perf_counter()
total = sum(range(1_000_000))
elapsed = time.perf_counter() - start

print("Total:", total)
print(f"Elapsed: {elapsed:.6f} seconds")</code></pre><p>perf_counter ساعتی با دقت مناسب برای سنجش فاصله زمانی است. زمان یک اجرا ممکن است با اجرای دیگر فرق کند؛ چند بار اندازه بگیر.</p>
<h2>۳. تکرار منصفانه با timeit</h2><pre><code>import timeit

list_time = timeit.timeit(
    "sum(values)",
    setup="values = list(range(1000))",
    number=10000,
)
range_time = timeit.timeit(
    "sum(values)",
    setup="values = range(1000)",
    number=10000,
)
print("List:", list_time)
print("Range:", range_time)</code></pre><p>timeit اجرای تکراری را ساده می‌کند. داده در setup آماده می‌شود؛ بنابراین زمان ساخت آن در هر تکرار اندازه‌گیری نمی‌شود. هنگام مقایسه باید بدانی دقیقاً چه عملیاتی سنجیده شده است.</p>
<h2>۴. تحلیل با cProfile</h2><pre><code># app.py
def calculate():
    values = range(100_000)
    return sum(value * value for value in values)

if __name__ == "__main__":
    print(calculate())

# Terminal:
# python -m cProfile -s cumulative app.py</code></pre><p>cProfile تعداد فراخوانی‌ها و زمان صرف‌شده در تابع‌ها را گزارش می‌دهد. cumulative زمان کل تابع با احتساب فراخوانی‌های داخلی را مرتب می‌کند. از گزارش برای یافتن گلوگاه استفاده کن.</p>
<h2>۵. انتخاب ساختمان داده مناسب</h2><pre><code>names = ["Amina", "Omid", "Karim"]
allowed_list = ["Karim", "Sara", "Amina"]

result1 = [name for name in names if name in allowed_list]

allowed_set = set(allowed_list)
result2 = [name for name in names if name in allowed_set]

print(result1 == result2)</code></pre><p>هر دو روش نتیجه یکسان می‌دهند. برای مجموعه بزرگ، جست‌وجوی عضویت در set معمولاً سریع‌تر است، اما ساخت set نیز هزینه دارد و اعضا باید قابل hash باشند. برای داده بسیار کوچک تفاوت شاید مهم نباشد.</p>
<h2>۶. حافظه و Generator</h2><pre><code>def squares(limit):
    for number in range(limit):
        yield number * number

for value in squares(5):
    print(value)</code></pre><p>Generator داده را تدریجی تولید می‌کند و لازم نیست همه نتایج در فهرست نگهداری شوند. اگر دسترسی اندیسی یا استفاده چندباره لازم باشد، فهرست ممکن است مناسب‌تر باشد.</p>
<h2>۷. پروژه اول: مقایسه روش جست‌وجو</h2><p>فهرست بزرگی از شناسه‌ها بساز. جست‌وجوی خطی را با تبدیل داده به set مقایسه کن. زمان ساخت set و زمان جست‌وجو را جدا ثبت کن. چند اندازه ورودی را آزمایش و نتیجه را در جدول بنویس.</p>
<h2>۸. پروژه دوم: پروفایل گزارش‌گیری</h2><p>برنامه‌ای بساز که از چند هزار رکورد گزارش میانگین و شمارش تولید کند. ابتدا با cProfile اجرا کن، سه تابع پرهزینه را پیدا کن و در هر مرحله فقط یک تغییر بده. درستی خروجی را پیش و پس از تغییر مقایسه کن.</p>
<h2>۹. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
SELECT representative input
RUN baseline measurement
PROFILE functions
IDENTIFY bottleneck
CHANGE one implementation detail
RUN tests
MEASURE again
IF faster and correct
 KEEP change
ELSE
 REVERT change
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Measure baseline</div><div class="flow-arrow">↓</div><div class="flow-node">Profile program</div><div class="flow-arrow">↓</div><div class="flow-node">Find bottleneck</div><div class="flow-arrow">↓</div><div class="flow-node">Make one change</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Correct and faster?</div><div class="flow-arrow">Yes: keep / No: revert</div><div class="flow-node">END</div></div>
<h2>۱۰. تمرین</h2><ol><li>یک عملیات را با perf_counter اندازه بگیر.</li><li>با timeit چند بار اجرا کن.</li><li>گزارش cProfile را بخوان.</li><li>جست‌وجوی list و set را مقایسه کن.</li><li>یک generator بنویس و خروجی آن را بررسی کن.</li><li>توضیح بده چرا پس از بهینه‌سازی باید درستی خروجی را آزمایش کرد.</li></ol><p>معیار پروژه: اندازه‌گیری منصفانه ۲۰، تحلیل پروفایل ۲۰، مقایسه روش‌ها ۲۰، حفظ درستی ۲۰ و گزارش ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["اولین قدم بهینه‌سازی چیست؟",["اندازه‌گیری و یافتن گلوگاه","بازنویسی همه کد","کوتاه‌کردن نام متغیر"],0],["perf_counter برای چیست؟",["اندازه‌گیری فاصله زمانی","ذخیره داده","ساخت کلاس"],0],["cProfile چه چیزی نشان می‌دهد؟",["زمان و فراخوانی تابع‌ها","رنگ کد","محتوای تصویر"],0],["Generator چه مزیتی دارد؟",["تولید تدریجی داده","دسترسی تصادفی سریع","ذخیره دائمی همه مقدارها"],0],["پس از تغییر برای سرعت چه باید کرد؟",["دوباره درستی و زمان را سنجید","حذف آزمایش‌ها","اعتماد به حدس"],0]]
},
"88": {
"title":"درس ۸۸: پروژه نهایی Python — سامانه مدیریت مطالعه",
"lead":"تابع، کلاس، فایل، SQLite، اعتبارسنجی، آزمون و ساختار چندفایلی را در یک برنامه کاربردی یکپارچه می‌کنی.",
"sections":`
<h2>۱. هدف پروژه</h2><p>یک برنامه خط فرمان می‌سازی که مضمون‌های درسی، جلسه‌های مطالعه و نمره آزمون‌ها را ثبت کند. کاربر می‌تواند مضمون اضافه کند، جلسه مطالعه ثبت کند، فهرست را ببیند و گزارش پیشرفت بگیرد. برنامه به سرویس بیرونی یا اینترنت نیاز ندارد.</p>
<h2>۲. نیازمندی‌ها</h2><ul><li>افزودن مضمون با نام و هدف.</li><li>ثبت جلسه مطالعه با تاریخ، مدت دقیقه و یادداشت.</li><li>ثبت نمره بین صفر تا صد.</li><li>نمایش مجموع دقیقه‌ها و میانگین نمره‌ها.</li><li>جست‌وجوی مضمون بر اساس شناسه.</li><li>ذخیره دائمی در SQLite.</li><li>آزمایش توابع اصلی و مدیریت ورودی نادرست.</li></ul>
<h2>۳. ساختار پوشه</h2><pre><code>study_tracker/
    main.py
    database.py
    services.py
    models.py
    tests/
        test_services.py
    README.md</code></pre><p>database.py اتصال و ساخت جدول را مدیریت می‌کند. models.py ساختار داده را تعریف می‌کند. services.py منطق برنامه و main.py منو را نگه می‌دارد. جداسازی باعث می‌شود هر بخش مستقل‌تر آزمایش شود.</p>
<h2>۴. مدل داده با dataclass</h2><pre><code># models.py
from dataclasses import dataclass

@dataclass
class Subject:
    id: int
    name: str
    goal: str

@dataclass
class StudySession:
    id: int
    subject_id: int
    minutes: int
    studied_on: str
    note: str</code></pre><p>dataclass برای کلاس‌هایی مناسب است که بیشتر داده نگه می‌دارند. سازنده و نمایش متنی پایه به صورت خودکار ایجاد می‌شود. اعتبارسنجی ورودی را در لایه سرویس انجام می‌دهیم.</p>
<h2>۵. پایگاه داده</h2><pre><code># database.py
import sqlite3
from pathlib import Path
from contextlib import contextmanager

DB_PATH = Path(__file__).with_name("study_tracker.db")

@contextmanager
def connect():
    db = sqlite3.connect(DB_PATH)
    db.execute("PRAGMA foreign_keys = ON")
    try:
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()

def initialize():
    with connect() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS subjects (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL UNIQUE,
                goal TEXT NOT NULL DEFAULT ''
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS sessions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                subject_id INTEGER NOT NULL,
                minutes INTEGER NOT NULL CHECK(minutes > 0),
                studied_on TEXT NOT NULL,
                note TEXT NOT NULL DEFAULT '',
                FOREIGN KEY(subject_id) REFERENCES subjects(id)
            )
        """)
        db.execute("""
            CREATE TABLE IF NOT EXISTS exams (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                subject_id INTEGER NOT NULL,
                score REAL NOT NULL CHECK(score >= 0 AND score <= 100),
                exam_date TEXT NOT NULL,
                FOREIGN KEY(subject_id) REFERENCES subjects(id)
            )
        """)</code></pre><p>with connect() مدیریت تراکنش را انجام می‌دهد و اتصال را می‌بندد. Path(__file__).with_name مسیر دیتابیس را نسبت به فایل برنامه می‌سازد. CHECK و UNIQUE بخشی از قواعد داده را در خود پایگاه داده نیز نگه می‌دارند.</p>
<h2>۶. سرویس افزودن مضمون و جلسه</h2><pre><code># services.py
from database import connect

def add_subject(name: str, goal: str = "") -> int:
    clean_name = name.strip()
    if not clean_name:
        raise ValueError("Subject name is required")
    with connect() as db:
        cursor = db.execute(
            "INSERT INTO subjects(name, goal) VALUES (?, ?)",
            (clean_name, goal.strip())
        )
        return int(cursor.lastrowid)

def add_session(subject_id: int, minutes: int, studied_on: str, note: str = "") -> None:
    if minutes <= 0:
        raise ValueError("Minutes must be positive")
    if not studied_on.strip():
        raise ValueError("Date is required")
    with connect() as db:
        db.execute(
            """INSERT INTO sessions(subject_id, minutes, studied_on, note)
               VALUES (?, ?, ?, ?)""",
            (subject_id, minutes, studied_on, note.strip())
        )</code></pre><p>علامت سؤال جای پارامترهای SQL است و مقدارها جداگانه فرستاده می‌شوند. متن کاربر را مستقیم به SQL نچسبان. در نسخه کامل‌تر خطای شناسه مضمون ناموجود را به پیام مناسب تبدیل کن.</p>
<h2>۷. گزارش پیشرفت</h2><pre><code>def subject_report(subject_id: int):
    with connect() as db:
        row = db.execute(
            """
            SELECT s.name,
                   COALESCE(SUM(st.minutes), 0),
                   COUNT(st.id)
            FROM subjects AS s
            LEFT JOIN sessions AS st
              ON st.subject_id = s.id
            WHERE s.id = ?
            GROUP BY s.id, s.name
            """,
            (subject_id,)
        ).fetchone()
    return row</code></pre><p>LEFT JOIN مضمون بدون جلسه را نیز نگه می‌دارد. SUM برای گروه خالی ممکن است NULL بدهد؛ COALESCE مقدار صفر را جایگزین می‌کند. COUNT(st.id) تعداد جلسه‌ها را می‌شمارد.</p>
<h2>۸. منوی برنامه</h2><pre><code># main.py
from database import initialize
from services import add_subject, add_session, subject_report

def main():
    initialize()
    while True:
        print("\\n1. Add subject")
        print("2. Add study session")
        print("3. Show report")
        print("0. Exit")
        choice = input("Choose: ").strip()

        if choice == "1":
            name = input("Subject name: ")
            goal = input("Goal: ")
            try:
                print("Created ID:", add_subject(name, goal))
            except ValueError as error:
                print("Error:", error)
        elif choice == "2":
            try:
                subject_id = int(input("Subject ID: "))
                minutes = int(input("Minutes: "))
                studied_on = input("Date (YYYY-MM-DD): ")
                note = input("Note: ")
                add_session(subject_id, minutes, studied_on, note)
                print("Session saved.")
            except ValueError as error:
                print("Invalid input:", error)
            except Exception as error:
                print("Could not save:", error)
        elif choice == "3":
            try:
                subject_id = int(input("Subject ID: "))
                print(subject_report(subject_id))
            except ValueError:
                print("ID must be a number.")
        elif choice == "0":
            print("Goodbye")
            break
        else:
            print("Unknown choice")

if __name__ == "__main__":
    main()</code></pre><p>در این نمونه خطاهای تبدیل ورودی از خطاهای دیگر جدا شده‌اند. در نسخه نهایی بهتر است خطاهای sqlite3 را نیز به شکل مشخص مدیریت کنی و تاریخ را با datetime اعتبارسنجی کنی.</p>
<h2>۹. پروژه اول: تکمیل سامانه</h2><p>تابع ثبت آزمون، نمایش همه مضمون‌ها، حذف مضمون با سیاست روشن و گزارش میانگین نمره را اضافه کن. اگر مضمون دارای جلسه است، تصمیم بگیر حذف محدود شود یا اطلاعات وابسته نیز با سیاست آگاهانه حذف شوند.</p>
<h2>۱۰. پروژه دوم: آزمایش و مستندسازی</h2><p>برای add_subject، add_session و subject_report آزمایش بنویس. برای هر آزمایش از دیتابیس موقت استفاده کن تا داده واقعی تغییر نکند. README شامل هدف، نسخه Python، روش ساخت محیط مجازی، اجرای برنامه، اجرای آزمایش‌ها و ساختار پوشه باشد.</p>
<h2>۱۱. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
INITIALIZE database
DISPLAY menu
READ user choice
IF add subject
 VALIDATE and save subject
ELSE IF add session
 VALIDATE and save session
ELSE IF report
 QUERY and display progress
ELSE IF exit
 STOP
ELSE
 DISPLAY invalid option
REPEAT
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Initialize database</div><div class="flow-arrow">↓</div><div class="flow-node">Display menu</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Choose action</div><div class="flow-arrow">Add / Session / Report / Exit</div><div class="flow-node">Validate and perform action</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Exit?</div><div class="flow-arrow">No: repeat / Yes: stop</div><div class="flow-node">END</div></div>
<h2>۱۲. چک‌لیست تحویل</h2><ol><li>برنامه بدون خطای نحوی اجرا شود.</li><li>ساخت جدول‌ها در اجرای نخست خودکار باشد.</li><li>ورودی خالی و نادرست پیام قابل فهم بدهد.</li><li>اطلاعات پس از بستن و بازکردن برنامه باقی بماند.</li><li>گزارش برای مضمون بدون جلسه نیز درست باشد.</li><li>آزمایش‌ها با دیتابیس موقت اجرا شوند.</li><li>README روش نصب و اجرا را توضیح دهد.</li><li>کد به فایل‌های مسئولیت‌محور تقسیم شده باشد.</li></ol><p>ارزیابی پروژه: ساختار و مدل داده ۱۵، پایگاه داده ۲۰، منطق سرویس ۲۰، ورودی و خطا ۱۵، گزارش ۱۰، آزمایش ۱۰ و مستندات ۱۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["مسئولیت database.py چیست؟",["اتصال و ساخت جدول‌ها","نمایش منو","تغییر ظاهر ترمینال"],0],["چرا از پارامترهای ? در SQL استفاده می‌کنیم؟",["جداکردن داده از دستور SQL","زیباترکردن نام جدول","افزایش اندازه دیتابیس"],0],["LEFT JOIN چه مزیتی دارد؟",["نگه‌داشتن رکورد اصلی بدون رکورد مرتبط","حذف همه رکوردهای خالی","مرتب‌سازی فایل"],0],["چرا دیتابیس آزمایش موقت بهتر است؟",["جلوگیری از تغییر داده واقعی","افزایش نمره","جلوگیری از import"],0],["README چه چیزی را توضیح می‌دهد؟",["هدف و روش نصب و اجرای پروژه","فقط نام نویسنده","رنگ برنامه"],0]]
}
};
const previousOpenLesson = window.openLesson;
window.openLesson = function(number) {
 const lesson = detailedPythonLessons[number];
 if (!lesson) return previousOpenLesson(number);
 if (number > state.unlocked) { toast('ابتدا درس‌های قبلی را تکمیل کن.'); return; }
 showPage('lesson');
 const quizHtml = lesson.quiz.map((q,i) =>
   '<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+
   q[1].map((choice,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+choice+'</label>').join('')+
   '</div>'
 ).join('');
 $('#lessonContent').innerHTML =
   '<section class="lesson-reading"><span class="eyebrow">پیشرفته Python · درس '+fa(number)+'</span>'+
   '<h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p>'+
   '<div class="info-box"><b>روش مطالعه:</b> کدها را در فایل مستقل اجرا کن، خروجی را یادداشت کن و هر دو پروژه را خودت تکمیل کن. زمان پیشنهادی: ۹۰ تا ۱۲۰ دقیقه.</div>'+
   lesson.sections+
   '<div class="quiz-box"><h2>آزمون پایان درس</h2><p>پنج پرسش؛ برای قبولی حداقل ۷۰ از ۱۰۰ لازم است.</p><form>'+quizHtml+
   '<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div>'+
   '<div class="lesson-completion"><h2>تکمیل درس</h2><p>پروژه‌ها را اجرا و آزمون را قبول کن.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button></div></section>';
 let passed = false;
 $('#submitDetailedQuiz').onclick = async function() {
   let score=0, answered=0;
   lesson.quiz.forEach((q,i)=>{
     const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');
     if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}
   });
   if(answered!==5){$('#detailedQuizResult').textContent='لطفاً به هر پنج پرسش پاسخ بده.';passed=false;$('#completeDetailedLesson').disabled=true;return;}
   passed=score>=70;
   $('#detailedQuizResult').textContent='نمره: '+score+' از ۱۰۰. '+(passed?'آزمون را قبول شدی.':'درس را مرور کن و دوباره تلاش کن.');
   if(backendOnline&&backendStudentId){
     try{await apiRequest('/api/students/'+backendStudentId+'/quiz',{method:'POST',body:JSON.stringify({lesson_id:number,score})});}
     catch(error){toast('نمره بررسی شد؛ ذخیره در پایگاه داده انجام نشد.');}
   }
   $('#completeDetailedLesson').disabled=!passed;
 };
 $('#completeDetailedLesson').onclick=function(){
   if(!passed)return;
   if(!state.done.includes(number))state.done.push(number);
   state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));
   save();renderLessons();toast('درس '+fa(number)+' تکمیل شد.');showPage('courses');
 };
};
})();