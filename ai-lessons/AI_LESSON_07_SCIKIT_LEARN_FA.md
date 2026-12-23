# آزمایشگاه هوش مصنوعی — درس ۷
# یادگیری ماشین با Scikit-learn؛ از نخستین داده تا ساخت و ارزیابی مدل

**سطح:** از صفر تا ساخت مدل‌های مقدماتی  
**پیش‌نیاز:** آشنایی مقدماتی با Python، NumPy، Pandas و مفاهیم آمار و احتمال درس‌های قبلی.  
**هدف نهایی:** بتوانی یک مسئله ساده را به مسئله یادگیری ماشین تبدیل کنی، داده را آماده کنی، مدل را آموزش بدهی، پیش‌بینی بگیری و عملکرد آن را با معیار مناسب ارزیابی کنی.

> این درس قرار نیست فقط چند دستور آماده را حفظ کنی. در هر مرحله توضیح می‌دهیم چرا آن کار را انجام می‌دهیم، هر بخش کد چه معنایی دارد، خروجی چگونه تفسیر می‌شود و چه اشتباه‌هایی ممکن است رخ دهد.

---

## ۱. یادگیری ماشین چیست؟

یادگیری ماشین (Machine Learning یا ML) شاخه‌ای از هوش مصنوعی است که در آن رایانه با استفاده از داده‌ها و یک روش یادگیری، الگویی را می‌آموزد و از آن برای پیش‌بینی یا تصمیم‌گیری درباره داده‌های تازه استفاده می‌کند.

در برنامه‌نویسی معمولی، برنامه‌نویس معمولاً قانون‌ها را به‌صورت مستقیم می‌نویسد:

- ورودی دریافت کن؛
- اگر شرطی برقرار بود، نتیجه مشخصی بده؛
- در غیر آن، مسیر دیگری اجرا کن.

اما در یادگیری ماشین، به جای نوشتن تمام قانون‌های تصمیم‌گیری، نمونه‌های داده و پاسخ‌های درست را در اختیار الگوریتم قرار می‌دهیم تا رابطه‌ای را از آن‌ها یاد بگیرد.

**مثال ساده:** می‌خواهیم قیمت یک خانه را بر اساس مساحت آن تخمین بزنیم. به جای نوشتن یک قانون قطعی برای همه خانه‌ها، نمونه‌هایی از مساحت و قیمت خانه‌ها را به مدل می‌دهیم. مدل رابطه‌ای تقریبی یاد می‌گیرد و برای خانه‌ای که قبلاً ندیده است، قیمت پیش‌بینی می‌کند.

مدل یادگیری ماشین حقیقت قطعی را تضمین نمی‌کند؛ خروجی آن تخمینی بر اساس داده و فرض‌های روش انتخابی است.

## ۲. تفاوت هوش مصنوعی، یادگیری ماشین و یادگیری عمیق

این سه اصطلاح به هم مرتبط‌اند، اما یکسان نیستند:

1. **هوش مصنوعی (Artificial Intelligence / AI):** حوزه گسترده ساخت سیستم‌هایی که کارهای نیازمند توانایی‌های هوشمندانه را انجام می‌دهند.
2. **یادگیری ماشین (Machine Learning / ML):** بخشی از هوش مصنوعی که در آن سیستم از داده الگو می‌آموزد.
3. **یادگیری عمیق (Deep Learning / DL):** بخشی از یادگیری ماشین که از شبکه‌های عصبی چندلایه استفاده می‌کند.

Scikit-learn کتابخانه‌ای برای بسیاری از روش‌های کلاسیک یادگیری ماشین است. برای شروع، مدل‌های ساده آن بسیار مناسب‌اند؛ در این درس سراغ ساخت شبکه عصبی عمیق نمی‌رویم.

## ۳. کتابخانه Scikit-learn چیست؟

**Scikit-learn** که معمولاً «سای‌کیت‌لِرن» خوانده می‌شود، کتابخانه‌ای رایگان و متن‌باز Python برای یادگیری ماشین است.

این کتابخانه ابزارهایی برای موارد زیر فراهم می‌کند:
- آماده‌سازی داده؛
- تقسیم داده به بخش‌های آموزش و آزمون؛
- طبقه‌بندی (Classification)؛
- رگرسیون (Regression)؛
- خوشه‌بندی (Clustering)؛
- ارزیابی مدل؛
- ساخت زنجیره پردازش (Pipeline).

نامی که برای نصب استفاده می‌کنیم `scikit-learn` است، اما نامی که در کد وارد می‌کنیم `sklearn` است.

## ۴. نصب کتابخانه‌ها

برای تمرین‌های این درس به Python و این کتابخانه‌ها نیاز داریم:
- `scikit-learn`
- `numpy`
- `pandas`
- `matplotlib`

در ترمینال محیط Python خود اجرا کن:

```bash
python -m pip install -U scikit-learn numpy pandas matplotlib
```

توضیح دستور:
- `python`: اجرای Python؛
- `-m pip`: اجرای ابزار نصب بسته‌ها از طریق Python؛
- `install`: نصب بسته؛
- `-U`: به‌روزرسانی بسته در صورت نیاز؛
- نام‌ها: کتابخانه‌هایی که نصب می‌شوند.

برای بررسی نصب:

```python
import sklearn
import numpy
import pandas
import matplotlib

print("Scikit-learn:", sklearn.__version__)
print("NumPy:", numpy.__version__)
print("Pandas:", pandas.__version__)
print("Matplotlib:", matplotlib.__version__)
```

اگر نسخه‌ها چاپ شدند، کتابخانه‌ها قابل واردکردن‌اند. اگر اینترنت یا نصب بسته‌ها در دسترس نیست، می‌توانی ابتدا بخش‌های مفهومی را بخوانی و کدها را زمانی اجرا کنی که کتابخانه‌ها نصب باشند.

## ۵. اصطلاح‌های اصلی یادگیری ماشین

پیش از کدنویسی باید چند واژه را دقیق بشناسیم.

### ۵.۱ نمونه (Sample)

یک ردیف یا مورد از داده‌ها. در جدول خانه‌ها، هر خانه یک نمونه است.

### ۵.۲ ویژگی (Feature)

اطلاعاتی که برای پیش‌بینی در اختیار مدل می‌گذاریم. مثلاً مساحت و تعداد اتاق‌های یک خانه ویژگی‌اند.

### ۵.۳ هدف یا برچسب (Target / Label)

چیزی که می‌خواهیم مدل پیش‌بینی کند. در مسئله قیمت خانه، قیمت هدف است.

### ۵.۴ مدل (Model)

روش یا ساختاری که پس از دیدن داده آموزشی، رابطه‌ای را یاد می‌گیرد.

### ۵.۵ آموزش (Training)

فرایندی که مدل در آن از داده آموزشی الگو می‌آموزد.

### ۵.۶ پیش‌بینی (Prediction)

استفاده از مدل آموزش‌دیده برای تخمین هدف یک نمونه تازه.

### ۵.۷ پارامتر و اَبَرپارامتر

- **پارامتر (Parameter):** مقداری که مدل در جریان آموزش از داده یاد می‌گیرد؛ مانند ضرایب یک رگرسیون خطی.
- **ابرپارامتر (Hyperparameter):** تنظیمی که پیش از آموزش انتخاب می‌کنیم؛ مانند تعداد همسایه‌ها در KNN.

این دو را با هم اشتباه نکن. پارامتر از داده یاد گرفته می‌شود؛ ابرپارامتر تنظیمی است که ما برای روش انتخاب می‌کنیم.

## ۶. جدول داده و شکل X و y

در Scikit-learn معمولاً داده ورودی را با `X` و هدف را با `y` نشان می‌دهیم.

