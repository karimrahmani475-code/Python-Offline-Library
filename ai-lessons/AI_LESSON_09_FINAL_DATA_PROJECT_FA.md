# درس نهم: پروژه نهایی تحلیل و پیش‌بینی داده با Python

**مسیر:** هوش مصنوعی و یادگیری ماشین  
**سطح:** مقدماتی تا متوسط  
**هدف:** ساخت یک پروژه کامل و قابل فهم از دریافت داده تا آماده‌سازی، تحلیل، نمایش، آموزش مدل، ارزیابی و گزارش‌نویسی.

> این پروژه آموزشی است. داده‌های ساختگی استفاده می‌کنیم تا بدون دانلود فایل یا اتصال اینترنت بتوانی همه مراحل را تمرین کنی. پیش‌بینی مدل فقط یک خروجی آماری آموزشی است و برای تصمیم‌های مهم واقعی مناسب نیست.

---

## ۱. تصویر کلی پروژه

در پروژه‌های یادگیری ماشین، نوشتن دستور آموزش مدل تنها یک قسمت کار است. معمولاً باید:

1. مسئله را دقیق تعریف کنیم.
2. داده مناسب جمع‌آوری یا بارگذاری کنیم.
3. داده را بررسی کنیم.
4. خطاها و مقدارهای ناقص را مدیریت کنیم.
5. ویژگی‌ها و هدف را جدا کنیم.
6. داده را به بخش آموزش و آزمون تقسیم کنیم.
7. یک مدل پایه بسازیم.
8. مدل را آموزش دهیم.
9. نتیجه را با معیار مناسب ارزیابی کنیم.
10. نمودار و گزارش تهیه کنیم.
11. محدودیت‌ها و خطاهای احتمالی را توضیح دهیم.

در این درس، مسئله ما پیش‌بینی نمره یک آزمون بر اساس ساعت مطالعه و تعداد تمرین‌های انجام‌شده است. داده‌ها کاملاً ساختگی هستند.

## ۲. تعریف مسئله و واژه‌های ضروری

### مسئله چیست؟

می‌خواهیم با داشتن دو اطلاعات درباره هر دانشجو، نمره آزمون را تخمین بزنیم:

- ساعت مطالعه: تعداد ساعت مطالعه در یک بازه مشخص.
- تعداد تمرین: تعداد تمرین‌های حل‌شده در همان بازه.

خروجی یا هدف، نمره آزمون است.

### ویژگی (Feature)

ویژگی، اطلاعات ورودی مدل است. در پروژه ما دو ویژگی داریم: ساعت مطالعه و تعداد تمرین.

### هدف (Target)

هدف مقداری است که می‌خواهیم مدل پیش‌بینی کند؛ در این پروژه نمره آزمون.

### رگرسیون (Regression)

وقتی خروجی یک عدد پیوسته یا مقداری عددی باشد، معمولاً مسئله رگرسیون است. پیش‌بینی نمره نمونه‌ای از رگرسیون است.

### طبقه‌بندی (Classification)

اگر بخواهیم نتیجه را به دسته‌هایی مانند «نیازمند تمرین بیشتر» و «آماده» تقسیم کنیم، مسئله طبقه‌بندی خواهد بود. در این درس تمرکز اصلی بر رگرسیون است.

## ۳. آماده‌سازی محیط Python

برای این پروژه از کتابخانه‌های زیر استفاده می‌کنیم:

- Python: زبان برنامه‌نویسی.
- NumPy: محاسبات عددی و آرایه‌ها.
- Pandas: جدول داده و پاک‌سازی.
- Matplotlib: رسم نمودار.
- Scikit-learn: تقسیم داده، ساخت مدل و ارزیابی.

اگر بسته‌ها قبلاً نصب شده‌اند، نصب دوباره لازم نیست. در ترمینال VS Code می‌توانی این دستور را اجرا کنی:

```bash
python -m pip install numpy pandas matplotlib scikit-learn
```

**توضیح دستور:**

- `python` برنامه مفسر پایتون را اجرا می‌کند.
- `-m` به پایتون می‌گوید یک ماژول را به‌عنوان برنامه اجرا کند.
- `pip` ابزار نصب بسته‌های پایتون است.
- `install` یعنی نصب کن.
- نام‌های بعد از آن بسته‌هایی هستند که باید نصب شوند.

اگر اینترنت محدود است، بسته‌ها را یکی‌یکی نصب کن و تنها در صورت نیاز دانلود انجام بده. خطای نصب ممکن است به نسخه Python، سیستم‌عامل یا سازگاری بسته مربوط باشد. ابتدا نسخه را بررسی کن:

```bash
python --version
python -m pip --version
```

اگر بسته‌ای با نسخه فعلی Python سازگار نبود، پیام خطا را بخوان و نسخه پشتیبانی‌شده را از راهنمای رسمی همان بسته بررسی کن؛ چند نسخه مختلف را بدون بررسی نصب نکن.

## ۴. ساخت پوشه و فایل پروژه

یک پوشه به نام `final_ai_project` بساز. داخل آن فایلی به نام `main.py` ایجاد کن.

ساختار ساده پروژه:

```text
final_ai_project/
    main.py
    output/
```

پوشه `output` برای ذخیره نمودار و گزارش است. در کد آن را خودکار می‌سازیم.

## ۵. وارد کردن کتابخانه‌ها

ابتدا این کد را در `main.py` بنویس:

```python
from pathlib import Path

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error, r2_score
```

**توضیح خط‌به‌خط:**

