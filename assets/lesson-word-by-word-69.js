/* Lesson 69 detailed explanation */
(function () {
"use strict";
const html = `
<section id="lesson-69-word-detail" class="lesson-word-by-word">
<h2>آموزش کامل درس ۶۹: Context Manager و دستور with</h2>
<p>Context Manager منابعی مانند فایل را از آغاز استفاده تا پایان کار مدیریت می‌کند. هدف این است که منبع پس از پایان کار آزاد شود؛ حتی اگر هنگام اجرای بلوک خطا رخ دهد. در پایتون معمولاً از آن با دستور <code>with</code> استفاده می‌کنیم.</p>
<h3>۱. چرا به with نیاز داریم؟</h3>
<pre><code>file = open("notes.txt", "w", encoding="utf-8")
try:
    file.write("Learning Python")
finally:
    file.close()</code></pre>
<p>ابتدا فایل باز می‌شود. دستور write متن را می‌نویسد. finally در پایان اجرا می‌شود، چه کار موفق باشد و چه خطا رخ دهد؛ بنابراین فایل بسته می‌شود.</p>
<h3>۲. استفاده از with برای فایل</h3>
<pre><code>with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Learning Python")

print("File work finished.")</code></pre>
<p>پس از خروج از بلوک with فایل خودکار بسته می‌شود. حالت <code>"w"</code> فایل را برای نوشتن باز می‌کند؛ اگر فایل قبلاً وجود داشته باشد، محتوای قبلی آن جایگزین می‌شود. حالت <code>"a"</code> برای افزودن متن به انتهای فایل است.</p>
<h3>۳. ساخت Context Manager با کلاس</h3>
<p>دو متد ویژه اصلی این الگو <code>__enter__</code> و <code>__exit__</code> هستند.</p>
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
<h3>۴. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
<p><strong>خط ۱: <code>class FileManager:</code></strong></p>
<ul><li><code>class</code>: کلمه کلیدی تعریف کلاس؛ کلاس قالب ساخت شیءهاست.</li><li><code>FileManager</code>: نامی است که برای کلاس انتخاب کرده‌ایم؛ نام کلاس طبق قرارداد با حرف بزرگ آغاز می‌شود.</li><li><code>:</code>: آغاز بدنه کلاس را نشان می‌دهد.</li></ul>
<p><strong>خط ۲: <code>def __init__(self, filename):</code></strong></p>
<ul><li><code>def</code>: کلمه کلیدی تعریف تابع یا متد.</li><li><code>__init__</code>: متد ویژه مقداردهی اولیه که هنگام ساخت نمونه کلاس اجرا می‌شود.</li><li>دو زیرخط ابتدا و انتهای نام، بخشی از نام ویژه متد هستند.</li><li><code>self</code>: ارجاع به نمونه فعلی کلاس؛ پایتون آن را هنگام فراخوانی متد نمونه خودکار می‌فرستد.</li><li><code>,</code>: جداکننده پارامترها.</li><li><code>filename</code>: پارامتری که نام یا مسیر فایل را دریافت می‌کند.</li><li><code>:</code>: آغاز بدنه متد.</li></ul>
<p><strong>خط ۳: <code>self.filename = filename</code></strong></p>
<ul><li><code>self</code>: نمونه فعلی.</li><li><code>.</code>: دسترسی به ویژگی یا متد شیء.</li><li><code>self.filename</code>: ویژگی‌ای که روی نمونه ذخیره می‌شود.</li><li><code>=</code>: عملگر انتساب؛ مقدار سمت راست را در سمت چپ قرار می‌دهد.</li><li><code>filename</code> سمت راست: پارامتر دریافت‌شده هنگام ساخت نمونه.</li></ul>
<p><strong>خط ۴: <code>self.file = None</code></strong></p>
<ul><li><code>self.file</code>: ویژگی‌ای برای نگهداری شیء فایل.</li><li><code>=</code>: انتساب مقدار.</li><li><code>None</code>: مقدار ویژه به معنی نبودن مقدار یا شیء در این مرحله؛ فایل هنوز باز نشده است.</li></ul>
<p><strong>خط ۶: <code>def __enter__(self):</code></strong></p>
<ul><li><code>def</code>: تعریف متد.</li><li><code>__enter__</code>: متد ویژه‌ای که هنگام ورود به محدوده with اجرا می‌شود.</li><li><code>self</code>: نمونه Context Manager.</li><li><code>()</code>: محدوده پارامترهای متد.</li><li><code>:</code>: آغاز بدنه متد.</li></ul>
<p>این متد منبع را آماده می‌کند و مقداری را برمی‌گرداند که پس از as در متغیر قرار می‌گیرد.</p>
<p><strong>خط ۷: <code>self.file = open(self.filename, "w", encoding="utf-8")</code></strong></p>
<ul><li><code>self.file</code>: ویژگی‌ای که شیء فایل در آن ذخیره می‌شود.</li><li><code>=</code>: نتیجه تابع open را به ویژگی نسبت می‌دهد.</li><li><code>open</code>: تابع داخلی پایتون برای بازکردن فایل.</li><li><code>(</code> و <code>)</code>: آرگومان‌های تابع را در بر می‌گیرند.</li><li><code>self.filename</code>: مسیر یا نام فایل ذخیره‌شده در نمونه.</li><li><code>,</code>: جداکننده آرگومان‌ها.</li><li><code>"w"</code>: حالت نوشتن؛ فایل را می‌سازد یا محتوای فایل موجود را جایگزین می‌کند.</li><li><code>encoding="utf-8"</code>: آرگومان نام‌دار encoding؛ UTF-8 برای متن فارسی نیز مناسب است.</li></ul>
<p><strong>خط ۸: <code>return self.file</code></strong></p>
<ul><li><code>return</code>: مقدار را از متد برمی‌گرداند.</li><li><code>self.file</code>: شیء فایل بازشده است و در دستور with پس از as به متغیر file داده می‌شود.</li></ul>
<p><strong>خط ۱۰: <code>def __exit__(self, exc_type, exc_value, traceback):</code></strong></p>
<ul><li><code>__exit__</code>: متد ویژه‌ای که هنگام خروج از محدوده with اجرا می‌شود؛ چه خطا رخ دهد و چه رخ ندهد.</li><li><code>self</code>: نمونه Context Manager.</li><li><code>exc_type</code>: نوع خطا؛ اگر خطایی نباشد None است.</li><li><code>exc_value</code>: نمونه یا مقدار خطا؛ در نبود خطا None است.</li><li><code>traceback</code>: اطلاعات مسیر رخ‌دادن خطا؛ در نبود خطا None است.</li><li><code>,</code>: جداکننده پارامترها.</li></ul>
<p>در این مثال از اطلاعات خطا استفاده نمی‌کنیم، اما این سه پارامتر بخشی از امضای استاندارد __exit__ هستند.</p>
<p><strong>خط ۱۱: <code>if self.file is not None:</code></strong></p>
<ul><li><code>if</code>: شرط را بررسی می‌کند.</li><li><code>self.file</code>: ویژگی فایل نمونه فعلی.</li><li><code>is not</code>: بررسی می‌کند مقدار، همان شیء None نباشد.</li><li><code>None</code>: نشانگر نبود مقدار.</li><li><code>:</code>: آغاز بدنه شرط.</li></ul>
<p><strong>خط ۱۲: <code>self.file.close()</code></strong></p>
<ul><li><code>self.file</code>: شیء فایل.</li><li><code>.</code>: دسترسی به متد شیء.</li><li><code>close</code>: متد بستن فایل و آزادکردن منبع آن.</li><li><code>()</code>: اجرای متد.</li></ul>
<p><strong>خط ۱۴: <code>with FileManager("notes.txt") as file:</code></strong></p>
<ul><li><code>with</code>: آغاز محدوده مدیریت‌شده.</li><li><code>FileManager</code>: نام کلاس Context Manager ما.</li><li><code>("notes.txt")</code>: ساخت نمونه و فرستادن نام فایل به پارامتر filename.</li><li><code>as</code>: مقدار برگشتی __enter__ را به یک متغیر می‌دهد.</li><li><code>file</code>: نام متغیری که شیء فایل بازشده را دریافت می‌کند.</li><li><code>:</code>: آغاز بدنه with.</li></ul>
<p><strong>خط ۱۵: <code>file.write("Python is interesting")</code></strong></p>
<ul><li><code>file</code>: شیء فایل دریافت‌شده از __enter__.</li><li><code>.</code>: دسترسی به متد شیء.</li><li><code>write</code>: متد نوشتن متن در فایل.</li><li><code>()</code>: آرگومان متد را در بر می‌گیرد و اجرای آن را فراخوانی می‌کند.</li><li><code>"Python is interesting"</code>: رشته‌ای که در فایل نوشته می‌شود.</li></ul>
<h3>۵. ترتیب اجرای برنامه</h3>
<ol><li>FileManager("notes.txt") نمونه کلاس را می‌سازد و __init__ اجرا می‌شود.</li><li>هنگام ورود به with، متد __enter__ فراخوانی می‌شود.</li><li>__enter__ فایل را باز می‌کند و شیء فایل را برمی‌گرداند.</li><li>شیء برگشتی در متغیر file قرار می‌گیرد و write اجرا می‌شود.</li><li>با پایان محدوده، __exit__ اجرا می‌شود و فایل بسته می‌شود.</li></ol>
<h3>۶. اگر در بلوک خطا رخ دهد</h3>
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
<p>متد __exit__ حتی پس از رخ‌دادن خطا اجرا می‌شود. مقدار False یعنی خطا سرکوب نمی‌شود و پس از خروج از __exit__ به بیرون منتقل خواهد شد. اگر __exit__ مقدار True برگرداند، خطا سرکوب می‌شود؛ این کار را فقط در صورت مدیریت آگاهانه خطا انجام بده.</p>
<h3>۷. روش تابعی با contextlib</h3>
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
<ul><li><code>from contextlib import contextmanager</code>: ابزار contextmanager را از ماژول استاندارد contextlib وارد می‌کند.</li><li><code>@contextmanager</code>: تابع generator زیر خود را به Context Manager تبدیل می‌کند.</li><li><code>yield</code>: مرز میان بخش ورود و خروج است؛ مقدار آن پس از as قرار می‌گیرد.</li><li>دستورهای پیش از yield هنگام ورود و دستورهای finally هنگام خروج اجرا می‌شوند.</li></ul>
<h3>۸. پروژه: خواندن و نوشتن فایل</h3>
<pre><code>from pathlib import Path

file_path = Path("study_notes.txt")

with file_path.open("w", encoding="utf-8") as file:
    file.write("First Python note.\\n")
    file.write("Context managers are useful.\\n")

with file_path.open("r", encoding="utf-8") as file:
    for line_number, line in enumerate(file, start=1):
        print(line_number, line.strip())</code></pre>
<p><code>Path</code> از ماژول pathlib برای کار با مسیرهاست. حالت r برای خواندن است. enumerate به هر خط شماره می‌دهد و strip فاصله‌ها و خط جدید ابتدا و انتهای متن را حذف می‌کند.</p>
<p><strong>خروجی مورد انتظار:</strong></p>
<pre><code>1 First Python note.
2 Context managers are useful.</code></pre>
<h3>۹. اشتباه‌های رایج</h3>
<ul><li>فراموش‌کردن تعریف __enter__ یا __exit__ در کلاس سفارشی.</li><li>تصور این‌که متغیر پس از as حتماً خود Context Manager است؛ مقدار برگشتی __enter__ به آن داده می‌شود.</li><li>فراموش‌کردن return در __enter__، وقتی می‌خواهیم شیئی پس از as دریافت کنیم.</li><li>برگرداندن True از __exit__ بدون دلیل؛ این کار خطا را سرکوب می‌کند.</li><li>استفاده از حالت w بدون توجه به جایگزین‌شدن محتوای قبلی فایل.</li></ul>
<h3>۱۰. تمرین‌های درس</h3>
<ol><li>با with فایلی به نام practice.txt بساز و دو خط فارسی در آن بنویس.</li><li>کلاسی بساز که هنگام ورود «شروع کار» و هنگام خروج «پایان کار» را چاپ کند.</li><li>در __exit__ نوع خطا را چاپ کن و با ValueError آزمایشی آن را بررسی کن.</li><li>با contextmanager تابعی بساز که پیش از yield پیام آغاز و در finally پیام پایان را چاپ کند.</li><li>توضیح بده چرا با with معمولاً نیازی به نوشتن close برای فایل نداریم.</li></ol>
<h3>۱۱. آزمون کوتاه با پاسخ</h3>
<ol><li>کدام متد هنگام ورود اجرا می‌شود؟ <strong>__enter__</strong></li><li>کدام متد هنگام خروج اجرا می‌شود؟ <strong>__exit__</strong></li><li>False در __exit__ چه می‌کند؟ <strong>خطا را سرکوب نمی‌کند.</strong></li><li>as چه می‌کند؟ <strong>مقدار برگشتی __enter__ را به متغیر می‌دهد.</strong></li><li>contextmanager در کدام ماژول است؟ <strong>contextlib</strong></li></ol>
<p class="library-note">برای فایل‌های معمولی، استفاده مستقیم از with open(...) ساده‌ترین روش است. ساخت کلاس Context Manager زمانی مفید است که بخواهی منبع یا مراحل آغاز و پایان سفارشی را مدیریت کنی.</p>
</section>`;
const previous = window.openLesson;
if (typeof previous !== "function") return;
window.openLesson = function (number) {
  previous(number);
  if (Number(number) !== 69) return;
  const target = document.getElementById("lessonContent");
  if (!target || document.getElementById("lesson-69-word-detail")) return;
  const holder = document.createElement("div");
  holder.innerHTML = html;
  target.appendChild(holder.firstElementChild);
};
})();