- `X`: ویژگی‌ها؛ معمولاً آرایه دوبعدی با شکل «تعداد نمونه‌ها × تعداد ویژگی‌ها».
- `y`: هدف؛ معمولاً آرایه یک‌بعدی با یک مقدار برای هر نمونه.

مثال:

| مساحت خانه (متر مربع) | تعداد اتاق | قیمت آموزشی |
|---:|---:|---:|
| ۵۰ | ۱ | ۱۰۰ |
| ۷۰ | ۲ | ۱۴۰ |
| ۹۰ | ۲ | ۱۸۰ |
| ۱۱۰ | ۳ | ۲۲۰ |

در این مثال:
- دو ستون نخست ویژگی‌ها هستند؛
- ستون قیمت هدف است؛
- هر ردیف یک نمونه است.

در کد، X باید دو ستون داشته باشد و y یک مقدار برای هر ردیف.

## ۷. نخستین مثال: آماده‌کردن X و y

```python
import numpy as np

X = np.array([
    [50, 1],
    [70, 2],
    [90, 2],
    [110, 3]
])

y = np.array([100, 140, 180, 220])

print("X shape:", X.shape)
print("y shape:", y.shape)
print("First sample:", X[0])
print("First target:", y[0])
```

خروجی:

```text
X shape: (4, 2)
y shape: (4,)
First sample: [50  1]
First target: 100
```

توضیح خط‌به‌خط:
1. `import numpy as np`: کتابخانه NumPy را با نام کوتاه `np` وارد می‌کند.
2. `np.array(...)`: فهرست‌ها را به آرایه NumPy تبدیل می‌کند.
3. هر فهرست داخلی در X یک ردیف و دو ویژگی دارد.
4. `y` چهار مقدار هدف دارد؛ بنابراین با چهار ردیف X هماهنگ است.
5. `shape`: شکل آرایه را نشان می‌دهد.
6. `X[0]`: ردیف نخست را انتخاب می‌کند؛ شماره‌گذاری از صفر آغاز می‌شود.
7. `y[0]`: هدف مربوط به نمونه نخست را می‌دهد.

**قاعده مهم:** تعداد نمونه‌های X و y باید برابر باشد؛ وگرنه مدل نمی‌تواند هر ردیف را به هدف درست آن وصل کند.

## ۸. انواع اصلی یادگیری ماشین

### ۸.۱ یادگیری نظارت‌شده (Supervised Learning)

در یادگیری نظارت‌شده، داده آموزشی هم ویژگی دارد و هم پاسخ درست یا هدف.

دو مسئله پرکاربرد آن:
- رگرسیون؛
- طبقه‌بندی.

مثال: ویژگی خانه و قیمت شناخته‌شده آن را به مدل می‌دهیم تا قیمت خانه تازه را تخمین بزند.

### ۸.۲ یادگیری بدون نظارت (Unsupervised Learning)

در یادگیری بدون نظارت، داده ویژگی دارد، اما برچسب یا پاسخ از پیش تعیین‌شده نداریم. مدل تلاش می‌کند ساختار یا گروه‌های موجود در داده را پیدا کند.

مثال: گروه‌بندی مشتریان بر اساس الگوهای خرید، بدون اینکه از قبل گروه هر مشتری را بدانیم.

### ۸.۳ یادگیری تقویتی (Reinforcement Learning)

در یادگیری تقویتی، عامل با محیط تعامل می‌کند و بر اساس پاداش یا جریمه، رفتار خود را بهبود می‌دهد. این روش در بعضی مسائل بازی، رباتیک و کنترل استفاده می‌شود.

در این درس تمرکز اصلی بر یادگیری نظارت‌شده است.

## ۹. رگرسیون چیست؟

رگرسیون (Regression) زمانی استفاده می‌شود که هدف، یک مقدار عددی باشد.

نمونه هدف‌های عددی:
- قیمت خانه؛
- زمان تحویل؛
- دمای فردا؛
- مقدار فروش.

مثال: اگر هدف ما پیش‌بینی قیمت خانه به واحد فرضی باشد، مسئله رگرسیون است.

مدل رگرسیون لزوماً پیش‌بینی کاملاً درست نمی‌دهد. باید خطای پیش‌بینی آن را با داده‌ای که در آموزش استفاده نشده است بسنجیم.

## ۱۰. طبقه‌بندی چیست؟

طبقه‌بندی (Classification) زمانی استفاده می‌شود که هدف یکی از دسته‌ها یا کلاس‌های مشخص باشد.

مثال:
- پیام: عادی یا هرزنامه؛
- تصویر: گربه یا سگ؛
- وضعیت درخواست: پذیرفته یا ردشده.

در طبقه‌بندی دودویی دو کلاس داریم. در طبقه‌بندی چندکلاسه بیش از دو کلاس وجود دارد.

خروجی مدل ممکن است کلاس پیش‌بینی‌شده یا امتیاز/احتمال مربوط به کلاس‌ها باشد؛ این به مدل و روش فراخوانی بستگی دارد.

## ۱۱. تقسیم داده به آموزش و آزمون

چرا داده را تقسیم می‌کنیم؟

اگر مدل را با تمام داده آموزش بدهیم و سپس عملکردش را روی همان داده بسنجیم، فقط می‌فهمیم روی نمونه‌هایی که دیده چگونه عمل کرده است. اما هدف ما عملکرد روی داده تازه است.

به همین دلیل داده را معمولاً به دو بخش تقسیم می‌کنیم:

- **داده آموزش (Training Set):** برای یادگیری مدل؛
- **داده آزمون (Test Set):** برای ارزیابی نهایی روی نمونه‌هایی که در آموزش استفاده نشده‌اند.

گاهی بخش سومی به نام اعتبارسنجی (Validation Set) هم داریم که برای انتخاب تنظیمات مدل استفاده می‌شود.

### کد تقسیم داده

```python
from sklearn.model_selection import train_test_split
import numpy as np

X = np.array([[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]])
y = np.array([2, 4, 6, 8, 10, 12, 14, 16, 18, 20])

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

print("Training samples:", len(X_train))
print("Testing samples:", len(X_test))
```

خروجی:

```text
Training samples: 8
Testing samples: 2
```

توضیح:
- `train_test_split`: تابع تقسیم داده است.
- `test_size=0.2`: بیست درصد نمونه‌ها را برای آزمون کنار می‌گذارد.
- `random_state=42`: انتخاب تصادفی را برای تکرارپذیری ثابت می‌کند.
- چهار خروجی: ویژگی آموزش، ویژگی آزمون، هدف آموزش و هدف آزمون.

عدد ۴۲ عدد جادویی نیست؛ هر عدد صحیح ثابتی می‌تواند برای تکرارپذیری استفاده شود.

**نکته:** در داده‌های زمانی نباید بدون بررسی، داده را کاملاً تصادفی تقسیم کرد؛ معمولاً داده‌های قدیمی‌تر برای آموزش و داده‌های جدیدتر برای آزمون نگه داشته می‌شوند تا ترتیب زمان حفظ شود.

## ۱۲. نشت داده (Data Leakage)

نشت داده زمانی رخ می‌دهد که اطلاعاتی از آزمون یا از آینده، مستقیم یا غیرمستقیم وارد فرایند آموزش شود. در این حالت ارزیابی ظاهراً خوب است، اما در استفاده واقعی نتیجه ضعیف‌تر می‌شود.

نمونه اشتباه:
1. ابتدا کل داده را با یک روش وابسته به داده، مانند محاسبه میانگین و مقیاس‌بندی، تبدیل کنیم؛
2. سپس آن را به آموزش و آزمون تقسیم کنیم.

