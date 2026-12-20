/* Detailed Python capstone lessons 89-95 */
(function(){
const detailedPythonLessons = {
"89":{
"title":"درس ۸۹: پروژه دفتر نمرات (Gradebook)",
"lead":"یک برنامه چندبخشی برای ثبت شاگردان، مضمون‌ها، نمره‌ها و گزارش نتایج می‌سازی؛ با اعتبارسنجی، ذخیره‌سازی و محاسبه‌های دقیق.",
"sections":`
<h2>۱. هدف و نیازمندی‌های پروژه</h2><p>دفتر نمرات یک پروژه ترکیبی است که چند مهارت Python را کنار هم قرار می‌دهد: فهرست و دیکشنری، تابع، فایل JSON، اعتبارسنجی، مدیریت خطا و گزارش‌گیری. برنامه باید بتواند شاگرد را ثبت کند، نمره‌های او را نگه دارد، میانگین بسازد و اطلاعات را پس از بسته‌شدن برنامه حفظ کند.</p>
<h2>۲. طراحی ساختار داده</h2><pre><code>students = [
    {
        "id": 101,
        "name": "Amina",
        "scores": {
            "Python": [85, 90],
            "Math": [78, 82]
        }
    }
]</code></pre><p>در این ساختار هر شاگرد یک دیکشنری است. id شناسه یکتا، name نام و scores دیکشنری مضمون‌ها است. برای هر مضمون یک فهرست نمره داریم تا بتوان چند ارزیابی ثبت کرد. پیش از نوشتن کد، ساختار داده را روی کاغذ طراحی کن.</p>
<h2>۳. محاسبه میانگین با تابع</h2><pre><code>def average(values):
    if not values:
        return None
    return sum(values) / len(values)

print(average([80, 90, 100]))
print(average([]))</code></pre><p>تابع یک فهرست می‌گیرد. اگر فهرست خالی باشد None برمی‌گرداند؛ چون تقسیم بر صفر مجاز نیست و میانگین فهرست خالی تعریف نشده است. در غیر آن مجموع بر تعداد تقسیم می‌شود.</p>
<h2>۴. اعتبارسنجی نمره</h2><pre><code>def validate_score(value):
    if not isinstance(value, (int, float)):
        raise TypeError("Score must be numeric")
    if not 0 <= value <= 100:
        raise ValueError("Score must be from 0 to 100")
    return float(value)

print(validate_score(87))</code></pre><p>اعتبارسنجی را در یک تابع جدا قرار می‌دهیم تا همه بخش‌های برنامه یک قانون یکسان داشته باشند. نمره باید عددی و بین صفر تا صد باشد. در برنامه واقعی، باید تصمیم بگیری که آیا نمره اعشاری پذیرفته می‌شود یا خیر.</p>
<h2>۵. پیدا کردن شاگرد با شناسه</h2><pre><code>def find_student(students, student_id):
    for student in students:
        if student["id"] == student_id:
            return student
    return None</code></pre><p>تابع روی فهرست حرکت می‌کند و شناسه هر شاگرد را مقایسه می‌کند. با پیدا شدن نتیجه، همان دیکشنری برگردانده می‌شود؛ اگر شناسه وجود نداشته باشد None برمی‌گردد. در فهرست بزرگ‌تر می‌توان برای جست‌وجوی سریع‌تر از دیکشنری با کلید شناسه استفاده کرد.</p>
<h2>۶. افزودن نمره به مضمون</h2><pre><code>def add_score(student, subject, score):
    score = validate_score(score)
    subject = subject.strip()
    if not subject:
        raise ValueError("Subject is required")

    student["scores"].setdefault(subject, [])
    student["scores"][subject].append(score)</code></pre><p>strip فاصله‌های ابتدا و انتها را حذف می‌کند. setdefault اگر مضمون وجود نداشته باشد فهرست خالی ایجاد می‌کند و اگر وجود داشته باشد همان فهرست را می‌دهد. سپس نمره به فهرست افزوده می‌شود.</p>
<h2>۷. گزارش یک شاگرد</h2><pre><code>def student_report(student):
    report = {}
    for subject, scores in student["scores"].items():
        report[subject] = {
            "count": len(scores),
            "average": average(scores)
        }
    return report</code></pre><p>items جفت‌های کلید و مقدار دیکشنری را می‌دهد. گزارش برای هر مضمون تعداد نمره‌ها و میانگین را ثبت می‌کند. این تابع فقط گزارش می‌سازد و داده اصلی را تغییر نمی‌دهد.</p>
<h2>۸. ذخیره امن JSON</h2><pre><code>import json
from pathlib import Path

DATA_FILE = Path(__file__).with_name("gradebook.json")

def save_students(students):
    with DATA_FILE.open("w", encoding="utf-8") as file:
        json.dump(students, file, ensure_ascii=False, indent=4)

def load_students():
    if not DATA_FILE.exists():
        return []
    with DATA_FILE.open("r", encoding="utf-8") as file:
        data = json.load(file)
    if not isinstance(data, list):
        raise ValueError("Invalid gradebook format")
    return data</code></pre><p>فایل کنار فایل برنامه ذخیره می‌شود. json.dump داده را می‌نویسد و json.load آن را می‌خواند. در نسخه کامل‌تر خطای JSON خراب را جداگانه مدیریت کن و قبل از بازنویسی فایل، نسخه پشتیبان بساز.</p>
<h2>۹. پروژه اول: دفتر نمرات خط فرمان</h2><p>برنامه‌ای بساز که شاگرد اضافه کند، نمره یک مضمون را ثبت کند، فهرست شاگردان را نشان دهد و گزارش میانگین هر شاگرد را چاپ کند. شناسه تکراری، نام خالی و نمره خارج از محدوده نباید پذیرفته شود. داده‌ها باید در JSON ذخیره شوند.</p>
<h2>۱۰. پروژه دوم: گزارش صنف</h2><p>گزارشی بساز که میانگین هر مضمون، بیشترین و کمترین نمره، تعداد شاگردان و شمار شاگردان دارای میانگین بالاتر از حد تعیین‌شده را نمایش دهد. خروجی را در CSV ذخیره کن. در README ساختار داده و روش اجرا را توضیح بده.</p>
<h2>۱۱. الگوریتم و فلوچارت</h2><pre><code>START
LOAD students from JSON
DISPLAY menu
READ user choice
IF add student: validate and append
IF add score: find student and validate score
IF report: calculate subject averages
SAVE updated data
REPEAT until exit
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load gradebook</div><div class="flow-arrow">↓</div><div class="flow-node">Select operation</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Input valid?</div><div class="flow-arrow">No: show error / Yes: update</div><div class="flow-node">Save and report</div><div class="flow-arrow">↓</div><div class="flow-node">END or repeat</div></div>
<h2>۱۲. تمرین‌های ارزیابی</h2><ol><li>ساختار یک شاگرد را با دو مضمون بساز.</li><li>تابع میانگین را برای فهرست خالی آزمایش کن.</li><li>اعتبارسنجی نمره‌های منفی و بالاتر از ۱۰۰ را بررسی کن.</li><li>تابع جست‌وجوی شناسه بنویس.</li><li>افزودن نمره به مضمون تازه را آزمایش کن.</li><li>گزارش شاگرد را به دیکشنری تبدیل کن.</li><li>JSON را ذخیره و دوباره بارگذاری کن.</li><li>هر دو پروژه را اجرا و خطاهایشان را مستند کن.</li></ol><p>نمره پروژه: طراحی داده ۱۵، اعتبارسنجی ۲۰، عملیات شاگرد و نمره ۲۰، ذخیره‌سازی ۱۵، گزارش ۲۰ و مستندسازی ۱۰. حد قبولی ۷۰.</p>`,
"quiz":[["چرا برای میانگین فهرست خالی None برمی‌گردانیم؟",["چون میانگین تعریف نشده و تقسیم بر صفر رخ می‌دهد","چون فهرست خودکار حذف می‌شود","چون عدد صفر همیشه میانگین است"],0],["setdefault چه می‌کند؟",["کلید را در صورت نبودن با مقدار پیش‌فرض می‌سازد","همه کلیدها را حذف می‌کند","فهرست را مرتب می‌کند"],0],["کدام روش برای ذخیره ساختارهای تو در تو مناسب است؟",["JSON","فقط print","input"],0],["اعتبارسنجی نمره باید کدام محدوده را بررسی کند؟",["۰ تا ۱۰۰","۱ تا ۱۰۰۰","هر عددی"],0],["items() در دیکشنری چه می‌دهد؟",["جفت کلید و مقدار","فقط مقدارهای عددی","شماره ردیف‌ها"],0]]
},
"90":{
"title":"درس ۹۰: پروژه مدیریت هزینه (Expense Tracker)",
"lead":"یک برنامه ثبت هزینه می‌سازی که دسته‌بندی، تاریخ، گزارش ماهانه، بودجه و خروجی CSV را پشتیبانی کند.",
"sections":`
<h2>۱. تعریف مسئله</h2><p>مدیریت هزینه یعنی ثبت رویدادهای مالی و خلاصه‌سازی آن‌ها. در این پروژه از پول واقعی یا اطلاعات حساب شخصی استفاده نکن؛ داده نمونه بساز. برنامه آموزشی ما فقط یک ثبت‌کننده محلی است و جایگزین مشوره مالی یا سیستم حسابداری رسمی نیست.</p>
<h2>۲. مدل یک هزینه</h2><pre><code>expense = {
    "id": 1,
    "date": "2026-12-01",
    "category": "Transport",
    "description": "Bus",
    "amount": 25.0
}</code></pre><p>شناسه باید یکتا باشد. تاریخ را در قالب ISO یعنی سال-ماه-روز ذخیره می‌کنیم تا مرتب‌سازی متنی نیز قابل پیش‌بینی باشد. مبلغ باید مثبت و عددی باشد.</p>
<h2>۳. اعتبارسنجی مبلغ و تاریخ</h2><pre><code>from datetime import date

def validate_amount(value):
    amount = float(value)
    if amount <= 0:
        raise ValueError("Amount must be positive")
    return round(amount, 2)

def validate_date(text):
    return date.fromisoformat(text)</code></pre><p>float ورودی عددی را به عدد اعشاری تبدیل می‌کند. round برای نمایش دو رقم اعشار مفید است، اما برای محاسبات پولی دقیق در سیستم‌های واقعی بهتر است از Decimal استفاده شود. fromisoformat تاریخ نامعتبر را با خطا رد می‌کند.</p>
<h2>۴. افزودن و فیلترکردن هزینه</h2><pre><code>def add_expense(items, item):
    item["amount"] = validate_amount(item["amount"])
    validate_date(item["date"])
    items.append(item)

def expenses_for_month(items, year, month):
    prefix = f"{year:04d}-{month:02d}"
    return [item for item in items if item["date"].startswith(prefix)]</code></pre><p>تابع افزودن ابتدا داده را اعتبارسنجی می‌کند. تابع دوم تاریخ را با پیشوند سال و ماه مقایسه می‌کند؛ به همین دلیل ذخیره تاریخ با قالب ثابت مهم است.</p>
<h2>۵. مجموع هزینه‌ها با دسته‌بندی</h2><pre><code>def totals_by_category(items):
    totals = {}
    for item in items:
        category = item["category"]
        totals[category] = totals.get(category, 0) + item["amount"]
    return totals</code></pre><p>get اگر کلید موجود نباشد مقدار صفر می‌دهد. سپس مبلغ به مجموع همان دسته افزوده می‌شود. خروجی یک دیکشنری است که نام دسته را به مجموع آن وصل می‌کند.</p>
<h2>۶. بودجه نمونه</h2><pre><code>def budget_status(items, budget):
    total = sum(item["amount"] for item in items)
    remaining = budget - total
    return {
        "budget": budget,
        "spent": total,
        "remaining": remaining,
        "over_budget": total > budget
    }</code></pre><p>این تابع فقط مقدار بودجه نمونه را با مجموع هزینه‌های ثبت‌شده مقایسه می‌کند. مقدار منفی remaining نشان می‌دهد مجموع از بودجه بیشتر شده است. این نتیجه یک محاسبه ساده است و درباره تصمیم مالی شخصی توصیه نمی‌کند.</p>
<h2>۷. ذخیره و خروجی CSV</h2><pre><code>import csv

def export_csv(items, filename="expenses.csv"):
    fields = ["id", "date", "category", "description", "amount"]
    with open(filename, "w", newline="", encoding="utf-8-sig") as file:
        writer = csv.DictWriter(file, fieldnames=fields)
        writer.writeheader()
        writer.writerows(items)</code></pre><p>DictWriter کلیدهای دیکشنری را با نام ستون‌ها تطبیق می‌دهد. newline خالی در ویندوز از ایجاد خط‌های خالی اضافی جلوگیری می‌کند. utf-8-sig برای سازگاری بهتر برخی برنامه‌های صفحه‌گسترده با متن فارسی مفید است.</p>
<h2>۸. پروژه اول: ثبت‌کننده هزینه‌ها</h2><p>منوی خط فرمان بساز: افزودن هزینه، دیدن همه هزینه‌ها، فیلتر بر اساس ماه، مجموع کل و خروج. داده‌ها را در JSON نگه دار. مبلغ صفر، منفی و تاریخ نادرست باید رد شوند.</p>
<h2>۹. پروژه دوم: گزارش ماهانه</h2><p>برای داده‌های نمونه چند ماه، مجموع هر دسته، گران‌ترین هزینه و تعداد ثبت‌ها را محاسبه کن. گزارش CSV و فایل خلاصه متنی بساز. نمودار ستونی را می‌توان با Matplotlib به عنوان توسعه اختیاری افزود.</p>
<h2>۱۰. نکته دقت پولی</h2><p>اعداد اعشاری کامپیوتر همیشه نمایش دقیق ده‌دهی ندارند؛ برای مثال بعضی مقدارهای اعشاری به شکل دودویی دقیق ذخیره نمی‌شوند. در سیستم مالی واقعی Decimal را از رشته بساز و سیاست گردکردن را مشخص کن. این پروژه مقدماتی برای تمرین ساختار برنامه است.</p>
<h2>۱۱. الگوریتم و فلوچارت</h2><pre><code>START
LOAD expense records
READ new expense
VALIDATE date and amount
ADD record
GROUP records by category and month
CALCULATE totals
EXPORT CSV report
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load expense records</div><div class="flow-arrow">↓</div><div class="flow-node">Validate new record</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Valid?</div><div class="flow-arrow">No: reject / Yes: save</div><div class="flow-node">Group and calculate</div><div class="flow-arrow">↓</div><div class="flow-node">Export report</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۲. تمرین</h2><ol><li>یک رکورد هزینه بساز.</li><li>مبلغ منفی را رد کن.</li><li>تاریخ نامعتبر را مدیریت کن.</li><li>هزینه‌ها را بر اساس ماه فیلتر کن.</li><li>مجموع دسته‌ها را محاسبه کن.</li><li>وضعیت بودجه نمونه را بساز.</li><li>CSV را ذخیره و دوباره باز کن.</li><li>هر دو پروژه را با داده ساختگی تکمیل کن.</li></ol><p>ارزیابی: مدل داده ۱۵، اعتبارسنجی ۲۰، فیلتر و گزارش ۲۵، ذخیره‌سازی ۱۵، خروجی ۱۵ و مستندسازی ۱۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["چرا تاریخ ISO استفاده می‌شود؟",["قالب ثابت و مرتب‌سازی ساده‌تر","برای رمزگذاری فایل","برای ساخت نمودار"],0],["DictWriter برای چه کاربرد دارد؟",["نوشتن دیکشنری‌ها در CSV","اجرای مدل AI","خواندن تصویر"],0],["چرا Decimal برای پول مناسب‌تر است؟",["برای کنترل دقیق‌تر محاسبات ده‌دهی","برای ساخت حلقه","برای فشرده‌سازی"],0],["get(category, 0) چه می‌کند؟",["در نبود کلید مقدار صفر می‌دهد","دیکشنری را حذف می‌کند","تاریخ را تبدیل می‌کند"],0],["داده پروژه باید چگونه باشد؟",["داده نمونه و غیرحساس","اطلاعات حساب واقعی دیگران","رمزهای عبور"],0]]
},
"91":{
"title":"درس ۹۱: تحلیل یک مجموعه داده (Data Analysis Project)",
"lead":"از پرسش تا گزارش نهایی یک تحلیل داده را انجام می‌دهی: بررسی کیفیت، پاک‌سازی، آمار توصیفی، گروه‌بندی و نمودار.",
"sections":`
<h2>۱. تحلیل داده یک روند است</h2><p>تحلیل داده فقط اجرای چند دستور Pandas نیست. ابتدا یک پرسش روشن تعریف می‌کنی، سپس داده مناسب را بررسی می‌کنی، کیفیت و محدودیت آن را می‌سنجی، تحلیل انجام می‌دهی و در پایان نتیجه را با احتیاط گزارش می‌کنی. اگر پرسش روشن نباشد، ممکن است نمودارهای زیادی بسازی اما پاسخ مفیدی نداشته باشی.</p>
<h2>۲. ساخت داده نمونه</h2><pre><code>import pandas as pd

data = pd.DataFrame({
    "day": ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
    "category": ["Study", "Sport", "Study", "Reading", "Sport", "Study"],
    "minutes": [60, 45, 80, 30, 50, 70],
    "completed": [True, True, True, False, True, True]
})
print(data.head())
print(data.info())</code></pre><p>این داده ساختگی است و فقط برای یادگیری استفاده می‌شود. ستون category گروه فعالیت، minutes مدت به دقیقه و completed وضعیت تکمیل را نگه می‌دارد.</p>
<h2>۳. پرسش تحلیلی</h2><p>نمونه پرسش‌ها: کدام دسته بیشترین زمان را دارد؟ میانگین مدت هر فعالیت چقدر است؟ چند فعالیت تکمیل شده‌اند؟ آیا داده گمشده وجود دارد؟ هر پرسش باید به ستون‌ها و محاسبه مشخصی وصل شود.</p>
<h2>۴. بررسی کیفیت داده</h2><pre><code>print(data.shape)
print(data.isna().sum())
print(data["category"].value_counts())
print(data["minutes"].describe())
print(data.duplicated().sum())</code></pre><p>shape اندازه جدول، isna مقدارهای خالی، value_counts فراوانی دسته‌ها، describe آمار عددی و duplicated شمار ردیف‌های تکراری را نشان می‌دهد. تکراری‌بودن همیشه به معنی خطا نیست؛ باید معنای رکوردها را بررسی کنی.</p>
<h2>۵. پاک‌سازی و تبدیل نوع</h2><pre><code>clean = data.copy()
clean["category"] = clean["category"].str.strip()
clean["minutes"] = pd.to_numeric(clean["minutes"], errors="coerce")
clean = clean.dropna(subset=["category", "minutes"])
clean = clean[clean["minutes"] >= 0]</code></pre><p>copy یک نسخه مستقل می‌سازد. str.strip فاصله‌های اضافی متن را پاک می‌کند. to_numeric داده نامعتبر را با errors="coerce" به مقدار گمشده تبدیل می‌کند. سپس ردیف‌های لازم حذف و مدت منفی کنار گذاشته می‌شود. در پروژه واقعی دلیل حذف هر ردیف را ثبت کن.</p>
<h2>۶. خلاصه‌سازی با groupby</h2><pre><code>summary = clean.groupby("category").agg(
    total_minutes=("minutes", "sum"),
    average_minutes=("minutes", "mean"),
    activity_count=("minutes", "count")
).reset_index()

print(summary)</code></pre><p>groupby داده را بر اساس دسته گروه می‌کند. agg چند محاسبه را با نام ستون‌های روشن انجام می‌دهد. reset_index نام دسته را از شاخص به ستون معمولی برمی‌گرداند.</p>
<h2>۷. پاسخ به پرسش‌ها</h2><pre><code>total_time = clean["minutes"].sum()
average_time = clean["minutes"].mean()
completed_count = clean["completed"].sum()

print("Total:", total_time)
print("Average:", average_time)
print("Completed:", completed_count)</code></pre><p>در این داده completed مقدار بولی دارد و True در جمع مانند یک و False مانند صفر حساب می‌شود. اگر داده از فایل بیرونی آمده باشد، ابتدا نوع ستون را بررسی کن تا این فرض درست باشد.</p>
<h2>۸. نمودار و گزارش</h2><pre><code>import matplotlib.pyplot as plt

plt.bar(summary["category"], summary["total_minutes"])
plt.title("Total minutes by activity")
plt.xlabel("Activity")
plt.ylabel("Minutes")
plt.tight_layout()
plt.savefig("activity_report.png", dpi=150)
plt.show()

summary.to_csv("activity_summary.csv", index=False, encoding="utf-8-sig")</code></pre><p>نمودار مجموع زمان هر دسته را مقایسه می‌کند. فایل تصویر و CSV دو خروجی متفاوت‌اند: تصویر برای مشاهده سریع و CSV برای بررسی عددها و استفاده دوباره در نرم‌افزارهای دیگر.</p>
<h2>۹. پروژه اول: تحلیل زمان مطالعه</h2><p>حداقل ۳۰ ردیف داده ساختگی برای روز، مضمون، دقیقه و وضعیت تکمیل بساز. کیفیت داده را بررسی کن، داده نامعتبر را پاک‌سازی کن، مجموع و میانگین هر مضمون را بساز و نمودار ذخیره کن.</p>
<h2>۱۰. پروژه دوم: تحلیل کتاب‌خوانی</h2><p>جدولی با نام کتاب ساختگی، دسته، صفحه‌های خوانده‌شده و تاریخ ایجاد کن. تعداد صفحه‌ها در هر دسته، میانگین روزانه و روند زمانی را بررسی کن. در گزارش محدودیت داده و فرض‌هایی را که ساخته‌ای بنویس.</p>
<h2>۱۱. گزارش تحلیلی خوب</h2><ol><li>عنوان و پرسش اصلی.</li><li>منبع و اندازه داده.</li><li>روش پاک‌سازی و ردیف‌های حذف‌شده.</li><li>جدول خلاصه و نمودارهای مرتبط.</li><li>نتیجه‌ای که داده واقعاً پشتیبانی می‌کند.</li><li>محدودیت‌ها و پرسش‌های باقی‌مانده.</li></ol>
<h2>۱۲. الگوریتم و فلوچارت</h2><pre><code>START
DEFINE analysis question
LOAD dataset
INSPECT types, missing values and duplicates
CLEAN invalid records
GROUP and calculate statistics
CREATE relevant chart
WRITE findings and limitations
SAVE report files
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Define question</div><div class="flow-arrow">↓</div><div class="flow-node">Load and inspect data</div><div class="flow-arrow">↓</div><div class="flow-node">Clean and validate</div><div class="flow-arrow">↓</div><div class="flow-node">Analyze and visualize</div><div class="flow-arrow">↓</div><div class="flow-node">Write findings</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۳. تمرین</h2><ol><li>پرسش تحلیلی مشخص بنویس.</li><li>DataFrame با حداقل ۲۰ ردیف بساز.</li><li>مقدارهای خالی و تکراری را بررسی کن.</li><li>نوع ستون عددی را کنترل کن.</li><li>داده نامعتبر را با دلیل پاک‌سازی کن.</li><li>با groupby خلاصه بساز.</li><li>یک نمودار مرتبط رسم کن.</li><li>گزارش شامل محدودیت‌ها بنویس.</li></ol><p>ارزیابی: پرسش ۱۰، کیفیت‌سنجی ۲۰، پاک‌سازی ۲۰، تحلیل ۲۰، نمودار ۱۵ و گزارش ۱۵ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["اولین گام تحلیل داده چیست؟",["تعریف پرسش روشن","ساخت نمودار تصادفی","حذف همه ردیف‌ها"],0],["errors='coerce' در to_numeric چه می‌کند؟",["مقدار نامعتبر را به مقدار گمشده تبدیل می‌کند","همه عددها را رشته می‌کند","داده را مرتب می‌کند"],0],["groupby برای چیست؟",["گروه‌بندی و خلاصه‌سازی","رمزگذاری فایل","ساخت کلاس"],0],["آیا هر ردیف تکراری حتماً باید حذف شود؟",["خیر، باید معنای داده بررسی شود","بله همیشه","فقط اگر متن داشته باشد"],0],["گزارش خوب چه چیزی را نیز ذکر می‌کند؟",["محدودیت‌ها و فرض‌ها","فقط عنوان زیبا","رمز عبور"],0]]
},
"92":{
"title":"درس ۹۲: بازبینی کد (Code Review)",
"lead":"یاد می‌گیری کد خود و دیگران را از نظر خوانایی، صحت، امنیت، آزمایش‌پذیری و نگهداری بررسی کنی.",
"sections":`
<h2>۱. Code Review چیست؟</h2><p>بازبینی کد بررسی منظم تغییرات برنامه پیش از پذیرفتن آن‌هاست. هدف سرزنش برنامه‌نویس نیست؛ هدف پیدا کردن خطا، روشن‌کردن منطق، کاهش خطر و بهترشدن کیفیت نرم‌افزار است. بازبینی باید محترمانه، مشخص و بر اساس شواهد باشد.</p>
<h2>۲. معیارهای بازبینی</h2><ul><li>درستی: آیا برنامه مسئله را درست حل می‌کند؟</li><li>خوانایی: آیا نام‌ها و ساختار روشن‌اند؟</li><li>سادگی: آیا پیچیدگی غیرضروری وجود دارد؟</li><li>آزمایش: آیا حالت عادی و مرزی بررسی شده‌اند؟</li><li>امنیت: آیا ورودی و اطلاعات حساس محافظت می‌شوند؟</li><li>نگهداری: آیا تغییر آینده آسان است؟</li></ul>
<h2>۳. نمونه کد ضعیف</h2><pre><code>def f(x):
    s = 0
    for i in x:
        s = s + i
    return s / len(x)</code></pre><p>نام f و x معنای کافی ندارند. برای فهرست خالی تقسیم بر صفر رخ می‌دهد. نوع ورودی مشخص نیست. این کد برای مثال ساده قابل فهم است، اما در پروژه بهتر است قرارداد تابع روشن شود.</p>
<h2>۴. نسخه بهبود یافته</h2><pre><code>def calculate_average(scores):
    """Return the arithmetic mean of a non-empty score list."""
    if not scores:
        raise ValueError("scores cannot be empty")
    if any(not isinstance(score, (int, float)) for score in scores):
        raise TypeError("all scores must be numeric")
    return sum(scores) / len(scores)</code></pre><p>نام تابع و پارامتر هدف را بیان می‌کند. docstring قرارداد را توضیح می‌دهد. ورودی خالی و مقدار غیرعددی با خطای مناسب مدیریت می‌شوند. در سیستم واقعی ممکن است bool نیز به عنوان int پذیرفته شود؛ اگر این رفتار مطلوب نیست باید جداگانه رد شود.</p>
<h2>۵. نوشتن نظر بازبینی مفید</h2><p>نظر ضعیف: «این کد بد است». نظر مفید: «اگر scores خالی باشد، این خط ZeroDivisionError می‌دهد. لطفاً حالت فهرست خالی را مدیریت کن؛ می‌توانی ValueError بدهی یا قرارداد تابع را تغییر بدهی.» نظر خوب مشکل، اثر و راه پیشنهادی را مشخص می‌کند.</p>
<h2>۶. چک‌لیست امنیت ورودی</h2><ul><li>ورودی را معتبرسازی کن.</li><li>برای SQL از query parameter استفاده کن، نه چسباندن رشته ورودی.</li><li>رمز عبور و کلید API را در کد ثابت ننویس.</li><li>پیام خطا نباید اطلاعات داخلی یا محرمانه را افشا کند.</li><li>فایل را فقط در مسیر مجاز بخوان و بنویس.</li><li>وابستگی‌ها را از منبع معتبر نصب و نسخه‌ها را ثبت کن.</li></ul>
<h2>۷. آزمایش‌های مرزی</h2><pre><code>def test_average():
    assert calculate_average([10, 20, 30]) == 20
    assert calculate_average([5]) == 5

    try:
        calculate_average([])
    except ValueError:
        pass
    else:
        raise AssertionError("Empty input was not rejected")</code></pre><p>آزمایش باید حالت معمول، فهرست تک‌عضوی و فهرست خالی را پوشش دهد. برای پروژه بزرگ از unittest یا pytest استفاده کن و تست‌ها را خودکار اجرا کن.</p>
<h2>۸. پروژه اول: بازبینی پروژه‌های قبلی</h2><p>یکی از پروژه‌های Gradebook یا Expense Tracker را انتخاب کن. حداقل ده مورد از نام‌گذاری، توابع طولانی، تکرار کد، مدیریت خطا، اعتبارسنجی و تست را بررسی کن. سه تغییر انجام بده و پیش و پس از تغییر را در README توضیح بده.</p>
<h2>۹. پروژه دوم: بازبینی هم‌تیمی یا کد نمونه</h2><p>یک برنامه کوچک نمونه بساز یا با اجازه صاحب کد آن را بررسی کن. پنج نظر بازبینی محترمانه و مشخص بنویس. برای هر نظر مشکل، پیامد و پیشنهاد را ثبت کن. اطلاعات خصوصی یا رمزهای واقعی را در گزارش قرار نده.</p>
<h2>۱۰. الگوریتم و فلوچارت</h2><pre><code>START
READ code change and requirements
CHECK correctness and readability
RUN automated tests
INSPECT edge cases and input handling
REVIEW security and data handling
WRITE actionable comments
APPROVE or request changes
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Read code and requirements</div><div class="flow-arrow">↓</div><div class="flow-node">Run tests and inspect</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Problems found?</div><div class="flow-arrow">Yes: request changes / No: approve</div><div class="flow-node">Write clear review</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۱. تمرین</h2><ol><li>کد کوتاه با نام‌های نامفهوم را اصلاح کن.</li><li>برای تابع ورودی خالی را بررسی کن.</li><li>سه تست مرزی بنویس.</li><li>یک نظر بازبینی محترمانه بنویس.</li><li>چک‌لیست امنیت ورودی را اجرا کن.</li><li>یک تابع طولانی را به توابع کوچک تقسیم کن.</li></ol><p>ارزیابی: کشف مشکل ۲۵، اصلاح ۲۰، تست ۲۰، امنیت ۲۰ و گزارش محترمانه ۱۵ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["هدف Code Review چیست؟",["بهبود کیفیت و کشف خطا","سرزنش نویسنده","افزایش بی‌دلیل کد"],0],["نظر بازبینی خوب چه ویژگی دارد؟",["مشکل و اثر و پیشنهاد مشخص","فقط گفتن بد است","حمله به شخص"],0],["برای حالت ورودی خالی چه باید کرد؟",["تعریف رفتار و مدیریت آن","نادیده‌گرفتن همیشه","خاموش‌کردن برنامه"],0],["رمز عبور واقعی را کجا نباید نوشت؟",["داخل کد منبع و مخزن","در مدیر رمز امن","در سامانه امن مناسب"],0],["آزمایش مرزی چه چیزی را بررسی می‌کند؟",["حالت‌های خاص مانند فهرست خالی","فقط خروجی زیبا","سرعت اینترنت"],0]]
},
"93":{
"title":"درس ۹۳: اصول امنیت کدنویسی — امنیت ورودی و اطلاعات",
"lead":"اصول دفاعی و امن برنامه‌نویسی را می‌آموزی: اعتبارسنجی ورودی، مدیریت رازها، خطاها، فایل‌ها و وابستگی‌ها.",
"sections":`
<h2>۱. امنیت بخشی از طراحی است</h2><p>امنیت را نباید در آخر پروژه به یاد آورد. هر ورودی می‌تواند اشتباه یا غیرمنتظره باشد؛ هر فایل ممکن است خراب باشد؛ هر وابستگی می‌تواند نیازمند به‌روزرسانی باشد. هدف این درس ساخت عادت‌های دفاعی در برنامه‌های معمولی است، نه آزمایش روی سیستم دیگران.</p>
<h2>۲. اعتبارسنجی و پاک‌سازی ورودی</h2><pre><code>def validate_username(value):
    if not isinstance(value, str):
        raise TypeError("username must be text")
    value = value.strip()
    if not 3 <= len(value) <= 30:
        raise ValueError("username length is invalid")
    if not value.replace("_", "").isalnum():
        raise ValueError("use letters, numbers and underscore")
    return value</code></pre><p>نوع، طول و قالب ورودی بررسی می‌شود. اعتبارسنجی باید مطابق نیاز برنامه باشد. برای نام‌های فارسی یا نام‌های بین‌المللی باید قانون مجاز متفاوت و آگاهانه طراحی شود؛ نمونه بالا فقط یک سیاست ساده برای شناسه انگلیسی است.</p>
<h2>۳. تفاوت اعتبارسنجی و خروجی‌سازی امن</h2><p>اعتبارسنجی بررسی می‌کند داده ورودی با قواعد مورد انتظار سازگار است. خروجی‌سازی امن یعنی هنگام نمایش داده در HTML، SQL یا فرمان سیستم از روش مناسب همان محیط استفاده کنیم. معتبر بودن یک متن به این معنی نیست که می‌توان آن را بدون آماده‌سازی در هر زمینه‌ای قرار داد.</p>
<h2>۴. استفاده امن از SQLite</h2><pre><code>import sqlite3

connection = sqlite3.connect("school.db")
cursor = connection.cursor()

name = "Amina"
cursor.execute(
    "SELECT id, name FROM students WHERE name = ?",
    (name,)
)
rows = cursor.fetchall()
connection.close()</code></pre><p>علامت ? جای پارامتر است و مقدار جداگانه فرستاده می‌شود. این روش از ساختن دستور SQL با چسباندن مستقیم ورودی جلوگیری می‌کند. هرگز ورودی کاربر را با + داخل دستور SQL قرار نده.</p>
<h2>۵. نگهداری رازها</h2><pre><code>import os

api_key = os.environ.get("MY_APP_API_KEY")
if not api_key:
    raise RuntimeError("API key is not configured")</code></pre><p>کلیدها و رمزهای واقعی را در مخزن Git ذخیره نکن. از متغیر محیطی یا ابزار مدیریت راز مناسب استفاده کن. فایل تنظیمات محلی که راز دارد باید از Git نادیده گرفته شود و اگر راز به اشتباه منتشر شد، باید آن را از سمت سرویس لغو یا تعویض کرد؛ فقط حذف از آخرین نسخه فایل کافی نیست.</p>
<h2>۶. مدیریت خطا بدون افشای اطلاعات</h2><pre><code>import logging

logging.basicConfig(
    filename="app.log",
    level=logging.ERROR,
    encoding="utf-8"
)

try:
    result = 10 / int(input("Number: "))
except ValueError:
    print("Please enter a valid whole number.")
except ZeroDivisionError:
    print("The number cannot be zero.")
except Exception:
    logging.exception("Unexpected application error")
    print("An unexpected error occurred.")</code></pre><p>کاربر پیام ساده می‌بیند و جزئیات فنی غیرمنتظره در فایل ثبت می‌شود. در لاگ نباید رمز عبور، کلید خصوصی یا اطلاعات شخصی غیرضروری نوشته شود.</p>
<h2>۷. مسیر فایل و دسترسی</h2><pre><code>from pathlib import Path

BASE_DIR = Path("user_files").resolve()

def safe_user_file(filename):
    candidate = (BASE_DIR / filename).resolve()
    if candidate != BASE_DIR and BASE_DIR not in candidate.parents:
        raise ValueError("Invalid file path")
    return candidate</code></pre><p>این نمونه بررسی می‌کند مسیر نهایی در پوشه مجاز باقی بماند. در برنامه واقعی باید پوشه را ایجاد و دسترسی‌ها را نیز محدود کنی. هرگز فرض نکن نام فایل ورودی همیشه بی‌خطر است.</p>
<h2>۸. وابستگی‌ها و محیط مجازی</h2><pre><code>python -m venv .venv
python -m pip install --upgrade pip
python -m pip freeze > requirements.txt
python -m pip install -r requirements.txt</code></pre><p>محیط مجازی وابستگی‌های پروژه را جدا می‌کند. requirements.txt نسخه بسته‌ها را ثبت می‌کند تا محیط دوباره ساخته شود. به‌روزرسانی را با بررسی سازگاری و منبع معتبر انجام بده.</p>
<h2>۹. پروژه اول: فرم ورودی امن</h2><p>برنامه‌ای بساز که نام، سن نمونه و نمره را دریافت کند. نوع، طول و محدوده را بررسی کند؛ ورودی نامعتبر را با پیام روشن رد کند؛ هیچ اطلاعات واقعی حساس نخواهد. تمام حالت‌های مرزی را آزمایش کن.</p>
<h2>۱۰. پروژه دوم: بازبینی امنیتی برنامه محلی</h2><p>یکی از پروژه‌های قبلی خود را بررسی کن: راز ثابت در کد وجود دارد؟ SQL پارامتری است؟ مسیر فایل محدود شده؟ خطا اطلاعات حساس را نشان می‌دهد؟ ورودی اعتبارسنجی می‌شود؟ گزارش کوتاه خطر و اصلاح بنویس و تغییرات دفاعی را اجرا کن.</p>
<h2>۱۱. الگوریتم و فلوچارت</h2><pre><code>START
RECEIVE input
CHECK type, length and allowed format
IF invalid: reject safely
USE parameterized database query
KEEP secrets outside source code
LOG only necessary diagnostic details
RETURN safe result
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Receive input</div><div class="flow-arrow">↓</div><div class="flow-node">Validate type and format</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Valid?</div><div class="flow-arrow">No: reject / Yes: process safely</div><div class="flow-node">Protect secrets and data</div><div class="flow-arrow">↓</div><div class="flow-node">Return safe result</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۲. تمرین</h2><ol><li>تابع اعتبارسنجی نام بنویس.</li><li>طول ورودی و نوع آن را بررسی کن.</li><li>یک Query پارامتری SQLite بساز.</li><li>کلید فرضی را از متغیر محیطی بخوان.</li><li>پیام خطا را از جزئیات داخلی جدا کن.</li><li>مسیر فایل را به پوشه مجاز محدود کن.</li><li>فایل requirements.txt بساز.</li><li>چک‌لیست امنیت پروژه خود را تکمیل کن.</li></ol><p>ارزیابی: اعتبارسنجی ۲۰، SQL امن ۲۰، حفاظت رازها ۲۰، مدیریت خطا ۱۵، مسیر فایل و وابستگی ۱۵ و گزارش ۱۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["اعتبارسنجی ورودی چه می‌کند؟",["بررسی سازگاری داده با قواعد","رمزگذاری خودکار همه داده‌ها","حذف خطاهای برنامه"],0],["برای SQLite کدام روش بهتر است؟",["Query پارامتری با ?","چسباندن رشته ورودی به SQL","اجرای متن ورودی به عنوان کد"],0],["رازهای برنامه را کجا نگه می‌داریم؟",["متغیر محیطی یا مدیریت راز","داخل فایل عمومی Git","در پیام خطای کاربر"],0],["در لاگ چه چیزی نباید ثبت شود؟",["رمز و کلید محرمانه","کد خطای عمومی","زمان رخداد"],0],["چرا مسیر فایل را بررسی می‌کنیم؟",["تا عملیات در محدوده مجاز بماند","برای تغییر فونت","برای سریع‌ترشدن اینترنت"],0]]
},
"94":{
"title":"درس ۹۴: آزمون جامع Python — ارزیابی آموخته‌ها",
"lead":"دانسته‌های Python را در یک ارزیابی جامع مرور می‌کنی و با معیار روشن مشخص می‌سازی کدام مهارت‌ها نیازمند تمرین بیشتر هستند.",
"sections":`
<h2>۱. هدف آزمون جامع</h2><p>این آزمون پایان مسیر مقدماتی و متوسط Python است. هدف فقط گرفتن نمره نیست؛ باید بتوانی مسئله را به گام‌ها تقسیم کنی، کد قابل خواندن بنویسی، خطا را پیدا کنی، داده را ذخیره کنی و پروژه را توضیح بدهی. آزمون را بدون کپی‌کردن پاسخ انجام بده.</p>
<h2>۲. بخش اول: مفاهیم پایه</h2><ol><li>تفاوت متغیر و ثابت قراردادی را توضیح بده.</li><li>تفاوت int، float، str و bool را با مثال بنویس.</li><li>تفاوت if، for و while را توضیح بده.</li><li>تفاوت list، tuple، set و dict را مقایسه کن.</li><li>تفاوت print و return را شرح بده.</li><li>مفهوم scope و متغیر محلی را توضیح بده.</li></ol>
<h2>۳. بخش دوم: نوشتن کد</h2><pre><code>def summarize_numbers(numbers):
    if not numbers:
        raise ValueError("numbers cannot be empty")

    return {
        "count": len(numbers),
        "total": sum(numbers),
        "average": sum(numbers) / len(numbers),
        "minimum": min(numbers),
        "maximum": max(numbers)
    }

print(summarize_numbers([4, 8, 10, 6]))</code></pre><p>این کد را اجرا کن و خروجی را پیش از اجرا حدس بزن. سپس ورودی خالی، یک عدد و مقدار غیرعددی را بررسی کن. تابع فعلی فرض می‌کند همه مقدارها عددی‌اند؛ نسخه کامل‌تر باید نوع‌ها را نیز اعتبارسنجی کند.</p>
<h2>۴. بخش سوم: فایل و خطا</h2><pre><code>import json
from pathlib import Path

path = Path("result.json")
result = {"name": "Sample", "score": 88}

with path.open("w", encoding="utf-8") as file:
    json.dump(result, file, ensure_ascii=False, indent=4)

with path.open("r", encoding="utf-8") as file:
    loaded = json.load(file)

print(loaded)</code></pre><p>توضیح بده چرا از with استفاده شده، چرا encoding مشخص است و تفاوت json.dump با json.load چیست. سپس حالت فایل خراب را مدیریت کن.</p>
<h2>۵. بخش چهارم: الگوریتم</h2><p>مسئله: از یک فهرست نمره، تعداد نمره‌های قبول، میانگین و بیشترین نمره را پیدا کن. پیش از کدنویسی، شبه‌کد انگلیسی بنویس و فلوچارت رسم کن. حالت فهرست خالی و نمره نامعتبر را نیز در نظر بگیر.</p>
<h2>۶. بخش پنجم: داده و کتابخانه‌ها</h2><p>تفاوت NumPy و Pandas را در سطح کاربرد توضیح بده. یک DataFrame بساز، مقدارهای گمشده را بررسی کن، یک شرط فیلتر بساز و خلاصه گروهی تولید کن. سپس یک نمودار مناسب رسم کن و دلیل انتخاب آن را بنویس.</p>
<h2>۷. بخش ششم: خطایابی و تست</h2><p>یک تابع با خطای منطقی بساز، نتیجه نادرست را با ورودی کوچک آشکار کن، سپس آن را اصلاح کن. دست‌کم سه assert بنویس و یک حالت مرزی را با unittest یا pytest آزمایش کن.</p>
<h2>۸. پروژه جامع اول: سیستم مدیریت شاگردان</h2><p>برنامه چندفایلی بساز که شاگرد ثبت کند، نمره‌ها را نگه دارد، گزارش میانگین بسازد، داده را در JSON ذخیره کند و خروجی CSV بدهد. اعتبارسنجی و مدیریت خطا ضروری است. ساختار پیشنهادی: main.py، student_service.py، storage.py و tests/.</p>
<h2>۹. پروژه جامع دوم: تحلیل داده مطالعه</h2><p>داده نمونه دست‌کم ۳۰ فعالیت را در CSV ذخیره کن. با Pandas بخوان، پاک‌سازی کن، بر اساس مضمون گروه‌بندی کن، میانگین و مجموع بساز و با Matplotlib نمودار ذخیره کن. README باید پرسش، مراحل و محدودیت‌های تحلیل را توضیح دهد.</p>
<h2>۱۰. معیار نمره‌دهی</h2><ul><li>مفاهیم و اصطلاحات: ۱۵ امتیاز.</li><li>حل مسئله و الگوریتم: ۱۵ امتیاز.</li><li>کدنویسی و ساختار: ۲۰ امتیاز.</li><li>فایل، داده و کتابخانه‌ها: ۱۵ امتیاز.</li><li>تست و خطایابی: ۱۵ امتیاز.</li><li>پروژه و مستندسازی: ۲۰ امتیاز.</li></ul><p>حد قبولی ۷۰ از ۱۰۰ است. اگر نمره کمتر شد، بخش ضعیف را دوباره مطالعه کن و پروژه را اصلاح کن؛ عجله برای رفتن به مرحله بعد سودی ندارد.</p>
<h2>۱۱. شبه‌کد و فلوچارت ارزیابی</h2><pre><code>START
REVIEW all Python topics
SOLVE concept questions
WRITE and run code tasks
COMPLETE two capstone projects
RUN tests and inspect results
CALCULATE assessment score
IF score >= 70: mark foundation complete
ELSE: revise weak topics
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Review and solve tasks</div><div class="flow-arrow">↓</div><div class="flow-node">Complete capstone projects</div><div class="flow-arrow">↓</div><div class="flow-node">Run tests and assess</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Score at least 70?</div><div class="flow-arrow">Yes: foundation complete / No: review weak topics</div><div class="flow-node">END</div></div>
<h2>۱۲. خودارزیابی</h2><ol><li>آیا می‌توانی بدون نگاه‌کردن تابع بنویسی؟</li><li>آیا می‌توانی ساختار داده مناسب انتخاب کنی؟</li><li>آیا خطاها را بخوانی و علت را پیدا کنی؟</li><li>آیا فایل را بخوانی و بنویسی؟</li><li>آیا تست و حالت مرزی طراحی کنی؟</li><li>آیا پروژه چندفایلی را توضیح بدهی؟</li></ol><p>برای هر پرسش یک نمونه واقعی از کد خودت ارائه کن. اعتماد به نفس باید بر اساس اجرای موفق و فهم کد باشد، نه فقط دیدن آموزش.</p>`,
"quiz":[["برای جلوگیری از تقسیم بر صفر چه باید کرد؟",["بررسی فهرست خالی پیش از تقسیم","حذف تابع","استفاده از print"],0],["with چه فایده‌ای دارد؟",["مدیریت درست باز و بسته‌شدن منبع","تبدیل عدد به متن","ساخت حلقه"],0],["برای داده جدولی کدام کتابخانه مناسب است؟",["Pandas","random فقط","sys فقط"],0],["حد قبولی دوره چند است؟",["۸۰ از ۱۰۰","۲۰ از ۱۰۰","۱۰۰۰ از ۱۰۰"],0],["اگر در آزمون ضعیف بودی چه کار می‌کنی؟",["مرور بخش ضعیف و اصلاح پروژه","ردکردن همه درس‌ها","کپی پاسخ"],0]]
},
"95":{
"title":"درس ۹۵: نقشه راه بعد از پایتون — آمادگی برای مسیر AI",
"lead":"پس از ساخت پایه Python، مسیرهای بعدی را می‌شناسی و برای ورود مسئولانه و مرحله‌ای به داده و هوش مصنوعی برنامه می‌ریزی.",
"sections":`
<h2>۱. پایان یک مرحله، آغاز مرحله بعد</h2><p>تمام‌کردن این کتاب به معنی متخصص‌شدن در هوش مصنوعی نیست. معنی آن این است که با مفاهیم اصلی Python، ساختار داده، توابع، فایل‌ها، خطاها، تست، کتابخانه‌های داده و چند پروژه آشنا شده‌ای. مهارت واقعی با ساخت پروژه، خواندن مستندات و اصلاح اشتباه‌ها عمیق می‌شود.</p>
<h2>۲. مهارت‌هایی که باید حفظ کنی</h2><ul><li>حل مسئله و نوشتن الگوریتم.</li><li>Python و ساختار داده‌ها.</li><li>توابع، ماژول‌ها و پروژه چندفایلی.</li><li>مدیریت خطا و تست.</li><li>Git و مستندسازی.</li><li>کار با فایل CSV و JSON.</li><li>مبانی NumPy، Pandas و تصویرسازی.</li></ul><p>برای هر مهارت یک پروژه کوچک در مخزن خود نگه دار. README باید هدف، روش نصب، روش اجرا، نمونه خروجی و محدودیت‌ها را داشته باشد.</p>
<h2>۳. مسیر ریاضی</h2><p>برای یادگیری ماشین، جبر، تابع، بردار، ماتریس، احتمال، آمار و بعداً مشتق و گرادیان اهمیت دارند. لازم نیست همه مباحث را پیش از شروع مطالعه داده حفظ کنی؛ هر مفهوم را هنگام نیاز با مثال عددی و کد تمرین کن. اگر ریاضی دشوار بود، مسئله را به نمونه کوچک‌تر تقسیم کن.</p>
<h2>۴. مسیر داده و یادگیری ماشین</h2><ol><li>NumPy برای آرایه‌ها و محاسبه عددی.</li><li>Pandas برای داده جدولی و پاک‌سازی.</li><li>Matplotlib برای نمودار و تحلیل اکتشافی.</li><li>scikit-learn برای مدل‌های کلاسیک ML.</li><li>تقسیم داده، معیارهای ارزیابی و اعتبارسنجی.</li><li>بررسی سوگیری، نشت داده و محدودیت مدل.</li></ol><p>هر ابزار را با یک مسئله کوچک بیاموز؛ مثلاً پیش‌بینی عددی روی داده عمومی و آموزشی. نتایج مدل را با معیار مناسب بسنج و هرگز صرفاً به یک عدد Accuracy اعتماد نکن.</p>
<h2>۵. مسیر یادگیری عمیق</h2><p>پس از درک مبانی ML و ریاضی، می‌توانی مفاهیم شبکه عصبی، لایه، وزن، تابع فعال‌سازی، تابع خطا، گرادیان و بهینه‌سازی را یاد بگیری. سپس یکی از چارچوب‌های رایج مانند PyTorch یا TensorFlow را انتخاب کن. لازم نیست هر دو را هم‌زمان یاد بگیری.</p>
<h2>۶. مسیرهای تخصصی پس از پایه</h2><ul><li>پردازش زبان طبیعی: کار با متن و زبان.</li><li>بینایی ماشین: تحلیل تصویر و ویدیو.</li><li>تحلیل داده: استخراج بینش از داده.</li><li>Backend برای AI: ساخت API برای استفاده از مدل.</li><li>Agentic AI: طراحی سیستم‌های چندمرحله‌ای با کنترل و ارزیابی.</li></ul><p>این‌ها مسیرهای بعدی‌اند، نه درس‌های لازم برای امروز. تا زمانی که Python و پروژه‌های پایه را مستقل انجام نداده‌ای، پراکنده‌خوانی نکن.</p>
<h2>۷. نمونه برنامه ۱۲ هفته‌ای پس از کتاب</h2><ol><li>هفته ۱–۲: مرور Python و بازنویسی پروژه‌ها بدون کپی.</li><li>هفته ۳–۴: NumPy و تمرین آرایه‌ها.</li><li>هفته ۵–۶: Pandas و دو تحلیل داده.</li><li>هفته ۷: Matplotlib و گزارش تصویری.</li><li>هفته ۸–۹: آمار و مبانی ML.</li><li>هفته ۱۰–۱۱: scikit-learn و پروژه مدل ساده.</li><li>هفته ۱۲: مستندسازی، تست و ارائه پروژه.</li></ol><p>این فقط یک نمونه برنامه است؛ سرعت را بر اساس درک و زمان واقعی تنظیم کن. فهم عمیق از سرعت تمام‌کردن فصل‌ها مهم‌تر است.</p>
<h2>۸. پروژه نهایی پیشنهادی</h2><p>یک پروژه تحلیل داده عمومی و مجاز انتخاب کن. پرسش را مشخص کن، داده را دریافت و بررسی کن، پاک‌سازی و تحلیل انجام بده، نمودار بساز، اگر لازم بود مدل ساده آموزش بده، ارزیابی را گزارش کن و محدودیت‌ها را بنویس. داده شخصی و حساس افراد را بدون مجوز استفاده نکن.</p>
<h2>۹. اخلاق و مسئولیت در AI</h2><p>مدل می‌تواند اشتباه کند، سوگیری داشته باشد یا روی داده جدید ضعیف عمل کند. پیش‌بینی مدل را حقیقت قطعی ندان. داده را با اجازه و کمینه‌سازی اطلاعات جمع کن، حریم خصوصی را رعایت کن، نتایج را توضیح بده و برای تصمیم‌های مهم انسانی، پزشکی، مالی یا حقوقی به خروجی خام مدل تکیه نکن.</p>
<h2>۱۰. الگوریتم و فلوچارت مسیر بعدی</h2><pre><code>START
ASSESS Python foundation
IF core skills are weak:
    PRACTICE Python projects
ELSE:
    STUDY math and data tools
    BUILD data analysis project
    LEARN classical machine learning
    EVALUATE and document model
CHOOSE a specialization
CONTINUE with responsible practice
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Assess Python foundation</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Core skills ready?</div><div class="flow-arrow">No: practice projects / Yes: study data and math</div><div class="flow-node">Learn and evaluate ML</div><div class="flow-arrow">↓</div><div class="flow-node">Choose specialization</div><div class="flow-arrow">↓</div><div class="flow-node">Build responsible projects</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۱. تمرین پایانی</h2><ol><li>سه پروژه‌ای را که ساخته‌ای معرفی کن.</li><li>ضعیف‌ترین مهارت Python خود را مشخص کن.</li><li>یک برنامه تمرین دو هفته‌ای بنویس.</li><li>تفاوت Data Analysis و Machine Learning را توضیح بده.</li><li>نقش ریاضی را در ML شرح بده.</li><li>برای یک پروژه داده، پرسش و معیار ارزیابی مشخص کن.</li><li>سه محدودیت یا خطر استفاده از مدل را بنویس.</li><li>README پروژه نهایی را کامل کن.</li></ol><p>معیار پایان: توانایی توضیح کد، اجرای مستقل پروژه‌ها، نوشتن تست، مدیریت داده و بیان محدودیت‌ها. اگر بخشی ضعیف است، همان بخش را دوباره تمرین کن؛ پایان شماره درس به معنی پایان یادگیری نیست.</p>`,
"quiz":[["آیا پایان کتاب به معنی متخصص‌شدن در AI است؟",["خیر، پایه‌ای برای ادامه مسیر است","بله، به صورت خودکار","فقط با حفظ نام کتابخانه‌ها"],0],["پس از Python برای ML کدام مباحث مفیدند؟",["آمار، جبر و کار با داده","فقط طراحی لوگو","فقط HTML"],0],["چرا باید مدل را ارزیابی کنیم؟",["برای سنجش عملکرد و محدودیت آن","برای حذف داده آزمون","برای تضمین بی‌خطایی"],0],["آیا خروجی مدل همیشه حقیقت قطعی است؟",["خیر، مدل ممکن است اشتباه یا سوگیر باشد","بله همیشه","فقط اگر Python باشد"],0],["بهترین روش یادگیری مسیر بعدی چیست؟",["پروژه مرحله‌ای و تمرین مستقل","پراکنده‌خوانی هم‌زمان همه ابزارها","فقط تماشای ویدیو"],0]]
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
   '<section class="lesson-reading"><span class="eyebrow">پایتون · پروژه‌های پایانی · درس '+fa(number)+'</span>'+
   '<h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p>'+
   '<div class="info-box"><b>روش مطالعه:</b> ابتدا تمام بخش را بخوان، سپس کدها را خودت تایپ و اجرا کن. پروژه‌ها را بدون کپی‌کردن کامل حل کن و در پایان آزمون بده.</div>'+
   lesson.sections+
   '<div class="quiz-box"><h2>آزمون پایان درس</h2><p>پنج پرسش؛ حد قبولی ۸۰ از ۱۰۰ است.</p><form>'+quizHtml+
   '<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div>'+
   '<div class="lesson-completion"><h2>تکمیل درس</h2><p>پس از قبولی آزمون می‌توانی درس را تکمیل کنی.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button></div></section>';
 let passed = false;
 $('#submitDetailedQuiz').onclick = async function() {
   let score=0, answered=0;
   lesson.quiz.forEach((q,i)=>{
     const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');
     if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}
   });
   if(answered!==5){$('#detailedQuizResult').textContent='لطفاً به هر پنج پرسش پاسخ بده.';passed=false;$('#completeDetailedLesson').disabled=true;return;}
   passed=score>=70;
   $('#detailedQuizResult').textContent='نمره: '+score+' از ۱۰۰. '+(passed?'آزمون را قبول شدی.':'درس را دوباره مرور کن و تلاش کن.');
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