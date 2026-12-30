/* Lesson 70: detailed Context Manager tutorial */
(function(){
"use strict";
const html = `
<section id="lesson-70-word-detail" class="lesson-word-by-word">
<h2>آموزش کامل درس ۷۰: Context Manager و دستور with</h2>
<p>در برنامه‌نویسی، بعضی منابع پس از استفاده باید آزاد یا بسته شوند. فایل، اتصال پایگاه داده، اتصال شبکه و قفل نمونه‌هایی از منابع هستند. اگر منبع را باز کنیم و بستن آن را فراموش کنیم، ممکن است منابع سیستم بی‌دلیل اشغال بمانند. Context Manager الگوی استاندارد پایتون برای مدیریت آغاز و پایان استفاده از چنین منابعی است.</p>
<h3>۱. مفهوم محدوده مدیریت‌شده</h3>
<p>دستور <code>with</code> یک محدوده می‌سازد. هنگام ورود به محدوده، عملیات آماده‌سازی انجام می‌شود و هنگام خروج، عملیات پاک‌سازی اجرا می‌شود. پاک‌سازی در حالت عادی و در صورت بروز خطا نیز انجام می‌شود.</p>
<pre><code>with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Learning Python")

print("The file block has ended.")</code></pre>
<p>تابع open فایل را باز می‌کند. عبارت as شیء فایل را در متغیر file قرار می‌دهد. دستور write متن را می‌نویسد. پس از پایان بلوک، فایل خودکار بسته می‌شود.</p>
<h3>۲. معنی آرگومان‌های open</h3>
<ul>
<li><code>"notes.txt"</code>: نام یا مسیر فایل.</li>
<li><code>"w"</code>: حالت نوشتن؛ فایل را می‌سازد و اگر از قبل وجود داشته باشد محتوای قبلی را جایگزین می‌کند.</li>
<li><code>"r"</code>: حالت خواندن؛ فایل باید وجود داشته باشد.</li>
<li><code>"a"</code>: افزودن متن به انتهای فایل.</li>
<li><code>encoding="utf-8"</code>: روش تبدیل متن به بایت و برعکس؛ برای متن فارسی مناسب است.</li>
</ul>
<p>نکته مهم: پیش از استفاده از حالت w، مطمئن شو که جایگزین‌شدن محتوای قبلی فایل موردنظر تو است.</p>
<h3>۳. چرا with از روش دستی بهتر است؟</h3>
<pre><code>file = open("notes.txt", "w", encoding="utf-8")
try:
    file.write("Hello")
finally:
    file.close()</code></pre>
<p>این روش می‌تواند درست باشد، چون finally در پایان اجرا می‌شود. اما اگر هر بار مدیریت منبع را دستی بنویسیم، کد طولانی‌تر و احتمال فراموشی بیشتر می‌شود. نسخه with همان هدف را با ساختار ساده‌تر انجام می‌دهد.</p>
<h3>۴. ساخت Context Manager با کلاس</h3>
<pre><code>class FileManager:
    def __init__(self, filename):
        self.filename = filename
        self.file = None

    def __enter__(self):
        self.file = open(self.filename, "w", encoding="utf-8")
        return self.file

    def __exit__(self, exc_type, exc_value, traceback):
        if self.file is not None:
            self.file.close()

with FileManager("notes.txt") as file:
    file.write("Python is interesting")</code></pre>
<h3>۵. توضیح کد اصلی، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
<p><strong>خط ۱: <code>class FileManager:</code></strong></p>
<ul>
<li><code>class</code>: کلمه کلیدی تعریف کلاس است. کلاس قالبی برای ساخت نمونه‌ها یا شیءها فراهم می‌کند.</li>
<li>فاصله پس از class: کلمه کلیدی را از نام کلاس جدا می‌کند.</li>
<li><code>FileManager</code>: نام انتخاب‌شده برای کلاس است. در قرارداد رایج پایتون، نام کلاس با حرف بزرگ آغاز می‌شود.</li>
<li><code>:</code>: دونقطه آغاز بدنه کلاس را نشان می‌دهد. دستورهای تو‌رفته بعد از آن، متعلق به کلاس هستند.</li>
</ul>
<p><strong>خط ۲: <code>def __init__(self, filename):</code></strong></p>
<ul>
<li><code>def</code>: کلمه کلیدی تعریف تابع یا متد.</li>
<li><code>__init__</code>: متد ویژه مقداردهی اولیه است که هنگام ساخته‌شدن نمونه کلاس فراخوانی می‌شود.</li>
<li>دو زیرخط در ابتدا و انتهای <code>__init__</code>: بخشی از نام ویژه متد هستند و نباید حذف شوند.</li>
<li><code>(</code> و <code>)</code>: پارامترهای متد را در بر می‌گیرند.</li>
<li><code>self</code>: ارجاع به نمونه فعلی کلاس است. در فراخوانی متد نمونه، پایتون این آرگومان را خودکار فراهم می‌کند.</li>
<li><code>,</code>: پارامترها را از هم جدا می‌کند.</li>
<li><code>filename</code>: پارامتری است که نام یا مسیر فایل را دریافت می‌کند.</li>
<li><code>:</code>: آغاز بدنه متد.</li>
</ul>
<p><strong>خط ۳: <code>self.filename = filename</code></strong></p>
<ul>
<li><code>self</code>: نمونه فعلی کلاس.</li>
<li><code>.</code>: عملگر دسترسی به ویژگی یا متد یک شیء.</li>
<li><code>filename</code> پس از نقطه: نام ویژگی‌ای که روی نمونه ذخیره می‌کنیم.</li>
<li><code>=</code>: عملگر انتساب؛ مقدار سمت راست را در ویژگی سمت چپ قرار می‌دهد.</li>
<li><code>filename</code> سمت راست: پارامتری است که از هنگام ساخت نمونه دریافت شده است.</li>
</ul>
<p>پس از اجرای این خط، نام فایل در خود نمونه ذخیره می‌شود تا متدهای دیگر به آن دسترسی داشته باشند.</p>
<p><strong>خط ۴: <code>self.file = None</code></strong></p>
<ul>
<li><code>self.file</code>: ویژگی‌ای برای نگهداری شیء فایل.</li>
<li><code>=</code>: انتساب مقدار.</li>
<li><code>None</code>: مقدار ویژه پایتون به معنی نبود مقدار. در این لحظه هنوز فایل را باز نکرده‌ایم.</li>
</ul>
<p><strong>خط ۶: <code>def __enter__(self):</code></strong></p>
<ul>
<li><code>def</code>: تعریف متد.</li>
<li><code>__enter__</code>: متد ویژه‌ای که هنگام ورود به محدوده with اجرا می‌شود.</li>
<li><code>self</code>: نمونه‌ای که قرار است وارد محدوده مدیریت‌شده شود.</li>
<li><code>()</code>: محدوده پارامترهای متد.</li>
<li><code>:</code>: آغاز بدنه متد.</li>
</ul>
<p>معمولاً در این متد منبع را آماده یا باز می‌کنیم. مقداری که از این متد با return برگردانده می‌شود، در متغیر پس از as قرار می‌گیرد.</p>
<p><strong>خط ۷: <code>self.file = open(self.filename, "w", encoding="utf-8")</code></strong></p>
<ul>
<li><code>self.file</code>: ویژگی‌ای که می‌خواهیم شیء فایل در آن ذخیره شود.</li>
<li><code>=</code>: نتیجه اجرای open را به ویژگی سمت چپ نسبت می‌دهد.</li>
<li><code>open</code>: تابع داخلی پایتون برای بازکردن فایل.</li>
<li><code>(</code> و <code>)</code>: آرگومان‌های تابع را در بر می‌گیرند.</li>
<li><code>self.filename</code>: مسیر یا نام فایلی که در __init__ ذخیره کرده‌ایم.</li>
<li><code>,</code>: جداکننده آرگومان‌ها.</li>
<li><code>"w"</code>: رشته حالت نوشتن. فایل تازه ساخته می‌شود یا محتوای فایل موجود جایگزین می‌شود.</li>
<li><code>encoding</code>: نام آرگومان نام‌دار تابع open برای تعیین رمزگذاری متن.</li>
<li><code>=</code> در <code>encoding="utf-8"</code>: مقدار UTF-8 را به آرگومان encoding می‌دهد.</li>
<li><code>"utf-8"</code>: رشته نام رمزگذاری متن است.</li>
</ul>
<p><strong>خط ۸: <code>return self.file</code></strong></p>
<ul>
<li><code>return</code>: کلمه کلیدی بازگرداندن مقدار از تابع یا متد.</li>
<li><code>self.file</code>: شیء فایل بازشده که به دستور with تحویل داده می‌شود.</li>
</ul>
<p><strong>خط ۱۰: <code>def __exit__(self, exc_type, exc_value, traceback):</code></strong></p>
<ul>
<li><code>__exit__</code>: متد ویژه‌ای که هنگام خروج از محدوده with فراخوانی می‌شود؛ چه بلوک عادی پایان یابد و چه خطا رخ دهد.</li>
<li><code>self</code>: نمونه Context Manager.</li>
<li><code>exc_type</code>: نوع خطا؛ اگر خطایی رخ نداده باشد مقدار آن None است.</li>
<li><code>exc_value</code>: شیء یا مقدار خطا؛ در نبود خطا None است.</li>
<li><code>traceback</code>: اطلاعات مسیر رخ‌دادن خطا؛ در نبود خطا None است.</li>
<li><code>,</code>: جداکننده پارامترها.</li>
<li><code>:</code>: آغاز بدنه متد.</li>
</ul>
<p>این سه پارامتر به متد __exit__ کمک می‌کنند بفهمد آیا خطایی رخ داده و اطلاعات آن چیست.</p>
<p><strong>خط ۱۱: <code>if self.file is not None:</code></strong></p>
<ul>
<li><code>if</code>: کلمه کلیدی شرط؛ اگر شرط درست باشد، بدنه آن اجرا می‌شود.</li>
<li><code>self.file</code>: ویژگی فایل نمونه فعلی.</li>
<li><code>is not</code>: عملگر بررسی هویت؛ می‌پرسد آیا مقدار، همان شیء None نیست؟</li>
<li><code>None</code>: نشانگر نبود مقدار.</li>
<li><code>:</code>: آغاز بدنه شرط.</li>
</ul>
<p><strong>خط ۱۲: <code>self.file.close()</code></strong></p>
<ul>
<li><code>self.file</code>: شیء فایل.</li>
<li><code>.</code>: دسترسی به متد شیء.</li>
<li><code>close</code>: متد بستن فایل و پایان‌دادن به استفاده از آن.</li>
<li><code>()</code>: فراخوانی متد؛ یعنی واقعاً آن را اجرا می‌کنیم.</li>
</ul>
<p><strong>خط ۱۴: <code>with FileManager("notes.txt") as file:</code></strong></p>
<ul>
<li><code>with</code>: کلمه کلیدی آغاز محدوده مدیریت‌شده.</li>
<li><code>FileManager</code>: نام کلاسی که تعریف کردیم.</li>
<li><code>(</code> و <code>)</code>: آرگومان ساخت نمونه را در بر می‌گیرند.</li>
<li><code>"notes.txt"</code>: رشته نام فایل که به پارامتر filename فرستاده می‌شود.</li>
<li><code>as</code>: مقدار برگشتی __enter__ را به متغیر معرفی‌شده پس از خود می‌دهد.</li>
<li><code>file</code>: نام متغیری که شیء فایل بازشده را دریافت می‌کند.</li>
<li><code>:</code>: آغاز بدنه with.</li>
</ul>
<p><strong>خط ۱۵: <code>file.write("Python is interesting")</code></strong></p>
<ul>
<li><code>file</code>: شیء فایلی که از __enter__ دریافت کرده‌ایم.</li>
<li><code>.</code>: دسترسی به متد شیء.</li>
<li><code>write</code>: متد نوشتن متن در فایل.</li>
<li><code>(</code> و <code>)</code>: آرگومان متد را در بر می‌گیرند.</li>
<li><code>"Python is interesting"</code>: رشته‌ای که باید در فایل نوشته شود.</li>
</ul>
<h3>۶. ترتیب واقعی اجرای برنامه</h3>
<ol>
<li>پایتون به <code>FileManager("notes.txt")</code> می‌رسد و نمونه کلاس را می‌سازد.</li>
<li>متد <code>__init__</code> اجرا می‌شود؛ نام فایل ذخیره و ویژگی file برابر None می‌شود.</li>
<li>پایتون وارد with می‌شود و <code>__enter__</code> را فراخوانی می‌کند.</li>
<li>در __enter__ فایل باز و شیء فایل برگردانده می‌شود.</li>
<li>شیء برگشتی در متغیر file قرار می‌گیرد.</li>
<li>دستور write متن را در فایل می‌نویسد.</li>
<li>پس از پایان بلوک، <code>__exit__</code> اجرا و فایل بسته می‌شود.</li>
</ol>
<h3>۷. مدیریت خطا در __exit__</h3>
<pre><code>class SimpleContext:
    def __enter__(self):
        print("Entering")
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        print("Leaving")
        if exc_type is not None:
            print("Error type:", exc_type.__name__)
        return False

with SimpleContext():
    print("Inside")
    raise ValueError("A test problem")</code></pre>
<p>در این مثال، __exit__ پس از رخ‌دادن ValueError نیز اجرا می‌شود. مقدار False یعنی Context Manager خطا را سرکوب نمی‌کند؛ پس از اجرای __exit__، خطا به بیرون منتقل می‌شود. اگر __exit__ مقدار True برگرداند، خطا سرکوب می‌شود. این کار را فقط زمانی انجام بده که واقعاً خطا را مدیریت کرده‌ای و ادامه برنامه امن است.</p>
<h3>۸. ساخت Context Manager با contextlib</h3>
<pre><code>from contextlib import contextmanager

@contextmanager
def simple_context():
    print("Enter")
    try:
        yield "Resource is ready"
    finally:
        print("Exit")

with simple_context() as message:
    print(message)</code></pre>
<ul>
<li><code>from</code>: مشخص می‌کند ابزار را از کدام ماژول وارد می‌کنیم.</li>
<li><code>contextlib</code>: نام ماژول استاندارد پایتون برای ابزارهای Context Manager.</li>
<li><code>import</code>: کلمه کلیدی واردکردن ابزار.</li>
<li><code>contextmanager</code>: تزئین‌گری که تابع generator را به Context Manager تبدیل می‌کند.</li>
<li><code>@contextmanager</code>: تابع زیر خود را با این تزئین‌گر آماده می‌کند.</li>
<li><code>yield</code>: مقدار را به بخش as می‌دهد و مرز میان ورود و خروج را مشخص می‌کند.</li>
<li><code>finally</code>: بخشی که هنگام خروج اجرا می‌شود؛ چه خطایی رخ دهد و چه رخ ندهد.</li>
</ul>
<p>دستورهای پیش از yield هنگام ورود اجرا می‌شوند و دستورهای پس از ادامه generator، از جمله finally، هنگام خروج اجرا می‌شوند.</p>
<h3>۹. پروژه عملی: ثبت و خواندن یادداشت</h3>
<pre><code>from pathlib import Path

file_path = Path("study_notes.txt")

with file_path.open("w", encoding="utf-8") as file:
    file.write("First Python note.\\n")
    file.write("Context managers are useful.\\n")

with file_path.open("r", encoding="utf-8") as file:
    for line_number, line in enumerate(file, start=1):
        print(line_number, line.strip())</code></pre>
<p><code>Path</code> از ماژول pathlib برای کار با مسیرهاست. <code>file_path</code> متغیری است که شیء مسیر را نگه می‌دارد. متد open فایل را باز می‌کند. حالت r برای خواندن است. <code>enumerate</code> برای هر خط شماره می‌سازد. <code>start=1</code> شماره‌گذاری را از یک آغاز می‌کند. <code>strip</code> فاصله‌ها و نویسه خط جدید را از ابتدا و انتهای رشته حذف می‌کند.</p>
<p><strong>خروجی مورد انتظار:</strong></p>
<pre><code>1 First Python note.
2 Context managers are useful.</code></pre>
<h3>۱۰. اشتباه‌های رایج</h3>
<ul>
<li>فراموش‌کردن یکی از متدهای __enter__ یا __exit__ در کلاس سفارشی.</li>
<li>تصور این‌که متغیر پس از as حتماً خود Context Manager است؛ در واقع مقدار برگشتی __enter__ به آن داده می‌شود.</li>
<li>فراموش‌کردن return در __enter__، وقتی لازم است شیئی پس از as دریافت شود.</li>
<li>برگرداندن True از __exit__ بدون دلیل؛ این کار خطا را سرکوب می‌کند.</li>
<li>استفاده از حالت w بدون توجه به جایگزین‌شدن محتوای قبلی فایل.</li>
<li>فراموش‌کردن تورفتگی بدنه with؛ دستورهای داخل بلوک باید تو‌رفته باشند.</li>
</ul>
<h3>۱۱. تمرین‌های درس</h3>
<ol>
<li>با with فایلی به نام practice.txt بساز و دو خط متن فارسی در آن بنویس.</li>
<li>کلاسی بساز که هنگام ورود «شروع کار» و هنگام خروج «پایان کار» را چاپ کند.</li>
<li>در __exit__ نوع خطا را چاپ کن و با یک ValueError آزمایشی رفتار را بررسی کن.</li>
<li>با contextmanager تابعی بساز که پیش از yield پیام آغاز و در finally پیام پایان را چاپ کند.</li>
<li>توضیح بده چرا مقدار برگشتی __enter__ در متغیر پس از as قرار می‌گیرد.</li>
</ol>
<h3>۱۲. آزمون کوتاه همراه پاسخ</h3>
<ol>
<li>کدام متد هنگام ورود به with اجرا می‌شود؟ <strong>__enter__</strong></li>
<li>کدام متد هنگام خروج اجرا می‌شود؟ <strong>__exit__</strong></li>
<li>اگر __exit__ مقدار False برگرداند چه می‌شود؟ <strong>خطا سرکوب نمی‌شود.</strong></li>
<li>کلمه as چه می‌کند؟ <strong>مقدار برگشتی __enter__ را به متغیر می‌دهد.</strong></li>
<li>contextmanager در کدام ماژول است؟ <strong>contextlib</strong></li>
</ol>
<p class="library-note">جمع‌بندی: برای فایل‌های معمولی، استفاده مستقیم از with open(...) ساده‌ترین روش است. ساخت کلاس Context Manager زمانی مفید است که بخواهی مراحل آغاز و پایان یک منبع یا عملیات سفارشی را کنترل کنی.</p>
</section>`;
const previous = window.openLesson;
if (typeof previous !== "function") return;
window.openLesson = function(number){
  previous(number);
  if(Number(number)!==70) return;
  const target=document.getElementById("lessonContent");
  if(!target || document.getElementById("lesson-70-word-detail")) return;
  const holder=document.createElement("div");
  holder.innerHTML=html;
  target.appendChild(holder.firstElementChild);
};
})();