- `from pathlib import Path`: ابزار استاندارد مدیریت مسیر فایل‌ها را وارد می‌کند.
- `import numpy as np`: کتابخانه NumPy را وارد می‌کند و نام کوتاه `np` را برای آن قرار می‌دهد.
- `import pandas as pd`: Pandas را با نام کوتاه `pd` وارد می‌کند.
- `import matplotlib.pyplot as plt`: ابزار رسم نمودار Matplotlib را با نام `plt` وارد می‌کند.
- `train_test_split`: تابع جداکردن داده به بخش آموزش و آزمون است.
- `LinearRegression`: مدل رگرسیون خطی را وارد می‌کند.
- `mean_absolute_error`: میانگین قدرمطلق خطا را محاسبه می‌کند.
- `mean_squared_error`: میانگین مربع خطا را محاسبه می‌کند.
- `r2_score`: معیار ضریب تعیین را محاسبه می‌کند.

## ۶. ساخت داده آموزشی مصنوعی

برای آنکه پروژه بدون دانلود فایل کار کند، خودمان داده می‌سازیم:

```python
data = {
    "study_hours": [1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8],
    "exercises":   [2, 3, 5, 4, 6, 5, 8, 7, 9, 8, 11, 10, 12, 11, 14],
    "exam_score":  [35, 40, 43, 48, 52, 55, 61, 64, 69, 72, 77, 80, 84, 88, 93]
}

df = pd.DataFrame(data)

print(df.head())
```

**توضیح:**

- `data` یک دیکشنری است.
- هر کلید مانند `study_hours` نام یک ستون است.
- هر فهرست، مقدارهای همان ستون را نگهداری می‌کند.
- `pd.DataFrame(data)` دیکشنری را به جدول Pandas تبدیل می‌کند.
- `df` نام متغیری است که جدول را نگه می‌دارد.
- `head()` پنج ردیف نخست را نمایش می‌دهد.

خروجی تقریبی:

```text
   study_hours  exercises  exam_score
0            1          2          35
1            2          3          40
2            2          5          43
3            3          4          48
4            3          6          52
```

عددهای سمت چپ، شماره ردیف یا index هستند؛ آن‌ها یکی از ستون‌های اصلی داده نیستند.

## ۷. بررسی ابعاد و نوع داده

```python
print("Shape:", df.shape)
print("\nColumns:")
print(df.columns)
print("\nData types:")
print(df.dtypes)
print("\nInformation:")
df.info()
```

- `shape` یک زوج عدد برمی‌گرداند: تعداد ردیف و تعداد ستون.
- `columns` نام ستون‌ها را نشان می‌دهد.
- `dtypes` نوع داده هر ستون را نشان می‌دهد.
- `\n` در متن، خط جدید ایجاد می‌کند.
- `info()` خلاصه‌ای از جدول، نوع ستون‌ها و تعداد مقدارهای غیرخالی را نمایش می‌دهد.

در داده ما شکل جدول `(15, 3)` است؛ یعنی ۱۵ ردیف و ۳ ستون.

## ۸. آمار توصیفی

```python
print(df.describe())
```

تابع `describe()` اطلاعاتی مانند تعداد مقدارها، میانگین، انحراف معیار، کمینه، چارک‌ها و بیشینه را نمایش می‌دهد.

- `count`: تعداد مقدارهای موجود.
- `mean`: میانگین.
- `std`: انحراف معیار.
- `min`: کمترین مقدار.
- `25%`: چارک اول.
- `50%`: میانه.
- `75%`: چارک سوم.
- `max`: بیشترین مقدار.

این آمار به ما کمک می‌کند پیش از آموزش مدل، محدوده و پراکندگی داده را بشناسیم.

## ۹. بررسی مقدارهای خالی و ردیف‌های تکراری

```python
print("Missing values:")
print(df.isna().sum())

print("Duplicate rows:", df.duplicated().sum())
```

- `isna()` برای هر خانه مشخص می‌کند مقدار خالی است یا نه.
- `sum()` تعداد مقدارهای خالی هر ستون را جمع می‌کند.
- `duplicated()` ردیف‌های تکراری را علامت‌گذاری می‌کند.
- `duplicated().sum()` تعداد ردیف‌های تکراری را می‌دهد.

در داده ساختگی ما مقدار خالی یا ردیف تکراری نداریم. در داده واقعی باید علت مقدارهای خالی را بررسی کنیم؛ حذف کورکورانه آن‌ها ممکن است اطلاعات مهم را از بین ببرد.

## ۱۰. پاک‌سازی و اعتبارسنجی ساده

```python
required_columns = ["study_hours", "exercises", "exam_score"]

if df[required_columns].isna().any().any():
    raise ValueError("The dataset contains missing values.")

if (df["study_hours"] < 0).any():
    raise ValueError("Study hours cannot be negative.")

if (df["exercises"] < 0).any():
    raise ValueError("Exercise count cannot be negative.")

if not df["exam_score"].between(0, 100).all():
    raise ValueError("Exam scores must be between 0 and 100.")
```

توضیح:

- `required_columns` فهرست ستون‌های مورد نیاز است.
- `df[required_columns]` فقط همان ستون‌ها را انتخاب می‌کند.
- `isna()` خانه‌های خالی را پیدا می‌کند.
- دو بار `any()` یعنی بررسی کن آیا در هر خانه و سپس در کل جدول دست‌کم یک مقدار خالی وجود دارد.
- `raise ValueError(...)` اجرای برنامه را با یک پیام خطا متوقف می‌کند.
- `< 0` یعنی کوچک‌تر از صفر.
- `between(0, 100)` مشخص می‌کند مقدار در بازه صفر تا صد قرار دارد.
- `all()` بررسی می‌کند همه مقدارها شرط را رعایت کرده‌اند.

این بررسی‌ها نمونه‌ای ساده‌اند. در پروژه واقعی باید محدوده‌های معتبر را با توجه به تعریف داده تعیین کرد.

## ۱۱. انتخاب ویژگی‌ها و هدف

```python
X = df[["study_hours", "exercises"]]
y = df["exam_score"]

print("X shape:", X.shape)
print("y shape:", y.shape)
```

