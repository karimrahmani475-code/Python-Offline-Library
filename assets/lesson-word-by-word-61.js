/* توضیح واژه‌به‌واژه درس ۶۱: پارامتردهی در pytest */
(function () {
  "use strict";
  const html = `
  <section id="lesson-61-word-detail" class="lesson-word-by-word">
    <h2>توضیح کامل و واژه‌به‌واژه: آزمایش چند حالت با pytest</h2>
    <p>در این درس یاد می‌گیریم یک تست را با چند ورودی متفاوت اجرا کنیم؛ بدون آن‌که برای هر ورودی یک تابع تست جداگانه بنویسیم. این روش در کتابخانه pytest با نام <code>parametrize</code> شناخته می‌شود.</p>
    <h3>۱. ساختار پوشه‌ها</h3>
    <pre><code>my_project/
    app.py
    test_app.py</code></pre>
    <p><code>app.py</code> کد اصلی برنامه را نگه می‌دارد و <code>test_app.py</code> آزمایش‌ها را. جدا نگه‌داشتن این دو فایل باعث می‌شود کد برنامه با کد آزمایش اشتباه نشود.</p>
    <h3>۲. فایل app.py ــ کد اصلی</h3>
    <pre><code>def square(number):
    return number * number</code></pre>
    <p><strong>خط اول:</strong> واژه <code>def</code> دستور تعریف تابع در پایتون است. پس از آن نام تابع، یعنی <code>square</code>، آمده است. این نام را خود برنامه‌نویس انتخاب کرده و معنای آن «مربع» است.</p>
    <p><code>(</code> پرانتز باز و <code>)</code> پرانتز بسته، محدوده پارامترهای تابع را مشخص می‌کنند. واژه <code>number</code> نام پارامتر است؛ یعنی جایگاهی برای مقداری که هنگام فراخوانی تابع به آن می‌دهیم. <code>:</code> دونقطه پایان سرخط تعریف تابع را نشان می‌دهد و می‌گوید بدنه تابع در خط‌های تو‌رفته بعدی قرار دارد.</p>
    <p><strong>خط دوم:</strong> فاصله‌های ابتدای خط نشان می‌دهند این دستور داخل تابع است. <code>return</code> مقدار نتیجه را از تابع به محل فراخوانی بازمی‌گرداند. <code>number</code> همان پارامتر است. علامت <code>*</code> عمل ضرب را انجام می‌دهد. عبارت <code>number * number</code> عدد را در خودش ضرب می‌کند؛ بنابراین مربع آن عدد به دست می‌آید.</p>
    <h3>۳. فایل test_app.py ــ آزمایش چند ورودی</h3>
    <pre><code>import pytest
from app import square

@pytest.mark.parametrize(
    "number, expected",
    [
        (2, 4),
        (3, 9),
        (5, 25),
        (0, 0),
        (-2, 4),
    ],
)
def test_square(number, expected):
    result = square(number)
    assert result == expected</code></pre>
    <h3>۴. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><code>import</code> دستور واردکردن یک ماژول یا کتابخانه است. <code>pytest</code> نام کتابخانه آزمایش است. این خط به ما امکان می‌دهد امکانات pytest را در فایل تست به کار ببریم.</p>
    <p><code>from</code> یعنی «از». <code>app</code> نام فایل <code>app.py</code> است؛ هنگام import پسوند <code>.py</code> نوشته نمی‌شود. <code>import</code> دوم می‌گوید نام <code>square</code> را از فایل app وارد کن تا بتوانیم آن تابع را آزمایش کنیم.</p>
    <p><code>@</code> نشانه آغاز decorator است؛ یعنی دستوری که رفتار تابعی را که پس از آن می‌آید تنظیم می‌کند. <code>pytest.mark</code> به بخش علامت‌گذاری‌های pytest اشاره دارد. نقطه <code>.</code> برای دسترسی به عضو داخل یک ماژول یا شیء استفاده می‌شود. <code>parametrize</code> نام قابلیتی است که یک تست را با مجموعه‌ای از داده‌ها چند بار اجرا می‌کند.</p>
    <p>پرانتز <code>(</code> بعد از parametrize فراخوانی این قابلیت را آغاز می‌کند و <code>)</code> آن را می‌بندد. در رشته <code>"number, expected"</code> دو نام پارامتر نوشته شده‌اند؛ ویرگول <code>,</code> آن‌ها را از هم جدا می‌کند. این نام‌ها باید با پارامترهای تابع تست در پایین یکسان باشند.</p>
    <p>علامت <code>[</code> فهرست داده‌ها را آغاز می‌کند و <code>]</code> پایان آن است. هر جفت پرانتز مانند <code>(2, 4)</code> یک ردیف آزمایش است: مقدار اول به <code>number</code> و مقدار دوم به <code>expected</code> داده می‌شود. ویرگول میان جفت‌ها، ردیف‌ها را جدا می‌کند. در این مثال پنج ردیف داریم؛ پس pytest تابع تست را پنج بار اجرا می‌کند.</p>
    <p>در <code>def test_square(number, expected):</code>، <code>def</code> تابع تست را تعریف می‌کند. نام <code>test_square</code> با <code>test_</code> آغاز شده تا pytest آن را به‌عنوان تست شناسایی کند. <code>number</code> ورودی تابع اصلی است و <code>expected</code> نتیجه‌ای است که انتظار داریم. دونقطه <code>:</code> پایان سرخط را نشان می‌دهد.</p>
    <p>در خط بعد، <code>result</code> نام یک متغیر است. علامت <code>=</code> مقدار سمت راست را در متغیر سمت چپ قرار می‌دهد. <code>square(number)</code> تابع square را با مقدار فعلی number اجرا می‌کند. پرانتزها محدوده آرگومان تابع را مشخص می‌کنند.</p>
    <p>در خط آخر، <code>assert</code> یعنی «بررسی کن که این شرط درست باشد». <code>result</code> نتیجه واقعی است. <code>==</code> دو مقدار را از نظر برابری مقایسه می‌کند؛ این با <code>=</code> که مقداردهی می‌کند فرق دارد. <code>expected</code> نتیجه مورد انتظار است. اگر دو مقدار برابر نباشند، آن تست شکست می‌خورد.</p>
    <h3>۵. نتیجه هر ردیف</h3>
    <table>
      <thead><tr><th>number</th><th>محاسبه</th><th>expected</th></tr></thead>
      <tbody>
        <tr><td>2</td><td>2 × 2 = 4</td><td>4</td></tr>
        <tr><td>3</td><td>3 × 3 = 9</td><td>9</td></tr>
        <tr><td>5</td><td>5 × 5 = 25</td><td>25</td></tr>
        <tr><td>0</td><td>0 × 0 = 0</td><td>0</td></tr>
        <tr><td>-2</td><td>-2 × -2 = 4</td><td>4</td></tr>
      </tbody>
    </table>
    <h3>۶. اجرای تست</h3>
    <p>در ترمینال، ابتدا وارد پوشه پروژه شو و این دستور را اجرا کن:</p>
    <pre><code>python -m pytest -v</code></pre>
    <p><code>python</code> مفسر پایتون را اجرا می‌کند. <code>-m</code> به پایتون می‌گوید ماژول مشخص‌شده را به‌عنوان برنامه اجرا کند. <code>pytest</code> نام ماژول آزمایش است. <code>-v</code> کوتاه‌شده verbose است و گزارش جزئی‌تری نشان می‌دهد. اگر همه چیز درست باشد، باید پنج تست موفق ببینی؛ معمولاً گزارش پایانی شامل <code>5 passed</code> خواهد بود.</p>
    <h3>۷. خطاهای رایج</h3>
    <ul>
      <li>اگر نام‌های داخل رشته پارامترها با نام‌های تابع تست یکسان نباشند، pytest نمی‌تواند داده‌ها را درست به تابع بدهد.</li>
      <li>اگر تابع <code>square</code> را از <code>app</code> وارد نکنی، نام آن در فایل تست شناخته نمی‌شود.</li>
      <li>اگر به‌جای <code>==</code> از <code>=</code> در assert استفاده کنی، کد از نظر نحوی نادرست می‌شود؛ چون <code>=</code> برای مقداردهی است.</li>
      <li>نام فایل تست را به شکل <code>test_app.py</code> نگه دار تا pytest به‌سادگی آن را پیدا کند.</li>
    </ul>
    <h3>۸. تمرین</h3>
    <p>تابعی به نام <code>double(number)</code> بنویس که عدد را دو برابر کند. سپس با <code>@pytest.mark.parametrize</code> دست‌کم چهار ورودی مانند ۱، ۴، صفر و عدد منفی را آزمایش کن. برای هر ورودی، نتیجه مورد انتظار را خودت محاسبه کن.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 61) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-61-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();