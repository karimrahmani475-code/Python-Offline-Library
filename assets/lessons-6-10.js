/* Python curriculum: lessons 6–10 — detailed Persian edition */
(function(){
const lessons={
6:{
title:"درس ششم: دریافت ورودی از کاربر با input",
lead:"یاد می‌گیری برنامه فقط پیام نمایش ندهد؛ بلکه اطلاعات را از کاربر دریافت کند، آن‌ها را در متغیر نگه دارد و پاسخ مناسب بسازد.",
sections:`
<h2>۱. ورودی چیست؟</h2><p>در برنامه‌های تعاملی، <b>Input (ورودی)</b> اطلاعاتی است که از بیرون برنامه دریافت می‌شود؛ مانند نام، سن، تعداد کتاب یا یک پیام. در درس‌های قبلی با <code>print()</code> خروجی را نمایش دادیم. اکنون از <code>input()</code> برای دریافت داده استفاده می‌کنیم.</p>
<h2>۲. شکل ساده input</h2><pre><code>name = input("نام خود را وارد کن: ")
print("سلام", name)</code></pre><p><b>خروجی نمونه:</b></p><pre><code>نام خود را وارد کن: سارا
سلام سارا</code></pre><p>وقتی برنامه به <code>input()</code> می‌رسد، اجرای همان بخش منتظر ورود کاربر می‌ماند. متن داخل پرانتز پیام راهنما است. پس از فشردن Enter، مقدار واردشده به‌صورت رشته برگردانده می‌شود.</p>
<h2>۳. چرا نتیجه input رشته است؟</h2><p>حتی اگر کاربر عدد ۲۵ را وارد کند، <code>input()</code> مقدار متنی <code>"25"</code> را برمی‌گرداند، نه عدد صحیح ۲۵. دلیلش این است که تابع ورودی عمومی، متن واردشده را دریافت می‌کند و نمی‌تواند بدون تصمیم برنامه حدس بزند آن متن چه نوع داده‌ای باید باشد.</p>
<pre><code>age_text = input("سن را وارد کن: ")
print(age_text)
print(type(age_text))</code></pre><pre><code>سن را وارد کن: 16
16
&lt;class 'str'&gt;</code></pre>
<h2>۴. دریافت چند ورودی</h2><pre><code>first_name = input("نام: ")
city = input("شهر: ")
print("نام:", first_name)
print("شهر:", city)</code></pre><p>هر فراخوانی <code>input()</code> یک بار ورودی می‌گیرد. مقدار هر ورودی در متغیر جداگانه ذخیره می‌شود تا بعداً بتوانیم از آن استفاده کنیم.</p>
<h2>۵. ورودی خالی و فاصله‌های اضافی</h2><p>کاربر ممکن است بدون نوشتن چیزی Enter بزند یا ابتدا و انتهای متن فاصله بگذارد. متد <code>strip()</code> فاصله‌های ابتدا و انتهای رشته را حذف می‌کند؛ اما فاصله‌های میان کلمات را نگه می‌دارد.</p>
<pre><code>name = input("نام: ").strip()
if name == "":
    print("نام وارد نشده است.")
else:
    print("خوش آمدی،", name)</code></pre>
<h2>۶. الگوریتم و شبه‌کد</h2><pre><code>START
    INPUT name
    REMOVE surrounding spaces from name
    IF name is empty
        DISPLAY warning
    ELSE
        DISPLAY greeting with name
    END IF
END</code></pre>
<h2>۷. فلوچارت</h2><div class="flowchart"><div class="flow-node">شروع</div><div class="flow-arrow">↓</div><div class="flow-node">دریافت نام</div><div class="flow-arrow">↓</div><div class="flow-node">آیا نام خالی است؟</div><div class="flow-arrow">↓</div><div class="flow-node">بلی: نمایش پیام خطا | خیر: نمایش خوشامدگویی</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۸. پروژه اول: کارت خوشامدگویی شخصی</h2><pre><code>name = input("نام دلخواه: ").strip()
city = input("نام شهر: ").strip()

if not name:
    print("نام را وارد نکردی.")
else:
    print("======================")
    print("به کلاس پایتون خوش آمدی")
    print("نام:", name)
    if city:
        print("شهر:", city)
    print("======================")</code></pre><p><b>توضیح:</b> دو ورودی دریافت می‌شوند. شرط نخست خالی‌نبودن نام را بررسی می‌کند. شرط دوم اختیاری است؛ اگر شهر وارد شده باشد نمایش داده می‌شود. عبارت <code>not name</code> وقتی رشته خالی باشد درست است.</p>
<h2>۹. پروژه دوم: فرم ساده ثبت کتاب</h2><pre><code>title = input("عنوان کتاب: ").strip()
author = input("نویسنده: ").strip()

if title == "" or author == "":
    print("عنوان و نام نویسنده هر دو لازم‌اند.")
else:
    print("--- رسید ثبت کتاب ---")
    print("عنوان:", title)
    print("نویسنده:", author)
    print("وضعیت: ثبت موقت")</code></pre><p>این نسخه اطلاعات را فقط در حافظهٔ اجرای برنامه نگه می‌دارد؛ با بسته‌شدن برنامه ذخیره دائمی انجام نمی‌شود. ذخیره در فایل را در درس‌های آینده می‌آموزیم.</p>
<h2>۱۰. تمرین‌های عملی</h2><ol><li>نام و نام خانوادگی را در دو متغیر جدا بگیر.</li><li>دو ورودی شهر و کشور دریافت و چاپ کن.</li><li>نوع دادهٔ حاصل از input را با type بررسی کن.</li><li>با strip فاصله‌های ابتدا و انتهای نام را حذف کن.</li><li>اگر نام خالی بود پیام مناسب نمایش بده.</li><li>فرم دریافت عنوان فیلم و سال ساخت بساز؛ فعلاً هر دو را به‌صورت متن بگیر.</li><li>پروژه کارت خوشامدگویی را با یک ورودی دیگر توسعه بده.</li><li>توضیح بده چرا input به‌تنهایی عدد تولید نمی‌کند.</li></ol>
<h2>۱۱. خطاهای رایج</h2><ul><li>فراموش‌کردن پرانتزهای <code>input()</code>.</li><li>تصور اینکه ورودی عددی خودکار از نوع int است.</li><li>استفاده از نام متغیر پیش از مقداردهی.</li><li>نادیده‌گرفتن ورودی خالی.</li><li>فراموش‌کردن اینکه متن راهنما فقط پیام است و خودش مقدار ورودی را اعتبارسنجی نمی‌کند.</li></ul>`,
quiz:[
["تابع دریافت ورودی از کاربر کدام است؟",["print()","input()","type()"],1],
["نوع پیش‌فرض مقدار برگشتی input چیست؟",["int","float","str"],2],
["برای حذف فاصله ابتدا و انتهای متن از چه متدی استفاده می‌شود؟",["strip()","append()","sort()"],0],
["اگر کاربر فقط Enter بزند، مقدار ورودی معمولاً چیست؟",["رشته خالی","عدد صفر","None"],0],
["کدام دستور ورودی را در متغیر name ذخیره می‌کند؟",["name = input()","input = name()","print(name)"],0]
]},
7:{
title:"درس هفتم: تبدیل نوع داده‌ها (Type Casting)",
lead:"تبدیل آگاهانه رشته به عدد و عدد به متن را می‌آموزی و خطاهای رایج تبدیل ورودی‌ها را با مثال و اعتبارسنجی بررسی می‌کنی.",
sections:`
<h2>۱. چرا تبدیل نوع لازم است؟</h2><p>تابع <code>input()</code> متن برمی‌گرداند. اگر بخواهیم دو ورودی را جمع عددی کنیم، باید متن‌های عددی را به نوع عددی تبدیل کنیم. تبدیل نوع یا <b>Type Casting</b> یعنی ساختن مقداری از یک نوع داده بر پایه مقدار نوع دیگر، در صورتی که تبدیل ممکن باشد.</p>
<h2>۲. تبدیل به عدد صحیح با int</h2><pre><code>age_text = input("سن: ")
age = int(age_text)
print("سال آینده:", age + 1)</code></pre><p>اگر ورودی ۱۶ باشد، خروجی «سال آینده: ۱۷» خواهد بود. تابع <code>int()</code> رشته‌ای مانند <code>"16"</code> را به عدد صحیح تبدیل می‌کند؛ اما رشته‌ای مانند <code>"شانزده"</code> قابل تبدیل نیست و خطای <code>ValueError</code> ایجاد می‌کند.</p>
<h2>۳. تبدیل به عدد اعشاری با float</h2><pre><code>price_text = input("قیمت: ")
price = float(price_text)
print("قیمت با مالیات نمونه:", price * 1.05)</code></pre><p><code>float()</code> برای اعداد اعشاری مناسب است. در ورودی معمول پایتون از نقطه برای جداکردن بخش اعشاری استفاده می‌شود؛ مانند <code>12.5</code>.</p>
<h2>۴. تبدیل به رشته با str</h2><pre><code>lesson_number = 6
message = "درس شماره " + str(lesson_number)
print(message)</code></pre><p>علامت <code>+</code> میان دو رشته آن‌ها را به هم وصل می‌کند. برای وصل‌کردن عدد به رشته باید آن عدد را به متن تبدیل کنیم یا از f-string استفاده کنیم.</p>
<h2>۵. تبدیل به bool</h2><p><code>bool()</code> مقدار را به درست یا نادرست تبدیل می‌کند. صفر، رشته خالی و مجموعه خالی نادرست‌اند؛ بسیاری از مقادیر دیگر درست‌اند. نکته مهم: <code>bool("False")</code> برابر True است، چون این رشته خالی نیست. برای تبدیل متن «yes/no» باید خودمان قواعد را تعریف کنیم.</p>
<pre><code>print(bool(0))
print(bool(7))
print(bool(""))
print(bool("False"))</code></pre><pre><code>False
True
False
True</code></pre>
<h2>۶. مدیریت خطای تبدیل</h2><pre><code>value = input("یک عدد صحیح وارد کن: ").strip()
try:
    number = int(value)
    print("دو برابر:", number * 2)
except ValueError:
    print("ورودی باید عدد صحیح باشد.")</code></pre><p>بخش <code>try</code> کدی را در بر می‌گیرد که ممکن است خطا بدهد. اگر تبدیل ناممکن باشد، اجرای برنامه به بخش <code>except ValueError</code> می‌رود؛ برنامه به‌جای متوقف‌شدن ناگهانی پیام قابل فهم نشان می‌دهد.</p>
<h2>۷. الگوریتم و شبه‌کد</h2><pre><code>START
    INPUT text
    TRY convert text to integer
        DISPLAY integer multiplied by 2
    IF conversion fails
        DISPLAY validation message
    END TRY
END</code></pre>
<h2>۸. فلوچارت</h2><div class="flowchart"><div class="flow-node">شروع و دریافت متن</div><div class="flow-arrow">↓</div><div class="flow-node">تلاش برای تبدیل به int</div><div class="flow-arrow">↓</div><div class="flow-node">تبدیل موفق بود؟</div><div class="flow-arrow">↓</div><div class="flow-node">بلی: محاسبه و نمایش | خیر: پیام خطا</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۹. پروژه اول: جمع دو عدد ورودی</h2><pre><code>first_text = input("عدد اول: ").strip()
second_text = input("عدد دوم: ").strip()

try:
    first = float(first_text)
    second = float(second_text)
    print("مجموع:", first + second)
except ValueError:
    print("هر دو ورودی باید عدد باشند.")</code></pre><p>هر ورودی جداگانه تبدیل می‌شود. اگر حتی یکی از آن‌ها عدد معتبر نباشد، پیام خطا نمایش داده می‌شود. از float استفاده کردیم تا عددهای اعشاری هم پذیرفته شوند.</p>
<h2>۱۰. پروژه دوم: تبدیل دقیقه به ساعت و دقیقه</h2><pre><code>text = input("تعداد دقیقه: ").strip()
try:
    total_minutes = int(text)
    if total_minutes < 0:
        print("زمان نمی‌تواند منفی باشد.")
    else:
        hours = total_minutes // 60
        minutes = total_minutes % 60
        print("ساعت:", hours)
        print("دقیقه باقی‌مانده:", minutes)
except ValueError:
    print("لطفاً عدد صحیح وارد کن.")</code></pre><p>عملگر <code>//</code> تقسیم صحیح و <code>%</code> باقی‌مانده تقسیم را به دست می‌آورد. برای ۱۳۵ دقیقه، ساعت ۲ و دقیقه باقی‌مانده ۱۵ است.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>رشته «42» را به int تبدیل و نوع آن را چاپ کن.</li><li>رشته «3.75» را با float تبدیل کن.</li><li>یک عدد را با str به متن تبدیل کن و به پیام اضافه کن.</li><li>نتیجه bool روی صفر، یک، رشته خالی و رشته غیرخالی را پیش‌بینی کن.</li><li>برنامه جمع دو عدد را طوری تغییر بده که تفریق را نیز انجام دهد.</li><li>برنامه‌ای برای تبدیل کیلومتر به متر بنویس.</li><li>ورودی منفی را در پروژه دقیقه رد کن.</li><li>توضیح بده چرا تبدیل «12abc» به int شکست می‌خورد.</li></ol>
<h2>۱۲. خطاهای رایج</h2><ul><li>جمع‌کردن دو رشته عددی و انتظار جمع ریاضی؛ <code>"2" + "3"</code> برابر <code>"23"</code> است.</li><li>تبدیل متن نامعتبر به int یا float بدون مدیریت ValueError.</li><li>تصور اینکه <code>bool("False")</code> مقدار False می‌دهد.</li><li>فراموش‌کردن اعتبارسنجی دامنه؛ تبدیل موفق، لزوماً به معنی مقدار منطقی نیست.</li></ul>`,
quiz:[
["برای تبدیل «25» به عدد صحیح از چه استفاده می‌کنیم؟",["str()","int()","bool()"],1],
["تبدیل رشته نامعتبر به int معمولاً چه خطایی می‌دهد؟",["ValueError","NameError","IndexError"],0],
["نتیجه عبارت «2» + «3» چیست؟",["5","23","خطای قطعی"],1],
["مقدار bool روی رشته غیرخالی False چیست؟",["False","True","None"],1],
["عملگر % چه چیزی را می‌دهد؟",["باقی‌مانده تقسیم","تقسیم اعشاری","توان"],0]
]},
8:{
title:"درس هشتم: عملگرهای ریاضی و اولویت محاسبات",
lead:"جمع، تفریق، ضرب، تقسیم، تقسیم صحیح، باقی‌مانده و توان را می‌شناسی و ترتیب اجرای محاسبات را با پرانتز کنترل می‌کنی.",
sections:`
<h2>۱. عملگر چیست؟</h2><p><b>Operator (عملگر)</b> نمادی است که روی یک یا چند مقدار عملی انجام می‌دهد. در پایتون عملگرهای ریاضی برای ساخت محاسبه‌هایی مانند مجموع، میانگین، تبدیل واحد و محاسبه هزینه به کار می‌روند.</p>
<h2>۲. عملگرهای اصلی</h2><ul><li><code>+</code> جمع</li><li><code>-</code> تفریق</li><li><code>*</code> ضرب</li><li><code>/</code> تقسیم معمولی که نتیجه آن float است.</li><li><code>//</code> تقسیم صحیح؛ بخش اعشاری نتیجه حذف می‌شود و برای اعداد منفی رفتار آن به سمت منفی بی‌نهایت است.</li><li><code>%</code> باقی‌مانده تقسیم</li><li><code>**</code> توان</li></ul>
<pre><code>a = 17
b = 5
print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(2 ** 3)</code></pre><pre><code>22
12
85
3.4
3
2
8</code></pre>
<h2>۳. اولویت عملگرها</h2><p>در یک عبارت، همه عملیات الزاماً از چپ به راست اجرا نمی‌شوند. پرانتز اولویت بالایی دارد؛ سپس توان، سپس ضرب و تقسیم و باقی‌مانده، و بعد جمع و تفریق انجام می‌شوند. برای جلوگیری از ابهام، از پرانتز استفاده کن.</p><pre><code>result1 = 2 + 3 * 4
result2 = (2 + 3) * 4
print(result1)
print(result2)</code></pre><pre><code>14
20</code></pre>
<h2>۴. تقسیم بر صفر</h2><p>تقسیم عدد بر صفر تعریف نشده است و در پایتون خطای <code>ZeroDivisionError</code> ایجاد می‌کند. اگر مخرج از ورودی کاربر می‌آید، پیش از تقسیم آن را بررسی کن.</p><pre><code>numerator = 20
denominator = 0
if denominator == 0:
    print("تقسیم بر صفر مجاز نیست.")
else:
    print(numerator / denominator)</code></pre>
<h2>۵. محاسبه میانگین</h2><pre><code>score1 = 80
score2 = 90
score3 = 70
average = (score1 + score2 + score3) / 3
print("Average:", average)</code></pre><p>پرانتز باعث می‌شود ابتدا نمره‌ها جمع شوند و سپس مجموع بر سه تقسیم شود.</p>
<h2>۶. الگوریتم و شبه‌کد</h2><pre><code>START
    INPUT numerator
    INPUT denominator
    IF denominator equals 0
        DISPLAY error
    ELSE
        SET result = numerator / denominator
        DISPLAY result
    END IF
END</code></pre>
<h2>۷. فلوچارت</h2><div class="flowchart"><div class="flow-node">شروع</div><div class="flow-arrow">↓</div><div class="flow-node">دریافت صورت و مخرج</div><div class="flow-arrow">↓</div><div class="flow-node">مخرج صفر است؟</div><div class="flow-arrow">↓</div><div class="flow-node">بلی: پیام خطا | خیر: انجام تقسیم</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش نتیجه و پایان</div></div>
<h2>۸. پروژه اول: ماشین‌حساب چهارعملی</h2><pre><code>first = float(input("عدد اول: "))
second = float(input("عدد دوم: "))
operation = input("عملگر (+ - * /): ").strip()

if operation == "+":
    result = first + second
elif operation == "-":
    result = first - second
elif operation == "*":
    result = first * second
elif operation == "/":
    if second == 0:
        print("تقسیم بر صفر مجاز نیست.")
    else:
        result = first / second
else:
    print("عملگر شناخته نشد.")

if operation in ["+", "-", "*"] or (operation == "/" and second != 0):
    print("نتیجه:", result)</code></pre><p>این نسخه برای تمرین منطق شرطی است. در پروژه بعدی آن را در برابر ورودی غیرعددی نیز مقاوم می‌کنیم.</p>
<h2>۹. پروژه دوم: محاسبه هزینه خرید</h2><pre><code>price = float(input("قیمت هر واحد: "))
quantity = int(input("تعداد: "))
discount_percent = float(input("درصد تخفیف: "))

if price < 0 or quantity < 0 or not 0 <= discount_percent <= 100:
    print("یکی از مقدارها معتبر نیست.")
else:
    subtotal = price * quantity
    discount = subtotal * discount_percent / 100
    final_price = subtotal - discount
    print("مجموع اولیه:", subtotal)
    print("تخفیف:", discount)
    print("مبلغ نهایی:", final_price)</code></pre><p>در این تمرین فرض می‌کنیم ورودی‌ها عدد معتبرند. بعداً با try/except خطای ورود متن غیرعددی را نیز مدیریت می‌کنیم.</p>
<h2>۱۰. تمرین‌های عملی</h2><ol><li>نتیجه 19 // 4 و 19 % 4 را محاسبه کن.</li><li>عبارت 3 + 4 * 2 را با و بدون پرانتز بررسی کن.</li><li>توان ۵ به ۳ را با عملگر ** به دست بیاور.</li><li>میانگین چهار عدد را محاسبه کن.</li><li>برنامه تقسیم را برای مخرج صفر ایمن کن.</li><li>ماشین‌حساب را با عملگر باقی‌مانده توسعه بده.</li><li>هزینه سه کالا با قیمت‌های متفاوت را محاسبه کن.</li><li>توضیح بده چرا 7 / 2 و 7 // 2 خروجی متفاوت دارند.</li></ol>
<h2>۱۱. خطاهای رایج</h2><ul><li>اشتباه گرفتن <code>/</code> و <code>//</code>.</li><li>فراموش‌کردن پرانتز در محاسبه میانگین.</li><li>تقسیم بر صفر.</li><li>فرض اینکه عملگر + همیشه جمع عددی انجام می‌دهد؛ برای رشته‌ها اتصال متن است.</li><li>نادیده‌گرفتن اعتبارسنجی مقدارهای ورودی.</li></ul>`,
quiz:[
["کدام عملگر توان را محاسبه می‌کند؟",["^","**","//"],1],
["نتیجه 17 // 5 چیست؟",["3","3.4","2"],0],
["نتیجه 17 % 5 چیست؟",["3","2","5"],1],
["کدام عملگر تقسیم معمولی است؟",["/","//","%"],0],
["برای تغییر ترتیب محاسبه از چه استفاده می‌کنیم؟",["کاما","پرانتز","علامت #"],1]
]},
9:{
title:"درس نهم: عملگرهای مقایسه‌ای و منطقی",
lead:"یاد می‌گیری مقدارها را مقایسه کنی، نتیجه True یا False بسازی و شرط‌های چندبخشی را با and، or و not ترکیب کنی.",
sections:`
<h2>۱. مقدار بولی چیست؟</h2><p>نوع داده <code>bool</code> فقط دو مقدار دارد: <code>True</code> و <code>False</code>. عبارت‌های مقایسه‌ای و منطقی معمولاً یکی از این دو مقدار را تولید می‌کنند. این نتیجه پایه تصمیم‌گیری برنامه در درس بعدی است.</p>
<h2>۲. عملگرهای مقایسه‌ای</h2><ul><li><code>==</code> مساوی است؟</li><li><code>!=</code> نابرابر است؟</li><li><code>&gt;</code> بزرگ‌تر از</li><li><code>&lt;</code> کوچک‌تر از</li><li><code>&gt;=</code> بزرگ‌تر یا مساوی</li><li><code>&lt;=</code> کوچک‌تر یا مساوی</li></ul><p>علامت <code>=</code> برای انتساب مقدار به متغیر است، اما <code>==</code> برای مقایسه دو مقدار به کار می‌رود.</p>
<pre><code>age = 16
print(age >= 13)
print(age == 16)
print(age != 18)</code></pre><pre><code>True
True
True</code></pre>
<h2>۳. عملگر and</h2><p>عبارت <code>A and B</code> زمانی درست است که هر دو شرط درست باشند. مثال: دسترسی به یک بخش آموزشی ممکن است هم به ورود کاربر و هم به داشتن مجوز نیاز داشته باشد.</p><pre><code>is_logged_in = True
has_permission = False
print(is_logged_in and has_permission)</code></pre><pre><code>False</code></pre>
<h2>۴. عملگر or</h2><p><code>A or B</code> اگر دست‌کم یکی از دو شرط درست باشد، نتیجه درست می‌دهد.</p><pre><code>is_weekend = False
is_holiday = True
print(is_weekend or is_holiday)</code></pre><pre><code>True</code></pre>
<h2>۵. عملگر not</h2><p><code>not</code> نتیجه بولی را برعکس می‌کند؛ True به False و False به True تبدیل می‌شود.</p><pre><code>is_empty = False
print(not is_empty)</code></pre><pre><code>True</code></pre>
<h2>۶. ترکیب شرط‌ها و پرانتز</h2><pre><code>age = 16
has_card = True
allowed = (age >= 13) and has_card
print(allowed)</code></pre><p>پرانتز گروه‌بندی را روشن می‌کند. در شرط‌های پیچیده، حتی اگر اولویت عملگرها را می‌دانی، پرانتز خوانایی کد را بهتر می‌کند.</p>
<h2>۷. مقایسه رشته‌ها</h2><p>رشته‌ها نیز قابل مقایسه‌اند. مقایسه بر اساس ترتیب نویسه‌ها انجام می‌شود و به بزرگی و کوچکی حروف حساس است. برای مقایسه بدون حساسیت به حروف انگلیسی می‌توان از <code>.lower()</code> استفاده کرد.</p><pre><code>answer = "YES"
print(answer == "yes")
print(answer.lower() == "yes")</code></pre><pre><code>False
True</code></pre>
<h2>۸. الگوریتم و شبه‌کد</h2><pre><code>START
    INPUT score
    INPUT has_submitted_project
    IF score >= 80 AND has_submitted_project
        DISPLAY "Ready"
    ELSE
        DISPLAY "Continue practicing"
    END IF
END</code></pre>
<h2>۹. فلوچارت</h2><div class="flowchart"><div class="flow-node">شروع و دریافت نمره و وضعیت پروژه</div><div class="flow-arrow">↓</div><div class="flow-node">نمره حداقل ۸۰ و پروژه انجام شده؟</div><div class="flow-arrow">↓</div><div class="flow-node">بلی: آماده | خیر: ادامه تمرین</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۱۰. پروژه اول: بررسی شرایط تکمیل تمرین</h2><pre><code>score = 85
project_done = True
quiz_done = True

ready = score >= 80 and project_done and quiz_done
print("آماده تکمیل:", ready)</code></pre><p>هر سه شرط باید درست باشند؛ به همین دلیل از and استفاده شده است. مقدارها را تغییر بده و خروجی را پیش‌بینی کن.</p>
<h2>۱۱. پروژه دوم: بررسی روز تعطیل</h2><pre><code>weekend = input("آخر هفته است؟ (yes/no): ").strip().lower()
holiday = input("تعطیل رسمی است؟ (yes/no): ").strip().lower()

is_weekend = weekend == "yes"
is_holiday = holiday == "yes"

if is_weekend or is_holiday:
    print("امروز تعطیل است.")
else:
    print("امروز روز عادی است.")</code></pre><p>در این پروژه از مقایسه رشته استفاده می‌شود. اگر کاربر چیزی غیر از yes یا no وارد کند، هر دو مقایسه False می‌شوند؛ در نسخه توسعه‌یافته باید ورودی را اعتبارسنجی کنیم.</p>
<h2>۱۲. تمرین‌های عملی</h2><ol><li>بررسی کن 12 بزرگ‌تر از 9 است یا نه.</li><li>تفاوت = و == را با مثال توضیح بده.</li><li>یک شرط بساز که سن حداقل ۱۵ و وضعیت ثبت‌نام True باشد.</li><li>با or بررسی کن یک عدد خارج از بازه ۱ تا ۱۰ است یا نه.</li><li>اثر not را روی True و False آزمایش کن.</li><li>دو رشته را با == مقایسه کن.</li><li>مقایسه بدون حساسیت به حروف را با lower بساز.</li><li>جدول نتیجه چند عبارت and و or را روی کاغذ پیش‌بینی کن و سپس اجرا کن.</li></ol>
<h2>۱۳. خطاهای رایج</h2><ul><li>استفاده از = به‌جای == در مقایسه.</li><li>نوشتن <code>true</code> یا <code>false</code> با حروف کوچک.</li><li>فراموش‌کردن اینکه and به درست‌بودن همه شرط‌ها نیاز دارد.</li><li>استفاده از or وقتی همه شرط‌ها باید درست باشند.</li><li>ترکیب شرط‌های پیچیده بدون پرانتز و توضیح کافی.</li></ul>`,
quiz:[
["نتیجه 5 == 5 چیست؟",["True","False","خطا"],0],
["برای اینکه هر دو شرط درست باشند از چه استفاده می‌شود؟",["or","and","not"],1],
["کدام عملگر نتیجه را معکوس می‌کند؟",["not","and","=="],0],
["علامت نابرابری کدام است؟",["=","!=","<="],1],
["برای مقایسه رشته بدون حساسیت به حروف انگلیسی کدام روش مناسب است؟",["lower()","append()","int()"],0]
]},
10:{
title:"درس دهم: ساختارهای شرطی if، elif و else",
lead:"برنامه را قادر می‌سازی بر اساس شرایط مختلف تصمیم بگیرد؛ بلوک‌های کد، تورفتگی، شاخه‌های متعدد و اعتبارسنجی ساده را تمرین می‌کنی.",
sections:`
<h2>۱. تصمیم‌گیری در برنامه</h2><p>برنامه همیشه نباید همه دستورها را بدون توجه به وضعیت اجرا کند. گاهی باید با توجه به مقدار ورودی تصمیم بگیرد؛ برای مثال اگر نمره به حد مشخصی رسید پیام قبولی بدهد، در غیر آن پیام دیگری نشان دهد. ساختار شرطی این امکان را فراهم می‌کند.</p>
<h2>۲. ساختار if</h2><pre><code>temperature = 28
if temperature > 25:
    print("هوا گرم است.")</code></pre><p>کلمه <code>if</code> شرط را آغاز می‌کند. پس از شرط دونقطه <code>:</code> می‌آید و دستورهای داخل بلوک با تورفتگی نوشته می‌شوند. اگر شرط True باشد، بلوک اجرا می‌شود؛ اگر False باشد، از آن عبور می‌کنیم.</p>
<h2>۳. شاخه else</h2><pre><code>number = 7
if number % 2 == 0:
    print("زوج")
else:
    print("فرد")</code></pre><p>شاخه else وقتی اجرا می‌شود که شرط if درست نباشد. در این مثال باقی‌مانده تقسیم بر دو مشخص می‌کند عدد زوج است یا فرد.</p>
<h2>۴. چند حالت با elif</h2><pre><code>score = 76
if score >= 90:
    print("عالی")
elif score >= 80:
    print("بسیار خوب")
elif score >= 60:
    print("قبول")
else:
    print("نیاز به تمرین بیشتر")</code></pre><p><code>elif</code> کوتاه‌شده else if است. پایتون شرط‌ها را از بالا به پایین بررسی می‌کند و نخستین شاخه‌ای را اجرا می‌کند که شرط آن درست باشد؛ سپس از کل ساختار خارج می‌شود. ترتیب شرط‌ها بنابراین مهم است.</p>
<h2>۵. تورفتگی (Indentation)</h2><p>در پایتون تورفتگی فقط برای زیبایی نیست؛ مرز بلوک کد را مشخص می‌کند. معمولاً چهار فاصله برای هر سطح تورفتگی استفاده می‌شود. دستورهایی که متعلق به یک بلوک‌اند باید هم‌سطح باشند. ترکیب نامنظم Tab و فاصله ممکن است خطا ایجاد کند.</p>
<h2>۶. شرط‌های تو در تو</h2><pre><code>age = 16
has_permission = True

if age >= 13:
    if has_permission:
        print("دسترسی آموزشی مجاز است.")
    else:
        print("مجوز لازم است.")
else:
    print("شرط سنی آموزشی برقرار نیست.")</code></pre><p>شرط دوم فقط وقتی بررسی می‌شود که شرط نخست درست باشد. برای مسئله ساده می‌توان این منطق را با and هم نوشت؛ انتخاب روش باید خوانایی را حفظ کند.</p>
<h2>۷. اعتبارسنجی بازه</h2><pre><code>score = 84
if 0 <= score <= 100:
    print("نمره معتبر است.")
else:
    print("نمره باید بین صفر و صد باشد.")</code></pre><p>پایتون مقایسه زنجیره‌ای را پشتیبانی می‌کند. عبارت بالا معادل بررسی هم‌زمان <code>score >= 0</code> و <code>score <= 100</code> است.</p>
<h2>۸. الگوریتم و شبه‌کد</h2><pre><code>START
    INPUT score
    IF score is less than 0 OR greater than 100
        DISPLAY invalid score
    ELSE IF score >= 60
        DISPLAY passed
    ELSE
        DISPLAY needs practice
    END IF
END</code></pre>
<h2>۹. فلوچارت</h2><div class="flowchart"><div class="flow-node">شروع و دریافت نمره</div><div class="flow-arrow">↓</div><div class="flow-node">نمره خارج از بازه است؟</div><div class="flow-arrow">↓ خیر</div><div class="flow-node">نمره حداقل ۶۰ است؟</div><div class="flow-arrow">↓</div><div class="flow-node">بلی: قبول | خیر: نیاز به تمرین</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۱۰. پروژه اول: ارزیابی نمره</h2><pre><code>text = input("نمره از صفر تا صد: ").strip()
try:
    score = float(text)
    if not 0 <= score <= 100:
        print("نمره خارج از محدوده است.")
    elif score >= 90:
        print("سطح: عالی")
    elif score >= 80:
        print("سطح: بسیار خوب")
    elif score >= 60:
        print("وضعیت: قبول")
    else:
        print("وضعیت: نیازمند تمرین")
except ValueError:
    print("لطفاً یک عدد معتبر وارد کن.")</code></pre><p>در این پروژه ابتدا تبدیل نوع انجام می‌شود، سپس بازه بررسی می‌شود و در پایان سطح نمره تعیین می‌شود. بررسی بازه باید پیش از دسته‌بندی نمره باشد تا مقادیر نامعتبر پذیرفته نشوند.</p>
<h2>۱۱. پروژه دوم: انتخاب‌گر عملیات ساده</h2><pre><code>first = 12
second = 4
choice = input("عملیات را انتخاب کن (+، -، *، /): ").strip()

if choice == "+":
    print(first + second)
elif choice == "-":
    print(first - second)
elif choice == "*":
    print(first * second)
elif choice == "/":
    if second == 0:
        print("تقسیم بر صفر مجاز نیست.")
    else:
        print(first / second)
else:
    print("گزینه ناشناخته است.")</code></pre><p>عددها در این نسخه ثابت‌اند تا تمرکز روی انتخاب شاخه‌ها باشد. در درس‌های بعدی ورودی عددی و اعتبارسنجی کامل‌تر را ترکیب می‌کنیم.</p>
<h2>۱۲. تمرین‌های عملی</h2><ol><li>برنامه‌ای بنویس که مثبت، منفی یا صفر بودن عدد را تشخیص دهد.</li><li>زوج یا فرد بودن عدد را با if و else تعیین کن.</li><li>سه سطح برای نمره تعریف کن.</li><li>نمره کمتر از صفر یا بیشتر از صد را رد کن.</li><li>یک شرط تو در تو برای بررسی دو ویژگی بساز.</li><li>برنامه انتخاب‌گر عملیات را با ورودی دو عدد توسعه بده.</li><li>ترتیب elifها را عوض کن و توضیح بده چرا ممکن است نتیجه تغییر کند.</li><li>برای یک مسئله روزمره، الگوریتم شرطی و فلوچارت طراحی کن.</li></ol>
<h2>۱۳. خطاهای رایج</h2><ul><li>فراموش‌کردن دونقطه پس از if، elif یا else.</li><li>تورفتگی نادرست یا ناهمسان.</li><li>قرار دادن شرط عمومی پیش از شرط خاص؛ در نتیجه شاخه خاص هرگز اجرا نمی‌شود.</li><li>فراموش‌کردن else برای حالت‌های باقی‌مانده، وقتی پوشش همه حالت‌ها لازم است.</li><li>بررسی‌نکردن اعتبار ورودی پیش از استفاده.</li></ul>`,
quiz:[
["کدام کلمه برای آغاز شرط استفاده می‌شود؟",["for","if","def"],1],
["وقتی شرط if نادرست باشد و حالت جایگزین داشته باشیم از چه استفاده می‌کنیم؟",["else","import","return"],0],
["برای بررسی چند شرط پیاپی از چه استفاده می‌شود؟",["elif","while","class"],0],
["دونقطه پس از if چه نقشی دارد؟",["آغاز بلوک شرطی","پایان برنامه","تبدیل نوع"],0],
["در ساختار elif کدام شاخه اجرا می‌شود؟",["همه شاخه‌ها","نخستین شرط درست","آخرین شاخه همیشه"],1]
]}
};
const previousOpenLesson=window.openLesson;
window.openLesson=function(number){
 const lesson=lessons[number];
 if(!lesson)return previousOpenLesson(number);
 if(number>state.unlocked){toast("ابتدا درس‌های قبلی را تکمیل کن.");return;}
 showPage("lesson");
 const quizHtml=lesson.quiz.map((q,i)=>'<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((choice,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+choice+'</label>').join("")+'</div>').join("");
 $("#lessonContent").innerHTML='<section class="lesson-reading"><span class="eyebrow">مبانی پایتون · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> هر کد را خودت تایپ کن، خروجی را پیش‌بینی کن و سپس اجرا کن. پروژه اول را با راهنمایی و پروژه دوم را مستقل انجام بده. زمان پیشنهادی: ۶۰ تا ۹۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>'+quizHtml+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>شرایط تکمیل درس</h2><p>پروژه‌ها را اجرا کن، تمرین‌ها را حل کن و در آزمون حداقل ۸۰ امتیاز بگیر.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button><p id="completionHint" class="muted">ابتدا به هر پنج پرسش پاسخ بده.</p></div></section>';
 let passed=false;
 $("#submitDetailedQuiz").onclick=async()=>{
  let score=0,answered=0;
  lesson.quiz.forEach((q,i)=>{const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}});
  if(answered!==5){$("#detailedQuizResult").textContent="لطفاً به هر پنج پرسش پاسخ بده.";passed=false;$("#completeDetailedLesson").disabled=true;return;}
  passed=score>=80;
  $("#detailedQuizResult").textContent="نمره: "+score+" از ۱۰۰. "+(passed?"آزمون را قبول شدی.":"برای قبولی حداقل ۸۰ امتیاز لازم است؛ دوباره تلاش کن.");
  if(backendOnline&&backendStudentId){try{await apiRequest("/api/students/"+backendStudentId+"/quiz",{method:"POST",body:JSON.stringify({lesson_id:number,score})});}catch(error){toast("نمره بررسی شد؛ ذخیره پایگاه داده انجام نشد.");}}
  $("#completeDetailedLesson").disabled=!passed;
  $("#completionHint").textContent=passed?"آزمون قبول شد؛ پروژه‌ها را نیز انجام بده.":"برای بازشدن درس بعدی حداقل ۸۰ امتیاز لازم است.";
 };
 $("#completeDetailedLesson").onclick=()=>{
  if(!passed)return;
  if(!state.done.includes(number))state.done.push(number);
  state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));
  save();renderLessons();toast("درس "+fa(number)+" تکمیل شد.");showPage("courses");
 };
};
})();