- `X` معمولاً نام قراردادی ویژگی‌هاست.
- `y` معمولاً نام قراردادی هدف است.
- دو جفت کروشه در `df[["study_hours", "exercises"]]` برای انتخاب چند ستون و ساخت یک DataFrame استفاده شده‌اند.
- یک جفت کروشه در `df["exam_score"]` یک Series برمی‌گرداند.

شکل‌ها:

```text
X shape: (15, 2)
y shape: (15,)
```

یعنی ۱۵ نمونه با دو ویژگی داریم و برای هر نمونه یک نمره هدف وجود دارد.

## ۱۲. تقسیم داده به آموزش و آزمون

```python
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("Training rows:", len(X_train))
print("Testing rows:", len(X_test))
```

- `train_test_split` داده را به دو بخش تقسیم می‌کند.
- `test_size=0.2` یعنی ۲۰ درصد داده برای آزمون کنار گذاشته شود.
- `random_state=42` باعث می‌شود تقسیم تصادفی در اجراهای بعدی تکرارپذیر باشد.
- `len()` تعداد نمونه‌ها را می‌شمارد.

با ۱۵ نمونه، تعداد بخش آزمون ممکن است ۳ نمونه باشد و بقیه برای آموزش استفاده شوند.

**چرا آزمون؟** اگر مدل را فقط با داده‌ای بسنجیم که آن را حفظ یا دیده است، ممکن است عملکرد واقعی آن را بیش از اندازه خوب تصور کنیم. داده آزمون باید تا مرحله ارزیابی نهایی کنار گذاشته شود.

## ۱۳. ساخت و آموزش مدل پایه

```python
model = LinearRegression()
model.fit(X_train, y_train)
```

- `LinearRegression()` یک مدل رگرسیون خطی می‌سازد.
- `model` متغیری است که شیء مدل را نگه می‌دارد.
- `fit()` یعنی مدل پارامترهای خود را با داده آموزشی تنظیم کند.
- `X_train` ورودی‌های آموزشی و `y_train` پاسخ‌های درست آن‌ها هستند.

مدل خطی تلاش می‌کند رابطه‌ای از شکل زیر یاد بگیرد:

```text
predicted_score = a * study_hours + b * exercises + c
```

- `a` ضریب ویژگی ساعت مطالعه است.
- `b` ضریب ویژگی تعداد تمرین است.
- `c` مقدار ثابت یا عرض از مبدأ است.

این ضرایب را مدل در زمان آموزش تخمین می‌زند؛ ما آن‌ها را از پیش تعیین نکرده‌ایم.

## ۱۴. انجام پیش‌بینی

```python
predictions = model.predict(X_test)

results = pd.DataFrame({
    "actual": y_test.to_numpy(),
    "predicted": predictions
})

print(results)
```

- `predict()` برای ورودی‌های آزمون خروجی پیش‌بینی‌شده تولید می‌کند.
- `y_test.to_numpy()` مقدارهای هدف آزمون را به آرایه NumPy تبدیل می‌کند.
- جدول `results` مقدار واقعی را کنار مقدار پیش‌بینی‌شده قرار می‌دهد.

مقدارهای پیش‌بینی‌شده ممکن است اعشاری باشند؛ زیرا رگرسیون خطی لزوماً عدد صحیح تولید نمی‌کند. خروجی دقیق به نحوه تقسیم داده و نسخه کتابخانه‌ها وابسته است.

## ۱۵. ارزیابی مدل با MAE

```python
mae = mean_absolute_error(y_test, predictions)
print("MAE:", mae)
```

MAE میانگین قدرمطلق اختلاف مقدار واقعی و پیش‌بینی‌شده است.

مثلاً اگر خطاها ۲، ۳ و ۱ باشند:

```text
MAE = (2 + 3 + 1) / 3 = 2
```

در این مثال میانگین خطای مطلق ۲ واحد است. MAE کمتر معمولاً بهتر است؛ اما باید آن را در مقیاس مسئله تفسیر کرد.

## ۱۶. ارزیابی با MSE و RMSE

```python
mse = mean_squared_error(y_test, predictions)
rmse = np.sqrt(mse)

print("MSE:", mse)
print("RMSE:", rmse)
```

- MSE میانگین مربع خطاهاست.
- مربع‌کردن خطاهای بزرگ باعث می‌شود اثر آن‌ها بیشتر شود.
- `np.sqrt()` جذر عدد را محاسبه می‌کند.
- RMSE جذر MSE است و واحد آن با واحد هدف یکسان می‌شود.

RMSE به خطاهای بزرگ حساس‌تر از MAE است. هیچ معیار واحدی برای همه پروژه‌ها کافی نیست.

## ۱۷. ارزیابی با ضریب تعیین R²

```python
r2 = r2_score(y_test, predictions)
print("R2:", r2)
```

R² عملکرد مدل را نسبت به یک خط مبنای ساده که همیشه میانگین هدف را پیش‌بینی می‌کند مقایسه می‌کند.

- مقدار نزدیک به ۱ نشان‌دهنده برازش بهتر در داده ارزیابی است.
- مقدار نزدیک به صفر یعنی عملکرد تقریباً در حد پیش‌بینی میانگین است.
- مقدار منفی یعنی مدل از آن خط مبنای ساده هم بدتر عمل کرده است.

R² درصد «درستی» یا تضمین کیفیت مدل نیست؛ به‌خصوص وقتی داده آزمون بسیار کوچک باشد، باید با احتیاط تفسیر شود.

## ۱۸. مشاهده ضرایب مدل

```python
coefficients = pd.Series(
    model.coef_,
    index=X.columns
)

print("Coefficients:")
print(coefficients)
print("Intercept:", model.intercept_)
```

