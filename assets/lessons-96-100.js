/* Python curriculum supplement: lessons 96–100 */
(function(){
"use strict";
const detailedPythonLessons = {
  "96": {
    "title": "درس ۹۶: برنامه‌نویسی شیءگرا؛ کلاس، شیء و متد",
    "lead": "از پایه می‌آموزی Class و Object چیست، چگونه سازنده __init__ داده‌های هر شیء را مقداردهی می‌کند و متدها چگونه رفتار یک شیء را تعریف می‌کنند.",
    "sections": "<h2>۱. چرا برنامه‌نویسی شیءگرا؟</h2>\n<p>وقتی برنامه بزرگ می‌شود، نگهداری داده‌ها در متغیرهای پراکنده دشوار است. برنامه‌نویسی شیءگرا (Object-Oriented Programming یا OOP) داده و رفتار مرتبط را در یک ساختار به نام شیء کنار هم قرار می‌دهد. برای نمونه، یک کتاب عنوان و نویسنده دارد و می‌تواند اطلاعات خود را نمایش دهد.</p>\n<h2>۲. کلاس و شیء</h2>\n<p><b>Class (کلاس)</b> الگو یا نقشه ساخت اشیاست. <b>Object (شیء)</b> نمونه‌ای است که از روی کلاس ساخته می‌شود. تعریف کلاس به‌تنهایی یک کتاب واقعی نمی‌سازد؛ با فراخوانی کلاس یک شیء ایجاد می‌کنیم.</p>\n<pre><code>class Book:\n    pass\n\nfirst_book = Book()\nsecond_book = Book()\n\nprint(type(first_book))\nprint(first_book is second_book)</code></pre>\n<p><b>خروجی:</b></p><pre><code>&lt;class '__main__.Book'&gt;\nFalse</code></pre>\n<p><code>pass</code> یعنی فعلاً بدنه خالی است. دو بار فراخوانی Book دو شیء جدا می‌سازد؛ به همین دلیل مقایسه هویت آن‌ها False است.</p>\n<h2>۳. ویژگی یا Attribute</h2>\n<pre><code>class Book:\n    pass\n\nbook = Book()\nbook.title = \"Python Basics\"\nbook.pages = 120\n\nprint(book.title)\nprint(book.pages)</code></pre>\n<p>ویژگی‌ها اطلاعات نگهداری‌شده در شیء هستند. این روش برای فهم مفهوم مفید است؛ در برنامه واقعی معمولاً ویژگی‌ها را در سازنده کلاس تعریف می‌کنیم تا هر شیء ساختار مشخصی داشته باشد.</p>\n<h2>۴. سازنده __init__ و پارامتر self</h2>\n<pre><code>class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\nbook = Book(\"Python Basics\", 120)\nprint(book.title)\nprint(book.pages)</code></pre>\n<p><code>__init__</code> هنگام ساخت شیء برای مقداردهی اولیه فراخوانی می‌شود. <code>self</code> به همان شیء جاری اشاره می‌کند. در فراخوانی Book، خود پایتون شیء را به‌عنوان self می‌فرستد؛ بنابراین هنگام ساخت شیء، self را دستی نمی‌نویسیم.</p>\n<h2>۵. متد یا Method</h2>\n<pre><code>class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\n    def describe(self):\n        return f\"{self.title} - {self.pages} pages\"\n\nbook = Book(\"Python Basics\", 120)\nprint(book.describe())</code></pre>\n<p>متد تابعی است که درون کلاس تعریف می‌شود. متد نمونه معمولاً self را به‌عنوان نخستین پارامتر می‌گیرد تا به ویژگی‌های همان شیء دسترسی داشته باشد.</p>\n<h2>۶. تفاوت ویژگی و متد</h2>\n<ul><li><b>Attribute:</b> داده یا وضعیت شیء؛ مانند title.</li><li><b>Method:</b> رفتار یا عملی که شیء انجام می‌دهد؛ مانند describe().</li><li>برای خواندن ویژگی از نام آن استفاده می‌کنیم؛ برای اجرای متد پرانتز لازم است.</li></ul>\n<h2>۷. الگوریتم و شبه‌کد</h2>\n<pre><code>START\n    DEFINE Book class\n    RECEIVE title and pages\n    CREATE a Book object\n    DISPLAY the book description\nEND</code></pre>\n<h2>۸. فلوچارت</h2><div class=\"flowchart\"><div class=\"flow-node\">شروع</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">تعریف کلاس Book</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">دریافت عنوان و تعداد صفحه</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">ساخت شیء و نمایش توضیح</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">پایان</div></div>\n<h2>۹. پروژه اول: پرونده دانشجو</h2>\n<pre><code>class Student:\n    def __init__(self, name, student_id):\n        self.name = name\n        self.student_id = student_id\n\n    def introduce(self):\n        return f\"Student: {self.name} | ID: {self.student_id}\"\n\nstudent_one = Student(\"Amina\", 101)\nstudent_two = Student(\"Farid\", 102)\n\nprint(student_one.introduce())\nprint(student_two.introduce())</code></pre>\n<p><b>خروجی:</b></p><pre><code>Student: Amina | ID: 101\nStudent: Farid | ID: 102</code></pre>\n<p><b>توضیح:</b> کلاس Student نقشه ساخت پرونده است. سازنده برای هر شیء نام و شناسه جدا می‌گیرد. متد introduce اطلاعات همان شیء را برمی‌گرداند.</p>\n<h2>۱۰. پروژه دوم: موجودی کتاب‌ها</h2>\n<pre><code>class Book:\n    def __init__(self, title, quantity):\n        self.title = title\n        self.quantity = quantity\n\n    def add_copies(self, amount):\n        if amount <= 0:\n            print(\"Amount must be positive.\")\n            return\n        self.quantity += amount\n\n    def show(self):\n        print(f\"{self.title}: {self.quantity} copies\")\n\nbook = Book(\"Python Basics\", 3)\nbook.add_copies(2)\nbook.show()</code></pre>\n<p><b>خروجی:</b> <code>Python Basics: 5 copies</code>. متد add_copies وضعیت همان شیء را تغییر می‌دهد. شرط مانع افزودن صفر یا مقدار منفی می‌شود.</p>\n<h2>۱۱. تشریح خط‌به‌خط و خطاهای رایج</h2>\n<ul><li><code>class Book:</code> تعریف یک کلاس با نام Book است.</li><li><code>def __init__</code> سازنده را تعریف می‌کند.</li><li><code>self.title = title</code> مقدار پارامتر را در ویژگی شیء ذخیره می‌کند.</li><li><code>book = Book(...)</code> یک نمونه تازه می‌سازد.</li><li><code>book.show()</code> متد را روی همان نمونه اجرا می‌کند.</li><li>نام کلاس معمولاً با حرف بزرگ آغاز می‌شود؛ نام متغیر و متد معمولاً با حروف کوچک است.</li><li>فراموش‌کردن self در متد نمونه، یا حذف پرانتز هنگام اجرای متد، از خطاهای رایج است.</li></ul>\n<h2>۱۲. تمرین‌های عملی</h2><ol><li>کلاس Phone با ویژگی‌های brand و model بساز.</li><li>متد معرفی تلفن را اضافه کن.</li><li>از یک کلاس دو شیء با داده‌های متفاوت بساز.</li><li>کلاس Course با title و duration بساز.</li><li>متدی بنویس که اطلاعات دوره را برگرداند.</li><li>تفاوت Class و Object را با مثال خودت توضیح بده.</li><li>نشان بده self در دو شیء به دو نمونه جدا اشاره می‌کند.</li><li>برای add_copies ورودی صفر و منفی را آزمایش کن.</li></ol>\n<h2>۱۳. خطاهای رایج</h2><ul><li>اشتباه گرفتن کلاس با شیء ساخته‌شده از آن.</li><li>فراموش‌کردن self در تعریف متد نمونه.</li><li>فراموش‌کردن پرانتز هنگام فراخوانی متد.</li><li>فرض اینکه مقدار ویژگی همه اشیا باید یکسان باشد.</li><li>قرار دادن کد متد بیرون از بدنه کلاس به‌علت تورفتگی نادرست.</li></ul>",
    "quiz": [
      [
        "Class چیست؟",
        [
          "نقشه ساخت اشیا",
          "یک نوع حلقه",
          "فایل متنی"
        ],
        0
      ],
      [
        "Object چیست؟",
        [
          "نمونه ساخته‌شده از کلاس",
          "نام دیگر کامنت",
          "دستور نصب"
        ],
        0
      ],
      [
        "سازنده رایج کلاس چه نام دارد؟",
        [
          "__start__",
          "__init__",
          "__main__"
        ],
        1
      ],
      [
        "self به چه چیزی اشاره می‌کند؟",
        [
          "شیء جاری",
          "همیشه کلاس والد",
          "فایل جاری"
        ],
        0
      ],
      [
        "برای اجرای متد describe روی book کدام درست است؟",
        [
          "book.describe",
          "book.describe()",
          "describe(book) فقط"
        ],
        1
      ]
    ]
  },
  "97": {
    "title": "درس ۹۷: ویژگی‌ها، کپسوله‌سازی و Property در کلاس‌ها",
    "lead": "یاد می‌گیری وضعیت شیء را کنترل کنی، تفاوت ویژگی نمونه و کلاس را بفهمی و با property از مقدارهای نامعتبر جلوگیری کنی.",
    "sections": "<h2>۱. چرا کنترل ویژگی‌ها مهم است؟</h2>\n<p>اگر هر بخش برنامه بتواند هر مقدار دلخواهی را در ویژگی شیء قرار دهد، ممکن است وضعیت ناسازگار ساخته شود؛ مثلاً تعداد صفحات کتاب منفی شود. کپسوله‌سازی (Encapsulation) یعنی داده و روش‌های کنترل آن را در یک واحد نگه داریم و راه دسترسی را روشن طراحی کنیم.</p>\n<h2>۲. قرارداد نام‌گذاری ویژگی‌ها</h2>\n<pre><code>class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self._score = score\n\nstudent = Student(\"Amina\", 85)\nprint(student.name)\nprint(student._score)</code></pre>\n<p>یک زیرخط آغازین مانند <code>_score</code> قرارداد برنامه‌نویسان است که می‌گوید این ویژگی جزئیات داخلی کلاس است. این نشانه قفل امنیتی نیست و دسترسی را از نظر فنی منع نمی‌کند.</p>\n<h2>۳. ویژگی نمونه و ویژگی کلاس</h2>\n<pre><code>class Course:\n    school = \"Python Learning Center\"\n\n    def __init__(self, title):\n        self.title = title\n\nfirst = Course(\"Python\")\nsecond = Course(\"Data\")\n\nprint(first.school)\nprint(second.school)\nprint(first.title)</code></pre>\n<p><code>school</code> ویژگی کلاس است و میان نمونه‌ها مشترک است؛ <code>title</code> ویژگی هر نمونه است و می‌تواند متفاوت باشد. برای داده‌های قابل تغییر مشترک مانند List از ویژگی کلاس با احتیاط استفاده کن.</p>\n<h2>۴. Property برای خواندن و تغییر کنترل‌شده</h2>\n<pre><code>class Product:\n    def __init__(self, name, quantity):\n        self.name = name\n        self.quantity = quantity\n\n    @property\n    def quantity(self):\n        return self._quantity\n\n    @quantity.setter\n    def quantity(self, value):\n        if not isinstance(value, int):\n            raise TypeError(\"Quantity must be an integer.\")\n        if value < 0:\n            raise ValueError(\"Quantity cannot be negative.\")\n        self._quantity = value\n\nitem = Product(\"Notebook\", 5)\nitem.quantity = 8\nprint(item.quantity)</code></pre>\n<p><code>@property</code> امکان می‌دهد ویژگی را مانند یک مقدار بخوانیم، اما منطق کنترل را پشت آن قرار دهیم. Setter هنگام انتساب مقدار تازه اجرا می‌شود و داده نامعتبر را رد می‌کند. در سازنده نیز انتساب self.quantity از همان Setter استفاده می‌کند.</p>\n<h2>۵. Getter و Setter را چه وقت استفاده کنیم؟</h2>\n<p>برای ویژگی ساده، متغیر معمولی کافی است. Property زمانی ارزش دارد که بخواهی مقدار را اعتبارسنجی کنی، محاسبه کنی یا بعداً منطق داخلی را تغییر بدهی، بدون آن‌که شکل استفاده بیرونی از شیء عوض شود.</p>\n<h2>۶. الگوریتم و شبه‌کد</h2><pre><code>START\n    CREATE Product with name and quantity\n    WHEN quantity is assigned\n        CHECK that it is an integer\n        CHECK that it is not negative\n        SAVE the value\n    DISPLAY quantity\nEND</code></pre>\n<h2>۷. فلوچارت</h2><div class=\"flowchart\"><div class=\"flow-node\">شروع</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">دریافت مقدار quantity</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">آیا عدد صحیح و غیرمنفی است؟</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">بله: ذخیره مقدار | خیر: ایجاد خطای مناسب</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">پایان</div></div>\n<h2>۸. پروژه اول: کلاس نمره با اعتبارسنجی</h2>\n<pre><code>class ExamResult:\n    def __init__(self, student, score):\n        self.student = student\n        self.score = score\n\n    @property\n    def score(self):\n        return self._score\n\n    @score.setter\n    def score(self, value):\n        if not isinstance(value, (int, float)):\n            raise TypeError(\"Score must be numeric.\")\n        if not 0 <= value <= 100:\n            raise ValueError(\"Score must be between 0 and 100.\")\n        self._score = value\n\n    def passed(self):\n        return self.score >= 70\n\nresult = ExamResult(\"Amina\", 86)\nprint(result.score)\nprint(result.passed())</code></pre>\n<p><b>خروجی:</b> 86 و سپس True. مقدار نمره از ۰ تا ۱۰۰ پذیرفته می‌شود؛ برای ورودی بیرونی باید خطا را در محل مناسب مدیریت کنی.</p>\n<h2>۹. پروژه دوم: کلاس کتاب با وضعیت امانت</h2>\n<pre><code>class LibraryBook:\n    def __init__(self, title, available=True):\n        self.title = title\n        self.available = available\n\n    def borrow(self):\n        if not self.available:\n            return \"Already borrowed\"\n        self.available = False\n        return \"Borrowed\"\n\n    def return_book(self):\n        if self.available:\n            return \"Already available\"\n        self.available = True\n        return \"Returned\"\n\nbook = LibraryBook(\"Python Basics\")\nprint(book.borrow())\nprint(book.borrow())\nprint(book.return_book())</code></pre>\n<p><b>خروجی:</b> Borrowed، سپس Already borrowed، و در پایان Returned. متدها وضعیت شیء را با قواعد روشن تغییر می‌دهند.</p>\n<h2>۱۰. نکته‌های مهم و خطاهای رایج</h2><ul><li>زیرخط آغازین قرارداد است، نه حفاظت رمزنگاری‌شده.</li><li>ویژگی کلاس را با ویژگی نمونه اشتباه نگیر.</li><li>برای داده مشترک تغییرپذیر مانند فهرست، مقدار نمونه‌ای جدا بساز.</li><li>Setter باید نوع و محدوده مقدار را بررسی کند.</li><li>برای هر ویژگی ساده الزاماً Property نساز؛ سادگی مهم است.</li></ul>\n<h2>۱۱. تمرین‌های عملی</h2><ol><li>کلاس Temperature بساز که مقدار کمتر از صفر مطلق را رد کند.</li><li>ویژگی class به نام category و ویژگی نمونه به نام title بساز.</li><li>برای سنجش نمره Property با محدوده صفر تا صد تعریف کن.</li><li>دو شیء بساز و نشان بده مقدار ویژگی نمونه مستقل است.</li><li>توضیح بده چرا _name قفل امنیتی نیست.</li><li>برای کتاب، متد امانت و بازگشت را توسعه بده.</li><li>ورودی رشته‌ای را به Setter بده و خطای آن را مدیریت کن.</li><li>یک مثال بنویس که در آن Property لازم نیست و دلیلش را بگو.</li></ol>",
    "quiz": [
      [
        "کپسوله‌سازی چه هدفی دارد؟",
        [
          "کنترل و سازمان‌دهی دسترسی به داده و رفتار",
          "افزایش حجم فایل",
          "حذف همه متغیرها"
        ],
        0
      ],
      [
        "زیرخط آغازین در _score چه معنایی دارد؟",
        [
          "قرارداد داخلی بودن ویژگی",
          "رمزگذاری کامل",
          "غیرفعال‌کردن پایتون"
        ],
        0
      ],
      [
        "ویژگی نمونه چگونه ساخته می‌شود؟",
        [
          "self.title",
          "Class.title فقط",
          "global title"
        ],
        0
      ],
      [
        "@property چه امکانی می‌دهد؟",
        [
          "خواندن ویژگی همراه منطق کنترل",
          "ساخت حلقه",
          "نصب بسته"
        ],
        0
      ],
      [
        "Setter چه زمانی اجرا می‌شود؟",
        [
          "هنگام انتساب مقدار به property",
          "هنگام import فایل",
          "فقط هنگام چاپ"
        ],
        0
      ]
    ]
  },
  "98": {
    "title": "درس ۹۸: وراثت، بازنویسی متد و چندریختی",
    "lead": "می‌آموزی کلاس فرزند چگونه ویژگی و رفتار کلاس پایه را به ارث می‌برد، با super رفتار والد را فراخوانی می‌کند و چندریختی چه کاربردی دارد.",
    "sections": "<h2>۱. وراثت چیست؟</h2>\n<p>Inheritance یا وراثت به کلاس جدید اجازه می‌دهد از کلاس موجود ویژگی‌ها و متدها را دریافت کند. کلاس موجود را والد یا Base Class و کلاس تازه را فرزند یا Child Class می‌نامیم. وراثت زمانی مناسب است که رابطه واقعی «نوعی از» وجود داشته باشد.</p>\n<h2>۲. ساخت کلاس پایه و فرزند</h2>\n<pre><code>class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return \"Unknown sound\"\n\nclass Dog(Animal):\n    pass\n\ndog = Dog(\"Rex\")\nprint(dog.name)\nprint(dog.speak())</code></pre>\n<p>Dog از Animal ارث می‌برد؛ بنابراین سازنده و متد speak را دارد. چون متد را بازنویسی نکرده‌ایم، رفتار کلاس پایه اجرا می‌شود.</p>\n<h2>۳. بازنویسی متد (Method Overriding)</h2>\n<pre><code>class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return \"Unknown sound\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"Woof\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"Meow\"\n\nanimals = [Dog(\"Rex\"), Cat(\"Mimi\")]\nfor animal in animals:\n    print(animal.name, animal.speak())</code></pre>\n<p>کلاس‌های فرزند متد speak را با رفتار مخصوص خود بازنویسی کرده‌اند. حلقه برای هر شیء همان نام متد را صدا می‌زند؛ نتیجه با نوع واقعی شیء تفاوت می‌کند.</p>\n<h2>۴. super برای استفاده از کلاس پایه</h2>\n<pre><code>class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, student_id):\n        super().__init__(name)\n        self.student_id = student_id\n\nstudent = Student(\"Amina\", 101)\nprint(student.name, student.student_id)</code></pre>\n<p><code>super()</code> راه معمول فراخوانی پیاده‌سازی کلاس بعدی در ترتیب حل متد است. در این مثال سازنده Person نام را تنظیم می‌کند و Student شناسه را اضافه می‌کند.</p>\n<h2>۵. چندریختی (Polymorphism)</h2>\n<p>چندریختی یعنی کد بتواند با اشیای گوناگون از یک رابط مشترک استفاده کند. لازم نیست همه کلاس‌ها حتماً از یک والد مشترک ارث ببرند؛ در پایتون داشتن متد مورد نیاز نیز می‌تواند کافی باشد. مهم این است که رفتار مورد انتظار را تعریف و رعایت کنیم.</p>\n<h2>۶. وراثت یا ترکیب اشیا؟</h2>\n<ul><li>اگر رابطه «دانشجو نوعی شخص است» درست باشد، وراثت می‌تواند مناسب باشد.</li><li>اگر «کتابخانه یک فهرست کتاب دارد»، ترکیب اشیا مناسب‌تر است؛ کتابخانه از کتاب ارث نمی‌برد.</li><li>از زنجیره‌های طولانی وراثت و کلاس پایه بسیار بزرگ دوری کن.</li></ul>\n<h2>۷. الگوریتم و شبه‌کد</h2><pre><code>START\n    DEFINE base class\n    DEFINE child classes\n    OVERRIDE a shared method\n    CREATE objects of different child classes\n    FOR each object\n        CALL the shared method\n        DISPLAY its result\nEND</code></pre>\n<h2>۸. فلوچارت</h2><div class=\"flowchart\"><div class=\"flow-node\">شروع</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">تعریف کلاس پایه و فرزندها</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">ساخت اشیای متفاوت</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">اجرای متد مشترک روی هر شیء</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">نمایش رفتار هر نوع</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">پایان</div></div>\n<h2>۹. پروژه اول: سامانه اعلان آموزشی</h2>\n<pre><code>class Notification:\n    def __init__(self, message):\n        self.message = message\n\n    def send_preview(self):\n        return f\"Preview: {self.message}\"\n\nclass EmailNotification(Notification):\n    def send_preview(self):\n        return f\"Email preview: {self.message}\"\n\nclass ConsoleNotification(Notification):\n    def send_preview(self):\n        return f\"Console message: {self.message}\"\n\nnotifications = [\n    EmailNotification(\"Lesson is ready\"),\n    ConsoleNotification(\"Practice time\")\n]\n\nfor notification in notifications:\n    print(notification.send_preview())</code></pre>\n<p><b>خروجی:</b> دو پیش‌نمایش متفاوت. این پروژه فقط پیام را در خروجی نشان می‌دهد و ایمیل واقعی ارسال نمی‌کند.</p>\n<h2>۱۰. پروژه دوم: محاسبه‌گر شکل‌ها</h2>\n<pre><code>class Shape:\n    def area(self):\n        raise NotImplementedError(\"Subclasses must implement area\")\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side ** 2\n\nshapes = [Rectangle(4, 3), Square(5)]\nfor shape in shapes:\n    print(shape.area())</code></pre>\n<p><b>خروجی:</b> 12 و سپس 25. هر کلاس area را با فرمول خودش اجرا می‌کند. در پروژه واقعی ورودی ابعاد را نیز اعتبارسنجی کن.</p>\n<h2>۱۱. خطاهای رایج</h2><ul><li>استفاده از وراثت فقط برای کوتاه‌کردن چند خط کد، بدون رابطه مفهومی درست.</li><li>فراموش‌کردن فراخوانی سازنده والد با super وقتی مقداردهی والد لازم است.</li><li>تغییر امضای متد فرزند به شکلی که قرارداد والد را بشکند.</li><li>فرض اینکه چندریختی فقط با وراثت ممکن است.</li><li>ساخت کلاس پایه‌ای که هیچ مسئولیت روشن ندارد.</li></ul>\n<h2>۱۲. تمرین‌های عملی</h2><ol><li>کلاس Vehicle و فرزند Car بساز.</li><li>در Car سازنده والد را با super فراخوانی کن.</li><li>کلاس‌های Bird و Fish را با متد move متفاوت بساز.</li><li>روی فهرستی از اشیا متد مشترک را اجرا کن.</li><li>تفاوت Overriding و Overloading را در پایتون توضیح بده.</li><li>برای سامانه اعلان، نوع دیگری از پیش‌نمایش بساز.</li><li>نمونه‌ای پیدا کن که Composition از Inheritance بهتر باشد.</li><li>متد area را برای Circle با اعتبارسنجی شعاع توسعه بده.</li></ol>",
    "quiz": [
      [
        "کلاس فرزند چگونه از کلاس پایه ارث می‌برد؟",
        [
          "با نوشتن نام والد در پرانتز",
          "با import کردن print",
          "با ساخت متغیر global"
        ],
        0
      ],
      [
        "super() برای چه استفاده می‌شود؟",
        [
          "دسترسی به پیاده‌سازی کلاس بعدی در MRO",
          "ساخت حلقه",
          "تبدیل رشته به عدد"
        ],
        0
      ],
      [
        "بازنویسی متد یعنی چه؟",
        [
          "تعریف رفتار تازه برای متد ارث‌رسیده",
          "حذف همه ویژگی‌ها",
          "تغییر نام فایل"
        ],
        0
      ],
      [
        "چندریختی چه امکانی می‌دهد؟",
        [
          "رابط مشترک با رفتارهای متفاوت",
          "فقط یک نوع داده",
          "اجرای خودکار کد"
        ],
        0
      ],
      [
        "کتابخانه‌ای که کتاب‌ها را نگه می‌دارد بیشتر نمونه چیست؟",
        [
          "Composition",
          "Inheritance از Book",
          "Loop"
        ],
        0
      ]
    ]
  },
  "99": {
    "title": "درس ۹۹: بازگشت تابع و تحلیل پیچیدگی الگوریتم",
    "lead": "بازگشت (Recursion) را با حالت پایه و پشته فراخوانی یاد می‌گیری و سپس زمان و حافظه الگوریتم را با نماد Big O به زبان ساده مقایسه می‌کنی.",
    "sections": "<h2>۱. بازگشت تابع چیست؟</h2>\n<p>Recursion یا بازگشت زمانی است که یک تابع برای حل مسئله، خودش را با مسئله کوچک‌تر فراخوانی کند. هر بازگشت درست باید به حالت پایه برسد؛ در غیر آن فراخوانی‌ها ادامه می‌یابند تا برنامه با خطای عمق بازگشت روبه‌رو شود.</p>\n<h2>۲. دو بخش ضروری</h2>\n<ul><li><b>Base Case:</b> حالت پایه‌ای که پاسخ مستقیم دارد و بازگشت را متوقف می‌کند.</li><li><b>Recursive Case:</b> حالتی که مسئله را کوچک‌تر می‌کند و تابع را دوباره فرا می‌خواند.</li></ul>\n<h2>۳. نمونه شمارش معکوس</h2>\n<pre><code>def countdown(number):\n    if number <= 0:\n        print(\"Done\")\n        return\n\n    print(number)\n    countdown(number - 1)\n\ncountdown(3)</code></pre>\n<p><b>خروجی:</b></p><pre><code>3\n2\n1\nDone</code></pre>\n<p>هر بار مقدار یک واحد کم می‌شود تا شرط number <= 0 درست شود. return اجرای همان فراخوانی را پایان می‌دهد.</p>\n<h2>۴. محاسبه فاکتوریل</h2>\n<pre><code>def factorial(number):\n    if number < 0:\n        raise ValueError(\"Number must not be negative.\")\n    if number in (0, 1):\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))</code></pre>\n<p><b>خروجی:</b> <code>120</code>. فاکتوریل ۵ برابر ۵×۴×۳×۲×۱ است. حالت پایه صفر و یک مقدار ۱ دارد.</p>\n<h2>۵. پشته فراخوانی (Call Stack)</h2>\n<p>هر بار تابع فراخوانی می‌شود، اطلاعات اجرای آن در پشته فراخوانی نگهداری می‌شود. پس از رسیدن به حالت پایه، پاسخ‌ها به‌ترتیب به فراخوانی قبلی بازمی‌گردند. بازگشت عمیق حافظه مصرف می‌کند؛ برای مسئله بزرگ ممکن است حلقه ساده مناسب‌تر باشد.</p>\n<h2>۶. تحلیل پیچیدگی چیست؟</h2>\n<p>وقتی اندازه ورودی زیاد می‌شود، می‌خواهیم بدانیم تعداد عملیات و حافظه مصرفی چگونه رشد می‌کند. Big O یک توصیف تقریبی از رشد هزینه الگوریتم است؛ نه زمان دقیق بر حسب ثانیه و نه اندازه فایل برنامه.</p>\n<table><thead><tr><th>نماد</th><th>معنی ساده</th><th>نمونه</th></tr></thead><tbody><tr><td>O(1)</td><td>هزینه ثابت</td><td>خواندن عضو با Index از List</td></tr><tr><td>O(log n)</td><td>کاهش مسئله در هر مرحله</td><td>جست‌وجوی دودویی روی داده مرتب</td></tr><tr><td>O(n)</td><td>رشد متناسب با تعداد داده</td><td>پیمایش یک فهرست</td></tr><tr><td>O(n log n)</td><td>رشد سریع‌تر از خطی اما کمتر از درجه دو</td><td>مرتب‌سازی‌های کارآمد مقایسه‌ای</td></tr><tr><td>O(n²)</td><td>تقریباً دو حلقه وابسته روی n</td><td>مقایسه همه جفت‌ها</td></tr></tbody></table>\n<h2>۷. مثال مقایسه O(1) و O(n)</h2>\n<pre><code>numbers = [10, 20, 30, 40, 50]\n\nprint(numbers[0])  # دسترسی مستقیم با Index\n\nfor number in numbers:\n    print(number)  # پیمایش همه اعضا</code></pre>\n<p>دسترسی با Index در List معمولاً O(1) است؛ پیمایش همه اعضا O(n) است. زمان واقعی به دستگاه و اندازه داده نیز وابسته است.</p>\n<h2>۸. پروژه اول: جمع بازگشتی عددها</h2>\n<pre><code>def sum_to(number):\n    if number < 0:\n        raise ValueError(\"Number must be zero or positive.\")\n    if number == 0:\n        return 0\n    return number + sum_to(number - 1)\n\nprint(sum_to(5))</code></pre>\n<p><b>خروجی:</b> <code>15</code>. تابع ۵+۴+۳+۲+۱+۰ را محاسبه می‌کند. تعداد فراخوانی‌ها متناسب با n است؛ زمان O(n) و عمق پشته O(n) خواهد بود.</p>\n<h2>۹. پروژه دوم: شمارش رقم‌های یک عدد</h2>\n<pre><code>def count_digits(number):\n    number = abs(number)\n    if number < 10:\n        return 1\n    return 1 + count_digits(number // 10)\n\nprint(count_digits(58321))\nprint(count_digits(-72))</code></pre>\n<p><b>خروجی:</b> 5 و سپس 2. تقسیم صحیح بر ۱۰ رقم آخر را حذف می‌کند. برای صفر نیز یک رقم در نظر گرفته شده است.</p>\n<h2>۱۰. الگوریتم و شبه‌کد</h2><pre><code>START\n    INPUT non-negative number\n    IF number equals zero\n        RETURN zero\n    ELSE\n        RETURN number + SUM_TO(number - 1)\nEND</code></pre>\n<h2>۱۱. فلوچارت</h2><div class=\"flowchart\"><div class=\"flow-node\">شروع تابع</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">آیا عدد صفر است؟</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">بله: بازگرداندن صفر | خیر: عدد + فراخوانی برای عدد کوچک‌تر</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">بازگشت نتیجه</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">پایان</div></div>\n<h2>۱۲. خطاهای رایج</h2><ul><li>نداشتن Base Case و ادامه بی‌پایان فراخوانی‌ها.</li><li>کوچک‌نکردن مسئله در هر فراخوانی.</li><li>فراموش‌کردن return نتیجه تابع داخلی.</li><li>استفاده از بازگشت برای مسئله‌ای که حلقه ساده‌تر و کم‌حافظه‌تر است.</li><li>اشتباه گرفتن Big O با زمان دقیق اجرا.</li></ul>\n<h2>۱۳. تمرین‌های عملی</h2><ol><li>تابع بازگشتی بساز که از ۵ تا ۱ را چاپ کند.</li><li>فاکتوریل ۰، ۱ و ۶ را آزمایش کن.</li><li>ورودی منفی را مدیریت کن.</li><li>تابع جمع اعداد از ۱ تا n را با حلقه و بازگشت مقایسه کن.</li><li>تابع شمارش رقم‌ها را برای صفر و عدد منفی آزمایش کن.</li><li>برای پیمایش فهرست، پیچیدگی زمانی را مشخص کن.</li><li>مثالی برای O(1)، O(n) و O(n²) بنویس.</li><li>توضیح بده چرا عمق زیاد بازگشت حافظه مصرف می‌کند.</li></ol>",
    "quiz": [
      [
        "حالت پایه چه کاری انجام می‌دهد؟",
        [
          "بازگشت را متوقف می‌کند",
          "حلقه را بی‌نهایت می‌کند",
          "فایل را ذخیره می‌کند"
        ],
        0
      ],
      [
        "factorial(5) چه نتیجه‌ای دارد؟",
        [
          "25",
          "120",
          "15"
        ],
        1
      ],
      [
        "پیمایش کامل فهرست n عضوی معمولاً چه پیچیدگی دارد؟",
        [
          "O(1)",
          "O(n)",
          "O(n²) همیشه"
        ],
        1
      ],
      [
        "Big O بیشتر چه چیزی را توصیف می‌کند؟",
        [
          "رشد هزینه با اندازه ورودی",
          "زمان دقیق روی یک لپ‌تاپ",
          "تعداد خطوط کد"
        ],
        0
      ],
      [
        "عمق بازگشت زیاد چه پیامدی دارد؟",
        [
          "مصرف پشته و احتمال RecursionError",
          "افزایش خودکار سرعت",
          "تبدیل تابع به کلاس"
        ],
        0
      ]
    ]
  },
  "100": {
    "title": "درس ۱۰۰: جست‌وجو، مرتب‌سازی و ساختمان داده‌های پشته و صف",
    "lead": "جست‌وجوی خطی و دودویی، مرتب‌سازی ساده، پیچیدگی زمانی و ساختارهای Stack و Queue را با مثال‌های قابل اجرا تمرین می‌کنی.",
    "sections": "<h2>۱. چرا الگوریتم مهم است؟</h2>\n<p>الگوریتم روش مرحله‌به‌مرحله حل مسئله است. برای یک مسئله ممکن است چند راه‌حل درست وجود داشته باشد؛ تفاوت آن‌ها در خوانایی، حافظه و تعداد عملیات آشکار می‌شود.</p>\n<h2>۲. جست‌وجوی خطی (Linear Search)</h2>\n<pre><code>def linear_search(items, target):\n    for index, value in enumerate(items):\n        if value == target:\n            return index\n    return -1\n\nnumbers = [12, 7, 25, 9]\nprint(linear_search(numbers, 25))\nprint(linear_search(numbers, 100))</code></pre>\n<p><b>خروجی:</b> 2 و سپس -1. تابع هر عضو را از ابتدا بررسی می‌کند. اگر مقدار پیدا نشود، -1 برمی‌گرداند. پیچیدگی زمانی در حالت کلی O(n) است.</p>\n<h2>۳. جست‌وجوی دودویی (Binary Search)</h2>\n<p>جست‌وجوی دودویی فقط روی داده مرتب‌شده درست کار می‌کند. در هر مرحله بخش نامناسب را کنار می‌گذارد و محدوده جست‌وجو تقریباً نصف می‌شود؛ بنابراین پیچیدگی زمانی O(log n) است.</p>\n<pre><code>def binary_search(items, target):\n    left = 0\n    right = len(items) - 1\n\n    while left <= right:\n        middle = (left + right) // 2\n        if items[middle] == target:\n            return middle\n        if items[middle] < target:\n            left = middle + 1\n        else:\n            right = middle - 1\n    return -1\n\nnumbers = [3, 8, 12, 19, 25, 31, 44]\nprint(binary_search(numbers, 25))\nprint(binary_search(numbers, 10))</code></pre>\n<p><b>خروجی:</b> 4 و سپس -1. چون فهرست مرتب است، مقایسه مقدار میانی تعیین می‌کند کدام نیمه حذف شود.</p>\n<h2>۴. مرتب‌سازی با sorted و sort</h2>\n<pre><code>scores = [78, 55, 92, 66]\nprint(sorted(scores))\nscores.sort(reverse=True)\nprint(scores)</code></pre>\n<p><b>خروجی:</b> [55, 66, 78, 92] و سپس [92, 78, 66, 55]. sorted فهرست تازه می‌سازد؛ sort همان فهرست را تغییر می‌دهد. مرتب‌سازی داخلی پایتون برای کاربرد روزمره معمولاً انتخاب بهتری از نوشتن الگوریتم ساده دستی است.</p>\n<h2>۵. مرتب‌سازی انتخابی (Selection Sort)</h2>\n<pre><code>def selection_sort(items):\n    result = items.copy()\n    for start in range(len(result)):\n        min_index = start\n        for current in range(start + 1, len(result)):\n            if result[current] < result[min_index]:\n                min_index = current\n        result[start], result[min_index] = result[min_index], result[start]\n    return result\n\nprint(selection_sort([7, 3, 5, 1]))</code></pre>\n<p><b>خروجی:</b> [1, 3, 5, 7]. در هر دور کوچک‌ترین عضو بخش باقی‌مانده پیدا و با عضو جایگاه شروع جابه‌جا می‌شود. پیچیدگی زمانی O(n²) است؛ برای داده بزرگ مناسب نیست.</p>\n<h2>۶. ساختمان داده Stack</h2>\n<p>Stack یا پشته از قانون LIFO پیروی می‌کند: آخرین موردی که وارد می‌شود، نخست خارج می‌شود. افزودن معمولاً push و برداشتن pop نام دارد. فهرست پایتون برای نمونه ساده پشته مناسب است.</p>\n<pre><code>stack = []\nstack.append(\"Page 1\")\nstack.append(\"Page 2\")\nstack.append(\"Page 3\")\n\nprint(stack.pop())\nprint(stack)</code></pre>\n<p><b>خروجی:</b> Page 3 و سپس ['Page 1', 'Page 2']. پیش از pop خالی نبودن پشته را بررسی کن.</p>\n<h2>۷. ساختمان داده Queue</h2>\n<p>Queue یا صف از قانون FIFO پیروی می‌کند: نخستین مورد واردشده، نخست خارج می‌شود. برای صف واقعی از collections.deque استفاده کن؛ حذف از ابتدای List می‌تواند با بزرگ‌شدن فهرست پرهزینه باشد.</p>\n<pre><code>from collections import deque\n\nqueue = deque([\"A\", \"B\", \"C\"])\nqueue.append(\"D\")\nprint(queue.popleft())\nprint(list(queue))</code></pre>\n<p><b>خروجی:</b> A و سپس ['B', 'C', 'D']. append عضو را به انتها می‌افزاید و popleft نخستین عضو را برمی‌دارد.</p>\n<h2>۸. مقایسه پیچیدگی‌ها</h2>\n<table><thead><tr><th>روش</th><th>زمان معمول</th><th>شرط یا نکته</th></tr></thead><tbody><tr><td>Linear Search</td><td>O(n)</td><td>داده مرتب لازم ندارد</td></tr><tr><td>Binary Search</td><td>O(log n)</td><td>داده باید مرتب باشد</td></tr><tr><td>Selection Sort</td><td>O(n²)</td><td>برای آموزش، نه داده بزرگ</td></tr><tr><td>sorted()</td><td>O(n log n) در حالت معمول</td><td>ابزار آماده و بهینه پایتون</td></tr><tr><td>Stack append/pop انتهایی</td><td>O(1) سرشکن‌شده</td><td>عملیات انتهای List</td></tr><tr><td>Queue با deque</td><td>O(1)</td><td>append و popleft</td></tr></tbody></table>\n<h2>۹. پروژه اول: مرتب‌سازی و جست‌وجوی نمره‌ها</h2>\n<pre><code>scores = [76, 91, 64, 88, 73]\nordered = sorted(scores)\n\ndef find_score(items, target):\n    for index, score in enumerate(items):\n        if score == target:\n            return index\n    return -1\n\nprint(\"Ordered:\", ordered)\nprint(\"Position of 88:\", find_score(ordered, 88))\nprint(\"Highest:\", max(scores))</code></pre>\n<p><b>خروجی:</b> Ordered: [64, 73, 76, 88, 91]، Position of 88: 3، Highest: 91. جایگاه از صفر شروع می‌شود.</p>\n<h2>۱۰. پروژه دوم: صف کارهای روزانه و تاریخچه</h2>\n<pre><code>from collections import deque\n\ntasks = deque([\"Read lesson\", \"Practice code\", \"Review notes\"])\nhistory = []\n\nwhile tasks:\n    current = tasks.popleft()\n    history.append(current)\n    print(\"Completed:\", current)\n\nprint(\"History:\", history)</code></pre>\n<p><b>خروجی:</b> سه کار به ترتیب واردشده تکمیل می‌شوند و در پایان تاریخچه نمایش داده می‌شود. این نمونه یک صف آموزشی است و داده‌ها را در فایل ذخیره نمی‌کند.</p>\n<h2>۱۱. الگوریتم و شبه‌کد</h2><pre><code>START\n    SORT the list\n    INPUT target\n    SEARCH each item\n    IF target is found\n        DISPLAY its position\n    ELSE\n        DISPLAY not found\n    END IF\n    PROCESS tasks from the front of the queue\nEND</code></pre>\n<h2>۱۲. فلوچارت</h2><div class=\"flowchart\"><div class=\"flow-node\">شروع</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">مرتب‌سازی داده‌ها</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">بررسی عضو بعدی</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">پیدا شد؟</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">بله: نمایش Index | خیر: ادامه یا اعلام پیدا نشدن</div><div class=\"flow-arrow\">↓</div><div class=\"flow-node\">پایان</div></div>\n<h2>۱۳. خطاهای رایج</h2><ul><li>اجرای Binary Search روی فهرست نامرتب.</li><li>فراموش‌کردن اینکه Index از صفر آغاز می‌شود.</li><li>تصور اینکه sort فهرست تازه برمی‌گرداند؛ sort همان فهرست را تغییر می‌دهد و معمولاً None برمی‌گرداند.</li><li>استفاده از Selection Sort برای داده بسیار بزرگ.</li><li>استفاده از pop(0) روی List بزرگ به‌جای deque برای صف.</li><li>فراموش‌کردن بررسی خالی‌بودن Stack پیش از pop.</li></ul>\n<h2>۱۴. تمرین‌های عملی</h2><ol><li>Linear Search را برای نام‌ها بنویس.</li><li>Binary Search را فقط روی فهرست مرتب آزمایش کن.</li><li>با sorted صعودی و نزولی مرتب کن.</li><li>تفاوت sort و sorted را نشان بده.</li><li>Selection Sort را مرحله‌به‌مرحله روی چهار عدد اجرا کن.</li><li>Stack تاریخچه صفحه‌ها را بساز.</li><li>Queue سه درخواست فرضی را به ترتیب پردازش کن.</li><li>پیچیدگی Linear و Binary Search را مقایسه کن.</li><li>ورودی ناموجود را در هر دو جست‌وجو آزمایش کن.</li></ol>",
    "quiz": [
      [
        "Binary Search به چه شرطی نیاز دارد؟",
        [
          "فهرست مرتب",
          "فهرست خالی",
          "همه اعضا رشته باشند"
        ],
        0
      ],
      [
        "پیچیدگی زمانی Linear Search چیست؟",
        [
          "O(1) همیشه",
          "O(n)",
          "O(n²) همیشه"
        ],
        1
      ],
      [
        "Stack از کدام قانون پیروی می‌کند؟",
        [
          "FIFO",
          "LIFO",
          "Random"
        ],
        1
      ],
      [
        "برای صف کارآمد در Python کدام مناسب است؟",
        [
          "collections.deque",
          "print",
          "float"
        ],
        0
      ],
      [
        "sort() چه می‌کند؟",
        [
          "همان List را مرتب می‌کند",
          "فهرست تازه برمی‌گرداند",
          "فقط تعداد را می‌دهد"
        ],
        0
      ]
    ]
  }
};
const previousOpenLesson = window.openLesson;
window.openLesson = function(number) {
 const lesson = detailedPythonLessons[number];
 if (!lesson) return previousOpenLesson(number);
 if (number > state.unlocked) { toast('ابتدا درس‌های قبلی را تکمیل کن.'); return; }
 showPage('lesson');
 const quizHtml = lesson.quiz.map((q,i) => '<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((choice,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+choice+'</label>').join('')+'</div>').join('');
 $('#lessonContent').innerHTML = '<section class="lesson-reading"><span class="eyebrow">مبانی تکمیلی و الگوریتم‌ها · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> ابتدا مفهوم را بخوان، سپس کد را خودت تایپ و اجرا کن. هر دو پروژه و تمرین‌ها را انجام بده. زمان پیشنهادی: ۹۰ تا ۱۲۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>پنج پرسش؛ حد قبولی ۷۰ از ۱۰۰ است.</p><form>'+quizHtml+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>تکمیل درس</h2><p>دو پروژه را اجرا و تمرین‌ها را انجام بده؛ سپس آزمون را با حداقل ۷۰ بگذران.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button><p id="completionHint" class="muted">ابتدا آزمون را قبول شو.</p></div></section>';
 let passed = false;
 $('#submitDetailedQuiz').onclick = async function() {
  let score=0, answered=0;
  lesson.quiz.forEach((q,i)=>{const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}});
  if(answered!==5){$('#detailedQuizResult').textContent='لطفاً به هر پنج پرسش پاسخ بده.';passed=false;$('#completeDetailedLesson').disabled=true;return;}
  passed=score>=70;$('#detailedQuizResult').textContent='نمره: '+score+' از ۱۰۰. '+(passed?'آزمون را قبول شدی.':'درس را مرور کن و دوباره تلاش کن.');
  if(backendOnline&&backendStudentId){try{await apiRequest('/api/students/'+backendStudentId+'/quiz',{method:'POST',body:JSON.stringify({lesson_id:number,score})});}catch(error){toast('نمره بررسی شد؛ ذخیره در پایگاه داده انجام نشد.');}}
  $('#completeDetailedLesson').disabled=!passed;$('#completionHint').textContent=passed?'آزمون قبول شد؛ چک‌لیست پروژه‌ها و تمرین‌ها را هم انجام بده.':'برای بازشدن درس بعدی حداقل ۷۰ امتیاز لازم است.';
 };
 $('#completeDetailedLesson').onclick=function(){if(!passed)return;if(!state.done.includes(number))state.done.push(number);state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));save();renderLessons();toast('درس '+fa(number)+' تکمیل شد.');showPage('courses');};
};
})();