روش درست معمولاً این است:
1. ابتدا داده را تقسیم کنیم؛
2. تبدیل‌ها را فقط با داده آموزش یاد بگیریم؛
3. همان تبدیل یادگرفته‌شده را روی داده آزمون اعمال کنیم.

در ادامه با Pipeline این اصل را عملی می‌کنیم.

## ۱۳. نخستین مدل رگرسیون خطی

رگرسیون خطی (Linear Regression) تلاش می‌کند رابطه‌ای خطی میان ویژگی‌ها و هدف پیدا کند.

در حالت یک ویژگی، شکل ساده رابطه:

[
\hat{y}=a x+b
]

- `x`: ویژگی ورودی؛
- `ŷ`: مقدار پیش‌بینی‌شده؛
- `a`: ضریب یا شیب؛
- `b`: عرض از مبدأ.

علامت کلاه روی y یعنی مقدار پیش‌بینی‌شده، نه مقدار واقعی.

### کد کامل مدل

```python
import numpy as np
from sklearn.linear_model import LinearRegression

# Feature: house area
X = np.array([[50], [60], [70], [80], [90]])
# Target: example house price
y = np.array([100, 120, 140, 160, 180])

model = LinearRegression()

model.fit(X, y)

new_house = np.array([[100]])
prediction = model.predict(new_house)

print("Prediction:", prediction[0])
print("Slope:", model.coef_[0])
print("Intercept:", model.intercept_)
```

خروجی:

```text
Prediction: 200.0
Slope: 2.0
Intercept: 0.0
```

توضیح خط‌به‌خط:
1. `LinearRegression` کلاس مدل رگرسیون خطی را وارد می‌کند.
2. X آرایه دوبعدی است؛ هر ردیف یک خانه و یک ویژگی مساحت دارد.
3. y قیمت آموزشی متناظر با هر خانه است.
4. `model = LinearRegression()`: یک نمونه از مدل می‌سازد.
5. `fit(X, y)`: مدل را با داده آموزش می‌دهد.
6. `new_house`: مساحت خانه تازه را در قالب دوبعدی نگهداری می‌کند.
7. `predict()`: قیمت تخمینی را محاسبه می‌کند.
8. `coef_`: ضریب یادگرفته‌شده را نشان می‌دهد.
9. `intercept_`: عرض از مبدأ یادگرفته‌شده را نشان می‌دهد.

**توجه:** داده این مثال ساختگی و بسیار ساده است تا مفهوم را روشن کند. قیمت واقعی خانه به عوامل بسیاری وابسته است و این مدل آموزشی برای تصمیم واقعی قیمت‌گذاری مناسب نیست.

## ۱۴. چرا X دوبعدی است؟

حتی اگر فقط یک ویژگی داشته باشیم، Scikit-learn معمولاً X را با شکل دوبعدی می‌خواهد:
- درست: `[[50], [60], [70]]`
- معمولاً نادرست برای X: `[50, 60, 70]`

چرا؟ چون قالب استاندارد X این است:

`(تعداد نمونه‌ها، تعداد ویژگی‌ها)`

اگر ۳ نمونه و ۱ ویژگی داشته باشیم، شکل X برابر `(3, 1)` است.

برای تبدیل فهرست یک‌بعدی:

```python
import numpy as np

areas = np.array([50, 60, 70])

X = areas.reshape(-1, 1)

print(X)
print(X.shape)
```

خروجی:

```text
[[50]
 [60]
 [70]]
(3, 1)
```

در `reshape(-1, 1)`:
- عدد ۱ یعنی یک ستون ویژگی؛
- `-1` به NumPy می‌گوید تعداد ردیف‌ها را بر اساس تعداد عناصر تعیین کند.

## ۱۵. معیارهای ارزیابی رگرسیون

برای ارزیابی رگرسیون، پیش‌بینی را با مقدار واقعی مقایسه می‌کنیم.

### ۱۵.۱ خطای مطلق میانگین (MAE)

[
MAE=\frac{1}{n}\sum_{i=1}^{n}|y_i-\hat{y}_i|
]

MAE میانگین اندازه خطاها را بدون توجه به علامت آن‌ها نشان می‌دهد. هرچه کمتر باشد، بهتر است.

### ۱۵.۲ میانگین مربعات خطا (MSE)

[
MSE=\frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2
]

در MSE خطاها مربع می‌شوند؛ پس خطاهای بزرگ اثر بیشتری دارند. واحد آن مربع واحد هدف است.

### ۱۵.۳ ریشه میانگین مربعات خطا (RMSE)

[
RMSE=\sqrt{MSE}
]

RMSE به واحد اصلی هدف برمی‌گردد و به خطاهای بزرگ حساس است.

### ۱۵.۴ ضریب تعیین (R²)

R² معیاری برای مقایسه مدل با یک پیش‌بینی مبنا است. در حالت معمول:
- ۱ یعنی پیش‌بینی‌ها با مقادیر واقعی کاملاً منطبق‌اند؛
- ۰ یعنی مدل به اندازه پیش‌بینی میانگین هدف روی همان مجموعه آزمون عملکرد دارد؛
- مقدار منفی یعنی مدل از آن مبنا ضعیف‌تر عمل کرده است.

R² را نباید به‌تنهایی معیار کیفیت همه مسئله‌ها دانست.

### محاسبه معیارها

```python
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import mean_squared_error
from sklearn.metrics import r2_score
import numpy as np

actual = np.array([100, 120, 140, 160])
predicted = np.array([105, 118, 135, 170])

mae = mean_absolute_error(actual, predicted)
mse = mean_squared_error(actual, predicted)
rmse = np.sqrt(mse)
r2 = r2_score(actual, predicted)

print("MAE:", mae)
print("MSE:", mse)
print("RMSE:", rmse)
print("R2:", r2)
```

خروجی تقریبی:

```text
MAE: 6.0
MSE: 43.5
RMSE: 6.595...
R2: 0.965
```

در این مثال پیش‌بینی‌ها نسبتاً نزدیک‌اند. برای انتخاب مدل باید معیار را با هدف و هزینه خطا هماهنگ کنیم.

## ۱۶. ساخت مدل طبقه‌بندی با K-Nearest Neighbors

K-Nearest Neighbors یا KNN یعنی «نزدیک‌ترین K همسایه». این الگوریتم برای نمونه تازه، نزدیک‌ترین نمونه‌های آموزشی را پیدا می‌کند و از برچسب آن‌ها برای پیش‌بینی کلاس استفاده می‌کند.

اگر `k=3` باشد، سه همسایه نزدیک بررسی می‌شوند و معمولاً کلاس پرتکرار میان آن‌ها انتخاب می‌شود.

**مثال شهودی:** اگر سه نمونه نزدیک به یک نمونه تازه این برچسب‌ها را داشته باشند:
- آبی؛
- آبی؛
- قرمز؛

پیش‌بینی اکثریت آبی خواهد بود.

### کد کامل KNN

```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import numpy as np

X = np.array([
    [1, 20], [2, 22], [1, 23], [2, 25],
    [8, 70], [9, 75], [8, 80], [10, 85]
])

y = np.array([
    "Group A", "Group A", "Group A", "Group A",
    "Group B", "Group B", "Group B", "Group B"
])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=7, stratify=y
)

model = KNeighborsClassifier(n_neighbors=3)
model.fit(X_train, y_train)

predictions = model.predict(X_test)

print("Predictions:", predictions)
print("Actual:", y_test)
print("Accuracy:", accuracy_score(y_test, predictions))
```