- `model.coef_` ضرایب ویژگی‌ها را نگه می‌دارد.
- `index=X.columns` نام ویژگی‌ها را به ضریب مربوط می‌کند.
- `model.intercept_` مقدار ثابت مدل است.

ضریب مثبت یعنی مدل در محدوده رابطه خطی آموخته‌شده، با افزایش آن ویژگی خروجی تخمینی را بیشتر می‌کند؛ اما این به‌تنهایی رابطه علت و معلولی را ثابت نمی‌کند.

## ۱۹. رسم نمودار مقدار واقعی و پیش‌بینی‌شده

```python
plt.figure(figsize=(7, 5))
plt.scatter(y_test, predictions)
plt.xlabel("Actual score")
plt.ylabel("Predicted score")
plt.title("Actual vs Predicted")
plt.grid(True)
plt.tight_layout()
plt.savefig("output/actual_vs_predicted.png")
plt.show()
```

- `figure(figsize=(7, 5))` اندازه شکل را تعیین می‌کند.
- `scatter()` نمودار پراکندگی می‌سازد.
- `xlabel()` نام محور افقی را تعیین می‌کند.
- `ylabel()` نام محور عمودی را تعیین می‌کند.
- `title()` عنوان نمودار است.
- `grid(True)` خطوط شبکه را نمایش می‌دهد.
- `tight_layout()` فاصله اجزای نمودار را مرتب می‌کند.
- `savefig()` تصویر را ذخیره می‌کند.
- `show()` نمودار را نمایش می‌دهد.

پیش از ذخیره فایل باید پوشه خروجی وجود داشته باشد؛ در بخش بعد آن را ایجاد می‌کنیم.

## ۲۰. بررسی باقیمانده‌ها (Residuals)

باقیمانده اختلاف مقدار واقعی و مقدار پیش‌بینی‌شده است:

```python
residuals = y_test.to_numpy() - predictions

plt.figure(figsize=(7, 5))
plt.scatter(predictions, residuals)
plt.axhline(y=0)
plt.xlabel("Predicted score")
plt.ylabel("Residual")
plt.title("Residual plot")
plt.grid(True)
plt.tight_layout()
plt.savefig("output/residuals.png")
plt.show()
```

اگر الگوی مشخصی در باقیمانده‌ها دیده شود، ممکن است مدل خطی بخشی از ساختار داده را یاد نگرفته باشد. با تعداد نمونه کم، نمودار فقط یک بررسی مقدماتی است.

## ۲۱. ساخت پوشه خروجی و ذخیره گزارش

برای آنکه برنامه از ابتدا بدون خطای نبود پوشه اجرا شود، از `Path` استفاده می‌کنیم:

```python
output_dir = Path("output")
output_dir.mkdir(parents=True, exist_ok=True)

report = (
    "FINAL AI PROJECT REPORT\n"
    f"Rows: {len(df)}\n"
    f"MAE: {mae:.3f}\n"
    f"MSE: {mse:.3f}\n"
    f"RMSE: {rmse:.3f}\n"
    f"R2: {r2:.3f}\n"
)

report_path = output_dir / "report.txt"
report_path.write_text(report, encoding="utf-8")

print(report)
print("Report saved to:", report_path)
```

توضیح:

- `Path("output")` مسیر پوشه خروجی را می‌سازد.
- `mkdir()` پوشه را ایجاد می‌کند.
- `parents=True` اجازه ایجاد پوشه‌های والد موردنیاز را می‌دهد.
- `exist_ok=True` اگر پوشه از قبل موجود بود، خطا نده.
- `f"...{mae:.3f}"` یک f-string است؛ مقدار متغیر را در متن قرار می‌دهد و `.3f` آن را با سه رقم اعشار نمایش می‌دهد.
- `/ "report.txt"` در شیء Path مسیر فایل داخل پوشه را می‌سازد.
- `write_text()` متن را در فایل می‌نویسد.
- `encoding="utf-8"` برای پشتیبانی درست از متن فارسی و نویسه‌های Unicode است.

در کد نمودار نیز بهتر است پوشه را پیش از `savefig` بسازیم. بنابراین ابتدای بخش رسم نمودارها، این دو خط را قرار بده:

```python
output_dir = Path("output")
output_dir.mkdir(parents=True, exist_ok=True)
```

## ۲۲. پیش‌بینی برای یک نمونه جدید

```python
new_student = pd.DataFrame({
    "study_hours": [5],
    "exercises": [8]
})

new_prediction = model.predict(new_student)

print("Estimated score:", round(float(new_prediction[0]), 2))
```

- نمونه جدید باید دقیقاً همان ستون‌هایی را داشته باشد که مدل هنگام آموزش دریافت کرده است.
- `[5]` و `[8]` فهرست‌های تک‌عضوی‌اند؛ چون مدل ورودی را به شکل جدول ردیف‌ها و ستون‌ها می‌خواهد.
- `new_prediction[0]` نخستین پیش‌بینی را انتخاب می‌کند.
- `float()` مقدار را به عدد اعشاری استاندارد تبدیل می‌کند.
- `round(..., 2)` عدد را تا دو رقم اعشار گرد می‌کند.

این عدد فقط خروجی مدل آموزشی روی داده ساختگی است؛ آن را به‌عنوان پیش‌بینی واقعی درباره یک شخص تفسیر نکن.

## ۲۳. کد کامل پروژه در یک فایل

در این قسمت نسخه یکپارچه را می‌بینی. برای جلوگیری از خطای مسیر، پوشه خروجی در ابتدای برنامه ساخته می‌شود. این کد را در فایل `main.py` قرار بده:

