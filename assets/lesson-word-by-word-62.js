/* توضیح واژه‌به‌واژه درس ۶۲: Type Hint در پایتون */
(function () {
  "use strict";
  const html = `
  <section id="lesson-62-word-detail" class="lesson-word-by-word">
    <h2>آموزش کامل درس ۶۲: راهنمای نوع داده (Type Hint)</h2>
    <p>در درس قبل یاد گرفتیم چگونه یک تابع را با چند ورودی آزمایش کنیم. اکنون به موضوعی می‌رسیم که خواندن و نگهداری کد را آسان‌تر می‌کند: راهنمای نوع داده یا Type Hint.</p>
    <h3>۱. Type Hint چیست؟</h3>
    <p>Type Hint یعنی برنامه‌نویس کنار نام متغیر یا پارامتر تابع، نوع داده مورد انتظار را مشخص کند. برای نمونه، ممکن است اعلام کنیم یک پارامتر باید عدد صحیح باشد و نتیجه تابع نیز عدد صحیح برگرداند.</p>
    <p>نکته بسیار مهم: Type Hint معمولاً به‌تنهایی جلوی ورود نوع اشتباه را در زمان اجرای برنامه نمی‌گیرد. این راهنما برای انسان، ویرایشگر کد و ابزارهای بررسی نوع است. برای کنترل واقعی ورودی باید در صورت نیاز شرط و اعتبارسنجی بنویسیم.</p>
    <h3>۲. نمونه ساده</h3>
    <pre><code>age: int = 20
name: str = "Sara"
height: float = 1.65
is_student: bool = True</code></pre>
    <ul>
      <li><code>int</code>: عدد صحیح، مانند ۲۰ یا ۷-.</li>
      <li><code>str</code>: رشته متنی، مانند <code>"Sara"</code>.</li>
      <li><code>float</code>: عدد اعشاری، مانند ۱٫۶۵.</li>
      <li><code>bool</code>: مقدار منطقی؛ فقط <code>True</code> یا <code>False</code>.</li>
    </ul>
    <h3>۳. یک تابع با راهنمای نوع</h3>
    <pre><code>def calculate_total(price: float, count: int) -> float:
    total = price * count
    return total

bill = calculate_total(12.5, 3)
print(bill)</code></pre>
    <p>خروجی:</p>
    <pre><code>37.5</code></pre>
    <h3>۴. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><strong>سرخط تابع:</strong> <code>def</code> واژه کلیدی تعریف تابع است. با آن به پایتون می‌گوییم تابعی می‌سازیم. <code>calculate_total</code> نام انتخابی تابع است؛ معنی آن محاسبه مجموع است. نام تابع بهتر است کاری را که انجام می‌دهد بیان کند.</p>
    <p>پرانتز باز <code>(</code> آغاز فهرست پارامترهاست. <code>price</code> نام پارامتر اول است. دونقطه <code>:</code> بعد از آن آغاز راهنمای نوع را نشان می‌دهد و <code>float</code> می‌گوید انتظار داریم قیمت عدد اعشاری باشد. ویرگول <code>,</code> پارامتر اول را از پارامتر دوم جدا می‌کند.</p>
    <p><code>count</code> نام پارامتر دوم است. دونقطه بعد از آن راهنمای نوع را آغاز می‌کند و <code>int</code> یعنی عدد صحیح. پرانتز بسته <code>)</code> پایان فهرست پارامترهاست.</p>
    <p>علامت پیکان <code>-&gt;</code> در تعریف تابع، نوع نتیجه مورد انتظار را معرفی می‌کند. <code>float</code> پس از پیکان یعنی تابع قرار است یک عدد اعشاری برگرداند. این علامت خودش محاسبه انجام نمی‌دهد و مقدار را تبدیل نمی‌کند. دونقطه پایانی <code>:</code> پایان سرخط تابع و آغاز بدنه آن را مشخص می‌کند.</p>
    <p><strong>خط دوم:</strong> تورفتگی ابتدای خط نشان می‌دهد دستور داخل تابع است. <code>total</code> نام متغیری است که نتیجه محاسبه در آن نگهداری می‌شود. علامت <code>=</code> مقدار سمت راست را در متغیر سمت چپ قرار می‌دهد. <code>price</code> و <code>count</code> همان دو پارامترند. علامت <code>*</code> عمل ضرب را انجام می‌دهد.</p>
    <p><strong>خط سوم:</strong> <code>return</code> نتیجه را از تابع به فراخواننده برمی‌گرداند. <code>total</code> متغیری است که در خط قبل محاسبه شده است. بعد از اجرای return، اجرای همان تابع پایان می‌یابد.</p>
    <p><strong>خط پنجم:</strong> <code>bill</code> نام متغیری بیرون از تابع است. <code>=</code> مقدار برگشتی را در آن قرار می‌دهد. <code>calculate_total</code> نام تابعی است که می‌خواهیم اجرا کنیم. در پرانتزها مقدارهای واقعی را می‌دهیم: <code>12.5</code> قیمت و <code>3</code> تعداد است. ویرگول این دو آرگومان را جدا می‌کند.</p>
    <p><strong>خط ششم:</strong> <code>print</code> تابع آماده پایتون برای نمایش اطلاعات است. <code>bill</code> مقداری است که می‌خواهیم نمایش دهیم. پرانتزها آرگومان print را در بر می‌گیرند.</p>
    <h3>۵. تفاوت پارامتر و آرگومان</h3>
    <p>پارامتر، نامی است که هنگام تعریف تابع می‌نویسیم؛ در این مثال <code>price</code> و <code>count</code>. آرگومان، مقدار واقعی‌ای است که هنگام فراخوانی تابع می‌فرستیم؛ در این مثال <code>12.5</code> و <code>3</code>.</p>
    <h3>۶. راهنمای نوع برای رشته و فهرست</h3>
    <pre><code>def greet(name: str) -> str:
    return "Hello " + name

def sum_scores(scores: list[int]) -> int:
    return sum(scores)

print(greet("Ali"))
print(sum_scores([10, 15, 20]))</code></pre>
    <p>در <code>list[int]</code>، واژه <code>list</code> می‌گوید داده از نوع فهرست است و <code>int</code> داخل کروشه نشان می‌دهد اعضای مورد انتظار فهرست عدد صحیح‌اند. کروشه‌ها در اینجا برای نوشتن نوع اعضای فهرست‌اند، نه ساختن یک فهرست واقعی.</p>
    <p>خروجی نمونه:</p>
    <pre><code>Hello Ali
45</code></pre>
    <h3>۷. اگر ورودی اشتباه باشد چه می‌شود؟</h3>
    <pre><code>def greet(name: str) -> str:
    return "Hello " + name

print(greet(25))</code></pre>
    <p>راهنمای <code>str</code> به‌تنهایی عدد ۲۵ را به متن تبدیل نمی‌کند و مانع اجرای تابع هم نمی‌شود. در این مثال، عمل جمع رشته با عدد خطای زمان اجرا ایجاد می‌کند. برای تبدیل آگاهانه می‌توان از <code>str(25)</code> استفاده کرد؛ برای کنترل ورودی کاربر باید نوع و مقدار آن را جداگانه بررسی کنیم.</p>
    <h3>۸. اشتباهات رایج</h3>
    <ul>
      <li>فکر کردن به این‌که <code>age: int</code> خودش مقدار age را به عدد صحیح تبدیل می‌کند؛ این برداشت نادرست است.</li>
      <li>فراموش کردن تفاوت <code>:</code> برای راهنمای نوع با <code>=</code> برای مقداردهی.</li>
      <li>نوشتن نوع نتیجه بعد از پیکان در جای نادرست؛ ساختار درست <code>def function() -&gt; int:</code> است.</li>
      <li>تصور این‌که Type Hint جایگزین اعتبارسنجی ورودی کاربر است؛ برای داده نامطمئن هنوز باید بررسی انجام شود.</li>
    </ul>
    <h3>۹. تمرین‌های مرحله‌ای</h3>
    <ol>
      <li>متغیری به نام <code>city</code> بساز و برای آن نوع <code>str</code> بنویس.</li>
      <li>تابع <code>triple(number: int) -&gt; int</code> بساز که عدد را سه برابر کند.</li>
      <li>تابع <code>average(values: list[float]) -&gt; float</code> طراحی کن. برای فهرست خالی چه باید کرد؟ درباره این حالت فکر کن و پیش از تقسیم، آن را بررسی کن.</li>
      <li>برای هر تابع، دو ورودی معتبر و یک ورودی نامعتبر را آزمایش کن و تفاوت Type Hint و اعتبارسنجی را توضیح بده.</li>
    </ol>
    <h3>۱۰. جمع‌بندی مفهومی</h3>
    <p>Type Hint نوع داده مورد انتظار را مستند می‌کند. در پارامترها بعد از نام و دونقطه می‌آید؛ برای نوع نتیجه تابع بعد از <code>-&gt;</code> نوشته می‌شود. این قابلیت خوانایی کد و کمک ابزارهای توسعه را بهتر می‌کند، اما به‌تنهایی تضمین نمی‌کند که داده واقعی همان نوع باشد.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 62) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-62-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();