نکته‌ها:
- `KNeighborsClassifier`: مدل KNN برای طبقه‌بندی است.
- `n_neighbors=3`: سه همسایه بررسی می‌شود.
- `stratify=y`: تلاش می‌کند نسبت کلاس‌ها در بخش‌های آموزش و آزمون حفظ شود.
- `accuracy_score`: سهم پیش‌بینی‌های درست را محاسبه می‌کند.

خروجی دقیق پیش‌بینی را می‌توان با اجرای کد دید. چون مجموعه بسیار کوچک و ساختگی است، نتیجه آن را نباید نشانه عملکرد در یک مسئله واقعی دانست.

## ۱۷. معیار دقت (Accuracy) و محدودیت آن

Accuracy نسبت پیش‌بینی‌های درست به کل پیش‌بینی‌هاست:

[
Accuracy=\frac{\text{تعداد پیش‌بینی درست}}{\text{تعداد کل پیش‌بینی‌ها}}
]

مثلاً اگر از ۱۰ نمونه، ۸ نمونه درست طبقه‌بندی شوند:

`Accuracy = 8/10 = 0.8 = 80%`

اما Accuracy همیشه کافی نیست.

تصور کن در ۱۰۰۰ پیام، فقط ۱۰ پیام هرزنامه باشد. مدلی که همه پیام‌ها را «عادی» پیش‌بینی کند، ۹۹ درصد Accuracy دارد؛ اما هیچ هرزنامه‌ای را پیدا نکرده است.

پس برای داده نامتوازن باید معیارهای دیگری را هم بررسی کنیم.

## ۱۸. ماتریس درهم‌ریختگی (Confusion Matrix)

ماتریس درهم‌ریختگی تعداد پیش‌بینی‌های درست و نادرست هر کلاس را نشان می‌دهد.

در طبقه‌بندی دودویی:
- **True Positive (TP):** نمونه مثبت که درست مثبت پیش‌بینی شده؛
- **True Negative (TN):** نمونه منفی که درست منفی پیش‌بینی شده؛
- **False Positive (FP):** نمونه منفی که اشتباهاً مثبت پیش‌بینی شده؛
- **False Negative (FN):** نمونه مثبت که اشتباهاً منفی پیش‌بینی شده است.

با Scikit-learn:

```python
from sklearn.metrics import confusion_matrix

actual = [1, 0, 1, 1, 0, 0]
predicted = [1, 0, 0, 1, 1, 0]

matrix = confusion_matrix(actual, predicted, labels=[0, 1])

print(matrix)
```

خروجی:

```text
[[2 1]
 [1 2]]
```

در چیدمان این خروجی:
- ردیف‌ها کلاس واقعی‌اند؛
- ستون‌ها کلاس پیش‌بینی‌شده‌اند؛
- ترتیب کلاس‌ها در این مثال `[0, 1]` است.

بنابراین دو منفی درست، یک منفی که مثبت پیش‌بینی شده، یک مثبت که منفی پیش‌بینی شده و دو مثبت درست داریم.

## ۱۹. Precision، Recall و F1

### Precision یا دقت مثبت

از میان نمونه‌هایی که مدل مثبت پیش‌بینی کرده، چه سهمی واقعاً مثبت بوده‌اند؟

[
Precision=\frac{TP}{TP+FP}
]

### Recall یا بازخوانی

از میان همه نمونه‌های واقعاً مثبت، چه سهمی را مدل پیدا کرده است؟

[
Recall=\frac{TP}{TP+FN}
]

### F1-score

میانگین هارمونیک Precision و Recall است:

[
F1=2\times\frac{Precision\times Recall}{Precision+Recall}
]

F1 زمانی مفید است که بخواهیم میان Precision و Recall تعادل را بسنجیم.

با Python:

```python
from sklearn.metrics import precision_score, recall_score, f1_score

actual = [1, 0, 1, 1, 0, 0]
predicted = [1, 0, 0, 1, 1, 0]

print("Precision:", precision_score(actual, predicted))
print("Recall:", recall_score(actual, predicted))
print("F1:", f1_score(actual, predicted))
```

خروجی:

```text
Precision: 0.6666666666666666
Recall: 0.6666666666666666
F1: 0.6666666666666666
```

در کاربرد واقعی، انتخاب معیار به پیامد مثبت کاذب و منفی کاذب بستگی دارد. مثلاً در یک سیستم هشدار، از دست‌دادن یک رخداد مهم ممکن است هزینه متفاوتی از هشدار اشتباه داشته باشد.

## ۲۰. مقیاس‌بندی ویژگی‌ها (Feature Scaling)

ویژگی‌ها ممکن است مقیاس‌های بسیار متفاوتی داشته باشند:
- سن: حدود ۱۸ تا ۶۰؛
- درآمد: ممکن است هزاران یا میلیون‌ها واحد باشد؛
- تعداد خرید: عددی کوچک.

بعضی الگوریتم‌ها، مانند KNN و روش‌های مبتنی بر فاصله، به مقیاس ویژگی‌ها حساس‌اند. ویژگی با عدد بزرگ ممکن است فاصله را بیش از حد تحت تأثیر قرار دهد.

### StandardScaler

StandardScaler هر ویژگی را با استفاده از میانگین و انحراف معیار داده آموزش استاندارد می‌کند.

[
z=\frac{x-\mu}{\sigma}
]

در این فرمول:
- `x`: مقدار اصلی؛
- `μ`: میانگین ویژگی در داده آموزش؛
- `σ`: انحراف معیار ویژگی در داده آموزش؛
- `z`: مقدار تبدیل‌شده.

مثال:

```python
from sklearn.preprocessing import StandardScaler
import numpy as np

X_train = np.array([
    [20, 2000],
    [30, 3000],
    [40, 4000]
])

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_train)

print(X_scaled)
```

خروجی تقریبی:

```text
[[-1.2247 -1.2247]
 [ 0.      0.    ]
 [ 1.2247  1.2247]]
```

**نکته بسیار مهم:** در مسئله واقعی، scaler را فقط روی X آموزش با `fit` یا `fit_transform` تنظیم می‌کنیم. برای آزمون و داده تازه فقط `transform` را به کار می‌بریم؛ نباید میانگین و انحراف معیار آزمون را جداگانه یاد بگیریم.

## ۲۱. Pipeline؛ زنجیره آماده‌سازی و مدل

Pipeline چند مرحله پردازش را در یک شیء قرار می‌دهد. این کار باعث می‌شود آماده‌سازی و آموزش منظم‌تر انجام شود و خطر نشت داده کاهش یابد.

مثال: ابتدا مقیاس‌بندی و سپس KNN.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

model = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=3)
)
```

هنگامی که روی Pipeline دستور `fit(X_train, y_train)` اجرا می‌کنی:
1. StandardScaler فقط از X_train میانگین و انحراف معیار را یاد می‌گیرد؛
2. داده آموزش را تبدیل می‌کند؛
3. KNN روی داده تبدیل‌شده آموزش می‌بیند.

هنگام `predict(X_test)`:
1. همان scaler یادگرفته‌شده X_test را تبدیل می‌کند؛
2. مدل KNN پیش‌بینی می‌کند.

این روش از اشتباه رایج تنظیم جداگانه تبدیل روی کل داده جلوگیری می‌کند.

## ۲۲. اعتبارسنجی متقاطع (Cross-validation)

اگر داده کم باشد، یک بار تقسیم آموزش و آزمون ممکن است نتیجه‌ای وابسته به شانس بدهد.

در اعتبارسنجی متقاطع K-Fold:
1. داده به K بخش تقسیم می‌شود؛
2. هر بار یک بخش برای اعتبارسنجی کنار گذاشته می‌شود؛
3. بقیه بخش‌ها برای آموزش استفاده می‌شوند؛
4. این کار K بار تکرار می‌شود؛
5. امتیازها با هم بررسی می‌شوند.

کد نمونه:

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

data = load_iris()
X = data.data
y = data.target

model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000)
)

scores = cross_val_score(model, X, y, cv=5)

print("Fold scores:", scores)
print("Mean score:", scores.mean())
```

