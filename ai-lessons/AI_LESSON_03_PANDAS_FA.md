# آزمایشگاه هوش مصنوعی — درس ۳
## Pandas از صفر: خواندن، پاک‌سازی و تحلیل داده‌ها

**سطح:** مقدماتی  
**زمان پیشنهادی:** ۳ تا ۴ نشست کوتاه  
**پیش‌نیاز:** درس اول هوش مصنوعی، آشنایی ابتدایی با Python و درس دوم NumPy  
**هدف:** در پایان بتوانی یک جدول داده را با Pandas بخوانی، ستون‌ها را بررسی کنی، داده‌های ناقص و تکراری را پیدا کنی، داده‌ها را فیلتر و گروه‌بندی کنی و گزارش CSV بسازی.

> تمام داده‌های این درس ساختگی و آموزشی‌اند. برای تمرین از نام، شماره تلفن، نشانی یا اطلاعات خصوصی اشخاص واقعی استفاده نکن.

---

## ۱. Pandas چیست؟

**Pandas** یک کتابخانه متن‌باز Python برای خواندن، مرتب‌کردن، پاک‌سازی و تحلیل داده‌های جدولی است. تصور کن یک فایل Excel یا CSV داری که در آن نام مضمون، نمره و تعداد ساعت مطالعه شاگردان ثبت شده است. Pandas کمک می‌کند این جدول را با کد بررسی و تحلیل کنی.

کاربردهای اصلی:
- خواندن فایل‌های CSV و Excel؛
- انتخاب و فیلترکردن ردیف‌ها و ستون‌ها؛
- پیدا کردن مقدارهای خالی و تکراری؛
- محاسبه میانگین، کمینه، بیشینه و آمار دیگر؛
- گروه‌بندی داده‌ها و ساخت گزارش؛
- آماده‌سازی داده برای یادگیری ماشین.

Pandas خودش مدل هوش مصنوعی نیست. این کتابخانه بیشتر برای آماده‌سازی و تحلیل داده استفاده می‌شود؛ داده باکیفیت برای ساخت مدل یادگیری ماشین اهمیت زیادی دارد.

## ۲. نصب Pandas

در ترمینال VS Code یا PowerShell، در محیط Python مورد استفاده‌ات اجرا کن:

```powershell
python -m pip install pandas
```

معنی بخش‌های دستور:
- `python`: اجرای مفسر پایتون؛
- `-m`: اجرای یک ماژول به‌عنوان برنامه؛
- `pip`: ابزار مدیریت بسته‌های Python؛
- `install`: فرمان نصب؛
- `pandas`: نام کتابخانه.

برای بررسی نصب:

```powershell
python -m pip show pandas
```

اگر اینترنت محدود است، نصب را به زمانی موکول کن که اتصال مناسب داری. مطالعه این درس و فهمیدن مثال‌ها به نصب فوری نیاز ندارد.

## ۳. واردکردن Pandas

```python
import pandas as pd

print("Pandas is ready")
print(pd.__version__)
```

خروجی نمونه:

```text
Pandas is ready
2.x.x
```

شماره نسخه ممکن است در سیستم تو متفاوت باشد.

توضیح:
1. `import` برای واردکردن کتابخانه است.
2. `pandas` نام کتابخانه است.
3. `as` یعنی «با نام». در اینجا نام کوتاه `pd` را انتخاب کرده‌ایم.
4. `print()` مقدار را در خروجی نمایش می‌دهد.
5. `pd.__version__` شماره نسخه Pandas را نشان می‌دهد.

نام `pd` یک قرارداد رایج است؛ بهتر است در پروژه‌ها همین نام را استفاده کنی تا کدت برای دیگر برنامه‌نویسان آشنا باشد.

## ۴. دو ساختار اصلی: Series و DataFrame

### Series چیست؟

**Series** یک مجموعه یک‌بعدی از داده‌هاست؛ مانند یک ستون از نمره‌ها.

```python
import pandas as pd

scores = pd.Series([75, 88, 92, 67])

print(scores)
```

خروجی نمونه:

```text
0    75
1    88
2    92
3    67
dtype: int64
```

