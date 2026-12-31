(function(){
"use strict";
const html = `<section id="lesson-100-auth-extension" class="lesson-extra-content">
<h2>ادامهٔ پروژهٔ نهایی: افزودن حساب کاربری و جداسازی اطلاعات در FastAPI</h2>
<p>در بخش قبلی، API مدیریت کارها را با SQLite ساختیم. اکنون همان پروژه را از نظر طراحی امن‌تر گسترش می‌دهیم: هر کار به یک کاربر تعلق دارد و کاربر فقط کارهای خودش را می‌بیند یا تغییر می‌دهد. این بخش آموزشی است؛ برای سامانهٔ واقعی باید تنظیمات امنیتی، HTTPS، مدیریت کلیدها، ثبت رویدادها، پشتیبان‌گیری و بازبینی امنیتی نیز انجام شود.</p>
<p><strong>هدف این بخش:</strong> درک رابطهٔ کاربر و کار، هش‌کردن رمز عبور، دریافت هویت کاربر از وابستگی FastAPI و فیلترکردن همهٔ عملیات با شناسهٔ مالک. برای ساده نگه‌داشتن درس، نمونه از توکن آزمایشی ثابت استفاده نمی‌کند؛ به‌جای آن ابتدا جریان احراز هویت را با یک وابستگی قابل‌جایگزینی توضیح می‌دهیم و سپس محل اتصال توکن امضاشده را مشخص می‌کنیم.</p>

<h3>۱. تفاوت احراز هویت و مجوزدهی</h3>
<p><strong>احراز هویت (Authentication)</strong> پاسخ می‌دهد: «این درخواست متعلق به چه کسی است؟» مثلاً سیستم هویت کاربر را پس از بررسی اعتبار نشست یا توکن تشخیص می‌دهد.</p>
<p><strong>مجوزدهی (Authorization)</strong> پاسخ می‌دهد: «این کاربر اجازهٔ انجام چه کاری را دارد؟» حتی اگر هویت کاربر درست تشخیص داده شود، نباید بتواند کار متعلق به شخص دیگری را بخواند یا حذف کند.</p>
<p>شناسهٔ فرستاده‌شده از طرف مرورگر، به‌تنهایی اثبات مالکیت نیست. هرگز برای تعیین مالک یک کار، فقط به owner_id داخل بدنهٔ درخواست اعتماد نکنید؛ مالک باید از هویت تأییدشدهٔ درخواست به دست آید.</p>

<h3>۲. تغییر ساختار پایگاه داده</h3>
<p>جدول users را برای حساب‌ها و ستون user_id را برای تعیین مالک هر کار در نظر می‌گیریم:</p>
<pre><code>users
-----
id          INTEGER PRIMARY KEY
email       TEXT UNIQUE NOT NULL
password_hash TEXT NOT NULL

tasks
-----
id          INTEGER PRIMARY KEY
user_id     INTEGER NOT NULL
title       TEXT NOT NULL
description TEXT
is_done     INTEGER NOT NULL DEFAULT 0
created_at  TEXT NOT NULL
FOREIGN KEY(user_id) REFERENCES users(id)</code></pre>
<p><strong>PRIMARY KEY</strong> شناسهٔ یکتای هر ردیف را مشخص می‌کند. <strong>UNIQUE</strong> مانع تکراری‌بودن ایمیل می‌شود. <strong>NOT NULL</strong> یعنی مقدار نباید خالی از نوع NULL باشد. <strong>FOREIGN KEY</strong> رابطهٔ کار را با کاربر برقرار می‌کند.</p>
<p>اگر جدول tasks از قبل ساخته شده باشد، افزودن ستون NOT NULL بدون مقدار پیش‌فرض ممکن است با خطا روبه‌رو شود. برای داده‌های موجود باید مهاجرت پایگاه داده طراحی کنید: ستون را موقتاً nullable یا دارای مقدار پیش‌فرض مناسب اضافه کنید، داده‌های قدیمی را به مالک مشخصی نسبت دهید، سپس محدودیت نهایی را اعمال کنید. در پروژهٔ واقعی از ابزار مهاجرت مانند Alembic استفاده کنید؛ فایل پایگاه دادهٔ موجود را بدون نسخهٔ پشتیبان دست‌کاری نکنید.</p>

<h3>۳. نصب ابزار هش‌کردن رمز عبور</h3>
<pre><code>python -m pip install "pwdlib[argon2]"</code></pre>
<p>رمز عبور نباید به شکل متن ساده در پایگاه داده ذخیره شود. تابع هش رمز را به خروجی‌ای تبدیل می‌کند که برای بررسی بعدی مناسب است. الگوریتم مناسب رمز عبور مانند Argon2 عمداً پرهزینه طراحی شده است. رمز اصلی را چاپ، ثبت در گزارش یا ذخیره نکنید.</p>

<h3>۴. ساخت ابزار رمز عبور در security.py</h3>
<pre><code>from pwdlib import PasswordHash

password_hasher = PasswordHash.recommended()

def hash_password(password: str) -> str:
    return password_hasher.hash(password)

def verify_password(password: str, stored_hash: str) -> bool:
    return password_hasher.verify(password, stored_hash)</code></pre>
<p>شیء password_hasher تنظیمات پیشنهادی کتابخانه را به کار می‌گیرد. تابع hash_password رمز ورودی را هش می‌کند. تابع verify_password رمز واردشده را با هش ذخیره‌شده مقایسهٔ امن می‌کند و نتیجهٔ بولی True یا False می‌دهد. برای مقایسه، رمز تازه را دوباره هش و رشته‌ها را با هم برابر نکنید؛ روش verify مخصوص همین کار است.</p>

<h3>۵. مدل دادهٔ ثبت‌نام</h3>
<pre><code>from pydantic import BaseModel, EmailStr, Field

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=12, max_length=128)</code></pre>
<p>BaseModel پایهٔ مدل اعتبارسنجی Pydantic است. EmailStr قالب ایمیل را بررسی می‌کند و ممکن است به نصب وابستگی email-validator نیاز داشته باشد. Field محدودیت‌های فیلد را تعیین می‌کند. حداقل طول ۱۲ فقط یک قاعدهٔ آموزشی نمونه است؛ در سامانهٔ واقعی باید سیاست رمز عبور، بررسی رمزهای افشاشده، محدودیت تلاش و تجربهٔ کاربری را نیز طراحی کنید. طول زیاد نیز باید محدود شود تا درخواست‌های غیرعادی منابع سرور را مصرف نکنند.</p>

<h3>۶. ثبت کاربر بدون ذخیرهٔ رمز اصلی</h3>
<pre><code>def create_user(connection, user_data: UserCreate):
    password_hash = hash_password(user_data.password)

    cursor = connection.execute(
        "INSERT INTO users (email, password_hash) VALUES (?, ?)",
        (str(user_data.email), password_hash)
    )
    connection.commit()

    return {
        "id": cursor.lastrowid,
        "email": str(user_data.email)
    }</code></pre>
<p>در این تابع، فقط هش رمز وارد ستون password_hash می‌شود. علامت سؤال در دستور SQL جای‌نگهدار پارامتر است. مقدارها جداگانه به execute داده می‌شوند تا دادهٔ ورودی به‌عنوان دستور SQL تفسیر نشود. ایمیل و شناسه را می‌توان در پاسخ بازگرداند، اما هش رمز و رمز اصلی نباید در پاسخ API ظاهر شوند.</p>
<p>در برنامهٔ کامل، خطای ایمیل تکراری را بگیرید و به پاسخ مناسب مانند 409 تبدیل کنید. جزئیات داخلی پایگاه داده را به کاربر نمایش ندهید.</p>

<h3>۷. وابستگی دریافت کاربر جاری</h3>
<p>FastAPI امکان تعریف dependency را می‌دهد. این تابع در این مرحله یک نقطهٔ اتصال است؛ در نسخهٔ واقعی باید اعتبار نشست یا توکن امضاشده را با کتابخانهٔ معتبر بررسی کند. هویت نباید از یک شناسهٔ دلخواه در query یا body پذیرفته شود.</p>
<pre><code>from dataclasses import dataclass
from fastapi import Depends, HTTPException, status

@dataclass
class CurrentUser:
    id: int
    email: str

def get_current_user() -> CurrentUser:
    # این مقدار فقط برای آزمون محلی است؛ احراز هویت واقعی نیست.
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="ابتدا باید وارد حساب شوید"
    )</code></pre>
<p>این نسخه عمداً همیشه 401 می‌دهد تا اشتباهاً تصور نکنید که صرف تعریف تابع، ورود کاربران را فعال می‌کند. در درس بعدی می‌توان آن را به سامانهٔ نشست یا توکن امن متصل کرد. تا آن زمان، این کد را به‌عنوان سامانهٔ ورود آمادهٔ انتشار استفاده نکنید.</p>

<h3>۸. وابستگی را به مسیر FastAPI وصل کنید</h3>
<pre><code>@app.get("/me")
def read_my_profile(
    current_user: CurrentUser = Depends(get_current_user)
):
    return {
        "id": current_user.id,
        "email": current_user.email
    }</code></pre>
<p>@app.get("/me") مسیر HTTP GET را ثبت می‌کند. Depends(get_current_user) به FastAPI می‌گوید ابتدا تابع وابستگی را اجرا کند و نتیجه را به پارامتر current_user بدهد. اگر وابستگی خطای 401 بدهد، بدنهٔ تابع اجرا نمی‌شود. در حالت احراز هویت موفق، پاسخ فقط اطلاعات عمومی پروفایل را بازمی‌گرداند.</p>

<h3>۹. مهم‌ترین قانون: فیلتر مالک در همهٔ پرس‌وجوها</h3>
<p>برای خواندن یک کار، شرط شناسه و شناسهٔ مالک را هم‌زمان بررسی کنید:</p>
<pre><code>def get_task_for_user(connection, task_id: int, user_id: int):
    row = connection.execute(
        """
        SELECT id, title, description, is_done, created_at
        FROM tasks
        WHERE id = ? AND user_id = ?
        """,
        (task_id, user_id)
    ).fetchone()

    return row</code></pre>
<p>اگر ردیفی برنگردد، یا کار وجود ندارد یا متعلق به کاربر دیگری است. معمولاً پاسخ 404 برای هر دو حالت انتخاب می‌شود تا وجود شناسه‌های دیگر کاربران افشا نشود. مهم این است که پاسخ و رفتار برنامه اطلاعات مالکیت دیگران را لو ندهد.</p>

<h3>۱۰. ساخت کار با مالک تأییدشده</h3>
<pre><code>@app.post("/tasks", status_code=201)
def create_task(
    data: TaskCreate,
    current_user: CurrentUser = Depends(get_current_user)
):
    return repository.create_task(
        title=data.title,
        description=data.description,
        user_id=current_user.id
    )</code></pre>
<p>به تابع repository مقدار user_id را از current_user می‌دهیم؛ نه از data. بنابراین کاربر نمی‌تواند با تغییر بدنهٔ JSON، کار را به حساب شخص دیگری نسبت دهد. تابع repository نیز باید ستون user_id را در INSERT ذخیره کند.</p>

<h3>۱۱. خواندن فهرست کارهای خود کاربر</h3>
<pre><code>def list_tasks_for_user(connection, user_id: int):
    return connection.execute(
        """
        SELECT id, title, description, is_done, created_at
        FROM tasks
        WHERE user_id = ?
        ORDER BY id DESC
        """,
        (user_id,)
    ).fetchall()</code></pre>
<p>WHERE user_id = ? شرط مالکیت است. ORDER BY id DESC نتیجه‌ها را از شناسهٔ بزرگ‌تر به کوچک‌تر مرتب می‌کند. fetchall همهٔ ردیف‌های مطابق را می‌خواند. در فهرست‌های بزرگ، صفحه‌بندی limit و offset یا صفحه‌بندی مبتنی بر نشانگر را اضافه کنید.</p>

<h3>۱۲. ویرایش و حذف نیز باید مالک را بررسی کنند</h3>
<p>در UPDATE و DELETE هم شرط مالک را فراموش نکنید:</p>
<pre><code>UPDATE tasks
SET title = ?
WHERE id = ? AND user_id = ?;

DELETE FROM tasks
WHERE id = ? AND user_id = ?;</code></pre>
<p>اگر فقط WHERE id = ? بنویسید، امکان تغییر یا حذف دادهٔ کاربر دیگر ایجاد می‌شود. پس از اجرای دستور، تعداد ردیف‌های تغییرکرده را بررسی کنید. اگر صفر بود، پاسخ 404 بدهید. این قاعده برای دریافت، ویرایش و حذف یکسان است.</p>

<h3>۱۳. نمونهٔ آزمون برای جلوگیری از دسترسی بین کاربران</h3>
<pre><code>def test_user_cannot_read_another_users_task(client, user_a, user_b):
    task_id = create_task_for_user(user_a)

    response = client.get(
        f"/tasks/{task_id}",
        headers=auth_headers(user_b)
    )

    assert response.status_code == 404</code></pre>
<p>این آزمون دو کاربر جدا دارد. کار متعلق به user_a ساخته می‌شود؛ سپس user_b تلاش می‌کند آن را بخواند. انتظار داریم پاسخ 404 باشد. توابع user_a، user_b، create_task_for_user و auth_headers در این قطعه، fixture یا تابع کمکی آزمون هستند و باید در فایل آزمایش تعریف شوند. آزمون واقعی باید علاوه بر خواندن، ویرایش و حذف را نیز بررسی کند.</p>

<h3>۱۴. توضیح کلمه‌به‌کلمه و نشانه‌به‌نشانهٔ یک تابع</h3>
<p>اکنون تابع get_task_for_user را دقیق بررسی می‌کنیم:</p>
<pre><code>def get_task_for_user(connection, task_id: int, user_id: int):
    row = connection.execute(
        "SELECT id, title FROM tasks WHERE id = ? AND user_id = ?",
        (task_id, user_id)
    ).fetchone()
    return row</code></pre>
<ul>
<li><strong>def</strong>: واژهٔ کلیدی پایتون برای تعریف تابع است.</li>
<li><strong>get_task_for_user</strong>: نام تابع است؛ get یعنی دریافت، task یعنی کار، for_user یعنی برای یک کاربر.</li>
<li><strong>( )</strong>: پرانتزها محدودهٔ پارامترهای تابع را مشخص می‌کنند.</li>
<li><strong>connection</strong>: پارامتری است که اتصال فعال پایگاه داده را دریافت می‌کند.</li>
<li><strong>,</strong>: ویرگول پارامترها را از یکدیگر جدا می‌کند.</li>
<li><strong>task_id</strong>: شناسهٔ کاری است که می‌خواهیم پیدا کنیم.</li>
<li><strong>:</strong> در task_id: int نوع پارامتر را معرفی می‌کند.</li>
<li><strong>int</strong>: نوع عدد صحیح است.</li>
<li><strong>user_id</strong>: شناسهٔ کاربری است که باید مالک کار باشد.</li>
<li><strong>:</strong> پایانی خط تعریف تابع، آغاز بدنهٔ تابع را مشخص می‌کند.</li>
<li><strong>row</strong>: نام متغیری است که نتیجهٔ پرس‌وجو در آن ذخیره می‌شود.</li>
<li><strong>=</strong>: مقدار سمت راست را در متغیر سمت چپ قرار می‌دهد.</li>
<li><strong>connection.execute</strong>: متد execute را از شیء connection فراخوانی می‌کند تا دستور SQL اجرا شود.</li>
<li><strong>.</strong>: نقطه برای دسترسی به متد یا ویژگی شیء استفاده می‌شود.</li>
<li><strong>(</strong> و <strong>)</strong> پس از execute: آرگومان‌های متد را دربر می‌گیرند.</li>
<li><strong>SELECT</strong>: در SQL برای انتخاب ستون‌ها استفاده می‌شود.</li>
<li><strong>id, title</strong>: دو ستونی هستند که می‌خواهیم دریافت کنیم.</li>
<li><strong>FROM tasks</strong>: مشخص می‌کند داده از جدول tasks خوانده شود.</li>
<li><strong>WHERE</strong>: شرط انتخاب ردیف‌ها را آغاز می‌کند.</li>
<li><strong>id = ?</strong>: شناسهٔ ردیف باید با مقدار پارامتر اول برابر باشد.</li>
<li><strong>AND</strong>: هر دو شرط باید هم‌زمان درست باشند.</li>
<li><strong>user_id = ?</strong>: مالک ردیف باید با مقدار پارامتر دوم برابر باشد.</li>
<li><strong>?</strong>: جای‌نگهدار پارامتر است؛ مقدار واقعی جداگانه داده می‌شود.</li>
<li><strong>(task_id, user_id)</strong>: یک tuple پایتون است؛ ترتیب مقادیر با ترتیب علامت‌های سؤال مطابقت دارد.</li>
<li><strong>.fetchone()</strong>: یک ردیف مطابق را دریافت می‌کند؛ اگر ردیفی نباشد، None برمی‌گرداند.</li>
<li><strong>return row</strong>: نتیجه را به جایی که تابع فراخوانی شده تحویل می‌دهد.</li>
</ul>
<p><strong>چرا دو شرط مهم‌اند؟</strong> شرط اول می‌گوید کدام کار را می‌خواهیم؛ شرط دوم می‌گوید آن کار باید متعلق به چه کسی باشد. حذف شرط دوم می‌تواند کنترل دسترسی را از بین ببرد.</p>

<h3>۱۵. جریان کامل درخواست</h3>
<ol>
<li>مرورگر درخواست را به مسیر /tasks می‌فرستد.</li>
<li>FastAPI وابستگی get_current_user را اجرا می‌کند.</li>
<li>لایهٔ احراز هویت باید نشست یا توکن را بررسی کند.</li>
<li>پس از موفقیت، شیء current_user ساخته می‌شود.</li>
<li>مسیر، شناسهٔ current_user.id را به لایهٔ repository می‌دهد.</li>
<li>پرس‌وجوی SQL هم شناسهٔ کار و هم شناسهٔ مالک را بررسی می‌کند.</li>
<li>فقط دادهٔ مجاز در پاسخ بازگردانده می‌شود.</li>
</ol>

<h3>۱۶. خطاهای رایج و راه پیشگیری</h3>
<ul>
<li>ذخیرهٔ رمز ساده: همیشه از الگوریتم هش مناسب رمز عبور استفاده کنید.</li>
<li>اعتماد به user_id ارسالی: شناسهٔ مالک را از هویت تأییدشده بگیرید.</li>
<li>فراموش‌کردن شرط مالک: همهٔ مسیرهای دریافت، ویرایش و حذف را بررسی کنید.</li>
<li>بازگرداندن password_hash: مدل پاسخ عمومی جداگانه بسازید و فیلد حساس را حذف کنید.</li>
<li>نمایش خطای پایگاه داده: جزئیات داخلی را ثبت امن کنید و پیام عمومی بدهید.</li>
<li>استفاده از کلید ثابت در کد: کلیدها باید از تنظیمات امن محیطی بیایند و قابل تعویض باشند.</li>
<li>نبود آزمون دسترسی: آزمون‌های دو کاربره برای خواندن، تغییر و حذف بنویسید.</li>
</ul>

<h3>۱۷. تمرین‌های مرحله‌ای</h3>
<ol>
<li>جدول users را در یک پایگاه دادهٔ آزمایشی بسازید.</li>
<li>تابع hash_password را اجرا کنید و بررسی کنید متن اصلی رمز در خروجی وجود ندارد.</li>
<li>تابع verify_password را با رمز درست و نادرست آزمایش کنید.</li>
<li>در جدول tasks ستون user_id اضافه کنید و برای داده‌های قبلی برنامهٔ مهاجرت بنویسید.</li>
<li>تابع get_task_for_user را پیاده‌سازی و برای شناسهٔ مالک درست و نادرست آزمایش کنید.</li>
<li>شرط مالکیت را به UPDATE و DELETE اضافه کنید.</li>
<li>برای دو کاربر، آزمون جداسازی داده‌ها بنویسید.</li>
</ol>

<h3>۱۸. پرسش‌های ارزیابی با پاسخ</h3>
<ol>
<li>احراز هویت چه تفاوتی با مجوزدهی دارد؟ — احراز هویت هویت را تشخیص می‌دهد؛ مجوزدهی اجازهٔ انجام عمل را بررسی می‌کند.</li>
<li>چرا رمز عبور را هش می‌کنیم؟ — تا متن اصلی رمز در پایگاه داده ذخیره نشود.</li>
<li>چرا user_id بدنهٔ درخواست قابل اعتماد نیست؟ — درخواست‌کننده می‌تواند آن را تغییر دهد.</li>
<li>چرا در SQL از علامت سؤال استفاده می‌کنیم؟ — برای جداسازی مقدار ورودی از متن دستور SQL.</li>
<li>چرا شرط user_id باید در UPDATE و DELETE هم باشد؟ — تا کاربر نتواند دادهٔ متعلق به دیگران را تغییر دهد یا حذف کند.</li>
<li>چرا آزمون دو کاربره ضروری است؟ — چون باید ثابت کنیم مالک دیگر به داده دسترسی ندارد.</li>
</ol>

<h3>۱۹. نتیجه و معیار تسلط</h3>
<p>وقتی بتوانید رمز را به‌درستی هش کنید، هویت درخواست را از منبع معتبر به دست آورید، مالکیت هر ردیف را در SQL بررسی کنید و آزمون‌های دو کاربره بنویسید، مفاهیم اصلی این بخش را آموخته‌اید. این نمونه هنوز سامانهٔ ورود کامل نیست؛ تابع get_current_user عمداً دسترسی را رد می‌کند تا مرز میان نقطهٔ اتصال آموزشی و احراز هویت واقعی روشن بماند.</p>
</section>`;
const previous = window.openLesson;
if (typeof previous !== "function") return;
window.openLesson = function(number){
  previous(number);
  if (Number(number) !== 100) return;
  const target = document.getElementById("lessonContent");
  if (!target || document.getElementById("lesson-100-auth-extension")) return;
  const holder = document.createElement("div");
  holder.innerHTML = html;
  target.appendChild(holder.firstElementChild);
};
})();