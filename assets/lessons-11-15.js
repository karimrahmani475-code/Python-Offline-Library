/* Detailed Python curriculum: lesson 11 */
(function () {
"use strict";
const lessons = {
11: {
title: "درس یازدهم: حلقه‌ها در پایتون؛ تکرار هوشمندانه با for و while",
lead: "در این درس یاد می‌گیری چگونه یک کار را چند بار بدون نوشتن دستورهای تکراری انجام بدهی. حلقه for، حلقه while، تابع range، شمارنده، شرط توقف، break، continue، حلقه‌های تو در تو و خطاهای رایج را با مثال و خروجی بررسی می‌کنیم.",
sections: `
<h2>۱. چرا به حلقه نیاز داریم؟</h2>
<p>فرض کن می‌خواهی یک پیام را ده بار نمایش بدهی. بدون حلقه باید ده دستور print بنویسی. اگر تعداد تکرارها صد یا هزار بار باشد، این روش خسته‌کننده و مستعد خطاست. <b>Loop (حلقه)</b> ساختاری است که یک یا چند دستور را چند بار اجرا می‌کند؛ یا تعداد تکرارها از قبل مشخص است، یا تکرار تا زمانی ادامه می‌یابد که یک شرط درست باشد.</p>
<pre><code>print("Python")
print("Python")
print("Python")</code></pre>
<p>همین کار با حلقه:</p>
<pre><code>for number in range(3):
    print("Python")</code></pre>
<p>هر دو برنامه سه خط مشابه نمایش می‌دهند؛ اما حلقه در برنامه‌های بزرگ‌تر بسیار قابل‌توسعه‌تر است.</p>

<h2>۲. اجزای اصلی تکرار</h2>
<ul><li><b>مقدار آغازین:</b> نقطه شروع شمارش یا پردازش.</li><li><b>شرط ادامه:</b> مشخص می‌کند تکرار ادامه پیدا کند یا پایان یابد.</li><li><b>بدنه:</b> دستورهایی که در هر دور اجرا می‌شوند.</li><li><b>تغییر وضعیت:</b> تغییری مانند افزایش شمارنده که حلقه را به پایان نزدیک می‌کند.</li></ul>
<p>در حلقه for حرکت به عضو بعدی معمولاً خودکار است؛ اما در while باید اغلب خودمان متغیری را تغییر بدهیم تا شرط روزی نادرست شود.</p>

<h2>۳. حلقه for</h2>
<p>از <code>for</code> برای پیمایش اعضای یک دنباله یا مجموعه استفاده می‌کنیم؛ مانند رشته، فهرست یا خروجی range. ساختار کلی:</p>
<pre><code>for variable in sequence:
    statements</code></pre>
<p><code>for</code> آغاز حلقه است؛ <code>variable</code> در هر دور مقدار عضو جاری را می‌گیرد؛ <code>in</code> ارتباط متغیر با دنباله را نشان می‌دهد؛ <code>sequence</code> چیزی است که پیمایش می‌شود؛ دونقطه پایان خط تعریف حلقه را نشان می‌دهد و دستورهای داخل حلقه باید تورفتگی داشته باشند.</p>
<pre><code>for name in ["Ali", "Sara", "Omid"]:
    print("Hello", name)</code></pre>
<p>خروجی:</p><pre><code>Hello Ali
Hello Sara
Hello Omid</code></pre>
<p>در دور اول name برابر Ali، در دور دوم Sara و در دور سوم Omid است. پس از پیمایش آخرین عضو، حلقه تمام می‌شود.</p>

<h2>۴. تابع range()</h2>
<p>تابع <code>range()</code> یک بازه از اعداد صحیح تولید می‌کند. سه شکل رایج آن:</p>
<pre><code>range(stop)
range(start, stop)
range(start, stop, step)</code></pre>
<p>در حالت اول شمارش از صفر شروع می‌شود و به stop نمی‌رسد:</p>
<pre><code>for n in range(5):
    print(n)</code></pre>
<p>خروجی: ۰، ۱، ۲، ۳، ۴. عدد ۵ در خروجی نیست؛ پس انتهای بازه شامل نمی‌شود.</p>
<p>با تعیین شروع و پایان:</p>
<pre><code>for n in range(2, 7):
    print(n)</code></pre>
<p>خروجی: ۲، ۳، ۴، ۵، ۶.</p>
<p>با تعیین گام:</p>
<pre><code>for n in range(2, 11, 2):
    print(n)</code></pre>
<p>خروجی: ۲، ۴، ۶، ۸، ۱۰. گام منفی برای شمارش معکوس است:</p>
<pre><code>for n in range(5, 0, -1):
    print(n)</code></pre>
<p>خروجی: ۵، ۴، ۳، ۲، ۱. گام صفر معتبر نیست؛ چون حرکت در بازه انجام نمی‌شود.</p>

<h2>۵. پیمایش رشته با for</h2>
<p>رشته از نویسه‌ها تشکیل شده است؛ بنابراین می‌توان نویسه‌ها را یکی‌یکی دریافت کرد:</p>
<pre><code>word = "Python"
for letter in word:
    print(letter)</code></pre>
<p>خروجی هر حرف در یک خط است: P، y، t، h، o، n. در هر دور متغیر letter نویسه فعلی را نگه می‌دارد.</p>

<h2>۶. حلقه while</h2>
<p>حلقه <code>while</code> تا وقتی شرط آن درست باشد تکرار می‌شود. مثال شمارش یک تا پنج:</p>
<pre><code>counter = 1

while counter <= 5:
    print(counter)
    counter = counter + 1

print("پایان شمارش")</code></pre>
<p>خروجی: ۱، ۲، ۳، ۴، ۵ و سپس «پایان شمارش».</p>
<ol><li>ابتدا counter برابر یک می‌شود.</li><li>شرط بررسی می‌کند آیا counter کوچک‌تر یا مساوی پنج است.</li><li>اگر شرط درست باشد، مقدار چاپ می‌شود.</li><li>سپس counter یک واحد افزایش می‌یابد.</li><li>وقتی counter برابر شش شود، شرط نادرست و حلقه تمام می‌شود.</li></ol>
<p>تفاوت اصلی با for این است که while بیشتر برای وضعیتی مناسب است که پایان تکرار به یک شرط وابسته باشد.</p>

<h2>۷. تفاوت for و while</h2>
<table><thead><tr><th>ویژگی</th><th>for</th><th>while</th></tr></thead><tbody><tr><td>کاربرد معمول</td><td>پیمایش مجموعه یا تعداد مشخص</td><td>تکرار تا برقرار بودن شرط</td></tr><tr><td>حرکت</td><td>رفتن به عضو بعدی خودکار است</td><td>تغییر وضعیت را معمولاً خودمان انجام می‌دهیم</td></tr><tr><td>مثال</td><td>چاپ اعداد ۱ تا ۱۰</td><td>تکرار تا زمانی که شرط برقرار است</td></tr></tbody></table>
<p>بسیاری از مسئله‌ها با هر دو حلقه قابل حل‌اند. انتخاب بهتر، روشی است که کد را روشن‌تر و کم‌خطاتر کند.</p>

<h2>۸. حلقه بی‌نهایت و راه پیشگیری</h2>
<p>اگر شرط while هیچ‌گاه نادرست نشود، حلقه بی‌نهایت ایجاد می‌شود. در مثال زیر counter تغییر نمی‌کند:</p>
<pre><code>counter = 1
while counter <= 5:
    print(counter)</code></pre>
<p>چون counter همیشه یک است، شرط همیشه درست می‌ماند. نسخه اصلاح‌شده:</p>
<pre><code>counter = 1
while counter <= 5:
    print(counter)
    counter += 1</code></pre>
<p><code>counter += 1</code> شکل کوتاه <code>counter = counter + 1</code> است. پیش از اجرای هر while از خودت بپرس: چه تغییری باعث می‌شود شرط در آینده نادرست شود؟</p>

<h2>۹. دستور break</h2>
<p><code>break</code> نزدیک‌ترین حلقه را فوراً متوقف می‌کند:</p>
<pre><code>for n in range(1, 10):
    if n == 5:
        break
    print(n)</code></pre>
<p>خروجی: ۱، ۲، ۳، ۴. وقتی n برابر پنج شود، break اجرا می‌شود و عدد پنج چاپ نمی‌شود.</p>

<h2>۱۰. دستور continue</h2>
<p><code>continue</code> ادامه بدنه تکرار فعلی را رد می‌کند و حلقه را به دور بعد می‌برد:</p>
<pre><code>for n in range(1, 6):
    if n == 3:
        continue
    print(n)</code></pre>
<p>خروجی: ۱، ۲، ۴، ۵. حلقه متوقف نشده؛ فقط چاپ عدد سه رد شده است. تفاوت را به خاطر بسپار: break خروج از حلقه است و continue ردکردن تکرار جاری.</p>

<h2>۱۱. حلقه‌های تو در تو</h2>
<p>اگر حلقه‌ای داخل بدنه حلقه دیگر باشد، آن را حلقه تو در تو می‌نامیم. حلقه داخلی برای هر دور حلقه بیرونی کامل اجرا می‌شود:</p>
<pre><code>for row in range(1, 4):
    for column in range(1, 3):
        print("ردیف:", row, "ستون:", column)</code></pre>
<p>سه ردیف و دو ستون داریم؛ بنابراین دستور داخلی شش بار اجرا می‌شود.</p>
<p>مثال جدول ضرب سه در سه:</p>
<pre><code>for row in range(1, 4):
    for column in range(1, 4):
        print(row * column, end=" ")
    print()</code></pre>
<p>خروجی:</p><pre><code>1 2 3
2 4 6
3 6 9</code></pre>
<p>پارامتر <code>end=" "</code> خروجی را در همان خط و با فاصله چاپ می‌کند. print خالی در پایان هر ردیف به خط بعد می‌رود.</p>

<h2>۱۲. شمارنده و مجموع‌ساز</h2>
<p>برای شمردن تعداد موارد از شمارنده استفاده می‌کنیم:</p>
<pre><code>count = 0
for n in range(1, 6):
    count += 1
print("تعداد:", count)</code></pre>
<p>خروجی: تعداد: ۵. برای محاسبه مجموع:</p>
<pre><code>total = 0
for n in range(1, 6):
    total += n
print("مجموع:", total)</code></pre>
<p>خروجی: مجموع: ۱۵. مقدار total در هر دور عدد جاری را دریافت می‌کند. برای مجموع معمولاً از صفر شروع می‌کنیم؛ برای ضرب معمولاً از یک.</p>

<h2>۱۳. بخش else در حلقه</h2>
<p>پس از حلقه می‌توان بخش else نوشت. این بخش وقتی اجرا می‌شود که حلقه به‌صورت عادی تمام شود؛ اگر break اجرا شده باشد، else اجرا نمی‌شود:</p>
<pre><code>for n in range(1, 4):
    print(n)
else:
    print("تکرارها کامل شد")</code></pre>
<p>این ساختار در جست‌وجو کاربرد دارد؛ می‌توان پس از پیمایش کامل اعلام کرد که مورد موردنظر پیدا نشده است.</p>

<h2>۱۴. الگوریتم و فلوچارت شمارش</h2>
<p><b>مسئله:</b> اعداد یک تا پنج را نمایش بده.</p>
<p><b>الگوریتم:</b> شروع؛ counter را یک کن؛ شرط counter کوچک‌تر یا مساوی پنج را بررسی کن؛ اگر درست بود مقدار را نمایش بده و یک واحد افزایش بده؛ سپس به شرط برگرد؛ اگر نادرست بود پایان.</p>
<p><b>شبه‌کد انگلیسی:</b></p>
<pre><code>START
counter = 1
WHILE counter <= 5
    DISPLAY counter
    counter = counter + 1
END WHILE
END</code></pre>
<p><b>فلوچارت متنی:</b></p>
<pre><code>شروع
  |
counter = 1
  |
آیا counter <= 5 ؟
  | بله             | خیر
نمایش counter       پایان
  |
counter = counter + 1
  |
بازگشت به شرط</code></pre>
<p>در فلوچارت، بیضی برای شروع و پایان، مستطیل برای عملیات و لوزی برای تصمیم‌گیری استفاده می‌شود.</p>

<h2>۱۵. پروژه اول: ساخت جدول ضرب</h2>
<p><b>هدف:</b> جدول ضرب عدد هفت را از یک تا ده نمایش بده.</p>
<pre><code>number = 7
print("جدول ضرب عدد", number)

for multiplier in range(1, 11):
    result = number * multiplier
    print(number, "×", multiplier, "=", result)</code></pre>
<p><b>خروجی نمونه:</b></p>
<pre><code>جدول ضرب عدد 7
7 × 1 = 7
7 × 2 = 14
7 × 3 = 21
...
7 × 10 = 70</code></pre>
<p><b>توضیح خط‌به‌خط:</b> عدد هفت در number ذخیره می‌شود؛ عنوان چاپ می‌شود؛ range اعداد یک تا ده را تولید می‌کند؛ multiplier در هر دور مقدار جاری را می‌گیرد؛ حاصل ضرب در result ذخیره و چاپ می‌شود.</p>
<p><b>توسعه:</b> عدد را به ۹ تغییر بده، بازه را تا بیست افزایش بده یا با دو حلقه تو در تو جدول چند عدد را چاپ کن.</p>

<h2>۱۶. پروژه دوم: محاسبه مجموع و میانگین</h2>
<p><b>هدف:</b> مجموع پنج عدد را حساب و میانگین آن‌ها را پیدا کن.</p>
<pre><code>numbers = [12, 15, 18, 10, 20]
total = 0
count = 0

for value in numbers:
    total += value
    count += 1

if count > 0:
    average = total / count
    print("تعداد:", count)
    print("مجموع:", total)
    print("میانگین:", average)
else:
    print("داده‌ای برای محاسبه وجود ندارد.")</code></pre>
<p><b>خروجی:</b></p><pre><code>تعداد: 5
مجموع: 75
میانگین: 15.0</code></pre>
<p><b>توضیح:</b> numbers پنج مقدار دارد. total و count از صفر شروع می‌شوند. حلقه هر مقدار را در value قرار می‌دهد؛ مقدار به مجموع افزوده و شمارنده زیاد می‌شود. شرط count > 0 از تقسیم بر صفر جلوگیری می‌کند. سپس مجموع بر تعداد تقسیم می‌شود.</p>
<p>این پروژه فعلاً از داده‌های ثابت استفاده می‌کند؛ بعداً آن را با ورودی کاربر توسعه می‌دهیم.</p>

<h2>۱۷. تمرین‌های عملی</h2>
<ol><li>با for اعداد صفر تا نه را چاپ کن.</li><li>با range اعداد ده تا بیست را نمایش بده.</li><li>اعداد زوج یک تا بیست را با گام دو چاپ کن.</li><li>با while از پنج تا یک شمارش معکوس انجام بده.</li><li>مجموع اعداد یک تا صد را محاسبه کن.</li><li>تعداد نویسه‌های یک رشته را با پیمایش بشمار و از len استفاده نکن.</li><li>با continue عدد سه را از خروجی یک تا پنج حذف کن.</li><li>با break حلقه را هنگام رسیدن به هفت متوقف کن.</li><li>با دو حلقه تو در تو مستطیلی سه ردیفی و چهار ستونی از ستاره بساز.</li><li>پروژه جدول ضرب را برای عدد ۹ اجرا کن.</li><li>یک عدد به فهرست پروژه دوم اضافه و مجموع و میانگین را دوباره محاسبه کن.</li><li>الگوریتم شمارش تعداد اعداد مثبت در یک مجموعه را بنویس و سپس پیاده‌سازی کن.</li></ol>

<h2>۱۸. خطاهای رایج</h2>
<ul><li>فراموش‌کردن دونقطه پس از for یا while.</li><li>تورفتگی نادرست در بدنه حلقه.</li><li>فراموش‌کردن اینکه عدد پایانی range شامل نمی‌شود.</li><li>نداشتن تغییر وضعیت در while و ایجاد حلقه بی‌نهایت.</li><li>اشتباه گرفتن break با continue.</li><li>آغاز مجموع با مقدار نامناسب؛ برای جمع از صفر شروع کن.</li><li>تقسیم بر صفر هنگام محاسبه میانگین؛ ابتدا تعداد داده‌ها را بررسی کن.</li></ul>

<h2>۱۹. جمع‌بندی</h2>
<p>for برای پیمایش اعضا و تعداد مشخصی تکرار مناسب است. while تا زمانی که شرط درست باشد ادامه پیدا می‌کند. range بازه عددی می‌سازد؛ break حلقه را متوقف می‌کند؛ continue تکرار فعلی را رد می‌کند. حلقه‌های تو در تو برای جدول‌ها و الگوها کاربرد دارند. مهم‌ترین اصل در طراحی حلقه، مشخص‌بودن شرط پایان است.</p>
`,
quiz: [
["حلقه برای چه کاری استفاده می‌شود؟", ["تکرار دستورها", "تعریف فایل", "تغییر رنگ صفحه"], 0],
["خروجی range(4) کدام است؟", ["۰، ۱، ۲، ۳", "۱، ۲، ۳، ۴", "۰، ۱، ۲، ۳، ۴"], 0],
["در حلقه while چه چیزی تکرار را کنترل می‌کند؟", ["شرط", "نام فایل", "نوع فونت"], 0],
["کدام دستور فوراً از حلقه خارج می‌شود؟", ["continue", "break", "print"], 1],
["continue چه می‌کند؟", ["کل برنامه را می‌بندد", "تکرار فعلی را رد می‌کند", "حلقه را حذف می‌کند"], 1]
]
}
};
const previousOpenLesson = window.openLesson;
window.openLesson = function (number) {
 const lesson = lessons[number];
 if (!lesson) return previousOpenLesson(number);
 if (number > state.unlocked) { toast("ابتدا درس‌های قبلی را تکمیل کن."); return; }
 showPage("lesson");
 const quizHtml = lesson.quiz.map((q,i) => '<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((choice,j) => '<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+choice+'</label>').join("")+'</div>').join("");
 $("#lessonContent").innerHTML = '<section class="lesson-reading"><span class="eyebrow">مبانی پایتون · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> هر کد را خودت تایپ کن، خروجی را پیش‌بینی کن و سپس اجرا کن. پروژه اول را با راهنمایی و پروژه دوم را مستقل انجام بده. زمان پیشنهادی: ۹۰ تا ۱۲۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>'+quizHtml+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>شرایط تکمیل درس</h2><p>هر دو پروژه و تمام تمرین‌ها را انجام بده و در آزمون حداقل ۸۰ امتیاز بگیر.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button><p id="completionHint" class="muted">ابتدا به هر پنج پرسش پاسخ بده.</p></div></section>';
 let passed = false;
 $("#submitDetailedQuiz").onclick = async () => {
  let score = 0, answered = 0;
  lesson.quiz.forEach((q,i) => { const selected = document.querySelector('input[name="q'+(i+1)+'"]:checked'); if (selected) { answered++; if (Number(selected.value) === q[2]) score += 20; } });
  if (answered !== 5) { $("#detailedQuizResult").textContent = "لطفاً به هر پنج پرسش پاسخ بده."; passed = false; $("#completeDetailedLesson").disabled = true; return; }
  passed = score >= 80;
  $("#detailedQuizResult").textContent = "نمره: "+score+" از ۱۰۰. "+(passed ? "آزمون را قبول شدی." : "برای قبولی حداقل ۸۰ امتیاز لازم است؛ دوباره تلاش کن.");
  if (backendOnline && backendStudentId) { try { await apiRequest("/api/students/"+backendStudentId+"/quiz", {method:"POST",body:JSON.stringify({lesson_id:number,score})}); } catch (error) { toast("نمره بررسی شد؛ ذخیره پایگاه داده انجام نشد."); } }
  $("#completeDetailedLesson").disabled = !passed;
  $("#completionHint").textContent = passed ? "آزمون قبول شد؛ پروژه‌ها را نیز انجام بده." : "برای بازشدن درس بعدی حداقل ۸۰ امتیاز لازم است.";
 };
 $("#completeDetailedLesson").onclick = () => {
  if (!passed) return;
  if (!state.done.includes(number)) state.done.push(number);
  state.unlocked = Math.max(state.unlocked, Math.min(TOTAL_LESSONS, number+1));
  save(); renderLessons(); toast("درس "+fa(number)+" تکمیل شد."); showPage("courses");
 };
};
})();