عددهای سمت چپ، Index یا شماره جایگاه هستند. عددهای سمت راست، مقدارهای نمره‌اند. عبارت `int64` نوع عددی داده را نشان می‌دهد.

### DataFrame چیست؟

**DataFrame** یک جدول دوبعدی دارای ردیف و ستون است؛ مانند یک جدول در صفحه‌گسترده.

```python
import pandas as pd

data = {
    "name": ["Sara", "Omid", "Mina"],
    "score": [88, 75, 94],
    "hours": [2, 1, 3]
}

students = pd.DataFrame(data)
print(students)
```

خروجی:

```text
   name  score  hours
0  Sara     88      2
1  Omid     75      1
2  Mina     94      3
```

توضیح خط‌به‌خط:
- `data` نام متغیر است.
- آکولادهای `{}` یک Dictionary می‌سازند.
- `"name"`، `"score"` و `"hours"` نام ستون‌ها هستند.
- هر فهرست داخل Dictionary، داده‌های یک ستون را نگهداری می‌کند.
- `pd.DataFrame(data)` از Dictionary یک جدول می‌سازد.
- `students` نام جدولی است که ساخته‌ایم.
- `print(students)` جدول را نمایش می‌دهد.

نکته مهم: تعداد داده‌های ستون‌ها باید برابر باشد؛ در غیر آن هنگام ساخت DataFrame خطا رخ می‌دهد.

## ۵. دیدن چند ردیف اول و آخر

وقتی جدول بزرگ است، لازم نیست همه ردیف‌ها را یک‌جا چاپ کنی.

```python
import pandas as pd

students = pd.DataFrame({
    "name": ["Sara", "Omid", "Mina", "Reza", "Lina"],
    "score": [88, 75, 94, 81, 90]
})

print(students.head())
print(students.tail(2))
```

خروجی:

```text
   name  score
0  Sara     88
1  Omid     75
2  Mina     94
3  Reza     81
4  Lina     90
   name  score
3  Reza     81
4  Lina     90
```

- `head()` پنج ردیف نخست را نشان می‌دهد؛ اگر عدد بدهی همان تعداد ردیف را نشان می‌دهد.
- `tail(2)` دو ردیف آخر را نمایش می‌دهد.
- پرانتزها برای فراخوانی متد هستند.

## ۶. اندازه و مشخصات جدول

```python
print(students.shape)
print(students.columns)
print(students.dtypes)
print(students.info())
print(students.describe())
```

معنی هر دستور:
- `shape`: تعداد ردیف‌ها و ستون‌ها را به شکل یک زوج عدد نشان می‌دهد؛ مثلاً `(5, 2)`.
- `columns`: نام ستون‌ها را نشان می‌دهد.
- `dtypes`: نوع داده هر ستون را نشان می‌دهد.
- `info()`: خلاصه‌ای از جدول، تعداد مقدارهای غیرخالی و نوع ستون‌ها را چاپ می‌کند.
- `describe()`: برای ستون‌های عددی، شمارش، میانگین، انحراف معیار، کمینه، چارک‌ها و بیشینه را محاسبه می‌کند.

`shape` یک ویژگی است و پرانتز ندارد؛ اما `head()` و `describe()` متد هستند و با پرانتز فراخوانی می‌شوند.

## ۷. انتخاب ستون‌ها

```python
print(students["name"])
print(students[["name", "score"]])
```

- `students["name"]` یک ستون را انتخاب می‌کند و معمولاً Series برمی‌گرداند.
- `students[["name", "score"]]` دو ستون را انتخاب می‌کند و DataFrame برمی‌گرداند.
- براکت مربع برای انتخاب داده استفاده شده است.
- دو براکت در نمونه دوم به این دلیل است که داخل براکت بیرونی، یک فهرست از نام ستون‌ها قرار دارد.

## ۸. انتخاب ردیف با loc و iloc

`loc` برای انتخاب بر اساس برچسب Index و `iloc` برای انتخاب بر اساس جایگاه عددی به کار می‌رود.

