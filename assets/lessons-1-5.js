/* Python curriculum: lessons 1–5 — foundational detailed Dari edition */
(function(){
const lessons={
1:{
title:"درس اول: آشنایی عمیق با پایتون و طرز فکر برنامه‌نویسی",
lead:"در این درس فقط نام پایتون را حفظ نمی‌کنی؛ می‌آموزی برنامه چیست، دستورها چگونه اجرا می‌شوند، پایتون چه کاربردهایی دارد و چگونه از یک مسئله ساده به راه‌حل مرحله‌به‌مرحله برسی.",
sections:`
<h2>۱. برنامه‌نویسی چیست؟</h2>
<p>کمپیوتر وسیله‌ای است که دستورها را اجرا می‌کند. خودش از هدف ما خبر ندارد؛ ما باید کار مورد نظر را به دستورهای روشن، دقیق و مرتب تبدیل کنیم. به مجموعه دستورهایی که برای انجام یک کار نوشته می‌شود <b>Program (برنامه)</b> می‌گوییم و نوشتن این دستورها <b>Programming (برنامه‌نویسی)</b> نام دارد.</p>
<p>مثلاً اگر بخواهیم میانگین سه نمره را محاسبه کنیم، باید نمره‌ها را دریافت کنیم، آن‌ها را جمع کنیم، مجموع را بر تعداد نمره‌ها تقسیم کنیم و نتیجه را نمایش بدهیم. این مراحل باید دقیق باشند؛ چون کمپیوتر منظور پنهان ما را حدس نمی‌زند.</p>
<h2>۲. Python چیست؟</h2>
<p><b>Python (پایتون)</b> یک زبان برنامه‌نویسی سطح‌بالا، عمومی و چندمنظوره است. سطح‌بالا بودن یعنی نوشتن و خواندن کد آن برای انسان نسبتاً آسان است و بسیاری از جزئیات سطح پایین کمپیوتر را از ما پنهان می‌کند. پایتون در توسعه وب، خودکارسازی کارها، تحلیل داده، آموزش ماشین، هوش مصنوعی، آزمایش نرم‌افزار و ساخت ابزارهای علمی استفاده می‌شود.</p>
<p>پایتون رایگان و متن‌باز است و کتابخانه‌های فراوانی دارد. با این حال، هیچ زبانی برای همه کارها بهترین نیست. انتخاب زبان به نوع پروژه، سرعت مورد نیاز، ابزارها و مهارت تیم بستگی دارد.</p>
<h2>۳. مفسر و اجرای برنامه</h2>
<p><b>Interpreter (مفسر)</b> برنامه‌ای است که کد پایتون را می‌خواند و اجرای آن را مدیریت می‌کند. فایل پایتون معمولاً پسوند <code>.py</code> دارد. وقتی می‌نویسیم <code>main.py</code>، این نام به سیستم می‌گوید که فایل شامل کد پایتون است؛ پسوند به‌تنهایی تضمین نمی‌کند که کد درست باشد.</p>
<h2>۴. نخستین دستور قابل اجرا</h2>
<pre><code>print("سلام، پایتون!")
print("من برنامه‌نویسی را مرحله‌به‌مرحله یاد می‌گیرم.")</code></pre>
<p><b>خروجی:</b></p><pre><code>سلام، پایتون!
من برنامه‌نویسی را مرحله‌به‌مرحله یاد می‌گیرم.</code></pre>
<ul><li><code>print</code> یک تابع آماده پایتون برای نمایش مقدار در خروجی است.</li><li>پرانتز <code>()</code> محل فرستادن اطلاعات به تابع است.</li><li>متن داخل کوتیشن، یک مقدار متنی یا <code>String</code> است.</li><li>هر فراخوانی <code>print</code> در این مثال یک خط خروجی می‌سازد.</li></ul>
<h2>۵. الگوریتم و شبه‌کد</h2>
<p><b>Algorithm (الگوریتم)</b> راه‌حل مرحله‌بندی‌شده یک مسئله است. الگوریتم باید روشن، محدود و قابل اجرا باشد.</p>
<pre><code>START
    DISPLAY "Hello, Python!"
    DISPLAY "I am learning programming."
END</code></pre>
<p>شبه‌کد (Pseudocode) زبان رسمی پایتون نیست؛ راهی ساده برای توضیح منطق راه‌حل پیش از نوشتن کد واقعی است.</p>
<h2>۶. فلوچارت</h2>
<div class="flowchart"><div class="flow-node">شروع (Start)</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش پیام نخست</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش پیام دوم</div><div class="flow-arrow">↓</div><div class="flow-node">پایان (End)</div></div>
<h2>۷. پروژه اول: کارت معرفی ساده</h2>
<p>هدف: سه خط اطلاعات درباره یک برنامه آموزشی نمایش بدهی. این پروژه از تو می‌خواهد متن، کوتیشن و چند دستور <code>print</code> را درست استفاده کنی.</p>
<pre><code>print("======================")
print("     PYTHON LEARNER")
print("======================")
print("Course: Python Basics")
print("Goal: Build useful programs")
print("Status: Learning step by step")
print("======================")</code></pre>
<p><b>تشریح خط‌به‌خط:</b> خط‌های اول و سوم و آخر خط جداکننده می‌سازند؛ خط دوم عنوان را نشان می‌دهد؛ سه خط بعدی مشخصات کارت را نمایش می‌دهند. متن را می‌توانی با اطلاعات ساختگی و غیرحساس عوض کنی.</p>
<h2>۸. پروژه دوم: رسید ساده کتابخانه</h2>
<pre><code>print("PYTHON STUDY LIBRARY")
print("--------------------")
print("Item: Python lesson")
print("Quantity: 1")
print("Status: Borrowed")
print("--------------------")
print("Thank you for learning!")</code></pre>
<p>این پروژه هنوز محاسبه یا ذخیره‌سازی ندارد؛ هدفش تمرین ترتیب دستورها و ساخت خروجی خوانا است. در درس‌های بعدی اطلاعات را از کاربر می‌گیریم و محاسبه می‌کنیم.</p>
<h2>۹. تمرین‌های عملی</h2><ol><li>با زبان خودت توضیح بده برنامه‌نویسی چیست.</li><li>سه کاربرد پایتون را نام ببر و برای هر کدام یک مثال بنویس.</li><li>کد پروژه اول را تایپ کن و خروجی را پیش از اجرا حدس بزن.</li><li>یک خط جدید به کارت معرفی اضافه کن.</li><li>فرق کد منبع و خروجی برنامه را توضیح بده.</li><li>شبه‌کد پروژه رسید را در چهار مرحله بنویس.</li><li>یک دستور <code>print</code> با متن انگلیسی و یک دستور با متن دری بساز.</li><li>اگر کوتیشن پایانی حذف شود چه نوع مشکلی رخ می‌دهد؟</li></ol>
<h2>۱۰. خطاهای رایج و نکته‌های مهم</h2><ul><li>نام تابع <code>print</code> به حروف کوچک نوشته می‌شود؛ <code>Print</code> نام یکسانی نیست.</li><li>رشته متنی باید با کوتیشن باز و بسته شود.</li><li>کد را بهتر است خودت تایپ کنی، نه اینکه تنها آن را کپی کنی.</li><li>خروجی درست یک مثال ساده به معنی تسلط بر کل پایتون نیست؛ تمرین و حل مسئله ضروری است.</li></ul>`
,
quiz:[
["Python در اصل چیست؟",["یک زبان برنامه‌نویسی عمومی","یک سیستم‌عامل","یک نوع حافظه"],0],
["پسوند معمول فایل پایتون کدام است؟",[".html",".py",".jpg"],1],
["کدام تابع متن را در خروجی نشان می‌دهد؟",["input()","print()","type()"],1],
["شبه‌کد برای چه استفاده می‌شود؟",["توضیح منطق راه‌حل پیش از کدنویسی","اجرای مستقیم برنامه","نصب پایتون"],0],
["کدام جمله درباره پایتون درست است؟",["فقط برای طراحی وب است","فقط روی یک سیستم‌عامل اجرا می‌شود","در حوزه‌های گوناگون کاربرد دارد"],2]
]},
2:{
title:"درس دوم: آماده‌سازی محیط کار، نصب پایتون و VS Code",
lead:"محیط برنامه‌نویسی را درست آماده می‌کنی، نسخه پایتون را بررسی می‌کنی، فایل .py می‌سازی و برنامه را از ترمینال و VS Code اجرا می‌کنی.",
sections:`
<h2>۱. محیط توسعه چیست؟</h2><p><b>Development Environment (محیط توسعه)</b> مجموعه ابزارهایی است که برای نوشتن، اجرای آزمایش و اصلاح برنامه استفاده می‌کنیم. برای شروع به مفسر Python، یک ویرایشگر کد مانند VS Code و ترمینال نیاز داری. نصب افزونه Python در VS Code مفید است، اما خود افزونه جای مفسر پایتون را نمی‌گیرد.</p>
<h2>۲. بررسی نصب Python در Windows</h2><p>در Windows Terminal یا Command Prompt یکی از دستورهای زیر را اجرا کن:</p><pre><code>python --version
py --version</code></pre><p>اگر شماره نسخه نمایش داده شد، سیستم مفسر را پیدا کرده است. در بعضی دستگاه‌ها دستور <code>python</code> و در بعضی دستگاه‌ها <code>py</code> کار می‌کند. اگر پیام پیدا نشدن دستور آمد، ممکن است نصب کامل نشده باشد یا مسیر اجرایی در PATH ثبت نشده باشد.</p>
<h2>۳. ساخت پوشه و فایل پروژه</h2><ol><li>یک پوشه با نام <code>PythonPractice</code> بساز.</li><li>VS Code را باز کن و از File → Open Folder همین پوشه را انتخاب کن.</li><li>یک فایل با نام <code>main.py</code> بساز.</li><li>کد کوتاه درس اول را تایپ و ذخیره کن.</li></ol>
<h2>۴. اجرای برنامه از ترمینال</h2><pre><code>python main.py</code></pre><p>اگر دستور بالا کار نکرد و لانچر پایتون فعال بود، این را امتحان کن:</p><pre><code>py main.py</code></pre><p>ترمینال باید در همان پوشه‌ای باشد که فایل <code>main.py</code> در آن قرار دارد. دستور <code>dir</code> در Windows فهرست فایل‌های پوشه جاری را نشان می‌دهد و <code>cd</code> برای تغییر پوشه استفاده می‌شود.</p>
<h2>۵. انتخاب مفسر در VS Code</h2><p>از فرمان <b>Python: Select Interpreter</b> استفاده کن و نسخه نصب‌شده را انتخاب کن. اگر چند نسخه پایتون نصب است، این انتخاب مهم است؛ ممکن است ترمینال یک نسخه را اجرا کند اما VS Code نسخه دیگری را انتخاب کرده باشد. مسیر مفسر انتخاب‌شده را بررسی کن.</p>
<h2>۶. تفاوت ویرایشگر، مفسر و ترمینال</h2><ul><li><b>Editor:</b> محل نوشتن و ویرایش کد.</li><li><b>Interpreter:</b> برنامه‌ای که کد پایتون را اجرا می‌کند.</li><li><b>Terminal:</b> محیط نوشتن فرمان‌ها و دیدن خروجی اجرای آن‌ها.</li><li><b>Extension:</b> افزونه‌ای که امکاناتی مانند تکمیل کد و اشکال‌زدایی را به ویرایشگر اضافه می‌کند.</li></ul>
<h2>۷. الگوریتم و Pseudocode</h2><pre><code>START
    CHECK whether Python command is available
    IF version is displayed
        CREATE project folder
        CREATE main.py
        RUN main.py
    ELSE
        CHECK installation and PATH
    END IF
END</code></pre>
<h2>۸. Flowchart</h2><div class="flowchart"><div class="flow-node">شروع</div><div class="flow-arrow">↓</div><div class="flow-node">بررسی نسخه پایتون</div><div class="flow-arrow">↓</div><div class="flow-node">آیا نسخه نمایش داده شد؟</div><div class="flow-arrow">↓ بلی / خیر</div><div class="flow-node">بلی: ساخت فایل و اجرا | خیر: بررسی نصب و PATH</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۹. پروژه اول: بررسی محیط با گزارش متنی</h2><pre><code>print("Environment check")
print("Python interpreter: selected")
print("Editor: VS Code")
print("Project file: main.py")
print("Ready to practice")</code></pre><p>این برنامه فقط یک گزارش متنی چاپ می‌کند. خودِ نسخه پایتون را به‌صورت خودکار در این مثال نمی‌خوانیم؛ آن را با فرمان ترمینال بررسی می‌کنیم.</p>
<h2>۱۰. پروژه دوم: فایل خوشامدگویی</h2><p>در همان پوشه، فایل <code>welcome.py</code> بساز و این کد را در آن بنویس:</p><pre><code>print("Welcome to my Python workspace!")
print("I can edit, save, and run Python files.")
print("Every project starts with a small step.")</code></pre><p>فایل را با فرمان <code>python welcome.py</code> اجرا کن. سپس یکی از پیام‌ها را تغییر بده و دوباره اجرا کن تا چرخه ویرایش، ذخیره و اجرا را تمرین کنی.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>نسخه پایتون نصب‌شده را با <code>python --version</code> بررسی کن.</li><li>اگر دستور کار نکرد، نتیجه <code>py --version</code> را مقایسه کن.</li><li>پوشه PythonPractice و فایل main.py را بساز.</li><li>تفاوت ویرایشگر و مفسر را با یک مثال توضیح بده.</li><li>از ترمینال فایل main.py را اجرا کن.</li><li>در VS Code مفسر انتخاب‌شده را بررسی کن.</li><li>یک فایل دوم به نام welcome.py بساز و اجرا کن.</li><li>توضیح بده چرا ذخیره‌کردن فایل پیش از اجرا مهم است.</li></ol>
<h2>۱۲. خطاهای رایج</h2><ul><li><b>File not found:</b> ترمینال احتمالاً در پوشه نادرست قرار دارد یا نام فایل اشتباه است.</li><li><b>Python not found:</b> نصب یا PATH را بررسی کن و در صورت امکان از <code>py</code> استفاده کن.</li><li><b>نسخه نادرست:</b> مفسر انتخاب‌شده در VS Code و نسخه ترمینال را مقایسه کن.</li><li>نام فایل را <code>main.py.txt</code> ذخیره نکن؛ پسوند واقعی را بررسی کن.</li></ul>`
,
quiz:[
["کدام فرمان معمولاً نسخه پایتون را نشان می‌دهد؟",["python --version","python --delete","python --folder"],0],
["VS Code چیست؟",["مفسر پایتون","ویرایشگر کد","پایگاه داده"],1],
["افزونه Python در VS Code چه چیزی نیست؟",["ابزار کمکی","جایگزین کامل مفسر پایتون","امکان تکمیل کد"],1],
["برای اجرای فایل main.py کدام فرمان مناسب است؟",["python main.py","run main.html","open python"],0],
["اگر فایل پیدا نشود، چه چیزی را نخست بررسی می‌کنی؟",["رنگ صفحه","پوشه جاری و نام فایل","سرعت اینترنت"],1]
]},
3:{
title:"درس سوم: نخستین برنامه، print، ساختار کد و خروجی",
lead:"با تابع print، رشته‌ها، چند دستور در یک فایل، ترتیب اجرای برنامه و خواندن خروجی آشنا می‌شوی و نخستین برنامه منظم خود را می‌سازی.",
sections:`
<h2>۱. ساختار ساده یک برنامه</h2><p>برنامه پایتون از دستورها تشکیل می‌شود. در یک فایل معمولی، دستورها از بالا به پایین اجرا می‌شوند؛ مگر اینکه شرط، حلقه، تابع یا ساختار کنترلی مسیر اجرا را تغییر دهد. فاصله‌گذاری در پایتون اهمیت دارد و در درس‌های بعدی آن را با بلوک‌های شرط و تابع دقیق‌تر می‌آموزی.</p>
<h2>۲. تابع print()</h2><p><code>print()</code> برای نمایش یک یا چند مقدار استفاده می‌شود. مقدارهایی که به تابع می‌فرستیم <b>Arguments (آرگومان‌ها)</b> نام دارند.</p><pre><code>print("Hello")
print("Python")
print(2026)
print(12 + 8)</code></pre><p><b>خروجی:</b></p><pre><code>Hello
Python
2026
20</code></pre><p>در خط سوم عدد صحیح نمایش داده می‌شود و در خط چهارم ابتدا عبارت ریاضی محاسبه و سپس نتیجه نمایش داده می‌شود.</p>
<h2>۳. رشته و کوتیشن</h2><p><b>String (رشته)</b> داده‌ای متنی است. رشته را می‌توان با کوتیشن تکی یا دوتایی نوشت؛ کوتیشن آغاز و پایان باید با هم سازگار باشند.</p><pre><code>print('I am learning Python')
print("This is a string")
print("He said: 'Hello!'")</code></pre><p>اگر داخل متن کوتیشن دوتایی داشته باشی، می‌توانی متن بیرونی را با کوتیشن تکی بنویسی یا از روش Escape استفاده کنی.</p>
<h2>۴. چند آرگومان و جداکننده sep</h2><pre><code>print("Karim", "Python", "Beginner")
print("2026", "12", "20", sep="-")</code></pre><p>خروجی:</p><pre><code>Karim Python Beginner
2026-12-20</code></pre><p>به‌طور پیش‌فرض <code>print</code> بین آرگومان‌ها فاصله می‌گذارد. پارامتر <code>sep</code> این جداکننده را تغییر می‌دهد.</p>
<h2>۵. پایان خط با end</h2><pre><code>print("Learning", end=" ")
print("Python")
print("One")
print("Two")</code></pre><p>خروجی:</p><pre><code>Learning Python
One
Two</code></pre><p>پارامتر <code>end</code> مشخص می‌کند پس از نمایش هر فراخوانی چه چیزی چاپ شود. مقدار پیش‌فرض آن پایان خط است.</p>
<h2>۶. کامنت (Comment)</h2><pre><code># This line is a comment
print("Start")  # Display a message</code></pre><p>کامنت برای توضیح هدف کد به انسان است و به‌عنوان دستور اجرایی پایتون اجرا نمی‌شود. کامنت باید دلیل یا نکته مهم را روشن کند، نه اینکه هر خط بدیهی را بی‌دلیل تکرار کند.</p>
<h2>۷. الگوریتم و Pseudocode</h2><pre><code>START
    DISPLAY "Student report"
    DISPLAY "Course: Python"
    DISPLAY "Status: Learning"
END</code></pre>
<h2>۸. Flowchart</h2><div class="flowchart"><div class="flow-node">شروع</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش عنوان گزارش</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش نام مضمون</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش وضعیت</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۹. پروژه اول: گزارش روزانه مطالعه</h2><pre><code>print("===== STUDY REPORT =====")
print("Subject:", "Python")
print("Study time:", "2 hours")
print("Main task:", "Writing code")
print("Status:", "Completed")
print("========================")</code></pre><p><b>توضیح:</b> هر خط یک بخش گزارش را نمایش می‌دهد. در دستورهای دارای چند آرگومان، <code>print</code> به‌صورت پیش‌فرض میان آن‌ها فاصله قرار می‌دهد.</p>
<h2>۱۰. پروژه دوم: جدول کوچک محاسبه</h2><pre><code>print("Number", "Square", sep=" | ")
print(2, 2 * 2, sep=" | ")
print(3, 3 * 3, sep=" | ")
print(4, 4 * 4, sep=" | ")
print(5, 5 * 5, sep=" | ")</code></pre><p>خروجی را بررسی کن و توضیح بده چرا مقدار ستون دوم از ضرب عدد در خودش به دست می‌آید. در درس متغیرها همین برنامه را کوتاه‌تر و قابل توسعه می‌کنیم.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>چهار دستور print با خروجی متفاوت بنویس.</li><li>یک رشته را با کوتیشن تکی و دیگری را با کوتیشن دوتایی بساز.</li><li>با <code>sep</code> تاریخ فرضی را با خط تیره نمایش بده.</li><li>با <code>end</code> دو پیام را در یک خط چاپ کن.</li><li>یک کامنت بنویس و توضیح بده چرا اجرا نمی‌شود.</li><li>جدول مربع اعداد ۶ تا ۸ را ادامه بده.</li><li>خروجی یک برنامه چهارخطی را قبل از اجرا روی کاغذ پیش‌بینی کن.</li><li>یک گزارش مطالعه با دست‌کم پنج سطر بساز.</li></ol>
<h2>۱۲. خطاهای رایج</h2><ul><li>فراموش‌کردن کوتیشن پایانی باعث خطای نحوی می‌شود.</li><li>نوشتن <code>print</code> بدون پرانتز در شکل معمول فراخوانی تابع درست نیست.</li><li>رشته و عدد دو نوع داده متفاوت‌اند؛ فعلاً آن‌ها را با هم جمع نکن مگر روش مناسب را آموخته باشی.</li><li>کامنت با <code>#</code> آغاز می‌شود؛ متن عادی بدون کوتیشن و خارج از کامنت می‌تواند خطا ایجاد کند.</li></ul>`
,
quiz:[
["کار اصلی print() چیست؟",["دریافت ورودی","نمایش مقدار","ساخت پوشه"],1],
["جداکننده پیش‌فرض میان چند آرگومان print چیست؟",["فاصله","ویرگول","خط تیره"],0],
["پارامتر sep چه چیزی را تغییر می‌دهد؟",["جداکننده آرگومان‌ها","نوع مفسر","نام فایل"],0],
["برای نوشتن کامنت تک‌خطی از چه علامتی استفاده می‌شود؟",["//","#","<>"],1],
["کدام مورد یک رشته است؟",["2026","12 + 5",'"Python"'],2]
]},
4:{
title:"درس چهارم: متغیرها، نام‌گذاری و نگهداری اطلاعات",
lead:"یاد می‌گیری متغیر چیست، چگونه مقدار می‌گیرد، نام درست برای آن انتخاب کنی، مقدارش را تغییر بدهی و با متغیرها یک برنامه کوچک بسازی.",
sections:`
<h2>۱. متغیر چیست؟</h2><p><b>Variable (متغیر)</b> نامی است که به یک مقدار در برنامه اشاره می‌کند. می‌توانی آن را مانند برچسبی برای دسترسی دوباره به داده تصور کنی. در پایتون لازم نیست هنگام ساخت متغیر نوع آن را از قبل اعلام کنی؛ نوع از مقدار انتساب‌یافته مشخص می‌شود.</p>
<h2>۲. انتساب مقدار با علامت =</h2><pre><code>student_name = "Karim"
age = 17
course = "Python"
print(student_name)
print(age)
print(course)</code></pre><p>خروجی:</p><pre><code>Karim
17
Python</code></pre><p>علامت <code>=</code> در اینجا عملگر انتساب است؛ یعنی مقدار سمت راست را به نام سمت چپ نسبت می‌دهد. این علامت در پایتون به معنی مقایسه برابری نیست؛ مقایسه را در درس عملگرها می‌آموزیم.</p>
<h2>۳. قوانین نام‌گذاری</h2><ul><li>نام می‌تواند از حروف، عددها و زیرخط <code>_</code> ساخته شود.</li><li>نام نباید با عدد شروع شود.</li><li>فاصله در نام متغیر مجاز نیست؛ به‌جای آن از زیرخط استفاده کن.</li><li>حروف بزرگ و کوچک متفاوت‌اند؛ <code>age</code> و <code>Age</code> دو نام متفاوت‌اند.</li><li>از کلمات رزروشده پایتون مانند <code>if</code> و <code>for</code> به‌عنوان نام متغیر استفاده نکن.</li></ul>
<h2>۴. نام خوب و خوانا</h2><pre><code># نام مبهم
x = 450

# نام توصیفی
monthly_income = 450</code></pre><p>نام خوب نشان می‌دهد مقدار چه معنایی دارد. برای نام‌گذاری متغیرها در پایتون معمولاً از سبک <b>snake_case</b> استفاده می‌کنیم؛ مانند <code>student_name</code> و <code>total_score</code>.</p>
<h2>۵. تغییر مقدار متغیر</h2><pre><code>score = 60
print(score)

score = 85
print(score)</code></pre><p>خروجی:</p><pre><code>60
85</code></pre><p>در انتساب دوم، نام <code>score</code> به مقدار جدید اشاره می‌کند. مقدار قبلی دیگر از طریق همین نام قابل دسترسی نیست، مگر آن را جای دیگری ذخیره کرده باشی.</p>
<h2>۶. استفاده از متغیر در محاسبه</h2><pre><code>first_score = 80
second_score = 90
total = first_score + second_score
average = total / 2

print("Total:", total)
print("Average:", average)</code></pre><p>خروجی:</p><pre><code>Total: 170
Average: 85.0</code></pre><p>پایتون ابتدا مقدار متغیرهای دو طرف جمع را می‌خواند، جمع را حساب می‌کند و نتیجه را در <code>total</code> قرار می‌دهد. سپس میانگین را محاسبه می‌کند.</p>
<h2>۷. چند انتساب و انتساب هم‌زمان</h2><pre><code>name, city = "Student", "Herat"
print(name)
print(city)</code></pre><p>این شکل برای نسبت‌دادن مقدارهای جداگانه به چند نام است. فعلاً از آن فقط در مثال‌های ساده استفاده کن تا خوانایی برنامه حفظ شود.</p>
<h2>۸. الگوریتم و Pseudocode</h2><pre><code>START
    SET first_score = 80
    SET second_score = 90
    SET total = first_score + second_score
    SET average = total / 2
    DISPLAY total
    DISPLAY average
END</code></pre>
<h2>۹. Flowchart</h2><div class="flowchart"><div class="flow-node">شروع</div><div class="flow-arrow">↓</div><div class="flow-node">ذخیره دو نمره</div><div class="flow-arrow">↓</div><div class="flow-node">محاسبه مجموع</div><div class="flow-arrow">↓</div><div class="flow-node">محاسبه میانگین</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش نتیجه‌ها</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۱۰. پروژه اول: کارت مشخصات دانشجو</h2><pre><code>student_name = "Karim"
student_id = 101
course_name = "Python"
study_hours = 2

print("Student:", student_name)
print("ID:", student_id)
print("Course:", course_name)
print("Daily study hours:", study_hours)</code></pre><p>هر مقدار را در متغیر مناسب نگه می‌داریم و بعداً آن را نمایش می‌دهیم. اگر نام یا مضمون تغییر کرد، فقط مقدار متغیر را اصلاح می‌کنیم.</p>
<h2>۱۱. پروژه دوم: محاسبه نمره نهایی ساده</h2><pre><code>quiz_score = 18
project_score = 42
exam_score = 30

final_score = quiz_score + project_score + exam_score
print("Final score:", final_score)</code></pre><p>در این نمونه مجموع امتیازها محاسبه می‌شود. فرض شده هر بخش از قبل امتیاز عددی معتبر دارد؛ در درس‌های بعدی ورودی کاربر و بررسی محدوده نمره را اضافه می‌کنیم.</p>
<h2>۱۲. تمرین‌های عملی</h2><ol><li>متغیرهای نام، مضمون و ساعت مطالعه را بساز.</li><li>متغیر <code>score</code> را دو بار مقداردهی کن و هر بار چاپ کن.</li><li>سه عدد را در سه متغیر ذخیره و مجموع آن‌ها را محاسبه کن.</li><li>نام‌های <code>2name</code>، <code>student-name</code> و <code>student_name</code> را بررسی کن؛ کدام نام معتبر است؟</li><li>تفاوت <code>age</code> و <code>Age</code> را آزمایش کن.</li><li>یک نام مبهم را به نام توصیفی تبدیل کن.</li><li>برنامه محاسبه میانگین دو نمره را برای مقادیر جدید تغییر بده.</li><li>الگوریتم پروژه دوم را به زبان ساده بنویس.</li></ol>
<h2>۱۳. خطاهای رایج</h2><ul><li>استفاده از متغیری که پیش از مقداردهی ساخته نشده است.</li><li>اشتباه‌گرفتن <code>=</code> با عملگر مقایسه برابری.</li><li>شروع نام متغیر با عدد یا استفاده از فاصله.</li><li>انتخاب نام‌های بسیار مبهم مانند <code>a</code> و <code>b</code> در برنامه‌های بزرگ.</li><li>فراموش‌کردن اینکه حروف بزرگ و کوچک در نام‌ها تفاوت دارند.</li></ul>`
,
quiz:[
["برای نسبت‌دادن مقدار به متغیر از کدام علامت استفاده می‌شود؟",["=","==",":"],0],
["کدام نام متغیر معتبر است؟",["2student","student-name","student_name"],2],
["آیا age و Age یک نام یکسان‌اند؟",["بلی","خیر","فقط در ویندوز"],1],
["سبک رایج نام‌گذاری متغیر در پایتون چیست؟",["snake_case","ALL-SPACE","camel-file"],0],
["در انتساب score = 85 چه اتفاقی می‌افتد؟",["مقدار 85 به score نسبت داده می‌شود","score با 85 مقایسه می‌شود","فایل حذف می‌شود"],0]
]},
5:{
title:"درس پنجم: نوع داده‌ها؛ عدد صحیح، اعشاری، متن و بولی",
lead:"چهار نوع داده بنیادی را می‌شناسی، تفاوت عدد و متن را می‌آموزی، نوع مقدار را با type بررسی می‌کنی و از انتخاب نوع مناسب در برنامه استفاده می‌کنی.",
sections:`
<h2>۱. نوع داده چیست؟</h2><p><b>Data Type (نوع داده)</b> مشخص می‌کند یک مقدار چه ماهیتی دارد و چه عملیات‌هایی روی آن معنی‌دار است. عدد را می‌توان جمع کرد؛ متن را می‌توان به هم چسباند؛ مقدار بولی برای بیان درست یا نادرست بودن یک شرط استفاده می‌شود.</p>
<h2>۲. عدد صحیح: int</h2><p><code>int</code> برای عددهای صحیح مانند 0، 15 و -8 استفاده می‌شود. در پایتون اندازه عدد صحیح به شکل ثابت ۳۲ بیتی محدود نیست و پایتون می‌تواند عددهای صحیح بزرگ را نیز مدیریت کند؛ البته حافظه و زمان پردازش محدودیت عملی ایجاد می‌کنند.</p><pre><code>student_count = 25
temperature_change = -3
print(student_count)
print(type(student_count))</code></pre><p>خروجی نمونه:</p><pre><code>25
&lt;class 'int'&gt;</code></pre>
<h2>۳. عدد اعشاری: float</h2><p><code>float</code> برای عددهای دارای بخش اعشاری استفاده می‌شود؛ مانند 3.14 یا 18.5. نمایش اعشاری در کمپیوتر همیشه دقیقاً برابر با کسر ریاضی نیست؛ برای همین گاهی محاسبه اعشاری نتیجه‌ای مانند 0.30000000000000004 نشان می‌دهد.</p><pre><code>price = 12.5
average = 17.75
print(price)
print(type(average))</code></pre>
<h2>۴. متن: str</h2><p><code>str</code> برای ذخیره متن است. متن در کوتیشن قرار می‌گیرد. عددی که داخل کوتیشن نوشته شود، رشته است نه عدد؛ مثلاً <code>"25"</code> با <code>25</code> تفاوت دارد.</p><pre><code>name = "Karim"
age_text = "17"
print(type(name))
print(type(age_text))</code></pre><p>خروجی:</p><pre><code>&lt;class 'str'&gt;
&lt;class 'str'&gt;</code></pre>
<h2>۵. بولی: bool</h2><p><code>bool</code> فقط دو مقدار دارد: <code>True</code> و <code>False</code>. حرف نخست هر دو بزرگ نوشته می‌شود. این نوع داده برای نتیجه مقایسه‌ها و شرط‌ها بسیار مهم است.</p><pre><code>is_learning = True
has_finished = False
print(is_learning)
print(type(has_finished))</code></pre>
<h2>۶. بررسی نوع با type()</h2><pre><code>print(type(25))
print(type(25.5))
print(type("25"))
print(type(True))</code></pre><p>خروجی چهار نوع را به‌ترتیب نشان می‌دهد: int، float، str و bool. تابع <code>type()</code> برای شناخت نوع یک مقدار در زمان اجرا مفید است.</p>
<h2>۷. تفاوت عدد و متن در عملیات</h2><pre><code>number = 10
text = "10"

print(number + 5)
print(text + "5")</code></pre><p>خروجی:</p><pre><code>15
105</code></pre><p>در خط اول جمع عددی انجام می‌شود؛ در خط دوم دو رشته به هم متصل می‌شوند. بنابراین ظاهر مشابه مقدارها نباید باعث اشتباه در نوع داده شود.</p>
<h2>۸. تبدیل ساده نوع؛ پیش‌نمایش</h2><pre><code>age_text = "17"
age_number = int(age_text)
print(age_number + 1)</code></pre><p>تابع <code>int</code> رشته عددی را به عدد صحیح تبدیل می‌کند. اگر متن قابل تبدیل نباشد، خطا رخ می‌دهد. تبدیل نوع را در درس جداگانه با جزئیات و مدیریت خطا تمرین می‌کنیم.</p>
<h2>۹. الگوریتم و Pseudocode</h2><pre><code>START
    SET count = 25
    SET price = 12.5
    SET learner = "Karim"
    SET is_active = TRUE
    DISPLAY each value and its type
END</code></pre>
<h2>۱۰. Flowchart</h2><div class="flowchart"><div class="flow-node">شروع</div><div class="flow-arrow">↓</div><div class="flow-node">تعریف int، float، str و bool</div><div class="flow-arrow">↓</div><div class="flow-node">بررسی نوع هر مقدار با type()</div><div class="flow-arrow">↓</div><div class="flow-node">نمایش مقدار و نوع</div><div class="flow-arrow">↓</div><div class="flow-node">پایان</div></div>
<h2>۱۱. پروژه اول: مشخصات و وضعیت یادگیری</h2><pre><code>student_name = "Karim"
lessons_completed = 4
daily_hours = 2.5
is_active = True

print("Name:", student_name, type(student_name))
print("Lessons:", lessons_completed, type(lessons_completed))
print("Hours:", daily_hours, type(daily_hours))
print("Active:", is_active, type(is_active))</code></pre><p><b>توضیح:</b> نام از نوع str، شمار درس‌ها از نوع int، ساعت مطالعه از نوع float و وضعیت فعال‌بودن از نوع bool است. انتخاب نوع با معنای داده هماهنگ شده است.</p>
<h2>۱۲. پروژه دوم: ماشین‌حساب ساده نوع داده</h2><pre><code>first_number = 14
second_number = 3.5
label = "Result"
is_calculated = True

total = first_number + second_number
print(label, total)
print("Result type:", type(total))
print("Calculated:", is_calculated)</code></pre><p>چون یکی از عملوندها float است، نتیجه جمع نیز float می‌شود. این نکته را با تغییر مقدارها آزمایش کن.</p>
<h2>۱۳. تمرین‌های عملی</h2><ol><li>یک مقدار int، یک float، یک str و یک bool بساز.</li><li>نوع هر چهار مقدار را با type چاپ کن.</li><li>تفاوت <code>25</code> و <code>"25"</code> را در کد نشان بده.</li><li>نتیجه <code>10 + 5</code> را با <code>"10" + "5"</code> مقایسه کن.</li><li>بررسی کن نوع حاصل جمع int و float چیست.</li><li>برای یک وضعیت بلی/نخیر از bool استفاده کن.</li><li>یک عدد منفی و یک عدد اعشاری تعریف کن.</li><li>مثال پروژه اول را با اطلاعات ساختگی جدید گسترش بده.</li></ol>
<h2>۱۴. خطاهای رایج</h2><ul><li>نوشتن <code>True</code> به شکل <code>true</code>؛ پایتون به بزرگی حروف حساس است.</li><li>تصور اینکه <code>"100"</code> یک عدد صحیح است؛ این مقدار رشته است.</li><li>جمع‌کردن مستقیم رشته و عدد بدون تبدیل مناسب.</li><li>انتظار دقت کامل از همه محاسبات اعشاری.</li><li>استفاده از bool برای نگهداری متن یا عددی که معنای دیگری دارد.</li></ul>`
,
quiz:[
["نوع داده عدد صحیح در پایتون چیست؟",["int","str","bool"],0],
["کدام مقدار از نوع float است؟",["12","12.5",'"12.5"'],1],
["نوع مقدار "25" چیست؟",["int","float","str"],2],
["bool چه مقدارهایی دارد؟",["True و False","Yes و No","1 تا 10"],0],
["برای بررسی نوع یک مقدار کدام تابع استفاده می‌شود؟",["print()","type()","input()"],1]
]}
};
const previousOpenLesson=window.openLesson;
window.openLesson=function(number){
 const lesson=lessons[number];
 if(!lesson)return previousOpenLesson(number);
 if(number>state.unlocked){toast("ابتدا درس‌های قبلی را تکمیل کن.");return;}
 showPage("lesson");
 const quizHtml=lesson.quiz.map((q,i)=>'<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((choice,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+choice+'</label>').join("")+'</div>').join("");
 $("#lessonContent").innerHTML='<section class="lesson-reading"><span class="eyebrow">مبانی پایتون · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> هر کد را خودت تایپ کن، خروجی را پیش‌بینی کن و سپس اجرا کن. پروژه اول را با راهنمایی و پروژه دوم را مستقل انجام بده. زمان پیشنهادی: ۶۰ تا ۹۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۷۰ از ۱۰۰ لازم است.</p><form>'+quizHtml+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>شرایط تکمیل درس</h2><p>پروژه‌ها را اجرا کن، تمرین‌ها را حل کن و در آزمون حداقل ۷۰ امتیاز بگیر.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button><p id="completionHint" class="muted">ابتدا به هر پنج پرسش پاسخ بده.</p></div></section>';
 let passed=false;
 $("#submitDetailedQuiz").onclick=async()=>{
  let score=0,answered=0;
  lesson.quiz.forEach((q,i)=>{const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}});
  if(answered!==5){$("#detailedQuizResult").textContent="لطفاً به هر پنج پرسش پاسخ بده.";passed=false;$("#completeDetailedLesson").disabled=true;return;}
  passed=score>=70;
  $("#detailedQuizResult").textContent="نمره: "+score+" از ۱۰۰. "+(passed?"آزمون را قبول شدی.":"درس را مرور کن و دوباره تلاش کن.");
  if(backendOnline&&backendStudentId){try{await apiRequest("/api/students/"+backendStudentId+"/quiz",{method:"POST",body:JSON.stringify({lesson_id:number,score})});}catch(error){toast("نمره بررسی شد؛ ذخیره پایگاه داده انجام نشد.");}}
  $("#completeDetailedLesson").disabled=!passed;
  $("#completionHint").textContent=passed?"آزمون قبول شد؛ پروژه‌ها را نیز انجام بده.":"برای بازشدن درس بعدی حداقل ۷۰ امتیاز لازم است.";
 };
 $("#completeDetailedLesson").onclick=()=>{
  if(!passed)return;
  if(!state.done.includes(number))state.done.push(number);
  state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));
  save();renderLessons();toast("درس "+fa(number)+" تکمیل شد.");showPage("courses");
 };
};
})();