/* آموزش واژه‌به‌واژه درس ۶۶: Generator و yield */
(function () {
  "use strict";
  const html = `
  <section id="lesson-66-word-detail" class="lesson-word-by-word">
    <h2>آموزش کامل درس ۶۶: Generator و دستور yield</h2>
    <p>در درس قبل با Iterable و Iterator آشنا شدیم. Iterator می‌تواند مقدارها را یکی‌یکی تحویل دهد. Generator راه ساده‌ای در پایتون برای ساخت Iterator است. به‌جای آن‌که همه مقدارها را یک‌جا بسازیم، Generator هر مقدار را هنگام نیاز تولید می‌کند.</p>

    <h3>۱. تابع Generator چیست؟</h3>
    <p>تابع Generator تابعی است که در بدنه آن از دستور <code>yield</code> استفاده شده باشد. وقتی این تابع را صدا می‌زنیم، معمولاً بدنه آن همان لحظه به‌طور کامل اجرا نمی‌شود؛ یک شیء Generator دریافت می‌کنیم. با درخواست مقدار بعدی، اجرای تابع تا رسیدن به yield بعدی پیش می‌رود.</p>
    <p>Generator خودش نوعی Iterator است؛ بنابراین می‌توان از آن در حلقه <code>for</code> و با تابع <code>next()</code> استفاده کرد.</p>

    <h3>۲. تفاوت return و yield</h3>
    <ul>
      <li><code>return</code> مقدار را برمی‌گرداند و اجرای تابع را پایان می‌دهد.</li>
      <li><code>yield</code> یک مقدار را تحویل می‌دهد، اما وضعیت تابع را نگه می‌دارد تا بعداً از همان نقطه ادامه دهد.</li>
    </ul>
    <pre><code>def normal_function():
    return 10

def generator_function():
    yield 10</code></pre>
    <p>تابع اول یک مقدار معمولی برمی‌گرداند؛ تابع دوم یک Generator می‌سازد که مقدار ۱۰ را هنگام درخواست تحویل می‌دهد.</p>

    <h3>۳. کد اصلی درس: تولید عددها یکی‌یکی</h3>
    <pre><code>def count_up_to(limit):
    number = 1
    while number &lt;= limit:
        yield number
        number += 1

numbers = count_up_to(3)

for value in numbers:
    print(value)</code></pre>
    <p>خروجی برنامه:</p>
    <pre><code>1
2
3</code></pre>

    <h3>۴. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><strong>خط ۱: <code>def count_up_to(limit):</code></strong></p>
    <ul>
      <li><code>def</code>: کلمه کلیدی ساختن یا تعریف‌کردن تابع در پایتون است.</li>
      <li><code>count_up_to</code>: نامی است که برای تابع انتخاب کرده‌ایم. معنی آن «شمردن تا یک حد» است. نام تابع را برنامه‌نویس انتخاب می‌کند.</li>
      <li><code>(</code> و <code>)</code>: پرانتزها محدوده پارامترهای تابع را مشخص می‌کنند.</li>
      <li><code>limit</code>: پارامتر تابع است؛ یعنی مقداری که هنگام فراخوانی به تابع می‌دهیم و حد نهایی شمارش را مشخص می‌کند.</li>
      <li><code>:</code>: دونقطه نشان می‌دهد که بدنه تابع در خط‌های بعدی آغاز می‌شود.</li>
    </ul>
    <p><strong>خط ۲: <code>number = 1</code></strong></p>
    <ul>
      <li><code>number</code>: نام متغیری است که عدد فعلی شمارش را نگه می‌دارد.</li>
      <li><code>=</code>: عملگر انتساب است؛ مقدار سمت راست را در نام سمت چپ قرار می‌دهد. این علامت در اینجا به معنی مقایسه نیست.</li>
      <li><code>1</code>: مقدار آغازین شمارش است؛ پس شمارش از یک شروع می‌شود.</li>
    </ul>
    <p><strong>خط ۳: <code>while number &lt;= limit:</code></strong></p>
    <ul>
      <li><code>while</code>: حلقه‌ای می‌سازد که تا وقتی شرط درست باشد، بدنه‌اش تکرار می‌شود.</li>
      <li><code>number</code>: مقدار فعلی شمارش.</li>
      <li><code>&lt;=</code>: عملگر «کوچک‌تر یا مساوی» است؛ بررسی می‌کند عدد فعلی از حد بیشتر نباشد.</li>
      <li><code>limit</code>: حدی که هنگام فراخوانی به تابع داده‌ایم.</li>
      <li><code>:</code>: آغاز بدنه حلقه را مشخص می‌کند.</li>
    </ul>
    <p><strong>خط ۴: <code>yield number</code></strong></p>
    <ul>
      <li><code>yield</code>: مقدار فعلی را به درخواست‌کننده تحویل می‌دهد و اجرای تابع را موقتاً متوقف می‌کند؛ وضعیت تابع حفظ می‌شود.</li>
      <li><code>number</code>: همان مقداری است که در این نوبت تولید و تحویل داده می‌شود.</li>
      <li>فاصله میان دو واژه فقط جداکننده آن‌هاست؛ پایتون از آن می‌فهمد که yield دستور است و number مقدار آن.</li>
    </ul>
    <p><strong>خط ۵: <code>number += 1</code></strong></p>
    <ul>
      <li><code>number</code>: متغیری که قرار است تغییر کند.</li>
      <li><code>+=</code>: شکل کوتاه‌شده افزودن و انتساب است؛ یعنی یک واحد به مقدار فعلی اضافه کن و نتیجه را دوباره در همان متغیر قرار بده. معادل <code>number = number + 1</code> است.</li>
      <li><code>1</code>: مقداری که به عدد فعلی اضافه می‌شود.</li>
    </ul>
    <p><strong>خط ۷: <code>numbers = count_up_to(3)</code></strong></p>
    <ul>
      <li><code>numbers</code>: نام متغیری است که شیء Generator در آن نگهداری می‌شود.</li>
      <li><code>=</code>: نتیجه سمت راست را به متغیر سمت چپ نسبت می‌دهد.</li>
      <li><code>count_up_to</code>: تابع Generator تعریف‌شده در بالا است.</li>
      <li><code>(3)</code>: تابع با مقدار ۳ فراخوانی می‌شود؛ پس limit برابر ۳ خواهد بود.</li>
      <li>نکته مهم: در این لحظه هنوز همه عددها تولید نشده‌اند؛ یک Generator ساخته شده است.</li>
    </ul>
    <p><strong>خط ۹: <code>for value in numbers:</code></strong></p>
    <ul>
      <li><code>for</code>: حلقه‌ای برای دریافت مقدارهای یک‌به‌یک از یک مجموعه یا Iterator است.</li>
      <li><code>value</code>: متغیری است که در هر دور، مقدار بعدی Generator را دریافت می‌کند.</li>
      <li><code>in</code>: مشخص می‌کند مقدارها از کدام شیء گرفته شوند.</li>
      <li><code>numbers</code>: همان Generator است که در خط ۷ ساختیم.</li>
      <li><code>:</code>: آغاز بدنه حلقه را مشخص می‌کند.</li>
    </ul>
    <p><strong>خط ۱۰: <code>print(value)</code></strong></p>
    <ul>
      <li><code>print</code>: تابع داخلی پایتون برای نمایش مقدار در خروجی است.</li>
      <li><code>(</code> و <code>)</code>: مقدار موردنظر برای نمایش را درون پرانتز قرار می‌دهند.</li>
      <li><code>value</code>: عددی است که حلقه در دور فعلی از Generator گرفته است.</li>
    </ul>

    <h3>۵. برنامه در زمان اجرا چه اتفاقی می‌افتد؟</h3>
    <ol>
      <li>تابع با limit برابر ۳ فراخوانی می‌شود و یک Generator ساخته می‌شود.</li>
      <li>حلقه for اولین مقدار را درخواست می‌کند؛ تابع از ابتدا اجرا می‌شود و number برابر ۱ می‌شود.</li>
      <li>شرط ۱ کوچک‌تر یا مساوی ۳ درست است؛ yield عدد ۱ را تحویل می‌دهد و اجرای تابع موقتاً می‌ایستد.</li>
      <li>درخواست بعدی، اجرا را از بعد از yield ادامه می‌دهد؛ number یک واحد زیاد می‌شود و به ۲ می‌رسد.</li>
      <li>همین روند برای ۲ و ۳ تکرار می‌شود. پس از تحویل ۳، عدد به ۴ می‌رسد و شرط نادرست می‌شود؛ Generator پایان می‌یابد.</li>
    </ol>

    <h3>۶. استفاده مستقیم از next()</h3>
    <pre><code>def make_letters():
    yield "A"
    yield "B"
    yield "C"

letters = make_letters()

print(next(letters))
print(next(letters))
print(next(letters))</code></pre>
    <p>خروجی: A سپس B سپس C. هر بار next مقدار بعدی را درخواست می‌کند. بعد از تمام‌شدن Generator، درخواست دیگری با StopIteration پایان را نشان می‌دهد. حلقه for این پایان را خودش مدیریت می‌کند.</p>

    <h3>۷. چرا Generator حافظه کمتری مصرف می‌کند؟</h3>
    <p>فرض کن می‌خواهیم خط‌های یک فایل بزرگ را بخوانیم. اگر همه خط‌ها را یک‌جا در یک فهرست ذخیره کنیم، ممکن است حافظه زیادی مصرف شود. اما پیمایش مستقیم فایل، خط‌ها را یکی‌یکی در اختیار حلقه قرار می‌دهد:</p>
    <pre><code>with open("notes.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())</code></pre>
    <p>در این نمونه، فایل یک‌به‌یک پیمایش می‌شود؛ لازم نیست همه خط‌ها را هم‌زمان در یک فهرست نگهداری کنیم. <code>strip()</code> فاصله‌های اضافی ابتدا و انتهای متن، از جمله پایان خط را حذف می‌کند.</p>

    <h3>۸. نکته‌های مهم و اشتباه‌های رایج</h3>
    <ul>
      <li>وجود <code>yield</code> باعث می‌شود تابع، Generator باشد؛ <code>return</code> به‌تنهایی چنین کاری نمی‌کند.</li>
      <li>Generator معمولاً یک‌بار مصرف است. وقتی به پایان رسید، برای پیمایش دوباره باید تابع سازنده را دوباره فراخوانی کنیم.</li>
      <li>اگر بعد از yield افزایش متغیر را فراموش کنیم، ممکن است حلقه بی‌پایان شود؛ شرط و تغییر متغیر را با هم بررسی کن.</li>
      <li>Generator مقدارها را هنگام نیاز تولید می‌کند؛ به این روش تولید تنبل یا Lazy Evaluation می‌گویند.</li>
      <li>تورفتگی بدنه تابع و حلقه اهمیت دارد؛ دستورهای داخل هر بخش باید با فاصله‌گذاری درست نوشته شوند.</li>
    </ul>

    <h3>۹. تمرین‌های درس</h3>
    <ol>
      <li>تابع Generator بنویس که عددهای ۲ تا ۶ را یکی‌یکی تولید کند.</li>
      <li>تابعی بساز که نام سه شهر را با yield به‌ترتیب تحویل دهد.</li>
      <li>با next() دو مقدار نخست یک Generator را دریافت کن و آن‌ها را چاپ کن.</li>
      <li>توضیح بده چرا Generator برای پیمایش داده‌های زیاد می‌تواند از ساختن یک فهرست کامل مناسب‌تر باشد.</li>
    </ol>
    <h3>۱۰. آزمون کوتاه</h3>
    <p><strong>پرسش:</strong> مهم‌ترین تفاوت yield با return چیست؟</p>
    <p><strong>پاسخ:</strong> return تابع را پایان می‌دهد؛ yield مقدار را تحویل می‌دهد و امکان ادامه اجرای تابع از همان نقطه را در درخواست بعدی حفظ می‌کند.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 66) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-66-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();