/* Lesson-specific English algorithms and pseudocode supplements (lessons 43, 45–58). */
(function () {
  "use strict";
  const material = {
    6: {
      title: "دریافت ورودی و تبدیل داده",
      goal: "ورودی کاربر را دریافت می‌کنیم، نوع داده را متناسب با مسئله تبدیل می‌کنیم و پیش از محاسبه، اعتبار آن را بررسی می‌کنیم.",
      steps: ["از کاربر یک مقدار متنی دریافت کن.", "مشخص کن مسئله به عدد صحیح، عدد اعشاری یا متن نیاز دارد.", "اگر ورودی باید عدد باشد، تبدیل را در یک بخش try انجام بده.", "اگر تبدیل ناموفق بود، پیام روشن بده و از محاسبه نامعتبر جلوگیری کن.", "اگر تبدیل موفق بود، محاسبه را انجام بده و نتیجه را نمایش بده."],
      pseudo: "START\n    GET raw_value from user\n    IF value is required as text THEN\n        SET result = raw_value\n    ELSE\n        TRY\n            CONVERT raw_value to the required numeric type\n            SET result = converted value\n        EXCEPT ValueError\n            DISPLAY \"Please enter a valid number.\"\n            STOP current operation\n        END TRY\n    END IF\n    DISPLAY result\nEND",
      flow: "شروع → دریافت ورودی متنی → آیا متن لازم است؟ → بلی: نگهداری متن / نخیر: تلاش برای تبدیل → تبدیل موفق بود؟ → نخیر: نمایش پیام خطا و توقف → بلی: انجام محاسبه → نمایش نتیجه → پایان"
    },
    35: {
      title: "پارامترهای پیش‌فرض و آرگومان‌های کلیدی",
      goal: "هنگام فراخوانی تابع، مقدارهای اختیاری را با مقدار پیش‌فرض مدیریت می‌کنیم و آرگومان‌های کلیدی را روشن و بدون ابهام می‌فرستیم.",
      steps: ["نیازهای تابع را مشخص کن.", "پارامترهای ضروری را پیش از پارامترهای دارای مقدار پیش‌فرض قرار بده.", "برای هر پارامتر اختیاری یک مقدار پیش‌فرض مناسب تعیین کن.", "تابع را یک‌بار با مقدار پیش‌فرض و بار دیگر با آرگومان کلیدی فراخوانی کن.", "نتیجه هر حالت را با ورودی‌های مرزی آزمایش کن."],
      pseudo: "START\n    DEFINE create_invoice(price, quantity, discount=0)\n    GET price and quantity\n    IF optional discount is provided THEN\n        CALL create_invoice with discount as a keyword argument\n    ELSE\n        CALL create_invoice using the default discount\n    END IF\n    CALCULATE and DISPLAY invoice total\nEND",
      flow: "شروع → تعریف تابع با پارامترهای ضروری و اختیاری → دریافت داده‌ها → تخفیف مشخص شده است؟ → بلی: ارسال آرگومان کلیدی / نخیر: استفاده از مقدار پیش‌فرض → محاسبه فاکتور → نمایش نتیجه → پایان"
    },
    36: {
      title: "محدوده متغیرها و Scope",
      goal: "مشخص می‌کنیم هر نام متغیر در کدام بخش برنامه قابل دسترسی است و برای جلوگیری از وابستگی پنهان، داده را از راه پارامتر و مقدار بازگشتی منتقل می‌کنیم.",
      steps: ["متغیرهای مورد نیاز را شناسایی کن.", "برای هر متغیر محل تعریف آن را تعیین کن.", "اگر داده فقط در یک تابع لازم است، آن را محلی تعریف کن.", "اگر تابع به داده بیرونی نیاز دارد، آن را از طریق پارامتر دریافت کن.", "نتیجه را با return برگردان و از تغییر غیرضروری global دوری کن."],
      pseudo: "START\n    DEFINE calculate_total(price, quantity)\n        SET total = price * quantity\n        RETURN total\n    END FUNCTION\n    GET price and quantity\n    CALL calculate_total with arguments\n    STORE returned value in result\n    DISPLAY result\nEND",
      flow: "شروع → دریافت مقدارها → فراخوانی تابع با پارامترها → ایجاد متغیر محلی → محاسبه → return نتیجه → ذخیره نتیجه در متغیر فراخواننده → نمایش → پایان"
    },
    39: {
      title: "جست‌وجوی خطی و توقف به‌موقع",
      goal: "هر عضو فهرست را به ترتیب با مقدار هدف مقایسه می‌کنیم و پس از یافتن نخستین مورد، جست‌وجو را متوقف می‌سازیم.",
      steps: ["فهرست و مقدار هدف را دریافت کن.", "موقعیت آغازین را صفر قرار بده.", "تا زمانی که هنوز عضو بررسی‌نشده وجود دارد، عضو فعلی را بخوان.", "اگر عضو فعلی با هدف برابر بود، موقعیت را گزارش کن و جست‌وجو را پایان بده.", "اگر برابر نبود، به عضو بعدی برو.", "اگر همه اعضا بررسی شدند و هدف پیدا نشد، پیام پیدا نشدن را برگردان."],
      pseudo: "START\n    INPUT items and target\n    SET index = 0\n    WHILE index < LENGTH(items)\n        IF items[index] == target THEN\n            DISPLAY \"Found at index\", index\n            STOP\n        END IF\n        SET index = index + 1\n    END WHILE\n    DISPLAY \"Not found\"\nEND",
      flow: "شروع → دریافت فهرست و هدف → index = 0 → آیا index از طول فهرست کوچک‌تر است؟ → نخیر: نمایش پیدا نشد و پایان → بلی: مقایسه عضو فعلی با هدف → برابر؟ → بلی: نمایش موقعیت و پایان → نخیر: افزایش index و تکرار"
    },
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
    },

    59: {
      title: "طراحی آزمون برای تابع",
      goal: "برای هر تابع، ورودی‌های معمولی، مرزی و نامعتبر را جداگانه آزمایش می‌کنیم.",
      steps: ["رفتار مورد انتظار تابع را بنویس.", "یک ورودی عادی انتخاب کن.", "مقادیر مرزی مانند صفر، مقدار خالی یا حد بالا را آزمایش کن.", "ورودی نامعتبر را بررسی کن.", "نتیجه واقعی را با انتظار مقایسه و شکست تست را تحلیل کن."],
      pseudo: "START\n    DEFINE expected behavior\n    CREATE normal test cases\n    CREATE boundary test cases\n    CREATE invalid-input test cases\n    FOR each test case\n        RUN function with input\n        COMPARE actual result with expected result\n        REPORT PASS or FAIL\n    END FOR\nEND",
      flow: "شروع → تعریف رفتار → ساخت تست‌های عادی و مرزی و نامعتبر → اجرای هر تست → مقایسه نتیجه → گزارش PASS یا FAIL → پایان"
    },
    60: {
      title: "اجرای آزمون‌ها با unittest",
      goal: "آزمون‌ها را در یک کلاس سازمان‌دهی می‌کنیم تا با یک فرمان تکرارپذیر اجرا شوند.",
      steps: ["ماژول unittest را وارد کن.", "یک کلاس از TestCase بساز.", "برای هر رفتار یک متد با نام test_ بنویس.", "با assertEqual و assertRaises نتیجه را بررسی کن.", "آزمون‌ها را با unittest.main اجرا کن."],
      pseudo: "START\n    IMPORT unittest\n    DEFINE a TestCase class\n    FOR each behavior\n        CREATE a test method\n        CALL function under test\n        ASSERT expected result or expected exception\n    END FOR\n    RUN unittest test discovery\n    REVIEW failures and errors\nEND",
      flow: "شروع → تعریف TestCase → نوشتن متدهای test → اجرای تست‌ها → همه موفق؟ → بررسی خطا یا ثبت موفقیت → پایان"
    },
    61: {
      title: "عیب‌یابی مرحله‌ای با Debugger",
      goal: "با توقف کنترل‌شده اجرای برنامه، مقدار متغیرها و مسیر اجرای کد را مشاهده می‌کنیم.",
      steps: ["نقطه توقف را روی خط مشکوک بگذار.", "برنامه را با گزینه Run and Debug اجرا کن.", "با Step Over و Step Into مسیر را دنبال کن.", "مقدار متغیرها و Call Stack را بررسی کن.", "پس از یافتن علت، اصلاح کن و تست‌ها را دوباره اجرا کن."],
      pseudo: "START\n    SET breakpoint near suspected code\n    START debugger\n    WHEN breakpoint is reached\n        INSPECT variables and call stack\n        STEP OVER or STEP INTO relevant calls\n        IDENTIFY unexpected value or branch\n    END WHEN\n    FIX root cause\n    RUN tests again\nEND",
      flow: "شروع → تعیین Breakpoint → اجرای Debugger → بررسی متغیرها → دنبال‌کردن مسیر → یافتن علت → اصلاح و تست دوباره → پایان"
    },
    62: {
      title: "طراحی تابع با Type Hints",
      goal: "نوع ورودی و خروجی را مستند می‌کنیم تا قرارداد تابع برای انسان و ابزارهای تحلیل روشن باشد.",
      steps: ["نوع هر پارامتر را مشخص کن.", "نوع بازگشتی را پس از -> بنویس.", "برای مقدارهای اختیاری از نوع مناسب مانند str | None استفاده کن.", "نمونه‌های واقعی را با تابع اجرا کن.", "به یاد داشته باش Type Hints به‌تنهایی ورودی را در زمان اجرا اعتبارسنجی نمی‌کند."],
      pseudo: "START\n    IDENTIFY function inputs and output\n    ASSIGN a type hint to each parameter\n    DECLARE return type\n    DOCUMENT special or optional values\n    RUN static type checker if available\n    ADD runtime validation where required\nEND",
      flow: "شروع → شناسایی ورودی و خروجی → نوشتن Type Hints → تحلیل نوع → اعتبارسنجی زمان اجرا در صورت نیاز → پایان"
    },
    63: {
      title: "مدل‌سازی داده با dataclass",
      goal: "وقتی کلاس عمدتاً برای نگهداری داده است، dataclass کد سازنده و نمایش را ساده می‌کند.",
      steps: ["فیلدهای مورد نیاز شیء را مشخص کن.", "کلاس را با decorator dataclass تعریف کن.", "نوع و مقدار پیش‌فرض فیلدها را بنویس.", "نمونه بساز و مقدارهایش را بخوان یا تغییر بده.", "در صورت نیاز داده را به dict تبدیل و اعتبارسنجی کن."],
      pseudo: "START\n    IDENTIFY fields for the data record\n    DEFINE a dataclass with typed fields\n    CREATE an instance with valid values\n    READ or UPDATE instance attributes\n    SERIALIZE fields if required\nEND",
      flow: "شروع → تعیین فیلدها → تعریف dataclass → ساخت نمونه → استفاده از ویژگی‌ها → تبدیل یا ذخیره در صورت نیاز → پایان"
    },
    64: {
      title: "طراحی با ترکیب اشیا",
      goal: "یک شیء می‌تواند شیء دیگری را در خود نگه دارد؛ این رابطه برای مدل‌کردن اجزای واقعی کاربرد دارد.",
      steps: ["مسئله را به موجودیت‌های جدا تقسیم کن.", "برای هر موجودیت کلاس با مسئولیت روشن بساز.", "شیء وابسته را به‌عنوان ویژگی کلاس اصلی قرار بده.", "رفتارهای هر کلاس را در همان کلاس نگه دار.", "تعامل اشیا را با یک سناریوی واقعی آزمایش کن."],
      pseudo: "START\n    IDENTIFY main entity and component entities\n    DEFINE a class for each responsibility\n    CREATE component objects\n    INJECT components into the main object\n    CALL main behavior\n    VERIFY collaboration between objects\nEND",
      flow: "شروع → شناسایی موجودیت‌ها → تعریف کلاس‌ها → ساخت اجزا → ترکیب در شیء اصلی → اجرای رفتار مشترک → پایان"
    },
    65: {
      title: "پیمایش Iterable و Iterator",
      goal: "یک Iterable را به Iterator تبدیل می‌کنیم و عضوها را تا پایان با next دریافت می‌کنیم.",
      steps: ["یک ساختار قابل پیمایش مانند List بساز.", "با iter آن را به Iterator تبدیل کن.", "با next عضو بعدی را بگیر.", "تا زمانی که داده وجود دارد ادامه بده.", "پایان طبیعی پیمایش با StopIteration مشخص می‌شود."],
      pseudo: "START\n    CREATE an iterable collection\n    CREATE iterator using iter(collection)\n    REPEAT\n        TRY to GET next item\n        PROCESS item\n    UNTIL StopIteration occurs\n    DISPLAY completion\nEND",
      flow: "شروع → ساخت Iterable → ساخت Iterator → دریافت next → عضو موجود است؟ → پردازش و تکرار یا پایان پیمایش → پایان"
    },
    66: {
      title: "تولید مقدار با Generator",
      goal: "Generator مقدارها را هنگام نیاز تولید می‌کند و لازم نیست همه نتیجه‌ها هم‌زمان در حافظه نگهداری شوند.",
      steps: ["تابعی تعریف کن که چند مقدار تولید کند.", "به‌جای return برای هر مقدار از yield استفاده کن.", "Generator را با فراخوانی تابع بساز.", "با for مقدارها را یکی‌یکی دریافت کن.", "مصرف حافظه و زمان تولید را با ساختار لیستی مقایسه کن."],
      pseudo: "START\n    DEFINE generator function\n    FOR each required value\n        YIELD one value\n    END FOR\n    CREATE generator object\n    ITERATE over generated values\n    PROCESS each value as received\nEND",
      flow: "شروع → تعریف تابع Generator → تولید یک مقدار با yield → دریافت مقدار → مقدار دیگری باقی است؟ → تکرار یا پایان → پایان"
    },
    67: {
      title: "ساخت داده با Comprehension",
      goal: "با یک عبارت فشرده، داده را تبدیل یا فیلتر می‌کنیم؛ ابتدا باید منطق حلقه معمولی را درست بفهمیم.",
      steps: ["ساختار خروجی را تعیین کن.", "منبع داده را مشخص کن.", "عبارت تبدیل هر عضو را بنویس.", "در صورت نیاز شرط if اضافه کن.", "خروجی را با حلقه معمولی مقایسه و خوانایی را ارزیابی کن."],
      pseudo: "START\n    DEFINE source collection\n    DEFINE transformation expression\n    FOR each item in source\n        IF filter condition is true THEN\n            ADD transformed item to result\n        END IF\n    END FOR\n    RETURN result collection\nEND",
      flow: "شروع → تعیین منبع → بررسی هر عضو → شرط برقرار است؟ → تبدیل و افزودن به نتیجه → ادامه یا پایان → نمایش نتیجه"
    },
    68: {
      title: "گسترش رفتار تابع با Decorator",
      goal: "Decorator تابع اصلی را می‌گیرد و یک wrapper برای افزودن رفتار پیش یا پس از اجرای آن برمی‌گرداند.",
      steps: ["رفتار افزوده مانند ثبت زمان یا گزارش را تعیین کن.", "تابع decorator را تعریف کن.", "درون آن wrapper بنویس.", "تابع اصلی را با *args و **kwargs فراخوانی کن.", "با @decorator رفتار تازه را آزمایش کن."],
      pseudo: "START\n    DEFINE decorator(function)\n    DEFINE wrapper(*args, **kwargs)\n        RUN additional behavior before call\n        CALL original function\n        RUN additional behavior after call\n        RETURN original result\n    END wrapper\n    RETURN wrapper\nEND",
      flow: "شروع → دریافت تابع اصلی → ساخت Wrapper → اجرای رفتار پیشین → فراخوانی تابع → اجرای رفتار پسین → بازگرداندن نتیجه → پایان"
    },
    69: {
      title: "مدیریت منبع با Context Manager",
      goal: "Context Manager تضمین می‌کند عملیات ورود و خروج منبع به شکل منظم انجام شود.",
      steps: ["منبعی مانند فایل را مشخص کن.", "با دستور with وارد Context شو.", "عملیات لازم را داخل بلوک انجام بده.", "پس از خروج عادی یا خطا، cleanup خودکار انجام می‌شود.", "برای منبع سفارشی، رفتار ورود و خروج را تعریف کن."],
      pseudo: "START\n    ENTER managed context\n    ACQUIRE resource\n    TRY\n        PERFORM operations with resource\n    FINALLY\n        RELEASE resource\n    END TRY\nEND",
      flow: "شروع → ورود به with → دریافت منبع → انجام عملیات → خروج از بلوک → آزادسازی خودکار → پایان"
    },
    70: {
      title: "ساخت ابزار خط فرمان با argparse",
      goal: "پارامترهای خط فرمان را تعریف می‌کنیم تا برنامه بدون تغییر کد، ورودی‌های مختلف بگیرد.",
      steps: ["یک ArgumentParser بساز.", "آرگومان‌های لازم و اختیاری را تعریف کن.", "نوع و مقدار پیش‌فرض را مشخص کن.", "با parse_args ورودی را بخوان.", "بر اساس مقدار آرگومان‌ها عملیات مناسب را اجرا کن."],
      pseudo: "START\n    CREATE ArgumentParser\n    DEFINE required and optional arguments\n    PARSE command-line arguments\n    VALIDATE parsed values\n    SELECT operation based on arguments\n    EXECUTE operation\n    DISPLAY result or help\nEND",
      flow: "شروع → تعریف Parser → تعریف آرگومان‌ها → خواندن فرمان → اعتبارسنجی → اجرای عملیات → نمایش نتیجه → پایان"
    },
    71: {
      title: "جست‌وجوی الگو با Regular Expressions",
      goal: "الگوی متن را تعریف و با آن رشته را جست‌وجو یا اعتبارسنجی می‌کنیم؛ الگو باید دقیق و محدود باشد.",
      steps: ["قالب متن مورد نظر را مشخص کن.", "Regex را به شکل raw string بنویس.", "با re.search یا re.fullmatch تطبیق را انجام بده.", "گروه‌های لازم را استخراج کن.", "ورودی‌های معتبر و نامعتبر مرزی را آزمایش کن."],
      pseudo: "START\n    DEFINE expected text pattern\n    COMPILE regular expression\n    RECEIVE input text\n    MATCH using fullmatch or search as required\n    IF match exists THEN EXTRACT groups\n    ELSE REPORT invalid format\nEND",
      flow: "شروع → تعریف الگو → دریافت متن → اجرای Match → تطبیق پیدا شد؟ → استخراج یا گزارش نامعتبر → پایان"
    },
    72: {
      title: "انتخاب ابزار مناسب از collections",
      goal: "ساختار مناسب را بر اساس عملیات مورد نیاز انتخاب می‌کنیم؛ Counter برای شمارش و deque برای صف دوطرفه مناسب است.",
      steps: ["نوع مسئله را مشخص کن: شمارش، مقدار پیش‌فرض، صف یا رکورد.", "ساختار مناسب را از collections انتخاب کن.", "داده‌ها را وارد ساختار کن.", "عملیات مورد نیاز را اجرا کن.", "پیچیدگی و خوانایی را با ساختار ساده‌تر مقایسه کن."],
      pseudo: "START\n    IDENTIFY data-processing requirement\n    IF frequency counting THEN USE Counter\n    ELSE IF queue at both ends THEN USE deque\n    ELSE IF grouped default values THEN USE defaultdict\n    ELSE CHOOSE another suitable structure\n    APPLY required operations\n    VERIFY result\nEND",
      flow: "شروع → تشخیص نیاز → شمارش؟ صف؟ گروه‌بندی؟ → انتخاب ساختار مناسب → اجرای عملیات → بررسی نتیجه → پایان"
    },
    73: {
      title: "چرخه پایه کار با SQLite",
      goal: "اتصال، ایجاد جدول، اجرای پرس‌وجوی پارامتری و خواندن نتیجه را در یک چرخه منظم انجام می‌دهیم.",
      steps: ["به فایل پایگاه داده وصل شو.", "جدول را با دستور CREATE TABLE IF NOT EXISTS آماده کن.", "داده را با placeholder و پارامتر جداگانه وارد کن.", "تغییرات را commit کن.", "با SELECT داده را بخوان و در پایان اتصال را ببند."],
      pseudo: "START\n    CONNECT to SQLite database\n    CREATE table if it does not exist\n    EXECUTE parameterized INSERT or UPDATE\n    COMMIT transaction\n    EXECUTE SELECT query\n    FETCH and PROCESS rows\n    CLOSE connection\nEND",
      flow: "شروع → اتصال SQLite → آماده‌سازی جدول → اجرای Query پارامتری → Commit → خواندن نتیجه → بستن اتصال → پایان"
    },
    74: {
      title: "مدل‌سازی رابطه و کلید خارجی",
      goal: "رابطه میان دو جدول را با کلید اصلی و خارجی تعریف می‌کنیم تا داده‌های مرتبط سازگار بمانند.",
      steps: ["موجودیت‌های مستقل را به جدول جدا تقسیم کن.", "برای هر جدول Primary Key تعیین کن.", "در جدول وابسته Foreign Key بساز.", "فعال‌بودن foreign_keys را در SQLite بررسی کن.", "درج و حذف داده مرتبط را آزمایش کن."],
      pseudo: "START\n    DEFINE parent table with PRIMARY KEY\n    DEFINE child table with FOREIGN KEY reference\n    ENABLE foreign key enforcement\n    INSERT parent record\n    INSERT child record using valid parent id\n    TEST invalid reference is rejected\nEND",
      flow: "شروع → تعریف جدول اصلی → تعریف جدول وابسته → فعال‌سازی FK → درج داده معتبر → آزمایش رابطه نامعتبر → پایان"
    },
    75: {
      title: "تراکنش و گزارش SQL",
      goal: "چند تغییر مرتبط باید یا همگی ثبت شوند یا در صورت خطا همگی بازگردانده شوند.",
      steps: ["تراکنش را آغاز کن.", "عملیات مرتبط را اجرا کن.", "اگر همه موفق بودند commit کن.", "اگر خطا رخ داد rollback کن.", "برای گزارش از GROUP BY و تابع‌های تجمیعی استفاده کن."],
      pseudo: "START\n    BEGIN transaction\n    TRY\n        EXECUTE related database updates\n        IF all operations succeed THEN COMMIT\n    EXCEPT database error\n        ROLLBACK transaction\n        REPORT failure\n    END TRY\n    RUN aggregate SELECT with GROUP BY\n    DISPLAY report\nEND",
      flow: "شروع → آغاز تراکنش → اجرای تغییرها → موفق؟ → Commit یا Rollback → اجرای گزارش تجمیعی → پایان"
    },
    76: {
      title: "جریان پروژه مدیریت کتابخانه",
      goal: "سامانه کتابخانه را با جدول‌های کتاب و امانت، اعتبارسنجی وضعیت و ثبت بازگشت طراحی می‌کنیم.",
      steps: ["جدول کتاب و اعضا را ایجاد کن.", "جدول امانت را با کلیدهای خارجی بساز.", "هنگام امانت، موجودبودن کتاب و اعتبار عضو را بررسی کن.", "امانت را ثبت و وضعیت کتاب را به‌روز کن.", "هنگام بازگشت، تاریخ و وضعیت را ثبت کن.", "گزارش کتاب‌های موجود و امانت‌رفته را بساز."],
      pseudo: "START\n    INITIALIZE library database tables\n    DISPLAY library menu\n    IF user selects BORROW THEN\n        CHECK member and book availability\n        IF valid THEN INSERT loan and UPDATE book status\n    ELSE IF user selects RETURN THEN\n        FIND active loan\n        MARK loan returned and UPDATE book status\n    ELSE IF user selects REPORT THEN\n        QUERY available and borrowed books\n    END IF\nEND",
      flow: "شروع → منوی کتابخانه → امانت، بازگشت یا گزارش → اعتبارسنجی → ثبت تراکنش → به‌روزرسانی وضعیت → پایان"
    },
    77: {
      title: "دریافت اطلاعات از وب با urllib",
      goal: "درخواست HTTP را ارسال می‌کنیم و پاسخ را با مدیریت خطا و محدودیت زمان دریافت می‌کنیم.",
      steps: ["نشانی معتبر و مجاز را مشخص کن.", "درخواست را با timeout ارسال کن.", "کد وضعیت و سرآیند پاسخ را بررسی کن.", "بدنه پاسخ را با encoding مناسب بخوان.", "خطاهای شبکه و پاسخ ناموفق را مدیریت کن."],
      pseudo: "START\n    BUILD request for approved URL\n    SEND request with timeout\n    TRY\n        RECEIVE HTTP response\n        CHECK status code and headers\n        READ response body\n        DECODE using declared encoding\n    EXCEPT network or HTTP error\n        REPORT failure safely\nEND",
      flow: "شروع → ساخت درخواست → ارسال با Timeout → دریافت پاسخ → بررسی وضعیت → خواندن بدنه یا مدیریت خطا → پایان"
    },
    78: {
      title: "مصرف API و اعتبارسنجی پاسخ",
      goal: "پاسخ API را داده قابل‌اعتماد فرض نمی‌کنیم؛ وضعیت HTTP و ساختار JSON را بررسی می‌کنیم.",
      steps: ["Endpoint و روش درخواست را مشخص کن.", "درخواست را با timeout بفرست.", "کد وضعیت را بررسی کن.", "JSON را تجزیه کن.", "وجود کلیدها و نوع مقدارها را اعتبارسنجی کن.", "در صورت خطا پیام کنترل‌شده نمایش بده."],
      pseudo: "START\n    SEND API request with timeout\n    CHECK HTTP status\n    IF status is unsuccessful THEN HANDLE error\n    PARSE JSON response\n    VALIDATE required fields and types\n    IF schema is valid THEN USE data\n    ELSE REJECT response\nEND",
      flow: "شروع → درخواست API → بررسی Status → تجزیه JSON → اعتبارسنجی Schema → استفاده یا رد پاسخ → پایان"
    },
    79: {
      title: "اجرای هم‌زمان با asyncio",
      goal: "برای عملیات انتظارمحور، Coroutineها را تعریف و با await به event loop واگذار می‌کنیم.",
      steps: ["تابع async تعریف کن.", "عملیات انتظارمحور را با await فراخوانی کن.", "چند Coroutine را آماده کن.", "با gather آن‌ها را هم‌زمان زمان‌بندی کن.", "خطا و لغو وظیفه‌ها را مدیریت کن."],
      pseudo: "START\n    DEFINE async task functions\n    CREATE coroutine objects\n    SCHEDULE coroutines on event loop\n    AWAIT gather of concurrent tasks\n    COLLECT results and handle exceptions\n    CLOSE event loop cleanly\nEND",
      flow: "شروع → تعریف Coroutine → ایجاد وظیفه‌ها → اجرای Event Loop → انتظار برای نتایج → مدیریت خطا → پایان"
    },
    80: {
      title: "تقسیم کار با Threading",
      goal: "برای چند عملیات انتظارمحور، Threadها را اجرا و پایان آن‌ها را با join هماهنگ می‌کنیم.",
      steps: ["کار انتظارمحور را در تابع قرار بده.", "Threadها را با هدف و آرگومان مشخص بساز.", "Threadها را start کن.", "با join منتظر پایانشان بمان.", "داده مشترک را با قفل مناسب محافظت کن."],
      pseudo: "START\n    DEFINE I/O-bound worker function\n    CREATE thread objects\n    START all required threads\n    WAIT for each thread using join\n    PROTECT shared mutable data with a lock\n    COLLECT final results\nEND",
      flow: "شروع → تعریف Worker → ساخت Threadها → Start → اجرای موازی → Join و هماهنگی → جمع‌آوری نتیجه → پایان"
    },
    81: {
      title: "محاسبات موازی با Multiprocessing",
      goal: "برای کارهای CPU-bound، کار را میان Processهای جدا تقسیم می‌کنیم و نتیجه‌ها را جمع می‌کنیم.",
      steps: ["مسئله را به بخش‌های مستقل تقسیم کن.", "تابع Worker را در سطح ماژول تعریف کن.", "در ویندوز نقطه ورود را زیر if __name__ == '__main__' قرار بده.", "کارها را به Process Pool بسپار.", "نتیجه‌ها را جمع و با اجرای ترتیبی مقایسه کن."],
      pseudo: "START\n    DIVIDE CPU-bound work into independent tasks\n    DEFINE worker function at module level\n    CREATE process pool\n    MAP tasks to worker processes\n    COLLECT results\n    COMPARE with sequential result\n    SHUT DOWN pool safely\nEND",
      flow: "شروع → تقسیم مسئله → تعریف Worker → ساخت Pool → اجرای Processها → جمع‌آوری نتایج → بستن Pool → پایان"
    },
    82: {
      title: "آماده‌سازی پروژه برای انتشار",
      goal: "پروژه را از تنظیمات محلی جدا، وابستگی‌ها را ثبت و اجرای تمیز آن را بررسی می‌کنیم.",
      steps: ["ساختار پوشه‌ها و نقطه ورود را مشخص کن.", "وابستگی‌ها را در فایل مناسب ثبت کن.", "تنظیمات را از محیط بخوان.", "راهنمای نصب و اجرا بنویس.", "محیط تازه بساز و پروژه را از ابتدا نصب و آزمایش کن."],
      pseudo: "START\n    ORGANIZE source and test directories\n    DECLARE project dependencies\n    MOVE environment-specific settings to environment variables\n    WRITE installation and usage instructions\n    CREATE clean virtual environment\n    INSTALL dependencies\n    RUN tests and startup checks\n    PACKAGE release\nEND",
      flow: "شروع → سازمان‌دهی ساختار → ثبت وابستگی‌ها → تنظیم محیط → نوشتن راهنما → نصب در محیط تازه → تست → آماده‌سازی انتشار → پایان"
    },

    83: {
      title: "پردازش داده با Pandas",
      goal: "یک DataFrame را بارگذاری، بررسی، پاک‌سازی و برای تحلیل آماده می‌کنیم.",
      steps: ["داده را از فایل CSV بخوان.", "با head و info ساختار و نوع ستون‌ها را بررسی کن.", "مقادیر خالی و تکراری را شناسایی کن.", "ستون‌ها را به نوع درست تبدیل کن.", "داده پاک‌شده را فیلتر و ذخیره کن."],
      pseudo: "START\n    LOAD dataset into a DataFrame\n    INSPECT rows, columns and data types\n    IDENTIFY missing and duplicate values\n    CLEAN or convert invalid fields\n    FILTER rows for the analysis task\n    SAVE cleaned dataset\nEND",
      flow: "شروع → بارگذاری داده → بررسی ساختار → یافتن داده ناقص و تکراری → پاک‌سازی → فیلتر → ذخیره → پایان"
    },
    84: {
      title: "ساخت نمودار با Matplotlib",
      goal: "داده را به محورهای مناسب وصل می‌کنیم و نموداری می‌سازیم که پیام داده را درست منتقل کند.",
      steps: ["سؤال تحلیلی را مشخص کن.", "داده‌های محور X و Y را آماده کن.", "نوع نمودار مناسب را انتخاب کن.", "عنوان، نام محور و واحد را اضافه کن.", "نمودار را بررسی و در صورت نیاز ذخیره کن."],
      pseudo: "START\n    DEFINE the question to visualize\n    PREPARE x and y data\n    SELECT suitable chart type\n    CREATE figure and axes\n    PLOT data\n    ADD title, labels and legend\n    REVIEW and SAVE figure\nEND",
      flow: "شروع → تعیین سؤال → آماده‌سازی داده → انتخاب نمودار → رسم → افزودن عنوان و برچسب → بررسی و ذخیره → پایان"
    },
    85: {
      title: "حل مسئله عددی با بردار و آمار",
      goal: "داده عددی را به شکل بردار نمایش می‌دهیم و معیارهای ساده آماری را برای توصیف آن محاسبه می‌کنیم.",
      steps: ["مقادیر عددی را جمع‌آوری کن.", "آن‌ها را به بردار یا آرایه تبدیل کن.", "میانگین و میانه را محاسبه کن.", "پراکندگی را با دامنه یا انحراف معیار بررسی کن.", "نتیجه را با توجه به واحد و مقیاس تفسیر کن."],
      pseudo: "START\n    COLLECT numeric observations\n    REPRESENT observations as a vector\n    CALCULATE mean and median\n    CALCULATE spread such as standard deviation\n    CHECK units and scale\n    INTERPRET statistics in context\nEND",
      flow: "شروع → جمع‌آوری اعداد → ساخت بردار → محاسبه میانگین و میانه → محاسبه پراکندگی → تفسیر → پایان"
    },
    86: {
      title: "تشخیص نوع مسئله هوش مصنوعی",
      goal: "پیش از انتخاب روش، نوع مسئله و داده مورد نیاز را مشخص می‌کنیم و AI، ML و DL را از هم تفکیک می‌کنیم.",
      steps: ["مسئله واقعی را با یک جمله تعریف کن.", "مشخص کن آیا به قانون‌های دستی، یادگیری از داده یا شبکه عصبی نیاز است.", "ورودی و خروجی مورد انتظار را تعیین کن.", "داده و معیار ارزیابی را مشخص کن.", "محدودیت‌ها و خطرهای خطا را بررسی کن."],
      pseudo: "START\n    DEFINE the real-world problem\n    IDENTIFY expected inputs and outputs\n    IF explicit rules solve the task THEN consider rule-based AI\n    ELSE IF patterns can be learned from data THEN consider ML\n    ELSE IF large-scale representation learning is needed THEN consider DL\n    DEFINE evaluation metric and limitations\nEND",
      flow: "شروع → تعریف مسئله → تعیین ورودی و خروجی → قانون‌محور؟ یادگیری از داده؟ شبکه عصبی؟ → انتخاب رویکرد → تعیین معیار و محدودیت → پایان"
    },
    89: {
      title: "جریان پروژه دفتر نمرات",
      goal: "ثبت شاگرد، افزودن نمره و محاسبه گزارش باید از اعتبارسنجی عبور کند و پس از هر تغییر ذخیره شود.",
      steps: ["اطلاعات شاگردان را از JSON بارگذاری کن.", "منوی ثبت، جست‌وجو، افزودن نمره و گزارش را نمایش بده.", "شناسه و نمره را اعتبارسنجی کن.", "عملیات انتخاب‌شده را انجام بده.", "پس از تغییر موفق، فایل را ذخیره کن.", "گزارش میانگین را فقط از نمره‌های معتبر بساز."],
      pseudo: "START\n    LOAD student records\n    DISPLAY gradebook menu\n    GET and validate user choice\n    IF ADD STUDENT THEN validate and store student\n    ELSE IF ADD SCORE THEN validate score and update student\n    ELSE IF REPORT THEN calculate averages and summaries\n    SAVE changes after successful update\n    REPEAT until EXIT\nEND",
      flow: "شروع → بارگذاری شاگردان → منو → انتخاب عملیات → اعتبارسنجی → ثبت یا گزارش → ذخیره تغییرات → خروج؟ → پایان"
    },
    90: {
      title: "جریان پروژه مدیریت هزینه",
      goal: "هزینه‌ها را با مبلغ، تاریخ و دسته‌بندی ثبت می‌کنیم و گزارش‌ها را از داده‌های معتبر می‌سازیم.",
      steps: ["فهرست هزینه‌ها را بارگذاری کن.", "مبلغ، تاریخ و دسته‌بندی را دریافت کن.", "مبلغ و تاریخ را اعتبارسنجی کن.", "رکورد معتبر را ثبت کن.", "مجموع هزینه را بر اساس بازه یا دسته محاسبه کن.", "گزارش را نمایش بده و داده‌ها را ذخیره کن."],
      pseudo: "START\n    LOAD expense records\n    GET expense amount, date and category\n    VALIDATE amount and date\n    IF valid THEN ADD expense record\n    CALCULATE totals by category or period\n    DISPLAY summary\n    SAVE records\nEND",
      flow: "شروع → بارگذاری هزینه‌ها → دریافت ورودی → اعتبارسنجی → ثبت رکورد → محاسبه مجموع‌ها → نمایش و ذخیره گزارش → پایان"
    },
    91: {
      title: "جریان پروژه تحلیل داده",
      goal: "تحلیل را از پرسش روشن شروع می‌کنیم، سپس داده را پاک‌سازی و نتیجه را با نمودار و معیار پشتیبانی می‌کنیم.",
      steps: ["پرسش تحلیلی را تعریف کن.", "داده را بارگذاری و ساختار آن را بررسی کن.", "مقادیر ناقص، تکراری و غیرعادی را بررسی کن.", "معیارهای آماری مرتبط را محاسبه کن.", "نمودار مناسب بساز.", "نتیجه و محدودیت تحلیل را بنویس."],
      pseudo: "START\n    DEFINE analysis question\n    LOAD dataset\n    INSPECT schema and data quality\n    CLEAN missing, duplicate and invalid values\n    CALCULATE relevant statistics\n    CREATE visualizations\n    WRITE findings and limitations\nEND",
      flow: "شروع → پرسش → بارگذاری → بررسی کیفیت → پاک‌سازی → تحلیل آماری → نمودار → نتیجه‌گیری و محدودیت → پایان"
    },
    92: {
      title: "فرآیند بازبینی کد",
      goal: "بازبینی را بر اساس رفتار، خوانایی، تست، امنیت و نگهداشت انجام می‌دهیم؛ نه سلیقه شخصی.",
      steps: ["هدف تغییر و نیازمندی را بخوان.", "تغییرات را در قطعه‌های کوچک بررسی کن.", "منطق، نام‌گذاری و مدیریت خطا را ارزیابی کن.", "تست‌ها و حالت‌های مرزی را بررسی کن.", "ریسک امنیتی و افشای اطلاعات را بررسی کن.", "بازخورد دقیق و قابل اجرا بنویس."],
      pseudo: "START\n    READ change description and requirements\n    INSPECT changed files and logic\n    CHECK readability and maintainability\n    REVIEW tests and edge cases\n    CHECK security and data handling\n    RECORD actionable findings with severity\n    APPROVE or REQUEST changes\nEND",
      flow: "شروع → خواندن هدف تغییر → بررسی منطق → بررسی خوانایی و تست → بررسی امنیت → ثبت یافته‌ها → تأیید یا درخواست اصلاح → پایان"
    },
    93: {
      title: "بازبینی امنیتی ورودی و اطلاعات",
      goal: "ورودی را نامطمئن فرض می‌کنیم، آن را اعتبارسنجی می‌کنیم و از روش‌های امن برای ذخیره و نمایش داده استفاده می‌کنیم.",
      steps: ["منابع ورودی را شناسایی کن.", "نوع، طول و محدوده ورودی را بررسی کن.", "برای SQL از پرس‌وجوی پارامتری استفاده کن.", "اطلاعات محرمانه را در کد یا Log قرار نده.", "خطاها را بدون افشای جزئیات حساس مدیریت کن.", "آزمون ورودی نامعتبر و مرزی انجام بده."],
      pseudo: "START\n    IDENTIFY all untrusted input sources\n    VALIDATE type, length and allowed range\n    USE parameterized database queries\n    PROTECT secrets and sensitive records\n    HANDLE errors without leaking private details\n    TEST invalid and boundary inputs\nEND",
      flow: "شروع → شناسایی ورودی → اعتبارسنجی → استفاده از Query پارامتری → حفاظت از اطلاعات → مدیریت امن خطا → تست → پایان"
    },
    95: {
      title: "انتخاب مسیر پس از یادگیری Python",
      goal: "مسیر بعدی را بر اساس علاقه، پیش‌نیازها و پروژه قابل اجرا انتخاب می‌کنیم؛ نه فقط نام پرطرفدار یک حوزه.",
      steps: ["مهارت‌های پایه Python را با پروژه بسنج.", "علاقه و مسئله‌ای را که می‌خواهی حل کنی مشخص کن.", "پیش‌نیازهای مسیر را فهرست کن.", "یک پروژه کوچک و قابل تکمیل انتخاب کن.", "نتیجه را ارزیابی و مسیر را اصلاح کن."],
      pseudo: "START\n    ASSESS Python fundamentals with a practical project\n    IDENTIFY interests and problem domain\n    LIST prerequisites for candidate paths\n    SELECT one focused learning path\n    BUILD a small portfolio project\n    REVIEW progress and adjust next steps\nEND",
      flow: "شروع → ارزیابی Python → شناسایی علاقه → بررسی پیش‌نیازها → انتخاب مسیر → ساخت پروژه → ارزیابی و اصلاح مسیر → پایان"
    }
  };

  const projectFocus = {
    1: "کارت معرفی باید اطلاعات ثابت را خوانا چاپ کند؛ راهنمای شروع باید مراحل را با ترتیب درست نمایش دهد.",
    2: "نسخه Python، مسیر فایل و پوشه کاری را بررسی کن؛ اجرای فایل را از ترمینال و دکمه Run مقایسه کن.",
    3: "کد را با تورفتگی درست، نام‌گذاری دقیق و ترتیب دستورها آزمایش کن؛ یک خطای نحوی عمدی را شناسایی و اصلاح کن.",
    4: "تغییر مقدار متغیر، نام‌های معتبر و محاسبه فاکتور را با چند مقدار متفاوت آزمایش کن.",
    5: "نوع داده هر مقدار را با type() بررسی کن و تفاوت عدد صحیح، اعشاری، متن و Boolean را در خروجی نشان بده.",
    6: "ورودی عددی معتبر، ورودی خالی، متن غیرعددی و تعداد صفر را بررسی کن؛ خطای تبدیل نباید برنامه را بی‌دلیل متوقف کند.",
    7: "تبدیل int، float، str و bool را با مقدارهای معتبر و نامعتبر آزمایش کن؛ نتیجه تبدیل را پیش‌بینی و سپس مقایسه کن.",
    8: "هر چهار عمل اصلی، تقسیم، باقیمانده و توان را آزمایش کن؛ تقسیم بر صفر باید مدیریت شود.",
    9: "مقادیر برابر، کوچک‌تر و بزرگ‌تر و نیز شرط‌های ترکیبی and/or را بررسی کن.",
    10: "هر شاخه if/elif/else را با ورودی‌ای فعال کن که همان شاخه را اجرا کند؛ حالت مرزی شرط را هم بیازمای.",
    11: "حلقه را با فهرست خالی، یک عضو و چند عضو اجرا کن و مطمئن شو شمارنده یا شرط پایان درست است.",
    12: "فهرست خالی، عضو نخست و آخر، مقدار تکراری و جست‌وجوی مقدار ناموجود را آزمایش کن.",
    13: "Tuple تک‌عضوی، Set خالی، عضو تکراری و تفاوت ترتیب و یکتایی را بررسی کن.",
    14: "کلید موجود، کلید ناموجود، افزودن، تغییر و حذف مقدار را آزمایش کن؛ دسترسی امن با get() را بررسی کن.",
    15: "رشته خالی، فاصله‌های ابتدا و انتها، حروف بزرگ و کوچک، و متن دارای چند واژه را آزمایش کن.",
    16: "شرطی را آزمایش کن که از ابتدا نادرست است و شرطی که پس از چند دور نادرست می‌شود؛ حلقه بی‌پایان نساز.",
    17: "پیمایش فهرست خالی و غیرخالی، رشته و دنباله عددی را مقایسه کن و تعداد دورها را ثبت کن.",
    18: "range با یک، دو و سه آرگومان، گام مثبت و منفی و حالت start برابر یا بزرگ‌تر از stop را بررسی کن.",
    19: "حالت پیدا شدن و پیدا نشدن هدف را بیازمای و بررسی کن break و continue کدام بخش تکرار را متوقف یا رد می‌کنند.",
    20: "خروجی جدول را برای یک ردیف، چند ردیف و مقدار مرزی بررسی کن؛ ترتیب حلقه بیرونی و درونی را توضیح بده.",
    21: "متن دارای فاصله‌های اضافی، خط جدید، نشانه‌گذاری و متن خالی را پردازش کن؛ شمارش واژه‌ها را دستی کنترل کن.",
    22: "برش از ابتدا، انتها، اندیس منفی، گام مثبت و گام منفی را با رشته کوتاه و بلند آزمایش کن.",
    23: "متن دارای حروف بزرگ، فاصله، عبارت ناموجود و عبارت تکراری را برای متدهای جست‌وجو و پاک‌سازی بیازمای.",
    24: "رسید را با عدد صحیح و اعشاری، صفر و مقدار بزرگ بساز؛ دقت اعشار و خوانایی قالب‌بندی را بررسی کن.",
    25: "تحلیل‌گر متن را با متن خالی، یک واژه، واژه تکراری و علایم نگارشی آزمایش کن.",
    26: "افزودن، جست‌وجو، ویرایش و حذف را با فهرست خالی و داده تکراری آزمایش کن؛ ترتیب داده‌ها را بررسی کن.",
    27: "append، extend، insert، remove و pop را با فهرست کوچک آزمایش کن؛ حذف مقدار ناموجود را مدیریت کن.",
    28: "sort و sorted را مقایسه کن؛ فهرست اصلی، نسخه کپی، ترتیب صعودی و نزولی را بررسی کن.",
    29: "اعضای مشترک و متفاوت دو مجموعه را بسنج؛ داده تکراری را وارد کن و نتیجه یکتاسازی را بررسی کن.",
    30: "کلید موجود و ناموجود، مقدار صفر، تغییر مقدار و حذف کلید را در دفتر نمرات یا فهرست کتابخانه آزمایش کن.",
    31: "برای داده مرتب، داده یکتا، داده قابل تغییر و داده کلید-مقدار ساختار مناسب انتخاب کن و دلیل انتخاب را بنویس.",
    32: "تابع را چند بار با ورودی‌های متفاوت صدا بزن؛ مطمئن شو تعریف تابع با اجرای تابع اشتباه نشده است.",
    33: "تابع را با آرگومان‌های موقعیتی و کلیدی فراخوانی کن؛ تعداد آرگومان کم و زیاد را آزمایش کن.",
    34: "مقدار return را در متغیر ذخیره کن؛ تفاوت تابع دارای return و تابعی که فقط print می‌کند را بررسی کن.",
    35: "تابع را یک‌بار بدون آرگومان اختیاری و یک‌بار با آرگومان کلیدی اجرا کن؛ ترتیب پارامترها را بررسی کن.",
    36: "متغیر محلی و سراسری را مقایسه کن؛ تابع را با پارامتر اجرا کن و نتیجه را با return بیرون ببر.",
    37: "هر تابع را جداگانه آزمایش کن؛ ورودی نامعتبر، مقدار مرزی و تابعی که فقط یک مسئولیت دارد را بررسی کن.",
    38: "برای مسئله، الگوریتم را پیش از کدنویسی بنویس؛ هر مرحله شبه‌کد را با یک خط برنامه و یک گام فلوچارت تطبیق بده.",
    39: "جست‌وجو را با هدف در ابتدا، وسط، انتها و هدف ناموجود آزمایش کن؛ فهرست خالی را نیز بررسی کن.",
    40: "شمارش و مجموع را با صفر عضو، یک عضو، چند عضو و عددهای منفی آزمایش کن؛ مقدار نهایی را دستی محاسبه کن.",
    41: "ماژول را از فایل اصلی import کن؛ نام فایل هم‌نام با کتابخانه استاندارد انتخاب نکن و اجرای مستقیم و import را مقایسه کن.",
    42: "ابزار کتابخانه استاندارد را با ورودی معمولی و مرزی اجرا کن؛ خروجی و نوع داده بازگشتی را بررسی کن."
  };

  const projectBlueprints = {
    6: [
      {
        name: "فرم ساده ثبت کتاب",
        purpose: "دریافت چند ورودی از کاربر و تبدیل برنامه از حالت اطلاعات ثابت به تعامل واقعی.",
        inputs: "نام کتاب، نام نویسنده و تعداد نسخه؛ هر سه با input() دریافت می‌شوند.",
        outputs: "خلاصه ثبت کتاب با نمایش هر مقدار در عنوان جداگانه.",
        tasks: ["برای هر ورودی یک prompt روشن و به زبان قابل فهم بنویس.", "هر ورودی را در متغیر جداگانه ذخیره کن.", "اطلاعات را با برچسب چاپ کن.", "بررسی کن که ورودی‌ها به ترتیب درست دریافت شوند."],
        tests: ["ورودی عادی با سه مقدار متفاوت.", "نام دارای چند واژه و فاصله.", "ورودی خالی؛ برنامه باید دست‌کم آن را بدون خطای ناخواسته نمایش دهد یا پیام راهنما بدهد."]
      },
      {
        name: "جمع‌آوری مشخصات سفارش",
        purpose: "تمرین دریافت داده‌های چندمرحله‌ای و ساخت یک خلاصه سفارش.",
        inputs: "نام مشتری، نام محصول و یادداشت کوتاه؛ تعداد و قیمت در این نسخه متنی باقی می‌مانند.",
        outputs: "خلاصه سفارش با همه اطلاعاتی که کاربر وارد کرده است.",
        tasks: ["ترتیب سؤال‌ها را روی کاغذ تعیین کن.", "برای هر سؤال از input() استفاده کن.", "داده‌ها را بدون تبدیل غیرضروری ذخیره کن.", "در پایان یک خلاصه مرتب چاپ کن."],
        tests: ["متن فارسی و انگلیسی در ورودی پذیرفته شود.", "یادداشت چندکلمه‌ای کامل باقی بماند.", "اگر یک ورودی خالی بود، مشخص باشد کدام بخش خالی مانده است."]
      }
    ],
    7: [
      {
        name: "محاسبه سن تقریبی",
        purpose: "تبدیل ورودی متنی به عدد صحیح و استفاده از آن در محاسبه.",
        inputs: "سال تولد به‌صورت متن که پس از دریافت به int تبدیل می‌شود.",
        outputs: "سن تقریبی بر اساس سال جاری که در برنامه به‌عنوان مقدار ثابت تعیین شده است.",
        tasks: ["سال جاری را مشخص کن.", "سال تولد را با input دریافت کن.", "تبدیل را در try/except ValueError قرار بده.", "پس از تبدیل، سن تقریبی را محاسبه و چاپ کن."],
        tests: ["سال تولد عددی معتبر.", "ورودی حروفی یا خالی که باید پیام خطای قابل فهم بدهد.", "سال تولد بزرگ‌تر از سال جاری که نباید سن منفی را بی‌توضیح نمایش دهد."]
      },
      {
        name: "تبدیل واحد اندازه‌گیری",
        purpose: "تمرین تبدیل رشته ورودی به float و محاسبه با مقدار اعشاری.",
        inputs: "مقدار کیلومتر به شکل متن که به float تبدیل می‌شود.",
        outputs: "مقدار معادل بر حسب متر با توضیح واحد.",
        tasks: ["مقدار را با input دریافت کن.", "با float آن را تبدیل کن.", "مقدار متر را با ضریب ۱۰۰۰ محاسبه کن.", "نتیجه را با واحد مناسب چاپ کن."],
        tests: ["عدد صحیح مانند 2.", "عدد اعشاری مانند 1.5.", "متن نامعتبر و مقدار منفی که باید مدیریت یا رد شود."]
      }
    ],
    8: [
      {
        name: "ماشین‌حساب چهارعمل اصلی",
        purpose: "کاربرد عملگرهای ریاضی و نگهداری هر نتیجه در متغیر مستقل.",
        inputs: "دو مقدار عددی که در این مرحله می‌توانند ثابت باشند.",
        outputs: "نتیجه جمع، تفریق، ضرب و تقسیم؛ برای تقسیم، حالت مخرج صفر باید مدیریت شود.",
        tasks: ["دو عدد تعریف کن.", "چهار عمل اصلی را جداگانه محاسبه کن.", "نتیجه‌ها را با عنوان روشن چاپ کن.", "برای تقسیم پیش از انجام عملیات مخرج را بررسی کن."],
        tests: ["دو عدد مثبت.", "عددهای منفی و صفر.", "مخرج صفر؛ برنامه نباید با ZeroDivisionError متوقف شود."]
      },
      {
        name: "محاسبه قیمت خرید",
        purpose: "ترکیب ضرب، جمع و باقیمانده برای محاسبات روزمره.",
        inputs: "قیمت واحد و تعداد چند قلم کالا.",
        outputs: "قیمت هر قلم و مجموع کل؛ می‌توانی باقیمانده تقسیم را برای یک مثال جداگانه نشان بدهی.",
        tasks: ["قیمت و تعداد هر قلم را در متغیر ذخیره کن.", "قیمت هر قلم را با ضرب محاسبه کن.", "مجموع را با جمع نتیجه‌ها به دست بیاور.", "از // و % در یک نمونه مستقل برای توضیح تقسیم صحیح و باقیمانده استفاده کن."],
        tests: ["تعداد یک و چند واحد.", "قیمت اعشاری.", "تعداد صفر یا مقدار منفی؛ رفتار برنامه را مشخص و کنترل کن."]
      }
    ],
    9: [
      {
        name: "بررسی شرایط قبولی",
        purpose: "استفاده از عملگرهای مقایسه و منطقی برای ارزیابی چند شرط هم‌زمان.",
        inputs: "نمره دانشجو و حداقل نمره قبولی.",
        outputs: "نتیجه مقایسه و پیام روشن درباره برقرار بودن شرط قبولی.",
        tasks: ["نمره و حد نصاب را تعریف کن.", "با >= مقایسه را انجام بده.", "شرط حضور یا تکمیل تمرین را به‌عنوان شرط دوم اضافه کن.", "با and نتیجه نهایی را بساز."],
        tests: ["نمره دقیقاً برابر حد نصاب.", "نمره کمتر و بیشتر از حد نصاب.", "شرط اول درست و شرط دوم نادرست؛ نتیجه ترکیبی باید درست محاسبه شود."]
      },
      {
        name: "ارزیابی دسترسی به کتابخانه",
        purpose: "تمرین ترکیب شرط‌ها با and، or و not در یک مسئله قابل فهم.",
        inputs: "وضعیت عضویت و وضعیت فعال بودن حساب به شکل Boolean.",
        outputs: "نتیجه اینکه کاربر اجازه ثبت امانت دارد یا نه.",
        tasks: ["دو مقدار Boolean تعریف کن.", "شرط دسترسی را با and بنویس.", "یک شرط جایگزین با or را در نمونه جدا بررسی کن.", "اثر not را روی یک مقدار بولی نشان بده."],
        tests: ["هر دو شرط عضویت و فعال بودن درست.", "فقط یکی از دو شرط درست.", "هر دو شرط نادرست؛ نتیجه باید مطابق قانون تعریف‌شده باشد."]
      }
    ],
    10: [
      {
        name: "تعیین سطح نمره",
        purpose: "ساخت تصمیم چندشاخه با if، elif و else.",
        inputs: "نمره عددی دانشجو.",
        outputs: "سطح نمره بر اساس محدوده‌هایی که پیش از نوشتن کد تعریف می‌کنی.",
        tasks: ["محدوده‌ها را به‌صورت جدول مشخص کن.", "شرط‌ها را از محدوده بالاتر به پایین‌تر مرتب کن.", "برای مقدار خارج از محدوده پیام مناسب بساز.", "هر شاخه را با یک ورودی جدا اجرا کن."],
        tests: ["مقدار دقیق مرز بین دو سطح.", "کمترین و بیشترین مقدار مجاز.", "مقدار منفی یا بالاتر از سقف نمره که باید رد شود."]
      },
      {
        name: "محاسبه تخفیف سفارش",
        purpose: "تصمیم‌گیری بر اساس مبلغ خرید و نمایش نتیجه مناسب برای هر حالت.",
        inputs: "مبلغ خرید به‌صورت عددی؛ محدوده تخفیف‌ها را خودت تعریف و در گزارش ذکر کن.",
        outputs: "درصد تخفیف انتخاب‌شده و مبلغ نهایی پس از تخفیف.",
        tasks: ["قواعد تخفیف را پیش از کدنویسی بنویس.", "با if/elif/else سطح تخفیف را تعیین کن.", "مقدار تخفیف و مبلغ نهایی را محاسبه کن.", "ورودی نامعتبر را خارج از محدوده مجاز مدیریت کن."],
        tests: ["مبلغ کمتر از اولین حد.", "مبلغ دقیقاً برابر هر آستانه.", "مبلغ منفی یا صفر؛ نتیجه باید مطابق قانون تعریف‌شده باشد."]
      }
    ],
    1: [
      {
        name: "کارت معرفی شخصی در ترمینال",
        purpose: "ساخت نخستین برنامه‌ای که اطلاعات را با ترتیب منظم نمایش می‌دهد و نشان می‌دهد یک برنامه از دستورهای کوچک تشکیل می‌شود.",
        inputs: "در نسخه نخست هیچ ورودی از کاربر نمی‌گیری؛ نام نمایشی، رشته تحصیلی، علاقه‌مندی و هدف یادگیری را به‌عنوان داده‌های ثابت تعریف کن.",
        outputs: "یک کارت متنی مرتب با عنوان، نام، رشته، علاقه‌مندی و هدف؛ هر بخش باید در خط مناسب چاپ شود.",
        tasks: ["ابتدا خروجی نهایی را روی کاغذ طراحی کن.", "برای هر بخش یک دستور print بنویس و عنوان‌ها را از مقدارها جدا کن.", "بین بخش‌ها خط خالی یا جداکننده بگذار تا کارت خوانا باشد.", "برنامه را اجرا کن و ترتیب و املای همه عنوان‌ها را بررسی کن."],
        tests: ["اجرای عادی: همه بخش‌ها با ترتیب درست دیده شوند.", "آزمون تغییر: یکی از مقدارهای ثابت را عوض کن و دوباره اجرا کن.", "آزمون خوانایی: خروجی نباید به‌هم‌چسبیده یا دارای عنوان گم‌شده باشد."]
      },
      {
        name: "رسید ساده کتابخانه",
        purpose: "تمرین تبدیل یک نیاز روزمره به خروجی ساختارمند و قابل خواندن.",
        inputs: "نام کتاب، تعداد نسخه و قیمت هر نسخه را در نسخه ابتدایی به‌صورت مقدارهای ثابت در برنامه قرار بده؛ محاسبه قیمت کل در درس‌های بعدی توسعه می‌یابد.",
        outputs: "رسیدی شامل نام کتاب، تعداد، قیمت واحد و یک خط جمع‌بندی؛ در این مرحله جمع‌بندی می‌تواند توضیحی باشد، نه محاسبه‌شده.",
        tasks: ["فیلدهای رسید را فهرست کن.", "برای هر فیلد یک مقدار نمونه تعیین کن.", "با print هر فیلد را در خط جداگانه نمایش بده.", "عنوان رسید و خط پایان اضافه کن."],
        tests: ["رسید با یک کتاب باید کامل چاپ شود.", "با تغییر نام کتاب، خروجی باید نام تازه را نشان دهد.", "هیچ فیلد مهمی مانند تعداد یا قیمت واحد نباید از رسید حذف شده باشد."]
      }
    ],
    2: [
      {
        name: "گزارش بررسی محیط Python",
        purpose: "یاد بگیری پیش از برنامه‌نویسی، محیط اجرا و ابزارها را بررسی و نتیجه را مستند کنی.",
        inputs: "نسخه Python نصب‌شده، نام ویرایشگر، مسیر پوشه پروژه و روش اجرای فایل را از سیستم خودت ثبت کن.",
        outputs: "یک فایل متنی با عنوان گزارش محیط، وضعیت نصب، نسخه، مسیر پروژه و نتیجه اجرای آزمایشی.",
        tasks: ["یک پوشه جداگانه برای پروژه بساز.", "فایل check_environment.py بساز و یک پیام آزمایشی در آن قرار بده.", "فایل را از ترمینال اجرا کن و خروجی را ثبت کن.", "گزارش متنی را با اطلاعات واقعی سیستم تکمیل کن."],
        tests: ["فایل از پوشه درست اجرا شود.", "گزارش مسیر و نسخه را با اطلاعات واقعی اشتباه نگیرد.", "اگر فرمان python شناخته نشد، نتیجه خطا را ثبت کن و مسیر جایگزین مناسب سیستم خودت را بررسی کن."]
      },
      {
        name: "پرونده خوشامدگویی پروژه",
        purpose: "تمرین ساختار پوشه و فایل و اجرای یک برنامه مستقل از محل ویرایش کد.",
        inputs: "نام پروژه و یک پیام خوشامدگویی که در فایل پایتون تعریف می‌شود.",
        outputs: "پیام خوشامدگویی در ترمینال و یک فایل README.txt با توضیح هدف پروژه.",
        tasks: ["پوشه welcome_project را بساز.", "داخل آن فایل main.py و README.txt ایجاد کن.", "کد پیام را در main.py بنویس.", "برنامه را با مسیر پوشه پروژه از ترمینال اجرا کن و ساختار پوشه را بررسی کن."],
        tests: ["main.py بدون باز کردن دکمه Run و از ترمینال اجرا شود.", "README.txt در پوشه درست قرار داشته باشد.", "نام فایل و پوشه با حروف و فاصله‌های ناخواسته اشتباه نشده باشد."]
      }
    ],
    3: [
      {
        name: "گزارش روزانه مطالعه",
        purpose: "ساخت خروجی چندبخشی با print و کنترل فاصله‌ها و خطوط.",
        inputs: "عنوان روز، نام مضمون، مدت مطالعه و یک یادداشت کوتاه؛ فعلاً مقدارها ثابت باشند.",
        outputs: "گزارشی خوانا با سرعنوان، جزئیات مطالعه و خط پایان.",
        tasks: ["طرح خروجی را مشخص کن.", "یک print برای عنوان و printهای جدا برای جزئیات بنویس.", "از sep یا end فقط در جایی استفاده کن که تفاوت خروجی را بهتر نشان دهد.", "برای بخش‌های مهم کامنت کوتاه اضافه کن."],
        tests: ["همه اطلاعات باید در خروجی حاضر باشند.", "متن چندکلمه‌ای باید کامل و بدون حذف فاصله چاپ شود.", "با تغییر مقدار زمان مطالعه، خروجی جدید باید دیده شود."]
      },
      {
        name: "جدول محاسبه نمایشی",
        purpose: "تمرین نمایش چند مقدار در قالب سطرهای مرتب؛ تمرکز بر خروجی است، نه محاسبه پیچیده.",
        inputs: "نام یک کالا و سه مقدار نمونه که در برنامه تعریف می‌کنی.",
        outputs: "جدولی متنی با عنوان ستون‌ها و سه سطر داده.",
        tasks: ["ستون‌های جدول را تعیین کن.", "سرستون‌ها را با یک دستور print نمایش بده.", "هر ردیف را در خط جدا چاپ کن.", "از sep برای جداکننده یکسان استفاده کن و خروجی را مرتب ساز."],
        tests: ["جدول باید دقیقاً سه ردیف داده داشته باشد.", "ستون‌ها با جداکننده واضح از هم جدا شوند.", "متن خالی یا مقدار صفر نیز باید بدون خراب شدن ساختار نمایش داده شود."]
      }
    ],
    4: [
      {
        name: "کارت مشخصات دانشجو",
        purpose: "استفاده از متغیرها برای نگهداری داده و تولید خروجی قابل تغییر.",
        inputs: "نام، شماره دانشجویی آزمایشی، رشته و نام سمستر؛ هرکدام در متغیر جداگانه.",
        outputs: "کارت مشخصات که مقدارها از متغیرها خوانده شده باشند، نه اینکه همه در متن ثابت چاپ شوند.",
        tasks: ["برای هر مشخصه نام متغیر معنادار انتخاب کن.", "مقدار اولیه را با = تعیین کن.", "متغیرها را در print استفاده کن.", "یکی از مقدارها را تغییر بده و بررسی کن که خروجی نیز تغییر می‌کند."],
        tests: ["همه متغیرها مقداردهی شده باشند.", "تغییر مقدار نام یا رشته در خروجی منعکس شود.", "نام متغیر با عدد شروع نشود و از کلمه رزروشده Python استفاده نکند."]
      },
      {
        name: "محاسبه نمره نهایی مقدماتی",
        purpose: "مدیریت چند مقدار عددی و ساخت یک نتیجه با استفاده از متغیرها.",
        inputs: "نمره سه آزمون به‌عنوان مقدارهای عددی ثابت؛ محدوده نمره‌ها را از ابتدا مشخص کن.",
        outputs: "نمایش هر نمره و یک مقدار نهایی؛ در این مرحله می‌توانی مجموع نمره‌ها را محاسبه کنی و میانگین را پس از یادگیری عملگرها توسعه بدهی.",
        tasks: ["متغیر جدا برای هر نمره بساز.", "مجموع را در متغیر total ذخیره کن.", "نتیجه را با عنوان روشن چاپ کن.", "کد را طوری بنویس که تغییر هر نمره، نتیجه مجموع را تغییر بدهد."],
        tests: ["سه نمره معمولی مجموع درست بدهند.", "صفر به‌عنوان یک نمره باعث خطا نشود.", "مقدار نمره‌ها را بررسی کن تا خارج از محدوده تعریف‌شده نباشند."]
      }
    ],
    5: [
      {
        name: "نمایش مشخصات و وضعیت یادگیری",
        purpose: "تشخیص تفاوت متن، عدد صحیح، عدد اعشاری و مقدار بولی در یک برنامه کوچک.",
        inputs: "نام دانشجو (str)، تعداد درس‌ها (int)، ساعت مطالعه (float) و وضعیت تکمیل تمرین (bool).",
        outputs: "مقدار هر داده همراه با نوع آن که با type() بررسی شده است.",
        tasks: ["چهار متغیر با نوع‌های خواسته‌شده تعریف کن.", "نوع هر متغیر را با type() دریافت کن.", "مقدار و نوع را با برچسب جداگانه چاپ کن.", "یک مقدار را عمداً به نوع دیگری تبدیل و تفاوت را مشاهده کن."],
        tests: ["نام باید str باشد.", "تعداد درس‌ها باید int و ساعت مطالعه باید float باشد.", "وضعیت تمرین باید True یا False باشد، نه متن 'True'."]
      },
      {
        name: "ماشین‌حساب ساده با توجه به نوع داده",
        purpose: "جلوگیری از اشتباه رایج میان عدد و متن و انتخاب نوع مناسب برای هر عملیات.",
        inputs: "دو عدد آزمایشی؛ یکی می‌تواند صحیح و دیگری اعشاری باشد. نام عملیات را نیز در قالب متن ثبت کن.",
        outputs: "نتیجه محاسبه همراه با نوع داده نتیجه و یک پیام توضیحی.",
        tasks: ["دو متغیر عددی تعریف کن.", "نوع هر دو مقدار را بررسی کن.", "جمع و ضرب را انجام بده و نتیجه‌ها را جدا ذخیره کن.", "یک مقدار عددی را به str تبدیل کن و نشان بده که متن با عدد در جمع رفتار متفاوت دارد."],
        tests: ["جمع int و float باید نتیجه عددی مناسب بدهد.", "چسباندن دو متن با + با جمع عددی اشتباه نشود.", "نتیجه و نوع آن با type() بررسی شود."]
      }
    ]
  };

  Object.assign(projectBlueprints, {
  "11": [
    {
      "name": "شمارنده روزهای مطالعه",
      "purpose": "تمرین while و به‌روزرسانی شمارنده.",
      "inputs": "تعداد روزها؛ عدد ثابت مانند ۵.",
      "outputs": "شماره روزها از ۱ تا مقدار تعیین‌شده.",
      "tasks": [
        "شمارنده را از ۱ آغاز کن.",
        "تا رسیدن شمارنده به حد، روز را چاپ کن.",
        "در هر دور یک واحد افزایش بده.",
        "پس از حلقه پیام پایان بده."
      ],
      "tests": [
        "مقدار ۱ فقط یک روز چاپ کند.",
        "مقدار ۵ پنج روز چاپ کند.",
        "مقدار صفر حلقه بی‌نهایت نسازد."
      ]
    },
    {
      "name": "منوی تکرارشونده کتابخانه",
      "purpose": "نمایش منو تا انتخاب گزینه خروج.",
      "inputs": "انتخاب متنی کاربر.",
      "outputs": "پاسخ متناسب با انتخاب و خروج کنترل‌شده.",
      "tasks": [
        "متغیر انتخاب را بساز.",
        "با while تا گزینه خروج تکرار کن.",
        "در هر دور منو و ورودی تازه بگیر.",
        "برای گزینه ناشناخته راهنما بده."
      ],
      "tests": [
        "خروج حلقه را متوقف کند.",
        "گزینه معتبر پاسخ درست بدهد.",
        "گزینه ناشناخته برنامه را خراب نکند."
      ]
    }
  ],
  "12": [
    {
      "name": "فهرست کتاب‌های مورد علاقه",
      "purpose": "ساخت list و دسترسی با اندیس.",
      "inputs": "پنج عنوان کتاب.",
      "outputs": "فهرست کامل، عضو نخست و آخر.",
      "tasks": [
        "یک list بساز.",
        "کل فهرست را چاپ کن.",
        "اندیس صفر و منفی یک را بخوان.",
        "تعداد را با len بررسی کن."
      ],
      "tests": [
        "فهرست پنج عضو داشته باشد.",
        "اندیس صفر عضو اول را بدهد.",
        "اندیس منفی یک آخرین عضو را بدهد."
      ]
    },
    {
      "name": "گزارش نمره‌های مضمون",
      "purpose": "گزارش‌گیری از داده‌های عددی در list.",
      "inputs": "فهرست نمره‌های ۰ تا ۱۰۰.",
      "outputs": "تعداد، نخستین، آخرین و مجموع نمره‌ها.",
      "tasks": [
        "نمره‌ها را در list قرار بده.",
        "تعداد را با len بگیر.",
        "مجموع را با sum محاسبه کن.",
        "عضوهای ابتدا و انتها را چاپ کن."
      ],
      "tests": [
        "مجموع درست باشد.",
        "صفر معتبر بماند.",
        "فهرست خالی پیش از اندیس‌گذاری بررسی شود."
      ]
    }
  ],
  "13": [
    {
      "name": "مختصات ثابت یک مکان",
      "purpose": "نگهداری داده مرتب و تغییرناپذیر با tuple.",
      "inputs": "دو مقدار عددی آزمایشی.",
      "outputs": "tuple و اعضا و تعداد آن.",
      "tasks": [
        "tuple دو عضوی بساز.",
        "اعضا را با اندیس بخوان.",
        "len را نمایش بده.",
        "دلیل ثابت‌بودن داده را توضیح بده."
      ],
      "tests": [
        "دقیقاً دو عضو داشته باشد.",
        "ترتیب اعضا حفظ شود.",
        "تغییرناپذیری آن بررسی شود."
      ]
    },
    {
      "name": "فهرست یکتای مضمون‌ها",
      "purpose": "حذف تکرار با set.",
      "inputs": "list نام مضمون‌ها با مقدارهای تکراری.",
      "outputs": "مجموعه یکتا و تعداد اعضا.",
      "tasks": [
        "فهرست اولیه را بساز.",
        "با set تبدیل کن.",
        "مجموعه و تعداد را چاپ کن.",
        "اشتراک دو مجموعه را با & بساز."
      ],
      "tests": [
        "هر نام تکراری یک‌بار بماند.",
        "تعداد یکتا درست باشد.",
        "اشتراک فقط عضوهای مشترک را داشته باشد."
      ]
    }
  ],
  "14": [
    {
      "name": "پرونده مشخصات کتاب",
      "purpose": "مدل‌سازی یک کتاب با dictionary.",
      "inputs": "عنوان، نویسنده، سال نشر و وضعیت امانت.",
      "outputs": "گزارش مشخصات کتاب.",
      "tasks": [
        "dict با کلیدهای معنادار بساز.",
        "مقدارها را با کلید بخوان.",
        "برای کلید اختیاری از get استفاده کن.",
        "یک مقدار را تغییر بده."
      ],
      "tests": [
        "کلیدهای ضروری موجود باشند.",
        "کلید اختیاری غایب KeyError ندهد.",
        "تغییر در گزارش دیده شود."
      ]
    },
    {
      "name": "دفترچه تماس آزمایشی",
      "purpose": "افزودن، جست‌وجو و حذف مدخل در dict.",
      "inputs": "نام‌ها و شماره‌های ساختگی.",
      "outputs": "نتیجه جست‌وجو و تغییرات دفترچه.",
      "tasks": [
        "dictionary بساز.",
        "یک مدخل اضافه کن.",
        "با in وجود نام را بررسی کن.",
        "یک مدخل را با pop حذف کن."
      ],
      "tests": [
        "نام موجود مقدار درست بدهد.",
        "نام ناموجود پیام مناسب بدهد.",
        "پس از حذف کلید باقی نماند."
      ]
    }
  ],
  "15": [
    {
      "name": "تحلیل‌گر ساده جمله",
      "purpose": "تمرین len، lower و جست‌وجوی واژه.",
      "inputs": "جمله و واژه هدف.",
      "outputs": "طول جمله، متن lowercase و نتیجه جست‌وجو.",
      "tasks": [
        "جمله را ذخیره کن.",
        "len را محاسبه کن.",
        "lower را برای متن انگلیسی آزمایش کن.",
        "با in وجود واژه را بررسی کن."
      ],
      "tests": [
        "جمله چندکلمه‌ای حفظ شود.",
        "واژه موجود True بدهد.",
        "واژه غایب False بدهد."
      ]
    },
    {
      "name": "پاک‌سازی نام ورودی",
      "purpose": "حذف فاصله‌های کناری و بررسی رشته خالی.",
      "inputs": "نام با فاصله احتمالی ابتدا و انتها.",
      "outputs": "نام پاک‌سازی‌شده و پیام اعتبارسنجی.",
      "tasks": [
        "نام را دریافت کن.",
        "strip را اجرا کن.",
        "رشته خالی را تشخیص بده.",
        "نسخه پاک‌سازی‌شده را چاپ کن."
      ],
      "tests": [
        "فاصله‌های کناری حذف شوند.",
        "ورودی فقط فاصله خالی شناخته شود.",
        "حروف داخل نام حفظ شوند."
      ]
    }
  ],
  "16": [
    {
      "name": "منوی شمارش معکوس",
      "purpose": "تکرار while تا شرط توقف.",
      "inputs": "عدد صحیح مثبت.",
      "outputs": "اعداد از مقدار شروع تا ۱.",
      "tasks": [
        "مقدار شروع را تعیین کن.",
        "تا وقتی بزرگ‌تر از صفر است تکرار کن.",
        "عدد را چاپ و یک واحد کم کن.",
        "پیام پایان بده."
      ],
      "tests": [
        "شروع ۳ خروجی ۳،۲،۱ بدهد.",
        "شروع ۱ یک عدد چاپ کند.",
        "صفر یا منفی مدیریت شود."
      ]
    },
    {
      "name": "تلاش محدود برای ورود آزمایشی",
      "purpose": "محدودکردن تعداد تلاش با while؛ از رمز واقعی استفاده نکن.",
      "inputs": "کلمه آزمایشی غیرمحرمانه و حداکثر سه تلاش.",
      "outputs": "پیام موفقیت یا پایان تلاش‌ها.",
      "tasks": [
        "مقدار آزمایشی تعریف کن.",
        "شمارنده را صفر کن.",
        "تا پاسخ درست یا سه تلاش ورودی بگیر.",
        "پس از هر ورودی شمارنده را افزایش بده."
      ],
      "tests": [
        "پاسخ درست در تلاش اول متوقف کند.",
        "سه پاسخ نادرست به پایان برسد.",
        "بیش از سه ورودی نگیرد."
      ]
    }
  ],
  "17": [
    {
      "name": "گزارش فهرست خرید",
      "purpose": "پیمایش اعضای list با for.",
      "inputs": "فهرست چند قلم کالای نمونه.",
      "outputs": "هر قلم همراه شماره ترتیب.",
      "tasks": [
        "فهرست را بساز.",
        "با for روی اعضا حرکت کن.",
        "هر عضو را چاپ کن.",
        "تعداد کل را با len نمایش بده."
      ],
      "tests": [
        "هر قلم یک‌بار نمایش یابد.",
        "فهرست خالی خطا ندهد.",
        "قلم تازه در خروجی ظاهر شود."
      ]
    },
    {
      "name": "جمع ساعت‌های مطالعه",
      "purpose": "ساخت مجموع تجمعی با حلقه for.",
      "inputs": "فهرست ساعت‌های مطالعه.",
      "outputs": "مجموع کل ساعت‌ها.",
      "tasks": [
        "list عددی بساز.",
        "total را صفر کن.",
        "در حلقه هر مقدار را اضافه کن.",
        "مجموع را چاپ کن."
      ],
      "tests": [
        "مجموع درست باشد.",
        "صفر بدون مشکل پردازش شود.",
        "فهرست خالی مجموع صفر بدهد."
      ]
    }
  ],
  "18": [
    {
      "name": "جدول ضرب انتخابی",
      "purpose": "تمرین range برای تولید دنباله.",
      "inputs": "یک عدد صحیح پایه.",
      "outputs": "ده سطر جدول ضرب تا ۱۰.",
      "tasks": [
        "عدد پایه را تعیین کن.",
        "range(1, 11) را پیمایش کن.",
        "حاصل‌ضرب را بساز.",
        "سطرها را قالب‌بندی کن."
      ],
      "tests": [
        "عدد ۲ ده سطر بسازد.",
        "آخرین ضریب ۱۰ باشد.",
        "عدد صفر خروجی صفر بدهد."
      ]
    },
    {
      "name": "شمارش بازه با گام",
      "purpose": "درک start، stop و step در range.",
      "inputs": "بازه عددی کوچک.",
      "outputs": "اعداد دنباله با گام مثبت یا منفی.",
      "tasks": [
        "range با start و stop بساز.",
        "گام ۲ را آزمایش کن.",
        "شمارش معکوس با گام منفی بساز.",
        "توضیح بده stop شامل نمی‌شود."
      ],
      "tests": [
        "range(1, 6, 2) برابر ۱،۳،۵ باشد.",
        "بازه معکوس جهت درست داشته باشد.",
        "از گام صفر استفاده نشود."
      ]
    }
  ],
  "19": [
    {
      "name": "جست‌وجوی نام در فهرست",
      "purpose": "توقف حلقه با break پس از یافتن مورد.",
      "inputs": "فهرست نام‌های آزمایشی و نام هدف.",
      "outputs": "پیام پیدا شدن یا نبودن نام.",
      "tasks": [
        "فهرست و هدف را بساز.",
        "با for نام‌ها را بررسی کن.",
        "در صورت برابری پیام بده و break کن.",
        "اگر موردی نبود پیام مناسب بده."
      ],
      "tests": [
        "نام موجود پیدا شود.",
        "نام ناموجود گزارش شود.",
        "پس از نخستین مورد متوقف شود."
      ]
    },
    {
      "name": "گزارش اعداد زوج",
      "purpose": "ردکردن عضوهای نامرتبط با continue.",
      "inputs": "فهرست اعداد صحیح شامل منفی و صفر.",
      "outputs": "عددهای زوج و تعداد آن‌ها.",
      "tasks": [
        "فهرست را بساز.",
        "برای عدد فرد continue کن.",
        "عددهای زوج را نمایش بده.",
        "شمارنده زوج‌ها را افزایش بده."
      ],
      "tests": [
        "صفر زوج باشد.",
        "عدد منفی زوج درست شناسایی شود.",
        "بدون عدد زوج، تعداد صفر باشد."
      ]
    }
  ],
  "20": [
    {
      "name": "الگوی ستاره‌ای مستطیل",
      "purpose": "ساخت سطر و ستون با حلقه‌های تو در تو.",
      "inputs": "تعداد سطر و ستون کوچک.",
      "outputs": "مستطیل ستاره‌ای.",
      "tasks": [
        "حلقه بیرونی را برای سطرها بنویس.",
        "حلقه درونی را برای ستون‌ها بنویس.",
        "در حلقه درونی ستاره را با end چاپ کن.",
        "پس از هر سطر print خالی اجرا کن."
      ],
      "tests": [
        "۳ در ۴ سه سطر با چهار ستاره بسازد.",
        "۱ در ۱ یک ستاره داشته باشد.",
        "مقدار صفر خروجی خالی یا پیام بدهد."
      ]
    },
    {
      "name": "جدول ضرب چند عدد",
      "purpose": "ترکیب دو حلقه برای تولید چند جدول.",
      "inputs": "عددهای پایه ۲ تا ۴ و ضرایب ۱ تا ۵.",
      "outputs": "سه جدول ضرب با عنوان جداگانه.",
      "tasks": [
        "حلقه بیرونی را روی پایه‌ها بگذار.",
        "عنوان هر جدول را چاپ کن.",
        "حلقه درونی ضریب‌ها را پیمایش کند.",
        "حاصل‌ضرب‌ها را نمایش بده."
      ],
      "tests": [
        "سه بخش جدول تولید شود.",
        "هر جدول پنج حاصل‌ضرب داشته باشد.",
        "نتیجه هر سطر درست باشد."
      ]
    }
  ]
});

  Object.assign(projectBlueprints, {
  "21": [
    {
      "name": "شمارش واژه‌ها در یک جمله",
      "purpose": "پردازش متن و تبدیل یک جمله به اجزای قابل تحلیل.",
      "inputs": "یک جمله فارسی یا انگلیسی که کاربر وارد می‌کند.",
      "outputs": "تعداد نویسه‌ها، تعداد واژه‌ها و نمایش واژه‌ها در خطوط جدا.",
      "tasks": [
        "جمله را با input دریافت کن.",
        "با len تعداد نویسه‌ها را به دست بیاور.",
        "با split جمله را به فهرست واژه‌ها تبدیل کن.",
        "تعداد واژه‌ها را با len فهرست محاسبه کن و نتیجه را نمایش بده."
      ],
      "tests": [
        "جمله چندواژه‌ای تعداد درست بدهد.",
        "فاصله‌های چندگانه باعث واژه خالی در خروجی split نشوند.",
        "ورودی خالی به‌درستی مدیریت شود."
      ]
    },
    {
      "name": "جست‌وجوی واژه در متن",
      "purpose": "ساخت جست‌وجوی ساده و تشخیص حضور یک عبارت در متن.",
      "inputs": "یک متن کوتاه و یک واژه هدف.",
      "outputs": "پیام یافتن یا نیافتن واژه و تعداد تکرار آن در صورت استفاده از count.",
      "tasks": [
        "متن و واژه را دریافت کن.",
        "برای جست‌وجوی بدون حساسیت به بزرگی حروف، هر دو را با lower آماده کن.",
        "با in حضور واژه را بررسی کن.",
        "با count تعداد رخدادهای دقیق رشته را نمایش بده و محدودیت آن را توضیح بده."
      ],
      "tests": [
        "واژه موجود شناسایی شود.",
        "واژه غایب گزارش شود.",
        "تفاوت جست‌وجوی حساس و غیرحساس به بزرگی حروف آزمایش شود."
      ]
    }
  ],
  "22": [
    {
      "name": "نمایش بخش‌هایی از شماره شناسه",
      "purpose": "تمرین Slicing برای گرفتن بخش مشخصی از یک رشته.",
      "inputs": "یک شناسه ساختگی مانند STU-2026-015 و اندیس‌های مورد نیاز.",
      "outputs": "پیشوند، سال و بخش پایانی شناسه.",
      "tasks": [
        "شناسه نمونه را تعریف کن.",
        "با slicing بخش پیشوند را جدا کن.",
        "سال را با start و stop مناسب استخراج کن.",
        "بخش آخر را با اندیس منفی بگیر و نتیجه‌ها را چاپ کن."
      ],
      "tests": [
        "شناسه نمونه به بخش‌های درست تقسیم شود.",
        "تغییر طول شناسه باعث خطای ناخواسته نشود.",
        "محدوده‌های خارج از طول رشته را آزمایش و نتیجه را توضیح بده."
      ]
    },
    {
      "name": "ساخت خلاصه کوتاه متن",
      "purpose": "استفاده از برش رشته برای ساخت پیش‌نمایش محدود از یک متن.",
      "inputs": "یک پاراگراف کوتاه و حداکثر تعداد نویسه برای پیش‌نمایش.",
      "outputs": "بخش آغازین متن و علامت سه‌نقطه در صورت کوتاه‌شدن.",
      "tasks": [
        "متن و مقدار limit را تعریف کن.",
        "با text[:limit] پیش‌نمایش بساز.",
        "طول متن را با len بررسی کن.",
        "اگر متن از limit بلندتر بود، سه‌نقطه را به پیش‌نمایش اضافه کن."
      ],
      "tests": [
        "متن کوتاه بدون سه‌نقطه نمایش داده شود.",
        "متن بلند دقیقاً تا limit برش بخورد.",
        "limit صفر یا منفی با قاعده روشن مدیریت شود."
      ]
    }
  ],
  "23": [
    {
      "name": "پاک‌سازی و یکسان‌سازی نام‌ها",
      "purpose": "کاربرد متدهای رشته برای پاک‌سازی ورودی و ساخت شکل یکنواخت.",
      "inputs": "چند نام نمونه با فاصله‌های اضافی و تفاوت حروف بزرگ و کوچک انگلیسی.",
      "outputs": "نام‌های پاک‌سازی‌شده با strip و شکل یکسان با title یا lower.",
      "tasks": [
        "فهرست نام‌های نمونه بساز.",
        "برای هر نام strip اجرا کن.",
        "برای نمایش عنوانی از title استفاده کن.",
        "نسخه lower را برای مقایسه ذخیره و چاپ کن."
      ],
      "tests": [
        "فاصله‌های ابتدا و انتها حذف شوند.",
        "نام خالی شناسایی شود.",
        "توجه کن title برای همه نام‌های خاص و زبان‌ها قالب‌بندی بی‌نقص ایجاد نمی‌کند."
      ]
    },
    {
      "name": "بررسی پسوند فایل‌ها",
      "purpose": "تمرین startswith، endswith و replace در رشته‌ها.",
      "inputs": "فهرست نام فایل‌های نمونه با پسوندهای مختلف.",
      "outputs": "تشخیص فایل‌های py و نمایش نام پاک‌سازی‌شده.",
      "tasks": [
        "فهرست نام فایل‌ها را تعریف کن.",
        "با endswith فایل‌های .py را جدا کن.",
        "با startswith پیشوندهای خاص را بررسی کن.",
        "در یک نمونه replace را برای تغییر بخشی از نام اجرا کن."
      ],
      "tests": [
        "فقط فایل‌های دارای پسوند py انتخاب شوند.",
        "نام با حروف بزرگ و کوچک جداگانه آزمایش شود.",
        "replace فقط بخش مورد انتظار را تغییر بدهد."
      ]
    }
  ],
  "24": [
    {
      "name": "رسید خرید با f-string",
      "purpose": "ساخت متن خوانا با درج مقدار متغیرها در رشته.",
      "inputs": "نام کالا، تعداد، قیمت واحد و نام فروشگاه آزمایشی.",
      "outputs": "رسید دارای مشخصات کالا و مبلغ کل.",
      "tasks": [
        "متغیرهای کالا و قیمت را تعریف کن.",
        "مبلغ کل را با ضرب تعداد در قیمت محاسبه کن.",
        "با f-string متغیرها را در متن قرار بده.",
        "برای قیمت از قالب‌بندی عددی مناسب استفاده کن."
      ],
      "tests": [
        "مبلغ کل درست محاسبه شود.",
        "تغییر تعداد در رسید منعکس شود.",
        "متن فارسی و عددها در خروجی قابل خواندن باشند."
      ]
    },
    {
      "name": "گزارش نمره دانشجو",
      "purpose": "قالب‌بندی چند مقدار در یک گزارش آموزشی.",
      "inputs": "نام مستعار دانشجو، مضمون و نمره عددی.",
      "outputs": "گزارش منظم شامل عنوان، نام، مضمون و نمره با دقت مشخص.",
      "tasks": [
        "مقدارها را در متغیرها قرار بده.",
        "با f-string گزارش چندخطی بساز.",
        "نمره اعشاری را با قالبی مانند :.2f نمایش بده.",
        "یک خط توضیحی با مقدار بولی یا نتیجه شرطی اضافه کن."
      ],
      "tests": [
        "نمره اعشاری تا دو رقم نمایش داده شود.",
        "مقدارها در جای درست قرار بگیرند.",
        "ورودی‌های متنی خالی مدیریت شوند."
      ]
    }
  ],
  "25": [
    {
      "name": "تحلیل‌گر شمارش حروف",
      "purpose": "ترکیب حلقه، شرط و متدهای رشته برای تحلیل متن.",
      "inputs": "یک جمله و یک حرف مورد جست‌وجو.",
      "outputs": "تعداد حرف مورد نظر و تعداد واژه‌های جمله.",
      "tasks": [
        "متن و حرف را دریافت کن.",
        "متن را به شکل یکنواخت تبدیل کن.",
        "با count تعداد حرف را بشمار.",
        "با split تعداد واژه‌ها را محاسبه و گزارش کن."
      ],
      "tests": [
        "حرف موجود تعداد درست بدهد.",
        "حرف ناموجود صفر بدهد.",
        "حروف بزرگ و کوچک طبق قاعده انتخاب‌شده پردازش شوند."
      ]
    },
    {
      "name": "اعتبارسنجی ساده نام کاربری",
      "purpose": "بررسی مقدماتی طول و نویسه‌های نام کاربری با ابزارهای رشته.",
      "inputs": "نام کاربری ساختگی و غیرحساس.",
      "outputs": "پیام قابل قبول یا نامعتبر بودن بر اساس قواعد تعریف‌شده.",
      "tasks": [
        "قواعدی مانند حداقل طول ۴ و حداکثر ۱۵ نویسه را مشخص کن.",
        "با len طول را بررسی کن.",
        "با isalnum بررسی کن که فقط حروف و عدد باشند.",
        "نتیجه شرط‌ها را با پیام روشن نمایش بده."
      ],
      "tests": [
        "نام کوتاه رد شود.",
        "نام با فاصله یا علامت غیرمجاز رد شود.",
        "نام معتبر مطابق قواعد پذیرفته شود."
      ]
    }
  ],
  "26": [
    {
      "name": "فهرست کارهای روزانه",
      "purpose": "مدیریت فهرست داده‌ها و تولید گزارش از آن.",
      "inputs": "فهرستی از کارهای روزانه که چند مورد آن انجام‌شده یا باقی‌مانده علامت‌گذاری می‌شود.",
      "outputs": "نمایش همه کارها، تعداد کل و تعداد کارهای انجام‌شده.",
      "tasks": [
        "فهرست کارها را بساز.",
        "با حلقه روی اعضا پیمایش کن.",
        "وضعیت هر کار را با ساختار ساده مناسب نگه دار.",
        "تعداد کل و انجام‌شده‌ها را محاسبه کن."
      ],
      "tests": [
        "فهرست چندعضوی درست گزارش شود.",
        "فهرست خالی مدیریت شود.",
        "افزودن کار تازه در گزارش نهایی دیده شود."
      ]
    },
    {
      "name": "گزارش موجودی کتابخانه",
      "purpose": "جست‌وجو و فیلترکردن فهرست داده‌های ساده.",
      "inputs": "فهرستی از کتاب‌ها که هر رکورد شامل عنوان و تعداد نسخه است.",
      "outputs": "فهرست کتاب‌های موجود و فهرست کتاب‌های ناموجود.",
      "tasks": [
        "رکوردهای نمونه را با ساختار آموخته‌شده تعریف کن.",
        "با for هر رکورد را بررسی کن.",
        "با شرط تعداد بیشتر از صفر را انتخاب کن.",
        "دو گزارش جداگانه برای موجود و ناموجود بساز."
      ],
      "tests": [
        "کتاب با تعداد مثبت موجود شناخته شود.",
        "تعداد صفر ناموجود شناخته شود.",
        "داده ناقص یا تعداد منفی با قاعده روشن مدیریت شود."
      ]
    }
  ],
  "27": [
    {
      "name": "مدیریت سبد خرید",
      "purpose": "تمرین append، extend، insert، remove و pop در یک فهرست.",
      "inputs": "فهرست اولیه کالاها و چند عمل مورد نظر.",
      "outputs": "فهرست نهایی سبد پس از افزودن و حذف کالا.",
      "tasks": [
        "یک فهرست اولیه بساز.",
        "با append یک کالا اضافه کن.",
        "با extend چند کالا را اضافه کن.",
        "با insert یک کالا را در موقعیت مشخص قرار بده.",
        "پیش از remove یا pop وجود و موقعیت عضو را بررسی کن."
      ],
      "tests": [
        "append یک عضو اضافه کند.",
        "extend چند عضو را به انتها اضافه کند.",
        "حذف عضو ناموجود بدون مدیریت خطا باعث توقف ناخواسته نشود."
      ]
    },
    {
      "name": "صف انتظار خدمات",
      "purpose": "درک ترتیب ورود و خروج اعضا با عملیات فهرست.",
      "inputs": "نام‌های مستعار چند مراجعه‌کننده آزمایشی.",
      "outputs": "صف اولیه، نفر بعدی و صف باقی‌مانده.",
      "tasks": [
        "صف را به شکل list بساز.",
        "با append افراد را به انتها اضافه کن.",
        "با pop(0) نفر نخست را خارج کن و اثر آن را مشاهده کن.",
        "در توضیح بنویس که برای صف‌های بزرگ collections.deque مناسب‌تر است؛ فعلاً فقط list تمرین می‌شود."
      ],
      "tests": [
        "نخستین عضو خارج‌شده همان اولین عضو باشد.",
        "صف خالی پیش از pop بررسی شود.",
        "پس از چند عملیات ترتیب صف درست بماند."
      ]
    }
  ],
  "28": [
    {
      "name": "رتبه‌بندی نمره‌ها",
      "purpose": "مرتب‌سازی داده‌های عددی با sort و sorted.",
      "inputs": "فهرستی از نمره‌های نمونه.",
      "outputs": "نسخه مرتب صعودی و نزولی و حفظ نسخه اولیه در صورت استفاده از sorted.",
      "tasks": [
        "فهرست نمره‌ها را تعریف کن.",
        "با sorted نسخه صعودی بساز.",
        "نسخه نزولی را با reverse=True ایجاد کن.",
        "یک کپی مستقل بساز و sort را روی آن اجرا کن."
      ],
      "tests": [
        "ترتیب صعودی درست باشد.",
        "ترتیب نزولی درست باشد.",
        "فهرست اصلی هنگام استفاده از sorted تغییر نکند."
      ]
    },
    {
      "name": "بررسی تفاوت کپی و ارجاع",
      "purpose": "شناخت تفاوت انتساب ساده، کپی سطحی و تغییر یک فهرست.",
      "inputs": "یک فهرست اصلی و دو متغیر دیگر برای آزمایش رفتار کپی.",
      "outputs": "چاپ فهرست‌ها پیش و پس از تغییر یک عضو.",
      "tasks": [
        "فهرست original را بساز.",
        "با assignment یک نام دیگر به همان فهرست بده.",
        "با copy یک نسخه جدا بساز.",
        "در هر کدام یک تغییر انجام بده و نتیجه را مقایسه کن."
      ],
      "tests": [
        "تغییر از طریق نام دوم روی فهرست مشترک اثر بگذارد.",
        "تغییر نسخه copy شده فهرست اصلی را تغییر ندهد.",
        "محدودیت shallow copy برای فهرست‌های تو در تو را در گزارش ذکر کن."
      ]
    }
  ],
  "29": [
    {
      "name": "ثبت مختصات نقاط",
      "purpose": "انتخاب Tuple برای مختصات ثابت و Set برای نقاط یکتا.",
      "inputs": "چند زوج مختصات که یک مورد تکراری نیز دارد.",
      "outputs": "مجموعه نقاط یکتا و تعداد آن‌ها.",
      "tasks": [
        "هر نقطه را به شکل Tuple دو عضوی بساز.",
        "نقاط را در Set قرار بده.",
        "تعداد نقاط یکتا را محاسبه کن.",
        "نقاط را با sorted برای نمایش مرتب کن."
      ],
      "tests": [
        "زوج مختصات تکراری حذف شود.",
        "مختصات متفاوت حفظ شود.",
        "ترتیب خروجی را با sorted قابل پیش‌بینی کن."
      ]
    },
    {
      "name": "مقایسه گروه‌های آموزشی",
      "purpose": "تمرین انتخاب و ترکیب ساختارهای Tuple و Set برای داده‌های ثابت و یکتا.",
      "inputs": "دو گروه از کدهای دانشجویی ساختگی.",
      "outputs": "اعضای مشترک، اعضای اختصاصی و همه اعضای یکتا.",
      "tasks": [
        "کدهای هر گروه را در Set قرار بده.",
        "از اشتراک برای افراد مشترک استفاده کن.",
        "از تفاضل برای افراد اختصاصی استفاده کن.",
        "از اجتماع برای فهرست کلی استفاده کن."
      ],
      "tests": [
        "اعضای مشترک درست باشند.",
        "عضو اختصاصی هر گروه جدا مشخص شود.",
        "شناسه تکراری فقط یک‌بار شمرده شود."
      ]
    }
  ],
  "30": [
    {
      "name": "دفترچه مشخصات کتاب با Dictionary",
      "purpose": "نگهداری داده‌های دارای برچسب در قالب کلید و مقدار.",
      "inputs": "چند کتاب با عنوان، نویسنده و وضعیت موجودی.",
      "outputs": "گزارش هر کتاب و دسترسی به فیلدها از راه کلید.",
      "tasks": [
        "برای هر کتاب یک dict بساز.",
        "با کلیدها مقدارهای مورد نیاز را بخوان.",
        "برای فیلد اختیاری از get استفاده کن.",
        "موجودی یک کتاب را تغییر بده و گزارش را دوباره چاپ کن."
      ],
      "tests": [
        "کلید موجود مقدار درست بدهد.",
        "کلید اختیاری با get مدیریت شود.",
        "تغییر مقدار در گزارش دیده شود."
      ]
    },
    {
      "name": "شمارش فراوانی واژه‌ها",
      "purpose": "استفاده از Dictionary برای شمردن تعداد تکرار هر واژه.",
      "inputs": "یک جمله یا پاراگراف کوتاه.",
      "outputs": "واژه‌ها همراه تعداد تکرار آن‌ها.",
      "tasks": [
        "متن را با lower یکسان کن.",
        "با split واژه‌ها را جدا کن.",
        "یک dictionary خالی برای شمارنده بساز.",
        "برای هر واژه مقدار شمارنده را افزایش بده و گزارش مرتب چاپ کن."
      ],
      "tests": [
        "واژه تکراری شمارش درست داشته باشد.",
        "متن خالی دیکشنری خالی تولید کند.",
        "علائم نشانه‌گذاری را به‌عنوان محدودیت نسخه اول توضیح بده."
      ]
    }
  ],
  "31": [
    {
      "name": "انتخاب ساختار مناسب برای داده‌ها",
      "purpose": "مقایسه List، Tuple، Set و Dictionary بر اساس نیاز واقعی.",
      "inputs": "چند سناریو: فهرست نمره‌ها، مختصات ثابت، کدهای یکتا و مشخصات دانشجو.",
      "outputs": "ساختار مناسب برای هر سناریو همراه دلیل انتخاب.",
      "tasks": [
        "برای هر سناریو نیاز به ترتیب، تکرار، تغییرپذیری و کلید را مشخص کن.",
        "برای نمره‌ها List انتخاب کن.",
        "برای مختصات ثابت Tuple انتخاب کن.",
        "برای کدهای یکتا Set انتخاب کن.",
        "برای مشخصات برچسب‌دار Dictionary انتخاب کن."
      ],
      "tests": [
        "هر ساختار با نیاز سناریو سازگار باشد.",
        "دلیل انتخاب به ویژگی واقعی ساختار اشاره کند.",
        "یک سناریو را عمداً با ساختار نامناسب پیاده و محدودیت آن را توضیح بده."
      ]
    },
    {
      "name": "مینی‌سیستم گزارش دانشجو",
      "purpose": "ترکیب چند ساختمان داده در یک برنامه کوچک و منظم.",
      "inputs": "نام مستعار، فهرست نمره‌ها، مجموعه مضمون‌های یکتا و مشخصات دوره.",
      "outputs": "گزارش جامع با میانگین نمره، تعداد مضمون‌ها و اطلاعات دوره.",
      "tasks": [
        "مشخصات دانشجو را در dict نگه دار.",
        "نمره‌ها را در list ذخیره کن.",
        "مضمون‌های یکتا را در set قرار بده.",
        "برای نمره‌ها میانگین را محاسبه کن و از خالی نبودن فهرست مطمئن شو.",
        "گزارش نهایی را با برچسب‌های روشن نمایش بده."
      ],
      "tests": [
        "میانگین برای نمره‌های نمونه درست باشد.",
        "مضمون تکراری دوبار شمرده نشود.",
        "فهرست نمره خالی پیش از تقسیم بررسی شود."
      ]
    }
  ]
});

  Object.assign(projectBlueprints, {
    "32": [
      {
        "name": "تابع خوش‌آمدگویی کتابخانه",
        "purpose": "ساخت یک تابع ساده و فراخوانی چندباره آن برای درک تعریف، نام‌گذاری و استفاده مجدد از تابع.",
        "inputs": "نام چند عضو نمونه که به‌صورت مقدار ثابت در برنامه تعریف می‌شوند.",
        "outputs": "برای هر نام، پیام خوش‌آمدگویی جداگانه چاپ می‌شود.",
        "tasks": [
          "تابعی با نام welcome_member تعریف کن.",
          "تابع باید یک پارامتر برای نام عضو داشته باشد.",
          "در بدنه تابع یک پیام روشن با نام عضو چاپ کن.",
          "تابع را دست‌کم سه بار با نام‌های متفاوت فراخوانی کن.",
          "کد چاپ پیام را بیرون تابع تکرار نکن."
        ],
        "tests": [
          "هر فراخوانی باید پیام مربوط به همان نام را چاپ کند.",
          "فراخوانی تابع با نام‌های متفاوت باید ممکن باشد.",
          "تعریف تابع به‌تنهایی نباید باعث چاپ پیام شود؛ فراخوانی لازم است."
        ]
      },
      {
        "name": "تابع نمایش جدول مشخصات کتاب",
        "purpose": "تقسیم یک کار کوچک به تابع مستقل و تمرین ترتیب اجرای دستورها.",
        "inputs": "عنوان کتاب، نویسنده و سال انتشار به‌عنوان آرگومان‌های تابع.",
        "outputs": "یک کارت متنی مرتب با سه مشخصه کتاب.",
        "tasks": [
          "تابعی با سه پارامتر برای مشخصات کتاب بساز.",
          "درون تابع عنوان هر مشخصه را همراه مقدار آن چاپ کن.",
          "تابع را برای دو کتاب متفاوت فراخوانی کن.",
          "نام پارامترها را معنادار انتخاب کن.",
          "هر بخش نمایش را در خط جدا قرار بده."
        ],
        "tests": [
          "هر سه مشخصه در خروجی دیده شود.",
          "اطلاعات دو کتاب با هم جابه‌جا نشود.",
          "تابع برای هر دو مجموعه داده بدون تغییر بدنه کار کند."
        ]
      }
    ],
    "33": [
      {
        "name": "محاسبه هزینه خرید با پارامترها",
        "purpose": "تمرین ارسال آرگومان به تابع و ارتباط پارامترهای تعریف‌شده با مقدارهای واقعی.",
        "inputs": "قیمت هر قلم و تعداد قلم به‌عنوان آرگومان‌های عددی.",
        "outputs": "هزینه کل خرید که از ضرب قیمت در تعداد به دست می‌آید و در این مرحله چاپ می‌شود.",
        "tasks": [
          "تابعی با پارامترهای price و quantity تعریف کن.",
          "داخل تابع قیمت را در تعداد ضرب کن.",
          "نتیجه را با برچسب مناسب چاپ کن.",
          "تابع را با دست‌کم سه جفت مقدار متفاوت فراخوانی کن.",
          "در هر فراخوانی ترتیب آرگومان‌ها را رعایت کن."
        ],
        "tests": [
          "قیمت ۲۰ و تعداد ۳ باید هزینه ۶۰ تولید کند.",
          "تعداد ۱ باید همان قیمت واحد را نمایش دهد.",
          "مقدارهای هر فراخوانی نباید روی فراخوانی بعدی اثر بگذارند."
        ]
      },
      {
        "name": "گزارش نمره با پارامترهای تابع",
        "purpose": "تمرین تابعی که چند ورودی دریافت می‌کند و از آن‌ها برای ساخت یک گزارش استفاده می‌کند.",
        "inputs": "نام شاگرد، نام مضمون و نمره.",
        "outputs": "یک گزارش متنی شامل نام شاگرد، مضمون و نمره.",
        "tasks": [
          "تابعی با سه پارامتر name، subject و score بساز.",
          "هر سه مقدار را با برچسب مناسب نمایش بده.",
          "تابع را برای سه شاگرد نمونه فراخوانی کن.",
          "برای هر فراخوانی مقدارهای متفاوت بفرست.",
          "نام پارامترها را از نام متغیرهای بیرون تابع مستقل نگه دار."
        ],
        "tests": [
          "هر گزارش باید نام و مضمون درست داشته باشد.",
          "نمره هر شاگرد باید در گزارش خودش نمایش داده شود.",
          "فراخوانی با آرگومان‌های مرتب باید مطابق ترتیب پارامترها باشد."
        ]
      }
    ],
    "34": [
      {
        "name": "ماشین‌حساب با مقدار بازگشتی",
        "purpose": "درک تفاوت چاپ نتیجه و برگرداندن نتیجه با return؛ مقدار برگشتی باید در بخش دیگری از برنامه قابل استفاده باشد.",
        "inputs": "دو عدد برای جمع، تفریق و ضرب.",
        "outputs": "تابع نتیجه محاسبه را برمی‌گرداند و بخش اصلی برنامه آن را ذخیره و چاپ می‌کند.",
        "tasks": [
          "تابعی به نام calculate_sum بنویس که مجموع دو عدد را return کند.",
          "تابع مشابهی برای تفریق و ضرب بساز.",
          "نتیجه هر فراخوانی را در متغیر جداگانه ذخیره کن.",
          "مقدار ذخیره‌شده را بیرون تابع چاپ کن.",
          "در بدنه تابع به‌جای چاپ مستقیم نتیجه از return استفاده کن."
        ],
        "tests": [
          "جمع ۸ و ۴ باید ۱۲ باشد.",
          "تفریق ۸ و ۴ باید ۴ باشد.",
          "ضرب ۸ و ۴ باید ۳۲ باشد.",
          "مقدار بازگشتی باید بیرون تابع قابل استفاده باشد."
        ]
      },
      {
        "name": "محاسبه میانگین نمرات",
        "purpose": "استفاده از return برای برگرداندن یک مقدار محاسبه‌شده و جداکردن محاسبه از نمایش.",
        "inputs": "سه نمره عددی که هنگام فراخوانی به تابع فرستاده می‌شوند.",
        "outputs": "میانگین نمره‌ها از تابع برمی‌گردد و بیرون تابع نمایش داده می‌شود.",
        "tasks": [
          "تابعی با سه پارامتر نمره تعریف کن.",
          "مجموع نمره‌ها را در متغیر total ذخیره کن.",
          "میانگین را با تقسیم مجموع بر ۳ محاسبه کن.",
          "میانگین را با return برگردان.",
          "نتیجه را بیرون تابع ذخیره و چاپ کن."
        ],
        "tests": [
          "نمره‌های ۷۰، ۸۰ و ۹۰ باید میانگین ۸۰ بدهند.",
          "مقدار برگشتی باید عددی باشد.",
          "تابع نباید برای نمایش نتیجه به print داخل خودش وابسته باشد."
        ]
      }
    ],
    "35": [
      {
        "name": "سازنده فاکتور با تخفیف اختیاری",
        "purpose": "تمرین پارامتر پیش‌فرض برای حالتی که تخفیف همیشه اجباری نیست.",
        "inputs": "قیمت و تعداد ضروری؛ درصد تخفیف اختیاری با مقدار پیش‌فرض صفر.",
        "outputs": "مبلغ نهایی فاکتور پس از اعمال تخفیف انتخابی.",
        "tasks": [
          "تابعی با پارامترهای price، quantity و discount=0 بساز.",
          "مبلغ اولیه را از ضرب قیمت در تعداد محاسبه کن.",
          "تخفیف را از مبلغ اولیه کم کن.",
          "تابع را یک‌بار بدون discount فراخوانی کن.",
          "بار دیگر discount را با آرگومان کلیدی بفرست."
        ],
        "tests": [
          "اگر تخفیف داده نشود، مبلغ اولیه بدون کاهش برگردد.",
          "قیمت ۱۰۰، تعداد ۲ و تخفیف ۱۰ درصد باید مبلغ ۱۸۰ بدهد.",
          "آرگومان کلیدی discount باید به پارامتر درست برسد."
        ]
      },
      {
        "name": "ساخت کارت شاگرد با آرگومان کلیدی",
        "purpose": "تمرین ارسال مقدارها با نام پارامتر برای افزایش خوانایی فراخوانی تابع.",
        "inputs": "نام، صنف، مضمون و وضعیت فعال‌بودن شاگرد.",
        "outputs": "کارت متنی مشخصات شاگرد.",
        "tasks": [
          "تابعی با پارامترهای name، grade، subject و active تعریف کن.",
          "برای هر پارامتر یک مقدار مناسب دریافت کن.",
          "تابع را با آرگومان‌های کلیدی فراخوانی کن.",
          "در فراخوانی دوم ترتیب آرگومان‌های کلیدی را تغییر بده.",
          "خروجی دو فراخوانی را مقایسه کن."
        ],
        "tests": [
          "تغییر ترتیب آرگومان‌های کلیدی نباید معنای مقدارها را عوض کند.",
          "هر مشخصه باید زیر عنوان درست نمایش داده شود.",
          "پارامترهای ضروری باید مقدار دریافت کنند."
        ]
      }
    ],
    "36": [
      {
        "name": "محاسبه محلی هزینه سفارش",
        "purpose": "شناخت متغیر محلی و جلوگیری از وابستگی تابع به متغیرهای بیرونی.",
        "inputs": "قیمت و تعداد که از طریق پارامترها به تابع فرستاده می‌شوند.",
        "outputs": "هزینه سفارش از تابع برگردانده می‌شود؛ متغیرهای محاسبه داخل تابع باقی می‌مانند.",
        "tasks": [
          "تابعی با پارامترهای price و quantity بساز.",
          "متغیر total را داخل تابع تعریف کن.",
          "total را با حاصل‌ضرب پارامترها مقداردهی کن.",
          "نتیجه را با return برگردان.",
          "تابع را با مقدارهای متفاوت فراخوانی و نتیجه را بیرون تابع ذخیره کن."
        ],
        "tests": [
          "محاسبه باید بدون متغیر global انجام شود.",
          "نتیجه هر فراخوانی باید با ورودی همان فراخوانی هماهنگ باشد.",
          "متغیر total بیرون تابع به‌عنوان متغیر محلی قابل دسترسی نیست."
        ]
      },
      {
        "name": "گزارش مطالعه با داده ورودی تابع",
        "purpose": "تمرین انتقال داده از بخش اصلی برنامه به تابع و بازگرداندن نتیجه بدون تغییر متغیرهای سراسری.",
        "inputs": "نام مضمون و تعداد ساعت مطالعه.",
        "outputs": "پیام گزارش مطالعه که تابع آن را برمی‌گرداند.",
        "tasks": [
          "تابعی بساز که subject و hours را به‌عنوان پارامتر بگیرد.",
          "داخل تابع یک پیام گزارش در متغیر محلی بساز.",
          "پیام را با return برگردان.",
          "در بخش اصلی برنامه نتیجه را در report ذخیره کن.",
          "report را بیرون تابع چاپ کن."
        ],
        "tests": [
          "نام مضمون و ساعت باید در گزارش دیده شود.",
          "تابع باید با مضمون‌های مختلف دوباره استفاده شود.",
          "مقدار report باید از نتیجه return ساخته شده باشد."
        ]
      }
    ],
    "37": [
      {
        "name": "تقسیم برنامه نمره‌دهی به توابع کوچک",
        "purpose": "طراحی توابع با مسئولیت مشخص و استفاده مجدد از آن‌ها در یک برنامه کوچک.",
        "inputs": "نام شاگرد و سه نمره نمونه.",
        "outputs": "گزارش نمرات همراه با مجموع و میانگین.",
        "tasks": [
          "تابعی برای محاسبه مجموع سه نمره بساز.",
          "تابعی جداگانه برای محاسبه میانگین بساز که از مجموع استفاده کند یا مجموع را دوباره با منطق روشن محاسبه کند.",
          "تابعی برای نمایش گزارش شاگرد تعریف کن.",
          "بخش اصلی برنامه باید تابع‌ها را به ترتیب مناسب فراخوانی کند.",
          "از تکرار منطق محاسبه در چند جای برنامه جلوگیری کن."
        ],
        "tests": [
          "مجموع نمره‌های ۷۰، ۸۰ و ۹۰ باید ۲۴۰ باشد.",
          "میانگین همان نمره‌ها باید ۸۰ باشد.",
          "تغییر نام شاگرد نباید نیازمند تغییر توابع محاسباتی باشد."
        ]
      },
      {
        "name": "مبدل واحد با توابع مستقل",
        "purpose": "ساخت برنامه‌ای قابل نگهداری که هر تبدیل در تابع مستقل قرار دارد.",
        "inputs": "مقدار کیلومتر یا کیلوگرام برای تبدیل به واحد دیگر.",
        "outputs": "مقدار تبدیل‌شده با عنوان واحد مقصد.",
        "tasks": [
          "تابعی برای تبدیل کیلومتر به متر بساز.",
          "تابعی جداگانه برای تبدیل کیلوگرام به گرام بساز.",
          "هر تابع فقط مسئول یک تبدیل باشد.",
          "یک تابع نمایش نتیجه بساز که عنوان و مقدار را دریافت کند.",
          "هر تابع را جداگانه با چند ورودی آزمایش کن."
        ],
        "tests": [
          "۲ کیلومتر باید ۲۰۰۰ متر شود.",
          "۳ کیلوگرام باید ۳۰۰۰ گرام شود.",
          "تغییر منطق یک تبدیل نباید تابع تبدیل دیگر را خراب کند."
        ]
      }
    ],
    "38": [
      {
        "name": "الگوریتم ثبت‌نام شاگرد",
        "purpose": "طراحی راه‌حل پیش از کدنویسی با مشخص‌کردن ورودی، خروجی، گام‌ها، شبه‌کد و فلوچارت.",
        "inputs": "نام شاگرد، سن و نام صنف.",
        "outputs": "پیام ثبت‌نام یا پیام رد ورودی بر اساس یک قانون ساده و از پیش تعیین‌شده.",
        "tasks": [
          "صورت مسئله را با جمله‌های روشن بنویس.",
          "ورودی‌ها و خروجی‌های برنامه را فهرست کن.",
          "قانون نمونه را تعیین کن؛ برای مثال سن باید بزرگ‌تر از صفر باشد.",
          "راه‌حل را به گام‌های مرتب و بدون ابهام تبدیل کن.",
          "شبه‌کد انگلیسی با START، INPUT، IF، DISPLAY و END بنویس.",
          "فلوچارت را با نمادهای شروع/پایان، ورودی، عملیات و تصمیم رسم کن.",
          "در پایان شبه‌کد را به Python تبدیل کن."
        ],
        "tests": [
          "ورودی سن مثبت باید از شرط عبور کند.",
          "سن صفر یا منفی باید رد شود.",
          "شبه‌کد باید همه مسیرهای تصمیم را پوشش دهد.",
          "فلوچارت باید مسیر بلی و نخیر را نشان دهد."
        ]
      },
      {
        "name": "الگوریتم محاسبه بیشترین نمره",
        "purpose": "تمرین مقایسه مرحله‌ای و تبدیل یک مسئله به الگوریتم، شبه‌کد و فلوچارت.",
        "inputs": "سه نمره نمونه.",
        "outputs": "بزرگ‌ترین نمره از میان سه مقدار.",
        "tasks": [
          "ورودی و خروجی مسئله را مشخص کن.",
          "فرض کن نخستین نمره بزرگ‌ترین مقدار فعلی است.",
          "نمره دوم را با مقدار فعلی مقایسه کن و در صورت نیاز مقدار بزرگ‌تر را نگه دار.",
          "همین کار را برای نمره سوم تکرار کن.",
          "گام‌ها را به انگلیسی شبه‌کد بنویس.",
          "فلوچارت تصمیم‌ها را رسم کن.",
          "منطق را در یک برنامه Python پیاده کن."
        ],
        "tests": [
          "برای ۷۰، ۹۰ و ۸۰ خروجی باید ۹۰ باشد.",
          "اگر هر سه نمره برابر باشند همان مقدار گزارش شود.",
          "اگر بزرگ‌ترین مقدار در ورودی اول یا آخر باشد الگوریتم درست کار کند."
        ]
      }
    ],
    "39": [
      {
        "name": "جست‌وجوی نام در فهرست شاگردان",
        "purpose": "پیاده‌سازی جست‌وجوی خطی و برگرداندن موقعیت نخستین نام مطابق.",
        "inputs": "فهرست نام‌های نمونه و نام هدف.",
        "outputs": "اندیس نخستین مورد پیدا شده یا مقدار -1 در صورت نبودن نام.",
        "tasks": [
          "فهرست حداقل پنج نام بساز.",
          "تابعی با پارامترهای names و target تعریف کن.",
          "با enumerate اعضا را همراه اندیس پیمایش کن.",
          "برای مقایسه، حروف نام و هدف را با lower یکسان‌سازی کن.",
          "با یافتن نام، اندیس را return کن.",
          "اگر حلقه تمام شد و نام پیدا نشد، -1 برگردان."
        ],
        "tests": [
          "نام موجود باید اندیس درست خود را برگرداند.",
          "نام ناموجود باید -1 برگرداند.",
          "فهرست خالی باید -1 بدهد.",
          "اگر نام تکراری باشد، اندیس نخستین مورد برگردانده شود."
        ]
      },
      {
        "name": "شمارش موارد مطابق جست‌وجو",
        "purpose": "تفاوت یافتن نخستین مورد با بررسی تمام فهرست و شمارش همه موارد مطابق را تمرین می‌کند.",
        "inputs": "فهرست عددها و عدد هدف.",
        "outputs": "تعداد دفعات تکرار عدد هدف در فهرست.",
        "tasks": [
          "تابعی با نام count_matches بساز.",
          "شمارنده را از صفر آغاز کن.",
          "با حلقه تمام اعضای فهرست را یکی‌یکی بررسی کن.",
          "هرگاه عضو با هدف برابر بود شمارنده را یک واحد افزایش بده.",
          "پس از پایان حلقه شمارنده را return کن.",
          "برای مقایسه، توضیح بده چرا در این پروژه نباید پس از نخستین تطبیق break استفاده شود."
        ],
        "tests": [
          "در [2, 5, 2, 7, 2] تعداد عدد ۲ باید ۳ باشد.",
          "اگر هدف وجود نداشته باشد خروجی صفر باشد.",
          "برای فهرست خالی خروجی صفر باشد.",
          "همه تکرارها باید شمرده شوند."
        ]
      }
    ],
    "40": [
      {
        "name": "گزارش آماری نمرات",
        "purpose": "ترکیب شمارنده و انباشته‌ساز برای محاسبه آمار پایه در یک پیمایش.",
        "inputs": "فهرست نمره‌های شاگردان.",
        "outputs": "تعداد نمره‌ها، مجموع، میانگین و تعداد نمره‌های برابر یا بالاتر از حد قبولی نمونه.",
        "tasks": [
          "متغیر total را برای مجموع از صفر آغاز کن.",
          "متغیر count را برای شمارش نمره‌ها از صفر آغاز کن.",
          "متغیر passed را برای شمارش نمره‌های قبولی از صفر آغاز کن.",
          "در یک حلقه هر نمره را به total اضافه و count را افزایش بده.",
          "اگر نمره حداقل ۷۰ بود passed را افزایش بده.",
          "پیش از محاسبه میانگین، خالی‌نبودن فهرست را بررسی کن.",
          "گزارش نهایی را با برچسب‌های روشن چاپ کن."
        ],
        "tests": [
          "برای [70, 80, 90] مجموع ۲۴۰ و میانگین ۸۰ باشد.",
          "تعداد قبولی‌ها برای همان فهرست ۳ باشد.",
          "فهرست خالی نباید باعث تقسیم بر صفر شود.",
          "هر نمره دقیقاً یک‌بار در مجموع و شمارش وارد شود."
        ]
      },
      {
        "name": "آمار خریدهای روزانه",
        "purpose": "تمرین محاسبه مجموع، تعداد و بیشترین مقدار با پیمایش یک فهرست.",
        "inputs": "فهرست قیمت چند خرید نمونه.",
        "outputs": "تعداد خریدها، مجموع هزینه‌ها و بزرگ‌ترین مبلغ خرید.",
        "tasks": [
          "فهرست خریدهای نمونه بساز.",
          "total را از صفر و largest را با مقدار اولیه مناسب آغاز کن.",
          "با یک حلقه همه قیمت‌ها را پیمایش کن.",
          "هر قیمت را به total اضافه کن.",
          "اگر largest هنوز مقدار ندارد یا قیمت فعلی بزرگ‌تر است، largest را به‌روزرسانی کن.",
          "تعداد خریدها را با len محاسبه کن.",
          "برای فهرست خالی خروجی روشن تعیین کن."
        ],
        "tests": [
          "برای [120, 45, 80, 200, 55] مجموع ۵۰۰ باشد.",
          "بزرگ‌ترین خرید در نمونه ۲۰۰ باشد.",
          "تعداد خریدهای نمونه ۵ باشد.",
          "فهرست خالی نباید باعث دسترسی نامعتبر به عضو اول شود."
        ]
      }
    ]
  }
  );

  Object.assign(projectFocus, {
    "43": "دو فایل ماژول و فایل اصلی را جدا اجرا و import کن؛ مطمئن شو نام فایل با کتابخانه استاندارد تداخل ندارد.",
    "44": "محیط مجازی فعال و غیرفعال را مقایسه کن؛ مسیر python و pip و محتوای requirements.txt را بررسی کن.",
    "45": "خطای نحوی، زمان اجرا و منطقی را با نمونه مستقل بازتولید کن؛ قبل و بعد از اصلاح نتیجه را ثبت کن.",
    "46": "ورودی عددی، متن غیرعددی و مقسوم‌علیه صفر را جدا آزمایش کن؛ هر خطا باید پیام مناسب خودش را داشته باشد.",
    "47": "مسیر موفق و ناموفق را آزمایش کن؛ مطمئن شو finally در هر دو مسیر اجرا می‌شود و raise قانون را آشکار می‌کند.",
    "48": "ورودی معتبر، نام خالی، مقدار منفی و مقدار خارج از محدوده را آزمایش کن؛ نوع خطای اختصاصی باید درست باشد.",
    "49": "حالت‌های r، w و a را فقط روی فایل آزمایشی امتحان کن؛ تفاوت حفظ و جایگزینی محتوا را ثبت کن.",
    "50": "ذخیره و بازیابی چند خط فارسی را آزمایش کن؛ ترتیب خطوط و ماندگاری پس از اجرای دوباره را بررسی کن.",
    "51": "پوشه موجود، پوشه تازه و مسیر فایل با پسوندهای متفاوت را آزمایش کن؛ اجرای دوباره نباید خطا بدهد.",
    "52": "CSV معتبر، ردیف ناقص، نمره غیرعددی و فایل بدون ردیف داده را آزمایش کن؛ داده خراب را وارد میانگین نکن."
  }
  );

  Object.assign(projectBlueprints, {
    "41": [
      {
        "name": "محاسبه‌گر دایره در ماژول جداگانه",
        "purpose": "تقسیم کد به ماژول محاسبات و فایل اصلی و تمرین import.",
        "inputs": "شعاع دایره که در فایل اصلی به تابع ماژول محاسبات فرستاده می‌شود.",
        "outputs": "مساحت و محیط دایره در ترمینال نمایش داده می‌شود.",
        "tasks": [
          "پوشه‌ای برای پروژه بساز و دو فایل circle_tools.py و main.py ایجاد کن.",
          "در circle_tools.py تابع circle_area(radius) را تعریف کن.",
          "تابع دیگری به نام circle_circumference(radius) بنویس.",
          "در هر تابع شعاع منفی را با ValueError رد کن.",
          "در main.py تابع‌ها را با import وارد کن.",
          "شعاع نمونه را به تابع‌ها بده و نتیجه را نمایش بده.",
          "برنامه را از main.py اجرا کن."
        ],
        "tests": [
          "برای شعاع ۵ مساحت تقریباً ۷۸٫۵۴ باشد.",
          "برای شعاع ۵ محیط تقریباً ۳۱٫۴۲ باشد.",
          "شعاع منفی باید با خطای روشن رد شود.",
          "فایل شخصی نباید math.py نام داشته باشد."
        ]
      },
      {
        "name": "دفتر آمار نمرات با کتابخانه استاندارد",
        "purpose": "استفاده از ماژول استاندارد statistics و جداسازی داده از محاسبات.",
        "inputs": "فهرست حداقل پنج نمره نمونه.",
        "outputs": "تعداد، میانگین، میانه، کمترین و بیشترین نمره.",
        "tasks": [
          "فهرست نمره‌ها را در برنامه اصلی بساز.",
          "ماژول statistics را import کن.",
          "با statistics.mean میانگین را محاسبه کن.",
          "با statistics.median میانه را محاسبه کن.",
          "با len، min و max اطلاعات تکمیلی را بساز.",
          "پیش از محاسبات، خالی‌نبودن فهرست را بررسی کن.",
          "هر نتیجه را با برچسب واضح چاپ کن."
        ],
        "tests": [
          "برای [70, 80, 90, 60, 100] میانگین ۸۰ باشد.",
          "میانه فهرست نمونه ۸۰ باشد.",
          "فهرست خالی نباید به mean، min یا max فرستاده شود."
        ]
      }
    ],
    "42": [
      {
        "name": "جعبه‌ابزار تاریخ و مسیر",
        "purpose": "ترکیب datetime و pathlib برای ساخت گزارش روزانه با مسیر قابل‌حمل.",
        "inputs": "نام فایل گزارش و چند مشخصه ساده از فعالیت روزانه.",
        "outputs": "تاریخ امروز و مسیر فایل گزارش به شکل خوانا نمایش داده می‌شود.",
        "tasks": [
          "از datetime ماژول date یا datetime را وارد کن.",
          "از pathlib کلاس Path را وارد کن.",
          "تاریخ امروز را با date.today() بگیر.",
          "یک پوشه با نام DailyReports به‌صورت Path بساز.",
          "مسیر فایل report.txt را با عملگر / ترکیب کن.",
          "نام فایل، پسوند و مسیر نهایی را چاپ کن.",
          "در صورت نیاز پوشه را با mkdir ایجاد کن."
        ],
        "tests": [
          "تاریخ باید از ساعت سیستم گرفته شود.",
          "پسوند مسیر باید .txt باشد.",
          "ساخت مسیر نباید به جداکننده ثابت ویندوز یا لینوکس وابسته باشد."
        ]
      },
      {
        "name": "ابزار انتخاب و قرعه‌کشی آموزشی",
        "purpose": "تمرین random برای انتخاب نمونه از میان داده‌های غیرحساس و درک رفتار انتخاب تصادفی.",
        "inputs": "فهرست نام‌های ساختگی یا رنگ‌ها.",
        "outputs": "یک انتخاب تصادفی و یک عدد نمونه در بازه تعیین‌شده.",
        "tasks": [
          "یک فهرست از رنگ‌ها یا نام‌های ساختگی تعریف کن.",
          "ماژول random را import کن.",
          "با random.choice یک عضو انتخاب کن.",
          "با random.randint یک عدد صحیح در بازه ۱ تا ۶ بساز.",
          "هر دو نتیجه را نمایش بده.",
          "چند بار برنامه را اجرا و تفاوت خروجی را مشاهده کن.",
          "در توضیح پروژه بنویس random برای رمزها یا کاربردهای امنیتی مناسب نیست."
        ],
        "tests": [
          "انتخاب رنگ باید یکی از اعضای فهرست باشد.",
          "عدد تولیدشده باید بین ۱ و ۶ شامل دو مرز باشد.",
          "فهرست خالی را به choice نده."
        ]
      }
    ],
    "43": [
      {
        "name": "پروژه چندفایلی دفتر نمرات",
        "purpose": "ساخت یک برنامه کوچک با تقسیم مسئولیت میان ماژول داده و فایل اصلی.",
        "inputs": "نام شاگرد و فهرست نمره‌های او.",
        "outputs": "گزارش شاگرد شامل مجموع و میانگین.",
        "tasks": [
          "فایل grade_tools.py را برای توابع محاسبه بساز.",
          "تابع total_score(scores) را در ماژول بنویس.",
          "تابع average_score(scores) را در همان ماژول بنویس و فهرست خالی را مدیریت کن.",
          "در main.py داده نمونه را تعریف کن.",
          "تابع‌ها را از grade_tools وارد کن.",
          "نتیجه‌ها را در main.py چاپ کن.",
          "برنامه را از فایل اصلی اجرا کن و مسیر import را بررسی کن."
        ],
        "tests": [
          "برای [70, 80, 90] مجموع ۲۴۰ و میانگین ۸۰ باشد.",
          "برای فهرست خالی میانگین تقسیم بر صفر انجام ندهد.",
          "فایل اصلی فقط مسئول دریافت داده و نمایش گزارش باشد."
        ]
      },
      {
        "name": "ماژول تبدیل واحد",
        "purpose": "طراحی ماژول قابل استفاده مجدد برای تبدیل‌های ساده و مستقل از برنامه اصلی.",
        "inputs": "مقدار کیلومتر و مقدار کیلوگرام.",
        "outputs": "متر و گرام معادل مقدارهای ورودی.",
        "tasks": [
          "فایل unit_tools.py را بساز.",
          "تابع km_to_meters(value) را در آن تعریف کن.",
          "تابع kg_to_grams(value) را نیز تعریف کن.",
          "در main.py توابع را وارد کن.",
          "دو مقدار نمونه را به تابع‌ها بفرست.",
          "نتیجه‌ها را با واحد مقصد نمایش بده.",
          "برای هر تابع یک فراخوانی دیگر با مقدار متفاوت اضافه کن."
        ],
        "tests": [
          "۲٫۵ کیلومتر باید ۲۵۰۰ متر شود.",
          "۳ کیلوگرام باید ۳۰۰۰ گرام شود.",
          "تابع‌ها باید جداگانه قابل واردکردن باشند."
        ]
      }
    ],
    "44": [
      {
        "name": "محیط مجازی مستقل برای پروژه",
        "purpose": "تمرین ایجاد محیط مجازی تا وابستگی‌های یک پروژه از Python عمومی جدا بماند.",
        "inputs": "نام پوشه پروژه و فرمان‌های ترمینال.",
        "outputs": "پوشه محیط مجازی ساخته می‌شود و فعال‌بودن مفسر آن بررسی می‌شود.",
        "tasks": [
          "یک پوشه تازه برای پروژه ایجاد کن.",
          "ترمینال VS Code را در همان پوشه باز کن.",
          "با python -m venv .venv محیط مجازی بساز.",
          "در ویندوز فرمان فعال‌سازی مناسب PowerShell یا CMD را اجرا کن.",
          "با python --version نسخه مفسر فعال را بررسی کن.",
          "با python -m pip --version مسیر pip را بررسی کن.",
          "محیط را غیرفعال کن و توضیح بده چرا پوشه .venv را معمولاً به Git اضافه نمی‌کنیم."
        ],
        "tests": [
          "فرمان ساخت باید پوشه .venv ایجاد کند.",
          "پس از فعال‌سازی، مسیر Python باید به محیط مجازی اشاره کند.",
          "پس از deactivate ترمینال از محیط مجازی خارج شود."
        ]
      },
      {
        "name": "ثبت وابستگی‌های پروژه با pip",
        "purpose": "آشنایی با نصب، بررسی و ثبت بسته‌ها در محیط مجازی پروژه.",
        "inputs": "محیط مجازی فعال و یک بسته آموزشی مجاز مانند colorama.",
        "outputs": "بسته در همان محیط نصب و فهرست وابستگی‌ها در requirements.txt ثبت می‌شود.",
        "tasks": [
          "محیط مجازی پروژه را فعال کن.",
          "با python -m pip install --upgrade pip ابزار pip را به‌روز کن.",
          "یک بسته آموزشی کوچک مانند colorama را نصب کن.",
          "با python -m pip show colorama مشخصات بسته را ببین.",
          "با python -m pip freeze > requirements.txt وابستگی‌ها را ثبت کن.",
          "محتوای requirements.txt را بازبینی کن.",
          "توضیح بده چرا نصب با python -m pip از اشتباه‌گرفتن pip محیط‌های مختلف جلوگیری می‌کند."
        ],
        "tests": [
          "بسته باید در محیط مجازی فعال نصب شود.",
          "pip show باید نام و نسخه بسته را نشان دهد.",
          "requirements.txt باید نام و نسخه بسته را ثبت کند."
        ]
      }
    ],
    "45": [
      {
        "name": "دفتر ثبت و اصلاح خطاهای برنامه",
        "purpose": "تمرین تشخیص خطای نحوی، زمان اجرا و منطقی با روش بازتولید و اصلاح مرحله‌ای.",
        "inputs": "سه قطعه کد آموزشی که هر کدام یک نوع خطای متفاوت دارند.",
        "outputs": "گزارش کوتاه شامل نوع خطا، محل رخداد، علت و اصلاح.",
        "tasks": [
          "یک خطای نحوی ساده در کد نمونه ایجاد کن و پیام Python را بخوان.",
          "نمونه دوم را طوری بساز که هنگام اجرا ZeroDivisionError بدهد.",
          "نمونه سوم را طوری بنویس که اجرا شود اما نتیجه محاسبه‌اش اشتباه باشد.",
          "برای هر نمونه، ورودی و خروجی واقعی را ثبت کن.",
          "هر بار فقط یک خطا را اصلاح کن.",
          "پس از اصلاح، همان آزمایش را دوباره اجرا کن.",
          "گزارش نهایی را با سه بخش جدا ذخیره کن."
        ],
        "tests": [
          "خطای نحوی باید پیش از اجرای عادی شناسایی شود.",
          "خطای زمان اجرا باید هنگام اجرای دستور مشکل‌دار رخ دهد.",
          "خطای منطقی ممکن است بدون پیام خطا خروجی نادرست تولید کند."
        ]
      },
      {
        "name": "عیب‌یابی محاسبه میانگین",
        "purpose": "استفاده از آزمایش‌های کوچک برای یافتن خطاهای منطقی و مرزی در تابع.",
        "inputs": "فهرست نمره‌ها شامل حالت عادی، یک عضو و فهرست خالی.",
        "outputs": "میانگین درست یا پیام مناسب برای نبود داده.",
        "tasks": [
          "تابع average(scores) را بنویس.",
          "نسخه نخست را با سه نمره عادی اجرا کن.",
          "یک تست برای فهرست تک‌عضوی بنویس.",
          "فهرست خالی را آزمایش کن و علت خطای احتمالی را توضیح بده.",
          "تابع را طوری اصلاح کن که فهرست خالی را پیش از تقسیم بررسی کند.",
          "نتیجه مورد انتظار و واقعی هر تست را در جدول ثبت کن."
        ],
        "tests": [
          "میانگین [60, 80, 100] باید ۸۰ باشد.",
          "میانگین [75] باید ۷۵ باشد.",
          "فهرست خالی نباید ZeroDivisionError ایجاد کند."
        ]
      }
    ],
    "46": [
      {
        "name": "تبدیل ورودی نمره با try و except",
        "purpose": "مدیریت ورودی غیرعددی و تبدیل پیام خطای خام به پیام قابل فهم برای کاربر.",
        "inputs": "ورودی متنی که ممکن است عدد صحیح، اعشاری یا متن نامعتبر باشد.",
        "outputs": "نمره تبدیل‌شده یا پیام خطای روشن.",
        "tasks": [
          "با input یک مقدار متنی دریافت کن.",
          "تبدیل به float را داخل try قرار بده.",
          "برای ValueError یک except جدا بنویس.",
          "در صورت موفقیت نمره را نمایش بده.",
          "آزمایش کن که متن abc به پیام مناسب منجر شود.",
          "آزمایش کن که عدد اعشاری نیز پذیرفته شود."
        ],
        "tests": [
          "ورودی ۸۵ باید به عدد ۸۵٫۰ تبدیل شود.",
          "ورودی ۷۲٫۵ باید پذیرفته شود.",
          "ورودی abc باید مدیریت شود و برنامه با traceback خام به کاربر پاسخ ندهد."
        ]
      },
      {
        "name": "محاسبه‌گر مقاوم در برابر تقسیم بر صفر",
        "purpose": "مدیریت دو خطای رایج تبدیل و تقسیم و تفکیک مسئولیت بخش try از except.",
        "inputs": "دو مقدار متنی که قرار است به عدد اعشاری تبدیل شوند.",
        "outputs": "حاصل تقسیم یا پیام خطای ورودی/قانون محاسبه.",
        "tasks": [
          "دو ورودی را از کاربر دریافت کن.",
          "تبدیل هر دو مقدار به float را در try انجام بده.",
          "پیش از تقسیم، صفر بودن مقسوم‌علیه را بررسی کن.",
          "برای ValueError پیام ورودی نامعتبر بنویس.",
          "برای ZeroDivisionError پیام جداگانه بنویس.",
          "پس از اجرای موفق، حاصل تقسیم را چاپ کن."
        ],
        "tests": [
          "۱۲ تقسیم بر ۳ باید ۴ باشد.",
          "متن غیرعددی باید به پیام ورودی نامعتبر برسد.",
          "مقسوم‌علیه صفر باید پیام جداگانه داشته باشد."
        ]
      }
    ],
    "47": [
      {
        "name": "اعتبارسنج نمره با raise و finally",
        "purpose": "ایجاد آگاهانه خطای اعتبارسنجی و اجرای عملیات پایانی در هر مسیر.",
        "inputs": "یک مقدار متنی یا عددی برای نمره.",
        "outputs": "نمره معتبر یا پیام رد ورودی؛ پیام پایان بررسی در همه حالت‌ها.",
        "tasks": [
          "تابعی به نام validate_score(raw_value) بساز.",
          "ورودی را به float تبدیل کن.",
          "اگر نمره بیرون بازه صفر تا صد بود ValueError با raise ایجاد کن.",
          "در تابع از finally برای نمایش پایان بررسی استفاده کن.",
          "در بخش اصلی برنامه خطا را با except بگیر.",
          "نتیجه معتبر را فقط در صورت موفقیت چاپ کن."
        ],
        "tests": [
          "نمره ۷۵ باید پذیرفته شود.",
          "نمره ۱۰۱ و منفی باید رد شوند.",
          "متن abc باید خطای تبدیل ایجاد کند.",
          "پیام finally در موفقیت و شکست نمایش داده شود."
        ]
      },
      {
        "name": "تقسیم‌کننده با مدیریت کامل خطا",
        "purpose": "تقسیم برنامه به توابع کوچک و مدیریت خطا در لایه مناسب.",
        "inputs": "دو مقدار عددی از ورودی کاربر.",
        "outputs": "حاصل تقسیم یا پیام قابل فهم و پیام پایان نشست.",
        "tasks": [
          "تابع read_number(prompt) را برای تبدیل ورودی بنویس.",
          "تابع divide(a, b) را جداگانه تعریف کن.",
          "در divide اگر b صفر بود ZeroDivisionError ایجاد کن.",
          "در بخش اصلی برنامه دو مقدار را بخوان و تقسیم را فراخوانی کن.",
          "خطای ValueError و ZeroDivisionError را جدا مدیریت کن.",
          "از finally برای پیام پایان عملیات استفاده کن."
        ],
        "tests": [
          "۲۰ تقسیم بر ۴ باید ۵ باشد.",
          "ورودی غیرعددی باید پیام تبدیل داشته باشد.",
          "مقسوم‌علیه صفر باید پیام قانون تقسیم داشته باشد.",
          "finally در هر حالت اجرا شود."
        ]
      }
    ],
    "48": [
      {
        "name": "خطای اختصاصی برای موجودی نامعتبر",
        "purpose": "ساخت استثنای دامنه‌ای که قانون موجودی یک انبار آموزشی را بیان می‌کند.",
        "inputs": "نام کالا و تعداد موجودی.",
        "outputs": "پیام ثبت موجودی یا پیام خطای اختصاصی.",
        "tasks": [
          "کلاس InventoryError را از Exception مشتق کن.",
          "تابعی برای ثبت موجودی بساز.",
          "اگر تعداد منفی بود InventoryError ایجاد کن.",
          "اگر تعداد معتبر بود یک پیام یا دیکشنری نتیجه برگردان.",
          "در بخش اصلی برنامه InventoryError را بگیر.",
          "برای ورودی معتبر و نامعتبر آزمایش جداگانه بنویس."
        ],
        "tests": [
          "تعداد صفر و مثبت مطابق قانون پروژه پذیرفته شود.",
          "تعداد منفی باید InventoryError ایجاد کند.",
          "پیام خطا باید قانون نقض‌شده را روشن توضیح بدهد."
        ]
      },
      {
        "name": "اعتبارسنج داده شاگرد",
        "purpose": "ترکیب چند قانون اعتبارسنجی و استثنای اختصاصی برای داده‌های یک شاگرد.",
        "inputs": "نام شاگرد و نمره.",
        "outputs": "رکورد شاگرد معتبر یا خطای مشخص برای نام یا نمره.",
        "tasks": [
          "کلاس StudentDataError را تعریف کن.",
          "تابع validate_student(name, score) را بساز.",
          "نام خالی یا فقط فاصله را رد کن.",
          "نمره را به عدد تبدیل و بازه صفر تا صد را بررسی کن.",
          "برای داده نامعتبر StudentDataError با توضیح مناسب ایجاد کن.",
          "در محل فراخوانی خطا را بگیر و فقط رکورد معتبر را نمایش بده."
        ],
        "tests": [
          "نام معتبر و نمره ۸۰ باید پذیرفته شود.",
          "نام خالی باید رد شود.",
          "نمره خارج از بازه باید رد شود.",
          "متن غیرعددی برای نمره باید به پیام قابل فهم تبدیل شود."
        ]
      }
    ],
    "49": [
      {
        "name": "دفترچه یادداشت با حالت‌های فایل",
        "purpose": "درک تفاوت خواندن، نوشتن و افزودن متن و جلوگیری از بازنویسی ناخواسته.",
        "inputs": "متن یادداشت و مسیر فایل notes.txt.",
        "outputs": "متن ذخیره‌شده و امکان خواندن دوباره آن.",
        "tasks": [
          "مسیر فایل notes.txt را مشخص کن.",
          "برای ایجاد محتوای تازه از حالت w فقط در فایل آزمایشی استفاده کن.",
          "برای افزودن یادداشت جدید از حالت a استفاده کن.",
          "برای خواندن محتوای ذخیره‌شده از حالت r استفاده کن.",
          "همه فایل‌ها را با with باز کن.",
          "encoding='utf-8' را برای پشتیبانی از فارسی تعیین کن.",
          "تفاوت خروجی حالت w و a را توضیح بده."
        ],
        "tests": [
          "حالت a باید متن قبلی را نگه دارد و متن جدید را اضافه کند.",
          "حالت r نباید محتوا را تغییر دهد.",
          "خواندن و نوشتن فارسی باید با UTF-8 درست باشد."
        ]
      },
      {
        "name": "بررسی امن وجود فایل پیش از نوشتن",
        "purpose": "تمرین انتخاب حالت مناسب و تصمیم‌گیری درباره فایل موجود بدون حذف ناخواسته اطلاعات.",
        "inputs": "مسیر فایل و متن جدید.",
        "outputs": "پیام مشخص درباره ایجاد فایل تازه یا افزودن متن به فایل موجود.",
        "tasks": [
          "با مسیر فایل آزمایشی کار کن.",
          "پیش از انتخاب حالت نوشتن، وجود فایل را بررسی کن.",
          "اگر فایل وجود ندارد آن را ایجاد کن.",
          "اگر فایل موجود است، برای حفظ متن قبلی از حالت a استفاده کن.",
          "محتوا را با UTF-8 ذخیره کن.",
          "فایل را دوباره بخوان و نتیجه را نمایش بده."
        ],
        "tests": [
          "فایل تازه باید ساخته شود.",
          "نوشتن دوباره نباید متن قبلی را پاک کند.",
          "برنامه باید در پایان محتوای ذخیره‌شده را درست بخواند."
        ]
      }
    ],
    "50": [
      {
        "name": "دفترچه یادداشت متنی",
        "purpose": "ساخت برنامه‌ای کوچک برای ذخیره و مشاهده یادداشت‌ها در فایل UTF-8.",
        "inputs": "چند خط یادداشت از کاربر.",
        "outputs": "یادداشت‌ها در فایل ذخیره و سپس نمایش داده می‌شوند.",
        "tasks": [
          "از کاربر دو یا سه خط متن دریافت کن.",
          "هر خط را در فایل notes.txt با حالت a ذخیره کن.",
          "از encoding='utf-8' استفاده کن.",
          "پس از ذخیره، فایل را دوباره با حالت r باز کن.",
          "محتوا را با read یا readlines بخوان.",
          "یادداشت‌ها را با شماره خط نمایش بده.",
          "برنامه را دوباره اجرا کن و ماندگاری یادداشت‌ها را بررسی کن."
        ],
        "tests": [
          "متن فارسی باید بدون خرابی ذخیره شود.",
          "اجرای دوباره باید یادداشت‌های قبلی را حفظ کند.",
          "خطوط ذخیره‌شده باید به ترتیب نمایش داده شوند."
        ]
      },
      {
        "name": "فهرست کارهای روزانه در فایل",
        "purpose": "ذخیره و بازیابی فهرست کارها برای تمرین خواندن خط‌به‌خط و نوشتن.",
        "inputs": "نام سه کار روزانه.",
        "outputs": "فهرست شماره‌گذاری‌شده کارها از فایل بازیابی می‌شود.",
        "tasks": [
          "نام کارها را با input دریافت کن.",
          "هر کار را در یک خط فایل tasks.txt بنویس یا اضافه کن.",
          "برای خواندن از readlines استفاده کن.",
          "خط‌های خالی یا فاصله‌های اضافی را با strip پاک‌سازی کن.",
          "کارها را با شماره مرتب چاپ کن.",
          "در گزارش کوتاه توضیح بده read، readline و readlines چه تفاوتی دارند."
        ],
        "tests": [
          "هر کار باید در خط جدا ذخیره شود.",
          "خط خالی نباید به‌عنوان کار واقعی نمایش داده شود.",
          "خواندن فایل باید ترتیب ثبت کارها را حفظ کند."
        ]
      }
    ],
    "51": [
      {
        "name": "ساختار پوشه پروژه با pathlib",
        "purpose": "استفاده از Path برای ساخت مسیرهای قابل‌حمل و ایجاد پوشه‌های پروژه.",
        "inputs": "نام پروژه و نام پوشه‌های data و reports.",
        "outputs": "ساختار پوشه‌ای پروژه ایجاد و مسیرهای آن نمایش داده می‌شوند.",
        "tasks": [
          "از pathlib کلاس Path را وارد کن.",
          "مسیر اصلی پروژه را با Path تعریف کن.",
          "مسیرهای data و reports را با عملگر / بساز.",
          "با mkdir(parents=True, exist_ok=True) پوشه‌ها را ایجاد کن.",
          "وجود هر پوشه را با exists بررسی کن.",
          "نام و پسوند یک مسیر نمونه را با name و suffix چاپ کن."
        ],
        "tests": [
          "هر دو پوشه باید پس از اجرا وجود داشته باشند.",
          "اجرای دوباره برنامه نباید به‌دلیل موجودبودن پوشه خطا بدهد.",
          "مسیرها نباید با جداکننده دستی سیستم‌عامل ساخته شوند."
        ]
      },
      {
        "name": "مرتب‌سازی و فهرست‌کردن فایل‌های گزارش",
        "purpose": "تمرین پیمایش مسیرها و شناسایی فایل‌ها با pathlib.",
        "inputs": "پوشه reports شامل چند فایل نمونه با پسوندهای متفاوت.",
        "outputs": "فهرست فایل‌های متنی و تعداد آن‌ها.",
        "tasks": [
          "پوشه reports را با Path مشخص کن.",
          "اگر پوشه وجود ندارد آن را ایجاد کن.",
          "چند فایل آزمایشی با پسوندهای .txt و .csv بساز.",
          "با glob یا iterdir محتویات پوشه را پیمایش کن.",
          "فقط فایل‌هایی را انتخاب کن که پسوند .txt دارند.",
          "نام فایل‌ها را نمایش بده و تعداد را بشمار."
        ],
        "tests": [
          "فقط فایل‌های .txt در فهرست نهایی باشند.",
          "پوشه خالی باید خروجی خالی و بدون خطا بدهد.",
          "پوشه‌ها نباید به‌عنوان فایل متنی شمرده شوند."
        ]
      }
    ],
    "52": [
      {
        "name": "دفتر نمرات CSV",
        "purpose": "ذخیره داده‌های جدولی شاگردان و بازیابی ردیف‌ها با ماژول csv.",
        "inputs": "نام شاگرد، مضمون و نمره برای چند رکورد نمونه.",
        "outputs": "فایل students.csv با سرستون‌ها و ردیف‌های داده.",
        "tasks": [
          "ماژول csv را import کن.",
          "فایل students.csv را با newline='' و encoding='utf-8' باز کن.",
          "با DictWriter ستون‌های name، subject و score را تعریف کن.",
          "سرستون را با writeheader بنویس.",
          "برای چند شاگرد ردیف با writerow اضافه کن.",
          "فایل را با DictReader بخوان و ردیف‌ها را نمایش بده."
        ],
        "tests": [
          "فایل باید سرستون‌های درست داشته باشد.",
          "هر شاگرد باید در یک ردیف مستقل ذخیره شود.",
          "متن فارسی باید با UTF-8 درست حفظ شود."
        ]
      },
      {
        "name": "گزارش میانگین نمره از CSV",
        "purpose": "خواندن داده جدولی، تبدیل مقدارها، اعتبارسنجی و تولید گزارش خلاصه.",
        "inputs": "فایل CSV نمونه با ستون‌های name و score.",
        "outputs": "میانگین نمره‌های معتبر و گزارش ردیف‌هایی که داده نامعتبر دارند.",
        "tasks": [
          "فایل ورودی را با DictReader باز کن.",
          "وجود ستون‌های ضروری را بررسی کن.",
          "هر مقدار score را به float تبدیل کن.",
          "نمره بیرون بازه صفر تا صد را نامعتبر بدان.",
          "ردیف معتبر را به فهرست نمره‌ها اضافه کن.",
          "ردیف نامعتبر را با شماره یا نام آن در گزارش خطا ثبت کن.",
          "پیش از میانگین‌گیری خالی‌نبودن فهرست نمره‌ها را بررسی کن.",
          "نتیجه را با DictWriter در فایل summary.csv ذخیره کن."
        ],
        "tests": [
          "رکوردهای معتبر باید در میانگین حساب شوند.",
          "متن غیرعددی و نمره خارج از بازه باید گزارش شوند.",
          "اگر هیچ نمره معتبری نبود، تقسیم بر صفر انجام نشود.",
          "فایل خروجی باید سرستون و داده‌های خلاصه داشته باشد."
        ]
      }
    ]
  }
  );


  // Project briefs for lessons 53–64: two independent, testable projects per lesson.
  Object.assign(projectFocus, {"53":"JSON فارسی و انگلیسی، فایل خالی یا خراب، کلیدهای گمشده و حفظ داده قبلی را آزمایش کن.","54":"نوع ریشه، کلید ضروری، نوع مقدار، فهرست خالی و داده ناسازگار را جداگانه آزمایش کن.","55":"تاریخ معتبر و نامعتبر، سال کبیسه، اختلاف دو تاریخ و قالب نمایش را بررسی کن.","56":"سطوح DEBUG تا CRITICAL، ثبت خطا، قالب پیام و عدم ثبت اطلاعات محرمانه را بررسی کن.","57":"تنظیم موجود و ناموجود، مقدار پیش‌فرض، متغیر محیطی و مسیرهای متفاوت را آزمایش کن.","58":"ثبت، جست‌وجو، ویرایش و گزارش را با داده خالی، فارسی، تکراری و نامعتبر آزمایش کن.","59":"هر تابع را با ورودی عادی، مرزی و نامعتبر تست کن؛ تست‌ها باید مستقل و تکرارپذیر باشند.","60":"تست موفق، تست خطا، setUp، tearDown و اجرای کل مجموعه را بررسی کن.","61":"Breakpoint، Step Over، Step Into، متغیرها و Call Stack را روی یک خطای آزمایشی بررسی کن.","62":"ورودی درست، نوع اشتباه، مقدار None، مقدار بازگشتی و اجرای type checker را بررسی کن.","63":"مقدار پیش‌فرض مستقل، اعتبارسنجی، frozen dataclass و تبدیل با asdict را آزمایش کن.","64":"ثبت داده تکراری، داده ناموجود، قانون اعتبارسنجی، مخزن آزمایشی و جداسازی مسئولیت‌ها را تست کن."});
  Object.assign(projectBlueprints, {"53":[{"name":"دفترچه اطلاعات شاگردان با JSON","purpose":"ذخیره چند رکورد شاگرد در فایل JSON و بازیابی آن‌ها در اجرای بعدی.","inputs":"شناسه، نام، مضمون و نمره چند شاگرد نمونه.","outputs":"فایل students.json با ساختار خوانا و گزارش تعداد رکوردهای ذخیره‌شده.","tasks":["ساختار اصلی را به شکل فهرست دیکشنری‌ها طراحی کن.","فایل را با open و encoding='utf-8' باز کن.","با json.dump داده را ذخیره کن و ensure_ascii=False و indent=4 را به‌کار ببر.","فایل را با json.load دوباره بخوان.","تعداد شاگردان و نام‌ها را چاپ کن.","اگر فایل هنوز وجود ندارد، فهرست خالی را به‌عنوان مقدار آغازین در نظر بگیر."],"tests":["نام فارسی باید پس از ذخیره و خواندن درست باقی بماند.","اجرای دوم نباید بدون تصمیم کاربر داده قبلی را نابود کند.","فایل ناموجود باید به‌صورت کنترل‌شده مدیریت شود."]},{"name":"ذخیره تنظیمات برنامه در JSON","purpose":"ساخت تنظیمات پایدار برای یک برنامه کوچک و بارگذاری آن هنگام شروع.","inputs":"زبان رابط، اندازه فونت، حالت تاریک و تعداد رکوردهای هر صفحه.","outputs":"settings.json و نمایش تنظیمات بارگذاری‌شده.","tasks":["یک دیکشنری تنظیمات پیش‌فرض بساز.","تابع save_settings را با json.dump پیاده‌سازی کن.","تابع load_settings را با json.load بساز.","خطاهای FileNotFoundError و JSONDecodeError را مدیریت کن.","پس از بارگذاری، مقدارهای ضروری را بررسی کن.","اگر تنظیم ناقص بود، مقدار پیش‌فرض مناسب را جایگزین کن."],"tests":["بارگذاری فایل موجود باید مقدارهای ذخیره‌شده را برگرداند.","فایل خراب نباید باعث توقف ناخواسته برنامه شود.","کلید اختیاری ناموجود باید مقدار پیش‌فرض بگیرد."]}],"54":[{"name":"اعتبارسنج پرونده JSON شاگرد","purpose":"تفکیک JSON قابل‌خواندن از داده‌ای که از نظر قانون برنامه معتبر است.","inputs":"پرونده JSON دارای student_id، name، subject و score.","outputs":"گزارش داده معتبر یا فهرست خطاهای هر رکورد.","tasks":["تابع validate_student را تعریف کن.","نوع ریشه و نوع هر رکورد را بررسی کن.","وجود کلیدهای ضروری را کنترل کن.","شناسه باید عدد صحیح و نام باید متن غیرخالی باشد.","نمره را به عدد تبدیل و بازه صفر تا صد را کنترل کن.","خطاهای هر رکورد را با شماره ردیف گزارش کن."],"tests":["رکورد کامل و معتبر پذیرفته شود.","کلید گمشده یا نوع اشتباه رد شود.","نمره خارج از بازه و متن غیرعددی گزارش شود."]},{"name":"تحويل JSON به گزارش جدولی","purpose":"خواندن ساختار تو‌در‌تو و تبدیل داده معتبر به خلاصه قابل نمایش.","inputs":"فایل JSON شامل شاگردان و فهرست نمره‌های هر مضمون.","outputs":"نام شاگرد، تعداد نمره‌ها، میانگین و وضعیت داده.","tasks":["ساختار تو‌در‌توی JSON را رسم کن.","با json.load فایل را بخوان.","برای هر شاگرد فهرست نمره‌ها را بررسی کن.","فقط مقدارهای عددی معتبر را محاسبه کن.","حالت فهرست خالی را بدون تقسیم بر صفر مدیریت کن.","خلاصه را در ترمینال به شکل مرتب چاپ کن."],"tests":["شاگرد دارای چند نمره میانگین درست داشته باشد.","فهرست نمره خالی پیام مناسب بدهد.","رکورد خراب باعث خراب‌شدن گزارش بقیه رکوردهای سالم نشود."]}],"55":[{"name":"محاسبه‌گر فاصله زمانی مطالعه","purpose":"محاسبه مدت مطالعه با datetime و timedelta.","inputs":"زمان شروع و پایان با قالب YYYY-MM-DD HH:MM.","outputs":"مدت مطالعه به ساعت و دقیقه و گزارش روز مطالعه.","tasks":["datetime را از ماژول datetime وارد کن.","متن زمان را با strptime تجزیه کن.","زمان پایان را از شروع کم کن.","اگر زمان پایان زودتر بود، ورودی را رد یا روز بعد را طبق قانون مشخص محاسبه کن.","مدت را به ساعت و دقیقه تبدیل و نمایش بده."],"tests":["زمان معتبر در یک روز درست محاسبه شود.","قالب نامعتبر پیام روشن بدهد.","مدت صفر و بازه عبوری از نیمه‌شب درست مدیریت شود."]},{"name":"یادآور موعد پروژه","purpose":"محاسبه روزهای باقی‌مانده تا یک موعد و تشخیص موعد گذشته.","inputs":"عنوان پروژه و تاریخ موعد.","outputs":"تعداد روزهای باقی‌مانده یا پیام گذشته‌بودن موعد.","tasks":["تاریخ امروز را با date.today دریافت کن.","موعد را با strptime به date تبدیل کن.","اختلاف دو تاریخ را محاسبه کن.","اگر اختلاف مثبت است روزهای باقی‌مانده را نمایش بده.","اگر اختلاف صفر است پیام موعد امروز و اگر منفی است پیام گذشته‌بودن موعد را نشان بده.","قالب تاریخ مورد انتظار را در راهنمای ورودی بنویس."],"tests":["موعد آینده، امروز و گذشته هر سه حالت درست داشته باشند.","تاریخ نامعتبر مدیریت شود.","محاسبه بر اساس روز انجام شود نه ساعت سیستم."]}],"56":[{"name":"گزارش‌گیر رویدادهای برنامه","purpose":"ثبت رویدادهای مهم برنامه در فایل log به‌جای پراکنده‌کردن printها.","inputs":"شروع برنامه، بارگذاری داده، عملیات موفق و خطای کنترل‌شده.","outputs":"فایل app.log با زمان، سطح و پیام هر رویداد.","tasks":["ماژول logging را وارد کن.","basicConfig را با نام فایل و سطح مناسب تنظیم کن.","برای رویدادهای عادی info و برای هشدار warning استفاده کن.","در except از logger.exception برای خطای آزمایشی استفاده کن.","قالب پیام را شامل زمان و سطح تنظیم کن.","از ثبت رمز، کلید خصوصی یا داده شخصی حساس خودداری کن."],"tests":["رویدادهای info و warning در فایل ثبت شوند.","خطا همراه با traceback قابل بررسی باشد.","پیام‌های ثبت‌شده اطلاعات محرمانه نداشته باشند."]},{"name":"ردیابی خطای واردکردن نمره","purpose":"ترکیب اعتبارسنجی ورودی با logging برای بررسی خطاهای یک برنامه آموزشی.","inputs":"نام شاگرد و نمره به شکل متن.","outputs":"پیام کاربرپسند و ثبت جزئیات فنی در فایل log.","tasks":["تابع parse_score را تعریف کن.","تبدیل float را در try/except انجام بده.","نمره خارج از بازه را با ValueError رد کن.","برای ورودی نامعتبر warning ثبت کن.","برای ذخیره موفق نمره info ثبت کن.","پیام فنی را از پیام ساده‌ای که به کاربر نشان می‌دهی جدا نگه دار."],"tests":["نمره معتبر پذیرفته و ثبت شود.","متن غیرعددی در log ثبت و به کاربر پیام مناسب داده شود.","نمره خارج از بازه پذیرفته نشود."]}],"57":[{"name":"تنظیم‌پذیرکردن برنامه با متغیر محیطی","purpose":"جداکردن تنظیمات قابل تغییر از کد برنامه با ماژول os.","inputs":"متغیرهای محیطی APP_LANGUAGE، APP_MODE و APP_PAGE_SIZE.","outputs":"گزارش تنظیمات نهایی و مقدار پیش‌فرض برای متغیرهای تعیین‌نشده.","tasks":["ماژول os را import کن.","با os.getenv هر متغیر را بخوان.","برای مقدارهای ناموجود پیش‌فرض تعیین کن.","مقدار عددی PAGE_SIZE را تبدیل و اعتبارسنجی کن.","تنظیمات را در یک دیکشنری جمع کن.","مقادیر محرمانه را چاپ یا در گزارش ذخیره نکن."],"tests":["تنظیم تعیین‌شده باید خوانده شود.","تنظیم ناموجود باید پیش‌فرض بگیرد.","مقدار غیرعددی یا اندازه صفحه نامعتبر باید مدیریت شود."]},{"name":"بررسی مسیر و پوشه داده برنامه","purpose":"شناخت پوشه کاری و مدیریت مسیر فایل‌های برنامه با os و pathlib.","inputs":"نام پوشه داده و نام فایل خروجی.","outputs":"مسیر کامل، وضعیت وجود پوشه و گزارش ایجاد پوشه آزمایشی.","tasks":["با os.getcwd پوشه کاری فعلی را نمایش بده.","با pathlib مسیر پوشه data را بساز.","وجود پوشه را بررسی کن.","در صورت نیاز پوشه آزمایشی را ایجاد کن.","مسیر فایل خروجی را با عملگر / بساز.","تفاوت مسیر نسبی و مطلق را در گزارش توضیح بده."],"tests":["اجرای دوباره باعث خطای پوشه موجود نشود.","مسیر فایل در پوشه مورد انتظار قرار بگیرد.","برنامه به مسیر ثابت مخصوص یک کامپیوتر وابسته نباشد."]}],"58":[{"name":"مدیریت دانشجو با JSON","purpose":"ساخت یک برنامه کوچک چندعملیاتی برای ثبت، جست‌وجو و گزارش شاگردان.","inputs":"شناسه، نام، مضمون و نمره شاگرد؛ فرمان ثبت یا جست‌وجو.","outputs":"پرونده JSON، نتیجه عملیات و گزارش میانگین نمره‌ها.","tasks":["ساختار پوشه data و فایل students.json را تعیین کن.","توابع load_students و save_students را جدا بنویس.","تابع add_student را با جلوگیری از شناسه تکراری بساز.","تابع find_student را برای جست‌وجوی شناسه پیاده کن.","نمره را در بازه صفر تا صد اعتبارسنجی کن.","گزارش تعداد، میانگین و تعداد قبول‌شده‌ها را بساز.","منطق داده را از input و print جدا نگه دار."],"tests":["ثبت شاگرد تازه و خواندن دوباره داده موفق باشد.","شناسه تکراری رد شود.","جست‌وجوی شناسه ناموجود پیام روشن بدهد.","داده خراب یا فایل ناموجود مدیریت شود."]},{"name":"دفترچه مطالعه و گزارش روزانه","purpose":"ذخیره جلسات مطالعه و تولید خلاصه بر اساس تاریخ و مدت.","inputs":"تاریخ، مضمون، عنوان جلسه و مدت دقیقه‌ای.","outputs":"فایل JSON جلسات و گزارش مجموع دقیقه‌ها به تفکیک مضمون.","tasks":["ساختار هر جلسه را به شکل دیکشنری تعریف کن.","مدت را عدد صحیح مثبت اعتبارسنجی کن.","جلسه را به فهرست داده‌ها اضافه کن.","با datetime تاریخ را اعتبارسنجی کن.","جلسات را در JSON با UTF-8 ذخیره کن.","گزارش مجموع زمان و تعداد جلسه هر مضمون را محاسبه کن."],"tests":["جلسه معتبر ذخیره و بازیابی شود.","مدت صفر یا منفی رد شود.","گزارش چند جلسه یک مضمون را درست جمع کند.","نام مضمون فارسی بدون خرابی باقی بماند."]}],"59":[{"name":"مجموعه تست برای ماشین‌حساب","purpose":"نوشتن آزمون‌های مستقل برای توابع جمع، تقسیم و اعتبارسنجی عدد.","inputs":"ورودی‌های نمونه و مرزی برای هر تابع.","outputs":"گزارش PASS و FAIL برای رفتارهای مورد انتظار.","tasks":["توابع ماشین‌حساب را در فایل calculator.py قرار بده.","فایل test_cases.py بساز.","برای جمع عدد مثبت، منفی و صفر تست بنویس.","برای تقسیم معمولی و تقسیم بر صفر تست طراحی کن.","تست‌ها را طوری بنویس که به ترتیب اجرا وابسته نباشند.","پس از هر تغییر در کد، همه تست‌ها را دوباره اجرا کن."],"tests":["نتیجه جمع با مقدار مورد انتظار برابر باشد.","تقسیم بر صفر استثنای مورد انتظار ایجاد کند.","اجرای دوباره تست‌ها نتیجه یکسان بدهد."]},{"name":"آزمون اعتبارسنجی پرونده شاگرد","purpose":"آزمایش قوانین نام، شناسه و نمره بدون نیاز به رابط کاربری.","inputs":"رکوردهای معتبر و نامعتبر شاگرد.","outputs":"نتیجه هر تست و فهرست خطاهای شناسایی‌شده.","tasks":["تابع validate_student را مستقل از input بنویس.","برای نام خالی و نام معتبر تست طراحی کن.","برای نمره ۰، ۷۰ و ۱۰۰ تست مرزی بنویس.","برای نمره منفی، بالاتر از صد و متن تست بنویس.","برای شناسه تکراری سناریوی تست بساز.","نام تست‌ها را توصیفی انتخاب کن."],"tests":["همه حالت‌های معتبر پذیرفته شوند.","همه حالت‌های نامعتبر رد شوند.","تست‌ها بدون دخالت دستی قابل اجرا باشند."]}],"60":[{"name":"بسته تست unittest برای نمره‌ها","purpose":"استفاده از unittest برای ساخت مجموعه تست قابل اجرا و تکرار.","inputs":"توابع محاسبه میانگین و تعیین وضعیت قبولی.","outputs":"گزارش تعداد تست‌های موفق و ناموفق در ترمینال.","tasks":["تابع‌ها را در grades.py قرار بده.","فایل test_grades.py بساز و unittest را وارد کن.","کلاس تست از unittest.TestCase بساز.","با assertEqual میانگین و وضعیت قبولی را بررسی کن.","با assertRaises خطای نمره نامعتبر را تست کن.","در صورت نیاز setUp را برای داده مشترک استفاده کن.","تست‌ها را با python -m unittest اجرا کن."],"tests":["میانگین چند نمره درست محاسبه شود.","نمره ۷۰ مطابق قانون قبولی باشد.","نمره خارج از بازه ValueError بدهد.","تمام تست‌ها از خط فرمان اجرا شوند."]},{"name":"تست چرخه مدیریت کتاب","purpose":"آزمایش ثبت، جست‌وجو، امانت و بازگرداندن کتاب با unittest.","inputs":"کتاب نمونه و عملیات روی شناسه آن.","outputs":"گزارش تست برای مسیرهای موفق و خطا.","tasks":["کلاس یا توابع مدیریت کتاب را در فایل جدا بساز.","کلاس LibraryTests را از TestCase مشتق کن.","در setUp یک کتابخانه تازه و داده آزمایشی بساز.","ثبت کتاب و جست‌وجوی موفق را تست کن.","امانت‌دادن دوباره یک کتاب را با assertRaises بررسی کن.","بازگرداندن کتاب را تست کن.","برای هر تست وضعیت مستقل ایجاد کن."],"tests":["کتاب ثبت‌شده پیدا شود.","شناسه تکراری طبق قانون رد شود.","کتاب امانت‌رفته دوباره امانت داده نشود.","پس از بازگرداندن، وضعیت available درست باشد."]}],"61":[{"name":"تمرین Debugger روی برنامه نمرات","purpose":"یادگیری توقف برنامه و بررسی مقدار متغیرها به‌صورت مرحله‌ای در VS Code.","inputs":"فهرست نمره‌های آزمایشی شامل یک مقدار مرزی.","outputs":"یادداشت علت یک خطای منطقی و نسخه اصلاح‌شده تابع.","tasks":["یک تابع محاسبه میانگین با خطای منطقی عمدی و بی‌خطر بساز.","در خط محاسبه breakpoint بگذار.","برنامه را با Run and Debug اجرا کن.","با Step Over خط‌به‌خط پیش برو.","مقادیر متغیرها را در بخش Variables بررسی کن.","Call Stack را مشاهده کن و محل فراخوانی تابع را پیدا کن.","خطا را اصلاح و همان ورودی را دوباره اجرا کن."],"tests":["بتوانی محل توقف و مقدار متغیر را نشان بدهی.","علت اختلاف خروجی واقعی و مورد انتظار را توضیح بدهی.","نسخه اصلاح‌شده خروجی درست بدهد."]},{"name":"ردیابی فراخوانی توابع","purpose":"درک مسیر اجرای چند تابع و استفاده از Step Into و Step Out.","inputs":"برنامه آزمایشی شامل main و چند تابع محاسباتی.","outputs":"نقشه کوتاه مسیر فراخوانی و گزارش مقدارهای برگشتی.","tasks":["سه تابع کوچک و مرتبط تعریف کن.","از تابع main آن‌ها را فراخوانی کن.","روی فراخوانی تابع breakpoint بگذار.","با Step Into وارد تابع شو.","با Step Out به محل فراخوانی برگرد.","مقدار return هر تابع را در پنجره Variables بررسی کن.","یادداشت کن کدام تابع مسئول هر محاسبه است."],"tests":["ترتیب فراخوانی تابع‌ها درست توضیح داده شود.","مقدار ورودی و خروجی هر تابع مشخص باشد.","هیچ تغییری در داده‌ها صرفاً برای پنهان‌کردن خطا انجام نشود."]}],"62":[{"name":"دفتر محاسبات با Type Hints","purpose":"افزودن نوع ورودی و خروجی برای خواناترشدن توابع و تشخیص خطاهای احتمالی.","inputs":"دو عدد و یک عملگر ساده.","outputs":"نتیجه عددی یا پیام خطای ورودی نامعتبر.","tasks":["تابع add با پارامترهای float و خروجی float تعریف کن.","تابع divide را با نوع بازگشتی مناسب بساز.","نوع ورودی‌ها را در امضای تابع بنویس.","برای تابعی که چیزی برنمی‌گرداند از None استفاده کن.","در صورت نصب بودن ابزار type checker، آن را روی فایل اجرا کن.","توضیح بده Type Hint به‌تنهایی جای اعتبارسنجی زمان اجرا را نمی‌گیرد."],"tests":["تابع‌ها برای ورودی عددی خروجی درست بدهند.","تقسیم بر صفر مدیریت شود.","نوع‌های اعلام‌شده با رفتار واقعی تابع سازگار باشند."]},{"name":"فهرست شاگردان با نوع‌های دقیق","purpose":"استفاده از list، dict و Optional یا نوع‌های جدید برای مستندسازی داده‌ها.","inputs":"شناسه شاگرد، نام و نمره.","outputs":"رکورد شاگرد با نوع‌های مشخص و جست‌وجویی که ممکن است None برگرداند.","tasks":["نوع StudentRecord را با dict یا TypedDict ساده تعریف کن.","تابع create_student را با نوع پارامتر و خروجی بنویس.","تابع find_student را طوری تایپ کن که نبودن شاگرد را نیز نشان بدهد.","برای فهرست شاگردان نوع list مشخص کن.","ورودی را در زمان اجرا جداگانه اعتبارسنجی کن.","چند مثال درست و نادرست برای بررسی نوع بنویس."],"tests":["تابع جست‌وجو برای شناسه موجود رکورد برگرداند.","شناسه ناموجود نتیجه None بدهد.","مقدار نمره نامعتبر با اعتبارسنجی رد شود."]}],"63":[{"name":"مدل داده‌ای کتاب با dataclass","purpose":"تعریف مدل خوانا برای کتاب با dataclass و مقدارهای پیش‌فرض مستقل.","inputs":"شناسه، عنوان، نویسنده و وضعیت موجودبودن.","outputs":"اشیای Book و خلاصه اطلاعات آن‌ها.","tasks":["dataclass و field را وارد کن.","کلاس Book را با نوع فیلدها تعریف کن.","برای برچسب‌ها از field(default_factory=list) استفاده کن.","در __post_init__ عنوان خالی و شناسه نامعتبر را رد کن.","متد summary برای نمایش اطلاعات بساز.","دو نمونه بساز و استقلال فهرست برچسب‌ها را آزمایش کن."],"tests":["دو شیء باید فهرست برچسب مستقل داشته باشند.","عنوان خالی رد شود.","خلاصه هر کتاب اطلاعات همان شیء را نمایش بدهد."]},{"name":"پرونده شاگرد قابل ذخیره در JSON","purpose":"ترکیب dataclass، اعتبارسنجی و تبدیل شیء به دیکشنری.","inputs":"شناسه، نام و نمره شاگرد.","outputs":"شیء Student معتبر و پرونده JSON قابل بازیابی.","tasks":["کلاس Student را با @dataclass تعریف کن.","در __post_init__ نام و بازه نمره را اعتبارسنجی کن.","متد passed برای وضعیت قبولی بساز.","با dataclasses.asdict شیء را به دیکشنری تبدیل کن.","داده را با json.dump در فایل ذخیره کن.","فایل را بخوان و رکوردها را به نمونه‌های Student تبدیل کن."],"tests":["شناسه کمتر از مقدار تعیین‌شده و نام خالی رد شود.","نمره خارج از بازه رد شود.","داده معتبر پس از ذخیره و بازیابی مقدارهای اصلی را حفظ کند."]}],"64":[{"name":"مدیریت کتابخانه با Model و Service","purpose":"ساخت برنامه‌ای کوچک با جداسازی مدل داده، ذخیره‌سازی و قانون‌های امانت.","inputs":"اطلاعات کتاب و فرمان ثبت، امانت یا بازگرداندن.","outputs":"وضعیت کتاب‌ها و پیام نتیجه عملیات.","tasks":["مدل Book را با dataclass تعریف کن.","کلاس BookRepository را برای نگهداری و جست‌وجوی داده بساز.","کلاس LibraryService را برای قانون‌های ثبت و امانت بساز.","Repository را از طریق سازنده به Service بده.","برای شناسه تکراری و کتاب ناموجود خطای مشخص ایجاد کن.","یک FakeRepository برای تست Service بنویس.","ورودی و چاپ را در main نگه دار."],"tests":["ثبت کتاب معتبر موفق شود.","شناسه تکراری رد شود.","کتاب ناموجود امانت داده نشود.","Service با FakeRepository بدون فایل واقعی تست شود."]},{"name":"سیستم ثبت‌نام دوره با ظرفیت","purpose":"ترکیب dataclass، مجموعه‌ها، Repository و Service برای کنترل ثبت‌نام.","inputs":"کد دوره، ظرفیت و شناسه شاگرد.","outputs":"فهرست شناسه‌های ثبت‌نام‌شده و پیام موفقیت یا خطا.","tasks":["مدل Course را با student_ids از نوع set تعریف کن.","برای مجموعه پیش‌فرض از field(default_factory=set) استفاده کن.","CourseRepository را برای ثبت و بازیابی دوره بساز.","EnrollmentService را برای اجرای قانون ظرفیت بساز.","ثبت‌نام تکراری و دوره ناموجود را رد کن.","برای ظرفیت پر خطای روشن ایجاد کن.","یک مخزن آزمایشی برای تست Service آماده کن."],"tests":["ثبت‌نام تا سقف ظرفیت موفق باشد.","شناسه تکراری دوباره ثبت نشود.","ثبت‌نام پس از پرشدن ظرفیت رد شود.","دو دوره مجموعه شناسه مستقل داشته باشند."]}]});


  // Project briefs for lessons 65–76: two detailed practical projects per lesson.
  Object.assign(projectFocus, {"65":"فهرست خالی و غیرخالی، پیمایش چندباره، iter() و next() و پایان StopIteration را آزمایش کن.","66":"Generator باید مقدارها را تنبل تولید کند؛ مصرف تدریجی، توقف و ورودی خالی را آزمایش کن.","67":"نتیجه comprehension را با حلقه معمولی مقایسه کن؛ شرط، ترتیب و خوانایی را بررسی کن.","68":"حفظ خروجی تابع، اجرای wrapper، چند decorator و مدیریت خطا را آزمایش کن.","69":"بسته‌شدن منبع در حالت موفق و خطا، __enter__ و __exit__ و فایل UTF-8 را بررسی کن.","70":"آرگومان ضروری، اختیاری، نوع ورودی، مقدار پیش‌فرض و پیام --help را آزمایش کن.","71":"الگوی تطبیق، عدم تطبیق، گروه‌ها، متن فارسی/انگلیسی و ورودی خالی را بررسی کن.","72":"کلید ناموجود، شمارش تکرار، مقدار پیش‌فرض و ترتیب عناصر را آزمایش کن.","73":"ساخت جدول، پارامترگذاری پرس‌وجو، ثبت، خواندن، ویرایش و حذف را بررسی کن.","74":"رابطه یک‌به‌چند، کلید خارجی، رکورد مرتبط و حذف محدودشده را آزمایش کن.","75":"تراکنش موفق و ناموفق، rollback، GROUP BY، COUNT و میانگین را بررسی کن.","76":"چرخه کامل کتاب و امانت را با داده تکراری، شناسه ناموجود و پایگاه داده تازه آزمایش کن."});
  Object.assign(projectBlueprints, {"65":[{"name":"ساخت Iterator سفارشی برای فهرست کتاب‌ها","purpose":"درک پروتکل Iterator و پیاده‌سازی __iter__ و __next__ در یک کلاس کوچک.","inputs":"فهرست عنوان کتاب‌ها و درخواست پیمایش آن‌ها.","outputs":"عنوان کتاب‌ها یکی‌یکی و به ترتیب نمایش داده می‌شوند.","tasks":["کلاس BookShelf را بساز و فهرست کتاب‌ها را در آن نگه دار.","متد __iter__ را طوری تعریف کن که یک iterator برگرداند.","برای تمرین، کلاس BookIterator جداگانه بساز.","در __next__ مقدار بعدی را برگردان.","پس از پایان داده‌ها StopIteration ایجاد کن.","نمونه را با for و next آزمایش کن."],"tests":["فهرست دارای چند کتاب باید به ترتیب پیمایش شود.","فهرست خالی باید فوراً پایان iterator را نشان بدهد.","پس از آخرین عنصر، StopIteration رخ دهد."]},{"name":"پیمایش صفحه‌ای رکوردهای شاگردان","purpose":"شبیه‌سازی خواندن داده‌ها در بسته‌های کوچک با استفاده از iterator.","inputs":"فهرست شاگردان و اندازه هر صفحه.","outputs":"هر بار فقط یک صفحه از رکوردها نمایش داده می‌شود.","tasks":["فهرست نمونه‌ای از دیکشنری‌های شاگرد بساز.","تابع یا کلاس iterator برای بسته‌بندی داده‌ها طراحی کن.","اندیس فعلی را نگهداری کن.","در هر next حداکثر اندازه صفحه را برگردان.","وقتی داده‌ای باقی نماند StopIteration ایجاد کن.","تفاوت iterable و iterator را در گزارش بنویس."],"tests":["تعداد صفحه‌ها برای اندازه‌های مختلف درست باشد.","صفحه آخر می‌تواند کوچک‌تر از اندازه تعیین‌شده باشد.","اندازه صفر یا منفی باید رد شود."]}],"66":[{"name":"Generator خواندن خط‌های فایل","purpose":"خواندن تدریجی داده‌ها با yield بدون بارگذاری کل فایل در حافظه.","inputs":"فایل متنی آزمایشی با چند خط فارسی و انگلیسی.","outputs":"هر خط به‌صورت جداگانه تولید و پردازش می‌شود.","tasks":["تابع read_lines را با yield تعریف کن.","فایل را با with و encoding='utf-8' باز کن.","در هر تکرار یک خط را yield کن.","خطوط خالی را طبق قانون مشخص حذف یا حفظ کن.","Generator را با for مصرف کن.","توضیح بده چرا generator پس از مصرف تمام می‌شود."],"tests":["ترتیب خط‌ها حفظ شود.","فایل خالی هیچ خطی تولید نکند.","فایل بسته‌شدن خودکار را پس از پایان پیمایش رعایت کند."]},{"name":"تولید تدریجی گزارش نمرات","purpose":"محاسبه و تولید گزارش هر شاگرد به‌صورت تنبل، به‌جای ساخت همه گزارش‌ها یک‌جا.","inputs":"Iterable از رکوردهای شاگرد شامل نام و نمره‌ها.","outputs":"یک گزارش خلاصه برای هر شاگرد در هر مرحله.","tasks":["تابع student_reports را با yield تعریف کن.","برای هر رکورد میانگین را محاسبه کن.","اگر نمره‌ای وجود ندارد مقدار مناسب گزارش کن.","خروجی را به شکل دیکشنری شامل نام و میانگین تولید کن.","با next فقط دو گزارش نخست را دریافت کن.","سپس با for باقی گزارش‌ها را مصرف کن."],"tests":["هر شاگرد دقیقاً یک گزارش تولید کند.","فهرست نمره خالی باعث تقسیم بر صفر نشود.","Generator فقط هنگام درخواست، گزارش بعدی را بسازد."]}],"67":[{"name":"پاک‌سازی و فیلتر فهرست نام‌ها","purpose":"تمرین list comprehension و شرط برای تبدیل و انتخاب داده‌ها.","inputs":"فهرست نام‌هایی با فاصله اضافی و چند مقدار خالی.","outputs":"فهرست نام‌های پاک‌سازی‌شده و معتبر.","tasks":["فهرست نمونه‌ای شامل نام معتبر و خالی بساز.","با strip فاصله‌های اطراف را حذف کن.","با comprehension نام‌های خالی را کنار بگذار.","نسخه‌ای با شرط if برای نام‌های بلندتر از حد تعیین‌شده بساز.","همین نتیجه را با حلقه معمولی تولید کن.","خوانایی و تفاوت دو روش را مقایسه کن."],"tests":["فاصله ابتدا و انتها حذف شود.","نام خالی در خروجی نباشد.","ترتیب نام‌های اصلی حفظ شود."]},{"name":"ساخت جدول نمرات با Dict و Set Comprehension","purpose":"تولید ساختارهای داده مشتق‌شده از فهرست رکوردها.","inputs":"فهرست رکوردهای شاگرد شامل نام، مضمون و نمره.","outputs":"دیکشنری نام به نمره و مجموعه مضمون‌های یکتا.","tasks":["داده‌های نمونه را به شکل فهرست دیکشنری تعریف کن.","با dict comprehension نگاشت نام به نمره بساز.","با set comprehension مضمون‌های یکتا را استخراج کن.","با شرط فقط نمره‌های معتبر را نگه دار.","یک nested comprehension ساده برای ساخت جدول تمرینی بنویس.","در صورت پیچیده‌شدن کد، آن را به حلقه یا تابع ساده‌تر تبدیل کن."],"tests":["کلیدهای دیکشنری نام شاگردان باشند.","مضمون تکراری فقط یک بار در set دیده شود.","رکورد نامعتبر وارد نتیجه نشود."]}],"68":[{"name":"Decorator ثبت زمان اجرای تابع","purpose":"ساخت decorator برای اندازه‌گیری مدت اجرای یک تابع آزمایشی.","inputs":"تابع ساده محاسبه‌ای و ورودی‌های آن.","outputs":"نتیجه اصلی تابع همراه با مدت اجرای تقریبی.","tasks":["ماژول time را وارد کن.","تابع decorator را تعریف کن.","داخل آن تابع wrapper بساز.","زمان شروع و پایان را با perf_counter ثبت کن.","تابع اصلی را با همان آرگومان‌ها و مقدار بازگشتی اجرا کن.","از functools.wraps برای حفظ metadata استفاده کن.","decorator را با @ روی تابع آزمایشی قرار بده."],"tests":["خروجی تابع اصلی تغییر نکند.","نام و docstring تابع با wraps حفظ شود.","decorator برای تابع دارای آرگومان نیز کار کند."]},{"name":"Decorator اعتبارسنجی ورودی تابع","purpose":"جداکردن یک قانون اعتبارسنجی تکراری از منطق اصلی چند تابع.","inputs":"توابعی که باید مقدار عددی مثبت دریافت کنند.","outputs":"اجرای تابع در صورت معتبر بودن ورودی یا ValueError با پیام روشن.","tasks":["decorator validate_positive را بساز.","wrapper را با functools.wraps تزئین کن.","آرگومان‌های تابع را با *args و **kwargs دریافت کن.","قانون مثبت‌بودن مقدار هدف را بررسی کن.","در صورت نامعتبر بودن ValueError ایجاد کن.","decorator را روی دو تابع مستقل استفاده کن."],"tests":["عدد مثبت به تابع برسد.","صفر و عدد منفی رد شوند.","نام تابع و docstring اصلی باقی بماند.","خطای تابع اصلی به‌اشتباه پنهان نشود."]}],"69":[{"name":"مدیریت امن فایل با Context Manager","purpose":"درک مدیریت منابع و اطمینان از بسته‌شدن فایل پس از استفاده.","inputs":"نام فایل متنی و محتوای نمونه.","outputs":"فایل خوانده یا نوشته‌شده با منبعی که پس از with بسته شده است.","tasks":["فایل آزمایشی را با with open باز کن.","متن فارسی را با UTF-8 بنویس.","فایل را در یک بلوک with جداگانه بخوان.","وضعیت file.closed را پس از بلوک بررسی کن.","یک خطای کنترل‌شده داخل بلوک ایجاد کن.","توضیح بده چرا فایل حتی پس از خطا بسته می‌شود."],"tests":["متن فارسی درست ذخیره و خوانده شود.","فایل پس از خروج از with بسته باشد.","بسته‌شدن فایل در مسیر استثنا نیز انجام شود."]},{"name":"Context Manager سفارشی برای گزارش عملیات","purpose":"پیاده‌سازی __enter__ و __exit__ برای ثبت شروع و پایان یک عملیات.","inputs":"نام عملیات و بلوک کاری آزمایشی.","outputs":"پیام شروع، پایان و وضعیت موفق یا دارای خطا.","tasks":["کلاس OperationLog را تعریف کن.","نام عملیات را در سازنده بگیر.","در __enter__ زمان یا پیام شروع را ثبت کن و self را برگردان.","در __exit__ پایان عملیات را ثبت کن.","پارامترهای exception را بررسی و رفتار را توضیح بده.","به‌صورت پیش‌فرض استثنا را پنهان نکن؛ False یا None برگردان.","کلاس را با with استفاده کن."],"tests":["در اجرای موفق شروع و پایان ثبت شود.","در صورت خطا پایان عملیات ثبت شود.","استثنا به بیرون منتقل شود مگر اینکه آگاهانه سیاست دیگری تعریف شده باشد."]}],"70":[{"name":"ابزار خط فرمان تبدیل واحد","purpose":"ساخت برنامه قابل اجرا از ترمینال با argparse.","inputs":"عدد، واحد مبدأ و واحد مقصد از آرگومان‌های خط فرمان.","outputs":"مقدار تبدیل‌شده یا پیام راهنما.","tasks":["argparse را وارد کن.","ArgumentParser با توضیح برنامه بساز.","آرگومان عددی با type=float تعریف کن.","آرگومان‌های مبدأ و مقصد را با choices محدود کن.","تابع تبدیل را جدا از argparse بنویس.","با parse_args ورودی را دریافت کن.","نمونه اجرای دستور را در راهنما ثبت کن."],"tests":["تبدیل معتبر نتیجه درست بدهد.","واحد ناشناخته توسط argparse رد شود.","اجرای --help توضیح و نمونه آرگومان‌ها را نشان بدهد."]},{"name":"ابزار گزارش‌گیری از فایل نمرات","purpose":"ساخت CLI برای انتخاب فایل، تعیین خروجی و فیلتر حداقل نمره.","inputs":"مسیر فایل CSV، حداقل نمره و گزینه نمایش جزئیات.","outputs":"گزارش نمرات مطابق آرگومان‌های واردشده.","tasks":["parser و آرگومان --file را بساز.","آرگومان --min-score را با type=float تعریف کن.","گزینه --verbose را با action='store_true' اضافه کن.","مسیر فایل را بررسی کن.","داده‌ها را بخوان و نمره‌ها را اعتبارسنجی کن.","گزارش خلاصه و در حالت verbose جزئیات را نمایش بده.","کد خروج مناسب برای موفقیت یا خطا برگردان."],"tests":["فایل موجود و دارای داده معتبر پردازش شود.","فایل ناموجود پیام قابل فهم بدهد.","حداقل نمره نامعتبر رد شود.","حالت verbose جزئیات بیشتری نمایش دهد."]}],"71":[{"name":"اعتبارسنجی قالب ایمیل نمونه","purpose":"آشنایی با re برای بررسی ساختار ساده متن؛ این تمرین جایگزین اعتبارسنجی کامل سرویس ایمیل نیست.","inputs":"فهرست رشته‌های نمونه شامل قالب‌های ساده و نادرست.","outputs":"نتیجه تطبیق الگو برای هر رشته.","tasks":["ماژول re را وارد کن.","یک الگوی آموزشی ساده با re.compile بساز.","برای تطبیق کامل از fullmatch استفاده کن.","برای نمونه‌ها نتیجه درست یا نادرست را گزارش کن.","گروه‌های نام‌گذاری‌شده را برای بخش‌های قابل استخراج تمرین کن.","محدودیت الگوی ساده را در توضیح پروژه بنویس."],"tests":["نمونه دارای ساختار مورد انتظار تطبیق شود.","رشته ناقص یا دارای فاصله نامجاز رد شود.","تطبیق جزئی به‌جای تطبیق کامل پذیرفته نشود."]},{"name":"استخراج کد و شماره از متن گزارش","purpose":"استفاده از گروه‌های Regex برای استخراج الگوهای ساختاریافته از متن.","inputs":"چند خط متن گزارش با شناسه‌های نمونه مانند ST-204 و شماره‌های ساده.","outputs":"فهرست شناسه‌ها و شماره‌های پیدا شده.","tasks":["الگوی شناسه را با گروه‌بندی تعریف کن.","با re.findall همه شناسه‌ها را استخراج کن.","برای هر تطبیق از named groups در re.finditer استفاده کن.","شماره خط یا موقعیت تطبیق را ثبت کن.","متن فاقد شناسه را نیز پردازش کن.","الگو را طوری بنویس که فقط قالب تعیین‌شده را بپذیرد."],"tests":["چند شناسه در یک متن پیدا شوند.","شناسه ناقص یا دارای قالب نادرست رد شود.","متن خالی خروجی خالی بدهد."]}],"72":[{"name":"شمارنده واژه‌ها با Counter","purpose":"استفاده از collections.Counter برای شمارش تکرار واژه‌ها.","inputs":"متن کوتاه فارسی یا انگلیسی.","outputs":"تعداد تکرار هر واژه و پرتکرارترین واژه‌ها.","tasks":["Counter را از collections وارد کن.","متن را به واژه‌ها تقسیم کن.","در صورت نیاز حروف انگلیسی را یک‌دست کن.","Counter را از فهرست واژه‌ها بساز.","با most_common پنج واژه پرتکرار را نمایش بده.","اثر نشانه‌گذاری و تفاوت نیم‌فاصله را در داده فارسی بررسی کن."],"tests":["واژه تکراری تعداد درست داشته باشد.","متن خالی خطا ایجاد نکند.","واژه‌ها مطابق روش پاک‌سازی انتخاب‌شده شمرده شوند."]},{"name":"گروه‌بندی شاگردان با defaultdict","purpose":"گروه‌بندی رکوردها بر اساس مضمون بدون بررسی دستی وجود کلید.","inputs":"فهرست رکوردهای شاگرد شامل نام و مضمون.","outputs":"دیکشنری مضمون به فهرست نام شاگردان.","tasks":["defaultdict را از collections وارد کن.","آن را با list به‌عنوان factory بساز.","رکوردها را پیمایش کن.","نام هر شاگرد را در کلید مضمون اضافه کن.","نتیجه را به ترتیب کلیدها نمایش بده.","تفاوت defaultdict و dict معمولی با setdefault را توضیح بده."],"tests":["مضمون تازه بدون خطا ایجاد شود.","چند شاگرد یک مضمون در یک فهرست جمع شوند.","ورودی خالی دیکشنری خالی تولید کند."]}],"73":[{"name":"پایگاه داده دفتر کتابخانه با SQLite","purpose":"ساخت جدول و اجرای عملیات CRUD با کتابخانه sqlite3.","inputs":"شناسه، عنوان، نویسنده و تعداد نسخه کتاب.","outputs":"رکوردهای ذخیره‌شده در فایل library.db و امکان بازیابی آن‌ها.","tasks":["sqlite3 را وارد و اتصال به library.db را ایجاد کن.","با CREATE TABLE جدول books را بساز.","ستون id را PRIMARY KEY قرار بده.","برای title و author نوع مناسب تعیین کن.","برای ثبت داده از INSERT با placeholder استفاده کن.","برای خواندن از SELECT و fetchall استفاده کن.","اتصال را در پایان ببند یا از context manager مناسب استفاده کن."],"tests":["جدول در اجرای نخست ساخته شود.","کتاب ثبت‌شده با SELECT پیدا شود.","عنوان دارای apostrophe بدون شکستن پرس‌وجو ذخیره شود.","مقادیر از طریق parameter binding وارد شوند."]},{"name":"برنامه مدیریت تماس‌ها با SQLite","purpose":"پیاده‌سازی چهار عملیات پایه روی جدول مخاطبان.","inputs":"نام، شماره نمونه، و شناسه رکورد.","outputs":"ثبت، جست‌وجو، ویرایش و حذف رکورد در پایگاه داده.","tasks":["جدول contacts با id و name و phone بساز.","تابع add_contact را بنویس.","تابع find_contact را با شناسه بساز.","تابع update_contact را برای تغییر نام یا شماره پیاده کن.","تابع delete_contact را بنویس.","همه ورودی‌ها را با placeholder به SQL بده.","برای هر عملیات تعداد ردیف‌های تغییرکرده را بررسی کن."],"tests":["ثبت و جست‌وجوی مخاطب موفق باشد.","شناسه ناموجود پیام مناسب بدهد.","ویرایش فقط رکورد هدف را تغییر دهد.","حذف رکورد هدف را پاک کند و سایر رکوردها باقی بمانند."]}],"74":[{"name":"پایگاه داده شاگرد و مضمون با رابطه","purpose":"طراحی رابطه یک‌به‌چند میان مضمون و شاگردان یا ثبت‌نام‌ها با کلید خارجی.","inputs":"رکورد مضمون و چند ثبت‌نام نمونه.","outputs":"جداول مرتبط و گزارش شاگردان هر مضمون.","tasks":["جدول subjects را با کلید اصلی بساز.","جدول enrollments را با subject_id بساز.","PRAGMA foreign_keys = ON را برای هر اتصال فعال کن.","کلید خارجی را به subjects(id) متصل کن.","ابتدا مضمون و سپس ثبت‌نام‌ها را درج کن.","با JOIN نام مضمون و اطلاعات ثبت‌نام را بخوان.","قانون حذف یا محدودیت رکورد مرتبط را توضیح بده."],"tests":["ثبت‌نام با subject_id معتبر پذیرفته شود.","شناسه مضمون ناموجود به‌دلیل foreign key رد شود.","JOIN رکوردهای مرتبط درست را نمایش بدهد."]},{"name":"مدیریت سفارش و اقلام سفارش","purpose":"مدل‌سازی رابطه یک سفارش با چند قلم کالا و استفاده از JOIN.","inputs":"سفارش نمونه و چند قلم کالا با تعداد و قیمت.","outputs":"فاکتور شامل اطلاعات سفارش و اقلام آن.","tasks":["جدول orders را طراحی کن.","جدول order_items را با order_id به‌عنوان foreign key بساز.","یک سفارش و چند قلم برای آن ثبت کن.","با JOIN اطلاعات سفارش و اقلام را بخوان.","مجموع هر قلم را با quantity * unit_price محاسبه کن.","در صورت نیاز قانون ON DELETE را آگاهانه انتخاب کن."],"tests":["یک سفارش چند قلم داشته باشد.","قلم مرتبط با سفارش معتبر ثبت شود.","قلم با order_id ناموجود رد شود.","فاکتور فقط اقلام همان سفارش را نشان بدهد."]}],"75":[{"name":"ثبت چندمرحله‌ای با تراکنش","purpose":"استفاده از transaction برای اطمینان از کامل‌بودن عملیات مرتبط.","inputs":"عملیات انتقال نسخه کتاب از یک بخش به بخش دیگر یا ثبت سفارش و اقلام آن.","outputs":"همه تغییرات با هم ثبت یا در صورت خطا لغو می‌شوند.","tasks":["دو جدول آزمایشی با موجودی یا سفارش بساز.","یک اتصال SQLite ایجاد کن.","عملیات چندمرحله‌ای را در یک تراکنش انجام بده.","در صورت موفقیت commit کن.","در صورت استثنا rollback انجام بده.","پس از خطا داده‌ها را دوباره بخوان و نتیجه را بررسی کن.","از context manager اتصال به‌صورت درست استفاده کن."],"tests":["عملیات موفق همه تغییرات را ذخیره کند.","خطای عمدی در مرحله دوم باعث لغو تغییرات قبلی همان تراکنش شود.","داده نهایی با قانون موجودی سازگار باشد."]},{"name":"گزارش آماری فروش با SQL","purpose":"ساخت گزارش با GROUP BY، COUNT، SUM و AVG.","inputs":"جدول سفارش‌ها یا فروش‌های نمونه با تاریخ، محصول و مبلغ.","outputs":"مجموع فروش، تعداد سفارش و میانگین مبلغ به تفکیک محصول.","tasks":["جدول sales را با داده آزمایشی بساز.","داده چند محصول و چند تاریخ درج کن.","با COUNT تعداد سفارش‌ها را حساب کن.","با SUM مجموع مبلغ را محاسبه کن.","با AVG میانگین را بساز.","با GROUP BY گزارش محصولی تولید کن.","برای فیلتر گروه‌ها در صورت نیاز HAVING استفاده کن."],"tests":["مجموع و میانگین با محاسبه دستی چند ردیف تطبیق کند.","گروه‌های جداگانه درست تشکیل شوند.","جدول خالی بدون خطای برنامه مدیریت شود."]}],"76":[{"name":"سیستم مدیریت کتابخانه با SQLite","purpose":"ساخت یک برنامه کوچک و منظم برای مدیریت کتاب، اعضا و امانت‌ها.","inputs":"کتاب، عضو، تاریخ امانت و عملیات ثبت یا بازگرداندن.","outputs":"پایگاه داده رابطه‌ای و گزارش وضعیت کتاب‌ها و امانت‌ها.","tasks":["سه جدول books، members و loans طراحی کن.","کلیدهای اصلی و خارجی را تعیین کن.","برای عنوان و شناسه‌های ضروری محدودیت مناسب بگذار.","توابع repository برای ثبت و جست‌وجو بنویس.","قانون امانت را در service جدا نگه دار.","ثبت امانت را با تراکنش انجام بده.","گزارش کتاب‌های موجود و امانت‌رفته را با JOIN بساز.","منطق SQL را از ورودی و نمایش ترمینال جدا کن."],"tests":["کتاب و عضو معتبر ثبت شوند.","کتاب ناموجود یا قبلاً امانت‌رفته دوباره امانت داده نشود.","بازگرداندن امانت وضعیت را درست تغییر بدهد.","کلید خارجی از ثبت رکورد مرتبط نامعتبر جلوگیری کند."]},{"name":"گزارش‌گیری و جست‌وجوی کتابخانه","purpose":"تکمیل برنامه کتابخانه با جست‌وجو، فیلتر و گزارش SQL.","inputs":"عبارت جست‌وجو، وضعیت امانت و محدوده تاریخ.","outputs":"نتیجه جست‌وجو و گزارش آماری قابل چاپ.","tasks":["تابع search_books را با پرس‌وجوی پارامتری بساز.","جست‌وجوی عنوان را با LIKE پیاده کن.","فیلتر وضعیت موجودی را اضافه کن.","گزارش تعداد امانت‌ها را با COUNT بساز.","گزارش پرامانت‌ترین کتاب‌ها را با GROUP BY و ORDER BY تولید کن.","برای بازه تاریخ از شرط‌های پارامتری استفاده کن.","نتیجه خالی را با پیام مناسب نمایش بده."],"tests":["جست‌وجوی عنوان بخشی از نام را پیدا کند.","ورودی خاص در جست‌وجو باعث اجرای SQL ناخواسته نشود.","فیلتر وضعیت درست کار کند.","گزارش تعداد و ترتیب با داده آزمایشی مطابقت داشته باشد."]}]});


  // Project briefs for lessons 77–88: two detailed practical projects per lesson.
  Object.assign(projectFocus, {"77":"پاسخ موفق، خطای شبکه، timeout، کد وضعیت و پاسخ متنی/JSON را آزمایش کن؛ درخواست‌ها فقط به سرویس‌های عمومی و مجاز باشد.","78":"ساختار پاسخ، status code، نوع محتوا، کلیدهای ضروری، داده نامعتبر و خطای سرویس را بررسی کن.","79":"نتیجه gather، ترتیب تکمیل، خطای coroutine، timeout و تفاوت اجرای هم‌زمان با ترتیبی را آزمایش کن.","80":"نتیجه اجرای threadها، اشتراک داده، محافظت Lock و توقف ایمن را بررسی کن.","81":"نتیجه پردازش موازی را با حالت ترتیبی مقایسه کن؛ ورودی خالی، تعداد پردازش و محدودیت منابع را بسنج.","82":"ساختار پوشه، وابستگی‌ها، تنظیمات محیطی، راه‌اندازی تمیز و فایل راهنما را بررسی کن.","83":"خواندن CSV، داده خالی، نوع ستون، مقدار گمشده، فیلتر و گروه‌بندی را آزمایش کن.","84":"برچسب محور، عنوان، داده خالی، ذخیره تصویر و خوانایی نمودار را بررسی کن.","85":"محاسبه بردار، میانگین، میانه، پراکندگی و مقیاس‌بندی را با مثال دستی مقایسه کن.","86":"دسته‌بندی مسئله، تشخیص داده آموزشی و آزمایشی، محدودیت مدل و اخلاق استفاده را بررسی کن.","87":"تقسیم داده، جلوگیری از نشت داده، معیار ارزیابی، baseline و تکرارپذیری را آزمایش کن.","88":"افزودن، نمایش، تکمیل و حذف وظیفه؛ ذخیره پایدار؛ ورودی نامعتبر و اجرای مجدد را بررسی کن."});
  Object.assign(projectBlueprints, {"77":[{"name":"دریافت وضعیت سرویس عمومی","purpose":"تمرین ارسال درخواست HTTP با urllib و بررسی پاسخ شبکه.","inputs":"نشانی یک API عمومی و timeout تعیین‌شده.","outputs":"کد وضعیت، نوع محتوا و بخشی از پاسخ دریافتی.","tasks":["urllib.request را وارد کن.","یک Request با header مناسب بساز.","با urlopen و timeout محدود درخواست بفرست.","status و headers پاسخ را بخوان.","محتوا را با charset مناسب decode کن.","خطاهای URLError و TimeoutError را مدیریت کن.","در صورت JSON بودن پاسخ، آن را با json.loads تبدیل کن."],"tests":["پاسخ موفق کد وضعیت و محتوا را نمایش دهد.","timeout باعث انتظار نامحدود نشود.","خطای شبکه پیام قابل فهم داشته باشد.","فقط از API عمومی و مجاز استفاده شود."]},{"name":"خواندن نرخ‌های نمونه از API","purpose":"دریافت JSON از یک API عمومی آزمایشی و تبدیل آن به گزارش ساختاریافته.","inputs":"URL API عمومی، timeout و کلیدهای مورد انتظار.","outputs":"دیکشنری داده و گزارش فیلدهای مورد نیاز.","tasks":["تابع fetch_json را بنویس.","درخواست را با urllib.request ارسال کن.","پاسخ را به JSON تبدیل کن.","نوع ریشه پاسخ را بررسی کن.","کلیدهای ضروری را کنترل کن.","خطاهای HTTP، URL و JSON را جداگانه مدیریت کن.","داده خام را از منطق گزارش‌گیری جدا نگه دار."],"tests":["پاسخ JSON معتبر به دیکشنری تبدیل شود.","پاسخ غیر JSON مدیریت شود.","کلید ضروری ناموجود با پیام روشن گزارش شود."]}],"78":[{"name":"مصرف‌کننده API با اعتبارسنجی پاسخ","purpose":"ساخت لایه کوچک برای دریافت پاسخ API و بررسی قرارداد داده.","inputs":"پاسخ JSON آزمایشی با فیلدهای id، title و completed.","outputs":"شیء/دیکشنری معتبر یا خطای اعتبارسنجی مشخص.","tasks":["تابع validate_item را بساز.","نوع داده ریشه را بررسی کن.","وجود کلیدهای ضروری را کنترل کن.","نوع و مقدار id و title را بررسی کن.","completed را به مقدار boolean محدود کن.","تابع parse_response را از تابع fetch جدا نگه دار.","برای خطاهای HTTP و داده نامعتبر خطاهای مجزا تعریف کن."],"tests":["رکورد معتبر پذیرفته شود.","کلید گمشده و نوع اشتباه رد شود.","خطای HTTP با خطای ساختار JSON اشتباه نشود."]},{"name":"کلاینت کوچک API با پارامترهای Query","purpose":"ساخت تابع قابل استفاده مجدد برای ارسال پارامترهای URL و خواندن نتایج.","inputs":"نشانی endpoint و پارامترهایی مانند page و limit.","outputs":"فهرست نتایج و خلاصه تعداد آیتم‌ها.","tasks":["urllib.parse.urlencode را وارد کن.","پارامترهای query را به رشته URL تبدیل کن.","تابع request_items را با ورودی endpoint و params بنویس.","پاسخ را بخوان و status را کنترل کن.","ساختار JSON و فهرست نتایج را اعتبارسنجی کن.","برای limit مقدار معقول تعیین کن.","آدرس و پاسخ را در گزارش خطا بدون اطلاعات حساس ثبت کن."],"tests":["پارامترهای URL درست encode شوند.","پاسخ فهرست معتبر پردازش شود.","پاسخ با ساختار غیرمنتظره رد شود.","timeout و خطای شبکه کنترل شوند."]}],"79":[{"name":"بررسی هم‌زمان چند کار با asyncio","purpose":"درک coroutine و اجرای چند کار انتظارمحور با asyncio.gather.","inputs":"چند کار آزمایشی که با asyncio.sleep زمان انتظار شبیه‌سازی می‌کنند.","outputs":"نتیجه هر کار و زمان تقریبی کل اجرا.","tasks":["asyncio را وارد کن.","تابع async worker را تعریف کن.","در worker از asyncio.sleep استفاده کن.","چند coroutine بساز.","آن‌ها را با asyncio.gather اجرا کن.","زمان کل را با time.perf_counter اندازه بگیر.","نسخه ترتیبی را نیز اجرا و زمان‌ها را مقایسه کن."],"tests":["همه نتایج برگردانده شوند.","اجرای هم‌زمان برای کارهای انتظارمحور معمولاً زمان کل را کاهش دهد.","هیچ تابع async بدون await یا ایجاد task رها نشود."]},{"name":"صف کارهای ناهم‌زمان","purpose":"ساخت صف ساده با asyncio.Queue و پردازش کارها توسط workerها.","inputs":"فهرست کارهای آزمایشی با شناسه و مدت انتظار.","outputs":"گزارش پردازش هر کار و پایان امن workerها.","tasks":["asyncio.Queue بساز.","کارها را با put وارد صف کن.","تابع worker را به‌صورت async تعریف کن.","هر worker با get کار بعدی را دریافت کند.","پس از پردازش، task_done را صدا بزن.","با queue.join منتظر پایان کارها بمان.","برای توقف workerها sentinel یا روش توقف روشن تعریف کن."],"tests":["هر کار دقیقاً یک بار پردازش شود.","صف خالی بدون گیرکردن پایان یابد.","همه workerها به شکل کنترل‌شده متوقف شوند."]}],"80":[{"name":"پردازش هم‌زمان فایل‌های متنی","purpose":"آشنایی با threading برای عملیات انتظارمحور روی فایل‌های آزمایشی.","inputs":"چند فایل متنی محلی که برنامه خودش ایجاد می‌کند.","outputs":"تعداد خطوط و واژه‌های هر فایل.","tasks":["threading را وارد کن.","تابع analyze_file را تعریف کن.","برای هر فایل یک Thread بساز.","Threadها را start کن.","نتایج را در ساختار امن یا مستقل جمع کن.","برای پایان هر Thread از join استفاده کن.","نسخه ترتیبی را برای مقایسه اجرا کن."],"tests":["همه فایل‌ها تحلیل شوند.","نتیجه ترتیبی و thread با هم برابر باشد.","فایل ناموجود مدیریت شود.","Threadها قبل از خواندن نتایج نهایی join شوند."]},{"name":"محافظت از شمارنده مشترک با Lock","purpose":"نمایش race condition به‌صورت کنترل‌شده و استفاده از threading.Lock.","inputs":"چند thread آزمایشی که شمارنده مشترک را افزایش می‌دهند.","outputs":"مقدار نهایی شمارنده و توضیح نقش قفل.","tasks":["یک شمارنده مشترک تعریف کن.","تابع worker را برای افزایش تکراری بساز.","یک نسخه بدون Lock فقط برای مشاهده رفتار غیرقابل‌اتکا آماده کن.","نسخه دوم را با threading.Lock محافظت کن.","از with lock برای محدوده بحرانی استفاده کن.","تعداد thread و تکرارها را تغییر بده.","توضیح بده چرا نتیجه نسخه بدون قفل نباید مبنای برنامه باشد."],"tests":["نسخه قفل‌دار مقدار دقیق مورد انتظار بدهد.","قفل در صورت خطا آزاد شود.","هیچ عملیات غیرضروری داخل محدوده قفل انجام نشود."]}],"81":[{"name":"محاسبه موازی آمار اعداد","purpose":"آشنایی با multiprocessing برای تقسیم محاسبه CPU-bound به چند بخش.","inputs":"فهرست اعداد صحیح آزمایشی و تعداد بخش‌ها.","outputs":"مجموع و میانگین نهایی با پردازش چند بخش.","tasks":["تابع محاسبه مجموع یک بخش را در سطح ماژول تعریف کن.","داده را به چند بخش کوچک تقسیم کن.","از multiprocessing.Pool یا ProcessPoolExecutor استفاده کن.","نتایج بخش‌ها را جمع کن.","نسخه ترتیبی را هم محاسبه کن.","بخش اجرای اصلی را زیر if __name__ == '__main__' قرار بده.","تفاوت سربار ایجاد process و اندازه کار را توضیح بده."],"tests":["نتیجه ترتیبی و موازی برابر باشد.","فهرست خالی درست مدیریت شود.","برنامه در سیستم‌عامل‌های مختلف با guard اصلی قابل اجرا باشد."]},{"name":"مقایسه پردازش ترتیبی و موازی","purpose":"سنجش اثر multiprocessing روی یک کار محاسباتی آزمایشی و بی‌خطر.","inputs":"اندازه داده قابل تنظیم و تعداد worker محدود.","outputs":"زمان اجرا و نتیجه یکسان در دو روش.","tasks":["یک تابع CPU-bound ساده و محدود بساز.","اندازه ورودی را قابل تنظیم کن.","زمان روش ترتیبی را اندازه بگیر.","ورودی را بین processها تقسیم کن.","زمان روش موازی را اندازه بگیر.","نتایج دو روش را مقایسه کن.","محدودیت حافظه، تعداد هسته و سربار IPC را در گزارش توضیح بده."],"tests":["خروجی دو روش یکسان باشد.","اندازه داده بسیار بزرگ و نامحدود استفاده نشود.","خطای worker به برنامه اصلی منتقل و مدیریت شود."]}],"82":[{"name":"آماده‌سازی پروژه Python برای انتشار","purpose":"ساختاردهی پروژه، وابستگی‌ها و راهنمای اجرای قابل تکرار.","inputs":"یک برنامه کوچک قبلی مانند مدیریت کتاب یا نمرات.","outputs":"پوشه پروژه با کد، تست، README و فایل وابستگی.","tasks":["پوشه src یا package مناسب ایجاد کن.","منطق برنامه را از فایل اجرای اصلی جدا کن.","پوشه tests و چند تست ایجاد کن.","وابستگی‌های خارجی لازم را در requirements.txt ثبت کن.","فایل .gitignore برای .venv و فایل‌های موقت بساز.","README شامل پیش‌نیاز و روش اجرا بنویس.","در محیط مجازی تازه نصب و اجرا را آزمایش کن."],"tests":["برنامه در محیط مجازی تازه اجرا شود.","تست‌ها از دستور مشخص اجرا شوند.","فایل‌های محیط مجازی و cache وارد مخزن نشوند.","README مراحل نصب را بدون حدس توضیح دهد."]},{"name":"تنظیمات چندمحیطی برنامه","purpose":"جداکردن تنظیمات توسعه و اجرا از منطق اصلی برنامه.","inputs":"تنظیمات نمونه برای development و production مانند سطح log و مسیر داده.","outputs":"تنظیمات نهایی بارگذاری‌شده از متغیر محیطی و مقدار پیش‌فرض.","tasks":["ماژول config.py بساز.","تنظیمات پیش‌فرض را تعریف کن.","مقادیر قابل تغییر را از os.environ بخوان.","نوع داده‌ها را تبدیل و اعتبارسنجی کن.","اطلاعات حساس را در کد ثابت ننویس.","فایل .env را فقط در صورت استفاده از کتابخانه مناسب و با توضیح اضافه کن.","نمونه تنظیمات غیرمحرمانه را در README مستند کن."],"tests":["مقدار پیش‌فرض بدون env کار کند.","مقدار محیطی معتبر جایگزین پیش‌فرض شود.","مقدار نامعتبر پیام واضح ایجاد کند.","مقدار محرمانه در خروجی log چاپ نشود."]}],"83":[{"name":"تحلیل نمرات با Pandas","purpose":"آشنایی با DataFrame برای خواندن و خلاصه‌سازی داده‌های جدولی.","inputs":"فایل CSV محلی با نام شاگرد، مضمون و نمره.","outputs":"DataFrame تمیز، میانگین و گزارش نمره‌ها.","tasks":["در محیطی که pandas نصب است، آن را import کن.","فایل CSV را با read_csv بخوان.","با head و info ساختار داده را بررسی کن.","مقادیر گمشده را با isna شناسایی کن.","نوع ستون نمره را به شکل عددی معتبر تبدیل کن.","با groupby میانگین هر مضمون را محاسبه کن.","خروجی خلاصه را به CSV ذخیره کن."],"tests":["تعداد ردیف‌ها با داده ورودی سازگار باشد.","نمره نامعتبر یا گمشده آشکار شود.","میانگین گروه‌ها با محاسبه نمونه دستی برابر باشد.","اگر pandas نصب نیست، راهنمای نصب در محیط مجازی ارائه شود."]},{"name":"گزارش پاک‌سازی داده فروش","purpose":"تمرین فیلتر، sort، groupby و خروجی CSV با Pandas.","inputs":"CSV فروش آزمایشی شامل محصول، تعداد، قیمت و تاریخ.","outputs":"گزارش فروش هر محصول و فایل CSV پاک‌سازی‌شده.","tasks":["داده آزمایشی CSV بساز.","فایل را با read_csv بخوان.","ستون‌های عددی را با to_numeric اعتبارسنجی کن.","ردیف‌های ناقص را طبق قانون مستند مدیریت کن.","ستون مبلغ را از تعداد ضرب‌در قیمت بساز.","با groupby مجموع فروش هر محصول را محاسبه کن.","گزارش را با to_csv ذخیره کن."],"tests":["مبلغ هر ردیف درست محاسبه شود.","ردیف نامعتبر به شکل مستند مدیریت شود.","جمع هر محصول با داده نمونه تطبیق کند.","فایل خروجی قابل خواندن مجدد باشد."]}],"84":[{"name":"نمودار پیشرفت مطالعه","purpose":"نمایش تغییر ساعت مطالعه در روزهای مختلف با Matplotlib.","inputs":"فهرست روزها و ساعت مطالعه آزمایشی.","outputs":"نمودار خطی دارای عنوان، محور و برچسب مناسب.","tasks":["matplotlib.pyplot را وارد کن.","فهرست روزها و ساعت‌ها بساز.","با plot نمودار خطی ایجاد کن.","عنوان و label محورهای x و y را اضافه کن.","grid را برای خوانایی فعال کن.","نمودار را با savefig ذخیره کن.","در محیط گرافیکی از show استفاده کن و در محیط بدون نمایشگر فقط فایل را بساز."],"tests":["تعداد نقاط با تعداد روزها برابر باشد.","عنوان و برچسب محورها مشخص باشند.","فایل تصویر با اندازه غیرصفر ذخیره شود."]},{"name":"مقایسه نمرات چند مضمون","purpose":"ساخت نمودار میله‌ای برای مقایسه نمرات نمونه.","inputs":"نام مضمون‌ها و میانگین نمره هر مضمون.","outputs":"نمودار میله‌ای با مقیاس و برچسب خوانا.","tasks":["داده‌های نمونه را تعریف کن.","با bar نمودار میله‌ای بساز.","عنوان و برچسب محورها را تعیین کن.","محدوده محور y را برای نمره صفر تا صد تنظیم کن.","مقادیر را به‌صورت برچسب روی میله‌ها نمایش بده.","تصویر را با dpi مناسب ذخیره کن.","اگر فونت فارسی در سیستم موجود است، تنظیم آن را مستند کن."],"tests":["تعداد میله‌ها با تعداد مضمون‌ها برابر باشد.","مقیاس نمودار گمراه‌کننده نباشد.","فایل تصویر ذخیره شود.","ورودی خالی با پیام مناسب مدیریت شود."]}],"85":[{"name":"ماشین‌حساب بردارهای ساده","purpose":"تمرین بردار، جمع، ضرب عددی و اندازه بردار با Python.","inputs":"دو بردار هم‌اندازه از اعداد نمونه.","outputs":"بردار جمع، ضرب داخلی و اندازه هر بردار.","tasks":["بردارها را به‌صورت فهرست عددی تعریف کن.","تابع vector_add را بساز.","تابع dot_product را پیاده کن.","تابع magnitude را با math.sqrt محاسبه کن.","طول بردارها را پیش از عملیات بررسی کن.","نتیجه را با محاسبه دستی یک مثال کوچک مقایسه کن.","توضیح بده بردار در داده و یادگیری ماشین چه کاربردی دارد."],"tests":["جمع دو بردار دو عضوی درست باشد.","بردارهای با طول متفاوت رد شوند.","اندازه بردار صفر برابر صفر باشد."]},{"name":"تحلیل آماری داده‌های مطالعه","purpose":"محاسبه میانگین، میانه، دامنه و انحراف معیار برای داده‌های کوچک.","inputs":"فهرست ساعت مطالعه روزانه نمونه.","outputs":"خلاصه آماری و توضیح تفاوت شاخص‌ها.","tasks":["از statistics.mean و median استفاده کن.","دامنه را از بیشینه منهای کمینه حساب کن.","stdev را برای داده دارای تعداد کافی محاسبه کن.","ورودی خالی و تک‌عضوی را مدیریت کن.","اثر یک مقدار بسیار بزرگ را بر میانگین و میانه مقایسه کن.","محدودیت نتیجه‌گیری از داده کم را در گزارش بنویس."],"tests":["میانگین و میانه با محاسبه دستی تطبیق کند.","داده خالی باعث خطای کنترل‌نشده نشود.","انحراف معیار نمونه با تعداد کافی محاسبه شود."]}],"86":[{"name":"دسته‌بندی مسئله‌های AI، ML و DL","purpose":"تشخیص تفاوت هوش مصنوعی، یادگیری ماشین و یادگیری عمیق از طریق مثال‌های کاربردی.","inputs":"فهرست سناریوهای آموزشی مانند قوانین ثابت، پیش‌بینی و تشخیص تصویر.","outputs":"جدول دسته‌بندی همراه با دلیل و محدودیت هر روش.","tasks":["سه مفهوم AI، ML و DL را با تعریف خودت بنویس.","سناریوهای قانون‌محور را از مدل‌آموزی جدا کن.","مثال یادگیری نظارت‌شده و بدون نظارت را مشخص کن.","برای هر مثال نوع داده و هدف را بنویس.","محدودیت داده، خطا و سوگیری را توضیح بده.","یک مثال را انتخاب کن و دلیل انتخاب روش را شرح بده."],"tests":["DL به‌درستی زیرمجموعه ML معرفی شود.","هر سناریو همراه با استدلال دسته‌بندی شود.","محدودیت‌ها و عدم قطعیت نادیده گرفته نشوند."]},{"name":"طراحی نقشه یک پروژه یادگیری ماشین","purpose":"تبدیل یک مسئله ساده و غیرحساس به مراحل قابل بررسی پروژه ML.","inputs":"یک مسئله نمونه مانند پیش‌بینی زمان انجام یک کار از داده‌های ساختگی.","outputs":"طرح پروژه شامل هدف، ویژگی‌ها، برچسب، داده و معیار ارزیابی.","tasks":["مسئله را به یک پرسش قابل اندازه‌گیری تبدیل کن.","ویژگی‌ها و هدف پیش‌بینی را مشخص کن.","داده ساختگی و غیرشخصی طراحی کن.","روش تقسیم داده را شرح بده.","یک معیار ارزیابی متناسب با مسئله انتخاب کن.","خطر overfitting و داده ناکافی را توضیح بده.","نتیجه مدل را با baseline ساده مقایسه کن."],"tests":["ویژگی‌ها و هدف از هم تفکیک شوند.","داده آزمایشی در آموزش استفاده نشود.","معیار انتخابی با نوع مسئله سازگار باشد.","طرح پروژه ادعای دقت قطعی نداشته باشد."]}],"87":[{"name":"مدل پیش‌بینی با scikit-learn","purpose":"ساخت نخستین جریان کاری ساده ML با داده ساختگی و مدل پایه.","inputs":"جدول کوچک ویژگی‌های عددی و برچسب نمونه.","outputs":"مدل آموزش‌دیده، پیش‌بینی و معیار ارزیابی.","tasks":["در محیط جداگانه scikit-learn را نصب کن.","داده ساختگی و غیرحساس بساز.","ویژگی‌ها را از برچسب جدا کن.","با train_test_split داده را تقسیم کن.","یک مدل ساده مناسب انتخاب کن.","فقط روی داده آموزشی fit انجام بده.","روی داده آزمایشی predict و معیار مناسب محاسبه کن.","نتیجه را با baseline مقایسه کن."],"tests":["داده آموزش و آزمون جدا باشند.","پیش‌بینی برای هر نمونه آزمون تولید شود.","معیار ارزیابی عدد معتبر بدهد.","نتیجه با random_state قابل تکرار باشد."]},{"name":"مقایسه دو مدل پایه","purpose":"مقایسه منصفانه دو مدل ساده روی یک مجموعه داده آموزشی.","inputs":"یک مجموعه داده ساختگی با تقسیم ثابت آموزش و آزمون.","outputs":"جدول مقایسه معیار دو مدل و توضیح محدودیت‌ها.","tasks":["یک dataset کوچک ساختگی بساز.","یک train_test_split ثابت ایجاد کن.","دو مدل پایه مناسب مسئله انتخاب کن.","هر دو را فقط روی داده آموزش fit کن.","معیارهای ارزیابی یکسان را محاسبه کن.","نتیجه‌ها را در جدول نمایش بده.","از انتخاب مدل فقط بر اساس یک عدد بدون بررسی زمینه خودداری کن."],"tests":["هر دو مدل از همان تقسیم داده استفاده کنند.","داده آزمون در fit استفاده نشود.","مقایسه معیارها با محاسبه دوباره سازگار باشد.","محدودیت اندازه داده بیان شود."]}],"88":[{"name":"برنامه مدیریت وظایف با ذخیره JSON","purpose":"ساخت برنامه کاربردی خط فرمان برای مدیریت وظایف روزانه و ذخیره دائمی.","inputs":"عنوان وظیفه، موعد اختیاری و فرمان افزودن، نمایش یا تکمیل.","outputs":"فهرست وظایف ذخیره‌شده در tasks.json و گزارش وضعیت.","tasks":["مدل داده وظیفه را با id و title و completed تعریف کن.","توابع load_tasks و save_tasks را بنویس.","فرمان افزودن وظیفه را پیاده کن.","فهرست وظایف را با شماره و وضعیت نمایش بده.","تکمیل وظیفه را با شناسه انجام بده.","برای شناسه ناموجود پیام روشن بده.","ذخیره JSON را با UTF-8 و مدیریت فایل خراب انجام بده.","منطق را از رابط خط فرمان جدا نگه دار."],"tests":["وظیفه افزوده‌شده پس از اجرای مجدد باقی بماند.","عنوان خالی رد شود.","شناسه ناموجود پیام مناسب بدهد.","تکمیل یک وظیفه روی وظایف دیگر اثر نگذارد."]},{"name":"نسخه ساختاریافته Task Manager","purpose":"تبدیل برنامه وظایف به پروژه‌ای با ماژول، تست، پایگاه داده و راهنمای اجرا.","inputs":"وظایف نمونه و عملیات CRUD.","outputs":"پروژه دارای ساختار پوشه، ذخیره SQLite، تست و README.","tasks":["پوشه package و فایل main را جدا کن.","مدل Task را با dataclass بساز.","ذخیره‌سازی را در TaskRepository قرار بده.","قانون‌های افزودن و تکمیل را در TaskService نگه دار.","SQLite را برای ذخیره وظایف استفاده کن.","برای عملیات اصلی تست unittest بنویس.","برای فرمان‌ها از argparse استفاده کن.","README نصب، اجرا و اجرای تست را توضیح بده."],"tests":["CRUD وظایف کار کند.","داده پس از اجرای مجدد باقی بماند.","تست‌ها در محیط مجازی تازه اجرا شوند.","شناسه و ورودی نامعتبر مدیریت شود.","ساختار پروژه مسئولیت‌ها را از هم جدا کند."]}]});


  // Final course projects and assessment briefs for lessons 89–95.
  Object.assign(projectFocus, {"89":"ورودی نامعتبر، رکورد تکراری، ذخیره و بازیابی، گزارش میانگین و تست توابع را بررسی کن.","90":"محاسبه مجموع، دسته‌بندی، بازه تاریخ، ذخیره امن، ورودی نامعتبر و سازگاری گزارش را آزمایش کن.","91":"کیفیت داده، مقدار گمشده، تحلیل آماری، نمودار، نتیجه‌گیری محتاطانه و بازتولید تحلیل را بررسی کن.","92":"خوانایی، نام‌گذاری، توابع کوچک، خطاها، تست‌ها، مستندسازی و بازخورد سازنده را بررسی کن.","93":"اعتبارسنجی ورودی، پارامترسازی SQL، جلوگیری از افشای اطلاعات، مدیریت خطا و آزمون‌های امنیتی دفاعی را بررسی کن.","94":"مباحث پایه تا پیشرفته، حل مسئله، توضیح کد، تست و توانایی رفع خطا را ارزیابی کن.","95":"پیش‌نیازهای ریاضی و Python، انتخاب مسیر یادگیری، محیط آزمایش و پروژه کوچک مسئولانه را بررسی کن."});
  Object.assign(projectBlueprints, {"89":[{"name":"دفتر نمرات کامل با SQLite","purpose":"تبدیل تمرین‌های قبلی به برنامه‌ای برای ثبت شاگردان، مضامین و نمرات.","inputs":"نام نمونه شاگرد، مضمون و نمره در محدوده تعریف‌شده.","outputs":"فهرست نمرات، میانگین هر شاگرد و گزارش مضمون.","tasks":["ساختار جدول students و grades را طراحی کن.","اتصال SQLite و ایجاد جدول‌ها را پیاده کن.","عملیات افزودن و نمایش شاگرد را بنویس.","ثبت نمره را با اعتبارسنجی بازه انجام بده.","برای جستجو و حذف از query پارامتری استفاده کن.","گزارش میانگین را با SQL یا Python بساز.","منطق پایگاه داده را از رابط خط فرمان جدا کن.","برای عملیات اصلی تست بنویس."],"tests":["نمره خارج از بازه رد شود.","رکورد تکراری طبق قانون مشخص مدیریت شود.","ورودی جستجو به‌عنوان پارامتر SQL ارسال شود.","گزارش میانگین با نمونه دستی برابر باشد.","اطلاعات پس از اجرای مجدد باقی بماند."]},{"name":"گزارش‌ساز پیشرفت شاگردان","purpose":"ساخت گزارش آموزشی قابل چاپ/ذخیره از اطلاعات دفتر نمرات.","inputs":"داده شاگردان و نمرات ثبت‌شده در پایگاه داده.","outputs":"گزارش متنی یا CSV با وضعیت هر مضمون و میانگین کل.","tasks":["داده را از لایه repository بخوان.","تابع محاسبه میانگین و وضعیت را جداگانه بنویس.","موارد بدون نمره را با وضعیت مشخص نمایش بده.","گزارش مرتب‌شده را ایجاد کن.","خروجی CSV را با encoding مناسب ذخیره کن.","برای داده خالی پیام مناسب بساز.","چند تست برای میانگین و وضعیت‌ها بنویس."],"tests":["شاگرد بدون نمره باعث تقسیم بر صفر نشود.","ترتیب گزارش قابل پیش‌بینی باشد.","CSV با برنامه دیگر قابل خواندن باشد.","گزارش داده اصلی را تغییر ندهد."]}],"90":[{"name":"مدیریت هزینه‌های روزانه","purpose":"ثبت و طبقه‌بندی هزینه‌های نمونه و محاسبه مجموع مخارج.","inputs":"مبلغ، دسته‌بندی، تاریخ و توضیح اختیاری.","outputs":"فهرست هزینه‌ها، مجموع و گزارش هر دسته.","tasks":["مدل Expense را با dataclass تعریف کن.","ذخیره‌سازی SQLite یا JSON را انتخاب و مستند کن.","مبلغ باید عدد مثبت و معتبر باشد.","توابع افزودن، نمایش و حذف را پیاده کن.","گزارش مجموع هزینه‌ها را برای یک بازه زمانی بساز.","هزینه‌ها را بر اساس دسته گروه‌بندی کن.","ورودی خط فرمان را با argparse مدیریت کن.","برای داده نمونه تست بنویس."],"tests":["مبلغ صفر یا منفی طبق قانون رد شود.","دسته خالی مدیریت شود.","مجموع دسته‌ها با مجموع کل سازگار باشد.","اطلاعات بعد از اجرای مجدد باقی بماند."]},{"name":"تحلیل بودجه نمونه","purpose":"مقایسه هزینه‌های ثبت‌شده با بودجه فرضی و تولید هشدار اطلاعاتی.","inputs":"فهرست هزینه‌های ساختگی، دسته‌ها و سقف بودجه فرضی.","outputs":"گزارش مصرف بودجه و مقدار باقی‌مانده هر دسته.","tasks":["بودجه هر دسته را تعریف کن.","مجموع هزینه هر دسته را محاسبه کن.","مقدار باقی‌مانده را به دست بیاور.","دسته‌های بالاتر از سقف را مشخص کن.","گزارش را به CSV ذخیره کن.","برای دسته بدون هزینه مقدار صفر نمایش بده.","در README توضیح بده این ابزار فقط نمونه آموزشی است."],"tests":["هزینه کمتر از بودجه باقی‌مانده مثبت دهد.","هزینه بیشتر از بودجه به‌درستی شناسایی شود.","دسته بدون هزینه باعث خطا نشود.","مجموع گزارش با ورودی برابر باشد."]}],"91":[{"name":"تحلیل داده‌های آموزشی با Pandas","purpose":"اجرای یک جریان کامل تحلیل داده از خواندن تا گزارش.","inputs":"CSV ساختگی از ساعت مطالعه و نمرات نمونه.","outputs":"داده پاک‌سازی‌شده، آمار توصیفی، نمودار و گزارش کوتاه.","tasks":["CSV را با Pandas بخوان.","ستون‌ها و نوع داده را بررسی کن.","مقادیر گمشده و غیرعددی را شناسایی کن.","قانون پاک‌سازی را مستند و اجرا کن.","mean، median و توزیع را محاسبه کن.","با Matplotlib دو نمودار مناسب بساز.","نتیجه‌ها را بدون ادعای رابطه علت‌ومعلولی شرح بده.","نسخه پاک‌سازی‌شده و گزارش را ذخیره کن."],"tests":["داده خام حفظ شود.","تعداد ردیف‌های حذف یا اصلاح‌شده گزارش شود.","آمار با نمونه کوچک دستی تطبیق کند.","نمودار عنوان و محورهای روشن داشته باشد."]},{"name":"تحلیل کیفیت داده و نتیجه‌گیری","purpose":"تمرین ارزیابی کیفیت مجموعه داده و نوشتن نتیجه‌گیری محتاطانه.","inputs":"یک CSV آزمایشی با مقدار خالی، تکراری و داده پرت.","outputs":"گزارش کیفیت داده و پیشنهادهای پاک‌سازی.","tasks":["تعداد ردیف و ستون را گزارش کن.","مقادیر گمشده هر ستون را بشمار.","ردیف‌های تکراری را بررسی کن.","مقادیر خارج از محدوده منطقی را علامت‌گذاری کن.","قبل و بعد از پاک‌سازی آمار را مقایسه کن.","محدودیت‌های نمونه و سوگیری احتمالی را بنویس.","تحلیل را در اسکریپت قابل اجرای دوباره نگه دار."],"tests":["هیچ تغییری بدون ثبت قانون پاک‌سازی انجام نشود.","گزارش کیفیت کامل باشد.","نتیجه‌گیری از داده فراتر نرود.","اجرای دوباره تحلیل نتیجه پایدار تولید کند."]}],"92":[{"name":"بازبینی کد یک پروژه کوچک","purpose":"تمرین بازبینی حرفه‌ای کد با تمرکز بر کیفیت، نه سلیقه شخصی.","inputs":"یک پروژه Python کوچک از درس‌های قبلی.","outputs":"فهرست یافته‌ها با شدت، محل، دلیل و پیشنهاد اصلاح.","tasks":["ساختار پروژه و مسئولیت فایل‌ها را بررسی کن.","نام‌گذاری و خوانایی توابع را ارزیابی کن.","تکرار کد و توابع بیش از حد بزرگ را پیدا کن.","ورودی‌ها و خطاهای احتمالی را بررسی کن.","تست‌های موجود و موارد پوشش‌داده‌نشده را فهرست کن.","برای هر یافته یک مثال و پیشنهاد مشخص بنویس.","اصلاح‌های کوچک را در شاخه جداگانه اعمال و تست کن."],"tests":["هر یافته قابل بازتولید یا توضیح باشد.","بازخورد محترمانه و دقیق باشد.","تغییرها تست‌های قبلی را خراب نکند.","موارد سلیقه‌ای از خطای واقعی جدا شوند."]},{"name":"بهبود کیفیت با تست و مستندسازی","purpose":"بازسازی یک برنامه قبلی برای خوانایی، نگهداری و تست‌پذیری بهتر.","inputs":"برنامه‌ای با منطق درهم‌آمیخته و مستندات محدود.","outputs":"نسخه بازآرایی‌شده با تست، README و توابع کوچک.","tasks":["رفتار فعلی برنامه را با تست ثبت کن.","منطق را به توابع کوچک و نام‌دار تقسیم کن.","ثابت‌ها را از منطق جدا کن.","ورودی و خروجی توابع را شفاف کن.","خطاهای قابل انتظار را مدیریت کن.","تست واحد برای مسیر موفق و خطا بنویس.","README و مثال اجرا اضافه کن.","پس از هر تغییر تمام تست‌ها را اجرا کن."],"tests":["رفتار مورد انتظار قبلی حفظ شود.","تست‌های واحد موفق باشند.","کد از مسئولیت‌های روشن تشکیل شود.","راهنمای اجرا با نسخه نهایی هماهنگ باشد."]}],"93":[{"name":"اعتبارسنجی امن ورودی‌ها","purpose":"تمرین دفاعی برای جلوگیری از ورود داده نامعتبر به برنامه.","inputs":"نام، عدد، تاریخ و متن نمونه شامل ورودی‌های مرزی و نامعتبر.","outputs":"داده نرمال‌شده یا خطای اعتبارسنجی روشن.","tasks":["برای هر فیلد نوع و محدوده مجاز تعریف کن.","ورودی را پیش از استفاده اعتبارسنجی کن.","برای متن محدودیت طول تعیین کن.","از تبدیل نوع همراه با مدیریت ValueError استفاده کن.","داده کاربر را مستقیماً به عنوان کد اجرا نکن.","پیام خطا را بدون نمایش مسیرها یا جزئیات داخلی غیرضروری بساز.","تست‌هایی برای ورودی خالی، طولانی و نامعتبر بنویس."],"tests":["ورودی خارج از محدوده رد شود.","متن عادی به‌عنوان دستور اجرا نشود.","پیام خطا اطلاعات داخلی حساس افشا نکند.","داده معتبر بدون تغییر ناخواسته پذیرفته شود."]},{"name":"ذخیره‌سازی امن با SQLite","purpose":"تمرین دفاعی برای استفاده از query پارامتری و مدیریت درست اطلاعات برنامه.","inputs":"رکوردهای نمونه برای جستجو و ذخیره در SQLite.","outputs":"عملیات CRUD با query پارامتری و خطاهای کنترل‌شده.","tasks":["ساختار جدول نمونه را تعریف کن.","تمام مقادیر ورودی را با placeholder پارامتری ارسال کن.","از چسباندن رشته کاربر به SQL پرهیز کن.","سطح دسترسی فایل پایگاه داده را در سیستم خود محدود نگه دار.","اطلاعات حساس را در log یا پیام خطا چاپ نکن.","تراکنش‌ها را با commit و rollback مدیریت کن.","تست‌های ورودی ویژه را روی پایگاه داده آزمایشی خود اجرا کن."],"tests":["جستجو با متن دارای علامت نقل‌قول درست کار کند.","ورودی به‌عنوان داده تلقی شود نه بخشی از دستور SQL.","خطای عملیات باعث باقی‌ماندن تغییر نیمه‌کاره نشود.","log شامل داده محرمانه نباشد."]}],"94":[{"name":"آزمون عملی Python از پایه تا متوسط","purpose":"ارزیابی توانایی نوشتن برنامه، انتخاب ساختار داده و مدیریت خطا.","inputs":"مسئله‌های کوتاه درباره متغیر، شرط، حلقه، تابع، لیست، دیکشنری و فایل.","outputs":"پاسخ کدنویسی‌شده، تست‌ها و توضیح تصمیم‌ها.","tasks":["یک مسئله ورودی/خروجی را بدون کپی حل کن.","از شرط و حلقه در مسئله مناسب استفاده کن.","تابع با ورودی و خروجی روشن بنویس.","ساختار داده مناسب را انتخاب کن.","ورودی نامعتبر را مدیریت کن.","اطلاعات نمونه را در فایل ذخیره و بازیابی کن.","برای راه‌حل دست‌کم سه تست بنویس.","پیچیدگی و محدودیت راه‌حل را با زبان ساده توضیح بده."],"tests":["برنامه برای ورودی نمونه خروجی درست دهد.","حالت مرزی و ورودی نامعتبر بررسی شود.","کد بدون خطای نحوی اجرا شود.","دانش‌آموز بتواند منطق را توضیح دهد."]},{"name":"پروژه نهایی کوچک با Python","purpose":"ترکیب مهارت‌های برنامه‌نویسی در یک برنامه مستقل و قابل نگهداری.","inputs":"انتخاب یکی از دفتر نمرات، مدیریت کتابخانه یا مدیریت وظایف.","outputs":"برنامه کامل، ذخیره پایدار، تست و راهنمای کاربر.","tasks":["نیازمندی‌های برنامه را در چند بند بنویس.","ساختار پوشه و ماژول‌ها را طراحی کن.","مدل داده و ذخیره‌سازی را انتخاب کن.","عملیات اصلی را پیاده کن.","اعتبارسنجی و مدیریت خطا اضافه کن.","حداقل پنج تست بنویس.","README نصب، اجرا و نمونه استفاده را تهیه کن.","یک نسخه نهایی را روی محیط مجازی تازه اجرا کن."],"tests":["همه نیازمندی‌های نوشته‌شده بررسی شوند.","اطلاعات پس از اجرای مجدد باقی بماند.","ورودی نامعتبر مدیریت شود.","تست‌ها و README با نسخه نهایی سازگار باشند."]}],"95":[{"name":"نقشه راه شخصی ورود به AI","purpose":"تبدیل آموخته‌های Python به برنامه یادگیری مرحله‌ای و واقع‌بینانه برای AI.","inputs":"سطح فعلی Python، زمان مطالعه و موضوعات مورد علاقه.","outputs":"نقشه راه شامل پیش‌نیازها، منابع و پروژه‌های کوچک.","tasks":["مفاهیم Python مورد نیاز را فهرست کن.","مبانی جبر، بردار، آمار و احتمال را در برنامه قرار بده.","مفهوم داده، ویژگی و برچسب را توضیح بده.","مسیر شروع با NumPy و Pandas را تعیین کن.","مراحل یادگیری scikit-learn را مشخص کن.","برای هر مرحله یک پروژه کوچک و قابل سنجش تعریف کن.","زمان مرور و تمرین را در برنامه بگنجان.","معیار پایان هر مرحله را بر اساس توانایی عملی بنویس."],"tests":["پیش‌نیازها پیش از مدل‌های پیچیده قرار گیرند.","هر مرحله خروجی عملی داشته باشد.","زمان‌بندی با وقت واقعی مطالعه سازگار باشد.","برنامه بر وعده شغلی یا درآمد تضمینی تکیه نکند."]},{"name":"پروژه کوچک پیش‌بینی با داده ساختگی","purpose":"تمرین چرخه ساده یادگیری ماشین پس از تکمیل مبانی Python و آمار.","inputs":"داده ساختگی و غیرحساس با چند ویژگی عددی و یک هدف مشخص.","outputs":"مدل baseline، پیش‌بینی، معیار ارزیابی و گزارش محدودیت‌ها.","tasks":["یک مسئله کوچک و قابل اندازه‌گیری انتخاب کن.","داده ساختگی را با توضیح ویژگی‌ها بساز.","داده را به آموزش و آزمون تقسیم کن.","یک baseline ساده تعیین کن.","یک مدل ابتدایی scikit-learn آموزش بده.","معیار مناسب را روی داده آزمون محاسبه کن.","نتیجه را با baseline مقایسه کن.","محدودیت داده و امکان خطا را در گزارش توضیح بده."],"tests":["تقسیم داده پیش از آموزش انجام شود.","داده آزمون در آموزش استفاده نشود.","معیار و پیش‌بینی قابل بازتولید باشند.","گزارش از نتیجه بیش از حد ادعا نکند."]}]});

  function renderProjectBlueprints(number) {
    const projects = projectBlueprints[number];
    if (!projects) return "";
    return '<h3>شرح اجرایی و معیار تحویل دو پروژه همین درس</h3>' +
      projects.map((project, index) =>
        '<div class="info-box"><h4>پروژه ' + (index + 1) + ': ' + escapeHTML(project.name) + '</h4>' +
        '<p><b>هدف:</b> ' + escapeHTML(project.purpose) + '</p>' +
        '<p><b>ورودی‌ها:</b> ' + escapeHTML(project.inputs) + '</p>' +
        '<p><b>خروجی مورد انتظار:</b> ' + escapeHTML(project.outputs) + '</p>' +
        '<b>مراحل پیاده‌سازی:</b><ol>' + project.tasks.map(task => '<li>' + escapeHTML(task) + '</li>').join("") + '</ol>' +
        '<b>معیارهای پذیرش و آزمون:</b><ul>' + project.tests.map(test => '<li>' + escapeHTML(test) + '</li>').join("") + '</ul></div>'
      ).join("");
  }

  function mountProjectQuality(number) {
    if (number < 1 || number > 95) return;
    const root = document.querySelector("#lessonContent .lesson-reading") || document.getElementById("lessonContent");
    if (!root || root.querySelector("[data-project-quality-supplement]")) return;
    const section = document.createElement("section");
    section.className = "algorithm-supplement project-quality-supplement";
    section.setAttribute("data-project-quality-supplement", String(number));
    const focusText = projectFocus[number] || "هر دو پروژه را با ورودی معمولی، مرزی و نامعتبر آزمایش کن.";
    section.innerHTML =
      "<h2>استاندارد اجرای حرفه‌ای پروژه‌ها</h2>" +
      "<p>این معیار را برای <b>هر دو پروژه همین درس جداگانه</b> اجرا کن. فقط کپی‌کردن کد کافی نیست؛ باید بتوانی نیاز پروژه، روش حل، نتیجه و خطاهای احتمالی را توضیح بدهی.</p>" +
      renderProjectBlueprints(number) +
      "<h3>۱. نیازمندی‌ها (Requirements)</h3><ol>" +
      "<li>هدف پروژه را در یک جمله بنویس: برنامه چه مشکلی را حل می‌کند؟</li>" +
      "<li>ورودی‌ها، نوع داده هر ورودی و خروجی مورد انتظار را مشخص کن.</li>" +
      "<li>سه شرط پذیرش بنویس که نشان دهد پروژه درست کار می‌کند.</li></ol>" +
      "<h3>۲. طراحی پیش از کدنویسی</h3><ol>" +
      "<li>مراحل حل مسئله را به زبان ساده بنویس.</li>" +
      "<li>در صورت نیاز، English Pseudocode و Flowchart را پیش از نوشتن کد آماده کن.</li>" +
      "<li>مشخص کن هر بخش برنامه چه مسئولیتی دارد و داده چگونه میان بخش‌ها حرکت می‌کند.</li></ol>" +
      "<h3>۳. اجرای مرحله‌ای</h3><ol>" +
      "<li>ابتدا نسخه ساده‌ای بساز که فقط مسیر اصلی را اجرا کند.</li>" +
      "<li>سپس اعتبارسنجی ورودی و پیام‌های خطا را اضافه کن.</li>" +
      "<li>کد را خودت در VS Code تایپ کن؛ بعد آن را با نمونه درس مقایسه و توضیح بده.</li></ol>" +
      "<h3>۴. آزمون و معیارهای همین درس</h3><p>" + escapeHTML(focusText) + "</p>" +
      "<div class=\"info-box\"><b>سه آزمون الزامی:</b><br>الف) آزمون عادی: ورودی معتبر و مورد انتظار.<br>ب) آزمون مرزی: مقدار کمینه، بیشینه، خالی یا حالت خاص مرتبط با پروژه.<br>ج) آزمون نامعتبر: نوع داده یا مقداری که نباید پذیرفته شود؛ برنامه باید پیام قابل فهم بدهد یا ورودی را دوباره درخواست کند.</div>" +
      "<h3>۵. عیب‌یابی و اصلاح (Debugging)</h3><ol>" +
      "<li>اگر نتیجه نادرست بود، ورودی و خروجی واقعی را کنار نتیجه مورد انتظار بنویس.</li>" +
      "<li>خط را با print یا Debugger بررسی کن و مقدار متغیرها را در همان مرحله ببین.</li>" +
      "<li>هر بار فقط یک تغییر انجام بده و همان آزمون را دوباره اجرا کن.</li>" +
      "<li>پس از اصلاح، آزمون‌های قبلی را نیز تکرار کن تا خطای تازه ایجاد نشده باشد.</li></ol>" +
      "<h3>۶. گزارش تحویل پروژه</h3><ul>" +
      "<li>نام پروژه و مسئله‌ای که حل می‌کند.</li><li>الگوریتم یا طرح کوتاه راه‌حل.</li>" +
      "<li>کد نهایی و تصویر یا متن خروجی اجرا.</li><li>جدول سه آزمون و نتیجه هر کدام.</li>" +
      "<li>یک خطایی که پیدا کردی و روش اصلاح آن.</li><li>دو قابلیت که در نسخه بعدی اضافه می‌کنی.</li></ul>";
    const practiceHeading = Array.from(root.querySelectorAll("h2,h3")).find(h => /تمرین‌های|تمرین‌های عملی|تمرین‌های مستقل|آزمون پایان/.test(h.textContent || ""));
    const quiz = root.querySelector(".quiz-box");
    if (practiceHeading) root.insertBefore(section, practiceHeading);
    else if (quiz) root.insertBefore(section, quiz);
    else root.appendChild(section);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  const previousOpenLesson = window.openLesson;
  if (typeof previousOpenLesson !== "function") return;

  window.openLesson = function (number) {
    const result = previousOpenLesson.apply(this, arguments);
    const lessonNumber = Number(number);
    const item = material[lessonNumber];
    if (!item && (lessonNumber < 1 || lessonNumber > 95)) return result;

    window.setTimeout(() => {
      const root = document.querySelector("#lessonContent .lesson-reading") || document.getElementById("lessonContent");
      if (item && root && !root.querySelector("[data-algorithm-supplement]")) {
        const block = document.createElement("section");
        block.className = "algorithm-supplement";
        block.setAttribute("data-algorithm-supplement", String(lessonNumber));
        block.innerHTML =
          '<h2>الگوریتم و Pseudocode انگلیسی</h2>' +
          '<p>' + escapeHTML(item.goal) + '</p>' +
          '<h3>مراحل الگوریتم</h3><ol>' + item.steps.map(step => '<li>' + escapeHTML(step) + '</li>').join("") + '</ol>' +
          '<h3>English Pseudocode</h3><pre><code>' + escapeHTML(item.pseudo) + '</code></pre>' +
          '<h3>Flowchart متنی</h3><div class="info-box">' + escapeHTML(item.flow) + '</div>';
        const quiz = root.querySelector(".quiz-box");
        if (quiz) root.insertBefore(block, quiz);
        else root.appendChild(block);
      }

      // Project quality guidance applies to every lesson from 1 through 95,
      // including lessons with their own algorithm section.
      if (lessonNumber >= 1 && lessonNumber <= 95) {
        mountProjectQuality(lessonNumber);
      }
    }, 0);
    return result;
  };
})();