```python
from pathlib import Path

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error, r2_score


# 1. Create the output folder
output_dir = Path("output")
output_dir.mkdir(parents=True, exist_ok=True)

# 2. Create a small educational dataset
data = {
    "study_hours": [1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8],
    "exercises": [2, 3, 5, 4, 6, 5, 8, 7, 9, 8, 11, 10, 12, 11, 14],
    "exam_score": [35, 40, 43, 48, 52, 55, 61, 64, 69, 72, 77, 80, 84, 88, 93]
}

df = pd.DataFrame(data)

# 3. Inspect the dataset
print("First rows:")
print(df.head())
print("\nShape:", df.shape)
print("\nData types:")
print(df.dtypes)
print("\nSummary:")
print(df.describe())

# 4. Validate the data
if df.isna().any().any():
    raise ValueError("Missing values were found.")

if (df["study_hours"] < 0).any():
    raise ValueError("Study hours cannot be negative.")

if (df["exercises"] < 0).any():
    raise ValueError("Exercise count cannot be negative.")

if not df["exam_score"].between(0, 100).all():
    raise ValueError("Scores must be between 0 and 100.")

# 5. Select features and target
X = df[["study_hours", "exercises"]]
y = df["exam_score"]

# 6. Split into training and testing data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# 7. Train the model
model = LinearRegression()
model.fit(X_train, y_train)

# 8. Predict test values
predictions = model.predict(X_test)

results = pd.DataFrame({
    "actual": y_test.to_numpy(),
    "predicted": predictions
})

print("\nTest results:")
print(results)

# 9. Evaluate the model
mae = mean_absolute_error(y_test, predictions)
mse = mean_squared_error(y_test, predictions)
rmse = np.sqrt(mse)
r2 = r2_score(y_test, predictions)

print("\nEvaluation:")
print("MAE:", round(mae, 3))
print("MSE:", round(mse, 3))
print("RMSE:", round(rmse, 3))
print("R2:", round(r2, 3))

# 10. Show model coefficients
print("\nCoefficients:")
print(pd.Series(model.coef_, index=X.columns))
print("Intercept:", model.intercept_)

# 11. Plot actual versus predicted values
plt.figure(figsize=(7, 5))
plt.scatter(y_test, predictions)
plt.xlabel("Actual score")
plt.ylabel("Predicted score")
plt.title("Actual vs Predicted")
plt.grid(True)
plt.tight_layout()
plt.savefig(output_dir / "actual_vs_predicted.png")
plt.show()

# 12. Plot residuals
residuals = y_test.to_numpy() - predictions

plt.figure(figsize=(7, 5))
plt.scatter(predictions, residuals)
plt.axhline(y=0)
plt.xlabel("Predicted score")
plt.ylabel("Residual")
plt.title("Residual plot")
plt.grid(True)
plt.tight_layout()
plt.savefig(output_dir / "residuals.png")
plt.show()

# 13. Save a text report
report = (
    "FINAL AI PROJECT REPORT\n"
    f"Rows: {len(df)}\n"
    f"MAE: {mae:.3f}\n"
    f"MSE: {mse:.3f}\n"
    f"RMSE: {rmse:.3f}\n"
    f"R2: {r2:.3f}\n"
)

report_path = output_dir / "report.txt"
report_path.write_text(report, encoding="utf-8")

# 14. Predict one new educational example
new_student = pd.DataFrame({
    "study_hours": [5],
    "exercises": [8]
})

new_prediction = model.predict(new_student)

print("\nEstimated score for the example:")
print(round(float(new_prediction[0]), 2))

print("\nReport saved to:", report_path)
print("Project completed.")
```

**نکته درباره خروجی:** به علت کوچک بودن داده و تصادفی بودن تقسیم، عددهای معیار و پیش‌بینی به همین نمونه آموزشی وابسته‌اند. اگر داده‌ها را تغییر دهی، خروجی نیز تغییر می‌کند. به‌جای حفظ کردن یک عدد، روش ارزیابی و تفسیر آن را یاد بگیر.

## ۲۴. اجرای پروژه

در ترمینال، مطمئن شو مسیر فعلی همان پوشه پروژه است و اجرا کن:

```bash
python main.py
```

پس از اجرای موفق، پوشه `output` باید این فایل‌ها را داشته باشد:

```text
output/
    actual_vs_predicted.png
    residuals.png
    report.txt
```

اگر نمودار در پنجره جداگانه باز شد، آن را ببند تا اجرای برنامه ادامه پیدا کند.

## ۲۵. خطاهای رایج و راه‌حل‌ها

### خطای ModuleNotFoundError

نمونه:

```text
ModuleNotFoundError: No module named 'pandas'
```

معنی: بسته Pandas در همان محیط Python که برنامه را اجرا می‌کند در دسترس نیست.

راه بررسی:

```bash
python -m pip show pandas
```

اگر نصب نیست و اینترنت/سازگاری اجازه می‌دهد:

```bash
python -m pip install pandas
```

### خطای FileNotFoundError هنگام ذخیره نمودار

معنی: پوشه مقصد وجود ندارد یا مسیر اشتباه است. از `Path.mkdir(parents=True, exist_ok=True)` پیش از ذخیره فایل استفاده کن.

### خطای نام ستون

اگر نام ستون را اشتباه بنویسی، Pandas ممکن است `KeyError` بدهد. نام‌ها را با دستور زیر بررسی کن:

```python
print(df.columns.tolist())
```

### خطای شکل ورودی مدل

مدل آموزش‌دیده دو ویژگی دریافت کرده است. اگر هنگام پیش‌بینی فقط یک ستون یا سه ستون بدهی، تعداد ویژگی‌ها با آموزش یکسان نیست. نام و تعداد ستون‌ها را بررسی کن.

### تفاوت ترتیب ستون‌ها

هنگام پیش‌بینی، ترتیب و نام ویژگی‌ها را مطابق زمان آموزش نگه دار. استفاده از DataFrame با نام ستون‌های درست کمک می‌کند.

