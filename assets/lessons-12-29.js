/* Detailed Python curriculum: lessons 12–29.
   Loaded after lessons 1–11 and before lessons 30–34. */
(function () {
  "use strict";
  const lessons = {
  "12": {
    "n": 12,
    "title": "Tuple و Set؛ مجموعه‌های داده‌ای",
    "lead": "در این درس دو ساختار مهم را می‌آموزی: Tuple برای داده‌های مرتب و تغییرناپذیر و Set برای نگهداری اعضای یکتا و انجام عملیات مجموعه‌ای.",
    "sections": [
      [
        "Tuple چیست؟",
        "<p>Tuple مجموعه‌ای مرتب است که پس از ساخت، اعضای آن را نمی‌توان تغییر داد. برای ساخت از پرانتز استفاده می‌کنیم.</p><pre><code>point = (10, 20)\nprint(point)\nprint(point[0])\nprint(len(point))</code></pre><p>خروجی: <code>(10, 20)</code>، سپس <code>10</code> و <code>2</code>.</p><p>اندیس از صفر آغاز می‌شود. برای Tuple تک‌عضوی باید کاما بگذاریم: <code>single = (5,)</code>.</p>"
      ],
      [
        "دسترسی و پیمایش",
        "<pre><code>colors = (\"red\", \"green\", \"blue\")\nfor color in colors:\n    print(color)\n\nprint(colors[1])\nprint(colors[-1])</code></pre><p>خروجی: red، green، blue، سپس green و blue. اندیس منفی از انتهای Tuple می‌شمارد.</p><p>برای دریافت چند مقدار می‌توان از Unpacking استفاده کرد؛ تعداد متغیرها باید با اعضا سازگار باشد.</p><pre><code>width, height = (800, 600)\nprint(width, height)</code></pre><p>خروجی: <code>800 600</code>.</p>"
      ],
      [
        "Set و یکتا بودن",
        "<p>Set مجموعه‌ای بدون اندیس و بدون عضو تکراری است. ترتیب نمایش آن را نباید برای موقعیت ثابت به کار ببریم.</p><pre><code>numbers = {2, 2, 4, 6, 6}\nnumbers.add(8)\nnumbers.discard(4)\nprint(sorted(numbers))</code></pre><p>خروجی: <code>[2, 6, 8]</code>. برای Set خالی از <code>set()</code> استفاده کن؛ <code>{}</code> دیکشنری خالی می‌سازد.</p>"
      ],
      [
        "عملیات مجموعه‌ای",
        "<pre><code>a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(a | b))\nprint(sorted(a & b))\nprint(sorted(a - b))\nprint(sorted(a ^ b))</code></pre><p>خروجی: اجتماع [1,2,3,4,5]، اشتراک [3,4]، تفاضل [1,2] و اعضای غیرمشترک [1,2,5].</p><p>این عملیات برای حذف داده‌های تکراری، مقایسه برچسب‌ها و بررسی عضویت مفیدند.</p>"
      ],
      [
        "پروژه‌ها و الگوریتم",
        "<h3>پروژه اول: حذف تکرار از نام‌ها</h3><pre><code>names = [\"Ali\", \"Sara\", \"Ali\", \"Omid\"]\nunique_names = sorted(set(names))\nprint(unique_names)</code></pre><p>خروجی: <code>['Ali', 'Omid', 'Sara']</code>. تبدیل به Set تکرارها را حذف می‌کند؛ sorted خروجی قابل پیش‌بینی می‌سازد.</p><h3>پروژه دوم: مقایسه شرکت‌کنندگان</h3><pre><code>morning = {\"Ali\", \"Sara\", \"Omid\"}\nafternoon = {\"Sara\", \"Reza\"}\nprint(\"Both:\", sorted(morning & afternoon))\nprint(\"Only morning:\", sorted(morning - afternoon))</code></pre><p>خروجی: Sara و سپس Ali، Omid. این برنامه حضور مشترک و افراد فقط در نوبت صبح را پیدا می‌کند.</p><h3>شبه‌کد</h3><pre><code>START\nINPUT first_group, second_group\nSET common = INTERSECTION(first_group, second_group)\nDISPLAY common\nEND</code></pre>"
      ]
    ],
    "practice": "یک Tuple برای مختصات بساز؛ آن را بازگشایی کن. سپس از یک فهرست نام، اعضای یکتا را بساز و اشتراک دو گروه را چاپ کن.",
    "quiz": [
      [
        "کدام ساختار تغییرناپذیر است؟",
        [
          "List",
          "Tuple",
          "Set"
        ],
        1
      ],
      [
        "برای ساخت Set خالی کدام درست است؟",
        [
          "{}",
          "set()",
          "[]"
        ],
        1
      ],
      [
        "کدام عملگر اشتراک دو Set است؟",
        [
          "&",
          "|",
          "-"
        ],
        0
      ],
      [
        "آیا Set عضو تکراری نگه می‌دارد؟",
        [
          "بله",
          "خیر",
          "فقط متن"
        ],
        1
      ],
      [
        "Tuple تک‌عضوی چگونه ساخته می‌شود؟",
        [
          "(5)",
          "(5,)",
          "[5]"
        ],
        1
      ]
    ]
  },
  "13": {
    "n": 13,
    "title": "Dictionary؛ کلید و مقدار",
    "lead": "Dictionary داده‌ها را به شکل جفت‌های کلید و مقدار نگه می‌دارد. در این درس ساخت، دسترسی، تغییر، پیمایش و دیکشنری تو در تو را تمرین می‌کنی.",
    "sections": [
      [
        "ساخت و دسترسی",
        "<pre><code>student = {\"name\": \"Mina\", \"score\": 92}\nprint(student[\"name\"])\nprint(student.get(\"city\", \"Unknown\"))</code></pre><p>خروجی: Mina و Unknown. دسترسی با براکت برای کلید ناموجود KeyError می‌دهد؛ get می‌تواند مقدار پیش‌فرض برگرداند.</p><p>کلید باید یکتا و قابل hash باشد؛ رشته، عدد و Tuple تغییرناپذیر مناسب‌اند.</p>"
      ],
      [
        "افزودن، تغییر و حذف",
        "<pre><code>book = {\"title\": \"Python\", \"pages\": 100}\nbook[\"pages\"] = 120\nbook[\"language\"] = \"Persian\"\nremoved = book.pop(\"language\")\nprint(book)\nprint(removed)</code></pre><p>دیکشنری نهایی عنوان Python و ۱۲۰ صفحه دارد؛ pop مقدار حذف‌شده را نیز برمی‌گرداند. برای حذف امن می‌توان از <code>pop(key, default)</code> استفاده کرد.</p>"
      ],
      [
        "پیمایش و متدها",
        "<pre><code>scores = {\"Math\": 90, \"Python\": 95}\nfor subject, score in scores.items():\n    print(subject, score)\n\nprint(list(scores.keys()))\nprint(list(scores.values()))</code></pre><p>items جفت کلید و مقدار را می‌دهد؛ keys نمای کلیدها و values نمای مقدارها را برمی‌گرداند. در Python جدید ترتیب درج حفظ می‌شود.</p>"
      ],
      [
        "دیکشنری تو در تو و الگوهای امن",
        "<pre><code>students = {\n    101: {\"name\": \"Mina\", \"score\": 92},\n    102: {\"name\": \"Omid\", \"score\": 85}\n}\nrecord = students.get(101)\nif record is not None:\n    print(record[\"name\"], record[\"score\"])</code></pre><p>مقدار هر کلید می‌تواند دیکشنری دیگری باشد. قبل از دسترسی به کلیدهای احتمالی، وجود داده را بررسی کن تا خطای KeyError رخ ندهد.</p>"
      ],
      [
        "پروژه‌ها و الگوریتم",
        "<h3>پروژه اول: دفتر نمرات</h3><pre><code>scores = {\"Mina\": 92, \"Omid\": 85, \"Sara\": 88}\naverage = sum(scores.values()) / len(scores)\ntop_student = max(scores, key=scores.get)\nprint(\"Average:\", average)\nprint(\"Top:\", top_student)</code></pre><p>خروجی میانگین ۸۸٫۳۳۳... و نام Mina است.</p><h3>پروژه دوم: موجودی کتاب</h3><pre><code>inventory = {\"PY01\": 4, \"PY02\": 0}\ncode = \"PY01\"\nif inventory.get(code, 0) > 0:\n    inventory[code] -= 1\n    print(\"Borrowed\")\nelse:\n    print(\"Unavailable\")</code></pre><p>موجودی فقط در صورت بیشتر بودن از صفر کم می‌شود.</p><h3>شبه‌کد</h3><pre><code>INPUT key\nIF key exists in dictionary\n    DISPLAY its value\nELSE\n    DISPLAY not found\nEND IF</code></pre>"
      ]
    ],
    "practice": "یک دیکشنری برای سه کتاب بساز؛ عنوان و تعداد صفحه را ذخیره کن، یک مقدار را تغییر بده و کتاب دارای بیشترین صفحه را پیدا کن.",
    "quiz": [
      [
        "Dictionary داده را چگونه نگه می‌دارد؟",
        [
          "index:value",
          "key:value",
          "فقط عدد"
        ],
        1
      ],
      [
        "برای جلوگیری از KeyError کدام متد مناسب است؟",
        [
          "get",
          "append",
          "sort"
        ],
        0
      ],
      [
        "برای پیمایش هم‌زمان کلید و مقدار؟",
        [
          "items()",
          "keys()",
          "clear()"
        ],
        0
      ],
      [
        "pop چه کاری می‌کند؟",
        [
          "فقط چاپ",
          "حذف و برگرداندن مقدار",
          "مرتب‌سازی"
        ],
        1
      ],
      [
        "کلیدهای دیکشنری باید چه ویژگی داشته باشند؟",
        [
          "همیشه فهرست باشند",
          "یکتا و قابل hash باشند",
          "تکراری باشند"
        ],
        1
      ]
    ]
  },
  "14": {
    "n": 14,
    "title": "رشته‌ها؛ String و اندیس‌گذاری",
    "lead": "رشته دنباله‌ای از نویسه‌هاست. یاد می‌گیری رشته بسازی، اندیس‌گذاری و برش انجام دهی و بدانـی چرا رشته‌ها تغییرناپذیرند.",
    "sections": [
      [
        "ساخت رشته و نویسه‌ها",
        "<pre><code>language = \"Python\"\nprint(language[0])\nprint(language[-1])\nprint(len(language))</code></pre><p>خروجی: P، n و ۶. اندیس مثبت از صفر و اندیس منفی از انتها آغاز می‌شود.</p><p>برای متن چندخطی می‌توان از سه کوتیشن استفاده کرد. کوتیشن آغاز و پایان باید با هم سازگار باشد.</p>"
      ],
      [
        "Slicing یا برش",
        "<pre><code>word = \"Programming\"\nprint(word[0:4])\nprint(word[4:])\nprint(word[:6])\nprint(word[::2])</code></pre><p>خروجی: Prog، ramming، Progra و Pormig. انتهای برش شامل نمی‌شود؛ گام می‌تواند بیش از یک یا منفی باشد.</p>"
      ],
      [
        "تغییرناپذیری رشته",
        "<p>رشته Immutable است؛ یعنی نمی‌توان یک نویسه را مستقیم جایگزین کرد.</p><pre><code>name = \"karim\"\n# name[0] = \"K\"  # TypeError\nname = \"K\" + name[1:]\nprint(name)</code></pre><p>خروجی: Karim. در اینجا رشته تازه ساخته و به متغیر نسبت داده می‌شود؛ رشته قبلی تغییر نکرده است.</p>"
      ],
      [
        "پیمایش و عضویت",
        "<pre><code>message = \"learn python\"\nfor char in message:\n    print(char)\n\nprint(\"python\" in message)\nprint(\"java\" not in message)</code></pre><p>دو عبارت آخر True هستند. عملگر in وجود زیررشته را بررسی می‌کند و به بزرگی و کوچکی حروف حساس است.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: استخراج نام کاربری</h3><pre><code>email = \"mina@example.com\"\nif \"@\" in email:\n    username = email.split(\"@\")[0]\n    print(username)\nelse:\n    print(\"Invalid email\")</code></pre><p>خروجی: mina. این بررسی ساده آموزشی است و اعتبارسنجی کامل ایمیل نیست.</p><h3>پروژه دوم: شمارش نویسه‌ها</h3><pre><code>text = \"Python is fun\"\nletters = 0\nfor char in text:\n    if char != \" \":\n        letters += 1\nprint(letters)</code></pre><p>خروجی ۱۱ است؛ فاصله‌ها شمرده نمی‌شوند.</p><h3>شبه‌کد</h3><pre><code>SET count = 0\nFOR each character in text\n    IF character is not a space\n        INCREASE count\nDISPLAY count</code></pre>"
      ]
    ],
    "practice": "از یک رشته، سه نویسه اول و سه نویسه آخر را جدا کن؛ تعداد حروف بدون فاصله را نیز بشمار.",
    "quiz": [
      [
        "اندیس نخست رشته چیست؟",
        [
          "0",
          "1",
          "-1"
        ],
        0
      ],
      [
        "آیا رشته قابل تغییر مستقیم است؟",
        [
          "بله",
          "خیر",
          "فقط با عدد"
        ],
        1
      ],
      [
        "در word[1:4] اندیس ۴ چه وضعی دارد؟",
        [
          "شامل می‌شود",
          "شامل نمی‌شود",
          "خطا می‌دهد"
        ],
        1
      ],
      [
        "برای تعداد نویسه‌ها کدام تابع است؟",
        [
          "size()",
          "len()",
          "count_all()"
        ],
        1
      ],
      [
        "عملگر in چه می‌کند؟",
        [
          "بررسی عضویت",
          "حذف نویسه",
          "تبدیل نوع"
        ],
        0
      ]
    ]
  },
  "15": {
    "n": 15,
    "title": "متدهای رشته و پاک‌سازی متن",
    "lead": "با متدهای پرکاربرد رشته مانند lower، upper، strip، replace، split، join و find متن را پاک‌سازی و پردازش می‌کنی.",
    "sections": [
      [
        "تبدیل حروف",
        "<pre><code>text = \"PyThOn\"\nprint(text.lower())\nprint(text.upper())\nprint(text.capitalize())\nprint(text.title())</code></pre><p>خروجی: python، PYTHON، Python و Python. این متدها رشته تازه برمی‌گردانند.</p>"
      ],
      [
        "حذف فاصله و جایگزینی",
        "<pre><code>raw = \"   Hello Python   \"\nclean = raw.strip()\nprint(clean)\nprint(clean.replace(\"Python\", \"World\"))</code></pre><p>strip فاصله‌های ابتدا و انتها را حذف می‌کند؛ replace بخش مشخص را جایگزین می‌کند. برای حذف فقط سمت چپ lstrip و فقط سمت راست rstrip است.</p>"
      ],
      [
        "تقسیم و پیوند",
        "<pre><code>csv_line = \"Mina,92,Herat\"\nparts = csv_line.split(\",\")\nprint(parts)\nprint(\" | \".join(parts))</code></pre><p>خروجی اول فهرست سه مقدار است؛ خروجی دوم <code>Mina | 92 | Herat</code>. split رشته را به فهرست تبدیل می‌کند و join اعضای رشته‌ای فهرست را به هم وصل می‌کند.</p>"
      ],
      [
        "جست‌وجو و آزمون",
        "<pre><code>text = \"python programming\"\nprint(text.find(\"program\"))\nprint(text.startswith(\"python\"))\nprint(text.endswith(\"ing\"))\nprint(\"123\".isdigit())</code></pre><p>خروجی: ۷، True، True و True. find در صورت نبودن عبارت مقدار -1 می‌دهد. برای مقایسه بدون حساسیت به حروف می‌توان از casefold استفاده کرد.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: پاک‌سازی نام</h3><pre><code>raw_name = \"  mINA rahmani \"\nname = \" \".join(raw_name.strip().split())\nname = name.title()\nprint(name)</code></pre><p>خروجی: Mina Rahmani. split بدون آرگومان فاصله‌های تکراری را نیز یک‌دست می‌کند.</p><h3>پروژه دوم: شمارش واژه‌ها</h3><pre><code>sentence = \"Python is simple and Python is useful\"\nwords = sentence.lower().split()\nprint(\"Words:\", len(words))\nprint(\"Python count:\", words.count(\"python\"))</code></pre><p>خروجی: Words: 8 و Python count: 2.</p><h3>شبه‌کد</h3><pre><code>READ text\nCLEAN leading and trailing spaces\nSPLIT text into words\nCOUNT words\nDISPLAY count</code></pre>"
      ]
    ],
    "practice": "یک جمله دریافت کن، فاصله‌های اضافی آن را پاک کن، به حروف کوچک تبدیل کن و تعداد تکرار یک واژه را حساب کن.",
    "quiz": [
      [
        "lower چه می‌کند؟",
        [
          "حروف را کوچک می‌کند",
          "حروف را حذف می‌کند",
          "عدد می‌سازد"
        ],
        0
      ],
      [
        "strip کدام فاصله‌ها را حذف می‌کند؟",
        [
          "همه فاصله‌های میان کلمات",
          "ابتدا و انتها",
          "فقط فاصله‌های انتها"
        ],
        1
      ],
      [
        "split چه برمی‌گرداند؟",
        [
          "عدد",
          "فهرست",
          "Set"
        ],
        1
      ],
      [
        "join برای چه کاربرد دارد؟",
        [
          "پیوند رشته‌ها",
          "حذف فایل",
          "مرتب‌سازی عدد"
        ],
        0
      ],
      [
        "find در صورت پیدا نکردن چه می‌دهد؟",
        [
          "0",
          "None",
          "-1"
        ],
        2
      ]
    ]
  },
  "16": {
    "n": 16,
    "title": "حلقه while؛ تکرار وابسته به شرط",
    "lead": "حلقه while تا زمانی اجرا می‌شود که شرط درست باشد. در این درس شرط پایان، شمارنده، ورودی کنترل‌شده و جلوگیری از حلقه بی‌نهایت را یاد می‌گیری.",
    "sections": [
      [
        "ساختار while",
        "<pre><code>counter = 1\nwhile counter <= 4:\n    print(counter)\n    counter += 1\nprint(\"Finished\")</code></pre><p>خروجی ۱، ۲، ۳، ۴ و Finished است. ابتدا شرط بررسی می‌شود؛ سپس بدنه اجرا و شمارنده تغییر می‌کند.</p>"
      ],
      [
        "سه بخش ضروری حلقه",
        "<p>در حلقه کنترل‌شده معمولاً مقدار آغازین، شرط ادامه و تغییر وضعیت داریم. اگر تغییر وضعیت فراموش شود، شرط ممکن است همیشه درست بماند و حلقه پایان نیابد.</p><pre><code>remaining = 3\nwhile remaining > 0:\n    print(\"Remaining:\", remaining)\n    remaining -= 1</code></pre><p>خروجی از ۳ تا ۱ است. پس از صفر شدن remaining حلقه تمام می‌شود.</p>"
      ],
      [
        "اعتبارسنجی ورودی",
        "<pre><code>answer = \"\"\nwhile answer != \"yes\":\n    answer = input(\"Type yes to continue: \").strip().lower()\nprint(\"Accepted\")</code></pre><p>حلقه تا دریافت yes ادامه دارد. برای جلوگیری از گیرکردن کاربر، در برنامه‌های واقعی امکان لغو یا محدودیت تعداد تلاش‌ها را نیز در نظر بگیر.</p>"
      ],
      [
        "break و حلقه کنترل‌شده",
        "<pre><code>number = 1\nwhile True:\n    if number > 3:\n        break\n    print(number)\n    number += 1</code></pre><p>خروجی ۱، ۲ و ۳ است. while True فقط زمانی مناسب است که مسیر خروج روشن و قابل دسترس باشد.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: شمارش معکوس</h3><pre><code>seconds = 5\nwhile seconds > 0:\n    print(seconds)\n    seconds -= 1\nprint(\"Go!\")</code></pre><p>خروجی ۵، ۴، ۳، ۲، ۱ و Go!</p><h3>پروژه دوم: تلاش محدود</h3><pre><code>secret = \"python\"\nattempts = 0\nwhile attempts < 3:\n    guess = input(\"Keyword: \").strip().lower()\n    attempts += 1\n    if guess == secret:\n        print(\"Correct\")\n        break\nelse:\n    print(\"Attempts finished\")</code></pre><p>بخش else حلقه زمانی اجرا می‌شود که حلقه بدون break پایان یابد. ورودی درست باعث خروج زودهنگام می‌شود.</p><h3>شبه‌کد</h3><pre><code>SET counter\nWHILE condition is true\n    PROCESS current value\n    UPDATE counter\nEND WHILE</code></pre>"
      ]
    ],
    "practice": "با while از ۱۰ تا ۱ شمارش معکوس کن. سپس حلقه‌ای بساز که فقط سه بار فرصت ورود یک پاسخ داشته باشد.",
    "quiz": [
      [
        "while چه زمانی اجرا می‌شود؟",
        [
          "تا وقتی شرط درست است",
          "فقط یک بار",
          "همیشه دقیقاً ده بار"
        ],
        0
      ],
      [
        "چه چیزی از حلقه بی‌نهایت جلوگیری می‌کند؟",
        [
          "تغییر وضعیت درست",
          "نام طولانی",
          "print اضافی"
        ],
        0
      ],
      [
        "کدام دستور حلقه را فوراً متوقف می‌کند؟",
        [
          "continue",
          "break",
          "pass"
        ],
        1
      ],
      [
        "else حلقه چه زمانی اجرا می‌شود؟",
        [
          "بعد از break",
          "وقتی حلقه طبیعی تمام شود",
          "قبل از حلقه"
        ],
        1
      ],
      [
        "در حلقه شمارش معکوس معمولاً مقدار چگونه تغییر می‌کند؟",
        [
          "یک واحد کم می‌شود",
          "همیشه ثابت است",
          "دو برابر می‌شود"
        ],
        0
      ]
    ]
  },
  "17": {
    "n": 17,
    "title": "حلقه for؛ پیمایش داده‌ها",
    "lead": "حلقه for برای پیمایش رشته‌ها، فهرست‌ها، Tupleها و دیگر اشیای قابل پیمایش استفاده می‌شود. با enumerate و پیمایش دیکشنری نیز آشنا می‌شوی.",
    "sections": [
      [
        "ساختار for",
        "<pre><code>names = [\"Mina\", \"Omid\", \"Sara\"]\nfor name in names:\n    print(\"Hello\", name)</code></pre><p>در هر دور، name یکی از اعضای فهرست را می‌گیرد. پس از آخرین عضو حلقه پایان می‌یابد.</p>"
      ],
      [
        "پیمایش با enumerate",
        "<pre><code>subjects = [\"Python\", \"Math\", \"English\"]\nfor index, subject in enumerate(subjects, start=1):\n    print(index, subject)</code></pre><p>خروجی شماره‌های ۱ تا ۳ همراه با نام درس‌هاست. enumerate هم شماره و هم مقدار را می‌دهد؛ start شماره آغاز را تعیین می‌کند.</p>"
      ],
      [
        "پیمایش Dictionary",
        "<pre><code>scores = {\"Python\": 95, \"Math\": 88}\nfor subject, score in scores.items():\n    print(subject, score)</code></pre><p>items جفت کلید و مقدار را فراهم می‌کند. برای پیمایش فقط کلیدها می‌توان از keys یا خود دیکشنری استفاده کرد.</p>"
      ],
      [
        "جمع و شمارش",
        "<pre><code>numbers = [4, 7, 2, 9]\ntotal = 0\nfor number in numbers:\n    total += number\nprint(\"Total:\", total)\nprint(\"Count:\", len(numbers))</code></pre><p>خروجی Total: 22 و Count: 4 است. برای جمع مستقیم می‌توان از sum استفاده کرد؛ این مثال منطق جمع‌ساز را نشان می‌دهد.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: گزارش حضور</h3><pre><code>attendees = [\"Mina\", \"Omid\", \"Sara\"]\nfor number, person in enumerate(attendees, 1):\n    print(f\"{number}. {person} - Present\")</code></pre><h3>پروژه دوم: شمارش نمره‌های قبولی</h3><pre><code>scores = [55, 82, 71, 43, 90]\npassed = 0\nfor score in scores:\n    if score >= 60:\n        passed += 1\nprint(\"Passed:\", passed)</code></pre><p>خروجی: Passed: 3. شرط برای هر نمره جداگانه بررسی می‌شود.</p><h3>شبه‌کد</h3><pre><code>FOR each item in collection\n    PROCESS item\nEND FOR</code></pre>"
      ]
    ],
    "practice": "فهرست پنج نمره بساز و با for مجموع، میانگین و تعداد نمره‌های بالاتر از ۶۰ را محاسبه کن.",
    "quiz": [
      [
        "for معمولاً برای چه کاری مناسب است؟",
        [
          "پیمایش مجموعه",
          "ساخت پوشه",
          "تغییر رنگ"
        ],
        0
      ],
      [
        "enumerate چه چیزی اضافه می‌کند؟",
        [
          "شماره و مقدار",
          "فقط مقدار تصادفی",
          "فایل"
        ],
        0
      ],
      [
        "items در Dictionary چه می‌دهد؟",
        [
          "کلید و مقدار",
          "فقط مقدار",
          "اندیس عددی"
        ],
        0
      ],
      [
        "برای جمع اعضای فهرست کدام تابع آماده است؟",
        [
          "sum",
          "join",
          "strip"
        ],
        0
      ],
      [
        "اگر فهرست خالی باشد حلقه for چند بار اجرا می‌شود؟",
        [
          "یک بار",
          "صفر بار",
          "بی‌نهایت"
        ],
        1
      ]
    ]
  },
  "18": {
    "n": 18,
    "title": "تابع range؛ تولید دنباله عددی",
    "lead": "range یک دنباله از اعداد صحیح تولید می‌کند و معمولاً همراه for به کار می‌رود. start، stop و step و شمارش معکوس را تمرین می‌کنی.",
    "sections": [
      [
        "range با یک آرگومان",
        "<pre><code>for number in range(5):\n    print(number)</code></pre><p>خروجی ۰ تا ۴ است. stop شامل نمی‌شود و شروع پیش‌فرض صفر است.</p>"
      ],
      [
        "start و stop",
        "<pre><code>for number in range(3, 7):\n    print(number)</code></pre><p>خروجی ۳، ۴، ۵، ۶ است. بازه از start آغاز و پیش از stop پایان می‌یابد.</p>"
      ],
      [
        "گام مثبت و منفی",
        "<pre><code>print(list(range(2, 11, 2)))\nprint(list(range(5, 0, -1)))</code></pre><p>خروجی: [2, 4, 6, 8, 10] و [5, 4, 3, 2, 1]. گام صفر مجاز نیست؛ گام منفی برای حرکت رو به عقب است.</p>"
      ],
      [
        "محاسبه با range",
        "<pre><code>total = 0\nfor number in range(1, 101):\n    total += number\nprint(total)</code></pre><p>خروجی ۵۰۵۰ است. چون stop برابر ۱۰۱ است، عدد ۱۰۰ نیز وارد حلقه می‌شود.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: جدول ضرب</h3><pre><code>number = 7\nfor factor in range(1, 11):\n    print(f\"{number} x {factor} = {number * factor}\")</code></pre><h3>پروژه دوم: مجموع اعداد زوج</h3><pre><code>total = 0\nfor number in range(2, 21, 2):\n    total += number\nprint(total)</code></pre><p>خروجی ۱۱۰ است.</p><h3>شبه‌کد</h3><pre><code>FOR number FROM start TO before stop BY step\n    PROCESS number\nEND FOR</code></pre>"
      ]
    ],
    "practice": "با range جدول ضرب ۹ را بساز؛ سپس مجموع اعداد فرد ۱ تا ۹۹ را محاسبه کن.",
    "quiz": [
      [
        "range(4) چه اعدادی می‌سازد؟",
        [
          "۰ تا ۳",
          "۱ تا ۴",
          "۰ تا ۴"
        ],
        0
      ],
      [
        "آیا stop در range شامل می‌شود؟",
        [
          "بله",
          "خیر",
          "فقط گاهی"
        ],
        1
      ],
      [
        "برای شمارش معکوس گام چگونه است؟",
        [
          "منفی",
          "صفر",
          "همیشه مثبت"
        ],
        0
      ],
      [
        "range(2, 8, 2) چیست؟",
        [
          "2,4,6",
          "2,4,6,8",
          "1,3,5,7"
        ],
        0
      ],
      [
        "گام صفر چه نتیجه‌ای دارد؟",
        [
          "مجاز است",
          "ValueError",
          "یک عضو"
        ],
        1
      ]
    ]
  },
  "19": {
    "n": 19,
    "title": "break و continue؛ کنترل حلقه",
    "lead": "با break از حلقه خارج می‌شوی و با continue فقط ادامه تکرار جاری را رد می‌کنی. تفاوت دقیق این دو را با مثال می‌آموزی.",
    "sections": [
      [
        "break",
        "<pre><code>for number in range(1, 8):\n    if number == 5:\n        break\n    print(number)</code></pre><p>خروجی ۱، ۲، ۳ و ۴ است. هنگامی که شرط درست شود، حلقه بلافاصله پایان می‌یابد.</p>"
      ],
      [
        "continue",
        "<pre><code>for number in range(1, 6):\n    if number == 3:\n        continue\n    print(number)</code></pre><p>خروجی ۱، ۲، ۴ و ۵ است. فقط چاپ عدد ۳ رد می‌شود و حلقه ادامه پیدا می‌کند.</p>"
      ],
      [
        "استفاده در حلقه while",
        "<pre><code>counter = 0\nwhile counter < 5:\n    counter += 1\n    if counter == 2:\n        continue\n    if counter == 4:\n        break\n    print(counter)</code></pre><p>خروجی ۱ و ۳ است. در هر دور ابتدا شمارنده افزایش می‌یابد؛ سپس شرط‌های continue و break بررسی می‌شوند.</p>"
      ],
      [
        "پرهیز از خطا",
        "<p>در حلقه while اگر continue پیش از تغییر شمارنده اجرا شود، ممکن است حلقه بی‌نهایت شود. تغییر وضعیت باید در مسیری باشد که همه دورها به آن برسند.</p><pre><code>counter = 0\nwhile counter < 5:\n    counter += 1\n    if counter % 2 == 0:\n        continue\n    print(counter)</code></pre><p>خروجی ۱، ۳ و ۵ است.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: یافتن نخستین عدد بزرگ‌تر از ۲۰</h3><pre><code>values = [4, 12, 18, 25, 31]\nfor value in values:\n    if value > 20:\n        print(\"Found:\", value)\n        break</code></pre><h3>پروژه دوم: چاپ فقط عددهای مثبت فرد</h3><pre><code>values = [-3, 2, 5, 8, 11, -7]\nfor value in values:\n    if value <= 0 or value % 2 == 0:\n        continue\n    print(value)</code></pre><p>خروجی ۵ و ۱۱ است.</p><h3>شبه‌کد</h3><pre><code>FOR each value\n    IF stop condition\n        BREAK\n    IF skip condition\n        CONTINUE\n    PROCESS value\nEND FOR</code></pre>"
      ]
    ],
    "practice": "از یک فهرست عددی، نخستین عدد منفی را با break پیدا کن؛ سپس با continue فقط اعداد زوج را چاپ نکن.",
    "quiz": [
      [
        "break چه می‌کند؟",
        [
          "خروج از حلقه",
          "ردکردن تکرار جاری",
          "شروع حلقه"
        ],
        0
      ],
      [
        "continue چه می‌کند؟",
        [
          "پایان برنامه",
          "ردکردن تکرار جاری",
          "پاک‌کردن فهرست"
        ],
        1
      ],
      [
        "آیا continue حلقه را تمام می‌کند؟",
        [
          "بله",
          "خیر",
          "فقط در for"
        ],
        1
      ],
      [
        "در while چه چیزی باید مراقبت شود؟",
        [
          "تغییر وضعیت شمارنده",
          "نام متغیر",
          "تعداد print"
        ],
        0
      ],
      [
        "در مثال یافتن اولین مقدار مناسب، کدام دستور کاربرد دارد؟",
        [
          "break",
          "continue",
          "pass"
        ],
        0
      ]
    ]
  },
  "20": {
    "n": 20,
    "title": "حلقه‌های تو در تو؛ Nested Loops",
    "lead": "حلقه تو در تو یعنی یک حلقه درون حلقه دیگر. یاد می‌گیری تعداد اجراها را حساب کنی و جدول‌ها و الگوهای ساده بسازی.",
    "sections": [
      [
        "ساختار دو حلقه",
        "<pre><code>for row in range(1, 4):\n    for column in range(1, 3):\n        print(row, column)</code></pre><p>حلقه بیرونی سه بار و حلقه داخلی در هر بار دو بار اجرا می‌شود؛ در مجموع ۳×۲ یعنی شش اجرا.</p>"
      ],
      [
        "چاپ الگو",
        "<pre><code>for row in range(3):\n    for column in range(4):\n        print(\"*\", end=\"\")\n    print()</code></pre><p>خروجی سه ردیف ستاره است که هر ردیف چهار ستاره دارد. print خالی پس از پایان هر ردیف به خط بعد می‌رود.</p>"
      ],
      [
        "جدول ضرب",
        "<pre><code>for row in range(1, 4):\n    for column in range(1, 4):\n        print(row * column, end=\" \")\n    print()</code></pre><p>خروجی: 1 2 3 / 2 4 6 / 3 6 9. حلقه داخلی برای هر مقدار row کامل اجرا می‌شود.</p>"
      ],
      [
        "پیچیدگی تعداد اجرا",
        "<p>اگر حلقه بیرونی n بار و داخلی m بار اجرا شود، بدنه داخلی n×m بار اجرا می‌شود. اگر هر دو n باشند، تعداد اجرا n² است؛ این رشد را در تحلیل الگوریتم مهم می‌دانیم.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: جدول مختصات</h3><pre><code>for x in range(1, 4):\n    for y in range(1, 3):\n        print(f\"({x}, {y})\", end=\" \")\n    print()</code></pre><h3>پروژه دوم: مثلث ستاره‌ای</h3><pre><code>for row in range(1, 5):\n    for column in range(row):\n        print(\"*\", end=\"\")\n    print()</code></pre><p>خروجی چهار ردیف با ۱، ۲، ۳ و ۴ ستاره است.</p><h3>شبه‌کد</h3><pre><code>FOR each row\n    FOR each column\n        PROCESS cell\n    END FOR\nEND FOR</code></pre>"
      ]
    ],
    "practice": "یک مربع ۵ در ۵ از علامت # چاپ کن؛ سپس مثلثی بساز که در هر ردیف یک ستاره بیشتر داشته باشد.",
    "quiz": [
      [
        "حلقه داخلی در هر دور کدام حلقه کامل اجرا می‌شود؟",
        [
          "حلقه بیرونی",
          "حلقه داخلی",
          "هر دو متوقف"
        ],
        1
      ],
      [
        "سه دور بیرونی و دو دور داخلی چند اجرا دارد؟",
        [
          "۵",
          "۶",
          "۹"
        ],
        1
      ],
      [
        "end='' چه می‌کند؟",
        [
          "چاپ را در همان خط نگه می‌دارد",
          "حلقه را می‌بندد",
          "فاصله حذف می‌کند"
        ],
        0
      ],
      [
        "دو حلقه n در n چند اجرای داخلی دارند؟",
        [
          "2n",
          "n²",
          "n+2"
        ],
        1
      ],
      [
        "برای رفتن به خط بعد از ردیف از چه استفاده می‌کنیم؟",
        [
          "print()",
          "break",
          "len()"
        ],
        0
      ]
    ]
  },
  "21": {
    "n": 21,
    "title": "پردازش متن و حل مسئله با رشته‌ها",
    "lead": "در این درس چند مهارت رشته‌ای را کنار هم قرار می‌دهی: پیمایش، شمارش، پاک‌سازی، جست‌وجو و تحلیل متن.",
    "sections": [
      [
        "تعریف مسئله و آماده‌سازی",
        "<p>پردازش متن یعنی تبدیل متن خام به اطلاعات قابل استفاده. پیش از نوشتن کد مشخص کن فاصله‌ها، بزرگی حروف، نشانه‌گذاری و متن خالی چگونه مدیریت شوند.</p><pre><code>raw = \"  Python is FUN!  \"\nclean = raw.strip().lower()\nprint(clean)</code></pre><p>خروجی: <code>python is fun!</code>.</p>"
      ],
      [
        "شمارش واژه‌ها",
        "<pre><code>sentence = \"Python is easy and Python is useful\"\nwords = sentence.lower().split()\nprint(len(words))\nprint(words.count(\"python\"))</code></pre><p>خروجی ۸ و ۲ است. این روش برای متن ساده مناسب است؛ نشانه‌گذاری ممکن است نیاز به پاک‌سازی بیشتری داشته باشد.</p>"
      ],
      [
        "شمارش نویسه‌ها",
        "<pre><code>text = \"Hello World\"\nletters = 0\nspaces = 0\nfor char in text:\n    if char == \" \":\n        spaces += 1\n    else:\n        letters += 1\nprint(letters, spaces)</code></pre><p>خروجی ۱۰ و ۱ است. در این مثال هر نویسه غیر از فاصله در شمارش letters قرار می‌گیرد.</p>"
      ],
      [
        "جست‌وجوی الگو",
        "<pre><code>message = \"Learn Python step by step\"\nkeyword = \"python\"\nif keyword.casefold() in message.casefold():\n    print(\"Found\")\nelse:\n    print(\"Not found\")</code></pre><p>casefold مقایسه بدون حساسیت به بزرگی حروف را برای متن‌های زبانی مناسب‌تر می‌کند.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: گزارش متن</h3><pre><code>text = \"Python helps people learn programming\"\nwords = text.split()\nlong_words = [word for word in words if len(word) >= 6]\nprint(\"Word count:\", len(words))\nprint(\"Long words:\", long_words)</code></pre><h3>پروژه دوم: شمارش یک حرف</h3><pre><code>text = \"programming\"\ntarget = \"m\"\ncount = 0\nfor char in text:\n    if char == target:\n        count += 1\nprint(count)</code></pre><p>خروجی ۲ است.</p><h3>شبه‌کد</h3><pre><code>READ text\nNORMALIZE text\nSPLIT into words\nCOUNT words and matches\nDISPLAY report</code></pre>"
      ]
    ],
    "practice": "یک پاراگراف کوتاه بساز و تعداد واژه‌ها، طولانی‌ترین واژه و تعداد یک حرف انتخابی را گزارش کن.",
    "quiz": [
      [
        "برای جداکردن متن به واژه‌ها کدام متد است؟",
        [
          "split",
          "join",
          "append"
        ],
        0
      ],
      [
        "casefold برای چه کاری مناسب است؟",
        [
          "مقایسه بدون حساسیت حروف",
          "تبدیل متن به عدد",
          "حذف فایل"
        ],
        0
      ],
      [
        "len روی فهرست واژه‌ها چه می‌دهد؟",
        [
          "تعداد واژه‌ها",
          "تعداد حروف الفبا",
          "میانگین"
        ],
        0
      ],
      [
        "برای پیمایش هر نویسه از چه استفاده می‌کنیم؟",
        [
          "for char in text",
          "if text",
          "range(text)"
        ],
        0
      ],
      [
        "آیا split ساده نشانه‌گذاری را خودکار حذف می‌کند؟",
        [
          "بله",
          "خیر",
          "فقط کاما"
        ],
        1
      ]
    ]
  },
  "22": {
    "n": 22,
    "title": "برش رشته؛ Slicing",
    "lead": "با برش رشته بخش‌های دلخواه متن را با start، stop و step استخراج می‌کنی و اندیس‌های مثبت و منفی را به‌درستی به کار می‌بری.",
    "sections": [
      [
        "قالب برش",
        "<pre><code>text = \"PYTHON\"\nprint(text[1:4])\nprint(text[:3])\nprint(text[3:])</code></pre><p>خروجی: YTH، سپس P Y T و سپس H O N. stop شامل نمی‌شود.</p>"
      ],
      [
        "اندیس منفی",
        "<pre><code>text = \"Python\"\nprint(text[-1])\nprint(text[-3:])\nprint(text[:-2])</code></pre><p>خروجی: n، hon و Pyth. اندیس منفی از انتهای رشته محاسبه می‌شود.</p>"
      ],
      [
        "گام step",
        "<pre><code>digits = \"0123456789\"\nprint(digits[::2])\nprint(digits[1::2])\nprint(digits[::-1])</code></pre><p>خروجی: 02468، 13579 و 9876543210. گام منفی می‌تواند رشته را معکوس کند.</p>"
      ],
      [
        "مرزها و ایمنی",
        "<p>برش خارج از محدوده معمولاً IndexError نمی‌دهد و فقط بخش موجود را برمی‌گرداند؛ اما دسترسی مستقیم به اندیس ناموجود خطا می‌دهد.</p><pre><code>word = \"cat\"\nprint(word[0:20])\n# print(word[8])  # IndexError</code></pre><p>خروجی برش cat است. پیش از اندیس‌گذاری مستقیم، طول رشته را در نظر بگیر.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: پنهان‌سازی بخشی از شماره</h3><pre><code>phone = \"0700123456\"\nmasked = \"*\" * (len(phone) - 4) + phone[-4:]\nprint(masked)</code></pre><p>خروجی: ******3456. این فقط نمونه نمایشی است؛ اطلاعات حساس واقعی را بی‌دلیل ذخیره یا چاپ نکن.</p><h3>پروژه دوم: بررسی متن قرینه</h3><pre><code>word = \"level\"\nnormalized = word.casefold()\nprint(normalized == normalized[::-1])</code></pre><p>خروجی True است. برای جمله‌ها باید فاصله و نشانه‌ها را نیز نرمال‌سازی کنی.</p><h3>شبه‌کد</h3><pre><code>INPUT text, start, stop, step\nSET part = SLICE text\nDISPLAY part</code></pre>"
      ]
    ],
    "practice": "از یک رشته، نویسه‌های زوج را جدا کن، رشته را معکوس کن و چهار نویسه پایانی را نمایش بده.",
    "quiz": [
      [
        "در text[1:4] چند نویسه حداکثر انتخاب می‌شود؟",
        [
          "۳",
          "۴",
          "۵"
        ],
        0
      ],
      [
        "اندیس -1 چیست؟",
        [
          "اولین نویسه",
          "آخرین نویسه",
          "طول رشته"
        ],
        1
      ],
      [
        "text[::-1] چه می‌کند؟",
        [
          "معکوس می‌کند",
          "حذف می‌کند",
          "مرتب می‌کند"
        ],
        0
      ],
      [
        "برش خارج از محدوده معمولاً چه می‌کند؟",
        [
          "IndexError",
          "بخش موجود را برمی‌گرداند",
          "برنامه را می‌بندد"
        ],
        1
      ],
      [
        "stop در slicing شامل است؟",
        [
          "بله",
          "خیر",
          "فقط منفی"
        ],
        1
      ]
    ]
  },
  "23": {
    "n": 23,
    "title": "متدهای رشته؛ ابزارهای پرکاربرد",
    "lead": "در این درس متدهای جست‌وجو، جایگزینی، آزمون نوع نویسه، حذف فاصله و تبدیل حروف را با مثال‌های دقیق تمرین می‌کنی.",
    "sections": [
      [
        "تبدیل حروف و فاصله",
        "<pre><code>text = \"  hello PYTHON  \"\nprint(text.strip())\nprint(text.strip().title())\nprint(text.lower())</code></pre><p>strip رشته جدید بدون فاصله ابتدا و انتها می‌سازد. lower و title نیز رشته تازه برمی‌گردانند.</p>"
      ],
      [
        "replace و count",
        "<pre><code>message = \"red blue red\"\nprint(message.replace(\"red\", \"green\"))\nprint(message.count(\"red\"))</code></pre><p>خروجی: green blue green و سپس ۲. replace همه موارد را جایگزین می‌کند مگر count محدودکننده داده شود.</p>"
      ],
      [
        "find و startswith",
        "<pre><code>filename = \"report.csv\"\nprint(filename.find(\".\"))\nprint(filename.startswith(\"report\"))\nprint(filename.endswith(\".csv\"))</code></pre><p>خروجی ۶، True و True. find اندیس نخستین تطبیق یا -1 را می‌دهد.</p>"
      ],
      [
        "آزمون‌های رشته",
        "<pre><code>print(\"123\".isdigit())\nprint(\"abc\".isalpha())\nprint(\"abc123\".isalnum())\nprint(\"   \".isspace())</code></pre><p>هر چهار خروجی True است. این متدها برای بررسی ساده مفیدند؛ اما اعتبارسنجی کامل ورودی را جایگزین نمی‌کنند.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: پاک‌سازی کد محصول</h3><pre><code>raw = \"  py-001 \"\ncode = raw.strip().upper().replace(\"-\", \"\")\nprint(code)</code></pre><p>خروجی PY001.</p><h3>پروژه دوم: شمارش واژه هدف</h3><pre><code>sentence = \"Python is useful; Python is readable.\"\nwords = sentence.lower().replace(\";\", \"\").replace(\".\", \"\").split()\nprint(words.count(\"python\"))</code></pre><p>خروجی ۲. برای متن پیچیده‌تر از روش‌های استاندارد پردازش متن استفاده می‌شود.</p><h3>شبه‌کد</h3><pre><code>READ raw_text\nSTRIP spaces\nNORMALIZE case\nREPLACE unwanted symbols\nCOUNT target</code></pre>"
      ]
    ],
    "practice": "یک کد کالا را پاک‌سازی کن و بررسی کن فقط شامل حروف و عدد باشد؛ تعداد تکرار یک واژه را هم حساب کن.",
    "quiz": [
      [
        "replace چه می‌کند؟",
        [
          "جایگزینی متن",
          "تبدیل به فهرست",
          "ساخت عدد"
        ],
        0
      ],
      [
        "find در نبود عبارت چه می‌دهد؟",
        [
          "-1",
          "0",
          "True"
        ],
        0
      ],
      [
        "isdigit برای چه چیزی True می‌دهد؟",
        [
          "123",
          "abc",
          "a1"
        ],
        0
      ],
      [
        "endswith چه بررسی می‌کند؟",
        [
          "پایان رشته",
          "ابتدای رشته",
          "طول رشته"
        ],
        0
      ],
      [
        "آیا متدهای رشته معمولاً رشته اصلی را تغییر می‌دهند؟",
        [
          "بله",
          "خیر؛ رشته تازه می‌سازند",
          "فقط در حلقه"
        ],
        1
      ]
    ]
  },
  "24": {
    "n": 24,
    "title": "قالب‌بندی متن؛ f-string",
    "lead": "برای ساخت پیام‌های خوانا و گزارش‌ها از f-string، format و قالب‌های عددی استفاده می‌کنی؛ همچنین با escape sequence و متن چندخطی آشنا می‌شوی.",
    "sections": [
      [
        "f-string پایه",
        "<pre><code>name = \"Mina\"\nscore = 91\nprint(f\"{name} scored {score}\")</code></pre><p>خروجی: Mina scored 91. حرف f پیش از کوتیشن اجازه می‌دهد مقدار متغیرها داخل آکولاد قرار گیرد.</p>"
      ],
      [
        "قالب‌بندی عدد",
        "<pre><code>price = 1234.567\nprint(f\"{price:.2f}\")\nprint(f\"{price:,.1f}\")</code></pre><p>خروجی: 1234.57 و 1,234.6. .2f دو رقم اعشار و کاما جداکننده هزارگان است.</p>"
      ],
      [
        "تراز و عرض",
        "<pre><code>for name in [\"Ali\", \"Sara\"]:\n    print(f\"{name:<10} | {len(name):>3}\")</code></pre><p>علامت <code>&lt;</code> چپ‌چین و <code>&gt;</code> راست‌چین می‌کند؛ عدد پس از آن عرض میدان است.</p>"
      ],
      [
        "format و escape",
        "<pre><code>template = \"{} has {} books\"\nprint(template.format(\"Mina\", 4))\nprint(\"First line\\nSecond line\")\nprint(\"She said: \\\"Hello\\\"\")</code></pre><p>format جای خالی‌ها را با آرگومان‌ها پر می‌کند. \\n خط تازه و \\\" کوتیشن را درون رشته نمایش می‌دهد.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: رسید ساده</h3><pre><code>product = \"Notebook\"\nquantity = 3\nunit_price = 12.5\ntotal = quantity * unit_price\nprint(f\"{product}: {quantity} x {unit_price:.2f} = {total:.2f}\")</code></pre><p>خروجی Notebook: 3 x 12.50 = 37.50.</p><h3>پروژه دوم: گزارش نمره</h3><pre><code>student = \"Omid\"\nscore = 87.456\nprint(f\"Student: {student}\\nScore: {score:.1f}%\")</code></pre><p>نمره با یک رقم اعشار نمایش داده می‌شود.</p><h3>شبه‌کد</h3><pre><code>CALCULATE total\nFORMAT values for display\nPRINT formatted report</code></pre>"
      ]
    ],
    "practice": "یک فاکتور سه قلمی بساز و با f-string تعداد، قیمت واحد و مجموع را با دو رقم اعشار نمایش بده.",
    "quiz": [
      [
        "f-string با چه حرفی آغاز می‌شود؟",
        [
          "f",
          "s",
          "p"
        ],
        0
      ],
      [
        ":.2f چه می‌کند؟",
        [
          "دو رقم اعشار",
          "دو رقم صحیح",
          "حذف اعشار"
        ],
        0
      ],
      [
        "\\n چیست؟",
        [
          "خط تازه",
          "تب",
          "کوتیشن"
        ],
        0
      ],
      [
        "format برای چه استفاده می‌شود؟",
        [
          "جای‌گذاری مقادیر",
          "حذف متغیر",
          "ساخت حلقه"
        ],
        0
      ],
      [
        "علامت > در قالب‌بندی چه می‌کند؟",
        [
          "راست‌چین",
          "چپ‌چین",
          "حذف"
        ],
        0
      ]
    ]
  },
  "25": {
    "n": 25,
    "title": "تمرین جامع رشته‌ها",
    "lead": "این درس یک کارگاه عملی برای ترکیب رشته، حلقه، شرط، فهرست و دیکشنری است. مسئله را مرحله‌به‌مرحله تحلیل و گزارش نهایی تولید می‌کنی.",
    "sections": [
      [
        "تحلیل مسئله",
        "<p>ورودی را به چند گام کوچک تقسیم کن: پاک‌سازی متن، تبدیل حروف، جداسازی واژه‌ها، شمارش، استخراج داده و نمایش گزارش. هر مرحله باید خروجی مشخص داشته باشد.</p>"
      ],
      [
        "پاک‌سازی و توکن‌سازی",
        "<pre><code>text = \"Python, Java, Python, C++\"\nclean = text.lower().replace(\",\", \"\")\nwords = clean.split()\nprint(words)</code></pre><p>خروجی: فهرست واژه‌ها. توجه کن که برای متن واقعی باید نشانه‌گذاری‌ها با دقت بیشتری پاک شوند.</p>"
      ],
      [
        "شمارش با Dictionary",
        "<pre><code>text = \"red blue red green blue red\"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)</code></pre><p>خروجی شامل red: 3، blue: 2 و green: 1 است. get مقدار قبلی را می‌دهد و اگر کلید نباشد صفر برمی‌گرداند.</p>"
      ],
      [
        "استخراج و مرتب‌سازی",
        "<pre><code>words = [\"python\", \"ai\", \"database\", \"code\"]\nlong_words = sorted(word for word in words if len(word) > 4)\nprint(long_words)</code></pre><p>خروجی: database و python به ترتیب الفبایی. generator expression به sorted داده می‌دهد.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: تحلیل واژه‌ها</h3><pre><code>text = \"Python is easy and Python is powerful\"\nwords = text.lower().split()\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nfor word, count in sorted(counts.items()):\n    print(f\"{word}: {count}\")</code></pre><h3>پروژه دوم: گزارش طول واژه</h3><pre><code>sentence = \"Learn Python step by step\"\nwords = sentence.split()\nlongest = max(words, key=len)\nshortest = min(words, key=len)\nprint(\"Longest:\", longest)\nprint(\"Shortest:\", shortest)</code></pre><p>برای متن خالی باید پیش از max و min خالی‌بودن فهرست را بررسی کنی.</p><h3>شبه‌کد</h3><pre><code>READ text\nNORMALIZE and SPLIT\nFOR each word\n    UPDATE frequency dictionary\nDISPLAY sorted report</code></pre>"
      ]
    ],
    "practice": "برنامه تحلیل متن را توسعه بده تا واژه‌های تکراری را با تعدادشان چاپ کند و برای متن خالی پیام مناسب بده.",
    "quiz": [
      [
        "برای شمارش فراوانی واژه کدام ساختار مناسب است؟",
        [
          "Dictionary",
          "Tuple",
          "float"
        ],
        0
      ],
      [
        "get(word, 0) چه می‌کند؟",
        [
          "مقدار قبلی یا صفر",
          "حذف کلید",
          "تبدیل به رشته"
        ],
        0
      ],
      [
        "max(words, key=len) چه می‌یابد؟",
        [
          "بلندترین واژه",
          "کوتاه‌ترین واژه",
          "آخرین واژه"
        ],
        0
      ],
      [
        "پیش از max روی فهرست چه باید بررسی شود؟",
        [
          "خالی نبودن",
          "رنگ",
          "نام متغیر"
        ],
        0
      ],
      [
        "sorted چه می‌کند؟",
        [
          "مرتب‌سازی",
          "حذف تکرار",
          "تبدیل نوع"
        ],
        0
      ]
    ]
  },
  "26": {
    "n": 26,
    "title": "مدیریت عملی فهرست‌ها؛ جست‌وجو و فیلتر",
    "lead": "List یکی از مهم‌ترین ساختارهای داده Python است. در این درس داده‌ها را پیمایش، جست‌وجو، فیلتر و گزارش‌سازی می‌کنی.",
    "sections": [
      [
        "ساخت و دسترسی",
        "<pre><code>scores = [72, 90, 65, 88]\nprint(scores[0])\nprint(scores[-1])\nprint(len(scores))</code></pre><p>خروجی ۷۲، ۸۸ و ۴ است. List مرتب و قابل تغییر است و می‌تواند داده‌های تکراری داشته باشد.</p>"
      ],
      [
        "جست‌وجو و عضویت",
        "<pre><code>names = [\"Mina\", \"Omid\", \"Sara\"]\ntarget = \"Omid\"\nif target in names:\n    print(\"Found at\", names.index(target))\nelse:\n    print(\"Not found\")</code></pre><p>خروجی Found at 1 است. index در صورت نبود عضو ValueError می‌دهد؛ بنابراین ابتدا عضویت را بررسی کن.</p>"
      ],
      [
        "فیلتر با حلقه",
        "<pre><code>scores = [45, 78, 91, 55, 84]\npassed = []\nfor score in scores:\n    if score >= 60:\n        passed.append(score)\nprint(passed)</code></pre><p>خروجی [78, 91, 84] است. فهرست تازه فقط اعضای مطابق شرط را نگه می‌دارد.</p>"
      ],
      [
        "List Comprehension",
        "<pre><code>numbers = [1, 2, 3, 4, 5]\nsquares = [number ** 2 for number in numbers]\neven = [number for number in numbers if number % 2 == 0]\nprint(squares)\nprint(even)</code></pre><p>خروجی [1,4,9,16,25] و [2,4]. برای منطق پیچیده، حلقه معمولی خواناتر است.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: گزارش نمره‌ها</h3><pre><code>scores = [72, 90, 65, 88]\npassed = [score for score in scores if score >= 60]\nprint(\"Passed:\", len(passed))\nprint(\"Average:\", sum(scores) / len(scores))</code></pre><h3>پروژه دوم: جست‌وجوی کالا</h3><pre><code>products = [\"pen\", \"book\", \"bag\"]\nquery = \"book\"\nmatches = [item for item in products if query in item]\nprint(matches)</code></pre><p>برای جست‌وجوی بدون حساسیت به حروف، هر دو مقدار را با casefold نرمال کن.</p><h3>شبه‌کد</h3><pre><code>FOR each item in list\n    IF item matches condition\n        ADD item to result\nDISPLAY result</code></pre>"
      ]
    ],
    "practice": "فهرست نمره بساز؛ نمره‌های قبولی را جدا کن، میانگین را حساب کن و بزرگ‌ترین نمره را بیاب.",
    "quiz": [
      [
        "List چگونه است؟",
        [
          "مرتب و قابل تغییر",
          "تغییرناپذیر",
          "فقط یکتا"
        ],
        0
      ],
      [
        "in چه چیزی را بررسی می‌کند؟",
        [
          "عضویت",
          "نوع داده",
          "طول"
        ],
        0
      ],
      [
        "index برای عضو ناموجود چه می‌کند؟",
        [
          "ValueError",
          "None",
          "صفر"
        ],
        0
      ],
      [
        "List Comprehension چه می‌سازد؟",
        [
          "فهرست تازه",
          "فایل",
          "کلاس"
        ],
        0
      ],
      [
        "برای مجموع اعداد کدام تابع است؟",
        [
          "sum",
          "join",
          "strip"
        ],
        0
      ]
    ]
  },
  "27": {
    "n": 27,
    "title": "افزودن و حذف عناصر فهرست",
    "lead": "متدهای append، extend، insert، remove، pop و clear را می‌آموزی و تفاوت آن‌ها را در برنامه‌های واقعی بررسی می‌کنی.",
    "sections": [
      [
        "append و extend",
        "<pre><code>items = [\"pen\", \"book\"]\nitems.append(\"bag\")\nitems.extend([\"ruler\", \"eraser\"])\nprint(items)</code></pre><p>append یک عضو را اضافه می‌کند؛ extend اعضای یک iterable را جداگانه می‌افزاید.</p><p>اگر یک فهرست را با append اضافه کنی، همان فهرست به‌عنوان یک عضو تو در تو قرار می‌گیرد.</p>"
      ],
      [
        "insert و remove",
        "<pre><code>items = [\"pen\", \"book\", \"bag\"]\nitems.insert(1, \"ruler\")\nitems.remove(\"book\")\nprint(items)</code></pre><p>insert در اندیس مشخص عضو را اضافه می‌کند. remove نخستین مقدار برابر را حذف می‌کند و اگر وجود نداشته باشد ValueError می‌دهد.</p>"
      ],
      [
        "pop و del",
        "<pre><code>items = [\"a\", \"b\", \"c\"]\nlast = items.pop()\ndel items[0]\nprint(last)\nprint(items)</code></pre><p>pop عضو را حذف و برمی‌گرداند؛ بدون اندیس آخرین عضو را می‌گیرد. del می‌تواند عضو یا برش را حذف کند.</p>"
      ],
      [
        "پاک‌کردن و ایمنی",
        "<pre><code>items = [\"a\", \"b\"]\nitems.clear()\nprint(items)\n\nvalues = [1, 2, 2, 3]\nif 2 in values:\n    values.remove(2)\nprint(values)</code></pre><p>clear فهرست را خالی می‌کند. remove فقط نخستین ۲ را حذف می‌کند؛ برای حذف همه موارد باید پیمایش یا فیلتر انجام دهی.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: سبد خرید</h3><pre><code>cart = []\ncart.append(\"book\")\ncart.extend([\"pen\", \"bag\"])\nremoved = cart.pop(1)\nprint(\"Removed:\", removed)\nprint(\"Cart:\", cart)</code></pre><h3>پروژه دوم: حذف مقدارهای تکراری</h3><pre><code>values = [1, 2, 2, 3, 2, 4]\nclean = []\nfor value in values:\n    if value not in clean:\n        clean.append(value)\nprint(clean)</code></pre><p>این روش ترتیب نخستین رخدادها را حفظ می‌کند.</p><h3>شبه‌کد</h3><pre><code>INPUT operation\nIF add\n    APPEND item\nELSE IF remove and item exists\n    REMOVE item\nDISPLAY list</code></pre>"
      ]
    ],
    "practice": "یک سبد خرید بساز؛ سه کالا اضافه کن، یکی را حذف کن و اگر کالا وجود نداشت پیام مناسب بده.",
    "quiz": [
      [
        "append چه چیزی اضافه می‌کند؟",
        [
          "یک عضو",
          "همه اعضای iterable جداگانه",
          "فقط عدد"
        ],
        0
      ],
      [
        "extend چه می‌کند؟",
        [
          "اعضای iterable را جداگانه اضافه می‌کند",
          "آخرین عضو را حذف می‌کند",
          "مرتب می‌کند"
        ],
        0
      ],
      [
        "remove برای مقدار ناموجود چه می‌کند؟",
        [
          "ValueError",
          "None",
          "هیچ‌وقت خطا نمی‌دهد"
        ],
        0
      ],
      [
        "pop چه برمی‌گرداند؟",
        [
          "عضو حذف‌شده",
          "طول فهرست",
          "فهرست مرتب"
        ],
        0
      ],
      [
        "clear چه می‌کند؟",
        [
          "فهرست را خالی می‌کند",
          "فهرست را حذف متغیر می‌کند",
          "فقط عضو اول"
        ],
        0
      ]
    ]
  },
  "28": {
    "n": 28,
    "title": "مرتب‌سازی و کپی فهرست‌ها",
    "lead": "با sort و sorted مرتب‌سازی می‌کنی، ترتیب صعودی و نزولی را می‌فهمی و تفاوت کپی واقعی با ارجاع مشترک را بررسی می‌کنی.",
    "sections": [
      [
        "sort در برابر sorted",
        "<pre><code>numbers = [4, 1, 3, 2]\nresult = sorted(numbers)\nprint(result)\nprint(numbers)\nnumbers.sort()\nprint(numbers)</code></pre><p>sorted فهرست تازه می‌سازد و اصل را دست‌نخورده می‌گذارد؛ sort همان فهرست را تغییر می‌دهد و None برمی‌گرداند.</p>"
      ],
      [
        "ترتیب نزولی و کلید",
        "<pre><code>scores = [72, 95, 81]\nprint(sorted(scores, reverse=True))\nnames = [\"Omid\", \"Sara\", \"Ali\"]\nprint(sorted(names, key=len))</code></pre><p>reverse=True ترتیب نزولی می‌دهد. key تابعی تعیین می‌کند هر عضو بر اساس چه معیاری مرتب شود.</p>"
      ],
      [
        "ارجاع مشترک",
        "<pre><code>original = [1, 2, 3]\nalias = original\nalias.append(4)\nprint(original)</code></pre><p>خروجی [1,2,3,4] است؛ چون هر دو نام به یک فهرست اشاره می‌کنند. انتساب معمولی کپی نمی‌سازد.</p>"
      ],
      [
        "کپی سطحی",
        "<pre><code>original = [1, 2, 3]\ncopied = original.copy()\ncopied.append(4)\nprint(original)\nprint(copied)</code></pre><p>اصل [1,2,3] و کپی [1,2,3,4] است. برای فهرست‌های تو در تو، copy سطحی اعضای داخلی را مشترک نگه می‌دارد؛ برای جداسازی عمیق از copy.deepcopy استفاده می‌شود.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: رتبه‌بندی نمره</h3><pre><code>scores = [78, 95, 82, 91]\nranking = sorted(scores, reverse=True)\nfor rank, score in enumerate(ranking, 1):\n    print(rank, score)</code></pre><h3>پروژه دوم: حفظ نسخه اولیه</h3><pre><code>prices = [10, 20, 30]\ndiscounted = prices.copy()\nfor index in range(len(discounted)):\n    discounted[index] *= 0.9\nprint(prices)\nprint(discounted)</code></pre><p>فهرست قیمت اصلی باقی می‌ماند و نسخه تخفیف‌خورده جداگانه محاسبه می‌شود.</p><h3>شبه‌کد</h3><pre><code>COPY original list\nSORT copied list by chosen key\nDISPLAY original and sorted copy</code></pre>"
      ]
    ],
    "practice": "فهرست نمره‌ها را بدون تغییر نسخه اصلی مرتب کن؛ سپس یک کپی مستقل بساز و یک عضو به آن اضافه کن.",
    "quiz": [
      [
        "sorted چه برمی‌گرداند؟",
        [
          "فهرست تازه",
          "None",
          "عدد"
        ],
        0
      ],
      [
        "sort چه می‌کند؟",
        [
          "همان فهرست را تغییر می‌دهد",
          "فهرست تازه می‌سازد",
          "فهرست را خالی می‌کند"
        ],
        0
      ],
      [
        "reverse=True چه می‌کند؟",
        [
          "ترتیب معکوس/نزولی",
          "حذف تکرار",
          "کپی عمیق"
        ],
        0
      ],
      [
        "alias = original چه می‌سازد؟",
        [
          "ارجاع مشترک",
          "کپی مستقل",
          "Tuple"
        ],
        0
      ],
      [
        "copy() برای فهرست تو در تو چه نوع کپی است؟",
        [
          "سطحی",
          "عمیق",
          "بدون کپی"
        ],
        0
      ]
    ]
  },
  "29": {
    "n": 29,
    "title": "Tuple و Set؛ انتخاب ساختار مناسب",
    "lead": "در این درس Tuple و Set را عمیق‌تر مقایسه می‌کنی و یاد می‌گیری برای داده‌های ثابت، اعضای یکتا و عملیات عضویت کدام ساختار مناسب‌تر است.",
    "sections": [
      [
        "مقایسه List و Tuple",
        "<p>List قابل تغییر است؛ Tuple تغییرناپذیر. اگر داده‌ها باید ثابت بمانند، Tuple انتخاب مناسبی است. اگر افزودن و حذف لازم است، List مناسب‌تر است.</p><pre><code>coordinates = (35.7, 51.4)\ncolors = [\"red\", \"blue\"]\ncolors.append(\"green\")\nprint(coordinates)\nprint(colors)</code></pre>"
      ],
      [
        "Tuple بازگشایی‌شده",
        "<pre><code>def get_user():\n    return (\"Mina\", 17)\n\nname, age = get_user()\nprint(name, age)</code></pre><p>تابع چند مقدار را به شکل یک Tuple برمی‌گرداند و دو متغیر آن را بازگشایی می‌کنند.</p>"
      ],
      [
        "Set برای یکتایی و عضویت",
        "<pre><code>registered = {\"A12\", \"B04\", \"A12\"}\nprint(len(registered))\nprint(\"B04\" in registered)\nregistered.add(\"C08\")\nprint(sorted(registered))</code></pre><p>تکرار حذف می‌شود. Set برای بررسی عضویت و عملیات مجموعه‌ای مناسب است؛ اندیس ندارد.</p>"
      ],
      [
        "مجموعه‌های کاربردی",
        "<pre><code>required = {\"name\", \"email\", \"phone\"}\nprovided = {\"name\", \"email\"}\nmissing = required - provided\nprint(sorted(missing))</code></pre><p>خروجی phone است. این روش برای بررسی فیلدهای لازم یک فرم یا رکورد مفید است.</p>"
      ],
      [
        "پروژه‌ها",
        "<h3>پروژه اول: کنترل فیلدهای لازم</h3><pre><code>required = {\"name\", \"email\", \"password\"}\nsubmitted = {\"name\", \"email\"}\nmissing = required - submitted\nif missing:\n    print(\"Missing:\", sorted(missing))\nelse:\n    print(\"Ready\")</code></pre><h3>پروژه دوم: مقایسه دو گروه</h3><pre><code>group_a = {\"Mina\", \"Omid\", \"Sara\"}\ngroup_b = {\"Sara\", \"Reza\"}\nprint(\"Shared:\", sorted(group_a & group_b))\nprint(\"All:\", sorted(group_a | group_b))</code></pre><h3>شبه‌کد</h3><pre><code>SET required fields\nSET submitted fields\nSET missing = required - submitted\nIF missing is empty\n    DISPLAY ready\nELSE\n    DISPLAY missing fields</code></pre>"
      ]
    ],
    "practice": "برای یک فرم، مجموعه فیلدهای اجباری و فیلدهای واردشده را بساز و موارد جاافتاده را نمایش بده.",
    "quiz": [
      [
        "Tuple چه ویژگی دارد؟",
        [
          "تغییرناپذیر",
          "همیشه یکتا",
          "بدون ترتیب"
        ],
        0
      ],
      [
        "Set چه چیزی را حذف می‌کند؟",
        [
          "اعضای تکراری",
          "همه رشته‌ها",
          "اعداد منفی"
        ],
        0
      ],
      [
        "برای یافتن فیلدهای جاافتاده کدام عملگر مناسب است؟",
        [
          "-",
          "*",
          "//"
        ],
        0
      ],
      [
        "آیا Set اندیس دارد؟",
        [
          "بله",
          "خیر",
          "فقط عددی"
        ],
        1
      ],
      [
        "برای داده ثابت و مرتب کدام مناسب‌تر است؟",
        [
          "Tuple",
          "Set",
          "dict خالی"
        ],
        0
      ]
    ]
  }
};
  const previousOpenLesson = window.openLesson;
  window.openLesson = function (number) {
    const lesson = lessons[number];
    if (!lesson) return previousOpenLesson(number);
    if (number > state.unlocked) { toast("ابتدا درس‌های قبلی را تکمیل کن."); return; }
    showPage("lesson");
    const sectionsHtml = lesson.sections.map((section, index) =>
      '<h2>' + (index + 1) + '. ' + section[0] + '</h2>' + section[1]
    ).join("");
    const quizHtml = lesson.quiz.map((q, i) =>
      '<div class="quiz-question"><b>' + (i + 1) + '. ' + q[0] + '</b>' +
      q[1].map((choice, j) => '<label><input type="radio" name="q' + (i + 1) + '" value="' + j + '"> ' + choice + '</label>').join("") +
      '</div>'
    ).join("");
    $("#lessonContent").innerHTML =
      '<section class="lesson-reading"><span class="eyebrow">مبانی پایتون · درس ' + fa(number) + '</span>' +
      '<h1>درس ' + fa(number) + ': ' + lesson.title + '</h1><p class="lesson-lead">' + lesson.lead + '</p>' +
      '<div class="info-box"><b>روش مطالعه:</b> کدها را خودت اجرا کن، خروجی را پیش‌بینی کن و سپس نتیجه را بررسی کن. پروژه اول را با راهنمایی و پروژه دوم را مستقل انجام بده. زمان پیشنهادی: ۹۰ تا ۱۲۰ دقیقه.</div>' +
      sectionsHtml +
      '<h2>تمرین مستقل</h2><p>' + lesson.practice + '</p>' +
      '<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>' +
      quizHtml + '<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div>' +
      '<div class="lesson-completion"><h2>شرایط تکمیل درس</h2><p>نمونه‌ها و پروژه‌ها را اجرا کن و در آزمون حداقل ۸۰ امتیاز بگیر.</p>' +
      '<button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button><p id="completionHint" class="muted">ابتدا به هر پنج پرسش پاسخ بده.</p></div></section>';
    let passed = false;
    $("#submitDetailedQuiz").onclick = async () => {
      let score = 0, answered = 0;
      lesson.quiz.forEach((q, i) => {
        const selected = document.querySelector('input[name="q' + (i + 1) + '"]:checked');
        if (selected) { answered++; if (Number(selected.value) === q[2]) score += 20; }
      });
      if (answered !== 5) {
        $("#detailedQuizResult").textContent = "لطفاً به هر پنج پرسش پاسخ بده.";
        passed = false; $("#completeDetailedLesson").disabled = true; return;
      }
      passed = score >= 80;
      $("#detailedQuizResult").textContent = "نمره: " + score + " از ۱۰۰. " + (passed ? "آزمون را قبول شدی." : "برای قبولی حداقل ۸۰ امتیاز لازم است؛ دوباره تلاش کن.");
      if (backendOnline && backendStudentId) {
        try { await apiRequest("/api/students/" + backendStudentId + "/quiz", {method:"POST", body:JSON.stringify({lesson_id:number, score})}); }
        catch (error) { toast("نمره بررسی شد؛ ذخیره پایگاه داده انجام نشد."); }
      }
      $("#completeDetailedLesson").disabled = !passed;
      $("#completionHint").textContent = passed ? "آزمون قبول شد؛ پروژه‌ها را نیز انجام بده." : "برای بازشدن درس بعدی حداقل ۸۰ امتیاز لازم است.";
    };
    $("#completeDetailedLesson").onclick = () => {
      if (!passed) return;
      if (!state.done.includes(number)) state.done.push(number);
      state.unlocked = Math.max(state.unlocked, Math.min(TOTAL_LESSONS, number + 1));
      save(); renderLessons(); toast("درس " + fa(number) + " تکمیل شد."); showPage("courses");
    };
  };
})();
