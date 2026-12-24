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