این مثال از مجموعه آموزشی Iris که همراه Scikit-learn ارائه می‌شود استفاده می‌کند. مقدار دقیق امتیازها به نسخه کتابخانه و جزئیات اجرا وابسته است.

Cross-validation معمولاً برای ارزیابی و انتخاب مدل روی داده آموزشی به کار می‌رود. داده آزمون نهایی را بهتر است تا زمان ارزیابی پایانی کنار بگذاریم.

## ۲۳. مجموعه داده آماده Iris

Iris یک مجموعه داده آموزشی شناخته‌شده درباره سه گونه گل زنبق است. چهار ویژگی اندازه‌گیری‌شده دارد:
- طول کاسبرگ؛
- عرض کاسبرگ؛
- طول گلبرگ؛
- عرض گلبرگ.

هدف، پیش‌بینی گونه گل از روی چهار ویژگی است.

```python
from sklearn.datasets import load_iris

iris = load_iris()

print("Feature names:", iris.feature_names)
print("Target names:", iris.target_names)
print("Data shape:", iris.data.shape)
print("Target shape:", iris.target.shape)
print("First row:", iris.data[0])
print("First label:", iris.target[0])
```

خروجی شکل داده:

```text
Data shape: (150, 4)
Target shape: (150,)
```

یعنی ۱۵۰ نمونه و چهار ویژگی داریم. برای هر نمونه یک برچسب هدف وجود دارد.

## ۲۴. پروژه اول: طبقه‌بندی گل Iris

**هدف:** یک مدل طبقه‌بندی بسازیم که گونه گل را از روی چهار ویژگی پیش‌بینی کند.

کد کامل:

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# 1. Load dataset
iris = load_iris()
X = iris.data
y = iris.target

# 2. Split data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# 3. Build a safe preprocessing + model pipeline
model = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=5)
)

# 4. Train
model.fit(X_train, y_train)

# 5. Predict
predictions = model.predict(X_test)

# 6. Evaluate
print("Accuracy:", accuracy_score(y_test, predictions))
print("\nConfusion matrix:")
print(confusion_matrix(y_test, predictions))
print("\nClassification report:")
print(classification_report(
    y_test,
    predictions,
    target_names=iris.target_names
))

# 7. Predict one new example
new_flower = [[5.1, 3.5, 1.4, 0.2]]
new_prediction = model.predict(new_flower)

print("Predicted flower:", iris.target_names[new_prediction[0]])
```

### تشریح کامل پروژه

**مرحله ۱ — بارگذاری داده:** `load_iris()` داده را فراهم می‌کند. `data` ویژگی‌ها و `target` برچسب‌هاست.

**مرحله ۲ — تقسیم:** ۲۰ درصد داده برای آزمون کنار گذاشته می‌شود. `stratify=y` نسبت کلاس‌ها را تا حد ممکن حفظ می‌کند.

**مرحله ۳ — Pipeline:** ابتدا مقیاس‌بندی و سپس KNN اجرا می‌شود. scaler فقط با داده آموزش تنظیم می‌شود.

**مرحله ۴ — آموزش:** `fit` الگوی موجود در نمونه‌های آموزشی را می‌آموزد.

**مرحله ۵ — پیش‌بینی:** `predict` کلاس نمونه‌های آزمون را حدس می‌زند.

**مرحله ۶ — ارزیابی:** Accuracy، ماتریس درهم‌ریختگی و گزارش معیارهای هر کلاس را چاپ می‌کنیم.

**مرحله ۷ — نمونه تازه:** چهار اندازه را به همان ترتیب ویژگی‌های مجموعه Iris وارد می‌کنیم و نام کلاس پیش‌بینی‌شده را نمایش می‌دهیم.

این پروژه آموزشی است. دقت خوب روی مجموعه Iris به معنی آماده‌بودن مدل برای هر نوع گل یا هر محیط واقعی نیست.

## ۲۵. پروژه دوم: پیش‌بینی مقدار عددی با رگرسیون

در این پروژه از داده ساختگی استفاده می‌کنیم تا رابطه ویژگی‌ها و هدف روشن باشد.

**هدف:** از روی ساعت مطالعه، نمره نمونه را پیش‌بینی کنیم. داده‌ها فقط برای آموزش مفهوم‌اند و ادعایی درباره رابطه واقعی مطالعه و نمره ندارند.

```python
import numpy as np
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Example data: study hours and scores
X = np.array([[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]])
y = np.array([42, 48, 55, 59, 65, 70, 74, 82, 85, 91])

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=12
)

# Create and train model
model = LinearRegression()
model.fit(X_train, y_train)

# Predict test values
predictions = model.predict(X_test)

# Evaluate
print("MAE:", mean_absolute_error(y_test, predictions))
print("MSE:", mean_squared_error(y_test, predictions))
print("R2:", r2_score(y_test, predictions))

# Predict a new example
new_hours = np.array([[6.5]])
print("Predicted score:", model.predict(new_hours)[0])

# Plot
plt.scatter(X, y, label="Observed examples")
line_x = np.linspace(X.min(), X.max(), 100).reshape(-1, 1)
line_y = model.predict(line_x)
plt.plot(line_x, line_y, label="Model prediction")
plt.xlabel("Study hours")
plt.ylabel("Score")
plt.title("Simple Linear Regression")
plt.legend()
plt.tight_layout()
plt.show()
```

### تشریح پروژه

- `scatter()` نقطه‌های داده اصلی را نشان می‌دهد.
- `linspace()` مقدارهای منظم در محدوده ویژگی می‌سازد تا خط پیش‌بینی رسم شود.
- `reshape(-1, 1)` ورودی را به شکل دوبعدی مورد انتظار مدل تبدیل می‌کند.
- `plot()` خط پیش‌بینی را رسم می‌کند.
- `legend()` راهنمای نمودار را نشان می‌دهد.

چون تقسیم داده تصادفی با seed ثابت انجام می‌شود، اجراهای یکسان با همان نسخه‌ها و داده معمولاً تقسیم یکسانی خواهند داشت.

## ۲۶. پروژه سوم: طبقه‌بندی داده از فایل CSV

**هدف:** یک فایل CSV را بخوانیم، ستون هدف را جدا کنیم، داده را تقسیم کنیم و مدل بسازیم.

ابتدا فایل `flowers.csv` را با محتوای آموزشی زیر بساز:

```csv
sepal_length,sepal_width,petal_length,petal_width,species
5.1,3.5,1.4,0.2,setosa
4.9,3.0,1.4,0.2,setosa
5.0,3.4,1.5,0.2,setosa
6.0,2.7,5.1,1.6,versicolor
5.8,2.7,5.1,1.9,versicolor
6.1,2.8,4.7,1.2,versicolor
6.5,3.0,5.5,1.8,virginica
6.3,2.9,5.6,1.8,virginica
7.1,3.0,5.9,2.1,virginica
```

کد کامل:

```python
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report

# Read CSV
df = pd.read_csv("flowers.csv")

# Separate features and target
X = df.drop(columns=["species"])
y = df["species"]

# Split the data
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.33,
    random_state=42,
    stratify=y
)

# Build pipeline
model = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=3)
)

# Train
model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)

# Evaluate
print("Accuracy:", accuracy_score(y_test, predictions))
print(classification_report(y_test, predictions, zero_division=0))

# Predict a new flower
new_flower = pd.DataFrame(
    [[5.2, 3.4, 1.4, 0.2]],
    columns=X.columns
)