```python
print(students.loc[0])
print(students.iloc[1])
print(students.iloc[0:3])
```

اگر Index پیش‌فرض صفر تا چهار باشد:
- `loc[0]` ردیفی را انتخاب می‌کند که برچسب آن صفر است.
- `iloc[1]` ردیف دوم را بر اساس جایگاه انتخاب می‌کند.
- `iloc[0:3]` ردیف‌های جایگاه صفر، یک و دو را انتخاب می‌کند؛ انتهای بازه یعنی ۳ شامل نمی‌شود.

## ۹. فیلترکردن داده‌ها

فرض کن فقط شاگردانی را می‌خواهی که نمره آن‌ها حداقل ۸۵ باشد.

```python
high_scores = students[students["score"] >= 85]

print(high_scores)
```

خروجی:

```text
   name  score
0  Sara     88
2  Mina     94
4  Lina     90
```

توضیح:
1. `students["score"]` ستون نمره را انتخاب می‌کند.
2. `>= 85` بررسی می‌کند کدام نمره‌ها بزرگ‌تر یا مساوی ۸۵ هستند.
3. نتیجه این مقایسه یک مجموعه مقدارهای True و False است.
4. قرار دادن این شرط داخل براکت DataFrame فقط ردیف‌های True را نگه می‌دارد.
5. نتیجه در متغیر `high_scores` ذخیره می‌شود.

### ترکیب دو شرط

```python
result = students[
    (students["score"] >= 80) &
    (students["hours"] >= 2)
]

print(result)
```

در Pandas برای ترکیب شرط‌ها:
- `&` به معنی «و»؛
- `|` به معنی «یا»؛
- `~` برای وارونه‌کردن شرط.

هر شرط را داخل پرانتز قرار بده. برای شرط‌های جدولی از `and` و `or` معمولی استفاده نکن؛ از `&` و `|` استفاده کن.

## ۱۰. مرتب‌سازی

```python
sorted_students = students.sort_values(
    by="score",
    ascending=False
)

print(sorted_students)
```

خروجی:

```text
   name  score
2  Mina     94
4  Lina     90
0  Sara     88
3  Reza     81
1  Omid     75
```

- `sort_values()` ردیف‌ها را بر اساس مقدار یک یا چند ستون مرتب می‌کند.
- `by="score"` می‌گوید بر اساس ستون score مرتب کن.
- `ascending=False` یعنی از بزرگ به کوچک.
- اگر `ascending=True` باشد، ترتیب از کوچک به بزرگ است.
- نتیجه در یک DataFrame تازه ذخیره می‌شود؛ جدول اولیه تغییر نمی‌کند، مگر تنظیمات تغییر درجا را به‌کار ببری.

## ۱۱. مقدارهای خالی (Missing Values)

در داده واقعی ممکن است بعضی خانه‌ها مقدار نداشته باشند. Pandas معمولاً آن‌ها را با `NaN` یا مقدار خالی مشخص می‌کند.

```python
import pandas as pd

data = {
    "name": ["Sara", "Omid", "Mina", "Reza"],
    "score": [88, None, 94, 81],
    "hours": [2, 1, None, 3]
}

df = pd.DataFrame(data)

print(df.isna())
print(df.isna().sum())
```

خروجی دوم نمونه:

```text
name     0
score    1
hours    1
dtype: int64
```

- `isna()` خانه‌های خالی را پیدا می‌کند.
- `sum()` تعداد مقدارهای خالی هر ستون را می‌شمارد.
- `None` در این داده نمونه نشان‌دهنده نبود مقدار است.

### حذف یا جایگزینی مقدار خالی

```python
cleaned = df.dropna()
print(cleaned)

filled = df.copy()
filled["score"] = filled["score"].fillna(
    filled["score"].mean()
)
print(filled)
```

- `dropna()` ردیف‌هایی را که مقدار خالی دارند حذف می‌کند.
- `copy()` یک کپی جدا می‌سازد تا نمونه اصلی حفظ شود.
- `mean()` میانگین مقدارهای موجود را محاسبه می‌کند.
- `fillna(...)` مقدار خالی را با مقدار داده‌شده جایگزین می‌کند.