### نتیجه بسیار خوب روی داده آموزش، ضعیف روی آزمون

ممکن است مدل بیش‌برازش کرده باشد، داده کم باشد، داده آزمون نماینده مناسبی نباشد یا مسئله پیچیده‌تر از مدل انتخابی باشد. داده بیشتر و ارزیابی مناسب لازم است.

## ۲۶. بهبود علمی پروژه

این پروژه عمداً ساده است. برای نزدیک شدن به کار حرفه‌ای، این مراحل را یاد بگیر:

1. داده واقعی و مجاز با تعریف روشن ستون‌ها تهیه کن.
2. منبع داده و روش جمع‌آوری را مستند کن.
3. توزیع ویژگی‌ها و هدف را با نمودار بررسی کن.
4. داده‌های پرت را بررسی کن؛ هر مقدار دورافتاده الزاماً اشتباه نیست.
5. یک مدل پایه را با مدل‌های دیگر مقایسه کن.
6. در صورت نیاز از اعتبارسنجی متقابل استفاده کن.
7. هرگونه تبدیل داده را فقط با داده آموزشی یاد بگیر تا نشت داده رخ ندهد.
8. معیار ارزیابی را با هدف پروژه انتخاب کن.
9. محدودیت‌ها و عدم قطعیت را در گزارش بنویس.
10. کد را به توابع کوچک تقسیم کن تا نگهداری آن آسان شود.

## ۲۷. نسخه تابع‌محور: مرتب‌سازی کد

در برنامه‌های بزرگ، بهتر است هر کار در یک تابع مستقل انجام شود. نمونه ساده:

```python
def create_dataframe(data):
    """Convert a dictionary into a Pandas DataFrame."""
    return pd.DataFrame(data)


def split_features_target(frame):
    """Return the input features and target column."""
    X = frame[["study_hours", "exercises"]]
    y = frame["exam_score"]
    return X, y


def train_regression_model(X_train, y_train):
    """Create and train a linear regression model."""
    model = LinearRegression()
    model.fit(X_train, y_train)
    return model
```

- `def` برای تعریف تابع است.
- نام تابع باید نشان دهد چه کاری انجام می‌دهد.
- پرانتزها محل پارامترهای ورودی‌اند.
- `return` نتیجه را به فراخواننده برمی‌گرداند.
- متن سه‌نقل‌قولی در ابتدای تابع، docstring یا توضیح تابع است.

## ۲۸. پروژه عملی دوم: مقایسه دو مدل

**هدف:** یک مدل ساده را با یک مدل دیگر مقایسه کنیم. از داده آموزشی همان پروژه استفاده می‌کنیم.

```python
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import mean_absolute_error

linear_model = LinearRegression()
tree_model = DecisionTreeRegressor(max_depth=2, random_state=42)

linear_model.fit(X_train, y_train)
tree_model.fit(X_train, y_train)

linear_predictions = linear_model.predict(X_test)
tree_predictions = tree_model.predict(X_test)

print(
    "Linear MAE:",
    mean_absolute_error(y_test, linear_predictions)
)

print(
    "Tree MAE:",
    mean_absolute_error(y_test, tree_predictions)
)
```

درخت تصمیم با تقسیم‌های متوالی داده را به ناحیه‌هایی تقسیم می‌کند. `max_depth=2` عمق درخت را محدود می‌کند. درخت عمیق‌تر می‌تواند الگوهای پیچیده‌تری یاد بگیرد، اما خطر بیش‌برازش هم افزایش می‌یابد.

**نکته:** یک بار تقسیم آزمون برای نتیجه‌گیری قطعی درباره برتری مدل کافی نیست؛ برای مقایسه جدی‌تر از اعتبارسنجی متقابل استفاده کن.

## ۲۹. پروژه عملی سوم: تحلیل همبستگی

**هدف:** رابطه خطی احتمالی بین ستون‌های عددی را بررسی کنیم.

```python
correlation = df.corr(numeric_only=True)

print(correlation)

plt.figure(figsize=(6, 5))
plt.imshow(correlation, aspect="auto")
plt.xticks(range(len(correlation.columns)), correlation.columns, rotation=30)
plt.yticks(range(len(correlation.columns)), correlation.columns)
plt.colorbar(label="Correlation")
plt.title("Feature Correlation")
plt.tight_layout()
plt.savefig(output_dir / "correlation.png")
plt.show()
```

- `corr()` همبستگی ستون‌های عددی را محاسبه می‌کند.
- همبستگی مثبت یعنی دو متغیر در داده معمولاً هم‌جهت تغییر می‌کنند.
- همبستگی منفی یعنی معمولاً در جهت مخالف تغییر می‌کنند.
- همبستگی نزدیک صفر نشان‌دهنده نبود رابطه خطی قوی است، نه نبود هر نوع رابطه.
- همبستگی علت و معلول را اثبات نمی‌کند.

## ۳۰. تمرین‌های مرحله‌ای همراه با پاسخ

### تمرین ۱: نمایش ده ردیف اول

**پرسش:** کدام دستور ده ردیف نخست را نمایش می‌دهد؟

**پاسخ:**

```python
print(df.head(10))
```

عدد ۱۰ تعداد ردیف‌های درخواستی را تعیین می‌کند.

### تمرین ۲: انتخاب یک ستون

**پرسش:** چگونه فقط ستون ساعت مطالعه را نمایش می‌دهیم؟

**پاسخ:**

```python
print(df["study_hours"])
```

### تمرین ۳: محاسبه میانگین نمره

**پاسخ:**

```python
average_score = df["exam_score"].mean()
print(average_score)
```

### تمرین ۴: بیشترین تعداد تمرین

**پاسخ:**

```python
print(df["exercises"].max())
```

### تمرین ۵: فیلتر دانشجویان با حداقل پنج ساعت مطالعه

**پاسخ:**

