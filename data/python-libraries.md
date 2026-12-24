# مرجع کتابخانه‌های Python

این صفحه راهنمای نصب بسته‌های موردنیاز درس‌ها و پروژه‌هاست. همه بسته‌ها را یک‌جا نصب نکن؛ فقط هنگام نیاز همان درس را نصب کن.

## ساخت و فعال‌سازی محیط مجازی (Windows PowerShell)
```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
```
اگر فرمان `py` شناخته نشد، از `python` استفاده کن.

## کتابخانه‌های داخلی — نصب نمی‌خواهند
این ماژول‌ها همراه Python هستند:
- `math`: محاسبات ریاضی — `import math`
- `random`: اعداد و انتخاب تصادفی — `import random`
- `datetime` و `time`: تاریخ، ساعت و زمان‌سنجی
- `os` و `pathlib`: کار با سیستم‌عامل و مسیر فایل‌ها
- `shutil`: کپی و جابه‌جایی فایل‌ها
- `json`: خواندن و نوشتن JSON
- `csv`: خواندن و نوشتن CSV
- `sqlite3`: پایگاه داده SQLite
- `re`: عبارت‌های منظم
- `collections`: ابزارهایی مانند Counter و defaultdict
- `statistics`: آمار پایه
- `decimal`: محاسبات اعشاری دقیق
- `logging`: ثبت گزارش برنامه
- `unittest`: تست واحد
- `argparse`: آرگومان خط فرمان
- `io`: ساخت جریان‌های متنی و باینری در حافظه
- `urllib`: ابزارهای پایه URL و HTTP

## بسته‌های قابل نصب

### وب و API
| بسته | کاربرد | دستور نصب |
|---|---|---|
| FastAPI | ساخت API و بک‌اند | `python -m pip install fastapi` |
| Uvicorn | اجرای سرور FastAPI | `python -m pip install uvicorn` |
| Pydantic | اعتبارسنجی مدل داده | `python -m pip install pydantic` |
| python-multipart | دریافت آپلود فایل در FastAPI | `python -m pip install python-multipart` |
| requests | ارسال درخواست HTTP | `python -m pip install requests` |
| httpx | کلاینت HTTP و تست API | `python -m pip install httpx` |

اجرای فایل `main.py`:
```powershell
uvicorn main:app --reload
```

برای مثال‌های API شماره ۲۱۶ تا ۲۲۵ معمولاً این نصب پایه کافی است:
```powershell
python -m pip install fastapi uvicorn pydantic
```
برای نمونه آپلود فایل، افزون بر آن:
```powershell
python -m pip install python-multipart
```

### پایگاه داده و توسعه
| بسته | کاربرد | دستور نصب |
|---|---|---|
| SQLAlchemy | ORM و کار با پایگاه داده | `python -m pip install sqlalchemy` |
| Alembic | مدیریت migration دیتابیس | `python -m pip install alembic` |
| python-dotenv | خواندن تنظیمات فایل .env | `python -m pip install python-dotenv` |
| pytest | تست خودکار پروژه | `python -m pip install pytest` |

### تصویر، داده و هوش مصنوعی
| بسته | کاربرد | دستور نصب |
|---|---|---|
| Pillow | بازکردن و ویرایش تصویر | `python -m pip install Pillow` |
| NumPy | آرایه‌ها و محاسبات عددی | `python -m pip install numpy` |
| pandas | تحلیل داده و فایل‌های جدولی | `python -m pip install pandas` |
| Matplotlib | رسم نمودار | `python -m pip install matplotlib` |
| scikit-learn | یادگیری ماشین کلاسیک | `python -m pip install scikit-learn` |
| opencv-python | پردازش تصویر و ویدیو | `python -m pip install opencv-python` |
| mediapipe | ابزارهای تشخیص نقاط کلیدی تصویر | `python -m pip install mediapipe` |
| PyTorch | شبکه‌های عصبی و یادگیری عمیق | `python -m pip install torch torchvision` |
| Transformers | استفاده از مدل‌های آماده هوش مصنوعی | `python -m pip install transformers` |

نکته: نصب PyTorch، OpenCV و Transformers ممکن است دانلود حجیمی داشته باشد. دستور و نسخه مناسب به نسخه Python، سیستم‌عامل و سخت‌افزار وابسته است؛ پیش از نصب راهنمای رسمی بسته را بررسی کن. برای اینترنت محدود، نصب را به زمان نیاز موکول کن.