**هشدار آموزشی:** حذف یا پرکردن داده خالی همیشه تصمیم درست نیست. ابتدا باید بفهمی چرا داده خالی است و چه اثری بر تحلیل دارد. در پروژه‌های واقعی، روش جایگزینی باید با دلیل انتخاب و مستند شود.

## ۱۲. پیدا کردن و حذف ردیف‌های تکراری

```python
df = pd.DataFrame({
    "name": ["Sara", "Omid", "Sara"],
    "score": [88, 75, 88]
})

print(df.duplicated())
print(df.drop_duplicates())
```

خروجی:

```text
0    False
1    False
2     True
dtype: bool
   name  score
0  Sara     88
1  Omid     75
```

- `duplicated()` ردیف تکراری را مشخص می‌کند.
- `drop_duplicates()` نسخه‌ای بدون ردیف‌های تکراری می‌سازد.
- پیش از حذف، بررسی کن که دو ردیف واقعاً تکراری‌اند؛ شاید دو رکورد مشابه اما مستقل باشند.

## ۱۳. گروه‌بندی و محاسبه آمار

فرض کن داده‌های شاگردان چند صنف را داریم و می‌خواهیم میانگین نمره هر صنف را حساب کنیم.

```python
import pandas as pd

df = pd.DataFrame({
    "class": ["A", "A", "B", "B", "A"],
    "score": [80, 90, 70, 85, 100]
})

summary = df.groupby("class")["score"].mean()
print(summary)
```

خروجی:

```text
class
A    90.0
B    77.5
Name: score, dtype: float64
```

توضیح:
- `groupby("class")` ردیف‌ها را بر اساس صنف گروه‌بندی می‌کند.
- `["score"]` ستون نمره را برای محاسبه انتخاب می‌کند.
- `mean()` میانگین نمره هر گروه را محاسبه می‌کند.

### چند محاسبه هم‌زمان

```python
report = df.groupby("class")["score"].agg(
    ["count", "mean", "min", "max"]
)
print(report)
```

- `agg()` چند تابع آماری را روی گروه‌ها اجرا می‌کند.
- `count`: تعداد مقدارهای موجود؛
- `mean`: میانگین؛
- `min`: کمترین مقدار؛
- `max`: بیشترین مقدار.

## ۱۴. خواندن و نوشتن فایل CSV

CSV یک قالب متنی ساده برای نگهداری داده‌های جدولی است. هر ردیف معمولاً یک خط و ستون‌ها با جداکننده از هم تفکیک می‌شوند.

### ساخت و ذخیره فایل CSV

```python
import pandas as pd

students = pd.DataFrame({
    "name": ["Sara", "Omid", "Mina"],
    "score": [88, 75, 94]
})

students.to_csv("students.csv", index=False)
print("File saved.")
```

خروجی:

```text
File saved.
```

فایل `students.csv` در پوشه کاری برنامه ذخیره می‌شود.

- `to_csv()` جدول را در فایل CSV ذخیره می‌کند.
- `index=False` مانع ذخیره ستون شماره ردیف اضافی می‌شود.

### خواندن فایل CSV

```python
import pandas as pd

students = pd.read_csv("students.csv")
print(students)
```

خروجی:

```text
   name  score
0  Sara     88
1  Omid     75
2  Mina     94
```

اگر فایل پیدا نشود، ممکن است خطای `FileNotFoundError` دریافت کنی. مطمئن شو فایل در مسیر درست قرار دارد یا مسیر کامل آن را مشخص کن.

## ۱۵. پروژه اول: گزارش نمره‌های آموزشی

هدف: ساخت یک گزارش ساده از داده‌های ساختگی نمره‌ها.

کد کامل:

```python
import pandas as pd

data = {
    "student": ["Sara", "Omid", "Mina", "Reza", "Lina"],
    "subject": ["Python", "Python", "AI", "AI", "Python"],
    "score": [88, 75, 94, 81, 90],
    "study_hours": [2, 1, 3, 2, 4]
}

df = pd.DataFrame(data)

print("=== First rows ===")
print(df.head())

print("\n=== Basic statistics ===")
print(df[["score", "study_hours"]].describe())

print("\n=== Students with score >= 85 ===")
print(df[df["score"] >= 85])

print("\n=== Average score by subject ===")
print(df.groupby("subject")["score"].mean())

df.to_csv("student_report.csv", index=False)
print("\nReport saved to student_report.csv")
```

