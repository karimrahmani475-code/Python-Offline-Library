/* توضیح واژه‌به‌واژه درس ۶۴: Dataclass */
(function () {
  "use strict";
  const html = `
  <section id="lesson-64-word-detail" class="lesson-word-by-word">
    <h2>آموزش کامل درس ۶۴: ساختار Dataclass در پایتون</h2>
    <p>در برنامه‌های واقعی، معمولاً لازم داریم اطلاعاتی را که به هم مربوط‌اند در یک ساختار واحد نگهداری کنیم؛ برای مثال نام، شماره دانشجویی و نمره یک دانشجو. می‌توانیم از کلاس استفاده کنیم. Dataclass قابلیتی در پایتون است که نوشتن کلاس‌هایی را که بیشتر برای نگهداری داده‌اند ساده‌تر می‌کند.</p>
    <h3>۱. کلاس چیست؟</h3>
    <p>کلاس یک الگو برای ساخت شیء است. شیء نمونه‌ای ساخته‌شده از آن الگو است. اگر کلاس Student را تعریف کنیم، می‌توانیم چند دانشجو با اطلاعات متفاوت از آن بسازیم.</p>
    <h3>۲. ساخت کلاس معمولی</h3>
    <pre><code>class Student:
    def __init__(self, name, student_id):
        self.name = name
        self.student_id = student_id

student1 = Student("Ali", 1001)
print(student1.name)</code></pre>
    <p>متد <code>__init__</code> هنگام ساخته‌شدن شیء اجرا می‌شود و ویژگی‌های آن را مقداردهی می‌کند. <code>self</code> به همان شیء فعلی اشاره دارد.</p>
    <h3>۳. همان مفهوم با Dataclass</h3>
    <pre><code>from dataclasses import dataclass

@dataclass
class Student:
    name: str
    student_id: int
    score: float = 0.0

student1 = Student("Ali", 1001, 18.5)
print(student1)
print(student1.name)
print(student1.score)</code></pre>
    <p>خروجی نمونه:</p>
    <pre><code>Student(name='Ali', student_id=1001, score=18.5)
Ali
18.5</code></pre>
    <h3>۴. توضیح کد، کلمه‌به‌کلمه و نشانه‌به‌نشانه</h3>
    <p><strong>خط اول:</strong> <code>from</code> یعنی از. <code>dataclasses</code> نام ماژول استاندارد پایتون است که ابزارهای dataclass در آن قرار دارند. <code>import</code> یعنی وارد کن. <code>dataclass</code> نام decoratorای است که از آن ماژول می‌گیریم. این ابزار همراه پایتون است و برای استفاده از آن نیازی به نصب جداگانه با pip نیست.</p>
    <p><strong>خط دوم:</strong> <code>@</code> نشانه decorator است. <code>dataclass</code> کلاسی را که بلافاصله بعد از آن تعریف می‌شود آماده می‌کند و چند رفتار معمول مانند ساخت خودکار متد آغازین را فراهم می‌سازد. پرانتز لازم نیست؛ چون در اینجا خود decorator بدون تنظیم اضافه استفاده شده است.</p>
    <p><strong>خط سوم:</strong> <code>class</code> واژه کلیدی تعریف کلاس است. <code>Student</code> نام کلاس است؛ نام کلاس‌ها معمولاً با حرف بزرگ آغاز می‌شود. دونقطه <code>:</code> پایان سرخط و آغاز بدنه کلاس را مشخص می‌کند.</p>
    <p><strong>خط‌های ویژگی:</strong> تورفتگی نشان می‌دهد این نام‌ها داخل کلاس تعریف شده‌اند. <code>name</code> نام ویژگی است. دونقطه بعد از آن راهنمای نوع را آغاز می‌کند. <code>str</code> یعنی متن مورد انتظار است. <code>student_id</code> ویژگی دوم است و <code>int</code> نوع عدد صحیح را مشخص می‌کند. <code>score</code> ویژگی سوم است و <code>float</code> نوع اعشاری را نشان می‌دهد. علامت <code>=</code> مقدار پیش‌فرض را تعیین می‌کند؛ <code>0.0</code> یعنی اگر هنگام ساخت شیء نمره ندهیم، نمره اولیه صفر اعشاری خواهد بود.</p>
    <p><strong>ساخت شیء:</strong> <code>student1</code> نام متغیر است. علامت <code>=</code> شیء ساخته‌شده را در آن قرار می‌دهد. <code>Student</code> نام کلاس است و پرانتزها فراخوانی آن برای ساخت نمونه را نشان می‌دهند. رشته <code>"Ali"</code> مقدار ویژگی name است؛ عدد <code>1001</code> برای student_id و عدد <code>18.5</code> برای score فرستاده می‌شود. ویرگول‌ها آرگومان‌ها را جدا می‌کنند.</p>
    <p><strong>نمایش:</strong> <code>print</code> مقدار را در خروجی نشان می‌دهد. وقتی خود شیء را چاپ می‌کنیم، dataclass نمایش متنی خوانایی از نام کلاس و فیلدهای آن فراهم می‌کند. در <code>student1.name</code> نقطه <code>.</code> برای دسترسی به ویژگی name شیء به کار رفته است. همین قاعده برای <code>student1.score</code> برقرار است.</p>
    <h3>۵. فیلد چیست؟</h3>
    <p>در dataclass به متغیرهایی که در بدنه کلاس برای نگهداری داده تعریف می‌شوند، فیلد می‌گوییم. در این نمونه سه فیلد داریم: name، student_id و score. نوع هر فیلد به خواننده و ابزارهای بررسی نوع کمک می‌کند؛ اما مانند دیگر Type Hintها به‌تنهایی ورودی را در زمان اجرا اعتبارسنجی نمی‌کند.</p>
    <h3>۶. مقدار پیش‌فرض</h3>
    <pre><code>student2 = Student("Sara", 1002)
print(student2.score)</code></pre>
    <p>چون برای score مقدار نفرستادیم، مقدار پیش‌فرض <code>0.0</code> استفاده می‌شود. فیلدهای بدون مقدار پیش‌فرض باید پیش از فیلدهای دارای مقدار پیش‌فرض قرار بگیرند.</p>
    <h3>۷. مقایسه دو شیء</h3>
    <pre><code>first = Student("Ali", 1001, 18.5)
second = Student("Ali", 1001, 18.5)

print(first == second)</code></pre>
    <p>در dataclass به‌صورت پیش‌فرض مقایسه برابری بر اساس فیلدها انجام می‌شود؛ بنابراین در این مثال نتیجه <code>True</code> است، چون مقادیر فیلدهای دو نمونه برابرند.</p>
    <h3>۸. dataclass قابل تغییر و frozen</h3>
    <pre><code>from dataclasses import dataclass

@dataclass(frozen=True)
class Course:
    title: str
    units: int

course = Course("Python", 3)
print(course.title)</code></pre>
    <p>گزینه <code>frozen=True</code> نمونه را از تغییر عادی فیلدها محافظت می‌کند. اگر تلاش کنیم پس از ساخت، مقدار <code>course.title</code> را عوض کنیم، پایتون خطا می‌دهد. این ویژگی به معنی قفل امنیتی کامل برای اشیای تو در تو نیست؛ فقط رفتار انتساب معمول به فیلدها را محدود می‌کند.</p>
    <h3>۹. اشتباهات رایج</h3>
    <ul>
      <li>فراموش‌کردن واردکردن <code>dataclass</code> از ماژول <code>dataclasses</code>.</li>
      <li>نوشتن فیلد بدون نوع، در حالی که انتظار داریم dataclass آن را به‌عنوان فیلد معمول تشخیص دهد؛ برای این آموزش، نوع هر فیلد را بنویس.</li>
      <li>قرار دادن فیلد بدون مقدار پیش‌فرض پس از فیلدی که مقدار پیش‌فرض دارد؛ این ترتیب می‌تواند خطای تعریف ایجاد کند.</li>
      <li>تصور این‌که Type Hint به‌تنهایی داده ورودی را اعتبارسنجی می‌کند.</li>
      <li>فراموش‌کردن این‌که dataclass برای نگهداری داده مناسب است و منطق پیچیده برنامه ممکن است بهتر باشد در متدها یا کلاس‌های دیگر قرار گیرد.</li>
    </ul>
    <h3>۱۰. تمرین‌های عملی</h3>
    <ol>
      <li>یک dataclass به نام <code>Book</code> بساز که عنوان، نویسنده و تعداد صفحه را نگهداری کند.</li>
      <li>برای فیلد <code>available</code> مقدار نوع <code>bool</code> و مقدار پیش‌فرض <code>True</code> قرار بده.</li>
      <li>دو شیء با اطلاعات یکسان بساز و با <code>==</code> مقایسه کن.</li>
      <li>یک dataclass با <code>frozen=True</code> بساز و تفاوت آن را با کلاس معمولی بررسی کن.</li>
    </ol>
    <h3>۱۱. جمع‌بندی</h3>
    <p>Dataclass راهی ساده برای ساخت کلاس‌های داده‌محور است. با نوشتن فیلدها و نوع آن‌ها، پایتون می‌تواند برخی متدهای تکراری را خودکار بسازد. این قابلیت برای مدل‌کردن دانشجو، کتاب، کارمند، محصول و رکوردهای اطلاعاتی بسیار مفید است.</p>
  </section>`;
  const previous = window.openLesson;
  if (typeof previous !== "function") return;
  window.openLesson = function (number) {
    previous(number);
    if (Number(number) !== 64) return;
    const target = document.getElementById("lessonContent");
    if (!target || document.getElementById("lesson-64-word-detail")) return;
    const holder = document.createElement("div");
    holder.innerHTML = html;
    target.appendChild(holder.firstElementChild);
  };
})();