```python
selected = df[df["study_hours"] >= 5]
print(selected)
```

علامت `>=` یعنی بزرگ‌تر یا مساوی.

### تمرین ۶: مرتب‌سازی بر اساس نمره

**پاسخ:**

```python
sorted_data = df.sort_values("exam_score", ascending=False)
print(sorted_data)
```

`ascending=False` یعنی مرتب‌سازی نزولی.

### تمرین ۷: تعداد ردیف‌ها

**پاسخ:**

```python
print(len(df))
```

### تمرین ۸: پیش‌بینی یک نمونه

**پاسخ:**

```python
sample = pd.DataFrame({
    "study_hours": [6],
    "exercises": [10]
})

print(model.predict(sample))
```

### تمرین ۹: ذخیره جدول نتایج

**پاسخ:**

```python
results.to_csv(output_dir / "predictions.csv", index=False)
```

پارامتر `index=False` مانع ذخیره شدن شماره ردیف به‌عنوان ستون اضافی می‌شود.

### تمرین ۱۰: ذخیره مدل

**پاسخ پیشنهادی با Joblib:**

```python
import joblib

joblib.dump(model, output_dir / "score_model.joblib")
```

برای بارگذاری:

```python
loaded_model = joblib.load(output_dir / "score_model.joblib")
```

فایل مدل را فقط از منبع قابل اعتماد بارگذاری کن؛ فایل‌های pickle/joblib ناشناس می‌توانند خطر امنیتی داشته باشند. نسخه کتابخانه‌ها را هنگام نگهداری مدل مستند کن.

## ۳۱. تمرین‌های مستقل برای تسلط

این تمرین‌ها را ابتدا خودت حل کن و سپس پاسخ پیشنهادی را بررسی کن.

### تمرین ۱۱

ستونی به نام `attendance` با تعداد روزهای حضور به داده اضافه کن. آن را به‌عنوان ویژگی سوم وارد مدل کن.

**راهنمای پاسخ:** برای همه ۱۵ ردیف، ۱۵ مقدار فراهم کن و سپس نام ستون را به فهرست ویژگی‌های `X` اضافه کن. تعداد ورودی‌ها باید در آموزش و پیش‌بینی یکسان باشد.

### تمرین ۱۲

میانه نمره را محاسبه کن.

**پاسخ:**

```python
print(df["exam_score"].median())
```

### تمرین ۱۳

فقط ردیف‌هایی را نمایش بده که نمره آن‌ها بیشتر از ۷۰ است.

**پاسخ:**

```python
print(df[df["exam_score"] > 70])
```

### تمرین ۱۴

نمودار ساعت مطالعه در برابر نمره را رسم کن.

**پاسخ:**

```python
plt.scatter(df["study_hours"], df["exam_score"])
plt.xlabel("Study hours")
plt.ylabel("Exam score")
plt.title("Study hours and score")
plt.show()
```

### تمرین ۱۵

تعداد مقدارهای یکتا در ستون تعداد تمرین را پیدا کن.

**پاسخ:**

```python
print(df["exercises"].nunique())
```

### تمرین ۱۶

جدول را بر اساس ساعت مطالعه صعودی مرتب کن.

**پاسخ:**

```python
print(df.sort_values("study_hours"))
```

### تمرین ۱۷

خطای مطلق هر نمونه آزمون را به جدول نتایج اضافه کن.

**پاسخ:**

```python
results["absolute_error"] = (
    results["actual"] - results["predicted"]
).abs()

print(results)
```

### تمرین ۱۸

نتایج را در CSV ذخیره کن.

**پاسخ:**

```python
results.to_csv(output_dir / "results.csv", index=False)
```

### تمرین ۱۹

بررسی کن آیا نمره‌ای خارج از بازه صفر تا صد وجود دارد.

**پاسخ:**

```python
invalid_scores = ~df["exam_score"].between(0, 100)
print(df[invalid_scores])
```

علامت `~` در اینجا نتیجه شرط بولی را معکوس می‌کند.

### تمرین ۲۰

توضیح بده چرا نباید داده آزمون را برای تنظیم مکرر مدل استفاده کنیم.

**پاسخ:** چون در آن صورت تصمیم‌های ما به اطلاعات آزمون وابسته می‌شود و آزمون دیگر ارزیابی مستقل نخواهد بود. برای انتخاب مدل و تنظیم پارامترها از داده آموزشی و اعتبارسنجی استفاده می‌کنیم و آزمون را برای ارزیابی نهایی نگه می‌داریم.

## ۳۲. آزمون پایان درس

**۱. ویژگی (Feature) چیست؟**

الف) خروجی مدل  
ب) اطلاعات ورودی مدل  
ج) نام فایل  
د) خطای برنامه

**پاسخ: ب**

**۲. هدف (Target) در این پروژه کدام است؟**

الف) ساعت مطالعه  
ب) تعداد تمرین  
ج) نمره آزمون  
د) نام ستون

**پاسخ: ج**

**۳. کاربرد `train_test_split` چیست؟**

الف) رسم نمودار  
ب) تقسیم داده  
ج) ذخیره فایل  
د) حذف Python

**پاسخ: ب**

**۴. `fit()` چه کاری انجام می‌دهد؟**

الف) آموزش مدل  
ب) حذف جدول  
ج) چاپ متن  
د) ساخت پوشه

**پاسخ: الف**

**۵. MAE چه چیزی را اندازه می‌گیرد؟**

الف) تعداد ستون‌ها  
ب) میانگین قدرمطلق خطا  
ج) تعداد فایل‌ها  
د) سرعت اینترنت

**پاسخ: ب**

**۶. آیا همبستگی علت و معلول را ثابت می‌کند؟**

الف) بله، همیشه  
ب) خیر  
ج) فقط در Python  
د) فقط در نمودار