print("New prediction:", model.predict(new_flower)[0])
```

### توضیح مهم درباره این فایل کوچک

این CSV فقط ۹ ردیف دارد. با چنین داده کمی، ارزیابی آماری قابل اتکا نیست و هر کلاس نمونه‌های بسیار کمی دارد. هدف پروژه تمرین مراحل فنی است، نه ساخت یک مدل قابل اعتماد. برای ارزیابی واقعی باید داده کافی و نماینده داشته باشیم.

## ۲۷. بیش‌برازش و کم‌برازش

### بیش‌برازش (Overfitting)

مدل داده آموزش را بیش از حد حفظ می‌کند و حتی جزئیات یا نویز آن را یاد می‌گیرد. نتیجه:
- عملکرد آموزش بسیار خوب؛
- عملکرد داده تازه ضعیف‌تر.

### کم‌برازش (Underfitting)

مدل آن‌قدر ساده است که حتی الگوی اصلی داده آموزش را هم خوب یاد نمی‌گیرد. معمولاً عملکرد آموزش و آزمون هر دو ضعیف‌اند.

### راه‌های کاهش بیش‌برازش

- داده آموزشی مناسب و متنوع؛
- ساده‌ترکردن مدل؛
- تنظیم درست ابرپارامترها؛
- استفاده از اعتبارسنجی متقاطع؛
- منظم‌سازی (Regularization) در روش‌های مناسب؛
- جلوگیری از نشت داده.

هدف فقط بالا بردن Accuracy آموزش نیست؛ هدف عملکرد مناسب روی داده‌های تازه است.

## ۲۸. انتخاب مدل و تنظیم ابرپارامتر

در KNN، تعداد همسایه‌ها یک ابرپارامتر است. اگر مقدار K بسیار کوچک باشد، مدل ممکن است به نویز حساس شود. اگر بسیار بزرگ باشد، ممکن است تفاوت گروه‌ها را بیش از حد هموار کند.

می‌توانیم چند مقدار را با اعتبارسنجی مقایسه کنیم:

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

iris = load_iris()
X = iris.data
y = iris.target

for k in [1, 3, 5, 7, 9]:
    model = make_pipeline(
        StandardScaler(),
        KNeighborsClassifier(n_neighbors=k)
    )

    scores = cross_val_score(model, X, y, cv=5)

    print("K:", k)
    print("Scores:", scores)
    print("Mean:", scores.mean())
    print("---")
```

این یک مقایسه آموزشی ساده است. برای انتخاب حرفه‌ای‌تر می‌توان از `GridSearchCV` استفاده کرد. در آن صورت، داده آزمون نهایی را برای تصمیم‌گیری درباره K مصرف نمی‌کنیم.

## ۲۹. GridSearchCV برای جست‌وجوی تنظیمات

GridSearchCV چند ترکیب از ابرپارامترها را با اعتبارسنجی متقاطع بررسی می‌کند.

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

iris = load_iris()
X = iris.data
y = iris.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

pipeline = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier()
)

parameter_grid = {
    "kneighborsclassifier__n_neighbors": [3, 5, 7, 9],
    "kneighborsclassifier__weights": ["uniform", "distance"]
}

search = GridSearchCV(
    pipeline,
    parameter_grid,
    cv=5,
    scoring="accuracy"
)

search.fit(X_train, y_train)

print("Best parameters:", search.best_params_)
print("Best CV score:", search.best_score_)

best_model = search.best_estimator_
test_predictions = best_model.predict(X_test)

print("Test accuracy:", accuracy_score(y_test, test_predictions))
```

توضیح:
- `parameter_grid`: تنظیماتی که می‌خواهیم بررسی کنیم.
- `kneighborsclassifier__`: نام مرحله مدل در Pipeline و دو زیرخط برای اشاره به پارامتر آن.
- `weights`: روش وزن‌دهی همسایه‌ها؛ `uniform` وزن برابر و `distance` وزن وابسته به فاصله می‌دهد.
- `cv=5`: پنج بخش اعتبارسنجی.
- `scoring="accuracy"`: معیار مقایسه.
- `best_estimator_`: Pipeline با بهترین تنظیم پیدا‌شده.

## ۳۰. ذخیره و بارگذاری مدل

پس از آموزش، ممکن است بخواهیم مدل را برای استفاده بعدی ذخیره کنیم. یکی از ابزارهای رایج `joblib` است که همراه اکوسیستم علمی Python استفاده می‌شود.

```python
from joblib import dump, load
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression

iris = load_iris()

model = LogisticRegression(max_iter=1000)
model.fit(iris.data, iris.target)

dump(model, "iris_model.joblib")

loaded_model = load("iris_model.joblib")

prediction = loaded_model.predict([[5.1, 3.5, 1.4, 0.2]])

print("Predicted class:", prediction[0])
```

نکات ایمنی و فنی:
- فایل مدل را فقط از منبع مورد اعتماد بارگذاری کن؛ فایل‌های pickle/joblib می‌توانند هنگام بارگذاری کد مخرب اجرا کنند.
- بهتر است نسخه کتابخانه‌ها و روش آموزش را ثبت کنی.
- داده ورودی هنگام استفاده باید همان ترتیب ویژگی‌ها و همان آماده‌سازی زمان آموزش را داشته باشد.
- برای پروژه‌های جدی، ذخیره Pipeline کامل بهتر از ذخیره فقط مدل نهایی است.

## ۳۱. پیش‌بینی احتمال کلاس‌ها

بعضی مدل‌های طبقه‌بندی متدی به نام `predict_proba()` دارند که احتمال یا برآورد احتمال کلاس‌ها را ارائه می‌کند.

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(
    iris.data,
    iris.target,
    test_size=0.2,
    random_state=42,
    stratify=iris.target
)

model = make_pipeline(
    StandardScaler(),
    LogisticRegression(max_iter=1000)
)

model.fit(X_train, y_train)

probabilities = model.predict_proba(X_test[:2])

print(probabilities)
print("Classes:", model.classes_)
```

هر ردیف خروجی احتمال کلاس‌های مختلف برای یک نمونه است. ترتیب ستون‌ها با `classes_` مشخص می‌شود.

**نکته:** احتمال خروجی یک مدل لزوماً کالیبره و قابل تفسیر به عنوان احتمال واقعی نیست. کیفیت کالیبراسیون به مدل و داده بستگی دارد.

## ۳۲. مدل قابل اعتماد چه ویژگی‌هایی دارد؟

یک مدل فقط به خاطر اینکه کد آن بدون خطا اجرا می‌شود، قابل اعتماد نیست. باید پرسش‌های زیر را بررسی کنیم:

1. آیا داده نماینده مسئله واقعی است؟
2. آیا برچسب‌ها درست و باکیفیت‌اند؟
3. آیا داده آزمون واقعاً از آموزش جدا مانده است؟
4. آیا معیار ارزیابی متناسب با هزینه خطاست؟
5. آیا گروه‌های مختلف داده عملکرد متفاوتی دارند؟
6. آیا مدل روی داده تازه هم آزمایش شده است؟
7. آیا محدودیت‌ها و کاربرد مناسب مدل مستند شده‌اند؟

در کاربردهای حساس، مدل باید با نظارت انسانی و بررسی تخصصی استفاده شود؛ خروجی مدل به تنهایی نباید تصمیم قطعی و بی‌بررسی باشد.

## ۳۳. خطاهای رایج و روش رفع آن‌ها

### خطای ۱: X یک‌بعدی است

پیام معمول:

```text
Expected 2D array, got 1D array instead
```

علت: ویژگی‌ها را به شکل فهرست ساده داده‌ایم.

