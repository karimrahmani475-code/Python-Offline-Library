/* توضیح واژه‌به‌واژه و اجرای کامل نمونه درس ۵۸ */
(function () {
  "use strict";
  const extra = {
    58: `
      <section class="lesson-depth-supplement">
        <h2>آموزش بسیار دقیق: توضیح واژه‌به‌واژه برنامه دفترچه مخاطبان</h2>
        <p>در این مثال، اطلاعات چند مخاطب را در یک دیکشنری نگه می‌داریم، آن را در فایل JSON ذخیره می‌کنیم، دوباره از فایل می‌خوانیم و در پایان اطلاعات را نمایش می‌دهیم. این مثال چند مفهوم مهم Python را در کنار هم تمرین می‌دهد.</p>
        <h3>کد کامل برنامه</h3>
        <pre><code>import json

contacts = {"Sara": "0700000000", "Omid": "0790000000"}

with open("contacts.json", "w", encoding="utf-8") as file:
    json.dump(contacts, file, ensure_ascii=False, indent=2)

with open("contacts.json", "r", encoding="utf-8") as file:
    saved_contacts = json.load(file)

for name, phone in saved_contacts.items():
    print(name, "->", phone)</code></pre>
        <h3>توضیح خط‌به‌خط و واژه‌به‌واژه</h3>
        <ol>
          <li><code>import json</code>: واژه <code>import</code> فرمان واردکردن یک ماژول است؛ ماژول مجموعه‌ای از ابزارهای آماده است. <code>json</code> نام ماژول استاندارد Python برای کار با قالب JSON است. پس این خط ابزارهای خواندن و نوشتن JSON را در برنامه در دسترس قرار می‌دهد.</li>
          <li><code>contacts = {...}</code>: نام <code>contacts</code> یک متغیر است؛ یعنی نامی برای دسترسی به داده. علامت <code>=</code> مقدار سمت راست را به این نام نسبت می‌دهد. آکولادهای <code>{ }</code> در اینجا یک دیکشنری می‌سازند. در دیکشنری، هر مورد از یک کلید و یک مقدار تشکیل می‌شود. <code>"Sara"</code> کلید اول و <code>"0700000000"</code> مقدار آن است. ویرگول دو مورد را از هم جدا می‌کند. همه شماره‌ها داخل کوتیشن هستند؛ بنابراین رشته متنی‌اند، نه عدد. این کار صفر ابتدای شماره را حفظ می‌کند.</li>
          <li><code>with</code>: یک بلوک مدیریت منبع را آغاز می‌کند. در این مثال منبع، فایل است. مزیت آن این است که پس از پایان بلوک، فایل به‌صورت خودکار بسته می‌شود.</li>
          <li><code>open(...)</code>: تابع آماده Python برای بازکردن فایل است. آرگومان اول <code>"contacts.json"</code> نام فایل است. آرگومان دوم <code>"w"</code> حالت نوشتن است؛ اگر فایل وجود نداشته باشد ساخته می‌شود و اگر وجود داشته باشد محتوای قبلی آن جایگزین می‌شود. <code>encoding="utf-8"</code> روش رمزگذاری متن را مشخص می‌کند تا حروف زبان‌های مختلف درست ذخیره شوند.</li>
          <li><code>as file</code>: واژه <code>as</code> شیء فایل بازشده را با نام محلی <code>file</code> در اختیار بلوک قرار می‌دهد. <code>file</code> نام متغیری است که در خط‌های داخل بلوک برای اشاره به همان فایل استفاده می‌کنیم.</li>
          <li><code>:</code> در پایان خط <code>with</code> نشان می‌دهد بلوک دستورات بعدی آغاز می‌شود. تورفتگی چهار فاصله‌ای خط بعد، آن دستور را داخل بلوک قرار می‌دهد. در Python تورفتگی بخشی از ساختار برنامه است.</li>
          <li><code>json.dump(contacts, file, ensure_ascii=False, indent=2)</code>: <code>json</code> ماژول است و نقطه <code>.</code> به ابزار داخل ماژول دسترسی می‌دهد. <code>dump</code> داده را مستقیماً در فایل می‌نویسد. آرگومان اول <code>contacts</code> داده اصلی است؛ آرگومان دوم <code>file</code> مقصد نوشتن است. <code>ensure_ascii=False</code> می‌گوید حروف غیر ASCII به شکل خوانا ذخیره شوند. <code>indent=2</code> خروجی را با تورفتگی دو فاصله‌ای مرتب می‌کند. پرانتزها آرگومان‌های تابع را دربر می‌گیرند و ویرگول‌ها آن‌ها را جدا می‌کنند.</li>
          <li>بلوک دوم <code>with open(...)</code>: فایل را دوباره باز می‌کند، اما این بار حالت <code>"r"</code> یعنی خواندن انتخاب شده است. چون فایل قبلاً ساخته شده، داده‌های ذخیره‌شده را می‌توان خواند. نام متغیر <code>file</code> دوباره استفاده شده، اما این بار به فایلِ بازشده برای خواندن اشاره می‌کند.</li>
          <li><code>saved_contacts = json.load(file)</code>: <code>load</code> محتوای JSON را از فایل می‌خواند و به نوع داده مناسب Python تبدیل می‌کند. نتیجه در متغیر <code>saved_contacts</code> قرار می‌گیرد. تفاوت مهم: <code>dump</code> برای نوشتن در فایل و <code>load</code> برای خواندن از فایل است؛ <code>dumps</code> و <code>loads</code> با رشته متنی کار می‌کنند.</li>
          <li><code>for name, phone in saved_contacts.items():</code>: واژه <code>for</code> حلقه را آغاز می‌کند. <code>name</code> متغیر دریافت‌کننده کلید و <code>phone</code> متغیر دریافت‌کننده مقدار است. ویرگول یعنی دو مقدار جداگانه دریافت می‌شوند. <code>in</code> می‌گوید داده‌ها از کجا گرفته شوند. <code>saved_contacts.items()</code> جفت‌های کلید و مقدار دیکشنری را یکی‌یکی فراهم می‌کند. پرانتز پس از <code>items</code> متد را اجرا می‌کند. دونقطه و تورفتگی، بدنه حلقه را مشخص می‌کنند.</li>
          <li><code>print(name, "->", phone)</code>: تابع <code>print</code> مقدارها را در خروجی نمایش می‌دهد. <code>name</code> نام مخاطب است؛ رشته <code>"->"</code> فقط یک جداکننده نمایشی است؛ <code>phone</code> شماره مخاطب است. ویرگول‌ها باعث می‌شوند این سه مقدار با فاصله از هم چاپ شوند.</li>
        </ol>
        <h3>خروجی مورد انتظار</h3>
        <pre><code>Sara -> 0700000000
Omid -> 0790000000</code></pre>
        <p>ترتیب نمایش در این مثال مطابق ترتیب درج موارد در دیکشنری است. فایل <code>contacts.json</code> نیز در پوشه‌ای ساخته می‌شود که برنامه از همان‌جا اجرا شده است.</p>
        <h3>محتوای تقریبی فایل JSON</h3>
        <pre><code>{
  "Sara": "0700000000",
  "Omid": "0790000000"
}</code></pre>
        <h3>نکته‌های مهم و اشتباهات رایج</h3>
        <ul>
          <li>اگر به‌جای <code>"w"</code> از <code>"r"</code> برای نوشتن استفاده کنی، اجازه نوشتن نداری؛ حالت فایل باید با کاری که می‌خواهی انجام دهی سازگار باشد.</li>
          <li>حالت <code>"w"</code> محتوای قبلی فایل را پاک و جایگزین می‌کند. برای افزودن متن به انتهای فایل حالت <code>"a"</code> وجود دارد، اما برای فایل JSON معمولاً باید کل ساختار را بخوانی، تغییر دهی و دوباره ذخیره کنی.</li>
          <li>اگر فایل هنگام خواندن وجود نداشته باشد، خطای <code>FileNotFoundError</code> رخ می‌دهد.</li>
          <li>اگر محتوای فایل JSON خراب باشد، خطای <code>json.JSONDecodeError</code> رخ می‌دهد.</li>
          <li>شماره تلفن را معمولاً رشته نگه می‌داریم؛ چون محاسبه ریاضی روی آن انجام نمی‌دهیم و ممکن است صفر آغازین یا علامت مثبت داشته باشد.</li>
        </ul>
        <h3>تمرین برای یادگیری</h3>
        <p>یک مخاطب به نام <code>"Ali"</code> با شماره فرضی <code>"0701111111"</code> به دیکشنری اضافه کن، برنامه را اجرا کن و بررسی کن که هر سه مخاطب در خروجی و فایل JSON دیده شوند. سپس توضیح بده چرا شماره تلفن را رشته ذخیره کردیم.</p>
      </section>`
  };
  const previousOpenLesson = window.openLesson;
  if (typeof previousOpenLesson === "function") {
    window.openLesson = function (number) {
      previousOpenLesson(number);
      const html = extra[Number(number)];
      const target = document.getElementById("lessonContent");
      if (!html || !target) return;
      const section = document.createElement("section");
      section.className = "lesson-word-by-word";
      section.innerHTML = html;
      target.appendChild(section);
    };
  }
})();