خروجی اصلی:

```text
=== First rows ===
  student subject  score  study_hours
0    Sara  Python     88            2
1    Omid  Python     75            1
2    Mina      AI     94            3
3    Reza      AI     81            2
4    Lina  Python     90            4

=== Students with score >= 85 ===
  student subject  score  study_hours
0    Sara  Python     88            2
2    Mina      AI     94            3
4    Lina  Python     90            4

=== Average score by subject ===
subject
AI        87.5
Python    84.333333
Name: score, dtype: float64

Report saved to student_report.csv
```

تشریح مراحل:
1. Pandas را با نام کوتاه pd وارد می‌کنیم.
2. یک Dictionary از داده‌های ساختگی می‌سازیم.
3. با `DataFrame` آن را به جدول تبدیل می‌کنیم.
4. با `head()` چند ردیف نخست را می‌بینیم.
5. با `describe()` خلاصه آماری ستون‌های عددی را می‌گیریم.
6. با شرط، نمره‌های حداقل ۸۵ را انتخاب می‌کنیم.
7. با `groupby()` میانگین نمره هر مضمون را می‌سازیم.
8. با `to_csv()` گزارش را ذخیره می‌کنیم.

## ۱۶. پروژه دوم: بررسی کیفیت یک فایل CSV

این پروژه یک فایل کوچک می‌سازد، سپس مقدارهای خالی و تکراری را بررسی می‌کند. داده‌ها ساختگی‌اند.

```python
import pandas as pd

raw_data = {
    "item": ["Book", "Pen", "Notebook", "Pen", "Folder"],
    "price": [120, 15, None, 15, 40],
    "quantity": [2, 10, 3, 10, None]
}

df = pd.DataFrame(raw_data)

print("Original data:")
print(df)

print("\nMissing values:")
print(df.isna().sum())

print("\nDuplicate rows:")
print(df.duplicated().sum())

cleaned = df.drop_duplicates().copy()
cleaned["price"] = cleaned["price"].fillna(
    cleaned["price"].median()
)
cleaned["quantity"] = cleaned["quantity"].fillna(0)

print("\nCleaned data:")
print(cleaned)

cleaned.to_csv("clean_inventory.csv", index=False)
print("\nCleaned file saved.")
```

توضیح:
- `isna().sum()` تعداد مقدارهای خالی هر ستون را محاسبه می‌کند.
- `duplicated().sum()` تعداد ردیف‌های تکراری را می‌شمارد.
- `drop_duplicates()` ردیف‌های تکراری را حذف می‌کند.
- `median()` میانه قیمت‌های موجود را حساب می‌کند.
- `fillna(0)` مقدار خالی quantity را با صفر جایگزین می‌کند.
- در پروژه واقعی، جایگزینی مقدار خالی quantity با صفر فقط زمانی درست است که نبود مقدار واقعاً به معنی صفر باشد؛ در غیر آن باید روش دیگری انتخاب شود.

## ۱۷. خطاهای رایج

| خطا یا مشکل | علت احتمالی | راه بررسی |
|---|---|---|
| `ModuleNotFoundError: No module named 'pandas'` | Pandas در همان محیط Python نصب نیست | با همان مفسر، `python -m pip install pandas` را اجرا کن |
| `FileNotFoundError` | مسیر فایل CSV نادرست است | نام، پسوند و پوشه فایل را بررسی کن |
| `KeyError` | نام ستون اشتباه نوشته شده است | `print(df.columns)` را اجرا کن |
| خطای شرط چندگانه | استفاده نادرست از and/or | از `&` یا `|` و پرانتز برای هر شرط استفاده کن |
| نتیجه خالی | شرط با داده‌ها سازگار نیست | محدوده و نوع داده ستون را بررسی کن |

