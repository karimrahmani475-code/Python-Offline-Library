/* Python curriculum lessons 41–46 — detailed Dari edition */
(function(){
const lessons={
41:{title:'درس چهل‌ویکم: ماژول‌ها و دستور import',lead:'ماژول‌ها برنامه را به فایل‌های مستقل و قابل استفاده مجدد تقسیم می‌کنند. این مهارت برای پروژه‌های واقعی ضروری است.',sections:`
<h2>۱. ماژول چیست؟</h2><p>ماژول معمولاً یک فایل با پسوند <code>.py</code> است که می‌تواند تابع، متغیر و کلاس داشته باشد. وقتی همه کدها در یک فایل بزرگ جمع شوند، پیدا کردن خطا و تغییر برنامه دشوار می‌شود. با ماژول‌بندی، هر فایل یک مسئولیت روشن دارد؛ مثلاً فایل محاسبات، فایل گزارش و فایل برنامه اصلی.</p>
<h2>۲. واردکردن یک ماژول</h2><pre><code>import math
print(math.sqrt(81))
print(math.pi)</code></pre><p>دستور import ماژول را وارد می‌کند. برای استفاده از اعضای آن، نام ماژول و نقطه می‌آوریم. sqrt جذر را محاسبه می‌کند و pi مقدار تقریبی عدد پی است. این شیوه منشأ تابع را روشن نگه می‌دارد.</p>
<h2>۳. واردکردن چند ماژول</h2><pre><code>import math
import statistics
numbers = [10, 20, 30, 40]
print(math.ceil(4.2))
print(statistics.mean(numbers))</code></pre><p>خروجی ۵ و ۲۵ است. بهتر است دستورهای import در ابتدای فایل قرار بگیرند و هر ماژول فقط وقتی لازم است وارد شود.</p>
<h2>۴. از ... import و نام مستعار</h2><pre><code>from math import sqrt, pi
print(sqrt(64))
print(pi)
import statistics as stats
print(stats.median([2, 8, 5]))</code></pre><p>با from فقط اعضای مشخص را وارد می‌کنیم و با as نام مستعار می‌سازیم. نام مستعار باید کوتاه و معنادار باشد. برای پروژه‌های بزرگ، استفاده از نام ماژول پیش از تابع می‌تواند از ابهام جلوگیری کند.</p>
<h2>۵. چرا نام فایل اهمیت دارد؟</h2><p>فایل شخصی خود را <code>math.py</code>، <code>random.py</code> یا <code>json.py</code> نام‌گذاری نکن؛ چون ممکن است با ماژول استاندارد هم‌نام شود و Python فایل اشتباه را وارد کند. نامی مانند <code>my_math_tools.py</code> مناسب‌تر است. اگر قبلاً چنین نامی گذاشته‌ای، نام فایل را تغییر بده و فایل‌های cache مربوط را در صورت نیاز پاک کن.</p>
<h2>۶. الگوریتم و شبه‌کد انگلیسی</h2><pre><code>START
IMPORT math
INPUT radius
IF radius is non-negative
    area = math.pi * radius * radius
    DISPLAY area
ELSE
    DISPLAY invalid radius
END IF
END</code></pre><h3>Flowchart</h3><div class='flowchart'><div class='flow-node'>START</div><div class='flow-arrow'>↓</div><div class='flow-node'>Import math and input radius</div><div class='flow-arrow'>↓</div><div class='flow-node flow-decision'>radius ≥ 0 ?</div><div class='flow-arrow'>Yes ↓</div><div class='flow-node'>Calculate and display area</div><div class='flow-arrow'>No → Show validation message</div><div class='flow-node'>END</div></div>
<h2>۷. پروژه اول: محاسبه‌گر دایره</h2><pre><code>import math
def circle_info(radius):
    if radius < 0:
        raise ValueError('Radius cannot be negative')
    area = math.pi * radius ** 2
    circumference = 2 * math.pi * radius
    return area, circumference

area, circumference = circle_info(5)
print('Area:', round(area, 2))
print('Circumference:', round(circumference, 2))</code></pre><p>تابع یک شعاع می‌گیرد. شعاع منفی پذیرفته نیست؛ بنابراین ValueError ایجاد می‌شود. توان دوم با ** نوشته می‌شود. دو مقدار return شده در دو متغیر دریافت می‌شوند. round فقط برای نمایش خواناتر است و مقدار اصلی محاسبه را تغییر نمی‌دهد.</p>
<h2>۸. پروژه دوم: گزارش آماری</h2><pre><code>import statistics
scores = [78, 85, 92, 67, 88]
if scores:
    print('Count:', len(scores))
    print('Average:', statistics.mean(scores))
    print('Median:', statistics.median(scores))
    print('Highest:', max(scores))
    print('Lowest:', min(scores))
else:
    print('No scores available')</code></pre><p>statistics.mean میانگین و median میانه را حساب می‌کند. شرط scores بررسی می‌کند فهرست خالی نباشد؛ زیرا میانگین فهرست خالی تعریف نشده است. max و min بزرگ‌ترین و کوچک‌ترین مقدار را می‌یابند.</p>
<h2>۹. تمرین‌ها</h2><ol><li>با math.sqrt جذر ۱۴۴ را حساب کن.</li><li>با math.ceil و math.floor تفاوت گردکردن را آزمایش کن.</li><li>میانگین و میانه پنج نمره را با statistics محاسبه کن.</li><li>یک فایل math.py بساز، مشکل نام‌گذاری را بررسی و نامش را اصلاح کن.</li><li>تابعی برای محاسبه محیط دایره بنویس.</li><li>برای شعاع منفی خطای مناسب ایجاد کن.</li><li>دو تابع را در فایل جداگانه ذخیره و در main.py وارد کن.</li><li>توضیح بده ماژول‌بندی چه کمکی به نگهداری برنامه می‌کند.</li></ol>
<h2>۱۰. خطاهای رایج</h2><ul><li>ModuleNotFoundError: نام ماژول اشتباه است یا در مسیر قابل دسترس نیست.</li><li>AttributeError: عضو مورد نظر در ماژول وجود ندارد یا ماژول اشتباه وارد شده است.</li><li>فراموشی نقطه در روش import math؛ باید math.sqrt بنویسی.</li><li>نام‌گذاری فایل با نام ماژول استاندارد باعث تداخل می‌شود.</li><li>در پروژه چندفایلی، پوشه پروژه را در VS Code باز کن تا مسیرها درست تشخیص داده شوند.</li></ul>
` ,quiz:[['ماژول معمولاً چیست؟',['یک فایل Python قابل واردکردن','فقط یک عدد','یک حلقه'],0],['برای جذر با import math چه می‌نویسیم؟',['math.sqrt','sqrt.math','import.sqrt'],0],['statistics.mean چه می‌کند؟',['میانگین را حساب می‌کند','فهرست را حذف می‌کند','تاریخ را می‌دهد'],0],['چرا فایل math.py نام مناسبی نیست؟',['با ماژول استاندارد تداخل می‌کند','پایتون فایل کوتاه نمی‌خواند','فقط در موبایل اجرا می‌شود'],0],['نام بهتر برای ماژول شخصی کدام است؟',['my_math_tools.py','math.py','random.py'],0]]},
42:{title:'درس چهل‌ودوم: کتابخانه استاندارد Python',lead:'کتابخانه استاندارد ابزارهای آماده همراه Python است. با آن زمان، مسیر فایل، داده JSON، آمار و انتخاب تصادفی را بدون نصب جداگانه مدیریت می‌کنی.',sections:`
<h2>۱. کتابخانه استاندارد چیست؟</h2><p>Python با مجموعه‌ای از ماژول‌های آماده ارائه می‌شود که به آن Standard Library می‌گویند. این ابزارها برای کارهای رایج ساخته شده‌اند؛ در نتیجه لازم نیست همه قابلیت‌ها را از صفر بنویسی. کتابخانه استاندارد با بسته‌های بیرونی که بعداً با pip نصب می‌شوند فرق دارد.</p>
<h2>۲. انتخاب تصادفی با random</h2><pre><code>import random
number = random.randint(1, 6)
colors = ['blue', 'green', 'white']
chosen = random.choice(colors)
print(number)
print(chosen)</code></pre><p>randint عدد صحیح تصادفی بین دو مرز، با احتساب هر دو، می‌دهد. choice یک عضو از دنباله انتخاب می‌کند. این ماژول برای بازی و شبیه‌سازی ساده مناسب است؛ برای تولید رمز یا داده امنیتی از random استفاده نکن، زیرا ابزار رمزنگاری امن نیست.</p>
<h2>۳. تاریخ و زمان با datetime</h2><pre><code>from datetime import datetime, date
now = datetime.now()
today = date.today()
print(now)
print(today)
print(today.year, today.month, today.day)</code></pre><p>datetime.now زمان محلی سیستم را می‌خواند و date.today فقط تاریخ را می‌دهد. خروجی به ساعت و تنظیمات کمپیوتر وابسته است. برای برنامه‌های بین‌المللی باید timezone را هم بیاموزی.</p>
<h2>۴. مسیر فایل با pathlib</h2><pre><code>from pathlib import Path
folder = Path('PythonProjects')
file_path = folder / 'notes.txt'
print(file_path)
print(file_path.name)
print(file_path.suffix)</code></pre><p>Path مسیر فایل یا پوشه را نمایش می‌دهد. با عملگر / بخش‌های مسیر ترکیب می‌شوند و pathlib جداکننده مناسب سیستم‌عامل را مدیریت می‌کند. name نام آخر مسیر و suffix پسوند فایل است.</p>
<h2>۵. تبدیل داده با json</h2><pre><code>import json
student = {'name': 'Karim', 'level': 'Beginner', 'scores': [80, 90]}
json_text = json.dumps(student, ensure_ascii=False, indent=4)
print(json_text)
restored = json.loads(json_text)
print(restored['name'])</code></pre><p>dumps داده Python را به رشته JSON تبدیل می‌کند و loads رشته JSON را به داده Python برمی‌گرداند. JSON برای تبادل اطلاعات میان برنامه‌ها کاربرد فراوان دارد. کلیدهای Dictionary در JSON به متن تبدیل می‌شوند و نوع‌های داده پشتیبانی‌شده محدود هستند.</p>
<h2>۶. شبه‌کد و Flowchart</h2><pre><code>START
IMPORT datetime and json
CREATE student record
CONVERT record to JSON text
DISPLAY current date
DISPLAY JSON text
END</code></pre><div class='flowchart'><div class='flow-node'>START</div><div class='flow-arrow'>↓</div><div class='flow-node'>Import datetime and json</div><div class='flow-arrow'>↓</div><div class='flow-node'>Create student record</div><div class='flow-arrow'>↓</div><div class='flow-node'>Convert to JSON</div><div class='flow-arrow'>↓</div><div class='flow-node'>Display date and data → END</div></div>
<h2>۷. پروژه اول: کارت مطالعه روزانه</h2><pre><code>from datetime import datetime
student_name = 'Karim'
topic = 'Python Standard Library'
started = datetime.now()
print('Study card')
print('Student:', student_name)
print('Topic:', topic)
print('Started:', started.strftime('%Y-%m-%d %H:%M'))</code></pre><p>strftime زمان را با قالب دلخواه به متن تبدیل می‌کند. %Y سال چهاررقمی، %m ماه، %d روز، %H ساعت و %M دقیقه است. این پروژه را توسعه بده تا زمان پایان و مدت مطالعه را نیز ثبت کند.</p>
<h2>۸. پروژه دوم: فهرست کارها در JSON</h2><pre><code>import json
from datetime import date
tasks = [
    {'title': 'Read lesson', 'done': True},
    {'title': 'Solve exercises', 'done': False}
]
record = {'date': date.today().isoformat(), 'tasks': tasks}
data = json.dumps(record, indent=4)
loaded = json.loads(data)
for task in loaded['tasks']:
    status = 'Done' if task['done'] else 'Pending'
    print(task['title'], '-', status)</code></pre><p>هر کار یک Dictionary است. isoformat تاریخ را به قالب استاندارد YYYY-MM-DD تبدیل می‌کند. حلقه وضعیت هر کار را می‌خواند. در مرحله بعد می‌توانی همین JSON را در فایل ذخیره کنی.</p>
<h2>۹. تمرین‌ها</h2><ol><li>با randint عددی بین ۱ و ۲۰ تولید کن.</li><li>با choice از فهرست شهرها یک شهر انتخاب کن.</li><li>تاریخ امروز و سال جاری را چاپ کن.</li><li>نام و پسوند یک مسیر را با pathlib جدا کن.</li><li>Dictionary شاگرد را با dumps به JSON تبدیل کن.</li><li>رشته JSON را با loads دوباره به Dictionary تبدیل کن.</li><li>کارت مطالعه با زمان شروع بساز.</li><li>توضیح بده چرا random برای توکن امنیتی مناسب نیست.</li></ol>
<h2>۱۰. خطاهای رایج</h2><ul><li>فراموشی import یا املای نادرست نام ماژول.</li><li>اشتباه‌گرفتن dumps با dump و loads با load.</li><li>فرض اینکه ساعت سیستم همیشه درست است.</li><li>ترکیب دستی مسیرها به‌جای استفاده از pathlib.</li><li>استفاده از random برای رمز یا کلید حساس.</li></ul>
` ,quiz:[['کتابخانه استاندارد چیست؟',['مجموعه ماژول‌های همراه Python','فقط برنامه‌های وب','یک نوع متغیر'],0],['random.choice چه می‌کند؟',['یک عضو را انتخاب می‌کند','همه را حذف می‌کند','تاریخ می‌دهد'],0],['برای تاریخ امروز کدام مناسب است؟',['date.today()','Path.today()','json.today()'],0],['pathlib برای چیست؟',['مدیریت مسیر فایل‌ها','ساخت اعداد تصادفی','محاسبه میانگین'],0],['json.loads چه می‌کند؟',['رشته JSON را به داده Python تبدیل می‌کند','فایل را حذف می‌کند','چاپ می‌کند'],0]]},
43:{title:'درس چهل‌وسوم: ساخت ماژول شخصی و پروژه چندفایلی',lead:'در این درس یک پروژه واقعی کوچک را از چند فایل می‌سازی و یاد می‌گیری چگونه تابع‌ها را جدا، وارد و دوباره استفاده کنی.',sections:`
<h2>۱. چرا ماژول شخصی بسازیم؟</h2><p>اگر چند برنامه به تابع محاسبه میانگین نیاز داشته باشند، نوشتن دوباره آن تابع باعث تکرار و دشواری نگهداری می‌شود. بهتر است تابع را یک‌بار در فایل مستقل بسازی و در برنامه‌های دیگر وارد کنی. این کار Code Reuse یا استفاده مجدد از کد نام دارد.</p>
<h2>۲. ساختار پوشه پروژه</h2><pre><code>student_app/
    main.py
    grade_tools.py</code></pre><p>هر دو فایل در یک پوشه قرار می‌گیرند. grade_tools.py ابزارهای نمره را نگه می‌دارد و main.py برنامه اصلی است. در VS Code پوشه student_app را با Open Folder باز کن تا هر دو فایل در یک پروژه باشند.</p>
<h2>۳. محتوای grade_tools.py</h2><pre><code>def calculate_average(scores):
    if not scores:
        return None
    return sum(scores) / len(scores)

def get_result(average):
    if average is None:
        return 'No scores'
    if average >= 70:
        return 'Passed'
    return 'Needs review'</code></pre><p>تابع اول فهرست نمره‌ها را می‌گیرد. اگر فهرست خالی باشد None برمی‌گرداند تا تقسیم بر صفر رخ ندهد. تابع دوم میانگین را به نتیجه متنی تبدیل می‌کند. هر تابع یک مسئولیت دارد.</p>
<h2>۴. محتوای main.py</h2><pre><code>from grade_tools import calculate_average, get_result
student_name = 'Karim'
scores = [80, 75, 90]
average = calculate_average(scores)
result = get_result(average)
print('Student:', student_name)
print('Average:', average)
print('Result:', result)</code></pre><p>from نام ماژول و import نام تابع‌ها را مشخص می‌کند. پس از آن می‌توان تابع‌ها را بدون پیشوند ماژول فراخوانی کرد. پسوند .py در دستور import نوشته نمی‌شود.</p>
<h2>۵. روش import کامل و نام مستعار</h2><pre><code>import grade_tools
values = [88, 92, 76]
print(grade_tools.calculate_average(values))
import grade_tools as grades
print(grades.get_result(80))</code></pre><p>در روش import کامل، نام ماژول پیش از تابع می‌آید. as نام مستعار می‌سازد. نام مستعار باید معنی‌دار باشد؛ از نام‌های مبهم پرهیز کن.</p>
<h2>۶. شرط __name__ == '__main__'</h2><pre><code>def main():
    print('Student app is running')

if __name__ == '__main__':
    main()</code></pre><p>اگر فایل مستقیماً اجرا شود، مقدار __name__ برابر __main__ است. اگر فایل از برنامه دیگری وارد شود، نام ماژول خواهد بود. این شرط کمک می‌کند بخش مخصوص اجرای برنامه هنگام import ناخواسته اجرا نشود.</p>
<h2>۷. الگوریتم و Flowchart</h2><pre><code>START
IMPORT grade_tools
SET student scores
CALL calculate_average(scores)
CALL get_result(average)
DISPLAY report
END</code></pre><div class='flowchart'><div class='flow-node'>START</div><div class='flow-arrow'>↓</div><div class='flow-node'>Import grade_tools</div><div class='flow-arrow'>↓</div><div class='flow-node'>Read scores</div><div class='flow-arrow'>↓</div><div class='flow-node'>Calculate average</div><div class='flow-arrow'>↓</div><div class='flow-node'>Determine result</div><div class='flow-arrow'>↓</div><div class='flow-node'>Display report → END</div></div>
<h2>۸. پروژه اول: تبدیل واحد در دو فایل</h2><p>فایل unit_tools.py:</p><pre><code>def km_to_miles(kilometers):
    if kilometers < 0:
        raise ValueError('Distance cannot be negative')
    return kilometers * 0.621371

def celsius_to_fahrenheit(celsius):
    return celsius * 9 / 5 + 32</code></pre><p>فایل main.py:</p><pre><code>import unit_tools
print(unit_tools.km_to_miles(10))
print(unit_tools.celsius_to_fahrenheit(25))</code></pre><p>فایل اول فقط منطق تبدیل را نگه می‌دارد و فایل دوم از آن استفاده می‌کند. ۱۰ کیلومتر تقریباً ۶٫۲۱ مایل و ۲۵ درجه سانتی‌گراد برابر ۷۷ درجه فارنهایت است.</p>
<h2>۹. پروژه دوم: دفتر نمرات چندفایلی</h2><pre><code># grade_tools.py
def average(scores):
    return sum(scores) / len(scores) if scores else None

def passed_count(scores, minimum=70):
    return sum(1 for score in scores if score >= minimum)

# main.py
import grade_tools
class_scores = [55, 70, 82, 91, 68, 77]
avg = grade_tools.average(class_scores)
passed = grade_tools.passed_count(class_scores)
print('Average:', avg)
print('Passed:', passed)
print('Not passed:', len(class_scores) - passed)</code></pre><p>ماژول ابزار، محاسبه را انجام می‌دهد و main گزارش را نمایش می‌دهد. در نسخه پیشرفته‌تر می‌توانی ورودی کاربر و ذخیره فایل را اضافه کنی.</p>
<h2>۱۰. تمرین‌ها</h2><ol><li>پوشه‌ای با دو فایل main.py و geometry.py بساز.</li><li>تابع مساحت مستطیل را در geometry.py بنویس.</li><li>تابع را با import کامل فراخوانی کن.</li><li>همان تابع را با from ... import وارد کن.</li><li>یک نام مستعار معنادار با as انتخاب کن.</li><li>شرط __name__ را اضافه و آزمایش کن.</li><li>برنامه نمرات را به سه فایل تقسیم کن.</li><li>توضیح بده چه کدی باید در main بماند و چه کدی باید در ماژول باشد.</li></ol>
<h2>۱۱. خطاهای رایج</h2><ul><li>ModuleNotFoundError: فایل در مسیر مورد انتظار نیست یا نام ماژول اشتباه است.</li><li>ImportError: تابع در فایل تعریف نشده یا املای آن فرق دارد.</li><li>نام فایل با ماژول استاندارد تداخل دارد.</li><li>اجرای ناخواسته کد هنگام import؛ بخش اجرایی را در main قرار بده.</li><li>وابستگی حلقوی میان دو ماژول طراحی را پیچیده می‌کند؛ مسئولیت‌ها را دوباره تقسیم کن.</li></ul>
` ,quiz:[['ماژول شخصی معمولاً چیست؟',['فایل py با کد قابل استفاده مجدد','فقط عکس','فقط دستور چاپ'],0],['from grade_tools import average چه می‌کند؟',['تابع average را وارد می‌کند','فایل را حذف می‌کند','Python را نصب می‌کند'],0],['پس از import grade_tools تابع چگونه فراخوانی می‌شود؟',['grade_tools.function_name()','function_name.grade_tools()','import.function()'],0],['شرط __name__ چه هدفی دارد؟',['اجرای مستقیم بخش اصلی فایل','تغییر نام فایل','نصب بسته'],0],['ساختار بهتر پروژه چیست؟',['فایل‌ها در پوشه با مسئولیت روشن','فایل‌ها پراکنده و بی‌نام','همه فایل‌ها هم‌نام'],0]]},
44:{title:'درس چهل‌وچهارم: pip و محیط‌های مجازی (venv)',lead:'pip ابزار نصب و مدیریت بسته‌های بیرونی است. نصب در محیط درست، بررسی نسخه‌ها و ثبت وابستگی‌ها برای پروژه قابل انتقال اهمیت دارد.',sections:`
<h2>۱. ماژول، بسته و کتابخانه</h2><p>ماژول معمولاً یک فایل Python است. بسته مجموعه‌ای سازمان‌یافته از ماژول‌هاست. کتابخانه استاندارد همراه Python می‌آید، اما بسته‌های بیرونی را در صورت نیاز نصب می‌کنیم. پیش از نصب، نام دقیق، مستندات، نسخه پشتیبانی‌شده و منبع انتشار را بررسی کن.</p>
<h2>۲. pip چیست؟</h2><p>pip ابزار رایج نصب و مدیریت بسته‌های Python است. در Windows بهتر است از <code>py -m pip</code> یا <code>python -m pip</code> استفاده کنی؛ این روش pip مربوط به همان مفسر را اجرا می‌کند.</p><pre><code>py --version
py -m pip --version
py -m pip list</code></pre><p>فرمان اول نسخه Python، فرمان دوم نسخه pip و فرمان سوم فهرست بسته‌های نصب‌شده در محیط فعال را نشان می‌دهد. اگر py شناخته نشد، python -m pip را امتحان کن.</p>
<h2>۳. نصب و بررسی بسته</h2><pre><code>py -m pip install colorama
py -m pip show colorama
py -m pip list</code></pre><p>install بسته را نصب و show اطلاعات آن را نمایش می‌دهد. این بسته فقط نمونه آموزشی است. بسته ناشناس را به دلیل نام جذاب نصب نکن؛ منبع و مستندات را بررسی کن.</p>
<h2>۴. استفاده از بسته</h2><pre><code>from colorama import Fore, Style
print(Fore.GREEN + 'Success')
print(Style.RESET_ALL + 'Normal text')</code></pre><p>پس از نصب موفق می‌توانی اعضای بسته را وارد کنی. اگر VS Code بسته را پیدا نکرد، احتمال دارد بسته در مفسر دیگری نصب شده باشد. Interpreter انتخاب‌شده در VS Code باید با محیط نصب یکسان باشد.</p>
<h2>۵. requirements.txt</h2><pre><code>colorama==0.4.6</code></pre><p>فایل requirements.txt وابستگی‌های پروژه را ثبت می‌کند. برای دیدن بسته‌ها و نسخه‌ها از <code>py -m pip freeze</code> استفاده کن و خروجی مناسب پروژه را در فایل ثبت کن. برای نصب دوباره از <code>py -m pip install -r requirements.txt</code> استفاده می‌شود. نسخه ثابت بازسازی محیط را قابل پیش‌بینی‌تر می‌کند.</p>

<h2>۶. محیط مجازی (Virtual Environment) چیست؟</h2>
<p>هر پروژه ممکن است به نسخه‌ها و بسته‌های متفاوت نیاز داشته باشد. اگر همه بسته‌ها را به شکل سراسری روی Python اصلی نصب کنی، پروژه‌ها ممکن است با هم تداخل پیدا کنند. محیط مجازی یک محیط مستقل برای همان پروژه می‌سازد؛ بسته‌هایی که در آن نصب می‌کنی از بسته‌های محیط‌های دیگر جدا می‌مانند. نام ابزار استاندارد Python برای ساخت آن venv است.</p>
<h3>ساخت پوشه و محیط مجازی در Windows</h3>
<pre><code>mkdir study_report
cd study_report
py -m venv .venv</code></pre>
<p>دستور نخست پوشه پروژه را می‌سازد، دستور دوم وارد آن می‌شود و دستور سوم محیطی به نام .venv می‌سازد. نقطه ابتدای نام باعث می‌شود پوشه محیط در فهرست فایل‌ها کمتر شلوغ‌کننده باشد؛ این فقط یک قرارداد نام‌گذاری است.</p>
<h3>فعال‌سازی در Windows PowerShell</h3>
<pre><code>.venv\\Scripts\\Activate.ps1</code></pre>
<p>اگر از Command Prompt استفاده می‌کنی، فرمان فعال‌سازی متفاوت است:</p>
<pre><code>.venv\\Scripts\\activate.bat</code></pre>
<p>پس از فعال‌سازی معمولاً نام محیط مانند (.venv) در ابتدای خط ترمینال دیده می‌شود. اگر PowerShell درباره اجرای اسکریپت هشدار داد، تنظیمات امنیتی را بی‌دلیل تغییر نده؛ از Command Prompt استفاده کن یا راهنمای رسمی Python و سیاست‌های کمپیوتر خود را بررسی کن.</p>
<h3>نصب بسته داخل محیط مجازی</h3>
<pre><code>python -m pip install colorama
python -m pip list
python -m pip freeze</code></pre>
<p>وقتی محیط فعال است، python و pip به همان محیط اشاره می‌کنند. بسته‌های این پروژه جدا از Python سراسری نصب می‌شوند. برای خروج از محیط مجازی فرمان زیر را اجرا کن:</p>
<pre><code>deactivate</code></pre>
<h3>انتخاب محیط در VS Code</h3>
<ol><li>پوشه اصلی پروژه را با Open Folder باز کن.</li><li>از فرمان Python: Select Interpreter مفسر داخل پوشه .venv را انتخاب کن.</li><li>یک فایل آزمایشی بساز و بسته نصب‌شده را import کن.</li><li>در ترمینال VS Code بررسی کن که نام .venv در ابتدای خط دیده شود.</li></ol>
<p>اگر VS Code محیط را پیدا نکرد، پنجره را دوباره باز کن یا مسیر مفسر را بررسی کن. نصب بسته در یک محیط و اجرای برنامه در محیط دیگر علت رایج ModuleNotFoundError است.</p>
<h3>ساختار نهایی پروژه</h3>
<pre><code>study_report/
    .venv/
    main.py
    requirements.txt
    README.md</code></pre>
<p>پوشه .venv را معمولاً در GitHub بارگذاری نمی‌کنیم؛ چون روی سیستم دیگر باید محیط تازه ساخته شود. فایل requirements.txt را نگه می‌داریم تا بسته‌های لازم دوباره نصب شوند. پوشه .venv را به فایل .gitignore اضافه کن.</p>
<h3>مراحل ساخت محیط با شبه‌کد</h3>
<pre><code>START
CREATE project folder
CREATE virtual environment
ACTIVATE environment
INSTALL project dependencies
SELECT environment in editor
RUN and test project
DEACTIVATE when finished
END</code></pre>
<div class='flowchart'><div class='flow-node'>START</div><div class='flow-arrow'>↓</div><div class='flow-node'>Create project folder</div><div class='flow-arrow'>↓</div><div class='flow-node'>Create .venv</div><div class='flow-arrow'>↓</div><div class='flow-node'>Activate environment</div><div class='flow-arrow'>↓</div><div class='flow-node'>Install requirements</div><div class='flow-arrow'>↓</div><div class='flow-node'>Select interpreter and test</div><div class='flow-arrow'>↓</div><div class='flow-node'>Deactivate → END</div></div>
<h2>۷. الگوریتم و Flowchart</h2><pre><code>START
CHECK Python version
CHECK pip availability
SELECT project interpreter
INSTALL required package
VERIFY package information
RUN a small import test
END</code></pre><div class='flowchart'><div class='flow-node'>START</div><div class='flow-arrow'>↓</div><div class='flow-node'>Check Python and pip</div><div class='flow-arrow'>↓</div><div class='flow-node flow-decision'>Correct environment selected?</div><div class='flow-arrow'>No → Select the right interpreter</div><div class='flow-node'>Install package</div><div class='flow-arrow'>↓</div><div class='flow-node'>Verify import and version → END</div></div>
<h2>۸. پروژه اول: بررسی مفسر و pip در محیط مجازی</h2><pre><code>import sys
import subprocess
print('Python executable:', sys.executable)
print('Python version:', sys.version)
result = subprocess.run(
    [sys.executable, '-m', 'pip', '--version'],
    capture_output=True, text=True, check=False
)
print(result.stdout or result.stderr)</code></pre><p>sys.executable مسیر مفسر فعال را نشان می‌دهد. subprocess همان مفسر را برای بررسی pip به کار می‌گیرد. این پروژه کمک می‌کند بفهمی چرا نصب بسته در یک Python ممکن است در Python دیگر دیده نشود.</p>
<h2>۹. پروژه دوم: بازسازی وابستگی پروژه</h2><p>پوشه‌ای به نام study_report بساز و فایل‌های main.py و requirements.txt را در آن قرار بده. بسته موردنیاز را با نسخه مشخص در requirements.txt بنویس. سپس محیط پروژه را فعال کن، وابستگی‌ها را از فایل نصب کن و در main.py قابلیت بسته را آزمایش کن. دستورهای راه‌اندازی را در README ثبت کن.</p><pre><code>from colorama import Fore, Style
print(Fore.CYAN + 'Python project is ready')
print(Style.RESET_ALL + 'Dependency test completed')</code></pre><p>هدف اصلی پروژه رنگی‌کردن متن نیست؛ هدف این است که بتوانی محیط پروژه را روی کمپیوتر دیگر با فهرست وابستگی‌ها دوباره بسازی.</p>
<h2>۱۰. فرمان‌های مهم pip و venv</h2><ul><li><code>py -m pip --version</code>: نسخه و مسیر pip.</li><li><code>py -m pip list</code>: فهرست بسته‌ها.</li><li><code>py -m pip show PACKAGE</code>: اطلاعات بسته.</li><li><code>py -m pip install PACKAGE</code>: نصب بسته.</li><li><code>py -m pip uninstall PACKAGE</code>: حذف بسته؛ نام را پیش از تأیید بررسی کن.</li><li><code>py -m pip freeze</code>: نمایش نسخه وابستگی‌ها.</li><li><code>py -m pip install -r requirements.txt</code>: نصب از فایل وابستگی‌ها.</li></ul>
<h2>۱۱. تمرین‌ها و خطاهای رایج</h2><ol><li>نسخه Python و pip را بررسی کن.</li><li>فهرست بسته‌ها را مشاهده کن.</li><li>بسته شناخته‌شده‌ای را در محیط تمرینی نصب کن.</li><li>با pip show نسخه و محل نصب را پیدا کن.</li><li>فایل requirements.txt بساز.</li><li>تفاوت کتابخانه استاندارد و بسته بیرونی را توضیح بده.</li><li>Interpreter در VS Code را بررسی کن.</li><li>توضیح بده چرا py -m pip مفید است.</li><li>در پوشه تمرینی محیط .venv بساز و فعال کن.</li><li>یک بسته را داخل محیط مجازی نصب و سپس محیط را deactivate کن.</li><li>مفسر .venv را در VS Code انتخاب کن.</li><li>توضیح بده چرا پوشه .venv را به GitHub نمی‌فرستیم.</li></ol><ul><li>pip شناخته نمی‌شود: از py -m pip یا python -m pip استفاده کن.</li><li>ModuleNotFoundError: بسته در محیط دیگری نصب شده است.</li><li>Permission denied: محیط مجازی پروژه را ترجیح بده.</li><li>نسخه ناسازگار: نیازمندی‌های بسته و نسخه Python را بررسی کن.</li><li>دستورهای ناشناس اینترنتی را کورکورانه اجرا نکن.</li></ul>
` ,quiz:[['pip برای چیست؟',['نصب و مدیریت بسته‌های Python','طراحی تصویر','ساخت پوشه'],0],['چرا py -m pip مفید است؟',['pip مربوط به همان مفسر را اجرا می‌کند','اینترنت را خاموش می‌کند','کد را ترجمه می‌کند'],0],['requirements.txt چه نگه می‌دارد؟',['وابستگی‌های پروژه','عکس‌ها','فقط نام متغیرها'],0],['برای دیدن اطلاعات بسته کدام فرمان است؟',['pip show','pip draw','pip date'],0],['پیش از نصب بسته ناشناس چه باید کرد؟',['بررسی منبع و مستندات','اجرای فوری هر دستور','نادیده‌گرفتن هشدارها'],0]]},
45:{title:'درس چهل‌وپنجم: شناخت و عیب‌یابی خطاها',lead:'خطای نحوی، خطای زمان اجرا و خطای منطقی یکسان نیستند. یاد می‌گیری پیام خطا را بخوانی، علت را محدود کنی و اصلاح را با آزمایش ثابت کنی.',sections:`
<h2>۱. عیب‌یابی بخشی از برنامه‌نویسی است</h2><p>برنامه‌نویس حرفه‌ای هم خطا می‌کند؛ تفاوت در روش پیدا کردن و رفع خطاست. به‌جای تغییر تصادفی چند خط، پیام خطا را بخوان، نوع مشکل را مشخص کن، یک نمونه کوچک بساز و هر بار فقط یک علت را اصلاح کن.</p>
<h2>۲. خطای نحوی (SyntaxError)</h2><pre><code># Incorrect
if age >= 18
    print('Allowed')

# Correct
if age >= 18:
    print('Allowed')</code></pre><p>در نمونه اول دونقطه فراموش شده است. Python پیش از اجرای برنامه قواعد نوشتاری را بررسی می‌کند. تورفتگی درست نیز برای تعیین بلوک‌ها ضروری است.</p>
<h2>۳. خطای زمان اجرا (Runtime Error)</h2><pre><code>numbers = [10, 20, 30]
print(numbers[5])</code></pre><p>کد از نظر نوشتاری درست است، اما اندیس ۵ در فهرست سه‌عضوی وجود ندارد؛ IndexError رخ می‌دهد. تقسیم بر صفر نیز ZeroDivisionError ایجاد می‌کند. خطا زمانی آشکار می‌شود که برنامه به آن دستور برسد.</p>
<h2>۴. خطای منطقی (Logic Error)</h2><pre><code>score1 = 80
score2 = 90
wrong_average = score1 + score2 / 2
correct_average = (score1 + score2) / 2
print(wrong_average)
print(correct_average)</code></pre><p>برنامه اول بدون خطای Python اجرا می‌شود، اما میانگین اشتباه است؛ تقدم عملگرها باعث می‌شود فقط score2 تقسیم بر ۲ شود. پرانتز ترتیب موردنظر را روشن می‌کند. خطای منطقی را با مقایسه نتیجه با محاسبه دستی پیدا می‌کنیم.</p>
<h2>۵. خواندن Traceback</h2><p>Traceback مسیر فراخوانی تابع‌ها تا محل خطا را نشان می‌دهد. نام فایل، شماره خط و نوع خطا را بخوان. پایین پیام معمولاً نوع و توضیح خطا قرار دارد. شماره خط نقطه شروع بررسی است؛ گاهی علت واقعی در مقداری است که چند خط پیش‌تر ساخته شده است.</p>
<h2>۶. روش هفت‌مرحله‌ای عیب‌یابی</h2><ol><li>پیام کامل خطا را بخوان.</li><li>نوع خطا را مشخص کن: نحوی، زمان اجرا یا منطقی.</li><li>فایل و شماره خط را پیدا کن.</li><li>مقادیر متغیرهای مهم را بررسی کن.</li><li>مشکل را به کوچک‌ترین مثال قابل تکرار تبدیل کن.</li><li>یک تغییر مشخص انجام بده.</li><li>دوباره اجرا کن و حالت‌های مرزی را هم بیازمای.</li></ol>
<h2>۷. الگوریتم و Flowchart</h2><pre><code>START
RUN program
IF error appears
    READ error type and line
    CLASSIFY the problem
    CREATE a small reproducible test
    FIX one cause
    RUN tests again
ELSE
    VERIFY expected output
END IF
END</code></pre><div class='flowchart'><div class='flow-node'>START: Run program</div><div class='flow-arrow'>↓</div><div class='flow-node flow-decision'>Error appears?</div><div class='flow-arrow'>Yes ↓</div><div class='flow-node'>Read traceback and classify</div><div class='flow-arrow'>↓</div><div class='flow-node'>Build a small test</div><div class='flow-arrow'>↓</div><div class='flow-node'>Fix one cause and rerun</div><div class='flow-arrow'>No → Verify expected output</div><div class='flow-node'>END</div></div>
<h2>۸. پروژه اول: اصلاح سه نوع خطا</h2><pre><code># Syntax correction
age = 20
if age >= 18:
    print('Adult')

# Runtime protection
values = [4, 8, 12]
position = 2
if 0 <= position < len(values):
    print(values[position])

# Logic correction
a = 80
b = 90
average = (a + b) / 2
print('Average:', average)</code></pre><p>برای هر بخش ابتدا نسخه نادرست را جداگانه اجرا کن و نوع خطا یا خروجی نادرست را ثبت کن. سپس نسخه اصلاح‌شده را اجرا و دلیل اصلاح را با زبان خودت بنویس.</p>
<h2>۹. پروژه دوم: اعتبارسنجی گزارش نمره</h2><pre><code>def calculate_average(scores):
    if not isinstance(scores, list):
        raise TypeError('scores must be a list')
    if not scores:
        return None
    for score in scores:
        if not isinstance(score, (int, float)):
            raise TypeError('every score must be numeric')
        if not 0 <= score <= 100:
            raise ValueError('score must be from 0 to 100')
    return sum(scores) / len(scores)

print(calculate_average([80, 90, 75]))</code></pre><p>isinstance نوع داده را بررسی می‌کند. TypeError برای نوع نامناسب و ValueError برای مقدار خارج از محدوده است. این تابع جلوی داده نامعتبر را پیش از محاسبه می‌گیرد.</p>
<h2>۱۰. تمرین‌ها و خطاهای رایج</h2><ol><li>یک SyntaxError عمدی بساز و اصلاح کن.</li><li>IndexError ایجاد کن و محدوده اندیس را بررسی کن.</li><li>ZeroDivisionError را شناسایی کن.</li><li>خطای منطقی میانگین را با محاسبه دستی اصلاح کن.</li><li>Traceback یک برنامه ساده را بخوان و شماره خط را پیدا کن.</li><li>برای ورودی سن، نوع و مقدار را بررسی کن.</li><li>یک مشکل را به مثال کوچک قابل تکرار تبدیل کن.</li><li>تفاوت سه دسته خطا را با مثال خودت توضیح بده.</li></ol><ul><li>نادیده‌گرفتن پیام کامل Traceback.</li><li>تغییر چند بخش هم‌زمان.</li><li>فرض اینکه هر خروجی غلط، SyntaxError است.</li><li>آزمایش‌نکردن ورودی خالی، صفر، منفی و مرزی.</li><li>پنهان‌کردن خطا بدون فهم علت.</li></ul>
` ,quiz:[['SyntaxError معمولاً به چه معناست؟',['نقض قواعد نوشتاری','قطع اینترنت','فهرست مرتب'],0],['IndexError چه زمانی رخ می‌دهد؟',['دسترسی به اندیس خارج از محدوده','چاپ متن','تعریف تابع'],0],['خطای منطقی چه ویژگی دارد؟',['برنامه اجرا می‌شود اما نتیجه غلط است','همیشه مانع شروع می‌شود','فقط نصب بسته است'],0],['Traceback چه کمکی می‌کند؟',['مسیر فراخوانی و محل خطا را نشان می‌دهد','ظاهر را عوض می‌کند','فایل را فشرده می‌کند'],0],['روش بهتر عیب‌یابی چیست؟',['تغییر تصادفی چند خط','ساخت مثال کوچک و اصلاح یک علت','نادیده‌گرفتن خطا'],1]]},
46:{title:'درس چهل‌وششم: مدیریت استثنا با try و except',lead:'با مدیریت استثنا می‌توانی خطاهای قابل پیش‌بینی را به پیام روشن تبدیل کنی و برنامه را در برابر ورودی نامعتبر مقاوم‌تر بسازی.',sections:`
<h2>۱. Exception چیست؟</h2><p>هنگام اجرا ممکن است متن به عدد تبدیل نشود، فایل پیدا نشود یا تقسیم بر صفر رخ دهد. Python برای بسیاری از این وضعیت‌ها Exception ایجاد می‌کند. اگر استثنا مدیریت نشود، اجرای عادی آن بخش متوقف و Traceback نمایش داده می‌شود. هدف مدیریت استثنا پنهان‌کردن همه خطاها نیست؛ هدف پاسخ مناسب به وضعیت‌های قابل پیش‌بینی است.</p>
<h2>۲. ساختار try و except</h2><pre><code>try:
    number = int(input('Enter an integer: '))
    print('You entered:', number)
except ValueError:
    print('Please enter a valid whole number.')</code></pre><p>کد مستعد خطا در try قرار می‌گیرد. اگر تبدیل موفق باشد، print اجرا می‌شود. اگر متن عدد صحیح نباشد، ValueError رخ می‌دهد و بخش except اجرا می‌شود. کاربر پیام راهنما می‌بیند، نه اینکه با پیام فنی نامفهوم روبه‌رو شود.</p>
<h2>۳. چند نوع استثنا و else</h2><pre><code>try:
    numerator = float(input('Numerator: '))
    denominator = float(input('Denominator: '))
    result = numerator / denominator
except ValueError:
    print('Enter numeric values.')
except ZeroDivisionError:
    print('Denominator cannot be zero.')
else:
    print('Result:', result)</code></pre><p>هر except یک نوع خطای مشخص را می‌گیرد. ValueError برای ورودی غیرعددی و ZeroDivisionError برای تقسیم بر صفر است. else فقط وقتی اجرا می‌شود که در try استثنایی رخ نداده باشد.</p>
<h2>۴. گرفتن پیام خطا با as</h2><pre><code>try:
    value = int('abc')
except ValueError as error:
    print('Conversion failed:', error)</code></pre><p>با as به شیء استثنا نام می‌دهیم. پیام فنی آن برای توسعه‌دهنده مفید است؛ برای کاربر نهایی معمولاً پیام ساده‌تر و محترمانه‌تر بنویس.</p>
<h2>۵. چرا except کلی خطر دارد؟</h2><p>گرفتن همه خطاها با except بدون نوع مشخص ممکن است مشکل‌های پیش‌بینی‌نشده را پنهان کند و عیب‌یابی را دشوار سازد. استثنایی را بگیر که واقعاً انتظارش را داری. اگر خطایی غیرمنتظره است، نباید بی‌صدا نادیده گرفته شود.</p>
<h2>۶. اعتبارسنجی در حلقه</h2><pre><code>while True:
    text = input('Enter age: ')
    try:
        age = int(text)
        if age < 0:
            print('Age cannot be negative.')
            continue
        print('Accepted:', age)
        break
    except ValueError:
        print('Please enter digits such as 18.')</code></pre><p>حلقه تا ورود مقدار معتبر ادامه دارد. اگر تبدیل شکست بخورد، except پیام می‌دهد. اگر سن منفی باشد، continue به ابتدای حلقه برمی‌گردد. با مقدار معتبر، break حلقه را پایان می‌دهد.</p>
<h2>۷. الگوریتم و Flowchart</h2><pre><code>START
REPEAT
    INPUT text
    TRY convert text to integer
        IF value is in allowed range
            DISPLAY accepted value
            STOP LOOP
        ELSE
            DISPLAY range message
        END IF
    CATCH ValueError
        DISPLAY numeric input message
UNTIL valid input
END</code></pre><div class='flowchart'><div class='flow-node'>START</div><div class='flow-arrow'>↓</div><div class='flow-node'>Ask for integer</div><div class='flow-arrow'>↓</div><div class='flow-node flow-decision'>Conversion successful?</div><div class='flow-arrow'>No → Show error and retry</div><div class='flow-node flow-decision'>Value in allowed range?</div><div class='flow-arrow'>No → Show range message</div><div class='flow-node'>Display accepted value → END</div></div>
<h2>۸. پروژه اول: ماشین‌حساب مقاوم</h2><pre><code>def calculator():
    try:
        first = float(input('First number: '))
        operator = input('Operator (+, -, *, /): ')
        second = float(input('Second number: '))
        if operator == '+':
            result = first + second
        elif operator == '-':
            result = first - second
        elif operator == '*':
            result = first * second
        elif operator == '/':
            result = first / second
        else:
            print('Unknown operator.')
            return
        print('Result:', result)
    except ValueError:
        print('Please enter valid numbers.')
    except ZeroDivisionError:
        print('Division by zero is not allowed.')

calculator()</code></pre><p>float ورودی را به عدد اعشاری تبدیل می‌کند. شرط‌ها عملگر را انتخاب می‌کنند. اگر عملگر ناشناخته باشد، return تابع را پایان می‌دهد. دو except خطاهای قابل پیش‌بینی را جداگانه مدیریت می‌کنند. برنامه را با متن غیرعددی و تقسیم بر صفر آزمایش کن.</p>
<h2>۹. پروژه دوم: ثبت سه نمره معتبر</h2><pre><code>def read_score():
    while True:
        try:
            score = float(input('Enter score (0-100): '))
            if not 0 <= score <= 100:
                print('Score must be between 0 and 100.')
                continue
            return score
        except ValueError:
            print('Please enter a numeric score.')

scores = []
for index in range(3):
    print('Student', index + 1)
    scores.append(read_score())
average = sum(scores) / len(scores)
print('Class average:', round(average, 2))</code></pre><p>تابع read_score تا دریافت نمره معتبر تکرار می‌کند. شرط زنجیره‌ای بازه ۰ تا ۱۰۰ را بررسی می‌کند. سه نمره در فهرست ذخیره می‌شوند و سپس میانگین به دست می‌آید. تمرین توسعه: تعداد نمره‌ها را از کاربر بگیر و مثبت بودن آن را نیز بررسی کن.</p>
<h2>۱۰. تمرین‌ها</h2><ol><li>تبدیل input به int را با ValueError مدیریت کن.</li><li>تقسیم دو عدد را با ZeroDivisionError امن کن.</li><li>برای چند نوع خطا except جدا بنویس.</li><li>با else پیام موفقیت را فقط در نبود خطا نمایش بده.</li><li>با as پیام استثنا را در محیط تمرینی بخوان.</li><li>حلقه‌ای بساز که تا ورود عدد بین ۱ و ۱۰ ادامه یابد.</li><li>ماشین‌حساب را برای عملگر توان گسترش بده.</li><li>توضیح بده چرا except کلی می‌تواند عیب‌یابی را دشوار کند.</li></ol>
<h2>۱۱. خطاهای رایج و جمع‌بندی</h2><ul><li>قرار دادن کدهای نامرتبط بسیار زیاد در یک try.</li><li>گرفتن همه Exceptionها بدون دلیل.</li><li>نمایش پیام موفقیت در حالی که عملیات شکست خورده است.</li><li>فراموش‌کردن اینکه except فقط خطاهای داخل محدوده try را می‌گیرد.</li><li>استفاده از break یا continue بیرون حلقه.</li><li>مدیریت خطا بدون بررسی محدوده و اعتبار ورودی.</li></ul><p>try بخش حساس اجرا را مشخص می‌کند؛ except پاسخ خطای مشخص را می‌سازد؛ as شیء خطا را در اختیار می‌گذارد؛ else فقط در نبود استثنا اجرا می‌شود. finally را در درس بعدی می‌آموزی.</p>
` ,quiz:[['کد مستعد خطا کجا قرار می‌گیرد؟',['try','except','else'],0],['int(abc) چه استثنایی می‌دهد؟',['ValueError','ZeroDivisionError','IndexError'],0],['else چه زمانی اجرا می‌شود؟',['وقتی در try خطایی رخ ندهد','همیشه قبل از try','فقط هنگام خطا'],0],['as error چه می‌کند؟',['شیء خطا را با نام error در دسترس می‌گذارد','خطا را به عدد تبدیل می‌کند','بسته نصب می‌کند'],0],['چرا except کلی را بی‌دلیل به کار نمی‌بریم؟',['ممکن است خطاهای غیرمنتظره را پنهان کند','همیشه سریع‌تر است','فقط روی موبایل کار می‌کند'],0]]}
};
const previous=window.openLesson;
window.openLesson=function(number){
 const lesson=lessons[number];
 if(!lesson)return previous(number);
 if(number>state.unlocked){toast('ابتدا درس‌های قبلی را تکمیل کن.');return;}
 showPage('lesson');
 const quiz=lesson.quiz.map((q,i)=>'<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((v,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+v+'</label>').join('')+'</div>').join('');
 $('#lessonContent').innerHTML='<section class="lesson-reading"><span class="eyebrow">درس‌های مهارت‌های ماژول و ابزار · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> هر مثال را در VS Code اجرا کن، کد را تغییر بده و خروجی را پیش‌بینی کن. هر دو پروژه را خودت از نو بساز و تمرین‌ها را پاسخ بده. زمان پیشنهادی: ۷۵ تا ۱۲۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>'+quiz+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>تکمیل درس</h2><p>مثال‌ها را اجرا و دو پروژه را خودت پیاده‌سازی کن. آزمون باید حداقل ۸۰ امتیاز داشته باشد.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button></div></section>';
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