## ذخیره وابستگی‌های پروژه
ثبت بسته‌های نصب‌شده:
```powershell
python -m pip freeze > requirements.txt
```
نصب مجدد از فایل:
```powershell
python -m pip install -r requirements.txt
```

## قانون مهم
ماژول‌های داخلی مانند `sqlite3`، `csv`، `json`، `io` و `pathlib` را با pip نصب نکن. برای هر درس، در ابتدای مثال نام بسته‌های موردنیاز و دستور نصب آن‌ها مشخص خواهد شد.

## بسته‌های احراز هویت و مدیریت کاربران

### pwdlib با Argon2 — هش امن رمز عبور
کاربرد: هش‌کردن رمز عبور هنگام ثبت‌نام و بررسی رمز هنگام ورود. رمز خام را در پایگاه داده ذخیره نکن.

نصب:
```powershell
python -m pip install "pwdlib[argon2]"
```

نمونه import:
```python
from pwdlib import PasswordHash
hasher = PasswordHash.recommended()
hashed_password = hasher.hash("example-password")
is_valid = hasher.verify("example-password", hashed_password)
```

### PyJWT — ساخت و بررسی JSON Web Token
کاربرد: امضای توکن ورود، تعیین زمان انقضا و بررسی توکن درخواست‌ها.

نصب:
```powershell
python -m pip install PyJWT
```

نمونه import:
```python
import jwt
```

### email-validator — اعتبارسنجی ایمیل در Pydantic
کاربرد: پشتیبانی از نوع `EmailStr` برای بررسی قالب ایمیل.

نصب:
```powershell
python -m pip install email-validator
```

نمونه import:
```python
from pydantic import EmailStr
```

### نصب بسته‌های موردنیاز مثال‌های ۲۲۶ تا ۲۳۰
```powershell
python -m pip install fastapi uvicorn "pwdlib[argon2]" PyJWT email-validator
```

در این مثال‌ها از SQLite و ماژول‌های `datetime`، `os` و `sqlite3` داخلی Python نیز استفاده می‌شود؛ نصب جداگانه لازم ندارند.

**نکته امنیتی:** کلید `JWT_SECRET_KEY` را در متغیر محیطی نگهداری کن و هرگز آن را در مخزن عمومی یا کد منبع ثبت نکن. برای پروژه واقعی از کلید تصادفی قوی، HTTPS، محدودیت تلاش ورود و سیاست انقضای توکن استفاده کن.

## نکات اجرایی نمونه‌های ۲۳۱ تا ۲۳۵

این پنج نمونه از کتابخانه‌های استاندارد Python مانند `sqlite3`، `hashlib`، `secrets`، `datetime`، `math` و `contextlib` استفاده می‌کنند؛ برای این ماژول‌ها نصب جداگانه لازم نیست. چارچوب API همچنان به FastAPI و Uvicorn نیاز دارد.

### نصب وابستگی‌ها
```powershell
python -m pip install fastapi uvicorn email-validator PyJWT
```

