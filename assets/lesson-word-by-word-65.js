/* توضیح واژه‌به‌واژه درس ۶۵: Iterable و Iterator */
(function () {
  "use strict";
  const html = `
  <section id="lesson-65-word-detail" class="lesson-word-by-word">
    <h2>آموزش کامل درس ۶۵: Iterable و Iterator</h2>
    <p>در پایتون بارها از حلقه <code>for</code> استفاده می‌کنیم تا روی اعضای یک فهرست یا حروف یک رشته حرکت کنیم. برای فهمیدن این‌که این حرکت چگونه انجام می‌شود، باید دو مفهوم را بشناسیم: Iterable و Iterator.</p>
    <h3>۱. Iterable چیست؟</h3>
    <p>Iterable یا «قابل پیمایش» شیئی است که می‌توان از آن یک پیمایش‌گر ساخت و اعضایش را یکی‌یکی دریافت کرد. فهرست، تاپل، رشته، دیکشنری و مجموعه از نمونه‌های رایج Iterable هستند.</p>
    <pre><code>names = ["Ali", "Sara", "Omid"]

for name in names:
    print(name)</code></pre>
    <p>حلقه for می‌تواند اعضای فهرست names را یکی‌یکی دریافت کند. خود فهرست یک Iterable است.</p>
    <h3>۲. Iterator چیست؟</h3>
    <p>Iterator یا «پیمایش‌گر» شیئی است که وضعیت پیمایش را نگه می‌دارد و در هر بار درخواست، عضو بعدی را می‌دهد. معمولاً با تابع <code>iter()</code> از یک Iterable، یک Iterator می‌سازیم و با <code>next()</code> عضو بعدی را می‌گیریم.</p>
    <pre><code>names = ["Ali", "Sara", "Omid"]

iterator = iter(names)

print(next(iterator))
print(next(iterator))
print(next(iterator))</code></pre>
    <p>خروجی:</p>
    <pre><code>Ali
Sara
Omid</code></pre>
    <h3>۳. چرا درخواست بعدی گاهی خطا می‌دهد؟</h3>
    <p>وقتی Iterator همه اعضا را تحویل داد، دیگر عضو بعدی ندارد. فراخوانی دوباره <code>next()</code> باعث <code>StopIteration</code> می‌شود. این نشانه پایان پیمایش است و حلقه for خودش این پایان را مدیریت می‌کند.</p>
    <pre><code>numbers = [10, 20]
iterator = iter(numbers)

print(next(iterator))
print(next(iterator))
# درخواست سوم عضو دیگری ندارد</code></pre>
    <h3>۴. کد اصلی درس: پیمایش ایمن با next و مقدار پیش‌فرض</h3>
    <pre><code>names = ["Ali", "Sara"]

iterator = iter(names)

first = next(iterator, "No more names")
second = next(iterator, "No more names")
third = next(iterator, "No more names")

print(first)
print(second)
print(third)</code></pre>
    <p>خروجی:</p>
    <pre><code>Ali
Sara
No more names</code></pre>
    <h3>۵. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><strong>خط اول:</strong> <code>names</code> نام متغیر است. علامت <code>=</code> مقدار سمت راست را در آن قرار می‌دهد. کروشه باز <code>[</code> و بسته <code>]</code> یک فهرست می‌سازند. متن‌های داخل کوتیشن، رشته هستند. ویرگول <code>,</code> اعضای فهرست را از هم جدا می‌کند.</p>
    <p><strong>خط دوم:</strong> <code>iterator</code> نام متغیر تازه است. <code>=</code> نتیجه سمت راست را در آن قرار می‌دهد. <code>iter</code> تابع آماده پایتون است که از شیء قابل پیمایش یک Iterator می‌سازد. پرانتز باز، آرگومان تابع را آغاز می‌کند؛ <code>names</code> فهرستی است که می‌خواهیم روی آن پیمایش کنیم؛ پرانتز بسته فراخوانی را پایان می‌دهد.</p>
    <p><strong>خط سوم:</strong> <code>first</code> نام متغیر است. <code>next</code> تابعی است که عضو بعدی Iterator را درخواست می‌کند. آرگومان اول آن <code>iterator</code> است. ویرگول آرگومان اول و دوم را جدا می‌کند. رشته <code>"No more names"</code> مقدار پیش‌فرض است: اگر Iterator تمام شده باشد، next همین متن را برمی‌گرداند و خطای StopIteration ایجاد نمی‌کند.</p>
    <p><strong>خط چهارم و پنجم:</strong> هر بار که <code>next(iterator, ...)</code> اجرا می‌شود، پیمایش‌گر به عضو بعدی می‌رود. بار اول Ali، بار دوم Sara و بار سوم چون عضوی باقی نمانده، متن پیش‌فرض برگردانده می‌شود.</p>
    <p><strong>سه خط print:</strong> <code>print</code> تابع نمایش است. پرانتزها مقدار مورد نمایش را در بر می‌گیرند. هر بار یکی از متغیرهای first، second یا third نمایش داده می‌شود.</p>
    <h3>۶. تفاوت مهم Iterable و Iterator</h3>
    <table>
      <thead><tr><th>ویژگی</th><th>Iterable</th><th>Iterator</th></tr></thead>
      <tbody>
        <tr><td>نقش</td><td>منبع داده قابل پیمایش</td><td>تحویل عضو بعدی</td></tr>
        <tr><td>نمونه</td><td>فهرست و رشته</td><td>نتیجه iter()</td></tr>
        <tr><td>تابع مرتبط</td><td>iter()</td><td>next()</td></tr>
        <tr><td>وضعیت</td><td>معمولاً می‌توان پیمایش تازه ساخت</td><td>موقعیت فعلی پیمایش را نگه می‌دارد</td></tr>
      </tbody>
    </table>
    <h3>۷. حلقه for در پشت صحنه</h3>
    <p>وقتی می‌نویسیم <code>for item in collection:</code>، پایتون به‌طور مفهومی یک Iterator از collection می‌سازد و پیوسته عضو بعدی را می‌گیرد. وقتی پیمایش تمام شود، حلقه به‌صورت خودکار متوقف می‌شود. بنابراین معمولاً لازم نیست خودمان next و StopIteration را مدیریت کنیم.</p>
    <h3>۸. پیمایش دیکشنری</h3>
    <pre><code>student = {"name": "Ali", "age": 20}

for key, value in student.items():
    print(key, value)</code></pre>
    <p>متد <code>items()</code> جفت‌های کلید و مقدار را برای پیمایش فراهم می‌کند. در هر دور حلقه، key کلید و value مقدار مربوط به آن را دریافت می‌کند.</p>
    <h3>۹. اشتباهات رایج</h3>
    <ul>
      <li>فراخوانی <code>next()</code> بیش از تعداد اعضا بدون مقدار پیش‌فرض یا مدیریت <code>StopIteration</code>.</li>
      <li>تصور این‌که خود فهرست و Iterator دقیقاً یک چیز هستند؛ فهرست منبع داده است و Iterator وضعیت پیمایش را نگه می‌دارد.</li>
      <li>فراموش‌کردن پرانتز در <code>iter(names)</code> یا <code>next(iterator)</code>؛ این‌ها فراخوانی تابع‌اند.</li>
      <li>استفاده دوباره از Iterator تمام‌شده و انتظار دریافت اعضا از ابتدا؛ برای پیمایش دوباره معمولاً باید Iterator تازه‌ای با <code>iter()</code> بسازیم.</li>
    </ul>
    <h3>۱۰. تمرین‌های عملی</h3>
    <ol>
      <li>یک فهرست از چهار شهر بساز و با iter و next سه عضو اول را دریافت کن.</li>
      <li>پس از پایان فهرست، next را با مقدار پیش‌فرض فراخوانی کن.</li>
      <li>از یک رشته Iterator بساز و حروف آن را یکی‌یکی نمایش بده.</li>
      <li>توضیح بده چرا حلقه for پس از پایان فهرست بدون نمایش خطای StopIteration متوقف می‌شود.</li>
    </ol>
    <h3>۱۱. جمع‌بندی</h3>
    <p>Iterable چیزی است که می‌توان از آن پیمایش‌گر ساخت. Iterator شیئی است که عضو بعدی را تحویل می‌دهد و وضعیت پیمایش را نگه می‌دارد. <code>iter()</code> برای ساخت Iterator و <code>next()</code> برای دریافت عضو بعدی استفاده می‌شود.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 65) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-65-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();