## ۱۸. تمرین‌های عملی

1. یک DataFrame با سه ستون name، age و city بساز.
2. پنج ردیف داده ساختگی به آن اضافه کن.
3. فقط ستون name را نمایش بده.
4. دو ستون را هم‌زمان انتخاب کن.
5. با `shape` تعداد ردیف‌ها و ستون‌ها را پیدا کن.
6. با `head(3)` سه ردیف نخست را نمایش بده.
7. داده‌ها را بر اساس age از کوچک به بزرگ مرتب کن.
8. فقط ردیف‌هایی را انتخاب کن که age آن‌ها بیشتر از ۱۸ است.
9. یک مقدار خالی با `None` بساز و آن را با `isna()` پیدا کن.
10. تعداد مقدارهای خالی هر ستون را محاسبه کن.
11. یک ردیف تکراری اضافه و با `duplicated()` آن را پیدا کن.
12. داده‌ها را بر اساس city گروه‌بندی کن.
13. میانگین یک ستون عددی را محاسبه کن.
14. جدول را در فایل CSV ذخیره کن.
15. فایل ذخیره‌شده را دوباره با `read_csv()` بخوان.
16. پروژه گزارش نمره‌ها را با حداقل هفت ردیف توسعه بده.
17. یک گزارش از تعداد شاگردان هر مضمون بساز.
18. توضیح بده چرا پیش از حذف داده ناقص باید علت آن را بررسی کرد.

## ۱۹. آزمون پایان درس

هر سؤال ۲۰ امتیاز دارد.

1. کدام دستور یک DataFrame می‌سازد؟
   - الف) `pd.DataFrame(data)`
   - ب) `pd.print(data)`
   - ج) `pd.install(data)`

2. کدام متد پنج ردیف نخست را نشان می‌دهد؟
   - الف) `tail()`
   - ب) `head()`
   - ج) `shape()`

3. برای پیدا کردن مقدارهای خالی از کدام دستور استفاده می‌شود؟
   - الف) `isna()`
   - ب) `sort_values()`
   - ج) `groupby()`

4. برای مرتب‌سازی بر اساس یک ستون کدام متد مناسب است؟
   - الف) `fillna()`
   - ب) `sort_values()`
   - ج) `to_csv()`

5. برای ذخیره DataFrame در CSV کدام متد را به‌کار می‌بریم؟
   - الف) `read_csv()`
   - ب) `head()`
   - ج) `to_csv()`

**کلید پاسخ:** ۱-الف، ۲-ب، ۳-الف، ۴-ب، ۵-ج.

## ۲۰. واژه‌نامه درس

| واژه | معنی |
|---|---|
| Data | داده |
| Dataset | مجموعه داده |
| Table | جدول |
| Row | ردیف |
| Column | ستون |
| Series | ساختار یک‌بعدی Pandas |
| DataFrame | ساختار جدولی دوبعدی Pandas |
| Index | برچسب یا جایگاه ردیف |
| Missing Value | مقدار خالی |
| Duplicate | مورد تکراری |
| Filter | فیلترکردن |
| Grouping | گروه‌بندی |
| Mean | میانگین |
| Median | میانه |
| CSV | قالب متنی داده‌های جدولی |
| Data Cleaning | پاک‌سازی داده |

---

## جمع‌بندی و آمادگی برای درس بعد

در این درس با Series، DataFrame، خواندن CSV، انتخاب ستون و ردیف، فیلترکردن، مرتب‌سازی، مقدارهای خالی، ردیف‌های تکراری و groupby آشنا شدی.

**درس بعدی: Matplotlib — رسم نمودار و مصورسازی داده‌ها.** در آن درس یاد می‌گیری داده‌های جدولی را به نمودار خطی، ستونی و پراکندگی تبدیل کنی و نمودار را با عنوان، محور و راهنما آماده کنی.

**یادآوری:** Pandas ابزار تحلیل داده است، نه خودِ هوش مصنوعی. این مهارت یکی از پایه‌های مهم آماده‌سازی داده پیش از آموزش مدل یادگیری ماشین است.