### پیش‌نیازهای پایگاه داده و امنیت
- نمونه‌های ۲۳۱ تا ۲۳۴ به جدول `users` ساخته‌شده در نمونه ۲۲۶ وابسته‌اند.
- نمونه ۲۳۲ به ستون `email_verified` نیاز دارد. پیش از اجرای endpointها، این دستور را فقط یک بار اجرا کن:
  ```sql
  ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 0;
  ``
- نمونه ۲۳۵ به تابع `get_current_user` در فایل `auth.py` از نمونه ۲۲۸ نیاز دارد.
- نمونه‌های بازیابی رمز و تأیید ایمیل، توکن را فقط به‌صورت هش در SQLite نگه می‌دارند. نمایش توکن خام در پاسخ صرفاً برای تمرین محلی است؛ در محیط واقعی توکن باید از کانال ایمیل امن ارسال شود و در پاسخ عمومی یا log قرار نگیرد.
- endpoint ثبت رویداد خروج در نمونه ۲۳۵ فقط گزارش خروج را ذخیره می‌کند و JWT را باطل نمی‌کند. ابطال واقعی به مدیریت نشست یا سازوکار revocation سمت سرور نیاز دارد.
- در SQL، مقادیر با placeholder پارامتری ارسال شده‌اند. در نمونه ۲۳۴ نام ستون و جهت مرتب‌سازی فقط از گزینه‌های مجاز انتخاب می‌شوند.
- برای پروژه واقعی، تغییرات ساختار پایگاه داده را با migration کنترل‌شده مدیریت کن؛ دستورهای `ALTER TABLE` را بی‌دلیل دوباره اجرا نکن.

## نکات اجرایی نمونه‌های ۲۳۶ تا ۲۴۰

### وابستگی‌ها و نصب
نمونه‌های این بخش عمدتاً از کتابخانه‌های استاندارد Python مانند `sqlite3`، `hashlib`، `secrets`، `datetime`، `pathlib`، `uuid`، `collections` و `threading` استفاده می‌کنند. برای FastAPI و ابزار آپلود فایل، بسته‌های زیر لازم‌اند:

```powershell
python -m pip install fastapi uvicorn python-multipart PyJWT
```

### پیش‌نیازها و محدودیت‌های مهم
- نمونه ۲۳۶ به تابع `get_current_user` در فایل `auth.py` از مثال ۲۲۸ وابسته است. مقدار خام session token فقط هنگام ساخت نمایش داده می‌شود؛ آن را در log یا پایگاه داده ذخیره نکن.
- محدودکننده نمونه ۲۳۷ در حافظه همان پردازه کار می‌کند و با راه‌اندازی مجدد پاک می‌شود. برای چند worker یا چند سرور، از ذخیره‌ساز مشترک و سیاست قابل اتکا استفاده کن.
- نمونه ۲۳۸ فایل را با پسوندهای مجاز و سقف ۵ مگابایت دریافت می‌کند و نام داخلی تصادفی می‌سازد. پسوند به‌تنهایی نوع واقعی فایل را ثابت نمی‌کند؛ برای استفاده واقعی محتوای فایل، مجوز کاربر و اسکن امنیتی نیز بررسی شود.
- نمونه ۲۳۹ به جدول metadata با نام `uploaded_files` و ستون‌های `id`، `stored_name` و `original_name` نیاز دارد. نمونه ۲۳۸ در شکل فعلی فایل را ذخیره و نام داخلی را برمی‌گرداند؛ برای اتصال دو نمونه، هنگام آپلود metadata را نیز در پایگاه داده ثبت کن. پیش از دانلود، مالکیت فایل و مجوز کاربر را بررسی کن.
- پوشه فایل‌های آپلودشده را مستقیماً در دسترس عمومی وب‌سرور قرار نده. مسیر فایل باید در محدوده پوشه مورد اعتماد باقی بماند.
- نمونه ۲۴۰ قالب ثابت برای خطاهای اعتبارسنجی و استثنای اختصاصی ارائه می‌کند. در پاسخ عمومی، stack trace، مسیرهای داخلی یا اطلاعات محرمانه را منتشر نکن.

## نکات اجرایی نمونه‌های ۲۴۱ تا ۲۴۵

### وابستگی‌ها و نصب
برای نمونه‌های این بخش از SQLAlchemy 2.x و FastAPI استفاده می‌شود. نصب بسته‌ها:

```powershell
python -m pip install fastapi uvicorn sqlalchemy
```

نمونه‌های ۲۴۱ و ۲۴۲ از FastAPI و Pydantic استفاده می‌کنند. نمونه‌های ۲۴۳ تا ۲۴۵ به SQLAlchemy نیاز دارند. ماژول‌های `typing` و `sqlite3` و سایر موارد استاندارد Python نصب جداگانه نمی‌خواهند.

### نکات ساختار و پایگاه داده
- نمونه ۲۴۱ معماری را به چهار بخش schema، repository، service و API تقسیم می‌کند؛ برای تمرین واقعی این بخش‌ها را در فایل‌های جداگانه قرار بده.
- نمونه ۲۴۲ ساختار چندفایلی `controllers/` و `routers/` دارد. دستور Uvicorn را از پوشه اصلی پروژه اجرا کن.
- نمونه ۲۴۳ الگوی ساخت `engine`، `SessionLocal`، `Base` و وابستگی `get_db` را نشان می‌دهد. نشست در پایان هر درخواست بسته می‌شود.
- نمونه ۲۴۴ مدل‌های ORM و رابطه یک‌به‌چند را تعریف می‌کند. `Base.metadata.create_all` جدول‌های جدید را می‌سازد، اما جایگزین migration برای تغییر جدول‌های موجود نیست.
- نمونه ۲۴۵ عملیات CRUD را روی فایل جداگانه `crud_demo.db` اجرا می‌کند. در برنامه واقعی، عملیات چندمرحله‌ای را در تراکنش مدیریت کن و در صورت شکست، `rollback()` انجام بده.
- برای مدیریت تغییرات ساختار پایگاه داده در پروژه‌های در حال توسعه، از Alembic استفاده کن:
  ```powershell
  python -m pip install alembic
  ``
