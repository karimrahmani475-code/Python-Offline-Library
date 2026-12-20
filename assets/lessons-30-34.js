/* Detailed Python curriculum: lessons 30–34.
   Loaded after app.js so these lessons replace the temporary placeholder pages. */
(function () {
  const lessons = {
    30: {
      title: "درس سی‌ام: Dictionary و داده‌های کلید-مقدار",
      lead: "Dictionary برای نگهداری اطلاعاتی مناسب است که هر مقدار با یک کلید شناخته می‌شود؛ مانند مشخصات کتاب، نمره شاگرد یا تنظیمات برنامه.",
      sections: `
<h2>۱. Dictionary چیست؟</h2><p><b>Dictionary (دیکشنری)</b> یک ساختار دادهٔ داخلی Python است که اطلاعات را به شکل جفت‌های <b>key:value</b> نگه می‌دارد. کلید برای پیدا کردن مقدار استفاده می‌شود. کلیدها باید یکتا و hashable باشند؛ مقدار می‌تواند از نوع‌های گوناگون باشد.</p>
<pre><code>student = {
    "name": "Karim",
    "age": 17,
    "active": True
}
print(student)</code></pre><p><b>خروجی:</b></p><pre><code>{'name': 'Karim', 'age': 17, 'active': True}</code></pre><p>آکولادهای { } یک Dictionary می‌سازند. هر جفت با کاما جدا می‌شود و میان کلید و مقدار علامت : قرار می‌گیرد.</p>
<h2>۲. دسترسی به مقدار</h2><pre><code>student = {"name": "Karim", "age": 17}
print(student["name"])
print(student.get("city"))
print(student.get("city", "Not set"))</code></pre><p><b>خروجی:</b></p><pre><code>Karim
None
Not set</code></pre><p>دسترسی با [key] اگر کلید وجود نداشته باشد <code>KeyError</code> می‌دهد. متد <code>get()</code> برای کلید ناموجود مقدار پیش‌فرض یا None برمی‌گرداند.</p>
<h2>۳. افزودن و تغییر مقدار</h2><pre><code>book = {"title": "Python Basics", "pages": 120}
book["pages"] = 140       # تغییر مقدار موجود
book["language"] = "fa"   # افزودن کلید تازه
print(book)</code></pre><p><b>خروجی:</b></p><pre><code>{'title': 'Python Basics', 'pages': 140, 'language': 'fa'}</code></pre><p>اگر کلید از قبل موجود باشد مقدارش تغییر می‌کند؛ اگر نباشد یک جفت تازه ساخته می‌شود.</p>
<h2>۴. حذف اطلاعات</h2><pre><code>profile = {"name": "Sara", "level": "beginner", "score": 85}
removed = profile.pop("score")
del profile["level"]
print(removed)
print(profile)</code></pre><p><b>خروجی:</b></p><pre><code>85
{'name': 'Sara'}</code></pre><p><code>pop()</code> مقدار حذف‌شده را برمی‌گرداند. <code>del</code> کلید مشخص را حذف می‌کند. برای جلوگیری از خطا، پیش از حذف وجود کلید را بررسی کن یا از <code>pop(key, default)</code> استفاده کن.</p>
<h2>۵. پیمایش Dictionary</h2><pre><code>scores = {"Math": 90, "Python": 95, "English": 82}
for subject in scores:
    print(subject)

for subject, score in scores.items():
    print(subject, "=>", score)</code></pre><p>حلقهٔ اول کلیدها را می‌گیرد. <code>items()</code> جفت کلید و مقدار را می‌دهد. در نسخه‌های امروزی Python ترتیب درج کلیدها حفظ می‌شود، اما برای مرتب‌سازی صریح از <code>sorted()</code> استفاده کن.</p>
<h2>۶. متدهای مهم</h2><ul><li><code>keys()</code>: نمای کلیدها.</li><li><code>values()</code>: نمای مقدارها.</li><li><code>items()</code>: جفت‌های کلید و مقدار.</li><li><code>update(other)</code>: افزودن یا به‌روزرسانی چند جفت.</li><li><code>setdefault(key, default)</code>: اگر کلید نبود آن را با مقدار پیش‌فرض بساز.</li><li><code>clear()</code>: خالی‌کردن Dictionary.</li></ul>
<h2>۷. Dictionary تو در تو</h2><pre><code>students = {
    101: {"name": "Karim", "score": 91},
    102: {"name": "Sara", "score": 88}
}
print(students[101]["name"])
print(students[102]["score"])</code></pre><p><b>خروجی:</b></p><pre><code>Karim
88</code></pre><p>مقدار یک کلید می‌تواند خودش Dictionary یا List باشد. این روش برای داده‌های دارای چند ویژگی مفید است.</p>
<h2>۸. الگوریتم و شبه‌کد</h2><p>مسئله: نمرهٔ یک مضمون را در Dictionary پیدا کن؛ اگر موجود نبود پیام مناسب بده.</p><ol><li>Dictionary نمره‌ها را آماده کن.</li><li>نام مضمون را دریافت کن.</li><li>با get مقدار را جست‌وجو کن.</li><li>اگر مقدار موجود نبود پیام «پیدا نشد» چاپ کن؛ در غیر آن نمره را نمایش بده.</li></ol><h3>English Pseudocode</h3><pre><code>START
    SET scores = dictionary of subjects
    INPUT subject
    SET result = GET scores[subject]
    IF result is missing
        DISPLAY "Subject not found"
    ELSE
        DISPLAY result
    END IF
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Create scores dictionary</div><div class="flow-arrow">↓</div><div class="flow-node">Input subject</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Key exists?</div><div class="flow-arrow">Yes ↓</div><div class="flow-node">Display score</div><div class="flow-arrow">↓</div><div class="flow-node">END</div><div class="flow-arrow">No → Display not found</div></div>
<h2>۹. پروژهٔ اول: دفتر نمرات</h2><p>برای چند شاگرد، نام و نمره را نگه‌دار و میانگین نمره‌ها را محاسبه کن.</p><pre><code>students = {
    "Karim": 91,
    "Sara": 88,
    "Omid": 76
}
total = 0
for name, score in students.items():
    print(name, score)
    total += score
average = total / len(students)
print("Average:", average)</code></pre><p><b>خروجی:</b></p><pre><code>Karim 91
Sara 88
Omid 76
Average: 85.0</code></pre><p><b>تشریح خط‌به‌خط:</b> Dictionary نام را به نمره وصل می‌کند؛ total از صفر آغاز می‌شود؛ items هر نام و نمره را تحویل حلقه می‌دهد؛ نمره به مجموع افزوده می‌شود؛ در پایان مجموع بر تعداد شاگردان تقسیم می‌شود.</p>
<h2>۱۰. پروژهٔ دوم: فهرست کتابخانه</h2><pre><code>books = {
    "PY01": {"title": "Learn Python", "available": True},
    "PY02": {"title": "Python Projects", "available": False}
}
code = "PY01"
book = books.get(code)
if book is None:
    print("Book not found")
elif book["available"]:
    print("Available:", book["title"])
else:
    print("Currently borrowed")</code></pre><p>این پروژه از Dictionary تو در تو استفاده می‌کند. تمرین توسعه: امکان افزودن کتاب تازه و تغییر وضعیت امانت را بساز.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>Dictionary مشخصات یک کمپیوتر بساز.</li><li>مقدار یکی از کلیدها را چاپ کن.</li><li>یک کلید تازه اضافه کن.</li><li>یک مقدار را تغییر بده.</li><li>با get کلید ناموجود را بدون خطا بررسی کن.</li><li>با items همه جفت‌ها را چاپ کن.</li><li>مجموع نمره‌های یک Dictionary را حساب کن.</li><li>شاگرد دارای بیشترین نمره را پیدا کن.</li><li>یک Dictionary تو در تو برای سه کتاب بساز.</li><li>تفاوت del و pop را توضیح بده.</li><li>برنامه‌ای بنویس که کلیدهای موجود را مرتب چاپ کند.</li><li>اگر Dictionary خالی بود پیام مناسب نمایش بده.</li></ol>
<h2>۱۲. خطاهای رایج</h2><ul><li>استفاده از کلید ناموجود با براکت و دریافت KeyError.</li><li>فراموش‌کردن : میان کلید و مقدار.</li><li>استفاده از List به‌عنوان کلید؛ List قابل hash نیست.</li><li>تغییر اندازه Dictionary هنگام پیمایش مستقیم آن؛ بهتر است روی فهرست کلیدها یا یک کپی پیمایش کنی.</li></ul>`,
      quiz: [["Dictionary داده را چگونه نگه می‌دارد؟",["index:value","key:value"," فقط عدد"],1],["برای دسترسی امن به کلید احتمالی ناموجود کدام مناسب است؟",["get()","clear()","keys()"],0],["کدام متد جفت‌های کلید و مقدار را می‌دهد؟",["values()","items()","pop()"],1],["اگر کلید موجود را دوباره مقداردهی کنیم چه می‌شود؟",["مقدارش به‌روزرسانی می‌شود","خطای Syntax می‌دهد","همیشه تکراری می‌سازد"],0],["کدام نوع برای کلید مناسب نیست؟",["str","int","list"],2]]
    },
    31: {
      title: "درس سی‌ویکم: مرور و انتخاب ساختمان داده",
      lead: "در این درس List، Tuple، Set و Dictionary را از نظر رفتار، کاربرد و هزینهٔ تقریبی عملیات مقایسه می‌کنی و برای یک مسئله ساختار مناسب انتخاب می‌کنی.",
      sections: `
<h2>۱. چرا ساختمان داده مهم است؟</h2><p>ساختمان داده (Data Structure) روش سازمان‌دهی اطلاعات در حافظه است. انتخاب درست باعث می‌شود کد روشن‌تر، سریع‌تر و آسان‌تر برای نگهداری باشد. هیچ ساختاری برای همهٔ مسئله‌ها بهترین نیست.</p>
<h2>۲. مقایسهٔ چهار ساختار اصلی</h2><table><thead><tr><th>ساختار</th><th>ترتیب</th><th>تکرار</th><th>تغییرپذیری</th><th>کاربرد</th></tr></thead><tbody><tr><td>List</td><td>بله</td><td>مجاز</td><td>بله</td><td>فهرست قابل تغییر</td></tr><tr><td>Tuple</td><td>بله</td><td>مجاز</td><td>خیر</td><td>گروه داده ثابت</td></tr><tr><td>Set</td><td>موقعیت‌محور نیست</td><td>خیر</td><td>بله</td><td>اعضای یکتا و عملیات مجموعه‌ای</td></tr><tr><td>Dictionary</td><td>ترتیب درج</td><td>کلید یکتا</td><td>بله</td><td>جست‌وجو با کلید</td></tr></tbody></table>
<h2>۳. چه زمانی List؟</h2><pre><code>tasks = ["Read", "Practice", "Review"]
tasks.append("Rest")
tasks[0] = "Read Python"
print(tasks)</code></pre><p>وقتی ترتیب مهم است، اعضا تکراری می‌توانند باشند و نیاز به افزودن، حذف یا تغییر داری، List انتخاب طبیعی است.</p>
<h2>۴. چه زمانی Tuple؟</h2><pre><code>point = (10, 25)
width, height = point
print(width, height)</code></pre><p>وقتی یک گروه کوچک از مقادیر را به‌عنوان یک رکورد ثابت نگه می‌داری، Tuple مناسب است. خود Tuple تغییرناپذیر است، هرچند اگر عضو آن شیء mutable باشد، آن شیء ممکن است تغییر کند.</p>
<h2>۵. چه زمانی Set؟</h2><pre><code>registered = {"A12", "A13", "A12"}
print(len(registered))
print("A13" in registered)</code></pre><p>Set برای حذف تکرار و بررسی عضویت مفید است. ترتیب آن را برای نمایش به‌عنوان ترتیب اصلی فرض نکن.</p>
<h2>۶. چه زمانی Dictionary؟</h2><pre><code>user = {"id": 101, "name": "Karim"}
print(user["name"])
user["level"] = "beginner"</code></pre><p>وقتی هر داده با یک نام یا شناسه پیدا می‌شود، Dictionary مناسب است. برای مثال شناسهٔ دانشجو به مشخصات او وصل می‌شود.</p>
<h2>۷. پیچیدگی زمانی به زبان ساده</h2><p>Big O رشد تقریبی تعداد عملیات را با بزرگ‌شدن داده نشان می‌دهد؛ زمان دقیق را تضمین نمی‌کند.</p><ul><li>دسترسی به List با index معمولاً O(1) است.</li><li>جست‌وجوی یک مقدار در List معمولاً O(n) است.</li><li>بررسی عضویت در Set و جست‌وجوی کلید Dictionary به‌طور متوسط O(1) است؛ بدترین حالت می‌تواند متفاوت باشد.</li><li>پیمایش همهٔ n عضو معمولاً O(n) است.</li></ul>
<h2>۸. الگوریتم انتخاب ساختار</h2><ol><li>آیا به کلید برای یافتن مقدار نیاز داری؟ Dictionary را بررسی کن.</li><li>آیا یکتا بودن اعضا مهم است؟ Set را بررسی کن.</li><li>آیا داده باید تغییرناپذیر باشد؟ Tuple را بررسی کن.</li><li>در غیر این صورت اگر ترتیب و تغییر اعضا مهم است، List را انتخاب کن.</li><li>با دادهٔ واقعی پروژه و آزمون آن انتخاب را بازبینی کن.</li></ol><h3>English Pseudocode</h3><pre><code>START
    INPUT requirements
    IF lookup_by_key
        CHOOSE DICTIONARY
    ELSE IF unique_members
        CHOOSE SET
    ELSE IF immutable_record
        CHOOSE TUPLE
    ELSE
        CHOOSE LIST
    END IF
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Need key lookup?</div><div class="flow-arrow">Yes → DICTIONARY</div><div class="flow-node flow-decision">Need unique values?</div><div class="flow-arrow">Yes → SET</div><div class="flow-node flow-decision">Fixed record?</div><div class="flow-arrow">Yes → TUPLE / No → LIST</div><div class="flow-node">END</div></div>
<h2>۹. پروژهٔ اول: سبد خرید</h2><pre><code>cart = {
    "Notebook": 2,
    "Pen": 5,
    "Ruler": 1
}
prices = {"Notebook": 40, "Pen": 8, "Ruler": 15}
total = 0
for item, quantity in cart.items():
    line_total = quantity * prices[item]
    print(item, quantity, line_total)
    total += line_total
print("Total:", total)</code></pre><p>Dictionary اول تعداد و دومی قیمت را نگه می‌دارد. حلقه هر قلم را می‌خواند و مبلغ خط را محاسبه می‌کند. برای نسخه کامل باید نبودن قیمت را نیز مدیریت کنی.</p>
<h2>۱۰. پروژهٔ دوم: حذف شناسه‌های تکراری و حفظ ترتیب</h2><pre><code>ids = ["S3", "S1", "S3", "S2", "S1"]
seen = set()
unique_in_order = []
for item in ids:
    if item not in seen:
        seen.add(item)
        unique_in_order.append(item)
print(unique_in_order)</code></pre><p><b>خروجی:</b> <code>['S3', 'S1', 'S2']</code>. Set عضویت را بررسی می‌کند و List ترتیب نخستین دیده‌شدن را نگه می‌دارد.</p>
<h2>۱۱. تمرین‌ها</h2><ol><li>برای نام شاگردان یک List بساز و عضو اضافه کن.</li><li>برای مختصات یک نقطه Tuple بساز.</li><li>تکرارها را از یک فهرست با Set حذف کن.</li><li>مشخصات یک شاگرد را با Dictionary ذخیره کن.</li><li>برای هر یک از چهار ساختار یک کاربرد واقعی بنویس.</li><li>عملیات عضویت List و Set را مقایسه کن.</li><li>برنامه سبد خرید را برای سه قلم گسترش بده.</li><li>برنامه حذف تکرار را طوری توسعه بده که ترتیب حفظ شود.</li><li>مفهوم O(1) و O(n) را با مثال توضیح بده.</li><li>برای مسئله‌ای که خودت انتخاب می‌کنی ساختار مناسب را توجیه کن.</li></ol>
<h2>۱۲. اشتباه‌های رایج</h2><ul><li>انتخاب Set وقتی ترتیب اصلی ضروری است.</li><li>انتخاب Tuple با این تصور که تمام اشیای داخل آن عمیقاً immutable هستند.</li><li>فرض‌کردن اینکه جست‌وجو در هر ساختار هزینه یکسان دارد.</li><li>استفاده از Dictionary بدون بررسی کلیدهای احتمالی ناموجود.</li></ul>`,
      quiz: [["کدام ساختار جفت key:value نگه می‌دارد؟",["List","Dictionary","Set"],1],["کدام ساختار اعضای تکراری را حذف می‌کند؟",["Set","Tuple","List"],0],["برای رکورد ثابت کدام مناسب‌تر است؟",["Tuple","List","Set"],0],["جست‌وجوی مقدار در List معمولاً چه مرتبه‌ای دارد؟",["O(1)","O(n)","O(0)"],1],["چگونه با Set یکتایی و با List ترتیب را نگه می‌داریم؟",["فقط Set","فقط List","ترکیب Set و List"],2]]
    },
    32: {
      title: "درس سی‌ودوم: تعریف تابع در Python",
      lead: "تابع (Function) یک بخش نام‌گذاری‌شده از برنامه است که کاری مشخص انجام می‌دهد و می‌توان آن را بارها فراخوانی کرد.",
      sections: `
<h2>۱. تابع چیست و چرا استفاده می‌شود؟</h2><p>تابع مجموعه‌ای از دستورهاست که زیر یک نام قرار می‌گیرند. به‌جای نوشتن یک منطق در چند جای برنامه، آن را یک بار تعریف و هر وقت لازم شد فراخوانی می‌کنیم. این کار تکرار را کم و آزمون و نگهداری برنامه را آسان می‌کند.</p>
<h2>۲. ساختار def</h2><pre><code>def greet():
    print("Welcome to Python")

greet()</code></pre><p><b>خروجی:</b> <code>Welcome to Python</code></p><ol><li><code>def</code> آغاز تعریف تابع است.</li><li><code>greet</code> نام تابع است.</li><li>پرانتزها جای پارامترها هستند؛ این تابع فعلاً پارامتر ندارد.</li><li>علامت دونقطه آغاز بدنه است.</li><li>دستور داخل تابع با چهار فاصله تورفتگی دارد.</li><li><code>greet()</code> تابع را اجرا یا فراخوانی می‌کند.</li></ol>
<h2>۳. تعریف با فراخوانی فرق دارد</h2><pre><code>def show_message():
    print("Hello")

print("Before")
show_message()
print("After")</code></pre><p>تعریف تابع به‌تنهایی بدنه را اجرا نمی‌کند. اجرا زمانی رخ می‌دهد که تابع فراخوانی شود. خروجی به ترتیب Before، Hello و After است.</p>
<h2>۴. تابع با چند دستور</h2><pre><code>def show_profile():
    print("Name: Karim")
    print("Level: Beginner")
    print("Goal: Learn Python")

show_profile()</code></pre><p>چند دستور همگی در بدنه تابع قرار می‌گیرند. هر دستور باید در سطح تورفتگی درست باشد.</p>
<h2>۵. تابع می‌تواند تابع دیگری را صدا بزند</h2><pre><code>def show_title():
    print("Student Report")

def show_line():
    print("----------------")

def show_report():
    show_title()
    show_line()
    print("Score: 90")

show_report()</code></pre><p>تقسیم برنامه به تابع‌های کوچک باعث می‌شود هر بخش یک مسئولیت روشن داشته باشد.</p>
<h2>۶. نام‌گذاری و طراحی خوب</h2><ul><li>از نامی استفاده کن که کار تابع را توضیح بدهد؛ مانند <code>calculate_total</code>.</li><li>نام تابع معمولاً با حروف کوچک و underscore نوشته می‌شود.</li><li>هر تابع بهتر است یک مسئولیت اصلی داشته باشد.</li><li>از نام‌های مبهم مثل <code>do_it</code> پرهیز کن.</li><li>اگر تابع نیاز به توضیح دارد، docstring کوتاه اضافه کن.</li></ul>
<h2>۷. Docstring</h2><pre><code>def show_welcome():
    """Display a welcome message."""
    print("Welcome!")

show_welcome()
print(show_welcome.__doc__)</code></pre><p>Docstring رشته‌ای است که بلافاصله پس از سرآیند تابع می‌آید و هدف آن را توضیح می‌دهد. برای مستندسازی از کامنت معمولی جداست.</p>
<h2>۸. الگوریتم ساخت و استفاده از تابع</h2><ol><li>کار مشخص را تعریف کن.</li><li>برای تابع یک نام معنادار انتخاب کن.</li><li>با def سرآیند و بدنه را بساز.</li><li>تابع را در محل نیاز فراخوانی کن.</li><li>خروجی یا رفتار را با یک نمونه بررسی کن.</li></ol><h3>English Pseudocode</h3><pre><code>START
    DEFINE FUNCTION show_welcome
        DISPLAY "Welcome"
    END FUNCTION
    CALL show_welcome
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Define function</div><div class="flow-arrow">↓</div><div class="flow-node">Call function</div><div class="flow-arrow">↓</div><div class="flow-node">Execute function body</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۹. پروژهٔ اول: کارت معرفی</h2><pre><code>def show_card():
    print("================")
    print("Name: Karim")
    print("Role: Python Student")
    print("Goal: Build projects")
    print("================")

show_card()</code></pre><p><b>تشریح:</b> تابع show_card یک کارت متنی نمایش می‌دهد. برای تغییر کارت، متن داخل تابع را تغییر بده. تمرین توسعه: تابع دوم بساز که یک کارت دیگر با عنوان دلخواه چاپ کند.</p>
<h2>۱۰. پروژهٔ دوم: منوی ساده</h2><pre><code>def show_menu():
    print("1. Start lesson")
    print("2. Practice")
    print("3. Exit")

def show_help():
    print("Choose a number from 1 to 3.")

show_menu()
show_help()</code></pre><p>منو و راهنما در دو تابع جدا قرار دارند. در درس ورودی و شرط‌ها می‌توانی این منو را تعاملی بسازی.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>تابعی به نام say_hello تعریف کن.</li><li>تابعی بساز که سه خط پیام چاپ کند.</li><li>تابع show_menu را با چهار گزینه توسعه بده.</li><li>تابعی بساز که جدول ضرب ۵ را چاپ کند.</li><li>تابع نمایش نام درس را تعریف کن.</li><li>یک تابع از داخل تابع دیگر فراخوانی کن.</li><li>برای دو تابع docstring بنویس.</li><li>تفاوت تعریف و فراخوانی را توضیح بده.</li><li>یک برنامه قبلی را به سه تابع کوچک تقسیم کن.</li><li>برای هر تابع یک آزمایش ساده طراحی کن.</li></ol>
<h2>۱۲. خطاهای رایج</h2><ul><li>فراموش‌کردن پرانتز هنگام فراخوانی: نام تابع به‌تنهایی معمولاً خود تابع را ارجاع می‌دهد، نه اجرای آن.</li><li>فراموش‌کردن دونقطه پس از def.</li><li>تورفتگی نادرست در بدنه.</li><li>تعریف تابع و انتظار اجرای خودکار آن.</li></ul>`,
      quiz: [["برای تعریف تابع از کدام کلیدواژه استفاده می‌شود؟",["func","def","function"],1],["تابع چه زمانی اجرا می‌شود؟",["هنگام تعریف همیشه","هنگام فراخوانی","هنگام ذخیره فایل"],1],["بدنه تابع چگونه مشخص می‌شود؟",["تورفتگی","کاما","آکولاد"],0],["Docstring در کجا می‌آید؟",["پس از بدنه","اولین عبارت داخل تابع","پایان فایل"],1],["کدام نام مناسب‌تر است؟",["x1","do_it","calculate_total"],2]]
    },
    33: {
      title: "درس سی‌وسوم: پارامترها و آرگومان‌ها",
      lead: "پارامترها ورودی‌هایی هستند که در تعریف تابع نام‌گذاری می‌شوند؛ آرگومان‌ها مقادیر واقعی‌اند که هنگام فراخوانی به تابع می‌فرستیم.",
      sections: `
<h2>۱. چرا تابع به ورودی نیاز دارد؟</h2><p>تابع بدون پارامتر همیشه با همان داده کار می‌کند. با پارامتر می‌توانیم یک منطق را برای نام‌ها، عددها یا داده‌های متفاوت استفاده کنیم.</p>
<h2>۲. یک پارامتر</h2><pre><code>def greet(name):
    print("Hello", name)

greet("Karim")
greet("Sara")</code></pre><p><b>خروجی:</b></p><pre><code>Hello Karim
Hello Sara</code></pre><p><code>name</code> پارامتر است؛ <code>"Karim"</code> و <code>"Sara"</code> آرگومان هستند. هر بار مقدار آرگومان به پارامتر مربوط داده می‌شود.</p>
<h2>۳. چند پارامتر</h2><pre><code>def show_student(name, level):
    print("Name:", name)
    print("Level:", level)

show_student("Karim", "Beginner")</code></pre><p>در فراخوانی موقعیتی، آرگومان اول به پارامتر اول و آرگومان دوم به پارامتر دوم می‌رسد.</p>
<h2>۴. آرگومان‌های موقعیتی و کلیدی</h2><pre><code>def describe_book(title, pages):
    print(title, pages)

describe_book("Python Basics", 120)
describe_book(pages=120, title="Python Basics")</code></pre><p>در حالت keyword، نام پارامتر را صریح می‌نویسیم؛ بنابراین ترتیب آرگومان‌های کلیدی می‌تواند متفاوت باشد. پس از آرگومان کلیدی نمی‌توان آرگومان موقعیتی عادی را به شکل نامعتبر قرار داد.</p>
<h2>۵. مقدار پیش‌فرض</h2><pre><code>def greet(name, language="English"):
    if language == "Dari":
        print("سلام", name)
    else:
        print("Hello", name)

greet("Karim")
greet("Karim", "Dari")</code></pre><p>اگر آرگومان دوم داده نشود، مقدار پیش‌فرض استفاده می‌شود. پارامترهای دارای مقدار پیش‌فرض باید پس از پارامترهای بدون مقدار پیش‌فرض بیایند.</p>
<h2>۶. چند آرگومان با *args</h2><pre><code>def calculate_sum(*numbers):
    total = 0
    for number in numbers:
        total += number
    print(total)

calculate_sum(2, 3, 5)
calculate_sum(10, 20)</code></pre><p><code>*args</code> آرگومان‌های موقعیتی اضافی را در یک Tuple جمع می‌کند. نام args قرارداد رایج است؛ ستاره رفتار اصلی را تعیین می‌کند.</p>
<h2>۷. آرگومان‌های کلیدی اضافی با **kwargs</h2><pre><code>def show_info(**details):
    for key, value in details.items():
        print(key, ":", value)

show_info(name="Karim", level="Beginner")</code></pre><p><code>**kwargs</code> آرگومان‌های کلیدی اضافی را در Dictionary جمع می‌کند. از این قابلیت وقتی استفاده کن که تعداد گزینه‌ها از پیش ثابت نیست.</p>
<h2>۸. ترتیب پارامترها و قانون‌ها</h2><ul><li>پارامترهای عادی پیش از پارامترهای دارای مقدار پیش‌فرض می‌آیند.</li><li>پارامترهای فقط موقعیتی و فقط کلیدی نیز در Python وجود دارند؛ فعلاً با شکل‌های پایه شروع می‌کنیم.</li><li>نام آرگومان کلیدی باید با نام پارامتر مطابقت داشته باشد.</li><li>تعداد آرگومان‌های لازم باید با پارامترهای اجباری سازگار باشد.</li></ul>
<h2>۹. الگوریتم تابع محاسبه مبلغ</h2><ol><li>تابعی با پارامتر price و quantity تعریف کن.</li><li>مبلغ را با ضرب آن‌ها محاسبه کن.</li><li>مبلغ را نمایش بده.</li><li>تابع را با مقادیر مختلف فراخوانی کن.</li></ol><h3>English Pseudocode</h3><pre><code>START
    DEFINE calculate_total(price, quantity)
        total = price * quantity
        DISPLAY total
    END FUNCTION
    CALL calculate_total(10, 3)
END</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Input price and quantity</div><div class="flow-arrow">↓</div><div class="flow-node">Multiply values</div><div class="flow-arrow">↓</div><div class="flow-node">Display total</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۰. پروژهٔ اول: فاکتور خرید</h2><pre><code>def show_invoice(item, price, quantity=1):
    total = price * quantity
    print("Item:", item)
    print("Unit price:", price)
    print("Quantity:", quantity)
    print("Total:", total)

show_invoice("Notebook", 40, 3)
show_invoice("Pen", 8)</code></pre><p><b>تشریح:</b> item، price و quantity پارامتر هستند. quantity مقدار پیش‌فرض ۱ دارد. در فراخوانی اول سه آرگومان داده شده؛ در دومی مقدار پیش‌فرض استفاده می‌شود. تمرین توسعه: تخفیف را به‌عنوان پارامتر اختیاری اضافه کن.</p>
<h2>۱۱. پروژهٔ دوم: گزارش نمره‌های چند مضمون</h2><pre><code>def show_scores(student, **scores):
    print("Student:", student)
    total = 0
    for subject, score in scores.items():
        print(subject, score)
        total += score
    if scores:
        print("Average:", total / len(scores))
    else:
        print("No scores yet")

show_scores("Karim", Python=95, Math=80, English=85)</code></pre><p>این تابع نام شاگرد را جدا می‌گیرد و مضمون‌ها را به شکل آرگومان‌های کلیدی اضافی دریافت می‌کند. شرط scores از تقسیم بر صفر جلوگیری می‌کند.</p>
<h2>۱۲. تمرین‌های عملی</h2><ol><li>تابع greet را با یک پارامتر بساز.</li><li>تابعی با دو پارامتر نام و سن تعریف کن.</li><li>همان تابع را با آرگومان کلیدی فراخوانی کن.</li><li>برای پارامتر زبان مقدار پیش‌فرض بگذار.</li><li>تابعی بساز که سه عدد را جمع کند.</li><li>از *args برای جمع تعداد نامعلوم عدد استفاده کن.</li><li>از **kwargs برای نمایش مشخصات یک کتاب استفاده کن.</li><li>فاکتور را با پارامتر تخفیف گسترش بده.</li><li>ورودی منفی را در تابع قیمت مدیریت کن.</li><li>تفاوت parameter و argument را با مثال توضیح بده.</li></ol>
<h2>۱۳. خطاهای رایج</h2><ul><li>دادن تعداد آرگومان کمتر یا بیشتر از حد مجاز.</li><li>استفاده از نام کلیدی اشتباه.</li><li>قرار دادن پارامتر اجباری پس از پارامتر پیش‌فرض.</li><li>استفاده بی‌دلیل از *args و **kwargs وقتی پارامترهای مشخص خواناترند.</li></ul>`,
      quiz: [["پارامتر کجا نوشته می‌شود؟",["در تعریف تابع","فقط در خروجی","در import"],0],["آرگومان چیست؟",["نام تابع","مقدار فرستاده‌شده هنگام فراخوانی","بدنه تابع"],1],["کدام فراخوانی keyword argument دارد؟",["greet('Ali')","greet(name='Ali')","greet()"],1],["*args چه چیزی جمع می‌کند؟",["آرگومان‌های موقعیتی اضافی در Tuple","کلیدها در Set","فایل‌ها"],0],["**kwargs چه ساختاری می‌سازد؟",["List","Dictionary","String"],1]]
    },
    34: {
      title: "درس سی‌وچهارم: مقدار بازگشتی و دستور return",
      lead: "تابع می‌تواند نتیجهٔ محاسبه را با return به محل فراخوانی برگرداند تا بخش‌های دیگر برنامه از آن استفاده کنند.",
      sections: `
<h2>۱. تفاوت print و return</h2><p><code>print()</code> چیزی را در صفحه نمایش می‌دهد؛ <code>return</code> نتیجه را از تابع به فراخواننده برمی‌گرداند. این دو یک کار انجام نمی‌دهند.</p><pre><code>def add_and_print(a, b):
    print(a + b)

def add_and_return(a, b):
    return a + b

result = add_and_return(4, 6)
print("Result:", result)</code></pre><p><b>خروجی:</b></p><pre><code>10
Result: 10</code></pre><p>تابع نخست نتیجه را چاپ می‌کند اما آن را برای استفاده بعدی تحویل نمی‌دهد. تابع دوم مقدار ۱۰ را برمی‌گرداند و در result ذخیره می‌شود.</p>
<h2>۲. دستور return اجرای تابع را پایان می‌دهد</h2><pre><code>def check_age(age):
    if age < 0:
        return "Invalid age"
    return "Age accepted"

print(check_age(17))
print(check_age(-2))</code></pre><p>وقتی return اجرا شود، تابع همان‌جا پایان می‌یابد. دستورهای بعد از آن در همان مسیر اجرا نمی‌شوند.</p>
<h2>۳. اگر return ننویسیم چه می‌شود؟</h2><pre><code>def show_message():
    print("Hello")

answer = show_message()
print(answer)</code></pre><p><b>خروجی:</b></p><pre><code>Hello
None</code></pre><p>تابعی که به پایان برسد و مقدار دیگری برنگرداند، به‌طور ضمنی None برمی‌گرداند.</p>
<h2>۴. بازگرداندن چند مقدار</h2><pre><code>def calculate(a, b):
    total = a + b
    difference = a - b
    return total, difference

result = calculate(9, 4)
print(result)
sum_value, diff_value = calculate(9, 4)
print(sum_value, diff_value)</code></pre><p>Python چند مقدار را به شکل یک Tuple برمی‌گرداند و می‌توان آن را در یک متغیر یا با unpacking دریافت کرد.</p>
<h2>۵. استفاده از نتیجه در تابع دیگر</h2><pre><code>def calculate_area(width, height):
    return width * height

def show_area(width, height):
    area = calculate_area(width, height)
    print("Area:", area)

show_area(5, 3)</code></pre><p>تابع دوم نتیجهٔ تابع اول را دریافت و نمایش می‌دهد. این الگو کمک می‌کند محاسبه و نمایش از هم جدا باشند.</p>
<h2>۶. اعتبارسنجی و بازگشت مقدار</h2><pre><code>def safe_divide(a, b):
    if b == 0:
        return None
    return a / b

print(safe_divide(10, 2))
print(safe_divide(10, 0))</code></pre><p><b>خروجی:</b> <code>5.0</code> و سپس <code>None</code>. در برنامهٔ بزرگ‌تر بهتر است علت نامعتبر بودن ورودی روشن باشد یا از Exception مناسب استفاده شود. None را با عدد صفر اشتباه نگیر.</p>
<h2>۷. مقدار بازگشتی و شرط</h2><pre><code>def is_even(number):
    return number % 2 == 0

if is_even(8):
    print("Even")
else:
    print("Odd")</code></pre><p>تابع یک مقدار Boolean یعنی True یا False برمی‌گرداند. شرط مستقیماً از نتیجه استفاده می‌کند.</p>
<h2>۸. الگوریتم و شبه‌کد</h2><ol><li>دو عدد دریافت کن.</li><li>تابع جمع را فراخوانی کن.</li><li>تابع مجموع را return کند.</li><li>نتیجه را در متغیر ذخیره کن.</li><li>نتیجه را نمایش بده.</li></ol><h3>English Pseudocode</h3><pre><code>START
    INPUT first_number
    INPUT second_number
    SET result = CALL add(first_number, second_number)
    DISPLAY result
END

FUNCTION add(a, b)
    RETURN a + b
END FUNCTION</code></pre><h3>Flowchart</h3><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Input two numbers</div><div class="flow-arrow">↓</div><div class="flow-node">Call add(a, b)</div><div class="flow-arrow">↓</div><div class="flow-node">Return a + b</div><div class="flow-arrow">↓</div><div class="flow-node">Display result</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۹. پروژهٔ اول: محاسبه نمره نهایی</h2><pre><code>def calculate_average(score_one, score_two, score_three):
    total = score_one + score_two + score_three
    return total / 3

def get_result(average):
    if average >= 70:
        return "Passed"
    return "Needs more practice"

average = calculate_average(90, 80, 85)
status = get_result(average)
print("Average:", average)
print("Status:", status)</code></pre><p><b>تشریح خط‌به‌خط:</b> تابع نخست سه نمره را جمع می‌کند؛ مجموع بر سه تقسیم می‌شود؛ نتیجه return می‌شود؛ تابع دوم میانگین را دریافت می‌کند؛ شرط وضعیت را تعیین می‌کند؛ نتیجه‌ها در دو متغیر ذخیره و چاپ می‌شوند.</p>
<h2>۱۰. پروژهٔ دوم: تبدیل دما</h2><pre><code>def celsius_to_fahrenheit(celsius):
    return (celsius * 9 / 5) + 32

def fahrenheit_to_celsius(fahrenheit):
    return (fahrenheit - 32) * 5 / 9

c = 25
f = celsius_to_fahrenheit(c)
print(c, "C =", f, "F")
print(f, "F =", fahrenheit_to_celsius(f), "C")</code></pre><p>هر تابع یک محاسبه مشخص را انجام می‌دهد و نتیجه را برمی‌گرداند. تمرین توسعه: تبدیل را با ورودی کاربر و بررسی نوع داده کامل کن.</p>
<h2>۱۱. تمرین‌های عملی</h2><ol><li>تابع جمع دو عدد را با return بنویس.</li><li>تابع چاپی را با تابع بازگشتی مقایسه کن.</li><li>تابعی بساز که مربع عدد را برگرداند.</li><li>تابعی بنویس که True یا False برگرداند.</li><li>از یک تابع دو مقدار بازگردان.</li><li>نتیجه تابع اول را به تابع دوم بده.</li><li>تابع تقسیم امن بساز و تقسیم بر صفر را مدیریت کن.</li><li>میانگین سه نمره را محاسبه کن.</li><li>تابع تبدیل دما را برای چند مقدار آزمایش کن.</li><li>توضیح بده چرا None با صفر برابر نیست.</li></ol>
<h2>۱۲. خطاهای رایج</h2><ul><li>تصور اینکه print همان return است.</li><li>نوشتن کد پس از return و انتظار اجرای آن.</li><li>ذخیره نتیجه تابعی که فقط چاپ می‌کند؛ معمولاً مقدار ذخیره‌شده None خواهد بود.</li><li>استفاده از مقدار بازگشتی بدون بررسی حالت نامعتبر.</li></ul>`,
      quiz: [["کدام دستور نتیجه را به فراخواننده برمی‌گرداند؟",["print","return","input"],1],["تابع بدون return صریح معمولاً چه برمی‌گرداند؟",["0","False","None"],2],["return چه اثری دارد؟",["تابع را پایان می‌دهد","حلقه بیرونی را همیشه متوقف می‌کند","فایل را حذف می‌کند"],0],["چند مقدار return شده معمولاً در چه ساختاری جمع می‌شوند؟",["Tuple","Set","Integer"],0],["print و return چه تفاوتی دارند؟",["کاملاً یکسان‌اند","print نمایش می‌دهد و return مقدار را برمی‌گرداند","return فقط متن چاپ می‌کند"],1]]
    }
  };

  const originalOpenLesson = window.openLesson;
  window.openLesson = function (number) {
    const lesson = lessons[number];
    if (!lesson) return originalOpenLesson(number);
    if (number > state.unlocked) { toast("ابتدا درس‌های قبلی را تکمیل کن."); return; }
    showPage("lesson");
    const quizHtml = lesson.quiz.map((q, i) =>
      '<div class="quiz-question"><b>' + (i + 1) + '. ' + q[0] + '</b>' +
      q[1].map((choice, j) => '<label><input type="radio" name="q' + (i + 1) + '" value="' + j + '"> ' + choice + '</label>').join("") + '</div>'
    ).join("");
    $("#lessonContent").innerHTML =
      '<section class="lesson-reading"><span class="eyebrow">ساختمان داده و توابع · درس ' + fa(number) + '</span>' +
      '<h1>' + lesson.title + '</h1><p class="lesson-lead">' + lesson.lead + '</p>' +
      '<div class="info-box"><b>هدف درس:</b> مفهوم را توضیح بدهی، مثال‌ها را تغییر بدهی و دو پروژه را مستقل اجرا کنی. زمان پیشنهادی: ۶۰ تا ۹۰ دقیقه.</div>' +
      lesson.sections +
      '<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ حد نصاب قبولی ۷۰ از ۱۰۰ است.</p><form id="detailedLessonQuiz">' +
      quizHtml + '<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div>' +
      '<div class="lesson-completion"><h2>شرایط تکمیل درس</h2><p>دو پروژه را اجرا کن، تمرین‌ها را حل کن و در آزمون حداقل ۷۰ امتیاز بگیر. پروژه‌ها را نیز برای ارزیابی تشریحی آماده کن.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button><p id="completionHint" class="muted">ابتدا آزمون را با نمره قبولی سپری کن.</p></div></section>';

    let passed = false;
    $("#submitDetailedQuiz").onclick = async () => {
      let score = 0, answered = 0;
      lesson.quiz.forEach((q, i) => {
        const selected = document.querySelector('input[name="q' + (i + 1) + '"]:checked');
        if (selected) { answered++; if (Number(selected.value) === q[2]) score += 20; }
      });
      const result = $("#detailedQuizResult");
      if (answered !== 5) {
        result.textContent = "لطفاً به هر پنج پرسش پاسخ بده.";
        passed = false; $("#completeDetailedLesson").disabled = true; return;
      }
      passed = score >= 70;
      result.textContent = "نمره: " + score + " از ۱۰۰. " + (passed ? "قبول شدی؛ درس را می‌توانی تکمیل کنی." : "درس را مرور کن و دوباره تلاش کن.");
      if (backendOnline && backendStudentId) {
        try { await apiRequest("/api/students/" + backendStudentId + "/quiz", {method:"POST", body:JSON.stringify({lesson_id:number, score})}); }
        catch (error) { toast("نمره در مرورگر بررسی شد؛ ذخیره پایگاه داده انجام نشد."); }
      }
      $("#completeDetailedLesson").disabled = !passed;
      $("#completionHint").textContent = passed ? "آزمون قبول شد؛ پروژه‌ها را نیز انجام بده." : "برای بازشدن درس بعدی حداقل ۷۰ امتیاز لازم است.";
    };
    $("#completeDetailedLesson").onclick = () => {
      if (!passed) return;
      if (!state.done.includes(number)) state.done.push(number);
      state.unlocked = Math.max(state.unlocked, Math.min(TOTAL_LESSONS, number + 1));
      save(); renderLessons(); toast("درس " + fa(number) + " تکمیل شد.");
      showPage("courses");
    };
  };
})();