راه‌حل:

```python
import numpy as np

X = np.array([10, 20, 30])
X = X.reshape(-1, 1)
```

### خطای ۲: تعداد X و y برابر نیست

علت: تعداد ردیف‌های ویژگی با تعداد برچسب‌ها هماهنگ نیست.

بررسی:

```python
print(X.shape[0])
print(len(y))
```

این دو عدد باید برابر باشند.

### خطای ۳: داده متنی را مستقیم به مدل عددی داده‌ایم

بعضی مدل‌ها رشته‌هایی مانند `"red"` یا `"blue"` را مستقیماً نمی‌پذیرند. برای ویژگی دسته‌ای باید از روش مناسب کدگذاری مانند OneHotEncoder استفاده کنیم. برای برچسب دسته‌ای، بسیاری از مدل‌های طبقه‌بندی می‌توانند رشته‌های کلاس را بپذیرند.

### خطای ۴: داده گمشده وجود دارد

بسیاری از مدل‌ها مقدار `NaN` را نمی‌پذیرند. باید داده گمشده را بررسی و با روش مناسب مدیریت کنیم؛ مثلاً حذف ردیف با دلیل کافی یا جایگزینی با مقدار آماری مناسب. این تبدیل باید فقط از داده آموزش یاد گرفته شود.

### خطای ۵: ویژگی‌ها مقیاس متفاوت دارند

در مدل‌های حساس به فاصله مانند KNN، از مقیاس‌بندی و Pipeline استفاده کن.

### خطای ۶: معیار ارزیابی نامناسب است

در داده نامتوازن، Accuracy ممکن است تصویر گمراه‌کننده بدهد. Precision، Recall، F1 و ماتریس درهم‌ریختگی را هم بررسی کن.

### خطای ۷: نسخه بسته یا محیط اشتباه است

اگر `ModuleNotFoundError` دیدی:
- بررسی کن Python درست را اجرا می‌کنی؛
- نصب را با همان مفسر انجام بده؛
- دستور `python -m pip show scikit-learn` را اجرا کن؛
- محیط مجازی فعال را بررسی کن.

## ۳۴. تمرین‌های مرحله‌ای

### بخش A — مفاهیم پایه

۱. یادگیری ماشین را با زبان خودت تعریف کن.  
۲. تفاوت AI، ML و DL چیست؟  
۳. در مسئله پیش‌بینی قیمت خانه، دو ویژگی و یک هدف پیشنهاد بده.  
۴. تفاوت رگرسیون و طبقه‌بندی چیست؟  
۵. چرا داده را به آموزش و آزمون تقسیم می‌کنیم؟

### بخش B — X و y

۶. اگر ۲۰۰ نمونه و ۴ ویژگی داشته باشیم، شکل X چیست؟  
۷. اگر X شکل `(50, 3)` داشته باشد، چند نمونه و چند ویژگی داریم؟  
۸. چرا X تک‌ویژگی را به شکل `[[10], [20]]` می‌نویسیم؟  
۹. با NumPy یک X سه‌ردیفی و دوویژگی بساز.  
۱۰. تعداد نمونه‌های X و y را با کد بررسی کن.

### بخش C — مدل و ارزیابی

۱۱. `fit()` چه کاری انجام می‌دهد؟  
۱۲. `predict()` چه کاری انجام می‌دهد؟  
۱۳. اگر ۸ پیش‌بینی از ۱۰ پیش‌بینی درست باشد، Accuracy چقدر است؟  
۱۴. تفاوت MAE و MSE چیست؟  
۱۵. چرا Accuracy برای داده بسیار نامتوازن ممکن است گمراه‌کننده باشد؟  
۱۶. Precision و Recall را با زبان ساده توضیح بده.  
۱۷. Data Leakage چیست؟  
۱۸. چرا در Pipeline از مقیاس‌بندی استفاده می‌کنیم؟

### بخش D — کدنویسی

۱۹. یک مدل LinearRegression با داده ساختگی بساز و برای ورودی تازه پیش‌بینی کن.  
۲۰. داده Iris را بارگذاری و شکل X و y را چاپ کن.  
۲۱. داده Iris را تقسیم و یک مدل KNN آموزش بده.  
۲۲. Accuracy و ماتریس درهم‌ریختگی را چاپ کن.  
۲۳. با cross_val_score امتیاز پنج‌بخشی را محاسبه کن.  
۲۴. یک Pipeline شامل StandardScaler و KNN بساز.

## ۳۵. پاسخ‌های تشریحی تمرین‌ها

### پاسخ ۱

یادگیری ماشین روشی است که در آن رایانه از نمونه‌های داده الگو می‌آموزد و برای داده‌های تازه پیش‌بینی یا دسته‌بندی انجام می‌دهد.

### پاسخ ۲

AI حوزه گسترده هوش مصنوعی است؛ ML بخشی از AI است که از داده یاد می‌گیرد؛ DL بخشی از ML است که از شبکه‌های عصبی چندلایه استفاده می‌کند.

### پاسخ ۳

ویژگی‌ها: مساحت و تعداد اتاق. هدف: قیمت خانه.

### پاسخ ۴

رگرسیون مقدار عددی پیش‌بینی می‌کند؛ طبقه‌بندی یکی از کلاس‌های مشخص را پیش‌بینی می‌کند.

### پاسخ ۵

برای اینکه عملکرد مدل را روی نمونه‌هایی بسنجیم که هنگام آموزش ندیده است.

### پاسخ ۶ و ۷

- ۲۰۰ نمونه و ۴ ویژگی: `(200, 4)`.
- `(50, 3)`: پنجاه نمونه و سه ویژگی.

### پاسخ ۸

چون X باید دوبعدی باشد: ردیف‌ها نمونه و ستون‌ها ویژگی‌اند.

### پاسخ ۹

```python
import numpy as np

X = np.array([
    [10, 100],
    [20, 200],
    [30, 300]
])

print(X.shape)
```

خروجی:

```text
(3, 2)
```

### پاسخ ۱۰

```python
print("X samples:", X.shape[0])
print("y samples:", len(y))
```

دو تعداد باید برابر باشند.

### پاسخ ۱۱ و ۱۲

`fit()` مدل را با داده آموزش می‌دهد؛ `predict()` از مدل آموزش‌دیده برای پیش‌بینی نمونه‌های تازه استفاده می‌کند.

### پاسخ ۱۳

`8 ÷ 10 = 0.8 = 80%`.

### پاسخ ۱۴

MAE میانگین قدرمطلق خطاهاست؛ MSE میانگین مربع خطاهاست و خطاهای بزرگ را شدیدتر جریمه می‌کند.

### پاسخ ۱۵

ممکن است مدل همیشه کلاس اکثریت را پیش‌بینی کند و با وجود Accuracy بالا، کلاس نادر و مهم را پیدا نکند.

### پاسخ ۱۶

Precision می‌گوید از پیش‌بینی‌های مثبت چه سهمی درست است؛ Recall می‌گوید از مثبت‌های واقعی چه سهمی پیدا شده است.

### پاسخ ۱۷

نشت داده یعنی اطلاعاتی که نباید در آموزش باشد، وارد آموزش یا انتخاب مدل شود و ارزیابی را بیش از حد خوش‌بینانه کند.

### پاسخ ۱۸

برای آنکه مدل‌های حساس به فاصله تحت سلطه یک ویژگی با مقیاس بزرگ قرار نگیرند؛ Pipeline کمک می‌کند تبدیل فقط با داده آموزش یاد گرفته شود.

### پاسخ ۱۹

```python
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4]])
y = np.array([10, 20, 30, 40])

model = LinearRegression()
model.fit(X, y)

print(model.predict([[5]])[0])
```