- مثال‌ها آموزشی‌اند و برای استفاده واقعی باید احراز هویت، مجوز دسترسی، مدیریت خطاهای پایگاه داده و سیاست backup نیز اضافه شود.

## نکات اجرایی نمونه‌های ۲۴۱ تا ۲۵۰

### نصب بسته‌های موردنیاز
نمونه‌های این بخش از FastAPI و SQLAlchemy استفاده می‌کنند. برای نمونه ۲۵۰ نیز Alembic لازم است:

```powershell
python -m pip install fastapi uvicorn sqlalchemy alembic
```

### ساختار و پیش‌نیازها
- نمونه ۲۴۱ معماری چندلایه را در یک فایل برای آموزش نشان می‌دهد؛ در پروژه واقعی schema، repository، service و router را در فایل‌های جداگانه نگهداری کن.
- نمونه ۲۴۲ چند فایل و پوشه دارد. فایل‌های `__init__.py` را در پوشه‌های controllers و routers بساز و Uvicorn را از پوشه اصلی پروژه اجرا کن.
- نمونه‌های ۲۴۳ تا ۲۴۹ از SQLAlchemy ORM و SQLite استفاده می‌کنند. فایل پایگاه داده در پوشه پروژه ساخته می‌شود.
- نمونه ۲۴۴ مدل‌های رابطه‌ای Author و Book را معرفی می‌کند. برای تغییر ساختار جدول‌های موجود، از migration استفاده کن؛ `Base.metadata.create_all` ابزار تغییر نسخه‌ای جدول‌ها نیست.
- نمونه ۲۴۵ عملیات CRUD را نشان می‌دهد. در پروژه واقعی، هنگام شکست تراکنش rollback را فراموش نکن و endpointها را با احراز هویت و کنترل مجوز محافظت کن.
- نمونه ۲۴۷ صرفاً یک تمرین مفهومی تراکنش پایگاه داده است و برای سیستم مالی واقعی طراحی نشده است. کنترل هم‌زمانی، مجوز، واحد پول و ثبت حسابرسی در سامانه واقعی نیازمند طراحی تخصصی است.
- نمونه ۲۴۸ از `selectinload` برای بارگذاری رابطه استفاده می‌کند تا از queryهای جداگانه متعدد برای هر ردیف جلوگیری شود.
- نمونه ۲۴۹ از `offset` و `limit` برای صفحه‌بندی استفاده می‌کند. برای مجموعه‌های بسیار بزرگ، صفحه‌بندی cursor-based را نیز بررسی کن.

### راه‌اندازی Alembic برای نمونه ۲۵۰
1. از پوشه اصلی پروژه اجرا کن: `alembic init migrations`
2. آدرس پایگاه داده را در `alembic.ini` تنظیم کن.
3. در `migrations/env.py` مدل‌ها را import کن و `target_metadata = Base.metadata` قرار بده.
4. پس از تغییر مدل، اجرا کن: `alembic revision --autogenerate -m "describe change"`
5. فایل migration تولیدشده را بازبینی کن؛ سپس `alembic upgrade head` را اجرا کن.
6. پیش از تغییر پایگاه داده دارای اطلاعات مهم، نسخه پشتیبان بگیر.

**یادآوری:** migration خودکار را بدون بازبینی اجرا نکن. برخی تغییرهای پیچیده، حذف داده یا تغییر نوع ستون ممکن است به اصلاح دستی migration نیاز داشته باشند.

