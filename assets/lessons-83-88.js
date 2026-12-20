/* Python curriculum: lessons 83-88 — data and AI foundations */
(function(){
const detailedPythonLessons = {
"83":{
"title":"درس ۸۳: کتابخانه Pandas و مدیریت داده‌های جدولی",
"lead":"با Pandas جدول‌های داده را در Python می‌خوانی، بررسی می‌کنی، پاک‌سازی می‌کنی و برای تحلیل آماده می‌سازی.",
"sections":`
<h2>۱. Pandas چیست؟</h2><p>Pandas کتابخانه‌ای برای کار با داده‌های جدولی و برچسب‌دار است. در یک جدول معمولاً هر ردیف یک مشاهده و هر ستون یک ویژگی است؛ مانند جدول نمره‌های دانشجویان که ستون‌های نام، مضمون و نمره دارد. Pandas دو ساختار مهم دارد: Series برای داده یک‌بعدی و DataFrame برای جدول دوبعدی.</p>
<h2>۲. نصب و واردکردن کتابخانه</h2><pre><code>python -m pip install pandas
import pandas as pd

print(pd.__version__)</code></pre><p>در پروژه واقعی بهتر است Pandas را در محیط مجازی نصب کنی. عبارت pd نام کوتاه رایج برای pandas است. نصب بسته فقط یک بار در هر محیط لازم است.</p>
<h2>۳. ساخت Series و DataFrame</h2><pre><code>import pandas as pd

scores = pd.Series([85, 92, 74], name="score")
print(scores)

students = pd.DataFrame({
    "name": ["Amina", "Omid", "Sara"],
    "age": [19, 20, 18],
    "score": [85, 92, 74]
})
print(students)</code></pre><p>Series مانند یک ستون دارای برچسب است. DataFrame چند ستون را کنار هم قرار می‌دهد. کلیدهای دیکشنری نام ستون‌ها و فهرست‌ها داده‌های هر ستون هستند. تعداد مقدارهای ستون‌ها باید با هم برابر باشد.</p>
<h2>۴. شناخت اولیه جدول</h2><pre><code>print(students.head())
print(students.tail(2))
print(students.shape)
print(students.columns)
print(students.dtypes)
print(students.info())
print(students.describe())</code></pre><p>head چند ردیف نخست، tail ردیف‌های آخر، shape اندازه جدول، columns نام ستون‌ها و dtypes نوع داده هر ستون را نشان می‌دهد. describe خلاصه آماری ستون‌های عددی را تولید می‌کند. info برای بررسی نوع و مقدارهای خالی بسیار مفید است.</p>
<h2>۵. انتخاب ستون و ردیف</h2><pre><code>print(students["name"])
print(students[["name", "score"]])
print(students.loc[0, "name"])
print(students.iloc[0, 2])</code></pre><p>انتخاب یک ستون با نام آن، Series می‌دهد. انتخاب چند ستون با فهرست نام‌ها DataFrame می‌دهد. loc برچسب ردیف و ستون را می‌گیرد؛ iloc بر اساس موقعیت عددی کار می‌کند. در جدول‌های واقعی همیشه فرض نکن برچسب ردیف همان شماره موقعیت است.</p>
<h2>۶. فیلترکردن داده‌ها</h2><pre><code>passed = students[students["score"] >= 80]
print(passed)

top_students = students[
    (students["score"] >= 80) & (students["age"] < 20)
]
print(top_students)</code></pre><p>شرط داخل براکت یک Series از مقدارهای True و False می‌سازد. برای ترکیب شرط‌ها از & برای AND و | برای OR استفاده کن و هر شرط را داخل پرانتز بگذار. در اینجا از and و or پایتون استفاده نمی‌کنیم، چون شرط‌ها آرایه‌ای هستند.</p>
<h2>۷. افزودن و تغییر ستون</h2><pre><code>students["passed"] = students["score"] >= 70
students["score_plus_5"] = students["score"] + 5
students.loc[students["score_plus_5"] > 100, "score_plus_5"] = 100
print(students)</code></pre><p>می‌توان ستون جدید را با انتساب ایجاد کرد. در مثال، ستون passed نتیجه یک مقایسه است و ستون دوم نمره محاسبه‌شده را نگه می‌دارد. سپس مقدارهای بالاتر از ۱۰۰ محدود می‌شوند.</p>
<h2>۸. مقدارهای گمشده</h2><pre><code>data = pd.DataFrame({
    "name": ["Amina", "Omid", "Sara"],
    "score": [85, None, 74]
})

print(data.isna())
print(data.isna().sum())

filled = data.copy()
filled["score"] = filled["score"].fillna(filled["score"].mean())
print(filled)</code></pre><p>isna مقدارهای گمشده را پیدا می‌کند. fillna می‌تواند مقدار خالی را با میانگین جایگزین کند. این تصمیم همیشه درست نیست؛ باید دلیل گم‌شدن داده و معنای ستون را بررسی کنی. گاهی حذف ردیف یا نگه‌داشتن مقدار خالی مناسب‌تر است.</p>
<h2>۹. مرتب‌سازی، گروه‌بندی و ذخیره</h2><pre><code>ordered = students.sort_values("score", ascending=False)
print(ordered)

summary = students.groupby("passed")["score"].mean()
print(summary)

students.to_csv("students.csv", index=False, encoding="utf-8-sig")
loaded = pd.read_csv("students.csv")
print(loaded.head())</code></pre><p>sort_values جدول را بر اساس ستون مرتب می‌کند. groupby داده را گروه‌بندی می‌کند و سپس می‌توان میانگین یا شمارش را محاسبه کرد. to_csv فایل CSV می‌سازد؛ index=False از ذخیره ستون شماره ردیف جلوگیری می‌کند.</p>
<h2>۱۰. پروژه اول: تحلیل نمره‌های صنف</h2><p>یک DataFrame با حداقل ۱۵ دانشجو و ستون‌های نام، مضمون، نمره و تاریخ بساز. تعداد قبول‌شده‌ها، میانگین، بیشترین نمره و میانگین هر مضمون را محاسبه کن. مقدارهای خالی را بررسی و روش پاک‌سازی را با دلیل توضیح بده. گزارش نهایی را به CSV ذخیره کن.</p>
<h2>۱۱. پروژه دوم: تحلیل هزینه‌های ماهانه</h2><p>جدولی با تاریخ، دسته هزینه، توضیح و مبلغ بساز. هزینه کل هر دسته، گران‌ترین ردیف، میانگین هزینه و مجموع هر ماه را محاسبه کن. داده‌ها را بر اساس مبلغ مرتب و گزارش CSV بساز. از داده واقعی و حساس استفاده نکن؛ داده نمونه بساز.</p>
<h2>۱۲. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
CREATE or LOAD DataFrame
INSPECT columns and data types
CHECK missing values
CLEAN invalid records
FILTER required rows
GROUP and CALCULATE summary
SAVE report to CSV
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load or create table</div><div class="flow-arrow">↓</div><div class="flow-node">Inspect data</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Missing or invalid values?</div><div class="flow-arrow">Yes: clean / No: continue</div><div class="flow-node">Filter and summarize</div><div class="flow-arrow">↓</div><div class="flow-node">Save report</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۳. تمرین‌های عملی</h2><ol><li>Series با پنج عدد بساز.</li><li>DataFrame با سه ستون ایجاد کن.</li><li>با head و info ساختار را بررسی کن.</li><li>دو ستون را با هم انتخاب کن.</li><li>ردیف‌هایی با نمره بالاتر از ۸۰ فیلتر کن.</li><li>یک ستون محاسباتی بساز.</li><li>مقدارهای خالی را پیدا کن.</li><li>یک ستون را با روش مناسب پاک‌سازی کن.</li><li>داده‌ها را نزولی مرتب کن.</li><li>با groupby میانگین هر دسته را به دست آور.</li><li>CSV را ذخیره و دوباره بخوان.</li><li>دو پروژه را با حداقل ۱۵ ردیف تکمیل کن.</li></ol><p>ارزیابی پروژه: ساخت داده ۱۵، بررسی و پاک‌سازی ۲۰، فیلتر و محاسبه ۲۰، گروه‌بندی ۱۵، ذخیره گزارش ۱۵ و توضیح تصمیم‌ها ۱۵ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["DataFrame چیست؟",["ساختار جدولی دوبعدی","تابع چاپ متن","نوع حلقه"],0],["head() چه کاری می‌کند؟",["نمایش ردیف‌های آغازین","حذف ستون‌ها","مرتب‌سازی نزولی"],0],["برای انتخاب بر اساس برچسب از چه استفاده می‌کنیم؟",["loc","iloc فقط","append"],0],["برای بررسی مقدارهای گمشده کدام مناسب است؟",["isna()","sort_values()","rename()"],0],["index=False در to_csv چه می‌کند؟",["جلوگیری از ذخیره ستون شاخص","حذف همه ردیف‌ها","تبدیل CSV به تصویر"],0]]
},
"84":{
"title":"درس ۸۴: نمایش داده‌ها با Matplotlib",
"lead":"داده را به نمودارهای خطی، ستونی، دایره‌ای، پراکندگی و هیستوگرام تبدیل می‌کنی و یاد می‌گیری نمودار درست را برای پرسش درست انتخاب کنی.",
"sections":`
<h2>۱. چرا تصویرسازی داده مهم است؟</h2><p>جدول عددها اطلاعات زیادی دارد، اما گاهی روندها و تفاوت‌ها در آن به آسانی دیده نمی‌شوند. نمودار کمک می‌کند تغییرات در زمان، مقایسه دسته‌ها، توزیع مقدارها و رابطه دو متغیر را ببینیم. نمودار باید دقیق، دارای عنوان و برچسب روشن باشد؛ ظاهر زیبا نباید داده را گمراه‌کننده نشان دهد.</p>
<h2>۲. نصب و واردکردن Matplotlib</h2><pre><code>python -m pip install matplotlib
import matplotlib.pyplot as plt</code></pre><p>pyplot ابزار رایج ساخت نمودار است و plt نام کوتاه معمول آن است. در حالت آفلاین نیز می‌توان پس از نصب بسته، نمودار را به فایل PNG ذخیره کرد.</p>
<h2>۳. نمودار خطی</h2><pre><code>import matplotlib.pyplot as plt

days = ["Sat", "Sun", "Mon", "Tue", "Wed"]
minutes = [30, 45, 25, 60, 50]

plt.plot(days, minutes, marker="o", label="Study time")
plt.title("Study time during the week")
plt.xlabel("Day")
plt.ylabel("Minutes")
plt.grid(True)
plt.legend()
plt.tight_layout()
plt.savefig("study_line.png", dpi=150)
plt.show()</code></pre><p>plot نمودار خطی می‌سازد. marker نقطه‌های داده را مشخص می‌کند. title عنوان، xlabel و ylabel نام محور‌ها و grid خطوط راهنما را اضافه می‌کنند. savefig فایل تصویر را ذخیره می‌کند و show پنجره نمودار را نمایش می‌دهد.</p>
<h2>۴. نمودار ستونی</h2><pre><code>subjects = ["Python", "Math", "English"]
hours = [12, 8, 5]

plt.bar(subjects, hours)
plt.title("Study hours by subject")
plt.xlabel("Subject")
plt.ylabel("Hours")
plt.tight_layout()
plt.savefig("subject_bar.png")
plt.show()</code></pre><p>bar برای مقایسه دسته‌ها مناسب است. اگر دسته‌ها زیاد یا نام‌ها طولانی باشند، نمودار افقی با barh خواناتر می‌شود.</p>
<h2>۵. نمودار دایره‌ای و محدودیت آن</h2><pre><code>labels = ["Python", "Math", "English"]
hours = [12, 8, 5]

plt.pie(hours, labels=labels, autopct="%1.1f%%", startangle=90)
plt.title("Share of study time")
plt.axis("equal")
plt.savefig("study_pie.png")
plt.show()</code></pre><p>نمودار دایره‌ای سهم هر بخش از کل را نشان می‌دهد، اما وقتی دسته‌ها زیاد یا سهم‌ها نزدیک باشند خواندن آن دشوار می‌شود. برای مقایسه دقیق معمولاً نمودار ستونی بهتر است.</p>
<h2>۶. هیستوگرام و توزیع</h2><pre><code>scores = [55, 62, 68, 70, 72, 75, 78, 81, 85, 90, 92]

plt.hist(scores, bins=5, edgecolor="black")
plt.title("Score distribution")
plt.xlabel("Score range")
plt.ylabel("Number of students")
plt.tight_layout()
plt.show()</code></pre><p>هیستوگرام مقدارهای پیوسته را در بازه‌ها یا binها دسته‌بندی می‌کند و تعداد هر بازه را نشان می‌دهد. این نمودار با bar chart فرق دارد؛ هیستوگرام توزیع یک متغیر عددی را بررسی می‌کند.</p>
<h2>۷. نمودار پراکندگی</h2><pre><code>study_hours = [1, 2, 3, 4, 5, 6]
scores = [52, 58, 65, 70, 78, 83]

plt.scatter(study_hours, scores)
plt.title("Study hours and scores")
plt.xlabel("Study hours")
plt.ylabel("Score")
plt.grid(True)
plt.show()</code></pre><p>scatter رابطه احتمالی دو متغیر عددی را نشان می‌دهد. دیدن همبستگی به تنهایی ثابت نمی‌کند که یک متغیر علت دیگری است. ممکن است عامل سومی در میان باشد.</p>
<h2>۸. چند نمودار و ذخیره آفلاین</h2><pre><code>fig, axes = plt.subplots(1, 2, figsize=(10, 4))

axes[0].plot([1, 2, 3], [2, 4, 3], marker="o")
axes[0].set_title("Trend")

axes[1].bar(["A", "B", "C"], [5, 3, 7])
axes[1].set_title("Comparison")

fig.tight_layout()
fig.savefig("dashboard.png", dpi=160)
plt.show()</code></pre><p>subplots چند محور را در یک شکل ایجاد می‌کند. fig نمای کلی شکل و axes فهرست محورهای رسم است. اگر هدف کتابخانه آفلاین است، نمودار را با savefig در پروژه ذخیره کن و به سرویس آنلاین وابسته نباش.</p>
<h2>۹. پروژه اول: داشبورد مطالعه</h2><p>داده‌های هفت روز مطالعه را بساز. نمودار خطی تغییرات زمان مطالعه و نمودار ستونی زمان هر مضمون را رسم کن. عنوان و برچسب محور‌ها را اضافه کن و خروجی را با نام‌های روشن در پوشه reports ذخیره کن.</p>
<h2>۱۰. پروژه دوم: تحلیل نمره‌ها</h2><p>حداقل ۲۰ نمره نمونه بساز. با هیستوگرام توزیع نمره‌ها را نمایش بده و با نمودار پراکندگی رابطه زمان مطالعه و نمره را بررسی کن. در گزارش بنویس چه چیزی از نمودار می‌توان فهمید و چه چیزی را نمی‌توان نتیجه گرفت.</p>
<h2>۱۱. انتخاب نمودار مناسب</h2><ul><li>تغییرات در زمان: Line.</li><li>مقایسه دسته‌ها: Bar.</li><li>توزیع یک متغیر عددی: Histogram.</li><li>رابطه دو متغیر عددی: Scatter.</li><li>سهم اجزا از یک کل با دسته‌های کم: Pie.</li></ul>
<h2>۱۲. الگوریتم و فلوچارت</h2><pre><code>START
LOAD numerical or categorical data
IDENTIFY the question
SELECT suitable chart
ADD title and axis labels
RENDER chart
SAVE image file
REVIEW for misleading scale
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load data</div><div class="flow-arrow">↓</div><div class="flow-node">Identify question</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Choose chart type</div><div class="flow-arrow">↓</div><div class="flow-node">Add labels and title</div><div class="flow-arrow">↓</div><div class="flow-node">Save and inspect chart</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۳. تمرین</h2><ol><li>نمودار خطی پنج روز بساز.</li><li>نمودار ستونی سه مضمون رسم کن.</li><li>یک هیستوگرام با حداقل ۱۵ نمره بساز.</li><li>نمودار پراکندگی دو متغیر عددی بساز.</li><li>نمودار را با savefig ذخیره کن.</li><li>برای هر نمودار دلیل انتخاب نوع آن را بنویس.</li></ol><p>ارزیابی: انتخاب نمودار ۲۰، برچسب‌ها ۲۰، صحت داده ۲۰، ذخیره تصویر ۲۰ و تفسیر محتاطانه ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["برای نمایش روند در زمان کدام نمودار مناسب است؟",["Line","Pie","Histogram"],0],["Histogram چه چیزی را نشان می‌دهد؟",["توزیع مقدارهای عددی","فقط نام دسته‌ها","ساختار فایل"],0],["Scatter برای چیست؟",["نمایش رابطه دو متغیر عددی","نمایش سهم کل","ذخیره داده"],0],["savefig چه می‌کند؟",["ذخیره نمودار به فایل","حذف محور","نصب کتابخانه"],0],["آیا همبستگی علت را ثابت می‌کند؟",["خیر","بله همیشه","فقط در نمودار خطی"],0]]
},
"85":{
"title":"درس ۸۵: ریاضی مورد نیاز هوش مصنوعی — جبر، بردار و آمار پایه",
"lead":"مفاهیم ریاضی ضروری برای فهم داده و مدل‌های هوشمند را با مثال‌های ساده و محاسبه در Python مرور می‌کنی.",
"sections":`
<h2>۱. چرا ریاضی برای AI مهم است؟</h2><p>مدل‌های یادگیری ماشین از داده و محاسبه استفاده می‌کنند. جبر به ما کمک می‌کند رابطه‌ها را بنویسیم، بردارها و ماتریس‌ها داده را به شکل عددی نمایش می‌دهند و آمار به ما کمک می‌کند داده را خلاصه و عدم قطعیت را درک کنیم. لازم نیست همه ریاضی را یک‌باره یاد بگیری؛ باید مفاهیم پایه را آرام و با تمرین بسازی.</p>
<h2>۲. متغیر، عبارت و معادله</h2><p>متغیر نمادی برای یک مقدار است. در معادله 2x + 3 = 11 می‌خواهیم مقدار x را پیدا کنیم. ابتدا ۳ را کم می‌کنیم و سپس بر ۲ تقسیم می‌کنیم؛ پس x برابر ۴ است.</p><pre><code>x = (11 - 3) / 2
print(x)</code></pre><p>در Python تقسیم / نتیجه اعشاری می‌دهد. عملگر // تقسیم صحیح و % باقی‌مانده را محاسبه می‌کند.</p>
<h2>۳. تابع ریاضی و مختصات</h2><p>تابع رابطه‌ای است که برای ورودی مشخص خروجی تولید می‌کند. در رابطه y = 2x + 1، اگر x برابر ۳ باشد، y برابر ۷ است.</p><pre><code>def linear_function(x):
    return 2 * x + 1

for x in range(4):
    print(x, linear_function(x))</code></pre><p>در بسیاری از مدل‌ها تابعی داریم که ورودی ویژگی‌ها را به یک پیش‌بینی تبدیل می‌کند. این مثال ساده فقط برای فهم رابطه است و هنوز مدل یادگیری ماشین نیست.</p>
<h2>۴. بردار چیست؟</h2><p>بردار فهرستی مرتب از عددهاست که می‌تواند ویژگی‌های یک نمونه را نشان دهد. برای مثال قد، سن و ساعات مطالعه یک نمونه را می‌توان به شکل [170, 19, 2.5] نمایش داد. ترتیب ویژگی‌ها مهم است؛ اگر ترتیب را عوض کنیم معنای داده عوض می‌شود.</p><pre><code>student = [170, 19, 2.5]
print("Number of features:", len(student))
print("Study hours:", student[2])</code></pre>
<h2>۵. محاسبه برداری ساده</h2><pre><code>vector_a = [1, 2, 3]
vector_b = [4, 5, 6]

sum_vector = [
    a + b for a, b in zip(vector_a, vector_b)
]
dot_product = sum(
    a * b for a, b in zip(vector_a, vector_b)
)

print(sum_vector)
print(dot_product)</code></pre><p>جمع برداری عضوهای هم‌موقعیت را جمع می‌کند. ضرب داخلی حاصل‌ضرب عضوهای متناظر را جمع می‌کند. در این مثال نتیجه جمع [5, 7, 9] و ضرب داخلی ۳۲ است.</p>
<h2>۶. ماتریس</h2><p>ماتریس جدولی از عددهاست. اگر هر ردیف یک دانشجو و هر ستون یک ویژگی باشد، مجموعه داده می‌تواند مانند ماتریس دیده شود.</p><pre><code>data = [
    [170, 19, 2.5],
    [165, 20, 3.0],
    [180, 18, 1.5],
]

rows = len(data)
columns = len(data[0])
print(rows, columns)</code></pre><p>در این مثال سه ردیف و سه ستون داریم. پیش از دسترسی به data[0] باید مطمئن باشیم داده خالی نیست.</p>
<h2>۷. میانگین، میانه و دامنه</h2><pre><code>values = [60, 70, 70, 80, 100]

mean_value = sum(values) / len(values)
ordered = sorted(values)
median_value = ordered[len(ordered) // 2]
value_range = max(values) - min(values)

print(mean_value)
print(median_value)
print(value_range)</code></pre><p>میانگین مجموع تقسیم بر تعداد است. میانه مقدار وسط پس از مرتب‌سازی است. دامنه تفاوت بیشترین و کمترین مقدار را نشان می‌دهد. اگر تعداد داده زوج باشد، میانه میانگین دو مقدار وسط است؛ کد بالا برای تعداد فرد نوشته شده است.</p>
<h2>۸. واریانس و انحراف معیار</h2><pre><code>values = [2, 4, 4, 4, 5, 5, 7, 9]
mean_value = sum(values) / len(values)

variance = sum(
    (value - mean_value) ** 2 for value in values
) / len(values)

standard_deviation = variance ** 0.5
print(variance)
print(standard_deviation)</code></pre><p>واریانس پراکندگی مقدارها پیرامون میانگین را می‌سنجد. انحراف معیار ریشه دوم واریانس است و در همان واحد داده قرار می‌گیرد. این فرمول واریانس جامعه را محاسبه می‌کند؛ برای نمونه آماری فرمول دیگری به کار می‌رود.</p>
<h2>۹. احتمال پایه</h2><p>احتمال رویداد در حالت‌های هم‌شانس برابر تعداد حالت‌های مطلوب تقسیم بر تعداد کل حالت‌هاست. اگر یک تاس سالم داشته باشیم، احتمال آمدن عدد ۶ برابر ۱ از ۶ است. در داده‌های واقعی، احتمال‌ها ممکن است از مشاهده یا مدل برآورد شوند.</p>
<h2>۱۰. پروژه اول: تحلیل آمار نمره‌ها</h2><p>فهرستی از حداقل ۱۰ نمره نمونه بساز. میانگین، میانه، کمترین، بیشترین، دامنه و انحراف معیار را محاسبه کن. سپس یک جمله بنویس که تفاوت میانگین و میانه را توضیح دهد و بگو آیا یک مقدار دورافتاده می‌تواند میانگین را تغییر دهد.</p>
<h2>۱۱. پروژه دوم: بردار ویژگی دانشجو</h2><p>برای چند نمونه ساختگی، بردار ویژگی شامل ساعات مطالعه، تعداد تمرین و حضور بساز. جمع دو بردار، ضرب داخلی و اندازه ماتریس را محاسبه کن. توضیح بده چرا مقیاس ویژگی‌ها مهم است و چرا نباید ویژگی‌های نامرتبط را بی‌فکر با هم جمع کرد.</p>
<h2>۱۲. الگوریتم و فلوچارت</h2><pre><code>START
INPUT numerical values
CHECK list is not empty
SORT values
CALCULATE mean and median
CALCULATE range
CALCULATE variance and standard deviation
DISPLAY summary
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Input values</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">List empty?</div><div class="flow-arrow">Yes: show error / No: calculate</div><div class="flow-node">Calculate statistics</div><div class="flow-arrow">↓</div><div class="flow-node">Display summary</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۳. تمرین</h2><ol><li>معادله 3x + 2 = 14 را در Python حل کن.</li><li>تابع y = 4x - 1 را برای پنج ورودی محاسبه کن.</li><li>دو بردار سه‌عضوی بساز و جمع کن.</li><li>ضرب داخلی دو بردار را محاسبه کن.</li><li>یک ماتریس ۴ در ۳ بساز و ابعادش را چاپ کن.</li><li>میانگین و میانه را برای داده فرد و زوج محاسبه کن.</li><li>واریانس جامعه را با مثال بررسی کن.</li><li>تفاوت پراکندگی کم و زیاد را توضیح بده.</li></ol><p>ارزیابی: جبر ۱۵، بردار ۲۰، ماتریس ۱۵، آمار ۲۵، پروژه‌ها ۱۵ و تشریح نتایج ۱۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["بردار معمولاً چگونه نمایش داده می‌شود؟",["فهرست مرتب عددها","یک فایل تصویری","یک حلقه نامحدود"],0],["میانه چیست؟",["مقدار وسط داده مرتب‌شده","مجموع تقسیم بر تعداد","بیشترین مقدار"],0],["انحراف معیار چه چیزی را نشان می‌دهد؟",["میزان پراکندگی داده","تعداد ستون‌ها","نام ویژگی"],0],["ماتریس چیست؟",["جدول دوبعدی عددها","تابع چاپ","نوع خطا"],0],["آیا کد مثال واریانس بالا واریانس نمونه را می‌دهد؟",["خیر، واریانس جامعه را محاسبه می‌کند","بله همیشه","هیچ‌کدام"],0]]
},
"86":{
"title":"درس ۸۶: هوش مصنوعی چیست؟ تفاوت AI، Machine Learning و Deep Learning",
"lead":"مفاهیم پایه هوش مصنوعی را به زبان ساده می‌شناسی و جایگاه Python و داده را در ساخت سیستم‌های هوشمند درک می‌کنی.",
"sections":`
<h2>۱. هوش مصنوعی چیست؟</h2><p>هوش مصنوعی یا Artificial Intelligence حوزه‌ای از علوم کمپیوتر است که روش‌هایی برای ساخت سیستم‌هایی بررسی می‌کند که کارهایی مانند تشخیص الگو، فهم زبان، پیش‌بینی، برنامه‌ریزی یا تصمیم‌گیری را انجام می‌دهند. سیستم هوشمند لزوماً مانند انسان فکر نمی‌کند؛ معمولاً مسئله‌ای مشخص را با الگوریتم و داده حل می‌کند.</p>
<h2>۲. تفاوت AI، ML و Deep Learning</h2><ul><li><b>AI:</b> عنوان گسترده برای روش‌های ساخت رفتار هوشمند.</li><li><b>Machine Learning:</b> بخشی از AI که در آن سیستم از داده الگو می‌آموزد.</li><li><b>Deep Learning:</b> بخشی از یادگیری ماشین که از شبکه‌های عصبی چندلایه استفاده می‌کند.</li></ul><p>پس هر Deep Learning در قلمرو ML قرار می‌گیرد و ML نیز زیرمجموعه‌ای از AI است؛ اما همه سیستم‌های AI با یادگیری عمیق ساخته نشده‌اند.</p>
<h2>۳. سیستم قانون‌محور در برابر یادگیری از داده</h2><pre><code># Rule-based example
def classify_temperature(value):
    if value >= 30:
        return "Hot"
    if value >= 18:
        return "Mild"
    return "Cold"

print(classify_temperature(25))</code></pre><p>این برنامه با قانون‌هایی که برنامه‌نویس نوشته کار می‌کند و از داده آموزش نمی‌بیند. در یادگیری ماشین، الگوریتم نمونه‌های داده را بررسی می‌کند تا رابطه‌ای را بیاموزد و سپس درباره نمونه تازه پیش‌بینی کند.</p>
<h2>۴. داده، ویژگی و برچسب</h2><p>Feature یا ویژگی، ورودی توصیف‌کننده یک نمونه است. Label یا برچسب، پاسخ مورد انتظار در یادگیری نظارت‌شده است. برای نمونه، در یک مسئله آموزشی، ساعات مطالعه و تعداد تمرین می‌توانند ویژگی و نتیجه قبولی می‌تواند برچسب باشد. داده باید با اجازه و رعایت حریم خصوصی جمع‌آوری شود؛ برای تمرین از داده ساختگی یا عمومی مجاز استفاده کن.</p>
<h2>۵. انواع کلی یادگیری ماشین</h2><p><b>Supervised Learning:</b> داده همراه برچسب است و مدل از نمونه‌های دارای پاسخ یاد می‌گیرد. <b>Unsupervised Learning:</b> برچسب پاسخ نداریم و الگوریتم ساختار یا گروه‌های داده را بررسی می‌کند. <b>Reinforcement Learning:</b> عامل با محیط تعامل می‌کند و بر اساس پاداش یا جریمه یاد می‌گیرد. این سه دسته تصویر مقدماتی‌اند و در عمل روش‌های متنوع دیگری نیز وجود دارند.</p>
<h2>۶. Classification و Regression</h2><p>Classification خروجی دسته‌ای پیش‌بینی می‌کند؛ مانند نوع گل یا دسته پیام. Regression مقدار عددی پیش‌بینی می‌کند؛ مانند تخمین دمای فردا. نوع مسئله را بر اساس معنای خروجی انتخاب کن، نه بر اساس نام کتابخانه.</p>
<h2>۷. چرخه کلی یک پروژه یادگیری ماشین</h2><ol><li>تعریف مسئله و معیار موفقیت.</li><li>جمع‌آوری داده مناسب و مجاز.</li><li>بررسی و پاک‌سازی داده.</li><li>تقسیم داده به آموزش و ارزیابی.</li><li>انتخاب روش و آموزش مدل.</li><li>ارزیابی روی داده‌ای که برای آموزش استفاده نشده است.</li><li>بررسی خطاها و محدودیت‌ها.</li><li>مستندسازی و پایش پس از استفاده.</li></ol>
<h2>۸. نمایش یک پیش‌بینی قانون‌محور با Python</h2><pre><code>study_hours = 4
practice_count = 6

if study_hours >= 3 and practice_count >= 5:
    prediction = "Likely prepared"
else:
    prediction = "Needs more practice"

print(prediction)</code></pre><p>این مثال صرفاً یک قانون ساده و ساختگی است؛ مدل یادگیری ماشین نیست و نباید برای قضاوت واقعی درباره توانایی افراد استفاده شود. مثال کمک می‌کند تفاوت قانون برنامه‌نویسی‌شده با مدلی که از داده آموزش می‌بیند را ببینی.</p>
<h2>۹. پروژه اول: طبقه‌بندی با قوانین</h2><p>یک برنامه آموزشی بساز که بر اساس چند شرط، وضعیت یک کار فرضی را به سه دسته تقسیم کند. همه شرط‌ها را مستند کن و نشان بده چرا این سیستم قانون‌محور است، نه یادگیری ماشین. محدودیت‌های قانون‌ها را توضیح بده.</p>
<h2>۱۰. پروژه دوم: تعریف مسئله داده‌ای</h2><p>یک مسئله ساده و بی‌خطر انتخاب کن؛ مانند پیش‌بینی مقدار مصرف برق یک ساختمان با داده نمونه. ویژگی‌ها، برچسب، نوع مسئله (Classification یا Regression)، معیار ارزیابی و خطرهای داده ناقص را در یک فایل README توضیح بده. هنوز لازم نیست مدل آموزش بدهی.</p>
<h2>۱۱. الگوریتم و فلوچارت</h2><pre><code>START
DEFINE the problem
IDENTIFY available data
SELECT features and target
DECIDE task type
CHOOSE evaluation metric
DOCUMENT assumptions and limitations
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Define problem</div><div class="flow-arrow">↓</div><div class="flow-node">Identify data and target</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Category or number?</div><div class="flow-arrow">Category: Classification / Number: Regression</div><div class="flow-node">Choose metric and document</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۲. تمرین</h2><ol><li>AI را با زبان خودت تعریف کن.</li><li>رابطه AI، ML و Deep Learning را توضیح بده.</li><li>دو نمونه قانون‌محور بساز.</li><li>برای یک مسئله Feature و Label مشخص کن.</li><li>سه نوع یادگیری ماشین را مقایسه کن.</li><li>Classification و Regression را با مثال جدا کن.</li><li>چرخه کلی پروژه ML را به ترتیب بنویس.</li></ol><p>ارزیابی: تعریف‌ها ۲۰، مقایسه ۲۰، ویژگی و برچسب ۲۰، انتخاب نوع مسئله ۲۰ و تشریح محدودیت ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["Machine Learning نسبت به AI چگونه است؟",["زیرمجموعه AI","بزرگ‌تر از AI","کاملاً بی‌ارتباط"],0],["Deep Learning معمولاً بر چه چیزی تکیه دارد؟",["شبکه‌های عصبی چندلایه","فقط حلقه while","فایل‌های CSV به تنهایی"],0],["Label چیست؟",["پاسخ مورد انتظار در داده نظارت‌شده","نام فایل برنامه","نوع نمودار"],0],["Regression چه خروجی‌ای پیش‌بینی می‌کند؟",["مقدار عددی","فقط دسته","نام متغیر"],0],["آیا مثال شرطی درس یک مدل ML است؟",["خیر، قانون‌محور است","بله، چون if دارد","بله، چون Python است"],0]]
},
"87":{
"title":"درس ۸۷: مبانی یادگیری ماشین با Python و scikit-learn",
"lead":"جریان ساده یک پروژه یادگیری ماشین را می‌آموزی: آماده‌سازی داده، تقسیم آموزش و آزمون، آموزش مدل و ارزیابی نتیجه.",
"sections":`
<h2>۱. یادگیری ماشین در عمل</h2><p>در یک مسئله نظارت‌شده، نمونه‌های آموزشی شامل ویژگی‌ها و پاسخ مورد انتظار هستند. مدل با داده آموزشی پارامترهای خود را تنظیم می‌کند و سپس برای نمونه‌های تازه پیش‌بینی انجام می‌دهد. هدف فقط گرفتن نمره خوب روی داده آموزشی نیست؛ مدل باید روی داده‌ای که ندیده نیز عملکرد قابل قبول داشته باشد.</p>
<h2>۲. نصب کتابخانه</h2><pre><code>python -m pip install scikit-learn pandas</code></pre><p>scikit-learn ابزارهای آموزشی متداول برای طبقه‌بندی، رگرسیون، خوشه‌بندی و ارزیابی دارد. آن را در محیط مجازی نصب کن. برای اولین آزمایش از داده نمونه داخلی کتابخانه استفاده می‌کنیم تا به دانلود داده از اینترنت نیاز نباشد.</p>
<h2>۳. بارگذاری داده نمونه و تقسیم داده</h2><pre><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split

dataset = load_iris()
X = dataset.data
y = dataset.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

print(X_train.shape)
print(X_test.shape)</code></pre><p>X ویژگی‌ها و y برچسب‌هاست. train_test_split داده را به دو بخش تقسیم می‌کند. test_size=0.25 یعنی یک‌چهارم داده برای آزمون کنار گذاشته می‌شود. random_state تقسیم را قابل تکرار می‌کند و stratify نسبت دسته‌ها را تا حد ممکن حفظ می‌کند.</p>
<h2>۴. ساخت و آموزش مدل</h2><pre><code>from sklearn.tree import DecisionTreeClassifier

model = DecisionTreeClassifier(max_depth=3, random_state=42)
model.fit(X_train, y_train)

predictions = model.predict(X_test)
print(predictions[:10])</code></pre><p>DecisionTreeClassifier یک مدل طبقه‌بندی درخت تصمیم است. fit فرایند آموزش را انجام می‌دهد و predict برای داده تازه برچسب پیش‌بینی می‌کند. محدودکردن عمق درخت می‌تواند پیچیدگی را کاهش دهد، اما مقدار مناسب باید با ارزیابی انتخاب شود.</p>
<h2>۵. ارزیابی مدل</h2><pre><code>from sklearn.metrics import accuracy_score, classification_report

accuracy = accuracy_score(y_test, predictions)
print("Accuracy:", accuracy)
print(classification_report(y_test, predictions))</code></pre><p>Accuracy نسبت پیش‌بینی‌های درست به کل نمونه‌هاست. classification_report معیارهایی مانند Precision، Recall و F1 را برای هر دسته نشان می‌دهد. در داده نامتوازن، Accuracy به تنهایی می‌تواند گمراه‌کننده باشد.</p>
<h2>۶. بیش‌برازش و کم‌برازش</h2><p>Overfitting زمانی رخ می‌دهد که مدل داده آموزشی را بیش از حد حفظ کند و روی داده تازه ضعیف شود. Underfitting زمانی است که مدل حتی الگوهای ساده داده را هم به‌خوبی یاد نمی‌گیرد. مقایسه عملکرد آموزش و آزمون می‌تواند نشانه‌ای برای بررسی باشد؛ اما برای انتخاب مدل بهتر، اعتبارسنجی و بررسی دقیق‌تری لازم است.</p>
<h2>۷. جلوگیری از نشت داده</h2><p>Data Leakage یعنی اطلاعاتی از مجموعه آزمون یا آینده به مرحله آموزش راه پیدا کند و نتیجه ارزیابی را غیرواقعی خوب نشان دهد. ابتدا داده را تقسیم کن و سپس هر مرحله‌ای که از داده پارامتر می‌آموزد، فقط روی بخش آموزش fit شود. برای پیش‌پردازش و مدل می‌توان از Pipeline استفاده کرد.</p>
<h2>۸. پروژه اول: طبقه‌بندی گل‌ها</h2><p>کد بالا را در فایل مستقل اجرا کن. اندازه مجموعه آموزش و آزمون، Accuracy و گزارش دسته‌ها را یادداشت کن. عمق درخت را به ۱، ۳ و ۵ تغییر بده و تفاوت نتایج را مقایسه کن. نتیجه را به عنوان حقیقت عمومی درباره همه داده‌ها معرفی نکن؛ این فقط یک آزمایش روی داده نمونه است.</p>
<h2>۹. پروژه دوم: مدل رگرسیون ساده</h2><pre><code>from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

data = load_diabetes()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.25, random_state=42
)

model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)

print("MAE:", mean_absolute_error(y_test, predictions))</code></pre><p>این داده نمونه برای آموزش فنی است و پیش‌بینی آن نباید برای تصمیم‌گیری پزشکی یا تشخیص سلامت استفاده شود. MAE میانگین قدر مطلق اختلاف پیش‌بینی و مقدار واقعی را اندازه می‌گیرد؛ هرچه کمتر باشد خطا در همان مقیاس هدف کوچک‌تر است.</p>
<h2>۱۰. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
LOAD sample dataset
SPLIT into train and test
CREATE model
FIT model on training data
PREDICT test labels
CALCULATE evaluation metrics
REVIEW limitations
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load sample dataset</div><div class="flow-arrow">↓</div><div class="flow-node">Split train and test</div><div class="flow-arrow">↓</div><div class="flow-node">Train model</div><div class="flow-arrow">↓</div><div class="flow-node">Predict test data</div><div class="flow-arrow">↓</div><div class="flow-node">Evaluate metrics</div><div class="flow-arrow">↓</div><div class="flow-node">END</div></div>
<h2>۱۱. تمرین</h2><ol><li>scikit-learn را در محیط مجازی نصب کن.</li><li>داده Iris را بارگذاری کن.</li><li>داده را به آموزش و آزمون تقسیم کن.</li><li>یک DecisionTreeClassifier آموزش بده.</li><li>Accuracy و classification_report را چاپ کن.</li><li>عمق مدل را تغییر بده و نتایج را مقایسه کن.</li><li>تفاوت Overfitting و Underfitting را توضیح بده.</li><li>دلیل جداسازی داده آزمون را بنویس.</li></ol><p>ارزیابی: بارگذاری و تقسیم ۲۰، آموزش مدل ۲۰، ارزیابی ۲۰، مقایسه مدل ۲۰ و تشریح محدودیت‌ها ۲۰ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["X در مثال scikit-learn چه چیزی را نگه می‌دارد؟",["ویژگی‌ها","برچسب‌ها","گزارش نهایی"],0],["fit چه کاری انجام می‌دهد؟",["آموزش مدل","ذخیره تصویر","تقسیم متن"],0],["test_size=0.25 یعنی چه؟",["۲۵ درصد برای آزمون","۲۵ نمونه همیشه","۲۵ درصد حذف شود"],0],["Overfitting چیست؟",["یادگیری بیش از حد جزئیات آموزش و ضعف در داده تازه","آموزش‌ندیدن مدل","خطای نوشتاری"],0],["Data Leakage چه نتیجه‌ای می‌تواند داشته باشد؟",["ارزیابی غیرواقعی خوش‌بینانه","افزایش امنیت","کاهش حجم فایل"],0]]
},
"88":{
"title":"درس ۸۸: پروژه عملی مدیریت کارها با Python",
"lead":"یک برنامه Task Manager می‌سازی که کارها را اضافه، فهرست، جست‌وجو، تکمیل و حذف کند و اطلاعات را در فایل JSON نگه دارد.",
"sections":`
<h2>۱. هدف پروژه</h2><p>برنامه مدیریت کارها یکی از پروژه‌های مناسب برای ترکیب مفاهیم پایه و متوسط Python است. کاربر می‌تواند عنوان کار، توضیح، اولویت و وضعیت را ثبت کند. داده‌ها پس از بستن برنامه باقی می‌مانند؛ چون در فایل JSON ذخیره می‌شوند.</p>
<h2>۲. نیازمندی‌ها</h2><ul><li>افزودن کار با عنوان غیرخالی.</li><li>نمایش همه کارها با شناسه.</li><li>جست‌وجوی عنوان.</li><li>تغییر وضعیت به انجام‌شده.</li><li>حذف کار با تأیید کاربر.</li><li>ذخیره و بارگذاری JSON.</li><li>مدیریت فایل خراب و ورودی نامعتبر.</li></ul>
<h2>۳. ساختار پروژه</h2><pre><code>task_manager/
    main.py
    task_store.py
    tasks.json
    README.md</code></pre><p>task_store.py منطق نگهداری داده و main.py منوی برنامه را مدیریت می‌کند. tasks.json هنگام نخستین اجرا می‌تواند خودکار ساخته شود. فایل JSON را با ویرایشگر متن نیز می‌توان مشاهده کرد.</p>
<h2>۴. خواندن و نوشتن JSON</h2><pre><code># task_store.py
import json
from pathlib import Path

DATA_FILE = Path(__file__).with_name("tasks.json")

def load_tasks():
    if not DATA_FILE.exists():
        return []
    try:
        with DATA_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
    except json.JSONDecodeError:
        raise ValueError("tasks.json is not valid JSON")
    if not isinstance(data, list):
        raise ValueError("Task data must be a list")
    return data

def save_tasks(tasks):
    with DATA_FILE.open("w", encoding="utf-8") as file:
        json.dump(tasks, file, ensure_ascii=False, indent=4)</code></pre><p>Path مسیر فایل را نسبت به فایل برنامه می‌سازد. exists بررسی می‌کند فایل وجود دارد. json.load داده را از فایل می‌خواند و json.dump داده را ذخیره می‌کند. ensure_ascii=False متن فارسی را خوانا نگه می‌دارد و indent=4 فایل را مرتب می‌سازد.</p>
<h2>۵. افزودن و تغییر وضعیت</h2><pre><code>from datetime import datetime
from task_store import load_tasks, save_tasks

def add_task(title, priority="medium"):
    clean_title = title.strip()
    if not clean_title:
        raise ValueError("Title is required")
    if priority not in {"low", "medium", "high"}:
        raise ValueError("Invalid priority")

    tasks = load_tasks()
    next_id = max((task["id"] for task in tasks), default=0) + 1
    task = {
        "id": next_id,
        "title": clean_title,
        "priority": priority,
        "done": False,
        "created_at": datetime.now().isoformat(timespec="minutes")
    }
    tasks.append(task)
    save_tasks(tasks)
    return task</code></pre><p>strip فاصله‌های ابتدا و انتها را حذف می‌کند. max با default=0 برای فهرست خالی نیز شناسه ۱ می‌سازد. اولویت با مجموعه مجاز بررسی می‌شود. datetime زمان ایجاد را ثبت می‌کند.</p>
<h2>۶. فهرست و جست‌وجو</h2><pre><code>def list_tasks():
    return load_tasks()

def search_tasks(keyword):
    query = keyword.casefold().strip()
    return [
        task for task in load_tasks()
        if query in task["title"].casefold()
    ]</code></pre><p>casefold برای مقایسه متنی بدون حساسیت معمول به بزرگی و کوچکی حروف مناسب است. در جست‌وجوی فارسی، رفتار حروف هم‌نما و نیم‌فاصله ممکن است نیازمند نرمال‌سازی جداگانه باشد.</p>
<h2>۷. تکمیل و حذف</h2><pre><code>def complete_task(task_id):
    tasks = load_tasks()
    for task in tasks:
        if task["id"] == task_id:
            task["done"] = True
            save_tasks(tasks)
            return True
    return False

def delete_task(task_id):
    tasks = load_tasks()
    remaining = [task for task in tasks if task["id"] != task_id]
    if len(remaining) == len(tasks):
        return False
    save_tasks(remaining)
    return True</code></pre><p>تابع complete_task کار را پیدا و وضعیت آن را تغییر می‌دهد. تابع delete_task فهرست تازه‌ای بدون کار انتخاب‌شده می‌سازد. اگر شناسه وجود نداشته باشد False برمی‌گرداند.</p>
<h2>۸. منوی خط فرمان</h2><pre><code># main.py
from task_store import add_task, list_tasks, search_tasks
from task_store import complete_task, delete_task

def main():
    while True:
        print("\\n1 Add  2 List  3 Search")
        print("4 Complete  5 Delete  0 Exit")
        choice = input("Choose: ").strip()

        try:
            if choice == "1":
                title = input("Title: ")
                priority = input("Priority (low/medium/high): ").strip()
                print(add_task(title, priority))
            elif choice == "2":
                for task in list_tasks():
                    print(task)
            elif choice == "3":
                keyword = input("Search: ")
                for task in search_tasks(keyword):
                    print(task)
            elif choice == "4":
                task_id = int(input("Task ID: "))
                print("Updated" if complete_task(task_id) else "Not found")
            elif choice == "5":
                task_id = int(input("Task ID: "))
                print("Deleted" if delete_task(task_id) else "Not found")
            elif choice == "0":
                break
            else:
                print("Unknown option")
        except ValueError as error:
            print("Input error:", error)

if __name__ == "__main__":
    main()</code></pre><p>در این منو خطاهای ورودی عددی و اعتبارسنجی عنوان با پیام روشن نمایش داده می‌شوند. برای نسخه کامل‌تر می‌توان تأیید حذف و نمایش اولویت با متن فارسی را اضافه کرد.</p>
<h2>۹. پروژه اول: نسخه پایه Task Manager</h2><p>دو فایل بالا را بساز و تمام عملیات افزودن، فهرست، جست‌وجو، تکمیل و حذف را آزمایش کن. برنامه را ببند و دوباره باز کن تا ماندگاری داده را بررسی کنی. برای فایل JSON خراب پیام قابل فهم نشان بده.</p>
<h2>۱۰. پروژه دوم: توسعه و گزارش‌گیری</h2><p>فیلتر کارهای انجام‌شده و انجام‌نشده، شمارش بر اساس اولویت، مرتب‌سازی بر اساس زمان و تاریخ سررسید را اضافه کن. سپس تابعی بساز که گزارش خلاصه را در فایل report.txt ذخیره کند. برای هر عملیات یک تابع مستقل و دست‌کم یک آزمایش بنویس.</p>
<h2>۱۱. الگوریتم، شبه‌کد و فلوچارت</h2><pre><code>START
LOAD tasks from JSON
DISPLAY menu
READ choice
IF add
 VALIDATE and append task
ELSE IF list or search
 FILTER and display tasks
ELSE IF complete
 UPDATE task status
ELSE IF delete
 REMOVE selected task
ELSE IF exit
 SAVE and STOP
REPEAT
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load tasks</div><div class="flow-arrow">↓</div><div class="flow-node">Display menu</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Choose operation</div><div class="flow-arrow">Add / List / Search / Complete / Delete</div><div class="flow-node">Validate and update data</div><div class="flow-arrow">↓</div><div class="flow-node">Save JSON</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Exit?</div><div class="flow-arrow">No: repeat / Yes: stop</div><div class="flow-node">END</div></div>
<h2>۱۲. چک‌لیست نهایی</h2><ol><li>عنوان خالی پذیرفته نشود.</li><li>اولویت فقط از گزینه‌های مجاز باشد.</li><li>شناسه تکراری ایجاد نشود.</li><li>فایل JSON با UTF-8 ذخیره شود.</li><li>فایل ناموجود و خراب مدیریت شود.</li><li>کارهای انجام‌شده و باقی‌مانده جدا شوند.</li><li>پس از بستن برنامه داده باقی بماند.</li><li>README روش اجرا و ساختار پروژه را توضیح دهد.</li></ol><p>ارزیابی پروژه: ساختار ۱۵، ذخیره‌سازی ۲۰، عملیات CRUD ۲۵، اعتبارسنجی و خطا ۱۵، گزارش ۱۰ و مستندسازی و آزمایش ۱۵ امتیاز. حد قبولی ۷۰.</p>`,
"quiz":[["json.load چه می‌کند؟",["خواندن JSON از فایل","نوشتن نمودار","ساخت کلاس"],0],["چرا از strip استفاده می‌کنیم؟",["حذف فاصله‌های ابتدا و انتها","مرتب‌سازی شناسه‌ها","ذخیره تصویر"],0],["default=0 در max چه فایده‌ای دارد؟",["مدیریت فهرست خالی","حذف مقدارهای تکراری","تبدیل متن به عدد"],0],["casefold برای چیست؟",["مقایسه متنی بدون حساسیت معمول به بزرگی حروف","محاسبه میانگین","ساخت شناسه"],0],["اگر شناسه کار وجود نداشته باشد delete_task چه می‌دهد؟",["False","True","یک فایل تازه"],0]]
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
   '<section class="lesson-reading"><span class="eyebrow">پایتون و داده · درس '+fa(number)+'</span>'+
   '<h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p>'+
   '<div class="info-box"><b>روش مطالعه:</b> کدها را در فایل مستقل اجرا کن، خروجی را یادداشت کن و هر دو پروژه را خودت تکمیل کن. زمان پیشنهادی: ۹۰ تا ۱۲۰ دقیقه.</div>'+
   lesson.sections+
   '<div class="quiz-box"><h2>آزمون پایان درس</h2><p>پنج پرسش؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>'+quizHtml+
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