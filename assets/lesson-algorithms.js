/* Lesson-specific English algorithms and pseudocode supplements (lessons 43, 45–58). */
(function () {
  "use strict";
  const material = {
    43: {
      title: "ساخت و استفاده از ماژول شخصی",
      goal: "هدف الگوریتم این است که مسئولیت‌ها را میان فایل‌های مستقل تقسیم کنیم و برنامه اصلی فقط آن‌ها را به هم وصل کند.",
      steps: ["نیازهای برنامه را مشخص کن.", "تابع‌های مرتبط را در ماژول مناسب قرار بده.", "نام فایل‌ها را معنادار انتخاب کن و از نام ماژول‌های استاندارد دوری کن.", "تابع مورد نیاز را در فایل اصلی import کن.", "برنامه را از فایل اصلی اجرا و مسیر import را بررسی کن."],
      pseudo: "START\n    DEFINE module files for separate responsibilities\n    WRITE reusable functions in each module\n    IMPORT required functions in main program\n    CALL functions with validated arguments\n    DISPLAY final result\nEND",
      flow: "شروع → تقسیم مسئولیت‌ها → ساخت ماژول‌ها → import در فایل اصلی → اجرای برنامه → پایان"
    },
    45: {
      title: "روش منظم عیب‌یابی خطا",
      goal: "به‌جای حدس‌زدن، خطا را بازتولید و پیام آن را مرحله‌به‌مرحله بررسی می‌کنیم.",
      steps: ["برنامه را دوباره اجرا کن تا خطا تکرار شود.", "نوع خطا و آخرین بخش Traceback را بخوان.", "شماره خط و مقدار متغیرهای همان بخش را بررسی کن.", "کوچک‌ترین نمونه‌ای را بساز که خطا را بازتولید کند.", "یک اصلاح انجام بده و همان آزمون را دوباره اجرا کن."],
      pseudo: "START\n    RUN program\n    IF error occurs THEN\n        READ exception type and traceback\n        LOCATE failing line\n        REPRODUCE with a small input\n        INSPECT relevant values\n        APPLY one correction\n        RUN the same test again\n    END IF\nEND",
      flow: "شروع → اجرای برنامه → خطا رخ داد؟ → خواندن Traceback → بازتولید → اصلاح → اجرای دوباره → پایان"
    },
    46: {
      title: "کنترل خطا با try و except",
      goal: "ورودی نامطمئن را در بخش try بررسی می‌کنیم و برای خطاهای مورد انتظار پاسخ روشن می‌دهیم.",
      steps: ["ورودی را از کاربر بگیر.", "تبدیل یا عملی را که ممکن است خطا بدهد در try قرار بده.", "برای هر نوع خطای مورد انتظار except مناسب بنویس.", "در صورت موفقیت از else استفاده کن.", "اگر پاک‌سازی لازم است، آن را در finally قرار بده."],
      pseudo: "START\n    GET user input\n    TRY to convert input and perform operation\n    EXCEPT expected conversion error\n        DISPLAY helpful message\n    ELSE\n        DISPLAY successful result\n    FINALLY\n        PERFORM required cleanup\nEND",
      flow: "شروع → دریافت ورودی → اجرای عملیات در try → موفق؟ → else یا except → پاک‌سازی finally → پایان"
    },
    47: {
      title: "مدیریت کامل جریان خطا",
      goal: "اعتبارسنجی، ایجاد خطای مناسب با raise و پاک‌سازی منابع باید در مسیرهای موفق و ناموفق قابل پیش‌بینی باشد.",
      steps: ["ورودی را دریافت کن.", "قانون‌های اعتبارسنجی را بررسی کن.", "در صورت نقض قانون، خطای مشخص با raise ایجاد کن.", "خطا را در لایه مناسب با except مدیریت کن.", "منابع بازشده را با finally یا context manager آزاد کن."],
      pseudo: "START\n    RECEIVE value\n    TRY\n        IF value violates a rule THEN RAISE ValueError\n        PROCESS value\n    EXCEPT ValueError\n        DISPLAY validation message\n    ELSE\n        DISPLAY result\n    FINALLY\n        RELEASE resources if needed\nEND",
      flow: "شروع → دریافت داده → اعتبارسنجی → داده معتبر؟ → پردازش یا raise → مدیریت خطا → آزادسازی منابع → پایان"
    },
    48: {
      title: "اعتبارسنجی با استثنای اختصاصی",
      goal: "برای قانون‌های خاص دامنه برنامه، یک Exception اختصاصی می‌سازیم تا خطا معنای روشن داشته باشد.",
      steps: ["قانون دامنه را تعریف کن؛ مانند نمره میان صفر و صد.", "یک کلاس خطا از Exception بساز.", "تابع اعتبارسنجی را بنویس.", "در صورت نقض قانون، استثنای اختصاصی را raise کن.", "در بخش فراخوانی، خطا را بگیر و پیام مناسب نشان بده."],
      pseudo: "START\n    DEFINE DomainError as a custom Exception\n    RECEIVE domain value\n    IF value is outside allowed range THEN\n        RAISE DomainError\n    ELSE\n        ACCEPT value\n    CATCH DomainError at application boundary\n    DISPLAY clear message\nEND",
      flow: "شروع → تعریف قانون → دریافت مقدار → معتبر؟ → پذیرش یا ایجاد DomainError → نمایش پیام → پایان"
    },
    49: {
      title: "انتخاب حالت امن برای فایل",
      goal: "پیش از بازکردن فایل، هدف عملیات و خطر بازنویسی یا حذف داده را مشخص می‌کنیم.",
      steps: ["مسیر فایل را تعیین کن.", "تصمیم بگیر فایل را فقط بخوانی، ایجاد کنی یا به آن اضافه کنی.", "حالت مناسب مانند r یا w یا a را انتخاب کن.", "فایل را با encoding مشخص و ترجیحاً با with باز کن.", "عملیات را انجام بده و بسته‌شدن خودکار فایل را بررسی کن."],
      pseudo: "START\n    SET file path\n    CHOOSE required operation\n    IF reading THEN USE mode r\n    ELSE IF replacing content THEN CONFIRM before mode w\n    ELSE IF appending THEN USE mode a\n    OPEN file with a context manager\n    PERFORM file operation\n    CLOSE automatically\nEND",
      flow: "شروع → تعیین مسیر → انتخاب هدف → انتخاب حالت بازکردن → کار با فایل → بسته‌شدن خودکار → پایان"
    },
    50: {
      title: "خواندن و نوشتن فایل متنی",
      goal: "اطلاعات متنی را با UTF-8 بخوان و با سیاست روشن ذخیره کن تا متن فارسی نیز درست حفظ شود.",
      steps: ["مسیر فایل را مشخص کن.", "برای خواندن از حالت r و برای نوشتن از w یا a استفاده کن.", "encoding='utf-8' را تعیین کن.", "متن را بخوان یا بنویس.", "نتیجه را بررسی کن و مطمئن شو فایل بسته شده است."],
      pseudo: "START\n    SET path and UTF-8 encoding\n    OPEN file with mode r\n    READ text content\n    PROCESS or DISPLAY content\n    OPEN output file with chosen mode\n    WRITE new text\n    CLOSE files automatically\nEND",
      flow: "شروع → تعیین مسیر و encoding → خواندن متن → پردازش → نوشتن نتیجه → بسته‌شدن فایل‌ها → پایان"
    },
    51: {
      title: "مدیریت مسیر با pathlib",
      goal: "مسیرها را با Path بسازیم تا کد مستقل‌تر از سیستم‌عامل و خواناتر باشد.",
      steps: ["مسیر اصلی پروژه را مشخص کن.", "با / مسیر زیرپوشه و فایل را بساز.", "اگر پوشه وجود ندارد با mkdir آن را ایجاد کن.", "وجود فایل را با exists بررسی کن.", "فایل را بخوان یا بنویس."],
      pseudo: "START\n    CREATE Path object for project directory\n    BUILD child path using Path composition\n    IF directory does not exist THEN CREATE it\n    IF target file exists THEN READ or UPDATE\n    ELSE CREATE the file\n    REPORT final path\nEND",
      flow: "شروع → ساخت Path → ساخت مسیر فرزند → بررسی پوشه → ایجاد در صورت نیاز → کار با فایل → پایان"
    },
    52: {
      title: "پردازش داده‌های CSV",
      goal: "فایل جدولی را ردیف‌به‌ردیف بخوان، داده‌ها را اعتبارسنجی کن و خروجی تازه بساز.",
      steps: ["فایل CSV را با newline='' و encoding مناسب باز کن.", "با DictReader نام ستون‌ها را بخوان.", "برای هر ردیف، فیلدهای ضروری را بررسی کن.", "مقادیر عددی را تبدیل و خطاهای داده را ثبت کن.", "نتیجه معتبر را با DictWriter در فایل خروجی بنویس."],
      pseudo: "START\n    OPEN CSV input with UTF-8 and newline control\n    CREATE DictReader\n    FOR each row\n        CHECK required columns\n        CONVERT and validate values\n        IF valid THEN ADD to results\n        ELSE RECORD row error\n    END FOR\n    WRITE results with DictWriter\nEND",
      flow: "شروع → بازکردن CSV → خواندن سرستون‌ها → بررسی هر ردیف → معتبر؟ → نگهداری یا ثبت خطا → نوشتن CSV خروجی → پایان"
    },
    53: {
      title: "ذخیره و بازیابی داده با JSON",
      goal: "ساختار داده پایتون را به JSON تبدیل و بعداً دوباره بازیابی می‌کنیم.",
      steps: ["ساختار داده مانند dict یا list را آماده کن.", "فایل را با UTF-8 باز کن.", "برای ذخیره از json.dump و برای خواندن از json.load استفاده کن.", "خطای فایل و JSON نامعتبر را مدیریت کن.", "پس از خواندن، نوع و ساختار داده را بررسی کن."],
      pseudo: "START\n    PREPARE Python data structure\n    OPEN JSON file for writing\n    SERIALIZE data with json.dump\n    CLOSE file\n    OPEN JSON file for reading\n    DESERIALIZE with json.load\n    VALIDATE loaded structure\nEND",
      flow: "شروع → آماده‌سازی داده → تبدیل به JSON → ذخیره فایل → خواندن فایل → اعتبارسنجی ساختار → پایان"
    },
    54: {
      title: "اعتبارسنجی ساختار JSON",
      goal: "JSON قابل‌خواندن الزاماً داده معتبر برنامه نیست؛ کلیدها و نوع مقادیر باید بررسی شوند.",
      steps: ["JSON را با json.load بخوان.", "بررسی کن ریشه داده dict یا list مورد انتظار باشد.", "کلیدهای ضروری را بررسی کن.", "نوع هر مقدار را بررسی کن.", "در صورت ناسازگاری خطای قابل‌فهم ایجاد کن و داده ناقص را وارد منطق اصلی نکن."],
      pseudo: "START\n    LOAD JSON document\n    IF root type is unexpected THEN REJECT\n    FOR each required field\n        CHECK field exists\n        CHECK field has expected type\n    END FOR\n    IF all checks pass THEN ACCEPT data\n    ELSE REPORT validation errors\nEND",
      flow: "شروع → بارگذاری JSON → بررسی نوع ریشه → بررسی کلیدها و نوع‌ها → معتبر؟ → پذیرش یا گزارش خطا → پایان"
    },
    55: {
      title: "محاسبه و قالب‌بندی زمان",
      goal: "زمان را به‌صورت داده قابل‌محاسبه نگه می‌داریم و فقط هنگام نمایش آن را قالب‌بندی می‌کنیم.",
      steps: ["زمان فعلی را با datetime دریافت کن.", "اگر زمان از متن می‌آید، آن را با strptime تجزیه کن.", "برای فاصله زمانی دو datetime را کم کن.", "برای ذخیره یا نمایش از قالب مشخص استفاده کن.", "منطقه زمانی را در برنامه‌های چندمنطقه‌ای روشن تعیین کن."],
      pseudo: "START\n    GET current datetime\n    PARSE input text into datetime if needed\n    CALCULATE difference between timestamps\n    FORMAT datetime for display\n    CHECK timezone assumptions\n    DISPLAY result\nEND",
      flow: "شروع → دریافت یا تجزیه زمان → محاسبه فاصله → قالب‌بندی → بررسی منطقه زمانی → نمایش → پایان"
    },
    56: {
      title: "ثبت رویداد با logging",
      goal: "به‌جای چاپ پراکنده پیام‌ها، رویدادها را با سطح مناسب ثبت می‌کنیم تا عیب‌یابی آسان شود.",
      steps: ["logging را وارد و سطح ثبت را تنظیم کن.", "برای رویداد عادی از info استفاده کن.", "برای وضعیت مشکوک از warning استفاده کن.", "در خطاها از exception یا error استفاده کن.", "پیام‌ها را بدون افشای رمز یا اطلاعات محرمانه ثبت کن."],
      pseudo: "START\n    CONFIGURE logging level and format\n    LOG application start with INFO\n    PROCESS request\n    IF unusual condition THEN LOG WARNING\n    IF exception occurs THEN LOG exception details safely\n    LOG application completion\nEND",
      flow: "شروع → تنظیم logging → اجرای عملیات → وضعیت عادی یا هشدار یا خطا → ثبت سطح مناسب → پایان"
    },
    57: {
      title: "خواندن تنظیمات و متغیرهای محیطی",
      goal: "تنظیمات قابل‌تغییر را از کد جدا می‌کنیم و برای مقدارهای غایب پیش‌فرض امن می‌گذاریم.",
      steps: ["نام تنظیم را مشخص کن.", "با os.getenv مقدار محیطی را بخوان.", "اگر مقدار وجود نداشت، پیش‌فرض مناسب انتخاب کن.", "نوع و محدوده مقدار را اعتبارسنجی کن.", "اطلاعات محرمانه را در کد یا گزارش چاپ نکن."],
      pseudo: "START\n    READ configuration variable from environment\n    IF value is missing THEN USE safe default\n    CONVERT value to expected type\n    VALIDATE allowed range and format\n    IF invalid THEN STOP with clear configuration error\n    ELSE START application\nEND",
      flow: "شروع → خواندن متغیر محیطی → موجود است؟ → پیش‌فرض در صورت نیاز → تبدیل نوع → اعتبارسنجی → اجرای برنامه یا خطا → پایان"
    },
    58: {
      title: "جریان پروژه مدیریت دانشجو با فایل",
      goal: "چرخه کامل یک برنامه کوچک شامل بارگذاری، اعتبارسنجی، تغییر داده و ذخیره امن را طراحی می‌کنیم.",
      steps: ["هنگام شروع، داده‌ها را از فایل بخوان یا ساختار خالی بساز.", "فرمان کاربر را نمایش بده.", "ورودی و شناسه دانشجو را اعتبارسنجی کن.", "عملیات ثبت، جست‌وجو یا تغییر را انجام بده.", "پس از تغییر موفق، داده را در فایل ذخیره کن.", "تا انتخاب خروج ادامه بده."],
      pseudo: "START\n    LOAD student records from JSON\n    REPEAT\n        DISPLAY menu\n        GET user choice\n        VALIDATE choice and required inputs\n        IF choice is ADD THEN add student\n        ELSE IF choice is SEARCH THEN find student\n        ELSE IF choice is UPDATE THEN update student\n        ELSE IF choice is EXIT THEN stop loop\n        IF data changed THEN SAVE records to JSON\n    UNTIL user chooses EXIT\nEND",
      flow: "شروع → بارگذاری داده‌ها → نمایش منو → دریافت انتخاب → اعتبارسنجی → انجام عملیات → ذخیره تغییرات → خروج؟ → تکرار یا پایان"
    }
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  const previousOpenLesson = window.openLesson;
  if (typeof previousOpenLesson !== "function") return;

  window.openLesson = function (number) {
    const result = previousOpenLesson.apply(this, arguments);
    const item = material[Number(number)];
    if (!item) return result;
    window.setTimeout(() => {
      const root = document.querySelector("#lessonContent .lesson-reading");
      if (!root || root.querySelector("[data-algorithm-supplement]")) return;
      const block = document.createElement("section");
      block.className = "algorithm-supplement";
      block.setAttribute("data-algorithm-supplement", String(number));
      block.innerHTML =
        '<h2>الگوریتم و Pseudocode انگلیسی</h2>' +
        '<p>' + escapeHTML(item.goal) + '</p>' +
        '<h3>مراحل الگوریتم</h3><ol>' + item.steps.map(step => '<li>' + escapeHTML(step) + '</li>').join("") + '</ol>' +
        '<h3>English Pseudocode</h3><pre><code>' + escapeHTML(item.pseudo) + '</code></pre>' +
        '<h3>Flowchart متنی</h3><div class="info-box">' + escapeHTML(item.flow) + '</div>';
      const quiz = root.querySelector(".quiz-box");
      if (quiz) root.insertBefore(block, quiz);
      else root.appendChild(block);
    }, 0);
    return result;
  };
})();