خروجی:

```text
50.0
```

### پاسخ ۲۰

```python
from sklearn.datasets import load_iris

iris = load_iris()
print(iris.data.shape)
print(iris.target.shape)
```

خروجی:

```text
(150, 4)
(150,)
```

### پاسخ ۲۱ و ۲۲

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

iris = load_iris()

X_train, X_test, y_train, y_test = train_test_split(
    iris.data,
    iris.target,
    test_size=0.2,
    random_state=42,
    stratify=iris.target
)

model = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=5)
)

model.fit(X_train, y_train)
predictions = model.predict(X_test)

print(accuracy_score(y_test, predictions))
print(confusion_matrix(y_test, predictions))
```

### پاسخ ۲۳

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier

iris = load_iris()

scores = cross_val_score(
    KNeighborsClassifier(n_neighbors=5),
    iris.data,
    iris.target,
    cv=5
)

print(scores)
print(scores.mean())
```

### پاسخ ۲۴

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

model = make_pipeline(
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=5)
)
```

## ۳۶. آزمون پایان درس

هر پرسش ۱۰ امتیاز دارد.

**۱. یادگیری ماشین چیست؟**
- الف) فقط نوشتن دستورهای شرطی
- ب) یادگیری الگو از داده برای پیش‌بینی یا تصمیم‌گیری
- ج) فقط طراحی وب

**۲. در رگرسیون چه چیزی پیش‌بینی می‌شود؟**
- الف) مقدار عددی
- ب) فقط نام کلاس
- ج) فقط تصویر

**۳. در طبقه‌بندی چه چیزی پیش‌بینی می‌شود؟**
- الف) مقدار پیوسته
- ب) کلاس یا دسته
- ج) همیشه میانگین

**۴. X معمولاً چه چیزی را نگهداری می‌کند؟**
- الف) ویژگی‌ها
- ب) فقط پاسخ درست
- ج) نام فایل

**۵. y در مسئله نظارت‌شده چیست؟**
- الف) ویژگی‌ها
- ب) هدف یا برچسب
- ج) تعداد ستون‌ها

**۶. متد `fit()` برای چیست؟**
- الف) آموزش مدل
- ب) حذف Python
- ج) بازکردن تصویر

**۷. چرا داده آزمون را کنار می‌گذاریم؟**
- الف) برای ارزیابی روی نمونه‌های دیده‌نشده
- ب) برای زیادکردن تعداد ویژگی‌ها
- ج) برای حذف مدل

**۸. کدام معیار برای خطای مطلق میانگین است؟**
- الف) MAE
- ب) MSE
- ج) F1

**۹. نشت داده چه اثری دارد؟**
- الف) می‌تواند ارزیابی را بیش از حد خوش‌بینانه کند
- ب) همیشه مدل را دقیق‌تر در دنیای واقعی می‌کند
- ج) هیچ اثری ندارد

**۱۰. چرا Pipeline مفید است؟**
- الف) برای کنار هم قرار دادن مراحل پردازش و مدل
- ب) فقط برای تغییر رنگ نمودار
- ج) برای حذف داده آزمون

### پاسخ‌نامه آزمون

۱-ب، ۲-الف، ۳-ب، ۴-الف، ۵-ب، ۶-الف، ۷-الف، ۸-الف، ۹-الف، ۱۰-الف.

## ۳۷. واژه‌نامه تخصصی

| اصطلاح انگلیسی | معنی فارسی |
|---|---|
| Artificial Intelligence | هوش مصنوعی |
| Machine Learning | یادگیری ماشین |
| Deep Learning | یادگیری عمیق |
| Dataset | مجموعه داده |
| Sample | نمونه |
| Feature | ویژگی |
| Target | هدف |
| Label | برچسب |
| Model | مدل |
| Training | آموزش |
| Prediction | پیش‌بینی |
| Supervised Learning | یادگیری نظارت‌شده |
| Unsupervised Learning | یادگیری بدون نظارت |
| Reinforcement Learning | یادگیری تقویتی |
| Regression | رگرسیون |
| Classification | طبقه‌بندی |
| Clustering | خوشه‌بندی |
| Training Set | مجموعه آموزش |
| Test Set | مجموعه آزمون |
| Validation Set | مجموعه اعتبارسنجی |
| Data Leakage | نشت داده |
| Overfitting | بیش‌برازش |
| Underfitting | کم‌برازش |
| Parameter | پارامتر |
| Hyperparameter | ابرپارامتر |
| Accuracy | دقت کلی |
| Precision | دقت مثبت |
| Recall | بازخوانی |
| F1-score | امتیاز F1 |
| Confusion Matrix | ماتریس درهم‌ریختگی |
| Mean Absolute Error | میانگین خطای مطلق |
| Mean Squared Error | میانگین مربعات خطا |
| Cross-validation | اعتبارسنجی متقاطع |
| Feature Scaling | مقیاس‌بندی ویژگی |
| Pipeline | زنجیره پردازش |
| Estimator | برآوردگر |
| Fit | آموزش/برازش |
| Transform | تبدیل |
| Predict | پیش‌بینی |

## ۳۸. چک‌لیست مهارت‌ها

- [ ] می‌توانم AI، ML و DL را از هم تفکیک کنم.
- [ ] می‌دانم Feature و Target چیست.
- [ ] می‌توانم X و y را با NumPy بسازم.
- [ ] شکل آرایه دوبعدی X را درک می‌کنم.
- [ ] رگرسیون و طبقه‌بندی را تشخیص می‌دهم.
- [ ] داده را به آموزش و آزمون تقسیم می‌کنم.
- [ ] مفهوم نشت داده را می‌فهمم.
- [ ] یک مدل LinearRegression آموزش می‌دهم.
- [ ] یک مدل KNN آموزش می‌دهم.
- [ ] با MAE، MSE و R² آشنا هستم.
- [ ] Accuracy، Precision، Recall و F1 را می‌فهمم.
- [ ] ماتریس درهم‌ریختگی را می‌خوانم.
- [ ] StandardScaler را به شکل درست استفاده می‌کنم.
- [ ] Pipeline می‌سازم.
- [ ] Cross-validation را اجرا می‌کنم.
- [ ] مدل را ذخیره و بارگذاری می‌کنم.
- [ ] محدودیت‌های مدل و داده را توضیح می‌دهم.

## ۳۹. ارتباط این درس با ساخت پروژه هوش مصنوعی

اکنون زنجیره پایه یک پروژه یادگیری ماشین را می‌شناسی:

1. تعریف مسئله؛
2. جمع‌آوری داده؛
3. بررسی و پاک‌سازی داده؛
4. جداکردن ویژگی‌ها و هدف؛
5. تقسیم داده به آموزش و آزمون؛
6. ساخت Pipeline و انتخاب مدل؛
7. آموزش با `fit()`؛
8. پیش‌بینی با `predict()`؛
9. ارزیابی با معیار مناسب؛
10. مستندسازی محدودیت‌ها و استفاده مسئولانه.

این چرخه در بسیاری از پروژه‌های کلاسیک یادگیری ماشین تکرار می‌شود. در پروژه‌های بزرگ‌تر، مهندسی داده، پایش مدل، امنیت، حریم خصوصی و بررسی سوگیری نیز اهمیت پیدا می‌کنند.

**درس هشتم در ادامه مسیر: مبانی شبکه‌های عصبی و یادگیری عمیق.** در آن درس از مفهوم نورون مصنوعی و وزن‌ها شروع می‌کنیم و سپس لایه‌ها، تابع فعال‌سازی، تابع خطا و روند آموزش شبکه را با مثال‌های ساده توضیح می‌دهیم.
