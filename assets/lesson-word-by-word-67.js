/* آموزش واژه‌به‌واژه درس ۶۷: Decorator */
(function () {
  "use strict";
  const html = `
  <section id="lesson-67-word-detail" class="lesson-word-by-word">
    <h2>آموزش کامل درس ۶۷: Decorator در پایتون</h2>
    <p>Decorator یا «تزئین‌کننده» قابلیتی در پایتون است که به ما اجازه می‌دهد رفتار یک تابع را گسترش دهیم، بی‌آن‌که لازم باشد کد اصلی آن تابع را تغییر دهیم. برای فهم Decorator ابتدا باید بدانیم تابع در پایتون یک شیء است: می‌توان آن را در متغیر ذخیره کرد، به تابع دیگری فرستاد و از تابع دیگری برگرداند.</p>

    <h3>۱. تابع مانند یک مقدار قابل استفاده است</h3>
    <pre><code>def greet():
    print("Hello")

say_hello = greet
say_hello()</code></pre>
    <p>در خط <code>say_hello = greet</code> نام تابع را بدون پرانتز نوشته‌ایم؛ بنابراین خود تابع را به متغیر می‌دهیم، نه نتیجه اجرای آن را. سپس با <code>say_hello()</code> همان تابع اجرا می‌شود.</p>

    <h3>۲. تابعی که تابع دیگری را دریافت می‌کند</h3>
    <pre><code>def run_twice(function):
    function()
    function()

def greet():
    print("Hello")

run_twice(greet)</code></pre>
    <p>پارامتر <code>function</code> یک تابع دریافت می‌کند. هنگام فراخوانی <code>run_twice(greet)</code>، تابع greet به آن فرستاده می‌شود؛ سپس دو بار اجرا می‌شود. توجه کن که در فراخوانی، <code>greet</code> بدون پرانتز است تا خود تابع ارسال شود.</p>

    <h3>۳. ساخت Decorator به شکل دستی</h3>
    <pre><code>def my_decorator(function):
    def wrapper():
        print("Before the function")
        function()
        print("After the function")
    return wrapper

def greet():
    print("Hello")

new_greet = my_decorator(greet)
new_greet()</code></pre>
    <p>تابع بیرونی <code>my_decorator</code> تابع اصلی را دریافت می‌کند. درون آن تابع تازه‌ای به نام wrapper تعریف شده است. wrapper ابتدا یک پیام چاپ می‌کند، سپس تابع اصلی را اجرا می‌کند و در پایان پیام دیگری چاپ می‌کند. دستور return خود تابع wrapper را برمی‌گرداند.</p>
    <p>خروجی:</p>
    <pre><code>Before the function
Hello
After the function</code></pre>

    <h3>۴. علامت @ چه کاری انجام می‌دهد؟</h3>
    <p>پایتون برای نوشتن کوتاه‌تر Decorator از علامت <code>@</code> استفاده می‌کند. این دو روش از نظر مفهوم معادل‌اند:</p>
    <pre><code>def greet():
    print("Hello")

greet = my_decorator(greet)</code></pre>
    <p>و:</p>
    <pre><code>@my_decorator
def greet():
    print("Hello")</code></pre>
    <p>در روش دوم، پایتون تابع greet را به Decorator می‌دهد و نتیجه را دوباره با نام greet نگهداری می‌کند. بنابراین پس از تزئین، نام greet به تابع wrapper اشاره می‌کند.</p>

    <h3>۵. کد اصلی درس: Decorator برای نمایش زمان اجرای تابع (پیام قبل و بعد)</h3>
    <pre><code>def announce(function):
    def wrapper():
        print("Starting the task")
        function()
        print("Task finished")
    return wrapper

@announce
def study():
    print("I am studying Python")

study()</code></pre>
    <p>خروجی:</p>
    <pre><code>Starting the task
I am studying Python
Task finished</code></pre>

    <h3>۶. توضیح کد اصلی، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><strong>خط ۱: <code>def announce(function):</code></strong></p>
    <ul>
      <li><code>def</code>: کلمه کلیدی تعریف تابع است.</li>
      <li><code>announce</code>: نام تابع Decorator است. این نام را برنامه‌نویس انتخاب کرده؛ معنی آن اعلام‌کردن یا خبر‌دادن است.</li>
      <li><code>(</code> و <code>)</code>: پرانتزها پارامترهای تابع را در بر می‌گیرند.</li>
      <li><code>function</code>: پارامتری است که تابع موردنظر را دریافت می‌کند. وقتی Decorator را روی study قرار دهیم، خود تابع study به این پارامتر فرستاده می‌شود.</li>
      <li><code>:</code>: نشان می‌دهد بدنه تابع از خط بعد شروع می‌شود.</li>
    </ul>
    <p><strong>خط ۲: <code>def wrapper():</code></strong></p>
    <ul>
      <li><code>def</code>: تعریف یک تابع جدید را آغاز می‌کند.</li>
      <li><code>wrapper</code>: نام تابع داخلی است. Wrapper یعنی پوشاننده؛ چون دور تابع اصلی قرار می‌گیرد و رفتارهای اضافی را اجرا می‌کند.</li>
      <li><code>()</code>: در این مثال wrapper پارامتری دریافت نمی‌کند.</li>
      <li><code>:</code>: آغاز بدنه تابع داخلی را مشخص می‌کند.</li>
    </ul>
    <p><strong>خط ۳: <code>print("Starting the task")</code></strong></p>
    <ul>
      <li><code>print</code>: تابع داخلی پایتون برای نمایش متن یا مقدار است.</li>
      <li><code>(</code> و <code>)</code>: آرگومان تابع print را در بر می‌گیرند.</li>
      <li><code>"Starting the task"</code>: یک رشته متنی است؛ یعنی متن داخل دو علامت نقل‌قول دوتایی. این پیام پیش از اجرای تابع اصلی نمایش داده می‌شود.</li>
    </ul>
    <p><strong>خط ۴: <code>function()</code></strong></p>
    <ul>
      <li><code>function</code>: همان تابع اصلی است که به announce فرستاده شده است.</li>
      <li><code>()</code>: پرانتزهای فراخوانی‌اند؛ یعنی تابع را همین‌جا اجرا کن.</li>
      <li>در زمان اجرای این خط، تابع study اجرا می‌شود و پیام خودش را چاپ می‌کند.</li>
    </ul>
    <p><strong>خط ۵: <code>print("Task finished")</code></strong></p>
    <ul>
      <li><code>print</code>: متن را در خروجی نمایش می‌دهد.</li>
      <li><code>"Task finished"</code>: رشته‌ای به معنی «کار پایان یافت» است.</li>
      <li>این خط بعد از پایان تابع اصلی اجرا می‌شود.</li>
    </ul>
    <p><strong>خط ۶: <code>return wrapper</code></strong></p>
    <ul>
      <li><code>return</code>: نتیجه را از تابع بیرونی برمی‌گرداند و اجرای همان تابع را پایان می‌دهد.</li>
      <li><code>wrapper</code>: خود تابع داخلی است. چون پرانتز ندارد، آن را اجرا نمی‌کنیم؛ خود تابع را برمی‌گردانیم.</li>
      <li>در نتیجه Decorator نسخه پوشاننده را به‌عنوان تابع جایگزین تحویل می‌دهد.</li>
    </ul>
    <p><strong>خط ۸: <code>@announce</code></strong></p>
    <ul>
      <li><code>@</code>: علامت نحوی Decorator است؛ به پایتون می‌گوید تابع زیر را به Decorator معرفی کند.</li>
      <li><code>announce</code>: نام Decorator است که در خط اول تعریف کردیم.</li>
      <li>این خط به‌تنهایی فراخوانی معمولی تابع نیست؛ بخشی از دستور تعریف تابع بعدی است.</li>
    </ul>
    <p><strong>خط ۹: <code>def study():</code></strong></p>
    <ul>
      <li><code>def</code>: تعریف تابع را آغاز می‌کند.</li>
      <li><code>study</code>: نام تابع اصلی است.</li>
      <li><code>()</code>: تابع در این مثال پارامتر ندارد.</li>
      <li><code>:</code>: آغاز بدنه تابع را نشان می‌دهد.</li>
    </ul>
    <p><strong>خط ۱۰: <code>print("I am studying Python")</code></strong></p>
    <ul>
      <li><code>print</code>: متن را نمایش می‌دهد.</li>
      <li>متن داخل نقل‌قول‌ها پیام تابع study است و هنگام اجرای تابع اصلی چاپ می‌شود.</li>
    </ul>
    <p><strong>خط ۱۲: <code>study()</code></strong></p>
    <ul>
      <li><code>study</code>: نام تابع تزئین‌شده است؛ پس از اعمال Decorator به wrapper اشاره می‌کند.</li>
      <li><code>()</code>: تابع را اجرا می‌کند.</li>
      <li>در نتیجه ابتدا پیام آغاز، سپس پیام تابع اصلی و در پایان پیام اتمام چاپ می‌شود.</li>
    </ul>

    <h3>۷. ترتیب واقعی اتفاق‌ها</h3>
    <ol>
      <li>پایتون تابع announce را تعریف می‌کند.</li>
      <li>به تعریف تابع study می‌رسد و تابع اصلی study را می‌سازد.</li>
      <li>به دلیل <code>@announce</code>، تابع اصلی به announce فرستاده می‌شود.</li>
      <li>announce تابع wrapper را می‌سازد و با return آن را برمی‌گرداند.</li>
      <li>نام study اکنون به wrapper اشاره می‌کند.</li>
      <li>وقتی study() را صدا می‌زنیم، wrapper اجرا می‌شود و سه پیام به ترتیب دیده می‌شوند.</li>
    </ol>

    <h3>۸. Decorator با تابع دارای پارامتر</h3>
    <p>Wrapper ساده قبلی فقط تابع بدون آرگومان را پوشش می‌داد. برای پذیرش آرگومان‌های گوناگون می‌توان از <code>*args</code> و <code>**kwargs</code> استفاده کرد:</p>
    <pre><code>def announce(function):
    def wrapper(*args, **kwargs):
        print("Before")
        result = function(*args, **kwargs)
        print("After")
        return result
    return wrapper

@announce
def greet(name):
    print("Hello", name)

greet("Sara")</code></pre>
    <p><code>*args</code> آرگومان‌های موقعیتی را جمع می‌کند و <code>**kwargs</code> آرگومان‌های نام‌دار را جمع می‌کند. سپس هر دو با همان شکل به تابع اصلی فرستاده می‌شوند. متغیر result نتیجه تابع اصلی را نگه می‌دارد و return result آن را به فراخواننده بازمی‌گرداند.</p>

    <h3>۹. حفظ نام و توضیحات تابع با wraps</h3>
    <p>Decorator می‌تواند باعث شود اطلاعاتی مانند نام تابع به wrapper نسبت داده شود. برای حفظ اطلاعات اصلی، از <code>functools.wraps</code> استفاده می‌کنیم:</p>
    <pre><code>from functools import wraps

def announce(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        print("Before")
        result = function(*args, **kwargs)
        print("After")
        return result
    return wrapper</code></pre>
    <p><code>wraps</code> یک Decorator کمکی است که اطلاعات مهم تابع اصلی را به wrapper منتقل می‌کند. در پروژه‌های واقعی، استفاده از آن در Decoratorهای عمومی روش مناسبی است.</p>

    <h3>۱۰. اشتباه‌های رایج</h3>
    <ul>
      <li>نوشتن <code>return wrapper()</code> به‌جای <code>return wrapper</code>؛ اولی wrapper را همان لحظه اجرا می‌کند، دومی خود تابع را برمی‌گرداند.</li>
      <li>فراموش‌کردن پرانتز در <code>function()</code> داخل wrapper؛ بدون پرانتز تابع اجرا نمی‌شود.</li>
      <li>استفاده از wrapper بدون آرگومان برای تابعی که ورودی می‌گیرد؛ در این حالت باید آرگومان‌ها را دریافت و منتقل کنیم.</li>
      <li>فراموش‌کردن <code>return result</code> در Decoratorای که باید نتیجه تابع اصلی را حفظ کند.</li>
      <li>اشتباه‌گرفتن <code>@announce</code> با فراخوانی عادی؛ این علامت هنگام تعریف تابع، Decorator را اعمال می‌کند.</li>
    </ul>

    <h3>۱۱. تمرین‌های درس</h3>
    <ol>
      <li>Decoratorای بنویس که پیش از اجرای تابع، پیام «شروع» و پس از آن پیام «پایان» را چاپ کند.</li>
      <li>Decorator را روی تابعی قرار بده که نام یک دانشجو را دریافت و سلام کند.</li>
      <li>در نسخه دوم، مقدار برگشتی تابع اصلی را با return result حفظ کن.</li>
      <li>توضیح بده چرا در <code>return wrapper</code> نباید پرانتز بگذاریم.</li>
    </ol>
    <h3>۱۲. آزمون کوتاه</h3>
    <p><strong>پرسش:</strong> وظیفه اصلی Decorator چیست؟</p>
    <p><strong>پاسخ:</strong> گسترش یا تغییر رفتار تابع با پوشاندن آن، بدون نیاز به تغییر مستقیم کد تابع اصلی.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 67) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-67-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();