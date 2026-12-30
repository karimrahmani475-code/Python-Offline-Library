/* آموزش واژه‌به‌واژه درس ۶۸: Context Manager و with */
(function () {
  "use strict";
  const html = `
  <section id="lesson-68-word-detail" class="lesson-word-by-word">
    <h2>آموزش کامل درس ۶۸: Context Manager و دستور with</h2>
    <p>گاهی هنگام کار با منابعی مانند فایل، اتصال شبکه یا قفل، باید منبع را باز کنیم، از آن استفاده کنیم و در پایان آن را به‌درستی آزاد یا بسته کنیم. اگر در میان کار خطا رخ دهد، ممکن است فراموش کنیم مرحله پایانی را انجام دهیم. Context Manager راهی استاندارد برای مدیریت آغاز و پایان چنین کارهایی است.</p>

    <h3>۱. Context Manager چیست؟</h3>
    <p>Context Manager شیئی است که ورود به یک محدوده کاری و خروج از آن را مدیریت می‌کند. در پایتون معمولاً از آن با دستور <code>with</code> استفاده می‌کنیم. فایل‌ها یکی از رایج‌ترین نمونه‌ها هستند.</p>
    <pre><code>file = open("notes.txt", "w", encoding="utf-8")
file.write("Learning Python")
file.close()</code></pre>
    <p>در این روش فایل را باز می‌کنیم، متن می‌نویسیم و سپس با close آن را می‌بندیم. اگر بین open و close خطایی رخ دهد، ممکن است دستور close اجرا نشود.</p>

    <h3>۲. روش بهتر با with</h3>
    <pre><code>with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Learning Python")</code></pre>
    <p>وقتی از with استفاده می‌کنیم، پایتون ورود به محدوده را مدیریت می‌کند و هنگام خروج از آن، حتی اگر خطایی رخ داده باشد، روند پاک‌سازی منبع را اجرا می‌کند. برای فایل، این کار باعث بسته‌شدن خودکار فایل می‌شود.</p>
    <p>حالت <code>"w"</code> فایل را برای نوشتن باز می‌کند و اگر فایل از قبل وجود داشته باشد، محتوای قبلی آن را جایگزین می‌کند. برای افزودن متن به انتهای فایل، حالت <code>"a"</code> کاربرد دارد.</p>

    <h3>۳. کد اصلی درس: ساخت Context Manager با کلاس</h3>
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
    <p>این برنامه یک Context Manager ساده می‌سازد. هنگام ورود به محدوده with، فایل باز می‌شود و هنگام خروج، بسته می‌شود.</p>

    <h3>۴. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><strong>خط ۱: <code>class FileManager:</code></strong></p>
    <ul>
      <li><code>class</code>: کلمه کلیدی تعریف کلاس است. کلاس قالبی برای ساخت شیءهاست.</li>
      <li><code>FileManager</code>: نام کلاس است که خودمان انتخاب کرده‌ایم؛ معنی آن مدیر فایل است. طبق قرارداد نام کلاس معمولاً با حرف بزرگ آغاز می‌شود.</li>
      <li><code>:</code>: نشان می‌دهد بدنه کلاس از خط بعد آغاز می‌شود.</li>
    </ul>
    <p><strong>خط ۲: <code>def __init__(self, filename):</code></strong></p>
    <ul>
      <li><code>def</code>: برای تعریف تابع یا متد به کار می‌رود.</li>
      <li><code>__init__</code>: متد ویژه‌ای است که هنگام ساخت نمونه کلاس اجرا می‌شود و برای آماده‌سازی ویژگی‌های شیء کاربرد دارد.</li>
      <li>دو علامت زیرخط در آغاز و پایان نام، بخشی از نام ویژه این متد هستند.</li>
      <li><code>self</code>: ارجاع به همان شیئی است که متد روی آن اجرا می‌شود.</li>
      <li><code>,</code>: پارامترها را از هم جدا می‌کند.</li>
      <li><code>filename</code>: پارامتری است که نام فایل را دریافت می‌کند.</li>
      <li><code>:</code>: آغاز بدنه متد را نشان می‌دهد.</li>
    </ul>
    <p><strong>خط ۳: <code>self.filename = filename</code></strong></p>
    <ul>
      <li><code>self</code>: شیء فعلی.</li>
      <li><code>.</code>: برای دسترسی به ویژگی یا متد یک شیء استفاده می‌شود.</li>
      <li><code>filename</code> سمت چپ نقطه: ویژگی‌ای که روی شیء ذخیره می‌کنیم.</li>
      <li><code>=</code>: مقدار سمت راست را به ویژگی سمت چپ نسبت می‌دهد.</li>
      <li><code>filename</code> سمت راست: پارامتری که از هنگام ساخت شیء دریافت شده است.</li>
    </ul>
    <p><strong>خط ۴: <code>self.file = None</code></strong></p>
    <ul>
      <li><code>self.file</code>: ویژگی‌ای برای نگهداری شیء فایل.</li>
      <li><code>None</code>: مقدار ویژه پایتون به معنی «فعلاً هیچ شیئی وجود ندارد» است.</li>
      <li>در این مرحله فایل هنوز باز نشده است.</li>
    </ul>
    <p><strong>خط ۶: <code>def __enter__(self):</code></strong></p>
    <ul>
      <li><code>__enter__</code>: متد ویژه‌ای است که هنگام ورود به محدوده with فراخوانی می‌شود.</li>
      <li><code>self</code>: شیء فعلی را دریافت می‌کند.</li>
      <li>این متد معمولاً منبع را آماده می‌کند و مقداری را برمی‌گرداند که پس از as در متغیر قرار می‌گیرد.</li>
    </ul>
    <p><strong>خط ۷: <code>self.file = open(self.filename, "w", encoding="utf-8")</code></strong></p>
    <ul>
      <li><code>self.file</code>: محل نگهداری شیء فایل بازشده.</li>
      <li><code>=</code>: نتیجه تابع open را ذخیره می‌کند.</li>
      <li><code>open</code>: تابع داخلی پایتون برای بازکردن فایل است.</li>
      <li><code>(</code> و <code>)</code>: آرگومان‌های تابع را در بر می‌گیرند.</li>
      <li><code>self.filename</code>: نام فایلی که در شیء ذخیره کرده‌ایم.</li>
      <li><code>,</code>: جداکننده آرگومان‌ها.</li>
      <li><code>"w"</code>: حالت نوشتن؛ فایل را ایجاد می‌کند یا محتوای قبلی فایل موجود را جایگزین می‌کند.</li>
      <li><code>encoding="utf-8"</code>: تعیین می‌کند متن با رمزگذاری UTF-8 خوانده یا نوشته شود؛ این رمزگذاری برای متن فارسی نیز مناسب است.</li>
    </ul>
    <p><strong>خط ۸: <code>return self.file</code></strong></p>
    <ul>
      <li><code>return</code>: مقدار را از متد برمی‌گرداند.</li>
      <li><code>self.file</code>: شیء فایل بازشده است.</li>
      <li>این مقدار در دستور with و پس از کلمه as به متغیر file داده می‌شود.</li>
    </ul>
    <p><strong>خط ۱۰: <code>def __exit__(self, exc_type, exc_value, traceback):</code></strong></p>
    <ul>
      <li><code>__exit__</code>: متد ویژه‌ای است که هنگام خروج از محدوده with فراخوانی می‌شود؛ چه کار عادی تمام شود و چه خطایی رخ دهد.</li>
      <li><code>self</code>: شیء Context Manager.</li>
      <li><code>exc_type</code>: نوع خطایی که ممکن است در محدوده رخ داده باشد؛ اگر خطایی نباشد مقدار آن None است.</li>
      <li><code>exc_value</code>: خود اطلاعات یا نمونه خطای رخ‌داده؛ در نبود خطا None است.</li>
      <li><code>traceback</code>: اطلاعات مسیر رخ‌دادن خطا؛ در نبود خطا None است.</li>
      <li><code>,</code>: جداکننده پارامترها.</li>
      <li>در این مثال از سه اطلاعات خطا استفاده نمی‌کنیم، اما شکل استاندارد متد را نشان می‌دهند.</li>
    </ul>
    <p><strong>خط ۱۱: <code>if self.file is not None:</code></strong></p>
    <ul>
      <li><code>if</code>: شرط را بررسی می‌کند.</li>
      <li><code>self.file</code>: ویژگی فایل شیء فعلی.</li>
      <li><code>is not</code>: بررسی می‌کند دو مقدار همان شیء نباشند؛ اینجا یعنی ویژگی فایل برابر None نباشد.</li>
      <li><code>None</code>: نشانگر نبود مقدار.</li>
      <li><code>:</code>: آغاز بدنه شرط.</li>
    </ul>
    <p><strong>خط ۱۲: <code>self.file.close()</code></strong></p>
    <ul>
      <li><code>self.file</code>: شیء فایل بازشده.</li>
      <li><code>.</code>: دسترسی به متد close.</li>
      <li><code>close</code>: متد بستن فایل و آزادکردن منبع مربوط به آن.</li>
      <li><code>()</code>: متد را اجرا می‌کند.</li>
    </ul>
    <p><strong>خط ۱۴: <code>with FileManager("notes.txt") as file:</code></strong></p>
    <ul>
      <li><code>with</code>: محدوده مدیریت‌شده را آغاز می‌کند.</li>
      <li><code>FileManager</code>: نام کلاسی است که Context Manager ما را می‌سازد.</li>
      <li><code>("notes.txt")</code>: نمونه کلاس را با نام فایل موردنظر می‌سازد.</li>
      <li><code>as</code>: مقدار برگشتی __enter__ را به یک نام متغیر می‌دهد.</li>
      <li><code>file</code>: متغیری است که شیء فایل بازشده را دریافت می‌کند.</li>
      <li><code>:</code>: آغاز بدنه محدوده with.</li>
    </ul>
    <p><strong>خط ۱۵: <code>file.write("Python is interesting")</code></strong></p>
    <ul>
      <li><code>file</code>: شیء فایل که از __enter__ دریافت شده است.</li>
      <li><code>.</code>: دسترسی به متد شیء.</li>
      <li><code>write</code>: متد نوشتن متن در فایل.</li>
      <li><code>(</code> و <code>)</code>: آرگومان متد را در بر می‌گیرند.</li>
      <li><code>"Python is interesting"</code>: رشته‌ای است که در فایل نوشته می‌شود.</li>
    </ul>

    <h3>۵. ترتیب اجرای Context Manager</h3>
    <ol>
      <li>FileManager("notes.txt") یک نمونه از کلاس می‌سازد و __init__ را اجرا می‌کند.</li>
      <li>پایتون هنگام ورود به with، متد __enter__ را فراخوانی می‌کند.</li>
      <li>__enter__ فایل را باز می‌کند و شیء فایل را برمی‌گرداند.</li>
      <li>شیء برگشتی در متغیر file قرار می‌گیرد و دستور write اجرا می‌شود.</li>
      <li>با پایان محدوده with، پایتون __exit__ را فراخوانی می‌کند.</li>
      <li>__exit__ فایل را می‌بندد.</li>
    </ol>

    <h3>۶. روش ساده‌تر: contextlib.contextmanager</h3>
    <p>برای ساخت Context Managerهای کوچک، گاهی استفاده از تابع و <code>contextmanager</code> ساده‌تر از نوشتن کلاس است:</p>
    <pre><code>from contextlib import contextmanager

@contextmanager
def simple_context():
    print("Enter")
    try:
        yield
    finally:
        print("Exit")

with simple_context():
    print("Inside")</code></pre>
    <p>در این الگو، بخش پیش از yield هنگام ورود اجرا می‌شود و بخش finally هنگام خروج اجرا می‌شود. finally حتی اگر در محدوده with خطا رخ دهد، برای پاک‌سازی اجرا می‌شود. در این شکل از contextmanager، yield نقطه جدایی بخش ورود و خروج است.</p>

    <h3>۷. اشتباه‌های رایج</h3>
    <ul>
      <li>فراموش‌کردن __enter__ یا __exit__ در کلاس Context Manager.</li>
      <li>فراموش‌کردن return در __enter__، وقتی می‌خواهیم شیئی پس از as دریافت کنیم.</li>
      <li>فراموش‌کردن بستن منبع در __exit__.</li>
      <li>اشتباه‌گرفتن as با شرط؛ as در with مقدار برگشتی __enter__ را به متغیر می‌دهد.</li>
      <li>استفاده از حالت w بدون توجه به این‌که محتوای قبلی فایل جایگزین می‌شود.</li>
    </ul>

    <h3>۸. تمرین‌های درس</h3>
    <ol>
      <li>با with فایلی به نام practice.txt بساز و یک جمله در آن بنویس.</li>
      <li>یک Context Manager ساده با کلاس بساز که هنگام ورود «شروع» و هنگام خروج «پایان» را چاپ کند.</li>
      <li>توضیح بده __enter__ و __exit__ در چه زمان‌هایی اجرا می‌شوند.</li>
      <li>تفاوت بازکردن فایل با open و مدیریت آن با with را در چند جمله بنویس.</li>
    </ol>
    <h3>۹. آزمون کوتاه</h3>
    <p><strong>پرسش:</strong> مهم‌ترین فایده with هنگام کار با فایل چیست؟</p>
    <p><strong>پاسخ:</strong> مدیریت پایان کار و بسته‌شدن فایل را خودکار می‌کند، حتی اگر هنگام اجرای بدنه محدوده خطایی رخ دهد.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 68) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-68-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();