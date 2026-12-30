/* Lesson 69: parameterized decorators, detailed explanation */
(function(){
"use strict";
const html = `
<section id="lesson-69-word-detail" class="lesson-word-by-word">
<h2>آموزش کامل درس ۶۹: Decorator دارای پارامتر</h2>
<p>در درس قبل دیدیم Decorator تابعی است که تابع دیگری را دریافت می‌کند و نسخه‌ای با رفتار افزوده برمی‌گرداند. در این درس می‌خواهیم هنگام استفاده از Decorator، تنظیمی مانند تعداد تکرار را نیز به آن بدهیم. برای این کار از سه لایه تابع استفاده می‌کنیم.</p>
<h3>۱. مرور Decorator ساده</h3>
<pre><code>def announce(function):
    def wrapper():
        print("Starting")
        result = function()
        print("Finished")
        return result
    return wrapper

@announce
def greet():
    return "Hello"

print(greet())</code></pre>
<p>Decorator تابع greet را دریافت می‌کند. wrapper پیش و پس از اجرای تابع پیام چاپ می‌کند و نتیجه تابع اصلی را برمی‌گرداند. نوشتن <code>@announce</code> تقریباً معادل <code>greet = announce(greet)</code> است.</p>
<h3>۲. چرا Decorator پارامتردار سه لایه دارد؟</h3>
<p>فرض کن می‌خواهیم مشخص کنیم یک تابع چند بار اجرا شود. عدد تکرار باید ابتدا دریافت شود؛ سپس Decorator ساخته شود؛ بعد تابع اصلی به Decorator داده شود؛ و در پایان wrapper اجرا شود.</p>
<pre><code>from functools import wraps

def repeat(times):
    def decorator(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(times):
                result = function(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def say_hello(name):
    print("Hello", name)

say_hello("Mina")</code></pre>
<p><strong>خروجی:</strong></p>
<pre><code>Hello Mina
Hello Mina
Hello Mina</code></pre>
<h3>۳. توضیح کد اصلی، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
<p><strong>خط ۱: <code>from functools import wraps</code></strong></p>
<ul>
<li><code>from</code>: کلمه کلیدی برای مشخص‌کردن منبعی که ابزار را از آن وارد می‌کنیم.</li>
<li><code>functools</code>: نام ماژول استانداردی است که ابزارهای کار با تابع‌ها در آن قرار دارند.</li>
<li><code>import</code>: کلمه کلیدی واردکردن نام یا ابزار.</li>
<li><code>wraps</code>: تزئین‌گری است که اطلاعات تابع اصلی مانند نام و docstring را به تابع wrapper منتقل می‌کند.</li>
</ul>
<p><strong>خط ۳: <code>def repeat(times):</code></strong></p>
<ul>
<li><code>def</code>: آغاز تعریف تابع.</li>
<li><code>repeat</code>: نام تابع بیرونی؛ یعنی «تکرار».</li>
<li><code>(</code> و <code>)</code>: پارامترهای تابع را در بر می‌گیرند.</li>
<li><code>times</code>: پارامتری برای تعداد دفعات اجرای تابع اصلی.</li>
<li><code>:</code>: آغاز بدنه تابع.</li>
</ul>
<p>این تابع هنوز تابع اصلی را دریافت نمی‌کند؛ ابتدا تنظیم Decorator یعنی تعداد تکرار را می‌گیرد.</p>
<p><strong>خط ۴: <code>def decorator(function):</code></strong></p>
<ul>
<li><code>def</code>: تعریف تابع داخلی.</li>
<li><code>decorator</code>: نام تابعی که خود Decorator واقعی است.</li>
<li><code>function</code>: پارامتری که تابع اصلی بعداً به آن داده می‌شود.</li>
<li><code>:</code>: آغاز بدنه تابع داخلی.</li>
</ul>
<p>تابع بیرونی repeat مقدار times را نگه می‌دارد و تابع decorator تابع اصلی را دریافت می‌کند. این نگهداری مقدار بیرونی در تابع داخلی، بخشی از مفهوم Closure است.</p>
<p><strong>خط ۵: <code>@wraps(function)</code></strong></p>
<ul>
<li><code>@</code>: نشانه استفاده از Decorator.</li>
<li><code>wraps</code>: ابزار واردشده از functools.</li>
<li><code>(function)</code>: تابع اصلی را به wraps معرفی می‌کند.</li>
</ul>
<p>این خط باعث می‌شود wrapper از نظر اطلاعاتی مانند نام تابع و توضیحات مستندات، شبیه تابع اصلی دیده شود. این ابزار رفتار اصلی تابع را عوض نمی‌کند.</p>
<p><strong>خط ۶: <code>def wrapper(*args, **kwargs):</code></strong></p>
<ul>
<li><code>def</code>: تعریف تابع.</li>
<li><code>wrapper</code>: نام تابع پوشاننده؛ این تابع هنگام فراخوانی تابع تزئین‌شده اجرا می‌شود.</li>
<li><code>*args</code>: آرگومان‌های موقعیتی را در یک tuple جمع می‌کند.</li>
<li><code>**kwargs</code>: آرگومان‌های نام‌دار را در یک dictionary جمع می‌کند.</li>
<li><code>,</code>: جداکننده دو پارامتر.</li>
<li><code>:</code>: آغاز بدنه wrapper.</li>
</ul>
<p>به کمک args و kwargs لازم نیست از قبل بدانیم تابع اصلی چند پارامتر دارد یا نام آن‌ها چیست.</p>
<p><strong>خط ۷: <code>result = None</code></strong></p>
<ul>
<li><code>result</code>: نام متغیری برای نگهداری نتیجه آخرین اجرای تابع اصلی.</li>
<li><code>=</code>: عملگر انتساب.</li>
<li><code>None</code>: مقدار ویژه به معنی نبود مقدار؛ پیش از نخستین اجرا هنوز نتیجه‌ای نداریم.</li>
</ul>
<p><strong>خط ۸: <code>for _ in range(times):</code></strong></p>
<ul>
<li><code>for</code>: آغاز حلقه تکرار.</li>
<li><code>_</code>: نام متغیر قراردادی برای مقداری که در بدنه به آن نیاز نداریم.</li>
<li><code>in</code>: هر عضو از دنباله سمت راست را به متغیر حلقه می‌دهد.</li>
<li><code>range</code>: تابعی که دنباله‌ای از عددها تولید می‌کند.</li>
<li><code>(times)</code>: تعداد تکرار حلقه را مشخص می‌کند. اگر times برابر ۳ باشد، حلقه سه بار اجرا می‌شود.</li>
<li><code>:</code>: آغاز بدنه حلقه.</li>
</ul>
<p><strong>خط ۹: <code>result = function(*args, **kwargs)</code></strong></p>
<ul>
<li><code>result</code>: متغیر دریافت‌کننده نتیجه.</li>
<li><code>=</code>: نتیجه سمت راست را در متغیر سمت چپ قرار می‌دهد.</li>
<li><code>function</code>: تابع اصلی که Decorator دریافت کرده است.</li>
<li><code>(</code> و <code>)</code>: آرگومان‌های فراخوانی تابع را در بر می‌گیرند.</li>
<li><code>*args</code>: اعضای tuple را به‌صورت آرگومان‌های موقعیتی به تابع می‌فرستد.</li>
<li><code>**kwargs</code>: اعضای dictionary را به‌صورت آرگومان‌های نام‌دار می‌فرستد.</li>
</ul>
<p>این خط در هر دور حلقه تابع اصلی را اجرا می‌کند. result در پایان، مقدار برگشتی آخرین اجرا را نگه می‌دارد. اگر تابع اصلی چیزی return نکند، نتیجه None خواهد بود.</p>
<p><strong>خط ۱۰: <code>return result</code></strong></p>
<ul><li><code>return</code>: پایان اجرای wrapper و بازگرداندن مقدار.</li><li><code>result</code>: نتیجه آخرین اجرای تابع اصلی.</li></ul>
<p><strong>خط ۱۱: <code>return wrapper</code></strong></p>
<ul><li><code>return</code>: برگرداندن مقدار از تابع decorator.</li><li><code>wrapper</code>: خود شیء تابع wrapper است؛ اینجا پرانتز ندارد، پس آن را اجرا نمی‌کنیم بلکه به‌عنوان یک تابع برمی‌گردانیم.</li></ul>
<p><strong>خط ۱۲: <code>return decorator</code></strong></p>
<ul><li><code>return</code>: برگرداندن نتیجه تابع بیرونی repeat.</li><li><code>decorator</code>: تابعی که تابع اصلی را دریافت خواهد کرد.</li></ul>
<p>با این ساختار، repeat(3) ابتدا decorator را می‌سازد و برمی‌گرداند. سپس decorator تابع say_hello را می‌گیرد و wrapper را برمی‌گرداند.</p>
<p><strong>خط ۱۴ و ۱۵: <code>@repeat(3)</code> و <code>def say_hello(name):</code></strong></p>
<ul>
<li><code>@</code>: نشانه استفاده از Decorator.</li>
<li><code>repeat(3)</code>: تابع بیرونی را با times برابر ۳ اجرا می‌کند و Decorator تنظیم‌شده را می‌سازد.</li>
<li><code>def</code>: تعریف تابع اصلی.</li>
<li><code>say_hello</code>: نام تابع اصلی.</li>
<li><code>name</code>: پارامتر دریافت‌کننده نام.</li>
</ul>
<p>این دو خط تقریباً معادل <code>say_hello = repeat(3)(say_hello)</code> هستند. بنابراین نام say_hello پس از تزئین به wrapper اشاره می‌کند.</p>
<p><strong>خط ۱۶: <code>print("Hello", name)</code></strong></p>
<ul>
<li><code>print</code>: تابع داخلی چاپ در خروجی.</li>
<li><code>(</code> و <code>)</code>: مقدارهایی را که باید چاپ شوند در بر می‌گیرند.</li>
<li><code>"Hello"</code>: رشته ثابت.</li>
<li><code>,</code>: جداکننده مقدارهای ارسالی به print؛ print میان آن‌ها فاصله می‌گذارد.</li>
<li><code>name</code>: مقدار پارامتر تابع.</li>
</ul>
<p><strong>خط ۱۸: <code>say_hello("Mina")</code></strong></p>
<ul><li><code>say_hello</code>: نامی که اکنون به wrapper تزئین‌شده اشاره می‌کند.</li><li><code>("Mina")</code>: تابع را با رشته Mina فراخوانی می‌کند؛ این مقدار از طریق args به تابع اصلی می‌رسد.</li></ul>
<h3>۴. نقشه اجرای سه لایه</h3>
<ol>
<li><code>repeat(3)</code> اجرا می‌شود و عدد ۳ را در times نگه می‌دارد.</li>
<li>تابع decorator برگردانده می‌شود.</li>
<li>تابع say_hello به decorator داده می‌شود.</li>
<li>decorator تابع wrapper را می‌سازد و برمی‌گرداند.</li>
<li>هنگام فراخوانی say_hello("Mina")، در واقع wrapper اجرا می‌شود.</li>
<li>حلقه سه بار تابع اصلی را با نام Mina اجرا می‌کند.</li>
<li>نتیجه آخرین اجرا از wrapper برگردانده می‌شود.</li>
</ol>
<h3>۵. جلوگیری از تعداد تکرار نامعتبر</h3>
<pre><code>from functools import wraps

def repeat(times):
    if not isinstance(times, int):
        raise TypeError("times must be an integer")
    if times < 1:
        raise ValueError("times must be at least 1")

    def decorator(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            result = None
            for _ in range(times):
                result = function(*args, **kwargs)
            return result
        return wrapper
    return decorator</code></pre>
<p><code>isinstance</code> بررسی می‌کند مقدار از نوع مشخص‌شده باشد. <code>raise</code> خطا را ایجاد و اعلام می‌کند. TypeError برای نوع نامناسب و ValueError برای مقدار نامعتبر از نظر دامنه استفاده شده‌اند. این اعتبارسنجی از پذیرفتن تعداد صفر یا منفی جلوگیری می‌کند.</p>
<h3>۶. Decorator برای اندازه‌گیری زمان</h3>
<pre><code>from functools import wraps
from time import perf_counter

def measure_time(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        start = perf_counter()
        result = function(*args, **kwargs)
        elapsed = perf_counter() - start
        print("Execution time:", elapsed)
        return result
    return wrapper

@measure_time
def calculate_total(limit):
    return sum(range(limit))

print(calculate_total(10000))</code></pre>
<p><code>perf_counter</code> برای سنجش فاصله زمانی مناسب است. ابتدا زمان شروع را می‌گیریم، تابع اصلی را اجرا می‌کنیم و سپس زمان شروع را از زمان پایان کم می‌کنیم. مقدار دقیق با دستگاه و بار سیستم تغییر می‌کند.</p>
<h3>۷. اشتباه‌های رایج</h3>
<ul>
<li>فراموش‌کردن return wrapper؛ در این حالت تابع تزئین‌شده ممکن است None شود.</li>
<li>نوشتن function() به‌جای function در return؛ اولی تابع را همان لحظه اجرا می‌کند، دومی خود تابع را برمی‌گرداند.</li>
<li>فراموش‌کردن *args و **kwargs؛ ممکن است wrapper نتواند آرگومان‌های تابع اصلی را بپذیرد.</li>
<li>فراموش‌کردن return result؛ خروجی تابع اصلی از دست می‌رود.</li>
<li>فرض‌کردن این‌که تکرار تابع همیشه بی‌خطر است؛ تابعی که داده ذخیره می‌کند یا کاری را تکرار می‌کند ممکن است چند اثر جداگانه ایجاد کند.</li>
<li>نادیده‌گرفتن اعتبارسنجی times؛ مقدار صفر باعث می‌شود تابع اصلی اصلاً اجرا نشود.</li>
</ul>
<h3>۸. تمرین‌های درس</h3>
<ol>
<li>Decorator به نام repeat بساز که تابع را دو بار اجرا کند.</li>
<li>Decorator را طوری تغییر بده که تعداد تکرار از آرگومان دریافت شود.</li>
<li>یک تابع با دو پارامتر بساز و بررسی کن *args و **kwargs هر دو کار کنند.</li>
<li>اعتبارسنجی کن که times عدد صحیح مثبت باشد.</li>
<li>Decorator اندازه‌گیری زمان را روی تابعی که مجموع عددها را محاسبه می‌کند اجرا کن.</li>
</ol>
<h3>۹. آزمون کوتاه همراه پاسخ</h3>
<ol>
<li>تابع بیرونی repeat چه چیزی را دریافت می‌کند؟ <strong>تعداد تکرار.</strong></li>
<li>تابع decorator چه چیزی را دریافت می‌کند؟ <strong>تابع اصلی.</strong></li>
<li>wrapper چه زمانی اجرا می‌شود؟ <strong>هنگام فراخوانی تابع تزئین‌شده.</strong></li>
<li>*args چه چیزی را دریافت می‌کند؟ <strong>آرگومان‌های موقعیتی.</strong></li>
<li>**kwargs چه چیزی را دریافت می‌کند؟ <strong>آرگومان‌های نام‌دار.</strong></li>
<li>چرا از wraps استفاده می‌کنیم؟ <strong>برای حفظ اطلاعات تابع اصلی مانند نام و docstring.</strong></li>
</ol>
<p class="library-note">نکته مهم: Decorator پارامتردار سه مرحله دارد: تنظیم Decorator، دریافت تابع اصلی و اجرای wrapper. این الگو در ثبت گزارش، سنجش زمان، کنترل دسترسی و تکرار کنترل‌شده کاربرد دارد.</p>
</section>`;
const previous=window.openLesson;
if(typeof previous!=="function") return;
window.openLesson=function(number){
  previous(number);
  if(Number(number)!==69) return;
  const target=document.getElementById("lessonContent");
  if(!target || document.getElementById("lesson-69-word-detail")) return;
  const holder=document.createElement("div");
  holder.innerHTML=html;
  target.appendChild(holder.firstElementChild);
};
})();