**پاسخ: ب**

**۷. چرا داده آزمون را کنار می‌گذاریم؟**

الف) برای مستقل‌تر بودن ارزیابی  
ب) برای حذف همه داده‌ها  
ج) برای افزایش حجم فایل  
د) برای تغییر نام مدل

**پاسخ: الف**

**۸. کاربرد `to_csv()` چیست؟**

الف) آموزش مدل  
ب) ذخیره جدول در فایل CSV  
ج) رسم تصویر  
د) نصب کتابخانه

**پاسخ: ب**

**۹. R² منفی چه معنایی می‌تواند داشته باشد؟**

الف) مدل حتماً کامل است  
ب) مدل از پیش‌بینی میانگین بدتر عمل کرده است  
ج) همه داده‌ها خالی‌اند  
د) برنامه متوقف شده است

**پاسخ: ب**

**۱۰. کدام مورد یک محدودیت داده ساختگی کوچک است؟**

الف) همیشه نماینده دنیای واقعی است  
ب) برای نتیجه‌گیری واقعی کافی نیست  
ج) هرگز قابل اجرا نیست  
د) نیازمند اینترنت دائمی است

**پاسخ: ب**

## ۳۳. واژه‌نامه درس

| واژه | معنی ساده |
|---|---|
| Dataset | مجموعه داده |
| Row | ردیف جدول |
| Column | ستون جدول |
| Feature | ویژگی یا ورودی |
| Target | هدف یا خروجی مورد پیش‌بینی |
| Regression | رگرسیون؛ پیش‌بینی مقدار عددی |
| Classification | طبقه‌بندی |
| Training | آموزش |
| Testing | آزمون |
| Prediction | پیش‌بینی |
| Model | مدل |
| Parameter | پارامتر آموخته‌شده |
| MAE | میانگین قدرمطلق خطا |
| MSE | میانگین مربع خطا |
| RMSE | جذر میانگین مربع خطا |
| R² | ضریب تعیین |
| Residual | باقیمانده یا اختلاف واقعی و پیش‌بینی |
| Correlation | همبستگی |
| Overfitting | بیش‌برازش |
| Data leakage | نشت اطلاعات از داده ارزیابی به فرایند آموزش |
| Validation | اعتبارسنجی |
| Baseline | مدل یا روش پایه برای مقایسه |
| Reproducibility | تکرارپذیری نتیجه |

## ۳۴. چک‌لیست تکمیل پروژه

- [ ] توانستم محیط Python را بررسی کنم.
- [ ] کتابخانه‌ها را وارد کردم.
- [ ] جدول داده را ساختم.
- [ ] ابعاد و نوع ستون‌ها را بررسی کردم.
- [ ] مقدارهای خالی و تکراری را بررسی کردم.
- [ ] ویژگی‌ها و هدف را جدا کردم.
- [ ] داده را به آموزش و آزمون تقسیم کردم.
- [ ] مدل را آموزش دادم.
- [ ] پیش‌بینی انجام دادم.
- [ ] MAE، MSE، RMSE و R² را محاسبه کردم.
- [ ] نمودارها را ذخیره کردم.
- [ ] گزارش متنی ساختم.
- [ ] محدودیت‌های پروژه را توضیح دادم.

## ۳۵. پروژه توسعه‌ای: داده را از CSV بخوان

پس از اینکه پروژه اصلی را اجرا کردی، می‌توانی داده را از یک فایل CSV بخوانی. ابتدا فایلی به نام `students.csv` با ستون‌های زیر بساز:

```csv
study_hours,exercises,exam_score
1,2,35
2,3,40
2,5,43
3,4,48
3,6,52
4,5,55
4,8,61
5,7,64
5,9,69
6,8,72
6,11,77
7,10,80
7,12,84
8,11,88
8,14,93
```

سپس:

```python
df = pd.read_csv("students.csv")

print(df.head())
print(df.shape)
```

- `read_csv()` فایل CSV را می‌خواند.
- اگر فایل در پوشه دیگری باشد، باید مسیر درست آن را بدهی.
- اگر فایل پیدا نشود، مسیر فعلی برنامه و نام فایل را بررسی کن.

## ۳۶. توسعه پروژه به شکل حرفه‌ای‌تر

برای تبدیل این نمونه آموزشی به پروژه قابل نگهداری:

- بخش بارگذاری داده را در تابع جدا قرار بده.
- اعتبارسنجی ستون‌ها را مستقل کن.
- آموزش مدل را در تابع جدا انجام بده.
- معیارهای ارزیابی را در یک تابع جمع کن.
- مسیر فایل‌ها را با `Path` مدیریت کن.
- نسخه Python و کتابخانه‌ها را در README ثبت کن.
- داده خام را از داده پردازش‌شده جدا نگه دار.
- نتایج هر آزمایش را با تاریخ و تنظیمات ثبت کن.
- هرگز اطلاعات شخصی دانش‌آموزان را بدون اجازه و ضرورت جمع‌آوری نکن.
- پیش از استفاده واقعی، کیفیت داده، سوگیری، حریم خصوصی و پیامدهای خطا را بررسی کن.

## ۳۷. جمع‌بندی مسیر پروژه

اکنون یک چرخه پایه یادگیری ماشین را شناختی: داده را ساختی، جدول را بررسی کردی، ویژگی و هدف را تعیین کردی، مدل را آموزش دادی، پیش‌بینی گرفتی، معیارها را محاسبه کردی و گزارش و نمودار ساختی.

این پایان یادگیری هوش مصنوعی نیست؛ بلکه نقطه‌ای است که مفاهیم چند درس قبلی در یک کار عملی به هم متصل می‌شوند. برای تسلط، پروژه را با داده‌های متفاوت دوباره اجرا کن و توضیح بده هر تغییر چه اثری بر نتیجه گذاشته است.
