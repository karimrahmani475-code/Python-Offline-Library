/* بانک کدهای توضیح‌دار؛ هر رکورد شامل هدف، خروجی، تشریح خط‌ها و تمرین است. */
const PYTHON_CODE_BANK = [
  {
    "id": 1,
    "cat": "مبانی",
    "title": "نمایش پیام",
    "level": "مبتدی",
    "goal": "آشنایی با print برای نمایش متن در خروجی.",
    "code": "print(\"سلام، پایتون!\")",
    "output": "سلام، پایتون!",
    "lines": [
      "print نام تابعی است که مقدار را در خروجی نشان می‌دهد.",
      "متن داخل کوتیشن یک رشته (str) است.",
      "پرانتزها آرگومان تابع را مشخص می‌کنند."
    ],
    "practice": "پیام را به نام خودت و یک جمله خوشامدگویی تغییر بده."
  },
  {
    "id": 2,
    "cat": "مبانی",
    "title": "ذخیره نام در متغیر",
    "level": "مبتدی",
    "goal": "نگهداری یک مقدار متنی برای استفاده دوباره.",
    "code": "student_name = \"Sara\"\nprint(student_name)",
    "output": "Sara",
    "lines": [
      "student_name نام متغیر است؛ نام‌ها بهتر است معنی‌دار باشند.",
      "علامت = مقدار سمت راست را در متغیر سمت چپ ذخیره می‌کند.",
      "print مقدار فعلی متغیر را نمایش می‌دهد."
    ],
    "practice": "نام متغیر را به city تغییر بده و نام یک شهر را ذخیره کن."
  },
  {
    "id": 3,
    "cat": "مبانی",
    "title": "چند نوع داده",
    "level": "مبتدی",
    "goal": "شناخت عدد صحیح، اعشاری، متن و مقدار منطقی.",
    "code": "age = 18\nheight = 1.72\nname = \"Ali\"\nis_student = True\nprint(type(age), type(height), type(name), type(is_student))",
    "output": "<class 'int'> <class 'float'> <class 'str'> <class 'bool'>",
    "lines": [
      "age یک عدد صحیح (int) است.",
      "height عدد اعشاری (float) است.",
      "name یک رشته متنی (str) است.",
      "True یک مقدار منطقی (bool) است؛ فقط True و False داریم.",
      "type() نوع داده هر مقدار را برمی‌گرداند."
    ],
    "practice": "برای یک کتاب، عنوان، قیمت، تعداد صفحه و موجودبودن را با نوع مناسب تعریف کن."
  },
  {
    "id": 4,
    "cat": "ورودی و خروجی",
    "title": "گرفتن نام از کاربر",
    "level": "مبتدی",
    "goal": "دریافت اطلاعات با input و نمایش پاسخ.",
    "code": "name = input(\"نامت چیست؟ \")\nprint(\"خوش آمدی\", name)",
    "output": "اگر ورودی Karim باشد: خوش آمدی Karim",
    "lines": [
      "input پیام راهنما را نمایش می‌دهد و منتظر تایپ کاربر می‌ماند.",
      "مقدار واردشده به شکل رشته برگردانده می‌شود.",
      "مقدار دریافتی در name ذخیره می‌شود.",
      "print چند مقدار را با فاصله نمایش می‌دهد."
    ],
    "practice": "سن را نیز بگیر و همراه نام نمایش بده."
  },
  {
    "id": 5,
    "cat": "ورودی و خروجی",
    "title": "تبدیل ورودی به عدد",
    "level": "مبتدی",
    "goal": "تبدیل رشته دریافتی به عدد صحیح.",
    "code": "age_text = input(\"سن: \")\nage = int(age_text)\nprint(age + 1)",
    "output": "برای ورودی 17 خروجی 18 است.",
    "lines": [
      "input همیشه متن برمی‌گرداند؛ حتی اگر کاربر عدد بنویسد.",
      "int() رشته عددی را به عدد صحیح تبدیل می‌کند.",
      "پس از تبدیل، می‌توان محاسبات عددی انجام داد.",
      "اگر ورودی عدد معتبر نباشد، ValueError رخ می‌دهد."
    ],
    "practice": "قیمت یک کالا را بگیر و مالیات فرضی ۱۰ درصد را محاسبه کن."
  },
  {
    "id": 6,
    "cat": "محاسبات",
    "title": "چهار عمل اصلی",
    "level": "مبتدی",
    "goal": "استفاده از جمع، تفریق، ضرب و تقسیم.",
    "code": "a = 12\nb = 4\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)",
    "output": "16\n8\n48\n3.0",
    "lines": [
      "دو متغیر عددی تعریف می‌شوند.",
      "+ جمع دو مقدار را انجام می‌دهد.",
      "- تفریق مقدار دوم از اول را انجام می‌دهد.",
      "* ضرب را انجام می‌دهد.",
      "/ تقسیم معمولی انجام می‌دهد و نتیجه آن float است."
    ],
    "practice": "برای دو عدد دیگر همین چهار عمل را انجام بده."
  },
  {
    "id": 7,
    "cat": "محاسبات",
    "title": "باقی‌مانده تقسیم",
    "level": "مبتدی",
    "goal": "یادگیری عملگر % برای تشخیص زوج و فرد.",
    "code": "number = 17\nremainder = number % 2\nprint(remainder)",
    "output": "1",
    "lines": [
      "number عدد مورد بررسی است.",
      "% باقی‌مانده تقسیم عدد اول بر دوم را محاسبه می‌کند.",
      "اگر باقی‌مانده تقسیم بر ۲ صفر باشد عدد زوج است؛ در غیر این صورت فرد است.",
      "print باقی‌مانده را نشان می‌دهد."
    ],
    "practice": "بررسی کن عدد 24 زوج است یا فرد و نتیجه را چاپ کن."
  },
  {
    "id": 8,
    "cat": "شرط‌ها",
    "title": "شرط ساده if",
    "level": "مبتدی",
    "goal": "اجرای دستور فقط در صورت درست بودن شرط.",
    "code": "temperature = 28\nif temperature > 25:\n    print(\"هوا گرم است\")",
    "output": "هوا گرم است",
    "lines": [
      "متغیر دما مقدار ۲۸ را نگه می‌دارد.",
      "if شرط را بررسی می‌کند.",
      "> یعنی بزرگ‌تر از؛ شرط ۲۸ > ۲۵ درست است.",
      "خط داخل if با چهار فاصله تورفتگی دارد و فقط در صورت درست بودن شرط اجرا می‌شود."
    ],
    "practice": "اگر موجودی حساب بیشتر از ۱۰۰ باشد پیام «کافی است» نمایش بده."
  },
  {
    "id": 9,
    "cat": "شرط‌ها",
    "title": "if و else",
    "level": "مبتدی",
    "goal": "انتخاب یکی از دو مسیر بر اساس شرط.",
    "code": "score = 63\nif score >= 50:\n    print(\"قبول\")\nelse:\n    print(\"نیاز به تمرین\")",
    "output": "قبول",
    "lines": [
      "score نمره را نگه می‌دارد.",
      ">= یعنی بزرگ‌تر یا مساوی.",
      "اگر شرط درست باشد بلوک if اجرا می‌شود.",
      "else مسیر جایگزین است و وقتی شرط نادرست باشد اجرا می‌شود."
    ],
    "practice": "شرطی بنویس که دمای زیر صفر را «یخبندان» اعلام کند."
  },
  {
    "id": 10,
    "cat": "شرط‌ها",
    "title": "چند حالت با elif",
    "level": "مبتدی",
    "goal": "دسته‌بندی مقدار در چند بازه.",
    "code": "score = 82\nif score >= 90:\n    level = \"عالی\"\nelif score >= 70:\n    level = \"خوب\"\nelse:\n    level = \"نیازمند تلاش\"\nprint(level)",
    "output": "خوب",
    "lines": [
      "ابتدا نمره ذخیره می‌شود.",
      "if نخستین شرط را بررسی می‌کند.",
      "elif فقط وقتی شرط‌های قبلی درست نبوده‌اند بررسی می‌شود.",
      "else وقتی هیچ شرط قبلی درست نباشد اجرا می‌شود.",
      "در پایان مقدار دسته‌بندی‌شده چاپ می‌شود."
    ],
    "practice": "سه سطح برای نمره‌های ۸۰، ۶۰ و کمتر از ۶۰ تعریف کن."
  },
  {
    "id": 11,
    "cat": "حلقه‌ها",
    "title": "تکرار با for و range",
    "level": "مبتدی",
    "goal": "اجرای یک دستور برای چند عدد.",
    "code": "for number in range(1, 6):\n    print(number)",
    "output": "1\n2\n3\n4\n5",
    "lines": [
      "for حلقه‌ای برای پیمایش مقدارها می‌سازد.",
      "number در هر دور مقدار بعدی را می‌گیرد.",
      "range(1, 6) عددهای ۱ تا ۵ را تولید می‌کند؛ عدد ۶ شامل نیست.",
      "دستور print در هر دور یک‌بار اجرا می‌شود."
    ],
    "practice": "عددهای ۲ تا ۲۰ را با فاصله ۲ چاپ کن."
  },
  {
    "id": 12,
    "cat": "حلقه‌ها",
    "title": "جمع عددها با حلقه",
    "level": "مبتدی",
    "goal": "ساخت مجموع تدریجی با یک متغیر.",
    "code": "total = 0\nfor number in range(1, 5):\n    total = total + number\nprint(total)",
    "output": "10",
    "lines": [
      "total از صفر آغاز می‌شود تا جمع قبلی را نگه دارد.",
      "حلقه عددهای ۱، ۲، ۳ و ۴ را تولید می‌کند.",
      "در هر دور، عدد فعلی به مجموع قبلی افزوده می‌شود.",
      "پس از پایان حلقه، مجموع برابر ۱۰ است."
    ],
    "practice": "مجموع عددهای ۱ تا ۱۰ را حساب کن."
  },
  {
    "id": 13,
    "cat": "حلقه‌ها",
    "title": "حلقه while",
    "level": "مبتدی",
    "goal": "تکرار تا زمانی که شرط درست است.",
    "code": "count = 1\nwhile count <= 3:\n    print(count)\n    count += 1",
    "output": "1\n2\n3",
    "lines": [
      "count شمارنده را از ۱ شروع می‌کند.",
      "while تا وقتی count <= 3 درست باشد ادامه می‌یابد.",
      "عدد فعلی چاپ می‌شود.",
      "count += 1 معادل count = count + 1 است و شمارنده را افزایش می‌دهد؛ این کار از حلقه بی‌پایان جلوگیری می‌کند."
    ],
    "practice": "از ۵ تا ۱ به شکل معکوس شمارش کن."
  },
  {
    "id": 14,
    "cat": "رشته‌ها",
    "title": "حروف بزرگ و کوچک",
    "level": "مبتدی",
    "goal": "تبدیل شکل حروف با متدهای رشته.",
    "code": "word = \"Python\"\nprint(word.upper())\nprint(word.lower())",
    "output": "PYTHON\npython",
    "lines": [
      "word رشته Python را نگه می‌دارد.",
      "upper() یک نسخه با حروف بزرگ برمی‌گرداند.",
      "lower() یک نسخه با حروف کوچک برمی‌گرداند.",
      "این متدها رشته اصلی را تغییر نمی‌دهند؛ نتیجه جدید برمی‌گردانند."
    ],
    "practice": "نام شهر را با title() به شکل عنوانی نمایش بده."
  },
  {
    "id": 15,
    "cat": "رشته‌ها",
    "title": "طول یک متن",
    "level": "مبتدی",
    "goal": "شمارش تعداد نویسه‌های یک رشته.",
    "code": "message = \"Hello\"\nsize = len(message)\nprint(size)",
    "output": "5",
    "lines": [
      "message متن مورد بررسی است.",
      "len() تعداد نویسه‌های رشته را برمی‌گرداند.",
      "عدد برگشتی در size ذخیره می‌شود.",
      "فاصله‌ها نیز در شمارش طول رشته حساب می‌شوند."
    ],
    "practice": "طول نام خودت را محاسبه کن."
  },
  {
    "id": 16,
    "cat": "رشته‌ها",
    "title": "قالب‌بندی با f-string",
    "level": "مبتدی",
    "goal": "قرار دادن مقدار متغیر داخل متن.",
    "code": "name = \"Mina\"\nage = 19\nprint(f\"{name} is {age} years old.\")",
    "output": "Mina is 19 years old.",
    "lines": [
      "نام و سن در دو متغیر جداگانه ذخیره می‌شوند.",
      "حرف f پیش از کوتیشن، رشته را f-string می‌کند.",
      "عبارت داخل آکولادها با مقدار متغیر جایگزین می‌شود.",
      "این روش برای ساخت پیام‌های خوانا کاربرد دارد."
    ],
    "practice": "نام یک کتاب و تعداد صفحه‌هایش را در یک f-string نمایش بده."
  },
  {
    "id": 17,
    "cat": "فهرست‌ها",
    "title": "ساخت و دسترسی به List",
    "level": "مبتدی",
    "goal": "نگهداری چند مقدار مرتب در یک فهرست.",
    "code": "fruits = [\"apple\", \"banana\", \"orange\"]\nprint(fruits[0])\nprint(fruits[2])",
    "output": "apple\norange",
    "lines": [
      "کروشه‌ها یک List می‌سازند.",
      "اعضای فهرست با کاما جدا می‌شوند.",
      "اندیس‌گذاری از صفر آغاز می‌شود؛ پس fruits[0] عضو اول است.",
      "fruits[2] عضو سوم را برمی‌گرداند."
    ],
    "practice": "فهرست سه مضمون بساز و عضو دوم را چاپ کن."
  },
  {
    "id": 18,
    "cat": "فهرست‌ها",
    "title": "افزودن عضو به List",
    "level": "مبتدی",
    "goal": "افزودن یک مقدار در پایان فهرست.",
    "code": "tasks = [\"study\", \"read\"]\ntasks.append(\"practice\")\nprint(tasks)",
    "output": "['study', 'read', 'practice']",
    "lines": [
      "tasks فهرستی از دو کار است.",
      "append() یک عضو را به انتهای فهرست اضافه می‌کند.",
      "خود فهرست تغییر می‌کند؛ append فهرست تازه‌ای برنمی‌گرداند.",
      "print فهرست جدید را نشان می‌دهد."
    ],
    "practice": "یک فهرست خرید بساز و دو کالا به آن اضافه کن."
  },
  {
    "id": 19,
    "cat": "فهرست‌ها",
    "title": "پیمایش اعضای فهرست",
    "level": "مبتدی",
    "goal": "خواندن تک‌تک اعضای یک List.",
    "code": "subjects = [\"Math\", \"Python\", \"English\"]\nfor subject in subjects:\n    print(subject)",
    "output": "Math\nPython\nEnglish",
    "lines": [
      "فهرست subjects سه مضمون دارد.",
      "for هر بار یکی از اعضای فهرست را در subject قرار می‌دهد.",
      "دستور print برای هر عضو اجرا می‌شود.",
      "برای پیمایش مستقیم فهرست معمولاً نیازی به اندیس نیست."
    ],
    "practice": "فهرست پنج نام بساز و همه را با حلقه چاپ کن."
  },
  {
    "id": 20,
    "cat": "دیکشنری",
    "title": "ساخت Dictionary",
    "level": "مبتدی",
    "goal": "ذخیره داده به شکل کلید و مقدار.",
    "code": "student = {\"name\": \"Omid\", \"age\": 20}\nprint(student[\"name\"])\nprint(student[\"age\"])",
    "output": "Omid\n20",
    "lines": [
      "آکولاد با جفت‌های کلید و مقدار یک Dictionary می‌سازد.",
      "name کلید اول و Omid مقدار آن است.",
      "student['name'] مقدار وابسته به کلید name را می‌خواند.",
      "کلید age مقدار عددی ۲۰ را نگه می‌دارد."
    ],
    "practice": "برای یک لپ‌تاپ، brand و ram و price را در دیکشنری ذخیره کن."
  },
  {
    "id": 21,
    "cat": "دیکشنری",
    "title": "افزودن و تغییر مقدار",
    "level": "مبتدی",
    "goal": "به‌روزرسانی یک Dictionary با کلید.",
    "code": "profile = {\"name\": \"Sara\"}\nprofile[\"city\"] = \"Herat\"\nprofile[\"name\"] = \"Sahar\"\nprint(profile)",
    "output": "{'name': 'Sahar', 'city': 'Herat'}",
    "lines": [
      "دیکشنری اولیه فقط کلید name را دارد.",
      "اگر کلید city وجود نداشته باشد، انتساب مقدار آن را ایجاد می‌کند.",
      "انتساب به کلید name مقدار قبلی را جایگزین می‌کند.",
      "print ساختار به‌روزشده را نشان می‌دهد."
    ],
    "practice": "کلید رشته تحصیلی را اضافه کن و مقدار شهر را تغییر بده."
  },
  {
    "id": 22,
    "cat": "توابع",
    "title": "تعریف تابع ساده",
    "level": "مبتدی",
    "goal": "بسته‌بندی دستورها برای استفاده دوباره.",
    "code": "def greet():\n    print(\"Welcome!\")\n\ngreet()",
    "output": "Welcome!",
    "lines": [
      "def برای تعریف تابع استفاده می‌شود.",
      "greet نام تابع است و پرانتزها محل پارامترها هستند.",
      "بدنه تابع با تورفتگی مشخص می‌شود.",
      "تعریف تابع به‌تنهایی آن را اجرا نمی‌کند؛ greet() تابع را فراخوانی می‌کند."
    ],
    "practice": "تابعی به نام show_subject بساز که نام مضمون دلخواه را چاپ کند."
  },
  {
    "id": 23,
    "cat": "توابع",
    "title": "تابع با پارامتر",
    "level": "مبتدی",
    "goal": "فرستادن داده به تابع هنگام فراخوانی.",
    "code": "def greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Karim\")",
    "output": "Hello Karim",
    "lines": [
      "تابع greet یک پارامتر به نام name دارد.",
      "پارامتر متغیری است که هنگام فراخوانی مقدار می‌گیرد.",
      "در فراخوانی، رشته Karim به تابع فرستاده می‌شود.",
      "تابع همان مقدار را در پیام چاپ می‌کند."
    ],
    "practice": "تابعی بنویس که نام و شهر را بگیرد و یک جمله بسازد."
  },
  {
    "id": 24,
    "cat": "توابع",
    "title": "بازگرداندن مقدار با return",
    "level": "مبتدی",
    "goal": "دریافت نتیجه محاسبه از تابع.",
    "code": "def square(number):\n    return number * number\n\nresult = square(5)\nprint(result)",
    "output": "25",
    "lines": [
      "def تابع square را با پارامتر number تعریف می‌کند.",
      "return حاصل ضرب عدد در خودش را به فراخواننده برمی‌گرداند.",
      "square(5) تابع را با مقدار ۵ اجرا می‌کند.",
      "نتیجه بازگشتی در result ذخیره می‌شود و چاپ می‌گردد."
    ],
    "practice": "تابعی بنویس که دو عدد را بگیرد و حاصل جمع را برگرداند."
  },
  {
    "id": 25,
    "cat": "خطا و فایل",
    "title": "مدیریت خطای تبدیل عدد",
    "level": "مبتدی تا متوسط",
    "goal": "جلوگیری از توقف ناگهانی برنامه هنگام ورودی نامعتبر.",
    "code": "text = \"abc\"\ntry:\n    number = int(text)\nexcept ValueError:\n    print(\"لطفاً عدد معتبر وارد کن\")",
    "output": "لطفاً عدد معتبر وارد کن",
    "lines": [
      "text رشته‌ای است که عدد معتبر نیست.",
      "try بخش کدی را مشخص می‌کند که ممکن است خطا بدهد.",
      "int(text) تلاش می‌کند رشته را به عدد صحیح تبدیل کند.",
      "چون abc عدد نیست، ValueError رخ می‌دهد.",
      "except ValueError خطای مشخص را می‌گیرد و پیام مناسب نمایش می‌دهد."
    ],
    "practice": "ورودی کاربر را با input بگیر و تبدیل به عدد را داخل try قرار بده."
  },
  {
    "id": 26,
    "cat": "ماژول‌ها",
    "title": "ساخت ماژول و واردکردن تابع",
    "level": "متوسط",
    "goal": "جداکردن یک تابع در فایل مستقل و استفاده از آن در برنامه اصلی.",
    "code": "def greet(name):\n    return f\"سلام {name}\"\n\n# در main.py:\n# from greetings import greet\n# print(greet(\"سارا\"))",
    "output": "سلام سارا",
    "lines": [
      "فایل greetings.py می‌تواند تابع greet را نگه دارد.",
      "def تابعی با پارامتر name تعریف می‌کند.",
      "return نتیجه را به برنامه فراخواننده برمی‌گرداند.",
      "در فایل دیگر، دستور from greetings import greet تابع را وارد می‌کند؛ دو فایل باید در مسیر قابل دسترس باشند."
    ],
    "practice": "فایل math_tools.py بساز و تابعی برای محاسبه مربع عدد در آن قرار بده."
  },
  {
    "id": 27,
    "cat": "کلاس و شیء",
    "title": "ساخت کلاس Task",
    "level": "متوسط",
    "goal": "تعریف یک نوع داده با ویژگی و رفتار مشخص.",
    "code": "class Task:\n    def __init__(self, title):\n        self.title = title\n        self.done = False\n\n    def complete(self):\n        self.done = True\n\ntask = Task(\"مطالعه پایتون\")\ntask.complete()\nprint(task.title, task.done)",
    "output": "مطالعه پایتون True",
    "lines": [
      "class یک الگو برای ساخت اشیا تعریف می‌کند.",
      "__init__ هنگام ساخت شیء اجرا می‌شود.",
      "self به همان شیء ساخته‌شده اشاره می‌کند.",
      "title و done ویژگی‌های هر کار هستند.",
      "complete وضعیت کار را به انجام‌شده تغییر می‌دهد."
    ],
    "practice": "متدی به نام reopen بساز که وضعیت کار را دوباره False کند."
  },
  {
    "id": 28,
    "cat": "آزمون و تست",
    "title": "نوشتن تست با unittest",
    "level": "متوسط",
    "goal": "بررسی خودکار خروجی تابع با مقدار مورد انتظار.",
    "code": "import unittest\n\ndef add(a, b):\n    return a + b\n\nclass AddTests(unittest.TestCase):\n    def test_add(self):\n        self.assertEqual(add(2, 3), 5)\n\nif __name__ == \"__main__\":\n    unittest.main()",
    "output": "Ran 1 test ... OK",
    "lines": [
      "unittest ابزار استاندارد تست در پایتون است.",
      "تابع add دو مقدار را جمع می‌کند.",
      "کلاس تست از unittest.TestCase ارث می‌برد.",
      "نام متد تست با test_ آغاز می‌شود.",
      "assertEqual نتیجه تابع را با مقدار مورد انتظار مقایسه می‌کند.",
      "unittest.main تست‌ها را اجرا می‌کند."
    ],
    "practice": "یک تست اضافه کن که جمع عدد منفی و مثبت را بررسی کند."
  },
  {
    "id": 29,
    "cat": "گزارش‌گیری",
    "title": "ثبت رویداد با logging",
    "level": "متوسط",
    "goal": "ثبت پیام‌های برنامه در فایل گزارش برای بررسی بعدی.",
    "code": "import logging\n\nlogging.basicConfig(\n    filename=\"app.log\",\n    level=logging.INFO,\n    format=\"%(levelname)s: %(message)s\"\n)\n\nlogging.info(\"برنامه آغاز شد\")\nlogging.warning(\"یک ورودی نیاز به بررسی دارد\")",
    "output": "در فایل app.log دو رویداد ثبت می‌شود.",
    "lines": [
      "logging کتابخانه استاندارد ثبت رویدادهاست.",
      "basicConfig محل و سطح ثبت پیام‌ها را تعیین می‌کند.",
      "filename نام فایل گزارش است.",
      "INFO برای رویدادهای عادی و WARNING برای وضعیت‌های نیازمند توجه است.",
      "پیام‌ها به‌جای نمایش صرف در صفحه، در فایل گزارش ذخیره می‌شوند."
    ],
    "practice": "در یک تابع محاسبه میانگین، شروع و پایان موفق محاسبه را ثبت کن."
  },
  {
    "id": 30,
    "cat": "فایل و JSON",
    "title": "خواندن تنظیمات با مقدار پیش‌فرض",
    "level": "متوسط",
    "goal": "خواندن تنظیمات JSON و استفاده از مقدارهای پیش‌فرض در صورت نبود فایل.",
    "code": "import json\nfrom pathlib import Path\n\nconfig_file = Path(\"config.json\")\ndefaults = {\"language\": \"fa\", \"items\": 10}\n\nif config_file.exists():\n    settings = json.loads(config_file.read_text(encoding=\"utf-8\"))\nelse:\n    settings = defaults.copy()\n\nprint(settings[\"language\"])",
    "output": "اگر فایل وجود نداشته باشد: fa",
    "lines": [
      "Path مسیر فایل تنظیمات را نگه می‌دارد.",
      "exists بررسی می‌کند فایل وجود دارد یا نه.",
      "read_text محتوای فایل را با UTF-8 می‌خواند.",
      "json.loads متن JSON را به ساختار پایتون تبدیل می‌کند.",
      "copy یک دیکشنری مستقل از مقدارهای پیش‌فرض می‌سازد."
    ],
    "practice": "اگر کلید language در فایل نبود، مقدار fa را به تنظیمات اضافه کن."
  },
  {
    "id": 31,
    "cat": "فایل و پوشه",
    "title": "پیمایش فایل‌های متنی با pathlib",
    "level": "متوسط",
    "goal": "یافتن فایل‌های txt در پوشه انتخاب‌شده و خواندن امن آن‌ها.",
    "code": "from pathlib import Path\n\nfolder = Path(\"notes\")\nfor file_path in folder.glob(\"*.txt\"):\n    try:\n        content = file_path.read_text(encoding=\"utf-8\")\n        print(file_path.name, len(content))\n    except (OSError, UnicodeDecodeError) as error:\n        print(\"خواندن فایل ناموفق بود:\", error)",
    "output": "برای هر فایل متنی، نام و تعداد نویسه‌ها نمایش داده می‌شود.",
    "lines": [
      "Path یک مسیر قابل مدیریت می‌سازد.",
      "glob با الگوی *.txt فایل‌های متنی را پیدا می‌کند.",
      "read_text محتوای هر فایل را می‌خواند.",
      "try/except خطاهای دسترسی یا رمزگذاری را مدیریت می‌کند.",
      "len تعداد نویسه‌های متن را برمی‌گرداند."
    ],
    "practice": "فقط فایل‌هایی را نمایش بده که عبارت Python در متن آن‌ها وجود دارد."
  },
  {
    "id": 32,
    "cat": "داده و CSV",
    "title": "اعتبارسنجی ردیف‌های CSV",
    "level": "متوسط",
    "goal": "خواندن داده جدولی و جداکردن ردیف‌های معتبر از نامعتبر.",
    "code": "import csv\n\nvalid = []\nwith open(\"grades.csv\", newline=\"\", encoding=\"utf-8\") as file:\n    for row in csv.DictReader(file):\n        try:\n            score = float(row[\"score\"])\n            if 0 <= score <= 20:\n                valid.append((row[\"name\"], score))\n        except (ValueError, KeyError):\n            print(\"ردیف نامعتبر:\", row)\n\nprint(\"تعداد معتبر:\", len(valid))",
    "output": "تعداد معتبر: تعداد ردیف‌های دارای نمره عددی بین صفر و بیست",
    "lines": [
      "csv.DictReader هر ردیف را به صورت دیکشنری می‌خواند.",
      "float مقدار نمره را به عدد اعشاری تبدیل می‌کند.",
      "شرط بازه نمره را بررسی می‌کند.",
      "ردیف معتبر به فهرست اضافه می‌شود.",
      "ValueError یا KeyError برای داده نامعتبر مدیریت می‌شود."
    ],
    "practice": "میانگین نمره‌های معتبر را حساب و نمایش بده."
  },
  {
    "id": 33,
    "cat": "توابع و خطاها",
    "title": "اعتبارسنجی نمره در تابع",
    "level": "متوسط",
    "goal": "ساخت تابع قابل استفاده مجدد برای بررسی محدوده عدد.",
    "code": "def validate_score(value):\n    score = float(value)\n    if not 0 <= score <= 20:\n        raise ValueError(\"نمره باید بین صفر و بیست باشد.\")\n    return score\n\ntry:\n    print(validate_score(\"18.5\"))\nexcept ValueError as error:\n    print(\"خطا:\", error)",
    "output": "18.5",
    "lines": [
      "تابع validate_score یک مقدار دریافت می‌کند.",
      "float مقدار متنی عددی را به عدد تبدیل می‌کند.",
      "شرط زنجیره‌ای بررسی می‌کند عدد در بازه صفر تا بیست باشد.",
      "raise خطای مشخصی ایجاد می‌کند اگر مقدار خارج از بازه باشد.",
      "return مقدار معتبر را برمی‌گرداند."
    ],
    "practice": "تابع مشابهی برای اعتبارسنجی سن بین صفر تا ۱۲۰ بساز."
  },
  {
    "id": 34,
    "cat": "تاریخ و گزارش",
    "title": "ساخت گزارش متنی",
    "level": "متوسط",
    "goal": "ترکیب داده‌ها و ذخیره گزارش خوانا در فایل.",
    "code": "from pathlib import Path\nfrom datetime import datetime\n\nstudents = [(\"سارا\", 19), (\"علی\", 15)]\naverage = sum(score for name, score in students) / len(students)\nreport = [\n    \"گزارش نمره‌ها\",\n    datetime.now().strftime(\"%Y-%m-%d %H:%M\"),\n    *(f\"{name}: {score}\" for name, score in students),\n    f\"میانگین: {average:.2f}\"\n]\nPath(\"report.txt\").write_text(\"\\n\".join(report), encoding=\"utf-8\")",
    "output": "گزارش در فایل report.txt ذخیره می‌شود.",
    "lines": [
      "datetime.now زمان فعلی را می‌گیرد.",
      "strftime زمان را به متن با قالب مشخص تبدیل می‌کند.",
      "عبارت مولد، نام و نمره هر دانشجو را به خط گزارش تبدیل می‌کند.",
      "average میانگین نمره‌ها را محاسبه می‌کند.",
      "join خط‌ها را به یک متن پیوسته تبدیل می‌کند.",
      "write_text گزارش را با UTF-8 ذخیره می‌کند."
    ],
    "practice": "بالاترین نمره را نیز به گزارش اضافه کن."
  },
  {
    "id": 35,
    "cat": "ساختار برنامه",
    "title": "جداکردن منطق برنامه از رابط کاربر",
    "level": "متوسط",
    "goal": "قرار دادن توابع اصلی در یک فایل و استفاده از آن‌ها در فایل برنامه.",
    "code": "# gradebook.py\ndef class_average(scores):\n    if not scores:\n        raise ValueError(\"فهرست خالی است\")\n    return sum(scores) / len(scores)\n\n# app.py\n# from gradebook import class_average\n# print(class_average([12, 16, 20]))",
    "output": "16.0",
    "lines": [
      "فایل gradebook.py منطق محاسبه را نگه می‌دارد.",
      "تابع از تقسیم بر فهرست خالی جلوگیری می‌کند.",
      "sum مجموع نمره‌ها و len تعداد آن‌ها را می‌دهد.",
      "در app.py تابع از ماژول وارد می‌شود.",
      "این جداسازی تست، توسعه و نگهداری برنامه را آسان‌تر می‌کند."
    ],
    "practice": "تابع result_label را به gradebook.py اضافه کن و در app.py فراخوانی کن."
  },
  {
    "id": 36,
    "cat": "برنامه‌نویسی شیءگرا",
    "title": "پروژه کتاب با کلاس",
    "level": "متوسط",
    "goal": "ساخت شیء کتاب و تغییر وضعیت خوانده‌شدن آن.",
    "code": "class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n        self.is_read = False\n\n    def mark_as_read(self):\n        self.is_read = True\n\nbook = Book(\"Python\", \"Sample Author\")\nbook.mark_as_read()\nprint(book.title, book.is_read)",
    "output": "Python True",
    "lines": [
      "class Book الگوی ساخت اشیای کتاب را تعریف می‌کند.",
      "__init__ هنگام ساخته‌شدن شیء اجرا می‌شود.",
      "self.title و self.author ویژگی‌های هر کتاب هستند.",
      "is_read در آغاز False است.",
      "متد mark_as_read وضعیت همان شیء را تغییر می‌دهد."
    ],
    "practice": "متدی اضافه کن که نام نویسنده و وضعیت کتاب را در یک جمله برگرداند."
  },
  {
    "id": 37,
    "cat": "برنامه‌نویسی شیءگرا",
    "title": "حساب تمرینی با اعتبارسنجی",
    "level": "متوسط",
    "goal": "تمرین کپسوله‌سازی و کنترل مقدارهای ورودی در یک کلاس آموزشی.",
    "code": "class PracticeAccount:\n    def __init__(self, balance=0):\n        if balance < 0:\n            raise ValueError(\"موجودی منفی مجاز نیست\")\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"مبلغ باید مثبت باشد\")\n        self._balance += amount\n\n    @property\n    def balance(self):\n        return self._balance\n\naccount = PracticeAccount(100)\naccount.deposit(25)\nprint(account.balance)",
    "output": "125",
    "lines": [
      "این کلاس فقط یک شبیه‌سازی آموزشی است.",
      "__init__ مقدار آغازین را بررسی می‌کند.",
      "_balance با قرارداد نام‌گذاری به‌عنوان ویژگی داخلی مشخص شده است.",
      "deposit مبلغ مثبت را به موجودی تمرینی می‌افزاید.",
      "property امکان خواندن کنترل‌شده موجودی را می‌دهد."
    ],
    "practice": "متد برداشت تمرینی بساز که برداشت بیشتر از موجودی را رد کند."
  },
  {
    "id": 38,
    "cat": "وراثت و چندریختی",
    "title": "شکل‌ها با وراثت",
    "level": "متوسط",
    "goal": "استفاده از کلاس پایه و بازنویسی متد در کلاس‌های فرزند.",
    "code": "class Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nshape = Rectangle(4, 3)\nprint(shape.area())",
    "output": "12",
    "lines": [
      "Shape کلاس پایه است.",
      "area در کلاس پایه قرارداد محاسبه مساحت را مشخص می‌کند.",
      "Rectangle از Shape ارث می‌برد.",
      "سازنده طول و عرض را در ویژگی‌ها ذخیره می‌کند.",
      "Rectangle متد area را با فرمول مستطیل پیاده‌سازی می‌کند."
    ],
    "practice": "کلاس Circle را با شعاع و مساحت تقریبی pi*r*r اضافه کن."
  },
  {
    "id": 39,
    "cat": "وراثت و چندریختی",
    "title": "پرداخت کارمند با چندریختی",
    "level": "متوسط",
    "goal": "فراخوانی یک نام متد با رفتار متفاوت در کلاس‌های مختلف.",
    "code": "class Employee:\n    def payment(self):\n        raise NotImplementedError\n\nclass MonthlyEmployee(Employee):\n    def __init__(self, salary):\n        self.salary = salary\n\n    def payment(self):\n        return self.salary\n\nclass HourlyEmployee(Employee):\n    def __init__(self, hours, rate):\n        self.hours = hours\n        self.rate = rate\n\n    def payment(self):\n        return self.hours * self.rate\n\nworkers = [MonthlyEmployee(1200), HourlyEmployee(10, 15)]\nfor worker in workers:\n    print(worker.payment())",
    "output": "1200\n150",
    "lines": [
      "Employee کلاس پایه برای انواع کارمند است.",
      "MonthlyEmployee پرداخت ثابت ماهانه را برمی‌گرداند.",
      "HourlyEmployee پرداخت را از ساعت ضربدر نرخ محاسبه می‌کند.",
      "هر دو کلاس متد payment دارند اما پیاده‌سازی متفاوت است.",
      "حلقه بدون دانستن نوع دقیق شیء همان متد را فراخوانی می‌کند."
    ],
    "practice": "کلاس کارمند پروژه‌ای بساز که مبلغ هر پروژه را برگرداند."
  },
  {
    "id": 40,
    "cat": "کلاس و فهرست‌ها",
    "title": "سبد خرید شیءگرا",
    "level": "متوسط",
    "goal": "نگهداری چند کالا و محاسبه مجموع قیمت با کلاس‌ها.",
    "code": "class Cart:\n    def __init__(self):\n        self.items = []\n\n    def add(self, name, price):\n        if price < 0:\n            raise ValueError(\"قیمت نامعتبر است\")\n        self.items.append({\"name\": name, \"price\": price})\n\n    def total(self):\n        return sum(item[\"price\"] for item in self.items)\n\ncart = Cart()\ncart.add(\"Notebook\", 30)\ncart.add(\"Pen\", 5)\nprint(cart.total())",
    "output": "35",
    "lines": [
      "Cart یک سبد خرید می‌سازد.",
      "items فهرست کالاهای سبد است.",
      "add پیش از افزودن، قیمت منفی را رد می‌کند.",
      "هر کالا به شکل دیکشنری نام و قیمت دارد.",
      "total با عبارت مولد قیمت‌ها را جمع می‌کند."
    ],
    "practice": "متدی بساز که تعداد کالاها را برگرداند."
  },
  {
    "id": 41,
    "cat": "کلاس و آزمون",
    "title": "آزمون چندگزینه‌ای با کلاس",
    "level": "متوسط",
    "goal": "مدل‌سازی پرسش و پاسخ و محاسبه امتیاز.",
    "code": "class Question:\n    def __init__(self, text, answer):\n        self.text = text\n        self.answer = answer\n\nquestions = [\n    Question(\"2 + 2 چند است؟\", \"4\"),\n    Question(\"نام زبان ما چیست؟\", \"Python\")\n]\nscore = 0\nfor question in questions:\n    print(question.text)\n    user_answer = input(\"پاسخ: \").strip()\n    if user_answer.lower() == question.answer.lower():\n        score += 1\nprint(\"امتیاز:\", score, \"از\", len(questions))",
    "output": "خروجی به پاسخ‌هایی که کاربر وارد می‌کند بستگی دارد.",
    "lines": [
      "Question داده‌های هر پرسش را کنار هم نگه می‌دارد.",
      "فهرست questions دو شیء پرسش دارد.",
      "score امتیاز را از صفر آغاز می‌کند.",
      "حلقه هر پرسش را نمایش می‌دهد و پاسخ می‌گیرد.",
      "lower مقایسه متن را نسبت به بزرگی حروف بی‌تفاوت می‌کند."
    ],
    "practice": "برای هر پرسش یک توضیح پاسخ درست نیز ذخیره کن."
  },
  {
    "id": 42,
    "cat": "فایل و JSON",
    "title": "ذخیره کارها با کلاس و JSON",
    "level": "متوسط",
    "goal": "تبدیل فهرست اشیا به داده JSON و ذخیره محلی.",
    "code": "import json\nfrom pathlib import Path\n\nclass Task:\n    def __init__(self, title, done=False):\n        self.title = title\n        self.done = done\n\ntasks = [Task(\"تمرین پایتون\"), Task(\"مرور درس\", True)]\ndata = [{\"title\": task.title, \"done\": task.done} for task in tasks]\nPath(\"tasks.json\").write_text(\n    json.dumps(data, ensure_ascii=False, indent=2),\n    encoding=\"utf-8\"\n)\nprint(\"تعداد کارها:\", len(data))",
    "output": "تعداد کارها: 2",
    "lines": [
      "json برای تبدیل داده پایتون به قالب JSON استفاده می‌شود.",
      "Task ساختار هر کار را تعریف می‌کند.",
      "فهرست tasks دو شیء کار دارد.",
      "عبارت مولد ویژگی‌های هر شیء را به دیکشنری تبدیل می‌کند.",
      "ensure_ascii=False حروف فارسی را خوانا نگه می‌دارد.",
      "write_text داده را در فایل محلی ذخیره می‌کند."
    ],
    "practice": "فایل tasks.json را بخوان و کارهای انجام‌شده را جداگانه نمایش بده."
  },
  {
    "id": 43,
    "cat": "کلاس و مدیریت داده",
    "title": "مدیریت موجودی کالا",
    "level": "متوسط",
    "goal": "مدیریت نام کالا و تعداد موجودی با متدهای کلاس.",
    "code": "class Product:\n    def __init__(self, name, quantity):\n        if quantity < 0:\n            raise ValueError(\"تعداد منفی مجاز نیست\")\n        self.name = name\n        self.quantity = quantity\n\n    def add_stock(self, amount):\n        if amount <= 0:\n            raise ValueError(\"مقدار باید مثبت باشد\")\n        self.quantity += amount\n\n    def describe(self):\n        return f\"{self.name}: {self.quantity} عدد\"\n\nitem = Product(\"Notebook\", 8)\nitem.add_stock(4)\nprint(item.describe())",
    "output": "Notebook: 12 عدد",
    "lines": [
      "Product الگوی ساخت کالا است.",
      "سازنده تعداد آغازین منفی را نمی‌پذیرد.",
      "add_stock مقدار مثبت را به موجودی می‌افزاید.",
      "describe یک گزارش متنی از کالا برمی‌گرداند.",
      "شیء item وضعیت مستقل یک کالا را نگه می‌دارد."
    ],
    "practice": "متد کاهش موجودی اضافه کن که اجازه ندهد تعداد منفی شود."
  },
  {
    "id": 44,
    "cat": "کلاس و پیگیری",
    "title": "پیگیری زمان مطالعه",
    "level": "متوسط",
    "goal": "جمع‌کردن دقیقه‌های مطالعه و محاسبه ساعت.",
    "code": "class StudyTracker:\n    def __init__(self, subject):\n        self.subject = subject\n        self.minutes = 0\n\n    def add_session(self, minutes):\n        if minutes <= 0:\n            raise ValueError(\"زمان باید مثبت باشد\")\n        self.minutes += minutes\n\n    def summary(self):\n        hours = self.minutes / 60\n        return f\"{self.subject}: {self.minutes} دقیقه ({hours:.1f} ساعت)\"\n\ntracker = StudyTracker(\"Python\")\ntracker.add_session(45)\ntracker.add_session(30)\nprint(tracker.summary())",
    "output": "Python: 75 دقیقه (1.2 ساعت)",
    "lines": [
      "StudyTracker موضوع مطالعه و زمان کل را نگه می‌دارد.",
      "minutes از صفر شروع می‌شود.",
      "add_session مدت معتبر را به مجموع اضافه می‌کند.",
      "summary دقیقه را به ساعت تبدیل می‌کند.",
      "f-string گزارش خوانا می‌سازد."
    ],
    "practice": "فهرستی از جلسه‌ها و میانگین مدت هر جلسه را نیز نگهداری کن."
  },
  {
    "id": 45,
    "cat": "کلاس و سفارش",
    "title": "مدیریت سفارش آموزشی",
    "level": "متوسط",
    "goal": "ساخت شیء سفارش و تغییر وضعیت آن با متد.",
    "code": "class Order:\n    def __init__(self, order_id, total):\n        if total < 0:\n            raise ValueError(\"مبلغ نامعتبر است\")\n        self.order_id = order_id\n        self.total = total\n        self.status = \"ثبت‌شده\"\n\n    def mark_completed(self):\n        self.status = \"تکمیل‌شده\"\n\n    def summary(self):\n        return f\"سفارش {self.order_id}: {self.status}، مبلغ {self.total}\"\n\norder = Order(101, 250)\norder.mark_completed()\nprint(order.summary())",
    "output": "سفارش 101: تکمیل‌شده، مبلغ 250",
    "lines": [
      "Order الگوی ساخت سفارش را تعریف می‌کند.",
      "سازنده شناسه، مبلغ و وضعیت اولیه را تنظیم می‌کند.",
      "مبلغ منفی با ValueError رد می‌شود.",
      "mark_completed وضعیت سفارش را تغییر می‌دهد.",
      "summary اطلاعات سفارش را به شکل متن برمی‌گرداند."
    ],
    "practice": "متد لغو سفارش بساز و نگذار سفارش تکمیل‌شده دوباره لغو شود."
  },
  {
    "id": 46,
    "cat": "رابط گرافیکی",
    "title": "پنجرهٔ نخستین برنامه",
    "level": "مبتدی",
    "goal": "ساخت پنجرهٔ Tkinter و عنوان",
    "code": "import tkinter as tk\n\nroot = tk.Tk()\nroot.title(\"اولین برنامه\")\nroot.geometry(\"420x260\")\ntk.Label(root, text=\"سلام! به پایتون خوش آمدی\", font=(\"Arial\", 16)).pack(pady=35)\nroot.mainloop()",
    "output": "پنجره‌ای با عنوان و پیام خوشامدگویی باز می‌شود.",
    "lines": [
      "Tk پنجره را می‌سازد؛ title عنوان را تنظیم می‌کند.",
      "geometry اندازهٔ اولیه را تعیین می‌کند.",
      "Label متن را نمایش می‌دهد و pack آن را می‌چیند.",
      "mainloop رویدادهای پنجره را فعال نگه می‌دارد."
    ],
    "practice": "رنگ پس‌زمینه و اندازهٔ پنجره را تغییر بده."
  },
  {
    "id": 47,
    "cat": "رابط گرافیکی",
    "title": "دکمهٔ تغییر پیام",
    "level": "متوسط",
    "goal": "اتصال کلیک به تابع",
    "code": "import tkinter as tk\n\ndef change_message():\n    label.config(text=\"دکمه کلیک شد!\")\n\nroot = tk.Tk()\nroot.title(\"رویداد دکمه\")\nlabel = tk.Label(root, text=\"هنوز کلیک نکرده‌ای\")\nlabel.pack(pady=15)\ntk.Button(root, text=\"کلیک کن\", command=change_message).pack()\nroot.mainloop()",
    "output": "با کلیک روی دکمه، متن برچسب تغییر می‌کند.",
    "lines": [
      "تابع change_message رفتار کلیک را تعریف می‌کند.",
      "config متن Label را تغییر می‌دهد.",
      "command تابع را هنگام کلیک اجرا می‌کند."
    ],
    "practice": "یک دکمهٔ بازنشانی اضافه کن."
  },
  {
    "id": 48,
    "cat": "رابط گرافیکی",
    "title": "دریافت نام در فرم",
    "level": "متوسط",
    "goal": "خواندن ورودی با Entry",
    "code": "import tkinter as tk\n\ndef greet():\n    name = name_entry.get().strip()\n    result.config(text=f\"سلام {name}!\" if name else \"لطفاً نام را وارد کن.\")\n\nroot = tk.Tk()\nroot.title(\"فرم نام\")\nname_entry = tk.Entry(root, width=28)\nname_entry.pack(pady=10)\ntk.Button(root, text=\"نمایش پیام\", command=greet).pack()\nresult = tk.Label(root, text=\"\")\nresult.pack(pady=10)\nroot.mainloop()",
    "output": "با واردکردن نام، پیام خوشامد نمایش داده می‌شود.",
    "lines": [
      "Entry کادر ورودی است.",
      "get متن را می‌خواند و strip فاصله‌های کناری را حذف می‌کند.",
      "شرط، ورودی خالی را مدیریت می‌کند."
    ],
    "practice": "یک کادر جداگانه برای شهر اضافه کن."
  },
  {
    "id": 49,
    "cat": "رابط گرافیکی",
    "title": "شمارندهٔ کلیک",
    "level": "متوسط",
    "goal": "به‌روزرسانی مقدار در رابط",
    "code": "import tkinter as tk\n\ncount = 0\n\ndef increase():\n    global count\n    count += 1\n    counter_label.config(text=f\"تعداد کلیک: {count}\")\n\nroot = tk.Tk()\nroot.title(\"شمارنده\")\ncounter_label = tk.Label(root, text=\"تعداد کلیک: 0\")\ncounter_label.pack(pady=12)\ntk.Button(root, text=\"افزایش\", command=increase).pack()\nroot.mainloop()",
    "output": "هر کلیک شمارنده را یک واحد افزایش می‌دهد.",
    "lines": [
      "count مقدار را نگه می‌دارد.",
      "global اجازه می‌دهد تابع متغیر بیرونی را تغییر دهد.",
      "config مقدار تازه را نمایش می‌دهد."
    ],
    "practice": "دکمهٔ بازنشانی شمارنده بساز."
  },
  {
    "id": 50,
    "cat": "رابط گرافیکی",
    "title": "تبدیل دما در پنجره",
    "level": "متوسط",
    "goal": "ورودی عددی و مدیریت خطا",
    "code": "import tkinter as tk\n\ndef convert():\n    try:\n        celsius = float(entry.get())\n        fahrenheit = celsius * 9 / 5 + 32\n        result.config(text=f\"فارنهایت: {fahrenheit:.1f}\")\n    except ValueError:\n        result.config(text=\"یک عدد معتبر وارد کن.\")\n\nroot = tk.Tk()\nroot.title(\"تبدیل دما\")\nentry = tk.Entry(root)\nentry.pack(pady=8)\ntk.Button(root, text=\"تبدیل\", command=convert).pack()\nresult = tk.Label(root, text=\"نتیجه\")\nresult.pack(pady=8)\nroot.mainloop()",
    "output": "برای ورودی 25 نتیجهٔ 77.0 فارنهایت نمایش داده می‌شود.",
    "lines": [
      "float متن را به عدد اعشاری تبدیل می‌کند.",
      "فرمول تبدیل سلسیوس به فارنهایت اجرا می‌شود.",
      "ValueError ورودی نامعتبر را مدیریت می‌کند."
    ],
    "practice": "واحد سلسیوس را کنار ورودی بنویس."
  },
  {
    "id": 51,
    "cat": "رابط گرافیکی",
    "title": "فهرست کارهای روزانه",
    "level": "متوسط",
    "goal": "افزودن آیتم به Listbox",
    "code": "import tkinter as tk\n\ndef add_task():\n    task = task_entry.get().strip()\n    if task:\n        task_list.insert(tk.END, task)\n        task_entry.delete(0, tk.END)\n\nroot = tk.Tk()\nroot.title(\"فهرست کارها\")\ntask_entry = tk.Entry(root, width=30)\ntask_entry.pack(pady=8)\ntk.Button(root, text=\"افزودن کار\", command=add_task).pack()\ntask_list = tk.Listbox(root, width=38, height=8)\ntask_list.pack(pady=8)\nroot.mainloop()",
    "output": "متن ورودی به انتهای فهرست اضافه می‌شود.",
    "lines": [
      "Listbox فهرست دیداری است.",
      "insert(tk.END, task) آیتم را به انتها می‌افزاید.",
      "delete کادر ورودی را پاک می‌کند."
    ],
    "practice": "برای هر کار قابلیت علامت‌گذاری انجام‌شده بساز."
  },
  {
    "id": 52,
    "cat": "رابط گرافیکی",
    "title": "حذف مورد انتخاب‌شده",
    "level": "متوسط",
    "goal": "کار با انتخاب در Listbox",
    "code": "import tkinter as tk\n\ndef remove_selected():\n    selection = items.curselection()\n    if selection:\n        items.delete(selection[0])\n\nroot = tk.Tk()\nroot.title(\"مدیریت فهرست\")\nitems = tk.Listbox(root, width=32)\nfor value in [\"کتاب\", \"دفتر\", \"قلم\"]:\n    items.insert(tk.END, value)\nitems.pack(pady=10)\ntk.Button(root, text=\"حذف انتخاب\", command=remove_selected).pack()\nroot.mainloop()",
    "output": "با انتخاب یک مورد و کلیک، همان مورد حذف می‌شود.",
    "lines": [
      "curselection اندیس انتخاب را برمی‌گرداند.",
      "شرط بررسی می‌کند انتخابی وجود داشته باشد.",
      "delete عضو انتخاب‌شده را حذف می‌کند."
    ],
    "practice": "پیش از حذف، عنوان مورد را در Label نمایش بده."
  },
  {
    "id": 53,
    "cat": "رابط گرافیکی",
    "title": "ذخیره یادداشت متنی",
    "level": "متوسط",
    "goal": "ذخیرهٔ متن با pathlib",
    "code": "from pathlib import Path\nimport tkinter as tk\n\nFILE_PATH = Path(\"my_note.txt\")\n\ndef save_note():\n    content = note.get(\"1.0\", tk.END).strip()\n    FILE_PATH.write_text(content, encoding=\"utf-8\")\n    status.config(text=\"یادداشت ذخیره شد.\")\n\nroot = tk.Tk()\nroot.title(\"یادداشت محلی\")\nnote = tk.Text(root, width=42, height=10)\nnote.pack(padx=10, pady=10)\ntk.Button(root, text=\"ذخیره یادداشت\", command=save_note).pack()\nstatus = tk.Label(root, text=\"\")\nstatus.pack(pady=6)\nroot.mainloop()",
    "output": "متن در فایل my_note.txt در پوشهٔ اجرای برنامه ذخیره می‌شود.",
    "lines": [
      "Path مسیر فایل را نگه می‌دارد.",
      "Text کادر چندخطی است و get متن را می‌خواند.",
      "write_text متن را با UTF-8 ذخیره می‌کند."
    ],
    "practice": "دکمهٔ بازکردن و نمایش یادداشت ذخیره‌شده اضافه کن."
  },
  {
    "id": 54,
    "cat": "رابط گرافیکی",
    "title": "ماشین‌حساب گرافیکی",
    "level": "متوسط",
    "goal": "فرم محاسبه و اعتبارسنجی",
    "code": "import tkinter as tk\n\ndef calculate():\n    try:\n        first = float(first_entry.get())\n        second = float(second_entry.get())\n        operation = operation_var.get()\n        if operation == \"+\":\n            answer = first + second\n        elif operation == \"-\":\n            answer = first - second\n        elif operation == \"*\":\n            answer = first * second\n        else:\n            if second == 0:\n                raise ZeroDivisionError\n            answer = first / second\n        result.config(text=f\"نتیجه: {answer:g}\")\n    except ValueError:\n        result.config(text=\"هر دو ورودی باید عدد باشند.\")\n    except ZeroDivisionError:\n        result.config(text=\"تقسیم بر صفر مجاز نیست.\")\n\nroot = tk.Tk()\nroot.title(\"ماشین حساب\")\nfirst_entry = tk.Entry(root)\nsecond_entry = tk.Entry(root)\nfirst_entry.pack(pady=4)\nsecond_entry.pack(pady=4)\noperation_var = tk.StringVar(value=\"+\")\ntk.OptionMenu(root, operation_var, \"+\", \"-\", \"*\", \"/\").pack()\ntk.Button(root, text=\"محاسبه\", command=calculate).pack(pady=6)\nresult = tk.Label(root, text=\"نتیجه\")\nresult.pack()\nroot.mainloop()",
    "output": "برای ورودی‌های 12 و 4 و عملگر +، نتیجه 16 است.",
    "lines": [
      "StringVar عملگر را نگه می‌دارد.",
      "OptionMenu گزینه‌ها را نمایش می‌دهد.",
      "شرط‌ها عملیات را انتخاب می‌کنند.",
      "ValueError و ZeroDivisionError جداگانه مدیریت می‌شوند."
    ],
    "practice": "دکمهٔ پاک‌کردن ورودی‌ها اضافه کن."
  },
  {
    "id": 55,
    "cat": "رابط گرافیکی",
    "title": "فرم ثبت دانشجو",
    "level": "متوسط",
    "goal": "ترکیب ورودی و انتخاب گزینه",
    "code": "import tkinter as tk\n\ndef show_student():\n    name = name_entry.get().strip()\n    course = course_var.get()\n    if not name:\n        output.config(text=\"نام را وارد کن.\")\n        return\n    output.config(text=f\"نام: {name}\\nرشته: {course}\")\n\nroot = tk.Tk()\nroot.title(\"ثبت اطلاعات آموزشی\")\nname_entry = tk.Entry(root, width=28)\nname_entry.pack(pady=6)\ncourse_var = tk.StringVar(value=\"مهندسی نرم‌افزار\")\ntk.OptionMenu(root, course_var, \"مهندسی نرم‌افزار\", \"علوم کامپیوتر\", \"ریاضی\").pack()\ntk.Button(root, text=\"نمایش اطلاعات\", command=show_student).pack(pady=8)\noutput = tk.Label(root, text=\"\", justify=\"left\")\noutput.pack(pady=8)\nroot.mainloop()",
    "output": "با واردکردن نام، نام و رشتهٔ انتخاب‌شده نمایش داده می‌شود.",
    "lines": [
      "StringVar مقدار انتخابی را نگه می‌دارد.",
      "OptionMenu گزینه‌ها را می‌سازد.",
      "return تابع را در صورت نام خالی متوقف می‌کند.",
      "Label خروجی را نشان می‌دهد."
    ],
    "practice": "اطلاعات فرم را در فایل CSV ذخیره کن."
  },
  {
    "id": 56,
    "cat": "فهرست‌ها",
    "title": "ساخت فهرست با List Comprehension",
    "level": "متوسط",
    "goal": "ساخت فهرست تازه از روی یک بازه با یک عبارت کوتاه و خوانا.",
    "code": "squares = [number ** 2 for number in range(1, 6)]\nprint(squares)",
    "output": "[1, 4, 9, 16, 25]",
    "lines": [
      "عبارت داخل کروشه یک فهرست تازه می‌سازد.",
      "number در هر دور یکی از عددهای بازه را می‌گیرد.",
      "** 2 توان دوم عدد را محاسبه می‌کند.",
      "range(1, 6) عددهای ۱ تا ۵ را تولید می‌کند.",
      "نتیجه هر دور به فهرست squares افزوده می‌شود."
    ],
    "practice": "فهرستی از مکعب عددهای ۱ تا ۸ بساز."
  },
  {
    "id": 57,
    "cat": "حلقه‌ها",
    "title": "استفاده از enumerate برای شماره‌گذاری",
    "level": "متوسط",
    "goal": "دریافت هم‌زمان شماره و مقدار هنگام پیمایش فهرست.",
    "code": "subjects = [\"Python\", \"Math\", \"English\"]\nfor index, subject in enumerate(subjects, start=1):\n    print(index, subject)",
    "output": "1 Python\n2 Math\n3 English",
    "lines": [
      "subjects فهرستی از سه مضمون است.",
      "enumerate شماره و مقدار هر عضو را هم‌زمان تولید می‌کند.",
      "start=1 شماره‌گذاری را از یک آغاز می‌کند.",
      "index شماره فعلی و subject متن مضمون را نگه می‌دارد.",
      "print هر شماره و مضمون را نمایش می‌دهد."
    ],
    "practice": "فهرست پنج نام را با شماره‌گذاری از ۱ چاپ کن."
  },
  {
    "id": 58,
    "cat": "حلقه‌ها",
    "title": "ترکیب دو فهرست با zip",
    "level": "متوسط",
    "goal": "پیمایش هم‌زمان اعضای دو فهرست هم‌اندازه.",
    "code": "names = [\"Amin\", \"Sara\", \"Omid\"]\nscores = [18, 20, 16]\nfor name, score in zip(names, scores):\n    print(f\"{name}: {score}\")",
    "output": "Amin: 18\nSara: 20\nOmid: 16",
    "lines": [
      "فهرست names نام‌ها را نگه می‌دارد.",
      "فهرست scores نمره‌های متناظر را نگه می‌دارد.",
      "zip اعضای هم‌موقعیت دو فهرست را جفت می‌کند.",
      "در هر دور، یک نام و نمره در متغیرها قرار می‌گیرد.",
      "f-string خروجی خوانا می‌سازد."
    ],
    "practice": "دو فهرست از نام کالاها و قیمت‌ها بساز و آن‌ها را کنار هم چاپ کن."
  },
  {
    "id": 60,
    "cat": "دیکشنری",
    "title": "خواندن امن مقدار با get",
    "level": "متوسط",
    "goal": "جلوگیری از خطای KeyError هنگام نبودن یک کلید در دیکشنری.",
    "code": "student = {\"name\": \"Mina\", \"score\": 19}\ncity = student.get(\"city\", \"ثبت نشده\")\nprint(city)",
    "output": "ثبت نشده",
    "lines": [
      "student یک دیکشنری با نام و نمره است.",
      "get مقدار مربوط به کلید city را جست‌وجو می‌کند.",
      "چون city وجود ندارد، مقدار پیش‌فرض ثبت نشده برگردانده می‌شود.",
      "این روش برای کلیدهای اختیاری از KeyError جلوگیری می‌کند."
    ],
    "practice": "با get مقدار اختیاری phone را با پیش‌فرض «بدون شماره» بخوان."
  },
  {
    "id": 61,
    "cat": "مرتب‌سازی",
    "title": "مرتب‌سازی داده با sorted و key",
    "level": "متوسط",
    "goal": "مرتب‌سازی فهرست دیکشنری‌ها بر اساس یک ویژگی مشخص.",
    "code": "students = [\n    {\"name\": \"Ali\", \"score\": 15},\n    {\"name\": \"Sara\", \"score\": 19},\n    {\"name\": \"Omid\", \"score\": 17}\n]\nordered = sorted(students, key=lambda item: item[\"score\"], reverse=True)\nfor student in ordered:\n    print(student[\"name\"], student[\"score\"])",
    "output": "Sara 19\nOmid 17\nAli 15",
    "lines": [
      "students فهرستی از دیکشنری‌های دانشجویان است.",
      "sorted فهرست تازه‌ای بر اساس معیار انتخاب‌شده می‌سازد.",
      "lambda یک تابع کوتاه می‌سازد که نمره هر دانشجو را برمی‌گرداند.",
      "reverse=True ترتیب را از بزرگ به کوچک می‌کند.",
      "حلقه نتیجه مرتب‌شده را نمایش می‌دهد."
    ],
    "practice": "فهرست کالاها را بر اساس قیمت از ارزان به گران مرتب کن."
  },
  {
    "id": 62,
    "cat": "فایل و پوشه",
    "title": "ساخت پوشه و فایل با pathlib",
    "level": "متوسط",
    "goal": "ساخت پوشه در صورت نبودن و ایجاد یک فایل متنی در آن.",
    "code": "from pathlib import Path\n\nfolder = Path(\"study_notes\")\nfolder.mkdir(exist_ok=True)\nfile_path = folder / \"lesson.txt\"\nfile_path.write_text(\"یادداشت درس پایتون\", encoding=\"utf-8\")\nprint(file_path.exists())",
    "output": "True",
    "lines": [
      "Path مسیر پوشه را به شکل شیء مسیر نگه می‌دارد.",
      "mkdir پوشه را ایجاد می‌کند.",
      "exist_ok=True اجازه می‌دهد اگر پوشه از قبل وجود داشت خطا ندهد.",
      "عملگر / نام فایل را به مسیر پوشه اضافه می‌کند.",
      "write_text متن را با رمزگذاری UTF-8 ذخیره می‌کند.",
      "exists وجود فایل را بررسی می‌کند."
    ],
    "practice": "فایل دوم به نام تمرین.txt بساز و یک جمله داخل آن ذخیره کن."
  },
  {
    "id": 63,
    "cat": "JSON",
    "title": "ذخیره و بازیابی اطلاعات JSON",
    "level": "متوسط",
    "goal": "تبدیل دیکشنری پایتون به فایل JSON و خواندن دوباره آن.",
    "code": "import json\nfrom pathlib import Path\n\nsettings = {\"language\": \"fa\", \"font_size\": 16}\npath = Path(\"settings.json\")\npath.write_text(json.dumps(settings, ensure_ascii=False, indent=2), encoding=\"utf-8\")\nloaded = json.loads(path.read_text(encoding=\"utf-8\"))\nprint(loaded[\"language\"])",
    "output": "fa",
    "lines": [
      "json کتابخانه استاندارد کار با قالب JSON است.",
      "settings یک دیکشنری پایتون است.",
      "dumps دیکشنری را به متن JSON تبدیل می‌کند.",
      "ensure_ascii=False متن فارسی را خوانا نگه می‌دارد.",
      "write_text متن را در فایل ذخیره می‌کند.",
      "read_text فایل را می‌خواند و loads آن را به دیکشنری تبدیل می‌کند."
    ],
    "practice": "نام و رنگ دلخواه را در فایل profile.json ذخیره کن و دوباره بخوان."
  },
  {
    "id": 64,
    "cat": "توابع",
    "title": "پارامتر پیش‌فرض در تابع",
    "level": "متوسط",
    "goal": "تعیین مقدار پیش‌فرض برای پارامتری که هنگام فراخوانی ممکن است داده نشود.",
    "code": "def welcome(name, language=\"fa\"):\n    if language == \"fa\":\n        return f\"سلام {name}\"\n    return f\"Hello {name}\"\n\nprint(welcome(\"سارا\"))\nprint(welcome(\"Ali\", \"en\"))",
    "output": "سلام سارا\nHello Ali",
    "lines": [
      "تابع welcome دو پارامتر می‌گیرد.",
      "name باید هنگام فراخوانی داده شود.",
      "language مقدار پیش‌فرض fa دارد.",
      "اگر زبان fa باشد پیام فارسی برگردانده می‌شود.",
      "در غیر این صورت پیام انگلیسی برگردانده می‌شود.",
      "فراخوانی دوم مقدار en را به‌صورت صریح می‌فرستد."
    ],
    "practice": "تابعی بساز که نام کالا و تعداد آن را بگیرد؛ تعداد پیش‌فرض ۱ باشد."
  },
  {
    "id": 65,
    "cat": "آزمون و تست",
    "title": "بررسی چند حالت با unittest",
    "level": "متوسط",
    "goal": "نوشتن چند آزمون برای تابعی که میانگین دو عدد را محاسبه می‌کند.",
    "code": "import unittest\n\ndef average(a, b):\n    return (a + b) / 2\n\nclass AverageTests(unittest.TestCase):\n    def test_two_positive_numbers(self):\n        self.assertEqual(average(10, 20), 15)\n\n    def test_negative_and_positive(self):\n        self.assertEqual(average(-2, 2), 0)\n\nif __name__ == \"__main__\":\n    unittest.main()",
    "output": "Ran 2 tests ... OK",
    "lines": [
      "unittest ابزار استاندارد پایتون برای آزمون خودکار است.",
      "average میانگین دو عدد را برمی‌گرداند.",
      "کلاس AverageTests مجموعه آزمون‌ها را نگه می‌دارد.",
      "نام هر تابع آزمون با test_ آغاز می‌شود.",
      "assertEqual مقدار واقعی را با مقدار مورد انتظار مقایسه می‌کند.",
      "بخش پایانی آزمون‌ها را هنگام اجرای مستقیم فایل راه‌اندازی می‌کند."
    ],
    "practice": "یک آزمون برای دو عدد اعشاری به کلاس اضافه کن."
  },
  {
    "id": 66,
    "cat": "پایگاه داده",
    "title": "ساخت جدول و ثبت داده در SQLite",
    "level": "متوسط",
    "goal": "ساخت پایگاه داده موقت، ایجاد جدول و ثبت رکورد با پارامتر امن.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE students (name TEXT, score INTEGER)\")\ncursor.execute(\"INSERT INTO students VALUES (?, ?)\", (\"Sara\", 19))\nconnection.commit()\nfor row in cursor.execute(\"SELECT name, score FROM students\"):\n    print(row)\nconnection.close()",
    "output": "('Sara', 19)",
    "lines": [
      "sqlite3 کتابخانه استاندارد پایتون برای SQLite است.",
      "اتصال :memory: پایگاه داده موقت در حافظه می‌سازد و فایلی روی دیسک ایجاد نمی‌کند.",
      "cursor ابزار اجرای دستورهای SQL است.",
      "CREATE TABLE جدولی با دو ستون می‌سازد.",
      "علامت‌های ? جای‌نگهدار پارامترها هستند و داده‌ها جداگانه فرستاده می‌شوند.",
      "SELECT داده‌های جدول را می‌خواند و حلقه نتیجه را نمایش می‌دهد.",
      "در پایان اتصال بسته می‌شود."
    ],
    "practice": "جدولی به نام books با ستون title و pages بساز و دو کتاب آزمایشی ثبت کن."
  },
  {
    "id": 67,
    "cat": "تاریخ و زمان",
    "title": "نمایش تاریخ و ساعت فعلی",
    "level": "متوسط",
    "goal": "دریافت تاریخ و ساعت سیستم و قالب‌بندی آن برای نمایش.",
    "code": "from datetime import datetime\n\nnow = datetime.now()\nprint(now.strftime(\"%Y-%m-%d\"))\nprint(now.strftime(\"%H:%M\"))",
    "output": "نمونه: 2026-12-23\nنمونه: 14:35",
    "lines": [
      "datetime ابزارهای استاندارد تاریخ و زمان را فراهم می‌کند.",
      "datetime.now() تاریخ و ساعت محلی سیستم را می‌خواند.",
      "strftime تاریخ یا زمان را به متن با قالب دلخواه تبدیل می‌کند.",
      "%Y سال چهاررقمی، %m ماه، %d روز، %H ساعت و %M دقیقه است.",
      "خروجی دقیق به زمان اجرای برنامه بستگی دارد."
    ],
    "practice": "تاریخ را به شکل روز/ماه/سال چاپ کن."
  },
  {
    "id": 68,
    "cat": "پردازش داده",
    "title": "شمارش فراوانی با Counter",
    "level": "متوسط",
    "goal": "شمارش تعداد تکرار هر مقدار در مجموعه داده.",
    "code": "from collections import Counter\n\nwords = [\"python\", \"ai\", \"python\", \"data\", \"ai\", \"python\"]\ncounts = Counter(words)\nprint(counts[\"python\"])\nprint(counts.most_common(2))",
    "output": "3\n[('python', 3), ('ai', 2)]",
    "lines": [
      "Counter از collections برای شمارش مقدارهای تکراری استفاده می‌شود.",
      "words فهرست داده‌های نمونه است.",
      "Counter(words) تعداد تکرار هر واژه را محاسبه می‌کند.",
      "counts[\"python\"] تعداد تکرار python را برمی‌گرداند.",
      "most_common(2) دو مقدار پرتکرار را همراه تعدادشان می‌دهد."
    ],
    "practice": "تعداد تکرار حروف یک کلمه را با Counter محاسبه کن."
  },
  {
    "id": 69,
    "cat": "توابع",
    "title": "آشنایی با بازگشت تابع (Recursion)",
    "level": "متوسط",
    "goal": "حل مسئله با تابعی که نسخه کوچک‌تر همان مسئله را فراخوانی می‌کند.",
    "code": "def factorial(number):\n    if number < 0:\n        raise ValueError(\"عدد باید نامنفی باشد\")\n    if number in (0, 1):\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))",
    "output": "120",
    "lines": [
      "factorial تابعی برای محاسبه فاکتوریل عدد نامنفی است.",
      "شرط اول ورودی منفی را نامعتبر اعلام می‌کند.",
      "شرط number in (0, 1) حالت پایه است و از ادامه فراخوانی جلوگیری می‌کند.",
      "در حالت دیگر، تابع عدد را در فاکتوریل عدد قبلی ضرب می‌کند.",
      "factorial(5) برابر ۵×۴×۳×۲×۱ یعنی ۱۲۰ است."
    ],
    "practice": "تابع بازگشتی بنویس که مجموع عددهای ۱ تا n را محاسبه کند."
  },
  {
    "id": 70,
    "cat": "الگوریتم‌ها",
    "title": "جست‌وجوی خطی در فهرست",
    "level": "متوسط",
    "goal": "پیداکردن جایگاه مقدار با بررسی اعضا از ابتدا تا انتها.",
    "code": "numbers = [12, 7, 25, 9, 18]\ntarget = 25\nfound_index = -1\n\nfor index, value in enumerate(numbers):\n    if value == target:\n        found_index = index\n        break\n\nprint(found_index)",
    "output": "2",
    "lines": [
      "numbers فهرستی از عددهاست.",
      "target مقداری است که می‌خواهیم پیدا کنیم.",
      "found_index با مقدار ۱- آغاز می‌شود تا نبودن مقدار را نشان دهد.",
      "enumerate هم‌زمان اندیس و مقدار هر عضو را تولید می‌کند.",
      "اگر مقدار برابر هدف باشد، اندیس ذخیره می‌شود.",
      "break پس از یافتن مقدار حلقه را متوقف می‌کند؛ اندیس‌ها از صفر آغاز می‌شوند."
    ],
    "practice": "اگر عدد پیدا نشد پیام «پیدا نشد» نمایش بده."
  },
  {
    "id": 71,
    "cat": "الگوریتم‌ها",
    "title": "جست‌وجوی دودویی در فهرست مرتب",
    "level": "متوسط تا پیشرفته",
    "goal": "یافتن مقدار در فهرست مرتب با نصف‌کردن محدوده جست‌وجو.",
    "code": "numbers = [3, 7, 11, 15, 19, 23, 27]\ntarget = 19\nleft, right = 0, len(numbers) - 1\nfound_index = -1\n\nwhile left <= right:\n    middle = (left + right) // 2\n    if numbers[middle] == target:\n        found_index = middle\n        break\n    if numbers[middle] < target:\n        left = middle + 1\n    else:\n        right = middle - 1\n\nprint(found_index)",
    "output": "4",
    "lines": [
      "جست‌وجوی دودویی فقط برای داده‌های مرتب‌شده مناسب است.",
      "left و right ابتدا و انتهای محدوده جست‌وجو را مشخص می‌کنند.",
      "middle اندیس وسط محدوده است؛ // تقسیم صحیح انجام می‌دهد.",
      "اگر عضو وسط هدف باشد، اندیس پیدا شده است.",
      "اگر مقدار وسط کوچک‌تر از هدف باشد، نیمه چپ کنار گذاشته می‌شود.",
      "در غیر این صورت نیمه راست کنار گذاشته می‌شود.",
      "با هر مرحله محدوده کوچک‌تر می‌شود."
    ],
    "practice": "هدف را به ۷ تغییر بده و سپس حالتی را آزمایش کن که عدد در فهرست نیست."
  },
  {
    "id": 72,
    "cat": "توابع",
    "title": "بررسی گروهی شرط‌ها با any و all",
    "level": "متوسط",
    "goal": "بررسی اینکه دست‌کم یک شرط یا همه شرط‌ها درست هستند.",
    "code": "scores = [18, 14, 9, 17]\npassed_all = all(score >= 10 for score in scores)\nany_excellent = any(score >= 18 for score in scores)\nprint(passed_all)\nprint(any_excellent)",
    "output": "False\nTrue",
    "lines": [
      "scores فهرستی از نمره‌های نمونه است.",
      "all زمانی True می‌دهد که همه مقدارها شرط را داشته باشند.",
      "عبارت score >= 10 برای هر نمره بررسی می‌شود.",
      "any زمانی True می‌دهد که دست‌کم یک مقدار شرط را داشته باشد.",
      "در این نمونه همه نمره‌ها حداقل ۱۰ نیستند، اما یک نمره ۱۸ یا بیشتر وجود دارد."
    ],
    "practice": "بررسی کن آیا همه عددهای یک فهرست مثبت هستند و آیا دست‌کم یک عدد زوج وجود دارد."
  },
  {
    "id": 73,
    "cat": "مدیریت خطا",
    "title": "استفاده از else و finally در try",
    "level": "متوسط",
    "goal": "اجرای بخش موفقیت و بخش پایانی در مدیریت خطا.",
    "code": "text = \"42\"\ntry:\n    number = int(text)\nexcept ValueError:\n    print(\"ورودی عددی نیست\")\nelse:\n    print(\"عدد معتبر:\", number)\nfinally:\n    print(\"پایان بررسی\")",
    "output": "عدد معتبر: 42\nپایان بررسی",
    "lines": [
      "try کدی را دربرمی‌گیرد که ممکن است خطا ایجاد کند.",
      "int(text) متن عددی را به عدد صحیح تبدیل می‌کند.",
      "except ValueError خطای تبدیل نامعتبر را مدیریت می‌کند.",
      "else وقتی اجرا می‌شود که در بخش try خطایی رخ نداده باشد.",
      "finally در پایان اجرا می‌شود؛ چه خطا رخ بدهد و چه ندهد."
    ],
    "practice": "مقدار text را به «hello» تغییر بده و تفاوت خروجی را توضیح بده."
  },
  {
    "id": 74,
    "cat": "فایل و داده",
    "title": "خواندن ردیف‌های CSV با DictReader",
    "level": "متوسط",
    "goal": "خواندن فایل CSV به شکل دیکشنری با نام ستون‌ها.",
    "code": "import csv\nfrom io import StringIO\n\ncsv_text = \"name,score\\nSara,19\\nOmid,17\\n\"\nfile_like = StringIO(csv_text)\nreader = csv.DictReader(file_like)\nfor row in reader:\n    print(row[\"name\"], row[\"score\"])",
    "output": "Sara 19\nOmid 17",
    "lines": [
      "csv ابزار استاندارد خواندن و نوشتن فایل‌های CSV است.",
      "StringIO یک متن را مانند فایل در اختیار برنامه قرار می‌دهد؛ فایل واقعی لازم نیست.",
      "DictReader ردیف‌ها را به شکل دیکشنری می‌خواند.",
      "سطر اول نام ستون‌ها را تعیین می‌کند.",
      "row[\"name\"] و row[\"score\"] مقدارها را با نام ستون می‌خوانند."
    ],
    "practice": "ستون city را به داده نمونه اضافه کن و آن را نیز چاپ کن."
  },
  {
    "id": 75,
    "cat": "تحلیل داده",
    "title": "محاسبه میانگین و میانه",
    "level": "متوسط",
    "goal": "استفاده از statistics برای محاسبه شاخص‌های ساده آماری.",
    "code": "from statistics import mean, median\n\nscores = [12, 15, 18, 19, 16]\nprint(mean(scores))\nprint(median(scores))",
    "output": "16\n16",
    "lines": [
      "statistics ماژول استاندارد پایتون برای آمارهای پایه است.",
      "mean میانگین حسابی مقدارها را محاسبه می‌کند.",
      "median مقدار میانی داده‌های مرتب‌شده را برمی‌گرداند.",
      "در این فهرست هر دو نتیجه برابر ۱۶ هستند.",
      "برای تعداد زوج داده‌ها، median میانگین دو مقدار میانی را می‌دهد."
    ],
    "practice": "عدد ۲۰ را به فهرست اضافه کن و میانگین و میانه تازه را محاسبه کن."
  },
  {
    "id": 76,
    "cat": "پایگاه داده",
    "title": "ساخت پایگاه داده SQLite",
    "level": "متوسط",
    "goal": "ایجاد جدول و ثبت چند رکورد در پایگاه داده محلی.",
    "code": "import sqlite3\n\nwith sqlite3.connect(\"school.db\") as connection:\n    connection.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS students (\n            id INTEGER PRIMARY KEY,\n            name TEXT NOT NULL,\n            score REAL NOT NULL\n        )\n    \"\"\")\n    connection.execute(\n        \"INSERT INTO students (name, score) VALUES (?, ?)\",\n        (\"سارا\", 18.5)\n    )\n    connection.commit()\n    rows = connection.execute(\n        \"SELECT name, score FROM students\"\n    ).fetchall()\n    print(rows)",
    "output": "[('سارا', 18.5)] (با فرض خالی بودن جدول در آغاز)",
    "lines": [
      "sqlite3 کتابخانه استاندارد کار با پایگاه داده SQLite است.",
      "connect فایل پایگاه داده را باز می‌کند یا اگر وجود نداشته باشد می‌سازد.",
      "CREATE TABLE IF NOT EXISTS جدول را فقط در صورت نبودن ایجاد می‌کند.",
      "علامت‌های ? جای امن مقدارها در دستور SQL هستند؛ مقدارها جداگانه فرستاده می‌شوند.",
      "SELECT داده‌ها را می‌خواند و fetchall همه ردیف‌های نتیجه را می‌گیرد.",
      "ساختار with اتصال را پس از پایان بلوک مدیریت می‌کند."
    ],
    "practice": "یک ستون city اضافه کن و نام و شهر دو دانشجو را ذخیره و بخوان."
  },
  {
    "id": 77,
    "cat": "تاریخ و زمان",
    "title": "محاسبه فاصله دو تاریخ",
    "level": "متوسط",
    "goal": "تبدیل متن تاریخ به تاریخ واقعی و محاسبه اختلاف روزها.",
    "code": "from datetime import date\n\nstart = date.fromisoformat(\"2026-01-01\")\nend = date.fromisoformat(\"2026-01-15\")\ndifference = end - start\nprint(difference.days)",
    "output": "14",
    "lines": [
      "date کلاس تاریخ بدون ساعت است.",
      "fromisoformat متن استاندارد سال-ماه-روز را به تاریخ تبدیل می‌کند.",
      "تفریق دو تاریخ یک timedelta می‌سازد.",
      "ویژگی days تعداد روزهای فاصله را نشان می‌دهد."
    ],
    "practice": "تاریخ دیگری انتخاب کن و فاصله آن تا اول ماه را حساب کن."
  },
  {
    "id": 78,
    "cat": "پردازش داده",
    "title": "شمارش تکرار با Counter",
    "level": "متوسط",
    "goal": "یافتن تعداد تکرار هر مقدار در یک مجموعه داده.",
    "code": "from collections import Counter\n\nwords = [\"python\", \"ai\", \"python\", \"data\", \"ai\", \"python\"]\ncounts = Counter(words)\nprint(counts[\"python\"])\nprint(counts.most_common(2))",
    "output": "3\n[('python', 3), ('ai', 2)]",
    "lines": [
      "Counter از collections برای شمارش تکرارها استفاده می‌شود.",
      "فهرست words داده‌های ورودی است.",
      "Counter(words) تعداد هر عضو را محاسبه می‌کند.",
      "counts['python'] تعداد تکرار واژه python را می‌دهد.",
      "most_common(2) دو مقدار پرتکرار را برمی‌گرداند."
    ],
    "practice": "تعداد تکرار حروف یک کلمه را با Counter محاسبه کن."
  },
  {
    "id": 79,
    "cat": "الگوریتم‌ها",
    "title": "بازگشت تابعی برای فاکتوریل",
    "level": "متوسط",
    "goal": "درک فراخوانی تابع توسط خودش و شرط توقف.",
    "code": "def factorial(number):\n    if number < 0:\n        raise ValueError(\"عدد باید نامنفی باشد\")\n    if number in (0, 1):\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))",
    "output": "120",
    "lines": [
      "تابع factorial عدد ورودی را دریافت می‌کند.",
      "ورودی منفی با ValueError رد می‌شود.",
      "۰ و ۱ حالت پایه هستند و نتیجه آن‌ها ۱ است.",
      "برای عددهای بزرگ‌تر، تابع خودش را با یک عدد کوچک‌تر فراخوانی می‌کند.",
      "هر فراخوانی در پایان نتیجه‌ها را در هم ضرب می‌کند."
    ],
    "practice": "تابع بازگشتی بنویس که مجموع عددهای ۱ تا n را محاسبه کند."
  },
  {
    "id": 80,
    "cat": "الگوریتم‌ها",
    "title": "جست‌وجوی دودویی",
    "level": "متوسط",
    "goal": "یافتن یک مقدار در فهرست مرتب با نصف‌کردن محدوده جست‌وجو.",
    "code": "def binary_search(items, target):\n    left, right = 0, len(items) - 1\n    while left <= right:\n        middle = (left + right) // 2\n        if items[middle] == target:\n            return middle\n        if items[middle] < target:\n            left = middle + 1\n        else:\n            right = middle - 1\n    return -1\n\nnumbers = [2, 5, 8, 12, 16, 23, 38]\nprint(binary_search(numbers, 16))",
    "output": "4 (اندیس عضو ۱۶)",
    "lines": [
      "فهرست ورودی باید از قبل مرتب شده باشد.",
      "left و right ابتدا ابتدا و انتهای محدوده را مشخص می‌کنند.",
      "middle اندیس میانی محدوده است.",
      "اگر مقدار میانی کوچک‌تر از هدف باشد، نیمه چپ کنار گذاشته می‌شود.",
      "در غیر این صورت نیمه راست کنار گذاشته می‌شود.",
      "اگر مقدار پیدا نشود، تابع ۱- برمی‌گرداند."
    ],
    "practice": "جست‌وجو را برای عدد ۷ انجام بده و نتیجه پیدا نشدن را بررسی کن."
  },
  {
    "id": 81,
    "cat": "الگوریتم‌ها",
    "title": "جست‌وجوی خطی",
    "level": "مبتدی تا متوسط",
    "goal": "بررسی اعضای فهرست به ترتیب تا یافتن مقدار موردنظر.",
    "code": "def linear_search(items, target):\n    for index, value in enumerate(items):\n        if value == target:\n            return index\n    return -1\n\ncolors = [\"red\", \"green\", \"blue\"]\nprint(linear_search(colors, \"green\"))",
    "output": "1",
    "lines": [
      "تابع فهرست و مقدار هدف را می‌گیرد.",
      "enumerate هم اندیس و هم مقدار هر عضو را تولید می‌کند.",
      "شرط بررسی می‌کند مقدار فعلی با هدف برابر است یا نه.",
      "با پیدا شدن مقدار، اندیس آن فوراً برگردانده می‌شود.",
      "اگر حلقه تمام شود و چیزی پیدا نشود، ۱- برمی‌گردد."
    ],
    "practice": "تابع را با یک مقدار موجود و یک مقدار ناموجود آزمایش کن."
  },
  {
    "id": 82,
    "cat": "شرط‌ها",
    "title": "بررسی گروهی با any و all",
    "level": "متوسط",
    "goal": "بررسی اینکه دست‌کم یک یا همه اعضای یک مجموعه شرطی را دارند.",
    "code": "scores = [14, 17, 19]\nall_passed = all(score >= 10 for score in scores)\nsome_excellent = any(score >= 18 for score in scores)\nprint(all_passed)\nprint(some_excellent)",
    "output": "True\nTrue",
    "lines": [
      "all زمانی True می‌دهد که همه مقدارها شرط را داشته باشند.",
      "عبارت score >= 10 برای تک‌تک نمره‌ها بررسی می‌شود.",
      "any زمانی True می‌دهد که حداقل یک مقدار شرط را داشته باشد.",
      "این توابع برای بررسی مجموعه‌ای از داده‌ها بسیار مفیدند."
    ],
    "practice": "بررسی کن آیا دست‌کم یک نمره کمتر از ۱۰ وجود دارد."
  },
  {
    "id": 83,
    "cat": "مدیریت خطا",
    "title": "استفاده از else و finally در try",
    "level": "متوسط",
    "goal": "اجرای بخش موفقیت و بخش پایانی در مدیریت خطا.",
    "code": "text = \"42\"\ntry:\n    number = int(text)\nexcept ValueError:\n    print(\"ورودی عددی نیست\")\nelse:\n    print(\"عدد معتبر:\", number)\nfinally:\n    print(\"پایان بررسی\")",
    "output": "عدد معتبر: 42\nپایان بررسی",
    "lines": [
      "try کدی را در بر می‌گیرد که احتمال خطا دارد.",
      "except فقط هنگام رخ دادن ValueError اجرا می‌شود.",
      "else زمانی اجرا می‌شود که در try خطایی رخ نداده باشد.",
      "finally در هر دو حالت موفق یا دارای خطا اجرا می‌شود."
    ],
    "practice": "مقدار text را به abc تغییر بده و تفاوت خروجی را ببین."
  },
  {
    "id": 84,
    "cat": "داده و CSV",
    "title": "خواندن CSV با DictReader",
    "level": "متوسط",
    "goal": "خواندن فایل جدولی با نام ستون‌ها و محاسبه یک مقدار.",
    "code": "import csv\n\nwith open(\"scores.csv\", newline=\"\", encoding=\"utf-8\") as file:\n    reader = csv.DictReader(file)\n    for row in reader:\n        print(row[\"name\"], row[\"score\"])",
    "output": "برای نمونه فایل با ستون‌های name,score هر ردیف به صورت نام و نمره نمایش داده می‌شود.",
    "lines": [
      "csv.DictReader ردیف نخست را به عنوان نام ستون‌ها در نظر می‌گیرد.",
      "open فایل را با رمزگذاری UTF-8 باز می‌کند.",
      "newline خالی برای خواندن درست خط‌های CSV توصیه می‌شود.",
      "هر row یک دیکشنری است؛ نام ستون کلید آن است.",
      "with فایل را پس از پایان بلوک به‌درستی می‌بندد."
    ],
    "practice": "فایل scores.csv نمونه‌ای با دو ستون name و score بساز و فقط نمره‌های بالاتر از ۱۵ را چاپ کن."
  },
  {
    "id": 85,
    "cat": "آمار",
    "title": "میانگین و میانه با statistics",
    "level": "متوسط",
    "goal": "محاسبه شاخص‌های آماری پایه با کتابخانه استاندارد.",
    "code": "import statistics\n\nscores = [12, 15, 18, 20, 15]\nprint(statistics.mean(scores))\nprint(statistics.median(scores))",
    "output": "16\n15",
    "lines": [
      "statistics کتابخانه استاندارد آمار در پایتون است.",
      "mean میانگین حسابی داده‌ها را محاسبه می‌کند.",
      "median مقدار میانی داده‌های مرتب‌شده را برمی‌گرداند.",
      "برای این فهرست میانگین ۱۶ و میانه ۱۵ است."
    ],
    "practice": "یک فهرست از هفت عدد بساز و میانگین و میانه آن را مقایسه کن."
  },
  {
    "id": 86,
    "cat": "توابع پیشرفته",
    "title": "مرتب‌سازی با lambda",
    "level": "متوسط",
    "goal": "مرتب‌کردن داده‌های پیچیده بر اساس یک ویژگی.",
    "code": "students = [(\"سارا\", 18), (\"علی\", 15), (\"مینا\", 20)]\nsorted_students = sorted(students, key=lambda student: student[1])\nfor name, score in sorted_students:\n    print(name, score)",
    "output": "علی 15\nسارا 18\nمینا 20",
    "lines": [
      "sorted یک فهرست مرتب‌شده جدید می‌سازد و فهرست اصلی را تغییر نمی‌دهد.",
      "key مشخص می‌کند مرتب‌سازی بر اساس کدام بخش هر عضو انجام شود.",
      "lambda یک تابع کوتاه و بدون نام می‌سازد.",
      "student[1] نمره عضو را انتخاب می‌کند.",
      "حلقه نتیجه مرتب‌شده را چاپ می‌کند."
    ],
    "practice": "مرتب‌سازی را از بیشترین نمره به کمترین تغییر بده."
  },
  {
    "id": 87,
    "cat": "توابع پیشرفته",
    "title": "ساخت Generator با yield",
    "level": "پیشرفته",
    "goal": "تولید مقدارها یکی‌یکی به‌جای ساخت یک فهرست کامل در حافظه.",
    "code": "def count_up_to(limit):\n    number = 1\n    while number <= limit:\n        yield number\n        number += 1\n\nfor value in count_up_to(3):\n    print(value)",
    "output": "1\n2\n3",
    "lines": [
      "تابعی که yield دارد یک generator می‌سازد.",
      "yield مقدار فعلی را تحویل می‌دهد و وضعیت تابع را برای ادامه نگه می‌دارد.",
      "با درخواست مقدار بعدی، اجرای تابع از همان نقطه ادامه می‌یابد.",
      "این روش برای پیمایش جریان‌های بزرگ داده مفید است."
    ],
    "practice": "ژنراتوری بساز که عددهای زوج تا یک حد مشخص را تولید کند."
  },
  {
    "id": 88,
    "cat": "توابع پیشرفته",
    "title": "ساخت Decorator ساده",
    "level": "پیشرفته",
    "goal": "افزودن رفتاری به تابع بدون تغییر مستقیم کد اصلی آن.",
    "code": "from functools import wraps\n\ndef announce(function):\n    @wraps(function)\n    def wrapper(*args, **kwargs):\n        print(\"شروع تابع\")\n        result = function(*args, **kwargs)\n        print(\"پایان تابع\")\n        return result\n    return wrapper\n\n@announce\ndef greet(name):\n    return f\"سلام {name}\"\n\nprint(greet(\"سارا\"))",
    "output": "شروع تابع\nپایان تابع\nسلام سارا",
    "lines": [
      "announce تابع اصلی را به عنوان ورودی می‌گیرد.",
      "wrapper اجرای تابع اصلی را در بر می‌گیرد.",
      "*args و **kwargs آرگومان‌های موقعیتی و نام‌دار را دریافت می‌کنند.",
      "wraps اطلاعات اصلی تابع مانند نام و توضیح آن را حفظ می‌کند.",
      "علامت @announce دکوراتور را به تابع greet اعمال می‌کند."
    ],
    "practice": "دکوراتوری بساز که پیش از اجرای تابع، نام آن را چاپ کند."
  },
  {
    "id": 89,
    "cat": "برنامه‌نویسی شیءگرا",
    "title": "استفاده از dataclass",
    "level": "متوسط",
    "goal": "ساخت کلاس داده‌ای با کد کمتر و مقداردهی اولیه خودکار.",
    "code": "from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int\n\nbook = Book(\"Python Basics\", 240)\nprint(book.title)\nprint(book)",
    "output": "Python Basics\nBook(title='Python Basics', pages=240)",
    "lines": [
      "dataclass از کتابخانه استاندارد dataclasses وارد می‌شود.",
      "دکوراتور @dataclass متدهایی مانند __init__ و __repr__ را خودکار می‌سازد.",
      "عنوان و تعداد صفحه با type hint مشخص شده‌اند.",
      "ساخت Book مقدارها را در ویژگی‌های شیء قرار می‌دهد.",
      "print نمایش خوانایی از شیء ارائه می‌کند."
    ],
    "practice": "یک dataclass به نام Student با name و score بساز."
  },
  {
    "id": 90,
    "cat": "برنامه‌نویسی شیءگرا",
    "title": "تعریف وضعیت‌ها با Enum",
    "level": "متوسط",
    "goal": "نمایش مجموعه‌ای محدود و مشخص از حالت‌ها.",
    "code": "from enum import Enum\n\nclass OrderStatus(Enum):\n    PENDING = \"در انتظار\"\n    PAID = \"پرداخت‌شده\"\n    SENT = \"ارسال‌شده\"\n\nstatus = OrderStatus.PAID\nprint(status.value)\nprint(status == OrderStatus.PAID)",
    "output": "پرداخت‌شده\nTrue",
    "lines": [
      "Enum برای تعریف مجموعه‌ای از مقدارهای ثابت و نام‌دار است.",
      "هر عضو Enum یک نام و یک مقدار دارد.",
      "OrderStatus.PAID عضو مشخصی از این مجموعه است.",
      "ویژگی value متن وابسته به عضو را برمی‌گرداند.",
      "مقایسه اعضای Enum از مقایسه رشته‌های پراکنده مطمئن‌تر است."
    ],
    "practice": "یک Enum برای وضعیت کارهای روزانه با سه حالت تعریف کن."
  },
  {
    "id": 91,
    "cat": "پردازش متن",
    "title": "جست‌وجوی الگو با Regular Expression",
    "level": "متوسط",
    "goal": "استخراج الگوهای متنی ساده با ماژول re.",
    "code": "import re\n\ntext = \"اتصل بنا: 0791234567\"\nmatch = re.search(r\"07\\d{8}\", text)\nif match:\n    print(match.group())\nelse:\n    print(\"الگویی پیدا نشد\")",
    "output": "0791234567",
    "lines": [
      "re کتابخانه استاندارد عبارت‌های منظم است.",
      "search اولین بخش متن منطبق با الگو را پیدا می‌کند.",
      "در الگو، 07 دو رقم آغازین را مشخص می‌کند.",
      "\\d یک رقم و {8} دقیقاً هشت رقم دیگر را مشخص می‌کند.",
      "group متن پیدا‌شده را برمی‌گرداند."
    ],
    "practice": "الگویی بنویس که یک کد پنج‌رقمی را از متن پیدا کند."
  },
  {
    "id": 92,
    "cat": "نوع‌گذاری",
    "title": "نوشتن Type Hint برای تابع",
    "level": "متوسط",
    "goal": "خواناترکردن قرارداد ورودی و خروجی تابع با نوع‌گذاری.",
    "code": "def calculate_average(scores: list[float]) -> float:\n    if not scores:\n        raise ValueError(\"فهرست نمره‌ها خالی است\")\n    return sum(scores) / len(scores)\n\nprint(calculate_average([12.0, 16.0, 20.0]))",
    "output": "16.0",
    "lines": [
      "scores: list[float] نشان می‌دهد انتظار می‌رود ورودی فهرستی از عددهای اعشاری باشد.",
      "-> float نوع مورد انتظار خروجی را مشخص می‌کند.",
      "Type Hint به‌تنهایی ورودی را در زمان اجرا کنترل نمی‌کند.",
      "شرط فهرست خالی از تقسیم بر صفر جلوگیری می‌کند.",
      "sum و len برای محاسبه میانگین استفاده می‌شوند."
    ],
    "practice": "برای تابعی که دو عدد می‌گیرد و حاصل‌ضرب را برمی‌گرداند Type Hint بنویس."
  },
  {
    "id": 93,
    "cat": "ساختار داده",
    "title": "گروه‌بندی داده با defaultdict",
    "level": "متوسط",
    "goal": "گروه‌بندی رکوردها بدون بررسی دستی وجود کلید.",
    "code": "from collections import defaultdict\n\nrecords = [(\"سارا\", \"برنامه‌نویسی\"), (\"علی\", \"شبکه\"), (\"مینا\", \"برنامه‌نویسی\")]\ngroups = defaultdict(list)\nfor name, field in records:\n    groups[field].append(name)\n\nfor field, names in groups.items():\n    print(field, names)",
    "output": "برنامه‌نویسی ['سارا', 'مینا']\nشبکه ['علی']",
    "lines": [
      "defaultdict از collections وارد می‌شود.",
      "list تعیین می‌کند مقدار پیش‌فرض هر کلید یک فهرست خالی باشد.",
      "هنگام دسترسی به کلید تازه، فهرست خالی خودکار ساخته می‌شود.",
      "append نام را به گروه مربوط اضافه می‌کند.",
      "items جفت کلید و مقدارهای دیکشنری را پیمایش می‌کند."
    ],
    "practice": "رکوردهای چند شهر را بر اساس شهر گروه‌بندی کن."
  },
  {
    "id": 94,
    "cat": "ابزار خط فرمان",
    "title": "دریافت ورودی با argparse",
    "level": "متوسط",
    "goal": "ساخت برنامه خط فرمان با آرگومان نام‌دار.",
    "code": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامه خوشامدگویی\")\nparser.add_argument(\"--name\", default=\"دوست\", help=\"نام کاربر\")\nargs = parser.parse_args()\nprint(f\"سلام {args.name}\")",
    "output": "با اجرای python app.py --name سارا : سلام سارا",
    "lines": [
      "argparse کتابخانه استاندارد ساخت رابط خط فرمان است.",
      "ArgumentParser توضیح برنامه را تعریف می‌کند.",
      "add_argument آرگومان --name را معرفی می‌کند.",
      "default مقدار پیش‌فرض را تعیین می‌کند اگر آرگومان داده نشود.",
      "parse_args آرگومان‌های خط فرمان را می‌خواند."
    ],
    "practice": "آرگومان --language با مقدار پیش‌فرض fa اضافه کن و آن را چاپ کن."
  },
  {
    "id": 95,
    "cat": "فایل و پوشه",
    "title": "پیداکردن فایل‌ها با rglob",
    "level": "متوسط",
    "goal": "جست‌وجوی بازگشتی فایل‌ها در پوشه‌ها بدون تغییر محتوای آن‌ها.",
    "code": "from pathlib import Path\n\nroot = Path(\"project_notes\")\nif root.exists():\n    for path in root.rglob(\"*.txt\"):\n        if path.is_file():\n            print(path)\nelse:\n    print(\"پوشه پیدا نشد\")",
    "output": "مسیر نسبی هر فایل txt در پوشه و زیرپوشه‌ها چاپ می‌شود.",
    "lines": [
      "Path مسیر پوشه مورد بررسی را می‌سازد.",
      "exists بررسی می‌کند مسیر وجود دارد یا نه.",
      "rglob به‌صورت بازگشتی فایل‌های منطبق با الگو را در زیرپوشه‌ها پیدا می‌کند.",
      "is_file فقط فایل‌ها را از نتیجه جدا می‌کند.",
      "این مثال فقط مسیرها را می‌خواند و هیچ فایلی را تغییر نمی‌دهد."
    ],
    "practice": "الگو را به *.md تغییر بده تا فایل‌های Markdown پیدا شوند."
  },
  {
    "id": 96,
    "cat": "هم‌روندی",
    "title": "اجرای کار با Thread",
    "level": "متوسط",
    "goal": "آشنایی با نخ‌ها برای کارهای هم‌زمانِ ورودی و خروجی؛ ترتیب چاپ را با join مدیریت کنیم.",
    "code": "from threading import Thread\nfrom time import sleep\n\ndef download_simulation(name):\n    print(f\"شروع کار: {name}\")\n    sleep(0.2)\n    print(f\"پایان کار: {name}\")\n\nworkers = [\n    Thread(target=download_simulation, args=(\"فایل A\",)),\n    Thread(target=download_simulation, args=(\"فایل B\",)),\n]\nfor worker in workers:\n    worker.start()\nfor worker in workers:\n    worker.join()\nprint(\"همه کارها تمام شد\")",
    "output": "ترتیب شروع و پایان دو کار ممکن است متفاوت باشد؛ اما پیام آخر پس از پایان هر دو نخ چاپ می‌شود.",
    "lines": [
      "Thread ابزار ساخت یک نخ اجرایی تازه است.",
      "تابع download_simulation کار هر نخ را تعریف می‌کند.",
      "args آرگومان‌های تابع را به صورت یک tuple می‌فرستد؛ ویرگول تک‌عضوی مهم است.",
      "start اجرای نخ را آغاز می‌کند.",
      "join برنامه اصلی را تا پایان هر نخ منتظر نگه می‌دارد.",
      "این نمونه فقط تأخیر کوتاه را شبیه‌سازی می‌کند و فایل یا شبکه‌ای را دست‌کاری نمی‌کند."
    ],
    "practice": "یک نخ سوم با نام فایل C اضافه کن و بررسی کن پیام پایانی همچنان بعد از پایان همه نخ‌ها می‌آید."
  },
  {
    "id": 97,
    "cat": "پردازش موازی",
    "title": "محاسبه با ProcessPoolExecutor",
    "level": "پیشرفته",
    "goal": "تقسیم محاسبات مستقل میان فرایندها با الگوی استاندارد کتابخانه concurrent.futures.",
    "code": "from concurrent.futures import ProcessPoolExecutor\n\ndef square(number):\n    return number * number\n\nif __name__ == \"__main__\":\n    numbers = [2, 3, 4, 5]\n    with ProcessPoolExecutor(max_workers=2) as pool:\n        results = list(pool.map(square, numbers))\n    print(results)",
    "output": "[4, 9, 16, 25]",
    "lines": [
      "ProcessPoolExecutor مجموعه‌ای از فرایندهای کاری را مدیریت می‌کند.",
      "تابع square باید در سطح اصلی ماژول تعریف شود تا فرایندها بتوانند آن را پیدا کنند.",
      "بلوک if __name__ == '__main__' در ویندوز اهمیت ویژه دارد و از اجرای ناخواسته هنگام ایجاد فرایند جلوگیری می‌کند.",
      "max_workers تعداد فرایندهای هم‌زمان را محدود می‌کند.",
      "map تابع را روی هر عضو numbers اجرا می‌کند و نتایج به ترتیب ورودی برمی‌گردند.",
      "برای کارهای بسیار کوچک، هزینه ایجاد فرایند ممکن است از سود موازی‌سازی بیشتر باشد."
    ],
    "practice": "مربع عددهای ۱ تا ۸ را محاسبه کن و max_workers را به ۳ تغییر بده."
  },
  {
    "id": 98,
    "cat": "آزمون‌نویسی",
    "title": "نوشتن آزمون با unittest",
    "level": "متوسط",
    "goal": "تبدیل انتظارهای برنامه به آزمون‌های خودکار و قابل تکرار.",
    "code": "import unittest\n\ndef calculate_total(prices):\n    return sum(prices)\n\nclass TotalTests(unittest.TestCase):\n    def test_normal_values(self):\n        self.assertEqual(calculate_total([10, 20, 5]), 35)\n\n    def test_empty_list(self):\n        self.assertEqual(calculate_total([]), 0)\n\nif __name__ == \"__main__\":\n    unittest.main()",
    "output": "اگر هر دو آزمون موفق باشند، unittest نتیجه OK را نمایش می‌دهد.",
    "lines": [
      "unittest کتابخانه استاندارد آزمون‌نویسی پایتون است.",
      "calculate_total تابعی است که قرار است آزمایش شود.",
      "کلاس آزمون از unittest.TestCase ارث‌بری می‌کند.",
      "نام متدهای آزمون با test_ شروع می‌شود تا چارچوب آن‌ها را شناسایی کند.",
      "assertEqual نتیجه واقعی را با مقدار مورد انتظار مقایسه می‌کند.",
      "unittest.main آزمون‌ها را اجرا می‌کند."
    ],
    "practice": "یک آزمون سوم برای فهرست [1, 1, 1] با نتیجه مورد انتظار ۳ اضافه کن."
  },
  {
    "id": 99,
    "cat": "داده و JSON",
    "title": "خواندن JSON تو‌در‌تو",
    "level": "متوسط",
    "goal": "دسترسی امن به ساختارهای چندلایه با dict.get.",
    "code": "import json\n\ntext = '''{\n  \"student\": {\n    \"name\": \"Mina\",\n    \"scores\": [18, 17, 20]\n  }\n}'''\ndata = json.loads(text)\nstudent = data.get(\"student\", {})\nscores = student.get(\"scores\", [])\naverage = sum(scores) / len(scores) if scores else 0\nprint(student.get(\"name\", \"بدون نام\"))\nprint(round(average, 2))",
    "output": "Mina\n18.33",
    "lines": [
      "json.loads متن JSON را به دیکشنری و فهرست پایتون تبدیل می‌کند.",
      "سه کوتیشن متن چندخطی را نگه می‌دارد.",
      "get با کلید student مقدار تو‌در‌تو را می‌گیرد و در نبود کلید دیکشنری خالی می‌دهد.",
      "scores فهرستی از نمره‌هاست.",
      "عبارت شرطی از تقسیم بر صفر در صورت خالی بودن فهرست جلوگیری می‌کند.",
      "round نتیجه را تا دو رقم اعشار گرد می‌کند."
    ],
    "practice": "یک فیلد city به ساختار JSON اضافه کن و آن را با get نمایش بده."
  },
  {
    "id": 100,
    "cat": "مدیریت منابع",
    "title": "ساخت Context Manager",
    "level": "پیشرفته",
    "goal": "مدیریت آغاز و پایان یک منبع با دستور with و پروتکل context manager.",
    "code": "class ManagedMessage:\n    def __enter__(self):\n        print(\"ورود به بخش مدیریت‌شده\")\n        return self\n\n    def __exit__(self, exc_type, exc_value, traceback):\n        print(\"خروج و آزادسازی منابع\")\n        return False\n\nwith ManagedMessage() as resource:\n    print(\"اجرای کار\")",
    "output": "ورود به بخش مدیریت‌شده\nاجرای کار\nخروج و آزادسازی منابع",
    "lines": [
      "__enter__ هنگام ورود به بلوک with اجرا می‌شود.",
      "return self شیء را به متغیر resource می‌دهد.",
      "__exit__ هنگام خروج از بلوک اجرا می‌شود؛ حتی اگر درون بلوک خطایی رخ دهد.",
      "سه پارامتر __exit__ اطلاعات خطای احتمالی را دریافت می‌کنند.",
      "بازگرداندن False یعنی خطای احتمالی پنهان نشود.",
      "در پروژه واقعی این الگو برای مدیریت منابعی مانند فایل یا اتصال پایگاه داده مفید است."
    ],
    "practice": "در __enter__ یک پیام آغاز و در __exit__ پیام پایان متفاوت چاپ کن."
  },
  {
    "id": 101,
    "cat": "بهینه‌سازی",
    "title": "ذخیره نتیجه با lru_cache",
    "level": "متوسط",
    "goal": "استفاده از حافظه نهان برای جلوگیری از محاسبه تکراری تابع‌های خالص.",
    "code": "from functools import lru_cache\n\n@lru_cache(maxsize=128)\ndef fibonacci(number):\n    if number < 2:\n        return number\n    return fibonacci(number - 1) + fibonacci(number - 2)\n\nprint(fibonacci(10))\nprint(fibonacci.cache_info())",
    "output": "55\nاطلاعاتی شامل تعداد hit و miss و اندازه فعلی cache نمایش داده می‌شود.",
    "lines": [
      "lru_cache یک دکوراتور آماده برای نگهداری نتیجه فراخوانی‌های قبلی است.",
      "maxsize=128 حداکثر تعداد نتیجه‌های ذخیره‌شده را تعیین می‌کند.",
      "حالت پایه بازگشت برای عددهای کمتر از ۲ است.",
      "فراخوانی‌های بازگشتی نتیجه‌های میانی را نیز در cache ذخیره می‌کنند.",
      "cache_info آمار استفاده از حافظه نهان را نشان می‌دهد.",
      "این روش برای تابع‌های قطعی و آرگومان‌های قابل هش مناسب است."
    ],
    "practice": "fibonacci(20) را اجرا کن و آمار cache را پیش و پس از آن مقایسه کن."
  },
  {
    "id": 102,
    "cat": "پایگاه داده",
    "title": "کوئری امن SQLite با پارامتر",
    "level": "متوسط",
    "goal": "جداکردن داده ورودی از متن SQL با placeholder به جای چسباندن رشته‌ها.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\nconnection.execute(\"CREATE TABLE books (title TEXT, year INTEGER)\")\nconnection.execute(\n    \"INSERT INTO books (title, year) VALUES (?, ?)\",\n    (\"Python Basics\", 2025)\n)\nrows = connection.execute(\n    \"SELECT title, year FROM books WHERE year >= ?\",\n    (2020,)\n).fetchall()\nprint(rows)\nconnection.close()",
    "output": "[('Python Basics', 2025)]",
    "lines": [
      "sqlite3 ابزار اتصال به پایگاه داده SQLite است.",
      "نام :memory: یک پایگاه داده موقت در حافظه می‌سازد.",
      "execute دستور SQL را اجرا می‌کند.",
      "علامت سؤال placeholder پارامتر است؛ مقدارها جداگانه فرستاده می‌شوند.",
      "این روش از ترکیب مستقیم ورودی با متن SQL جلوگیری می‌کند.",
      "fetchall همه ردیف‌های نتیجه را به شکل فهرست برمی‌گرداند.",
      "در پایان اتصال بسته می‌شود."
    ],
    "practice": "یک کتاب دیگر با سال ۲۰۱۹ اضافه کن و شرط جست‌وجو را به سال‌های ۲۰۱۸ به بعد تغییر بده."
  },
  {
    "id": 103,
    "cat": "فایل و CSV",
    "title": "خواندن CSV با DictReader",
    "level": "متوسط",
    "goal": "خواندن داده جدولی با نام ستون‌ها به جای شماره اندیس.",
    "code": "import csv\nfrom io import StringIO\n\ncsv_text = \"name,score\\nMina,18\\nOmid,16\\n\"\nfile_like = StringIO(csv_text)\nreader = csv.DictReader(file_like)\nfor row in reader:\n    print(f\"{row['name']}: {row['score']}\")",
    "output": "Mina: 18\nOmid: 16",
    "lines": [
      "csv ابزار استاندارد کار با فایل‌های CSV است.",
      "StringIO متن را مانند یک فایل قابل خواندن در اختیار برنامه می‌گذارد.",
      "DictReader سطر نخست را نام ستون‌ها در نظر می‌گیرد.",
      "هر row یک دیکشنری است؛ نام ستون کلید آن می‌شود.",
      "f-string مقدارهای هر ردیف را در پیام قرار می‌دهد.",
      "در این تمرین فایل واقعی ساخته نمی‌شود."
    ],
    "practice": "ستون city را به داده اضافه کن و نام شهر را نیز در خروجی چاپ کن."
  },
  {
    "id": 104,
    "cat": "ساختار داده",
    "title": "ساخت کلاس کم‌حافظه با slots",
    "level": "پیشرفته",
    "goal": "آشنایی با __slots__ برای محدودکردن ویژگی‌های نمونه در کلاس‌های ساده.",
    "code": "class Point:\n    __slots__ = (\"x\", \"y\")\n\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def distance_from_origin(self):\n        return (self.x ** 2 + self.y ** 2) ** 0.5\n\npoint = Point(3, 4)\nprint(point.distance_from_origin())",
    "output": "5.0",
    "lines": [
      "__slots__ نام ویژگی‌هایی را مشخص می‌کند که نمونه اجازه نگهداری آن‌ها را دارد.",
      "در این کلاس فقط x و y تعریف شده‌اند.",
      "__init__ مقدارهای اولیه مختصات را ذخیره می‌کند.",
      "متد distance_from_origin فاصله نقطه تا مبدأ را با فرمول فیثاغورس محاسبه می‌کند.",
      "برای کلاس‌های ساده با نمونه‌های بسیار زیاد، slots ممکن است حافظه را کاهش دهد؛ اثر آن را باید اندازه‌گیری کرد."
    ],
    "practice": "متدی به نام move بنویس که هر دو مختصات را به اندازه‌های ورودی جابه‌جا کند."
  },
  {
    "id": 105,
    "cat": "ثبت رویداد",
    "title": "ثبت پیام‌ها با logging",
    "level": "متوسط",
    "goal": "استفاده از سطوح استاندارد ثبت رویداد به جای print برای گزارش برنامه.",
    "code": "import logging\n\nlogging.basicConfig(\n    level=logging.INFO,\n    format=\"%(levelname)s: %(message)s\"\n)\nlogger = logging.getLogger(\"study_app\")\nlogger.info(\"برنامه آغاز شد\")\nlogger.warning(\"فهرست تمرین هنوز خالی است\")\ntry:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    logger.exception(\"محاسبه به دلیل تقسیم بر صفر انجام نشد\")",
    "output": "پیام INFO و WARNING و گزارش خطا همراه اطلاعات استثنا در خروجی ثبت می‌شود.",
    "lines": [
      "logging کتابخانه استاندارد ثبت رویدادهاست.",
      "basicConfig سطح و قالب پیام‌ها را تنظیم می‌کند.",
      "INFO برای رویدادهای عادی و WARNING برای وضعیت‌های نیازمند توجه است.",
      "getLogger یک ثبت‌کننده با نام مشخص می‌سازد.",
      "logger.exception داخل except اطلاعات استثنا را نیز ثبت می‌کند.",
      "در برنامه‌های بزرگ بهتر است تنظیمات logging در یک نقطه مرکزی انجام شود."
    ],
    "practice": "یک پیام debug اضافه کن و سطح ثبت را به DEBUG تغییر بده تا آن پیام نیز نمایش داده شود."
  },
  {
    "id": 106,
    "cat": "الگوریتم‌ها",
    "title": "جست‌وجوی خطی در فهرست",
    "level": "مبتدی تا متوسط",
    "goal": "پیداکردن جایگاه یک مقدار با بررسی اعضا از ابتدا تا انتها.",
    "code": "numbers = [4, 9, 2, 7, 5]\ntarget = 7\nposition = -1\n\nfor index, value in enumerate(numbers):\n    if value == target:\n        position = index\n        break\n\nprint(position)",
    "output": "3",
    "lines": [
      "فهرست numbers داده‌هایی را نگه می‌دارد که قرار است جست‌وجو شوند.",
      "target مقدار مورد جست‌وجو است.",
      "position با مقدار ۱- آغاز می‌شود تا نبودن مقدار را نشان دهد.",
      "enumerate هم‌زمان اندیس و مقدار هر عضو را می‌دهد.",
      "اگر مقدار برابر هدف باشد، اندیس ذخیره می‌شود.",
      "break پس از یافتن نخستین نتیجه حلقه را متوقف می‌کند."
    ],
    "practice": "اگر مقدار پیدا نشد، پیام «یافت نشد» نمایش بده."
  },
  {
    "id": 107,
    "cat": "الگوریتم‌ها",
    "title": "مرتب‌سازی ساده با Bubble Sort",
    "level": "متوسط",
    "goal": "درک روش مقایسه و جابه‌جایی اعضای مجاور برای مرتب‌سازی.",
    "code": "numbers = [5, 1, 4, 2, 8]\n\nfor end in range(len(numbers) - 1, 0, -1):\n    for index in range(end):\n        if numbers[index] > numbers[index + 1]:\n            numbers[index], numbers[index + 1] = numbers[index + 1], numbers[index]\n\nprint(numbers)",
    "output": "[1, 2, 4, 5, 8]",
    "lines": [
      "فهرست اولیه نامرتب است.",
      "حلقه بیرونی محدوده بررسی را در هر دور کوچک‌تر می‌کند.",
      "حلقه داخلی اعضای کنار هم را مقایسه می‌کند.",
      "اگر عضو چپ بزرگ‌تر باشد، دو عضو با انتساب هم‌زمان جابه‌جا می‌شوند.",
      "پس از چند دور، فهرست به ترتیب صعودی درمی‌آید.",
      "این روش برای آموزش مناسب است؛ برای داده‌های واقعی معمولاً از sorted یا list.sort استفاده می‌کنیم."
    ],
    "practice": "فهرستی از نام‌ها بساز و با sorted آن‌ها را الفبایی مرتب کن."
  },
  {
    "id": 108,
    "cat": "توابع پیشرفته",
    "title": "تابع بازگشتی فاکتوریل",
    "level": "متوسط",
    "goal": "شناخت بازگشت تابع و شرط توقف آن.",
    "code": "def factorial(number):\n    if number < 0:\n        raise ValueError(\"عدد باید نامنفی باشد\")\n    if number in (0, 1):\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))",
    "output": "120",
    "lines": [
      "تابع factorial یک عدد دریافت می‌کند.",
      "عدد منفی با ValueError رد می‌شود؛ فاکتوریل برای اعداد صحیح نامنفی تعریف می‌شود.",
      "شرط number in (0, 1) حالت پایه و نقطه توقف بازگشت است.",
      "در حالت‌های دیگر تابع خودش را با عدد یک واحد کوچک‌تر فراخوانی می‌کند.",
      "نتیجه‌ها هنگام بازگشت در هم ضرب می‌شوند؛ برای ورودی‌های بسیار بزرگ باید محدودیت عمق بازگشت را در نظر گرفت."
    ],
    "practice": "تابع بازگشتی بنویس که مجموع عددهای ۱ تا n را محاسبه کند."
  },
  {
    "id": 109,
    "cat": "ساختار داده",
    "title": "عملیات مجموعه‌ها",
    "level": "مبتدی تا متوسط",
    "goal": "حذف تکرارها و مقایسه اعضای دو مجموعه.",
    "code": "group_a = {\"Python\", \"SQL\", \"HTML\"}\ngroup_b = {\"Python\", \"CSS\", \"JavaScript\"}\n\nprint(group_a & group_b)\nprint(group_a | group_b)\nprint(group_a - group_b)",
    "output": "اشتراک: {'Python'}\nاجتماع: همه مهارت‌ها بدون تکرار\nتفاضل: اعضای فقط مجموعه اول",
    "lines": [
      "set مجموعه‌ای از اعضای یکتا می‌سازد و ترتیب ثابت برای نمایش تضمین نمی‌کند.",
      "علامت & اشتراک دو مجموعه را پیدا می‌کند.",
      "علامت | اجتماع دو مجموعه را بدون تکرار می‌سازد.",
      "علامت - اعضای موجود در مجموعه اول و غایب از مجموعه دوم را برمی‌گرداند.",
      "ترتیب نمایش اعضای set ممکن است متفاوت باشد."
    ],
    "practice": "دو مجموعه از درس‌های دو ترم بساز و درس‌های مشترک را پیدا کن."
  },
  {
    "id": 110,
    "cat": "داده و CSV",
    "title": "نوشتن داده در فایل CSV",
    "level": "متوسط",
    "goal": "ذخیره اطلاعات جدولی در قالب CSV با کتابخانه استاندارد.",
    "code": "import csv\n\nrows = [\n    [\"name\", \"score\"],\n    [\"Sara\", 18.5],\n    [\"Ali\", 16]\n]\n\nwith open(\"scores.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as file:\n    writer = csv.writer(file)\n    writer.writerows(rows)\n\nprint(\"فایل ذخیره شد\")",
    "output": "فایل scores.csv در پوشه اجرای برنامه ساخته می‌شود.",
    "lines": [
      "csv برای خواندن و نوشتن فایل‌های جدولی کاربرد دارد.",
      "rows فهرستی از ردیف‌هاست؛ ردیف اول عنوان ستون‌هاست.",
      "open فایل را در حالت نوشتن باز می‌کند؛ اگر فایل موجود باشد محتوای قبلی جایگزین می‌شود.",
      "newline خالی از ایجاد سطرهای خالی اضافی در بعضی محیط‌ها جلوگیری می‌کند.",
      "encoding utf-8 برای ذخیره درست متن فارسی و دیگر نویسه‌ها مناسب است.",
      "writerows همه ردیف‌ها را در فایل می‌نویسد."
    ],
    "practice": "سه دانشجو با نام و نمره بساز و آن‌ها را در CSV ذخیره کن."
  },
  {
    "id": 111,
    "cat": "پایگاه داده",
    "title": "ذخیره و خواندن داده با SQLite",
    "level": "متوسط",
    "goal": "ساخت جدول کوچک و استفاده از پرس‌وجوی پارامتری.",
    "code": "import sqlite3\n\nwith sqlite3.connect(\"study.db\") as connection:\n    connection.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS topics (\n            id INTEGER PRIMARY KEY,\n            title TEXT NOT NULL\n        )\n    \"\"\")\n    connection.execute(\n        \"INSERT INTO topics (title) VALUES (?)\",\n        (\"Python\",)\n    )\n    rows = connection.execute(\n        \"SELECT id, title FROM topics ORDER BY id\"\n    ).fetchall()\n\nprint(rows)",
    "output": "مانند [(1, 'Python')]؛ در هر اجرا یک ردیف جدید افزوده می‌شود.",
    "lines": [
      "sqlite3 کتابخانه داخلی پایتون برای کار با پایگاه داده SQLite است.",
      "connect فایل پایگاه داده را باز می‌کند یا در صورت نبودن می‌سازد.",
      "CREATE TABLE IF NOT EXISTS جدول را فقط در صورت نبودن ایجاد می‌کند.",
      "علامت سؤال جایگاه پارامتر پرس‌وجو است؛ مقدار جداگانه فرستاده می‌شود تا داده با دستور SQL اشتباه نشود.",
      "SELECT ردیف‌ها را می‌خواند و fetchall همه نتیجه‌ها را در فهرست برمی‌گرداند.",
      "برای جلوگیری از داده تکراری می‌توان قید UNIQUE یا بررسی مناسب اضافه کرد."
    ],
    "practice": "عنوان موضوع را از input بگیر و با همین روش پارامتری ذخیره کن."
  },
  {
    "id": 112,
    "cat": "رابط گرافیکی",
    "title": "پنجره ساده با Tkinter",
    "level": "مبتدی تا متوسط",
    "goal": "ساخت نخستین رابط گرافیکی و واکنش به کلیک دکمه.",
    "code": "import tkinter as tk\n\nwindow = tk.Tk()\nwindow.title(\"برنامه تمرینی\")\nwindow.geometry(\"320x180\")\n\nmessage = tk.Label(window, text=\"به برنامه خوش آمدی\")\nmessage.pack(pady=15)\n\ndef change_message():\n    message.config(text=\"دکمه کلیک شد!\")\n\nbutton = tk.Button(window, text=\"کلیک کن\", command=change_message)\nbutton.pack()\n\nwindow.mainloop()",
    "output": "یک پنجره باز می‌شود؛ با کلیک روی دکمه، متن برچسب تغییر می‌کند.",
    "lines": [
      "tkinter ابزار رابط گرافیکی همراه پایتون است.",
      "Tk یک پنجره اصلی ایجاد می‌کند.",
      "title عنوان پنجره و geometry اندازه اولیه آن را تعیین می‌کند.",
      "Label برای نمایش متن است.",
      "تابع change_message هنگام کلیک فراخوانی می‌شود.",
      "config متن Label را تغییر می‌دهد.",
      "Button دکمه‌ای می‌سازد که command آن به تابع متصل است.",
      "mainloop حلقه رویدادها را فعال نگه می‌دارد تا پنجره پاسخ‌گو باشد."
    ],
    "practice": "یک دکمه دوم اضافه کن که متن اولیه را دوباره نمایش دهد."
  },
  {
    "id": 113,
    "cat": "تاریخ و زمان",
    "title": "نمایش تاریخ و ساعت",
    "level": "مبتدی",
    "goal": "گرفتن تاریخ و زمان جاری و قالب‌بندی آن.",
    "code": "from datetime import datetime\n\nnow = datetime.now()\nprint(now.strftime(\"%Y-%m-%d\"))\nprint(now.strftime(\"%H:%M:%S\"))",
    "output": "نمونه قالب خروجی:\n2026-12-23\n14:30:05",
    "lines": [
      "datetime ابزار استاندارد پایتون برای تاریخ و زمان است.",
      "datetime.now زمان محلی سیستم را می‌گیرد.",
      "strftime مقدار زمان را با قالب دلخواه به متن تبدیل می‌کند.",
      "%Y سال چهاررقمی، %m ماه، %d روز، %H ساعت، %M دقیقه و %S ثانیه است.",
      "زمان سیستم ممکن است با منطقه زمانی یا تنظیمات دستگاه تفاوت داشته باشد."
    ],
    "practice": "روز، ماه و سال را در یک جمله فارسی نمایش بده."
  },
  {
    "id": 114,
    "cat": "توابع",
    "title": "استفاده از zip برای ترکیب فهرست‌ها",
    "level": "مبتدی تا متوسط",
    "goal": "پیمایش هم‌زمان چند فهرست و ساخت جفت‌های مرتبط.",
    "code": "names = [\"Sara\", \"Ali\", \"Mina\"]\nscores = [18, 16, 19]\n\nfor name, score in zip(names, scores):\n    print(f\"{name}: {score}\")",
    "output": "Sara: 18\nAli: 16\nMina: 19",
    "lines": [
      "names فهرست نام‌هاست.",
      "scores فهرست نمره‌های متناظر است.",
      "zip اعضای هم‌جایگاه فهرست‌ها را در کنار هم قرار می‌دهد.",
      "در هر دور حلقه، یک نام و نمره در دو متغیر جداگانه قرار می‌گیرند.",
      "zip به طور معمول تا پایان کوتاه‌ترین ورودی پیش می‌رود؛ پس طول فهرست‌ها را در صورت نیاز بررسی کن."
    ],
    "practice": "فهرست درس‌ها و نمره‌ها را با zip ترکیب و چاپ کن."
  },
  {
    "id": 115,
    "cat": "الگوریتم‌ها",
    "title": "جست‌وجوی دودویی",
    "level": "متوسط",
    "goal": "یافتن سریع یک مقدار در فهرست مرتب با نصف‌کردن بازه جست‌وجو.",
    "code": "def binary_search(items, target):\n    left = 0\n    right = len(items) - 1\n\n    while left <= right:\n        middle = (left + right) // 2\n        if items[middle] == target:\n            return middle\n        if items[middle] < target:\n            left = middle + 1\n        else:\n            right = middle - 1\n\n    return -1\n\nnumbers = [2, 4, 6, 8, 10, 12, 14]\nprint(binary_search(numbers, 10))",
    "output": "4",
    "lines": [
      "این الگوریتم فقط روی فهرست مرتب‌شده درست کار می‌کند.",
      "left و right مرزهای بازه جست‌وجو هستند.",
      "middle اندیس میانی بازه را با تقسیم صحیح محاسبه می‌کند.",
      "اگر عضو میانی هدف باشد، اندیس آن برگردانده می‌شود.",
      "اگر مقدار میانی کوچک‌تر از هدف باشد، نیمه چپ حذف می‌شود.",
      "در غیر این صورت نیمه راست حذف می‌شود.",
      "اگر بازه خالی شود، مقدار ۱- یعنی پیدا نشدن هدف برگردانده می‌شود؛ زمان اجرای آن در حالت معمول O(log n) است."
    ],
    "practice": "تابع را برای عددی که در فهرست وجود ندارد آزمایش کن و نتیجه را توضیح بده."
  },
{"id":116,"cat":"تاپل‌ها","title":"بازکردن اعضای تاپل","level":"متوسط","goal":"قرار دادن اعضای تاپل در متغیرهای جداگانه.","code":"student = (\"Sara\", 18, \"Herat\")\nname, age, city = student\nprint(name)\nprint(age)\nprint(city)","output":"Sara\n18\nHerat","lines":["سه متغیر سمت چپ مقدارها را به‌ترتیب دریافت می‌کنند.","تعداد متغیرها باید با تعداد اعضا برابر باشد.","این کار unpacking نام دارد."],"practice":"یک تاپل سه‌عضوی از مشخصات کتاب بساز و آن را باز کن."},
{"id":117,"cat":"توابع","title":"پارامتر پیش‌فرض در تابع","level":"متوسط","goal":"تعیین مقدار اولیه برای پارامتر تابع.","code":"def greet(name, message=\"خوش آمدی\"):\n    print(message, name)\n\ngreet(\"Mina\")\ngreet(\"Omid\", \"سلام\")","output":"خوش آمدی Mina\nسلام Omid","lines":["name باید هنگام فراخوانی مقدار بگیرد.","message مقدار پیش‌فرض دارد و فرستادن آن اختیاری است.","در فراخوانی دوم مقدار دلخواه جایگزین مقدار پیش‌فرض می‌شود."],"practice":"تابعی بساز که نام کالا را بگیرد و واحد پیش‌فرض آن «عدد» باشد."},
{"id":118,"cat":"توابع","title":"دریافت چند آرگومان با *args","level":"متوسط","goal":"پذیرفتن تعداد متغیری از آرگومان‌های موقعیتی.","code":"def add_all(*numbers):\n    total = sum(numbers)\n    return total\n\nprint(add_all(2, 4, 6))","output":"12","lines":["ستاره پیش از پارامتر اجازه می‌دهد چند آرگومان موقعیتی فرستاده شود.","numbers داخل تابع یک tuple است.","sum مجموع مقدارها را محاسبه می‌کند.","return نتیجه را به فراخواننده برمی‌گرداند."],"practice":"تابعی بنویس که هر تعداد نمره بگیرد و مجموع آن‌ها را برگرداند."},
{"id":119,"cat":"توابع","title":"دریافت آرگومان‌های نام‌دار با kwargs","level":"متوسط","goal":"دریافت گزینه‌های نام‌دار در قالب دیکشنری.","code":"def show_profile(**details):\n    for key, value in details.items():\n        print(key, value)\n\nshow_profile(name=\"Sara\", city=\"Herat\")","output":"name Sara\ncity Herat","lines":["دو ستاره پیش از پارامتر آرگومان‌های نام‌دار را جمع می‌کند.","details داخل تابع یک دیکشنری است.","items جفت کلید و مقدار را برای پیمایش می‌دهد.","این روش برای گزینه‌های متعدد کاربرد دارد."],"practice":"تابعی بساز که مشخصات محصول را با **kwargs دریافت کند."},
{"id":120,"cat":"رشته‌ها","title":"جداکردن متن با split","level":"مبتدی","goal":"تبدیل رشته به فهرست بر اساس جداکننده.","code":"sentence = \"Python is easy\"\nwords = sentence.split()\nprint(words)","output":"['Python', 'is', 'easy']","lines":["sentence رشتهٔ اصلی است.","split بدون آرگومان متن را بر اساس فاصله‌های سفید جدا می‌کند.","نتیجه یک فهرست از واژه‌ها است.","رشتهٔ اصلی تغییر نمی‌کند."],"practice":"یک جملهٔ فارسی یا انگلیسی را به واژه‌ها تقسیم کن."},
{"id":121,"cat":"رشته‌ها","title":"چسباندن رشته‌ها با join","level":"مبتدی","goal":"تبدیل فهرست رشته‌ها به یک رشته.","code":"words = [\"Learn\", \"Python\", \"Today\"]\nmessage = \" \".join(words)\nprint(message)","output":"Learn Python Today","lines":["words فهرستی از رشته‌ها است.","فاصلهٔ داخل کوتیشن جداکننده است.","join جداکننده را میان اعضا قرار می‌دهد.","همهٔ اعضا باید رشته باشند."],"practice":"نام سه درس را با علامت خط تیره به هم وصل کن."},
{"id":122,"cat":"فایل و پوشه","title":"نوشتن متن در فایل","level":"مبتدی","goal":"ذخیره متن در یک فایل با مدیریت خودکار آن.","code":"with open(\"note.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"سلام پایتون\")\nprint(\"فایل ذخیره شد\")","output":"فایل ذخیره شد","lines":["open فایل note.txt را در حالت نوشتن باز می‌کند.","حالت w فایل را ایجاد می‌کند یا محتوای قبلی آن را جایگزین می‌کند.","encoding utf-8 برای ذخیره متن فارسی مناسب است.","with پس از پایان بلوک فایل را به‌صورت خودکار می‌بندد."],"practice":"یک فایل با نام diary.txt بساز و یک جمله در آن ذخیره کن."},
{"id":123,"cat":"فایل و پوشه","title":"خواندن متن از فایل","level":"مبتدی","goal":"خواندن کامل محتوای یک فایل متنی.","code":"with open(\"note.txt\", \"r\", encoding=\"utf-8\") as file:\n    content = file.read()\nprint(content)","output":"سلام پایتون","lines":["حالت r فایل را برای خواندن باز می‌کند.","read تمام محتوای فایل را می‌خواند.","متن در content ذخیره می‌شود.","فایل پس از پایان بلوک with بسته می‌شود."],"practice":"فایل diary.txt را باز کن و متن آن را چاپ کن."},
{"id":124,"cat":"تاریخ و زمان","title":"نمایش تاریخ امروز","level":"مبتدی","goal":"گرفتن تاریخ جاری با ماژول استاندارد datetime.","code":"from datetime import date\ntoday = date.today()\nprint(today)","output":"تاریخ جاری سیستم، برای نمونه: 2026-12-24","lines":["from datetime import date کلاس date را وارد می‌کند.","today تاریخ فعلی سیستم را برمی‌گرداند.","تاریخ در متغیر today ذخیره می‌شود.","خروجی به منطقهٔ زمانی و ساعت سیستم وابسته است."],"practice":"سال، ماه و روز امروز را جداگانه چاپ کن."},
{"id":125,"cat":"ریاضی","title":"محاسبه میانگین با sum و len","level":"مبتدی","goal":"محاسبه میانگین یک فهرست عددی.","code":"scores = [80, 90, 70]\naverage = sum(scores) / len(scores)\nprint(average)","output":"80.0","lines":["sum مجموع اعضای فهرست را محاسبه می‌کند.","len تعداد اعضا را برمی‌گرداند.","تقسیم مجموع بر تعداد، میانگین حسابی را می‌دهد.","برای فهرست خالی باید پیش از تقسیم، خالی نبودن آن را بررسی کرد."],"practice":"میانگین پنج نمره را محاسبه کن."},
{"id":59,"cat":"رشته‌ها","title":"بررسی وجود واژه در رشته","level":"مبتدی","goal":"بررسی وجود یک زیررشته با عملگر in.","code":"message = \"Python is useful\"\nprint(\"Python\" in message)\nprint(\"Java\" in message)","output":"True\nFalse","lines":["in وجود زیررشته را بررسی می‌کند.","Python در متن وجود دارد؛ پس True است.","Java وجود ندارد؛ پس False است.","مقایسه به بزرگی و کوچکی حروف حساس است."],"practice":"وجود واژه AI را در جمله‌ای بررسی کن."},
{"id":126,"cat":"رشته‌ها","title":"تبدیل حروف به کوچک با lower","level":"مبتدی","goal":"تبدیل حروف انگلیسی بزرگ به کوچک.","code":"language = \"PyThOn\"\nprint(language.lower())","output":"python","lines":["lower حروف بزرگ انگلیسی را کوچک می‌کند.","نتیجه رشته‌ای تازه است.","متغیر اصلی بدون انتساب دوباره تغییر نمی‌کند.","برای یکسان‌سازی متن هنگام مقایسه مفید است."],"practice":"نام چند زبان را با lower کوچک کن."},
{"id":127,"cat":"رشته‌ها","title":"تبدیل حروف به بزرگ با upper","level":"مبتدی","goal":"تبدیل حروف انگلیسی کوچک به بزرگ.","code":"language = \"python\"\nprint(language.upper())","output":"PYTHON","lines":["upper حروف کوچک انگلیسی را بزرگ می‌کند.","نتیجه رشته‌ای تازه است.","متغیر اصلی تغییر نمی‌کند.","برای نمایش عنوان‌ها کاربرد دارد."],"practice":"hello world را با upper چاپ کن."},
{"id":128,"cat":"رشته‌ها","title":"پاک‌کردن فاصله‌های کناری با strip","level":"مبتدی","goal":"حذف فاصله‌های سفید ابتدا و انتهای رشته.","code":"user_text = \"   Karim   \"\nclean_text = user_text.strip()\nprint(clean_text)","output":"Karim","lines":["strip فاصله‌های ابتدا و انتهای رشته را حذف می‌کند.","فاصله‌های میان واژه‌ها باقی می‌مانند.","نتیجه در clean_text ذخیره می‌شود.","برای پاک‌سازی ورودی کاربر مفید است."],"practice":"متنی با فاصله‌های اضافی بساز و پاک‌سازی کن."},
{"id":129,"cat":"رشته‌ها","title":"جایگزینی متن با replace","level":"مبتدی","goal":"جایگزین‌کردن یک زیررشته با متن دیگر.","code":"sentence = \"I like Java\"\nupdated = sentence.replace(\"Java\", \"Python\")\nprint(updated)","output":"I like Python","lines":["replace متن قدیمی و جایگزین را می‌گیرد.","Java با Python عوض می‌شود.","نتیجه در updated ذخیره می‌شود.","رشته اولیه تغییر نمی‌کند."],"practice":"نام یک شهر را در جمله با شهر دیگری عوض کن."},
{"id":130,"cat":"رشته‌ها","title":"بررسی پسوند با endswith","level":"مبتدی","goal":"بررسی پایان رشته با یک پسوند.","code":"filename = \"photo.png\"\nprint(filename.endswith(\".png\"))","output":"True","lines":["endswith انتهای رشته را بررسی می‌کند.","نام فایل به png ختم می‌شود.","نتیجه True یا False است.","برای بررسی پسوند فایل کاربرد دارد."],"practice":"بررسی کن نام فایلی به .txt ختم می‌شود یا نه."},
{"id":131,"cat":"رشته‌ها","title":"شمارش متن با count","level":"مبتدی","goal":"شمردن تعداد رخداد یک حرف یا زیررشته.","code":"text_value = \"banana\"\nprint(text_value.count(\"a\"))","output":"3","lines":["count تعداد رخداد زیررشته را می‌شمارد.","حرف a در banana سه بار آمده است.","این متد تعداد را برمی‌گرداند.","برای شمارش واژه‌ها می‌توان ابتدا split کرد."],"practice":"تعداد حرف e را در جمله‌ای بشمار."},
{"id":132,"cat":"رشته‌ها","title":"یافتن جایگاه متن با find","level":"مبتدی","goal":"یافتن اندیس نخستین رخداد زیررشته.","code":"word = \"programming\"\nprint(word.find(\"gram\"))\nprint(word.find(\"xyz\"))","output":"3\n-1","lines":["find نخستین جایگاه زیررشته را برمی‌گرداند.","اگر پیدا نشود، مقدار منفی یک می‌دهد.","اندیس رشته از صفر شروع می‌شود.","نتیجه را با -1 مقایسه کن تا نبودن متن را تشخیص دهی."],"practice":"جایگاه واژه code را در جمله پیدا کن."},
{"id":133,"cat":"رشته‌ها","title":"قالب‌بندی متن با f-string","level":"مبتدی","goal":"جای‌گذاری مقدار متغیرها در رشته.","code":"name = \"Mina\"\nscore = 95\nprint(f\"{name} scored {score}\")","output":"Mina scored 95","lines":["حرف f پیش از کوتیشن f-string می‌سازد.","نام متغیرها در آکولاد قرار می‌گیرد.","مقدار متغیر هنگام اجرا جای‌گذاری می‌شود.","برای ساخت پیام‌های خوانا مناسب است."],"practice":"نام و شهر را با f-string در یک جمله نمایش بده."},
{"id":134,"cat":"رشته‌ها","title":"برش رشته با slicing","level":"مبتدی","goal":"دریافت بخشی از یک رشته.","code":"word = \"Programming\"\nprint(word[0:7])\nprint(word[3:])","output":"Program\ngramming","lines":["قالب برش [start:end] است.","اندیس شروع شامل نتیجه می‌شود.","اندیس پایان شامل نتیجه نمی‌شود.","اگر پایان حذف شود، برش تا انتهای رشته ادامه می‌یابد."],"practice":"پنج حرف نخست و سه حرف پایانی یک رشته را جدا کن."},
{"id":135,"cat":"رشته‌ها","title":"معکوس‌کردن رشته با slicing","level":"متوسط","goal":"ساخت رشته با ترتیب معکوس.","code":"word = \"Python\"\nreversed_word = word[::-1]\nprint(reversed_word)","output":"nohtyP","lines":["در slicing گام نیز می‌توان تعیین کرد.","گام -1 حرکت از انتها به ابتدا است.","یک رشته تازه ساخته می‌شود.","رشته اصلی تغییر نمی‌کند."],"practice":"بررسی کن آیا یک واژه با نسخه معکوس خودش برابر است."},
{"id":136,"cat":"اعداد و ریاضی","title":"گردکردن عدد با round","level":"مبتدی","goal":"گردکردن عدد اعشاری تا رقم دلخواه.","code":"price = 12.5678\nprint(round(price, 2))","output":"12.57","lines":["round تابع داخلی پایتون برای گردکردن عدد است.","آرگومان دوم تعداد رقم اعشار را مشخص می‌کند.","در این مثال عدد تا دو رقم اعشار گرد می‌شود.","برای محاسبات مالی دقیق، Decimal مناسب‌تر است."],"practice":"عدد 3.14159 را تا سه رقم اعشار گرد کن."},
{"id":137,"cat":"اعداد و ریاضی","title":"یافتن کمینه و بیشینه","level":"مبتدی","goal":"استفاده از min و max روی فهرست.","code":"temperatures = [18, 22, 15, 27, 20]\nprint(min(temperatures))\nprint(max(temperatures))","output":"15\n27","lines":["min کوچک‌ترین عضو را برمی‌گرداند.","max بزرگ‌ترین عضو را برمی‌گرداند.","هر دو تابع روی فهرست عددی کار می‌کنند.","پیش از استفاده روی فهرست خالی، خالی نبودن آن را بررسی کن."],"practice":"کمترین و بیشترین نمره را پیدا کن."},
{"id":138,"cat":"اعداد و ریاضی","title":"محاسبه توان با عملگر **","level":"مبتدی","goal":"محاسبه توان یک عدد.","code":"base = 3\npower = 4\nresult = base ** power\nprint(result)","output":"81","lines":["** عملگر توان است.","base پایه توان است.","power مقدار توان را مشخص می‌کند.","سه به توان چهار برابر ۸۱ است."],"practice":"مربع و مکعب عدد ۵ را محاسبه کن."},
{"id":139,"cat":"اعداد و ریاضی","title":"تقسیم صحیح با //","level":"مبتدی","goal":"گرفتن خارج‌قسمت صحیح تقسیم.","code":"total = 17\npeople = 5\nprint(total // people)","output":"3","lines":["// تقسیم صحیح را انجام می‌دهد.","۱۷ تقسیم بر ۵ برابر ۳٫۴ است.","نتیجه // بخش صحیح رو به پایین است.","باقی‌مانده را با % می‌توان به دست آورد."],"practice":"تعداد بسته‌های کامل پنج‌تایی از ۲۷ شیء را محاسبه کن."},
{"id":140,"cat":"اعداد و ریاضی","title":"محاسبه باقی‌مانده با %","level":"مبتدی","goal":"یافتن باقی‌مانده تقسیم.","code":"print(17 % 5)\nprint(20 % 4)","output":"2\n0","lines":["% باقی‌مانده تقسیم را برمی‌گرداند.","۱۷ تقسیم بر ۵ باقی‌مانده ۲ دارد.","۲۰ بر ۴ بخش‌پذیر است.","برای تشخیص زوج یا فرد بودن مفید است."],"practice":"با % مشخص کن عدد ۳۷ زوج است یا فرد."},
{"id":141,"cat":"پایگاه داده","title":"ساخت پایگاه داده موقت با SQLite","level":"متوسط","goal":"آشنایی با اتصال به SQLite و ایجاد یک جدول ساده در حافظه.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE students (id INTEGER, name TEXT)\")\nprint(\"Table created\")\nconnection.close()","output":"Table created","lines":["sqlite3 کتابخانه استاندارد پایتون برای کار با SQLite است و نیاز به نصب جداگانه ندارد.","connect با نشانی :memory: یک پایگاه داده موقت در حافظه می‌سازد.","cursor ابزار اجرای دستورهای SQL است.","execute دستور CREATE TABLE را اجرا می‌کند.","students نام جدول و id و name ستون‌های آن هستند.","close اتصال را می‌بندد؛ پایگاه داده حافظه‌ای پس از پایان اتصال از بین می‌رود."],"practice":"جدولی به نام books با ستون‌های id و title بساز و پیام مناسب چاپ کن."},
{"id":142,"cat":"پایگاه داده","title":"افزودن رکورد با دستور INSERT","level":"متوسط","goal":"ذخیره یک رکورد در جدول SQLite با پارامترهای امن.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE students (name TEXT, age INTEGER)\")\ncursor.execute(\"INSERT INTO students (name, age) VALUES (?, ?)\", (\"Mina\", 19))\nconnection.commit()\nprint(\"Student saved\")\nconnection.close()","output":"Student saved","lines":["ابتدا یک پایگاه داده موقت و cursor می‌سازیم.","جدول students دو ستون متنی و عددی دارد.","علامت‌های ? جایگاه پارامترها را مشخص می‌کنند.","مقادیر واقعی جداگانه در تاپل فرستاده می‌شوند؛ این روش از چسباندن مستقیم ورودی به SQL امن‌تر است.","commit تغییرات را ثبت می‌کند.","در پایگاه داده حافظه‌ای، داده فقط تا زمان بسته‌شدن اتصال باقی می‌ماند."],"practice":"یک رکورد کتاب با عنوان و سال انتشار درج کن و تغییرات را commit کن."},
{"id":143,"cat":"پایگاه داده","title":"خواندن رکوردها با SELECT و fetchall","level":"متوسط","goal":"دریافت چند رکورد از جدول و پیمایش نتیجه‌ها.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE students (name TEXT, score INTEGER)\")\ncursor.executemany(\"INSERT INTO students VALUES (?, ?)\", [(\"Mina\", 90), (\"Omid\", 84)])\ncursor.execute(\"SELECT name, score FROM students ORDER BY score DESC\")\nrows = cursor.fetchall()\nfor name, score in rows:\n    print(name, score)\nconnection.close()","output":"Mina 90\nOmid 84","lines":["executemany یک دستور را برای چند مجموعه پارامتر اجرا می‌کند.","SELECT ستون‌هایی را که می‌خواهیم بخوانیم مشخص می‌کند.","FROM نام جدول منبع داده را تعیین می‌کند.","ORDER BY score DESC نتیجه را از بیشترین نمره به کمترین مرتب می‌کند.","fetchall همه ردیف‌های نتیجه را در یک فهرست برمی‌گرداند.","حلقه for هر ردیف را به دو متغیر name و score باز می‌کند."],"practice":"سه محصول با قیمت‌های متفاوت ذخیره کن و آن‌ها را از گران‌ترین به ارزان‌ترین نمایش بده."},
{"id":144,"cat":"پایگاه داده","title":"جست‌وجوی امن رکورد با WHERE","level":"متوسط","goal":"فیلترکردن داده‌ها با شرط و پارامترگذاری در SQL.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE books (title TEXT, year INTEGER)\")\ncursor.executemany(\"INSERT INTO books VALUES (?, ?)\", [(\"Python Basics\", 2022), (\"Data Skills\", 2024)])\nselected_year = 2024\ncursor.execute(\"SELECT title FROM books WHERE year = ?\", (selected_year,))\nresult = cursor.fetchone()\nprint(result[0])\nconnection.close()","output":"Data Skills","lines":["selected_year مقداری است که می‌خواهیم بر اساس آن جست‌وجو کنیم.","WHERE فقط ردیف‌هایی را انتخاب می‌کند که شرط را داشته باشند.","علامت ? جای مقدار ورودی را می‌گیرد و مقدار در تاپل جداگانه ارسال می‌شود.","fetchone فقط نخستین ردیف مطابق را برمی‌گرداند.","نتیجه یک تاپل است؛ result[0] عنوان کتاب را می‌دهد.","اگر هیچ ردیفی پیدا نشود، fetchone مقدار None برمی‌گرداند؛ در برنامه واقعی باید این حالت بررسی شود."],"practice":"جدول محصولات بساز و محصولی را با شناسه مشخص به کمک WHERE پیدا کن؛ حالت پیدا نشدن را نیز بررسی کن."},
{"id":145,"cat":"پایگاه داده","title":"به‌روزرسانی رکورد با UPDATE","level":"حرفه‌ای","goal":"تغییر مقدار ذخیره‌شده و بررسی تعداد ردیف‌های تغییرکرده.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER)\")\ncursor.execute(\"INSERT INTO tasks (title, done) VALUES (?, ?)\", (\"Study Python\", 0))\ncursor.execute(\"UPDATE tasks SET done = ? WHERE id = ?\", (1, 1))\nconnection.commit()\nprint(\"Updated rows:\", cursor.rowcount)\ncursor.execute(\"SELECT title, done FROM tasks WHERE id = ?\", (1,))\nprint(cursor.fetchone())\nconnection.close()","output":"Updated rows: 1\n('Study Python', 1)","lines":["PRIMARY KEY شناسه یکتای هر ردیف را مشخص می‌کند.","INSERT یک کار تازه با وضعیت انجام‌نشده (۰) می‌سازد.","UPDATE مقدار ستون done را برای ردیفی که شناسه‌اش ۱ است تغییر می‌دهد.","پارامترها با ? جدا از متن SQL فرستاده می‌شوند.","rowcount تعداد ردیف‌های تحت تأثیر دستور قبلی را نشان می‌دهد.","SELECT نتیجه را دوباره می‌خواند تا تغییر را بررسی کنیم.","در پروژه واقعی، قبل از UPDATE باید شرط WHERE را با دقت بنویسیم؛ حذف WHERE ممکن است همه ردیف‌ها را تغییر دهد."],"practice":"یک جدول کارها بساز، وضعیت یکی از کارها را تغییر بده و سپس نتیجه را دوباره بخوان."},
{"id":146,"cat":"پایگاه داده","title":"حذف رکورد با دستور DELETE","level":"متوسط","goal":"حذف یک ردیف مشخص از جدول با شرط امن و بررسی نتیجه.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT)\")\ncursor.executemany(\"INSERT INTO tasks (title) VALUES (?)\", [(\"Read book\",), (\"Practice Python\",)])\ncursor.execute(\"DELETE FROM tasks WHERE id = ?\", (1,))\nconnection.commit()\nprint(\"Deleted rows:\", cursor.rowcount)\ncursor.execute(\"SELECT id, title FROM tasks\")\nprint(cursor.fetchall())\nconnection.close()","output":"Deleted rows: 1\n[(2, 'Practice Python')]","lines":["DELETE FROM برای حذف ردیف‌ها از یک جدول استفاده می‌شود.","WHERE مشخص می‌کند کدام ردیف باید حذف شود؛ بدون WHERE همه ردیف‌ها حذف می‌شوند.","علامت ? محل پارامتر را مشخص می‌کند و شناسه جداگانه فرستاده می‌شود.","rowcount تعداد ردیف‌های حذف‌شده را نشان می‌دهد.","SELECT و fetchall نتیجه باقی‌مانده را نمایش می‌دهند.","در برنامه واقعی، پیش از حذف داده مهم باید شرط را بررسی و در صورت نیاز تأیید کاربر را دریافت کرد."],"practice":"جدول کتاب‌ها بساز و فقط کتابی را که شناسه مشخصی دارد حذف کن؛ سپس فهرست باقی‌مانده را چاپ کن."},
{"id":147,"cat":"پایگاه داده","title":"ترکیب چند شرط با AND و OR","level":"متوسط","goal":"فیلترکردن رکوردها با بیش از یک شرط منطقی در SQL.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE products (name TEXT, price INTEGER, active INTEGER)\")\ncursor.executemany(\"INSERT INTO products VALUES (?, ?, ?)\", [(\"Pen\", 10, 1), (\"Bag\", 80, 1), (\"Old item\", 5, 0)])\ncursor.execute(\"SELECT name FROM products WHERE active = ? AND price >= ?\", (1, 10))\nprint(cursor.fetchall())\nconnection.close()","output":"[('Pen',), ('Bag',)]","lines":["در این جدول هر محصول نام، قیمت و وضعیت فعال‌بودن دارد.","AND زمانی نتیجه را انتخاب می‌کند که هر دو شرط درست باشند.","شرط اول active = ? فقط محصولات فعال را نگه می‌دارد.","شرط دوم price >= ? محصولاتی با قیمت حداقل ۱۰ را انتخاب می‌کند.","مقادیر پارامترها در تاپل (1, 10) و به همان ترتیب ارسال می‌شوند.","برای ترکیب شرط‌های جایگزین می‌توان از OR استفاده کرد؛ هنگام ترکیب AND و OR از پرانتز برای روشن‌کردن اولویت استفاده کنید."],"practice":"محصولاتی را پیدا کن که فعال باشند و قیمتشان کمتر از ۵۰ باشد؛ سپس شرط را طوری تغییر بده که محصولات ارزان یا غیرفعال را پیدا کند."},
{"id":148,"cat":"پایگاه داده","title":"مرتب‌سازی و محدودکردن نتایج با ORDER BY و LIMIT","level":"متوسط","goal":"نمایش چند نتیجه برتر از جدول بر اساس یک ستون.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE scores (name TEXT, score INTEGER)\")\ncursor.executemany(\"INSERT INTO scores VALUES (?, ?)\", [(\"Mina\", 92), (\"Omid\", 85), (\"Sara\", 98), (\"Ali\", 76)])\ncursor.execute(\"SELECT name, score FROM scores ORDER BY score DESC LIMIT ?\", (2,))\nfor name, score in cursor.fetchall():\n    print(name, score)\nconnection.close()","output":"Sara 98\nMina 92","lines":["ORDER BY مشخص می‌کند نتیجه‌ها بر اساس کدام ستون مرتب شوند.","DESC ترتیب نزولی و ASC ترتیب صعودی را مشخص می‌کند.","LIMIT تعداد ردیف‌های خروجی را محدود می‌کند.","در این مثال مقدار ۲ به‌صورت پارامتر به LIMIT داده شده است.","fetchall ردیف‌های انتخاب‌شده را برمی‌گرداند.","حلقه for هر ردیف را به دو متغیر name و score تقسیم می‌کند."],"practice":"پنج کالا با قیمت‌های مختلف درج کن و فقط سه کالای ارزان‌تر را با ASC و LIMIT نمایش بده."},
{"id":149,"cat":"پایگاه داده","title":"شمارش و گروه‌بندی داده‌ها با COUNT و GROUP BY","level":"حرفه‌ای","goal":"محاسبه تعداد رکوردها در هر گروه با توابع تجمیعی SQL.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE orders (customer TEXT, status TEXT)\")\ncursor.executemany(\"INSERT INTO orders VALUES (?, ?)\", [(\"Mina\", \"paid\"), (\"Ali\", \"pending\"), (\"Mina\", \"paid\"), (\"Sara\", \"pending\")])\ncursor.execute(\"SELECT status, COUNT(*) FROM orders GROUP BY status ORDER BY status\")\nfor status, total in cursor.fetchall():\n    print(status, total)\nconnection.close()","output":"paid 2\npending 2","lines":["COUNT(*) تعداد ردیف‌های هر گروه را محاسبه می‌کند.","GROUP BY ردیف‌هایی را که مقدار status یکسان دارند در یک گروه قرار می‌دهد.","SELECT هم نام گروه و هم تعداد ردیف‌های آن را برمی‌گرداند.","ORDER BY status گروه‌ها را بر اساس نام وضعیت مرتب می‌کند.","نتیجه هر ردیف شامل status و مقدار COUNT است.","توابع تجمیعی دیگری مانند SUM برای مجموع و AVG برای میانگین نیز وجود دارند."],"practice":"جدول فروش با ستون category و amount بساز؛ تعداد فروش هر دسته را با COUNT و مجموع مبلغ هر دسته را با SUM محاسبه کن."},
{"id":150,"cat":"پایگاه داده","title":"پیوند دو جدول با INNER JOIN","level":"حرفه‌ای","goal":"دریافت اطلاعات مرتبط از دو جدول با استفاده از کلید مشترک.","code":"import sqlite3\n\nconnection = sqlite3.connect(\":memory:\")\ncursor = connection.cursor()\ncursor.execute(\"CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT)\")\ncursor.execute(\"CREATE TABLE enrollments (student_id INTEGER, course TEXT)\")\ncursor.executemany(\"INSERT INTO students VALUES (?, ?)\", [(1, \"Mina\"), (2, \"Omid\")])\ncursor.executemany(\"INSERT INTO enrollments VALUES (?, ?)\", [(1, \"Python\"), (2, \"Database\")])\ncursor.execute(\"SELECT students.name, enrollments.course FROM students INNER JOIN enrollments ON students.id = enrollments.student_id ORDER BY students.id\")\nfor name, course in cursor.fetchall():\n    print(name, course)\nconnection.close()","output":"Mina Python\nOmid Database","lines":["اطلاعات دانشجویان در جدول students ذخیره شده است.","جدول enrollments ثبت‌نام هر دانشجو در یک دوره را نگه می‌دارد.","student_id در جدول دوم به id در جدول اول اشاره می‌کند.","INNER JOIN ردیف‌های دارای تطبیق در هر دو جدول را ترکیب می‌کند.","ON شرط ارتباط دو جدول را مشخص می‌کند.","نوشتن نام جدول پیش از نام ستون، مانند students.name، مشخص می‌کند ستون از کدام جدول خوانده شود.","ORDER BY خروجی را بر اساس شناسه دانشجو مرتب می‌کند."],"practice":"جدول teachers و جدول classes بساز؛ هر کلاس را به شناسه آموزگار وصل کن و نام آموزگار را همراه نام کلاس با INNER JOIN نمایش بده."},
{"id":151,"cat":"API","title":"تبدیل داده‌ها به JSON و بازخوانی آن‌ها","level":"متوسط","goal":"آشنایی با قالب JSON برای تبادل داده میان برنامه‌ها و APIها؛ بدون نیاز به اینترنت یا نصب کتابخانه.","code":"import json\n\nuser = {\n    \"name\": \"Sara\",\n    \"age\": 20,\n    \"active\": True\n}\n\njson_text = json.dumps(user, ensure_ascii=False)\nprint(\"JSON:\", json_text)\n\nreceived_data = json.loads(json_text)\nprint(\"نام:\", received_data[\"name\"])\nprint(\"فعال:\", received_data[\"active\"])","output":"JSON: {\"name\": \"Sara\", \"age\": 20, \"active\": true}\nنام: Sara\nفعال: True","lines":["import json: ماژول استاندارد json را وارد می‌کند تا بتوانیم داده‌ها را به قالب JSON تبدیل کنیم یا از آن بازگردانیم.","user یک دیکشنری پایتون است؛ کلیدها و مقدارهای آن نمونه‌ای از داده‌ای هستند که ممکن است یک API دریافت یا ارسال کند.","True مقدار بولی پایتون است؛ در متن JSON به true کوچک تبدیل می‌شود.","json.dumps(user, ensure_ascii=False) دیکشنری را به رشته JSON تبدیل می‌کند. گزینه ensure_ascii=False حروف غیرلاتین را به‌صورت خوانا نگه می‌دارد.","print رشته JSON ساخته‌شده را نمایش می‌دهد.","json.loads(json_text) رشته JSON را دوباره به ساختار داده پایتون تبدیل می‌کند.","received_data[\"name\"] مقدار کلید name را می‌خواند.","received_data[\"active\"] مقدار کلید active را می‌خواند."],"practice":"یک دیکشنری برای یک کتاب بساز که title و author و year داشته باشد؛ آن را به JSON تبدیل کن و سپس عنوان کتاب را از داده بازخوانی‌شده چاپ کن."},
{"id":152,"cat":"API","title":"ساخت پارامترهای جست‌وجوی API با urlencode","level":"متوسط","goal":"ساخت امن و درست query string برای ارسال فیلترها و پارامترهای جست‌وجو در نشانی API؛ فقط از کتابخانه استاندارد استفاده می‌شود.","code":"from urllib.parse import urlencode\n\nparams = {\n    \"search\": \"python basics\",\n    \"page\": 2,\n    \"active\": True\n}\n\nquery_string = urlencode(params)\nprint(query_string)\n\napi_url = \"https://example.com/api/books?\" + query_string\nprint(api_url)","output":"search=python+basics&page=2&active=True\nhttps://example.com/api/books?search=python+basics&page=2&active=True","lines":["from urllib.parse import urlencode: تابع urlencode را از کتابخانه استاندارد urllib.parse وارد می‌کند.","params یک دیکشنری از پارامترهایی است که می‌خواهیم به API بفرستیم.","search متن جست‌وجو را نگه می‌دارد؛ فاصله‌ها باید هنگام قرارگرفتن در نشانی اینترنتی رمزگذاری شوند.","page شماره صفحه نتایج را مشخص می‌کند.","active یک مقدار منطقی برای فیلتر است.","urlencode(params) پارامترها را به قالب query string تبدیل می‌کند و کاراکترهای ویژه را رمزگذاری می‌کند.","api_url نشانی پایه را با علامت ? و query string ترکیب می‌کند؛ این مثال نشانی می‌سازد و درخواستی به اینترنت نمی‌فرستد."],"practice":"پارامترهای category و limit و یک عبارت جست‌وجوی دارای فاصله بساز؛ با urlencode آن‌ها را به query string تبدیل کن."},
{"id":153,"cat":"API","title":"ساخت درخواست HTTP با متد GET و هدرها","level":"متوسط","goal":"شناخت اجزای یک درخواست HTTP و ساخت شیء Request پیش از ارسال آن؛ این مثال هیچ اتصال اینترنتی برقرار نمی‌کند.","code":"from urllib.request import Request\n\nurl = \"https://example.com/api/products?limit=5\"\n\nrequest = Request(\n    url,\n    headers={\n        \"Accept\": \"application/json\",\n        \"User-Agent\": \"Python-Learning-App\"\n    },\n    method=\"GET\"\n)\n\nprint(\"Method:\", request.get_method())\nprint(\"URL:\", request.full_url)\nprint(\"Accept:\", request.get_header(\"Accept\"))","output":"Method: GET\nURL: https://example.com/api/products?limit=5\nAccept: application/json","lines":["from urllib.request import Request: کلاس Request را از کتابخانه استاندارد وارد می‌کند تا بتوانیم یک درخواست HTTP بسازیم.","url نشانی نمونه API است؛ example.com برای مثال‌های آموزشی استفاده می‌شود.","Request(...) یک شیء درخواست می‌سازد، اما تا وقتی آن را با urlopen ارسال نکنیم، ارتباطی برقرار نمی‌شود.","headers دیکشنری هدرهای HTTP است؛ هدر Accept اعلام می‌کند که برنامه پاسخ JSON را ترجیح می‌دهد.","User-Agent نام برنامه درخواست‌کننده را معرفی می‌کند.","method=\"GET\" مشخص می‌کند درخواست برای دریافت داده است.","get_method() متد درخواست را برمی‌گرداند.","full_url نشانی کامل درخواست را نشان می‌دهد.","get_header(\"Accept\") مقدار هدر Accept را می‌خواند."],"practice":"یک Request دیگر با متد GET بساز که هدر Accept آن text/plain باشد؛ سپس متد و مقدار هدر را چاپ کن."},
{"id":154,"cat":"API","title":"دریافت پاسخ JSON از یک API محلی با HTTP GET","level":"حرفه‌ای","goal":"تمرین چرخه واقعی درخواست و پاسخ HTTP با یک سرور محلی آزمایشی؛ به اینترنت و نصب بسته اضافی نیاز ندارد.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import urlopen\n\nclass ApiHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        data = {\"message\": \"Hello from API\", \"count\": 3}\n        body = json.dumps(data).encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json; charset=utf-8\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), ApiHandler)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    url = f\"http://127.0.0.1:{server.server_port}/api/status\"\n    with urlopen(url) as response:\n        result = json.loads(response.read().decode(\"utf-8\"))\n        print(\"Status:\", response.status)\n        print(\"Message:\", result[\"message\"])\n        print(\"Count:\", result[\"count\"])\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: 200\nMessage: Hello from API\nCount: 3","lines":["import json ماژول تبدیل داده‌ها به JSON را وارد می‌کند.","BaseHTTPRequestHandler برای تعریف رفتار سرور هنگام دریافت درخواست HTTP استفاده می‌شود.","HTTPServer یک سرور HTTP ساده برای آزمایش محلی فراهم می‌کند.","Thread اجازه می‌دهد سرور در رشته‌ای جداگانه اجرا شود تا برنامه بتواند هم‌زمان درخواست ارسال کند.","urlopen برای فرستادن درخواست و خواندن پاسخ HTTP استفاده می‌شود.","کلاس ApiHandler رفتار endpoint آزمایشی را تعریف می‌کند.","متد do_GET هنگام دریافت درخواست GET اجرا می‌شود.","data دیکشنری پاسخ نمونه API است.","json.dumps(data) دیکشنری را به متن JSON تبدیل می‌کند و encode آن را به بایت UTF-8 تبدیل می‌کند؛ پاسخ HTTP بدنه بایتی می‌خواهد.","send_response(200) کد موفقیت HTTP را تنظیم می‌کند.","send_header نوع محتوای پاسخ و طول بدنه را در هدرها قرار می‌دهد.","end_headers پایان هدرها را اعلام می‌کند.","wfile.write(body) بدنه JSON را برای درخواست‌کننده می‌فرستد.","log_message خروجی ثبت درخواست پیش‌فرض سرور را خاموش می‌کند تا خروجی تمرین مرتب بماند.","HTTPServer با آدرس 127.0.0.1 فقط روی همین رایانه در دسترس است؛ عدد پورت صفر یعنی سیستم یک پورت آزاد انتخاب کند.","Thread سرور را در پس‌زمینه اجرا می‌کند و start آن را آغاز می‌کند.","try بخش ارسال درخواست را اجرا می‌کند.","server.server_port شماره پورتی را می‌دهد که سیستم انتخاب کرده است.","urlopen درخواست GET را به endpoint محلی می‌فرستد؛ هیچ اینترنتی استفاده نمی‌شود.","response.read() بدنه پاسخ را می‌خواند و decode آن را از بایت به متن تبدیل می‌کند.","json.loads متن پاسخ را به دیکشنری پایتون تبدیل می‌کند.","response.status کد وضعیت HTTP را نشان می‌دهد؛ 200 یعنی درخواست موفق بوده است.","finally حتی اگر هنگام درخواست خطایی رخ دهد، اجرا می‌شود.","shutdown سرور را متوقف می‌کند، server_close منبع شبکه را می‌بندد و join منتظر پایان رشته سرور می‌ماند."],"practice":"در پاسخ سرور یک کلید جدید به نام version با مقدار 1 اضافه کن و پس از دریافت پاسخ، مقدار آن را چاپ کن."},
{"id":155,"cat":"API","title":"ارسال داده JSON به API محلی با HTTP POST","level":"حرفه‌ای","goal":"یادگیری ارسال اطلاعات با POST، تنظیم Content-Type و خواندن پاسخ سرور؛ تمام ارتباط فقط روی رایانه خودتان انجام می‌شود.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import Request, urlopen\n\nclass ApiHandler(BaseHTTPRequestHandler):\n    def do_POST(self):\n        size = int(self.headers.get(\"Content-Length\", 0))\n        body = self.rfile.read(size)\n        received = json.loads(body.decode(\"utf-8\"))\n        result = {\"saved\": True, \"name\": received[\"name\"]}\n        response_body = json.dumps(result).encode(\"utf-8\")\n        self.send_response(201)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(response_body)))\n        self.end_headers()\n        self.wfile.write(response_body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), ApiHandler)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    payload = json.dumps({\"name\": \"Sara\"}).encode(\"utf-8\")\n    request = Request(\n        f\"http://127.0.0.1:{server.server_port}/api/users\",\n        data=payload,\n        headers={\"Content-Type\": \"application/json\"},\n        method=\"POST\"\n    )\n    with urlopen(request) as response:\n        result = json.loads(response.read().decode(\"utf-8\"))\n        print(\"Status:\", response.status)\n        print(\"Saved:\", result[\"saved\"])\n        print(\"Name:\", result[\"name\"])\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: 201\nSaved: True\nName: Sara","lines":["json برای تبدیل داده پایتون به JSON و بازگرداندن پاسخ استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه‌ای برای نوشتن handler سرور HTTP است.","HTTPServer سرور محلی آزمایشی را ایجاد می‌کند.","Thread اجرای سرور را از اجرای اصلی برنامه جدا می‌کند.","Request برای ساخت درخواست POST و urlopen برای ارسال آن استفاده می‌شوند.","کلاس ApiHandler رفتار endpoint دریافت اطلاعات را تعریف می‌کند.","do_POST هنگام دریافت درخواست POST فراخوانی می‌شود.","self.headers هدرهای درخواست را نگه می‌دارد.","Content-Length تعداد بایت‌های بدنه درخواست را مشخص می‌کند؛ int مقدار آن را به عدد تبدیل می‌کند.","self.rfile.read(size) دقیقاً به اندازه بدنه درخواست داده می‌خواند.","decode(\"utf-8\") بایت‌ها را به متن تبدیل می‌کند و json.loads متن JSON را به دیکشنری تبدیل می‌کند.","result پاسخ تأیید سرور را می‌سازد و نام دریافتی را در آن قرار می‌دهد.","json.dumps و encode پاسخ را به بایت JSON تبدیل می‌کنند.","send_response(201) کد HTTP 201 Created را تنظیم می‌کند؛ یعنی منبعی ایجاد شده است.","هدر Content-Type نوع پاسخ را JSON اعلام می‌کند و Content-Length اندازه آن را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه پاسخ را ارسال می‌کند.","log_message ثبت پیام‌های سرور را برای خروجی تمیز تمرین خاموش می‌کند.","سرور روی 127.0.0.1 و یک پورت آزاد اجرا می‌شود؛ این endpoint از شبکه عمومی قابل دسترسی نیست.","رشته جداگانه سرور را اجرا می‌کند تا برنامه بتواند درخواست بفرستد.","payload داده کاربر را به JSON تبدیل و به بایت UTF-8 تبدیل می‌کند.","Request با data=payload بدنه درخواست را تعیین می‌کند؛ وجود data باعث ارسال بدنه می‌شود.","هدر Content-Type اعلام می‌کند که بدنه درخواست JSON است.","method=\"POST\" نوع درخواست را برای ارسال داده مشخص می‌کند.","urlopen درخواست را به سرور محلی می‌فرستد و پاسخ را دریافت می‌کند.","پاسخ JSON خوانده و به دیکشنری پایتون تبدیل می‌شود.","response.status باید 201 باشد؛ این کد نشان‌دهنده ایجاد موفق داده است.","finally سرور را خاموش می‌کند، سوکت را می‌بندد و پایان رشته را انتظار می‌کشد."],"practice":"فیلد age با مقدار 18 را به payload اضافه کن؛ در handler نیز آن را از received بخوان و در پاسخ برگردان."},
{"id":156,"cat":"API","title":"مدیریت خطاهای درخواست HTTP با HTTPError و URLError","level":"حرفه‌ای","goal":"آشنایی با دو خطای رایج هنگام ارتباط HTTP و نوشتن برنامه‌ای که به‌جای متوقف‌شدن، خطا را کنترل کند. مثال از سرور محلی استفاده می‌کند.","code":"from http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.error import HTTPError, URLError\nfrom urllib.request import urlopen\n\nclass ErrorHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        if self.path == \"/missing\":\n            self.send_error(404, \"Item not found\")\n        else:\n            self.send_response(200)\n            self.end_headers()\n            self.wfile.write(b\"OK\")\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), ErrorHandler)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    url = f\"http://127.0.0.1:{server.server_port}/missing\"\n    try:\n        with urlopen(url) as response:\n            print(\"Status:\", response.status)\n    except HTTPError as error:\n        print(\"HTTP error:\", error.code)\n        print(\"Reason:\", error.reason)\n    except URLError as error:\n        print(\"Connection error:\", error.reason)\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"HTTP error: 404\nReason: Item not found","lines":["BaseHTTPRequestHandler برای تعریف رفتار سرور هنگام دریافت درخواست استفاده می‌شود.","HTTPServer یک سرور HTTP محلی می‌سازد.","Thread اجازه می‌دهد سرور در پس‌زمینه اجرا شود.","HTTPError خطاهایی مانند پاسخ 404 یا 500 را نمایش می‌دهد.","URLError خطاهای ارتباطی مانند در دسترس نبودن سرور را پوشش می‌دهد.","urlopen درخواست HTTP را ارسال می‌کند.","کلاس ErrorHandler رفتار endpoint را مشخص می‌کند.","do_GET هنگام دریافت درخواست GET اجرا می‌شود.","self.path مسیر درخواست‌شده را نشان می‌دهد.","اگر مسیر /missing باشد، send_error پاسخ خطای 404 می‌سازد.","در مسیرهای دیگر، send_response(200) پاسخ موفق را تنظیم می‌کند.","end_headers پایان هدرها را اعلام می‌کند.","wfile.write بایت‌های OK را به درخواست‌کننده می‌فرستد.","log_message پیام‌های ثبت پیش‌فرض را خاموش می‌کند تا خروجی تمرین مرتب باشد.","سرور روی 127.0.0.1 و یک پورت آزاد اجرا می‌شود؛ ارتباط فقط محلی است.","رشته سرور آغاز می‌شود.","try بیرونی تضمین می‌کند سرور در پایان بسته شود.","url نشانی endpoint آزمایشی است که عمداً پاسخ 404 می‌دهد.","try داخلی تلاش می‌کند درخواست را ارسال کند.","اگر پاسخ موفق باشد، status کد HTTP را نشان می‌دهد.","HTTPError هنگام دریافت پاسخ HTTP ناموفق مانند 404 گرفته می‌شود.","error.code شماره وضعیت و error.reason توضیح وضعیت را نگه می‌دارند.","URLError خطای ارتباطی را می‌گیرد؛ این خطا با پاسخ HTTP مانند 404 تفاوت دارد.","finally سرور را خاموش می‌کند، اتصال را می‌بندد و پایان رشته را انتظار می‌کشد."],"practice":"مسیر /missing را به /ok تغییر بده و بررسی کن پاسخ موفق چه کدی دارد؛ سپس یک مسیر دیگر با پاسخ 403 بساز."},
{"id":157,"cat":"API","title":"بررسی کد وضعیت و هدرهای پاسخ HTTP","level":"متوسط","goal":"خواندن status code و هدرهای پاسخ و تشخیص موفقیت درخواست بر اساس بازه کدهای HTTP؛ با سرور محلی و بدون اینترنت.","code":"from http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import urlopen\n\nclass StatusHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"text/plain; charset=utf-8\")\n        self.send_header(\"X-App-Version\", \"1.0\")\n        self.end_headers()\n        self.wfile.write(\"Service is ready\".encode(\"utf-8\"))\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), StatusHandler)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    url = f\"http://127.0.0.1:{server.server_port}/status\"\n    with urlopen(url) as response:\n        status = response.status\n        print(\"Status code:\", status)\n        print(\"Content type:\", response.headers.get(\"Content-Type\"))\n        print(\"App version:\", response.headers.get(\"X-App-Version\"))\n        print(\"Successful:\", 200 <= status < 300)\n        print(\"Body:\", response.read().decode(\"utf-8\"))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status code: 200\nContent type: text/plain; charset=utf-8\nApp version: 1.0\nSuccessful: True\nBody: Service is ready","lines":["BaseHTTPRequestHandler کلاس پایه برای تعریف پاسخ‌های سرور است.","HTTPServer سرور آزمایشی محلی را ایجاد می‌کند.","Thread اجرای سرور را در رشته جداگانه ممکن می‌کند.","urlopen برای ارسال درخواست HTTP استفاده می‌شود.","StatusHandler رفتار مسیر آزمایشی را تعریف می‌کند.","do_GET هنگام دریافت درخواست GET اجرا می‌شود.","send_response(200) وضعیت موفق را تعیین می‌کند.","Content-Type نوع بدنه پاسخ و رمزگذاری متن را معرفی می‌کند.","X-App-Version یک هدر سفارشی نمونه است؛ برنامه‌ها می‌توانند هدرهای مشخص خود را داشته باشند.","end_headers پایان بخش هدرها را اعلام می‌کند.","encode(\"utf-8\") متن را به بایت تبدیل می‌کند تا در بدنه پاسخ HTTP نوشته شود.","log_message خروجی ثبت پیش‌فرض را خاموش می‌کند.","سرور فقط روی رایانه محلی اجرا می‌شود و پورت آزاد به‌طور خودکار انتخاب می‌شود.","رشته سرور را اجرا می‌کند.","try و finally تضمین می‌کنند سرور پس از تمرین بسته شود.","نشانی endpoint محلی ساخته می‌شود.","urlopen درخواست GET را ارسال می‌کند.","response.status کد وضعیت HTTP پاسخ را می‌خواند.","response.headers مجموعه هدرهای پاسخ است.","headers.get مقدار هدر Content-Type را می‌خواند.","هدر سفارشی X-App-Version نیز با get خوانده می‌شود.","بازه 200 تا 299 معمولاً نشان‌دهنده موفقیت درخواست است.","response.read بدنه پاسخ را می‌خواند و decode آن را به متن تبدیل می‌کند.","finally سرور و رشته پس‌زمینه را به‌شکل منظم متوقف می‌کند."],"practice":"در سرور یک هدر X-Environment با مقدار development اضافه کن و در سمت درخواست‌کننده آن را چاپ کن."},
{"id":158,"cat":"API","title":"تبدیل پاسخ JSON API به فهرست و پردازش رکوردها","level":"متوسط","goal":"تمرین پردازش پاسخ JSON که شامل آرایه‌ای از رکوردهاست؛ داده‌ها به‌صورت محلی شبیه‌سازی شده‌اند و به اینترنت نیاز نیست.","code":"import json\n\nresponse_text = '''\n{\n    \"items\": [\n        {\"id\": 1, \"name\": \"Book\", \"price\": 12.5},\n        {\"id\": 2, \"name\": \"Pen\", \"price\": 2.0},\n        {\"id\": 3, \"name\": \"Notebook\", \"price\": 5.0}\n    ],\n    \"total\": 3\n}\n'''\n\nresult = json.loads(response_text)\nitems = result[\"items\"]\n\nprint(\"Total:\", result[\"total\"])\nfor item in items:\n    print(item[\"id\"], item[\"name\"], item[\"price\"])\n\ntotal_price = sum(item[\"price\"] for item in items)\nprint(\"Total price:\", total_price)","output":"Total: 3\n1 Book 12.5\n2 Pen 2.0\n3 Notebook 5.0\nTotal price: 19.5","lines":["import json ماژول استاندارد پردازش JSON را وارد می‌کند.","response_text یک رشته چندخطی است که شکل نمونه پاسخ یک API را دارد.","در JSON، items یک آرایه از اشیای محصول است.","هر شیء محصول id و name و price دارد.","total تعداد کل رکوردها را نشان می‌دهد.","json.loads متن JSON را به دیکشنری و فهرست‌های پایتون تبدیل می‌کند.","result[\"items\"] فهرست محصولات را جدا می‌کند.","result[\"total\"] تعداد گزارش‌شده در پاسخ را چاپ می‌کند.","for item in items روی هر محصول به‌ترتیب حرکت می‌کند.","item[\"id\"] شناسه محصول را می‌خواند.","item[\"name\"] نام محصول را می‌خواند.","item[\"price\"] قیمت محصول را می‌خواند.","sum مجموع مقادیر تولیدشده توسط عبارت مولد را محاسبه می‌کند.","عبارت item[\"price\"] for item in items قیمت هر محصول را یکی‌یکی فراهم می‌کند.","total_price مجموع قیمت‌های سه محصول را نگه می‌دارد."],"practice":"فقط محصولاتی را چاپ کن که price آن‌ها بیشتر از 4 باشد؛ سپس تعداد این محصولات را با len محاسبه کن."},
{"id":159,"cat":"API","title":"ساخت تابع عمومی برای ارسال درخواست GET و خواندن JSON","level":"حرفه‌ای","goal":"جلوگیری از تکرار کد با ساخت تابعی قابل استفاده مجدد برای درخواست GET، خواندن پاسخ و تبدیل JSON؛ با endpoint محلی.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import urlopen\n\nclass DataHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        body = json.dumps({\"status\": \"ok\", \"users\": 4}).encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\ndef get_json(url):\n    with urlopen(url, timeout=5) as response:\n        if not 200 <= response.status < 300:\n            raise ValueError(\"Request was not successful\")\n        text = response.read().decode(\"utf-8\")\n        return json.loads(text)\n\nserver = HTTPServer((\"127.0.0.1\", 0), DataHandler)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    endpoint = f\"http://127.0.0.1:{server.server_port}/api/info\"\n    data = get_json(endpoint)\n    print(\"Status:\", data[\"status\"])\n    print(\"Users:\", data[\"users\"])\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: ok\nUsers: 4","lines":["json برای ساخت و خواندن داده JSON استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه handler سرور HTTP است.","HTTPServer سرور HTTP محلی را فراهم می‌کند.","Thread سرور را در پس‌زمینه اجرا می‌کند.","urlopen درخواست HTTP را ارسال می‌کند.","DataHandler پاسخ endpoint را تعریف می‌کند.","do_GET هنگام درخواست GET اجرا می‌شود.","json.dumps دیکشنری پاسخ را به متن JSON تبدیل می‌کند و encode آن را به بایت تبدیل می‌کند.","send_response(200) کد موفق HTTP را تعیین می‌کند.","Content-Type نوع پاسخ را JSON معرفی می‌کند.","Content-Length اندازه بدنه را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را می‌فرستد.","log_message پیام‌های پیش‌فرض سرور را خاموش می‌کند.","def get_json(url) تابعی تعریف می‌کند که نشانی API را به‌عنوان ورودی می‌گیرد.","with urlopen(url, timeout=5) as response درخواست را با حداکثر زمان انتظار پنج ثانیه می‌فرستد و منبع پاسخ را به‌شکل امن مدیریت می‌کند.","شرط وضعیت بررسی می‌کند کد پاسخ در بازه موفقیت 200 تا 299 باشد؛ در غیر این صورت ValueError ایجاد می‌شود.","response.read بدنه پاسخ را به بایت می‌خواند و decode آن را به متن UTF-8 تبدیل می‌کند.","json.loads متن را به ساختار داده پایتون تبدیل می‌کند و return نتیجه را به فراخواننده برمی‌گرداند.","سرور روی آدرس محلی و پورت آزاد ساخته می‌شود.","رشته سرور آغاز می‌شود.","endpoint نشانی API محلی است.","get_json درخواست را ارسال و داده JSON را به‌صورت دیکشنری برمی‌گرداند.","دو مقدار status و users از پاسخ خوانده و چاپ می‌شوند.","finally سرور را خاموش و منابع آن را آزاد می‌کند."],"practice":"تابع get_json را طوری گسترش بده که یک پارامتر timeout نیز دریافت کند؛ مقدار پیش‌فرض آن 3 ثانیه باشد."},
{"id":160,"cat":"API","title":"ساخت API محلی با چند مسیر و پاسخ متفاوت","level":"حرفه‌ای","goal":"درک مفهوم route یا مسیر و طراحی چند endpoint در یک سرور کوچک؛ این تمرین فقط روی localhost اجرا می‌شود.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import urlopen\n\nclass MiniApi(BaseHTTPRequestHandler):\n    def send_json(self, data, status=200):\n        body = json.dumps(data).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/api/hello\":\n            self.send_json({\"message\": \"Hello\"})\n        elif self.path == \"/api/users\":\n            self.send_json({\"users\": [\"Sara\", \"Ali\"]})\n        else:\n            self.send_json({\"error\": \"Route not found\"}, 404)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), MiniApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    for path in (\"/api/hello\", \"/api/users\", \"/unknown\"):\n        url = f\"http://127.0.0.1:{server.server_port}{path}\"\n        try:\n            with urlopen(url) as response:\n                data = json.loads(response.read().decode(\"utf-8\"))\n                print(path, response.status, data)\n        except Exception as error:\n            print(path, type(error).__name__)\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"/api/hello 200 {'message': 'Hello'}\n/api/users 200 {'users': ['Sara', 'Ali']}\n/unknown HTTPError","lines":["json ماژول استاندارد کار با قالب JSON است.","BaseHTTPRequestHandler برای تعریف handler سرور استفاده می‌شود.","HTTPServer سرور محلی را اجرا می‌کند.","Thread سرور را در رشته‌ای جداگانه اجرا می‌کند.","urlopen برای ارسال درخواست به endpointها به‌کار می‌رود.","کلاس MiniApi مجموعه مسیرهای API آزمایشی را تعریف می‌کند.","send_json یک متد کمکی است تا ساخت پاسخ JSON در مسیرهای مختلف تکرار نشود.","پارامتر data داده‌ای است که باید به JSON تبدیل و ارسال شود.","status=200 مقدار پیش‌فرض کد پاسخ است؛ مسیر ناموجود می‌تواند 404 بفرستد.","json.dumps داده را به متن JSON تبدیل می‌کند و encode آن را به بایت تبدیل می‌کند.","send_response کد وضعیت HTTP را تنظیم می‌کند.","Content-Type نوع پاسخ را JSON اعلام می‌کند.","Content-Length اندازه بدنه را تعیین می‌کند.","end_headers پایان هدرها را مشخص می‌کند و wfile.write بدنه را ارسال می‌کند.","do_GET هنگام درخواست GET اجرا می‌شود.","self.path مسیر درخواست‌شده را مشخص می‌کند.","اگر مسیر /api/hello باشد، پاسخ پیام Hello ارسال می‌شود.","اگر مسیر /api/users باشد، پاسخ فهرست کاربران ارسال می‌شود.","برای هر مسیر دیگر پاسخ خطای 404 ساخته می‌شود.","log_message خروجی ثبت پیش‌فرض را خاموش می‌کند.","سرور روی localhost و پورت آزاد ایجاد می‌شود.","Thread سرور را شروع می‌کند.","حلقه for سه مسیر را یکی‌یکی آزمایش می‌کند.","نشانی هر مسیر با آدرس و پورت سرور ساخته می‌شود.","urlopen درخواست را می‌فرستد؛ پاسخ 404 در urllib به شکل HTTPError مطرح می‌شود.","در پاسخ موفق، بدنه خوانده و از JSON به دیکشنری تبدیل می‌شود.","path و status و data چاپ می‌شوند تا نتیجه هر مسیر دیده شود.","except خطای مسیر ناموجود را می‌گیرد و نام نوع خطا را چاپ می‌کند.","finally سرور را خاموش می‌کند و منابع را می‌بندد."],"practice":"مسیر /api/about اضافه کن که پاسخ شامل نام برنامه و نسخه آن باشد؛ سپس آن مسیر را در حلقه آزمایش کن."},
{"id":161,"cat":"API","title":"ارسال درخواست GET با پارامترهای سفارشی","level":"حرفه‌ای","goal":"ساخت endpoint محلی که پارامترهای query string را دریافت و بررسی می‌کند؛ تمرین دریافت ورودی از URL بدون اینترنت.","code":"from http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.parse import urlparse, parse_qs\nfrom urllib.request import urlopen\n\nclass SearchHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        parsed = urlparse(self.path)\n        params = parse_qs(parsed.query)\n        term = params.get(\"q\", [\"\"])[0]\n        page = params.get(\"page\", [\"1\"])[0]\n        body = f\"Search={term}; Page={page}\".encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"text/plain; charset=utf-8\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), SearchHandler)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    url = f\"http://127.0.0.1:{server.server_port}/search?q=python&page=2\"\n    with urlopen(url) as response:\n        print(response.read().decode(\"utf-8\"))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Search=python; Page=2","lines":["BaseHTTPRequestHandler برای تعریف رفتار سرور هنگام دریافت درخواست استفاده می‌شود.","HTTPServer سرور HTTP محلی را اجرا می‌کند.","Thread امکان اجرای سرور در پس‌زمینه را فراهم می‌کند.","urlparse و parse_qs برای جداکردن مسیر و پارامترهای query string استفاده می‌شوند.","urlopen درخواست GET را ارسال می‌کند.","SearchHandler handler مسیر جست‌وجو را تعریف می‌کند.","do_GET هنگام دریافت درخواست GET اجرا می‌شود.","self.path مسیر و query string دریافت‌شده را در خود دارد.","urlparse مسیر را به اجزای جداگانه تقسیم می‌کند.","parsed.query فقط قسمت بعد از علامت ? را برمی‌گرداند.","parse_qs پارامترهای query string را به دیکشنری تبدیل می‌کند؛ مقدار هر کلید معمولاً یک فهرست است.","params.get(\"q\", [\"\"])[0] مقدار نخست پارامتر q را می‌گیرد و اگر وجود نداشته باشد رشته خالی می‌دهد.","پارامتر page نیز به همین روش خوانده می‌شود و مقدار پیش‌فرض آن 1 است.","f-string مقدارهای دریافت‌شده را در متن پاسخ قرار می‌دهد.","encode متن را به بایت UTF-8 تبدیل می‌کند.","send_response(200) وضعیت موفق را تعیین می‌کند.","هدر Content-Type نوع متن پاسخ را مشخص می‌کند.","Content-Length اندازه بدنه پاسخ را تعیین می‌کند.","end_headers پایان هدرها را اعلام می‌کند.","wfile.write بدنه پاسخ را می‌فرستد.","log_message خروجی ثبت پیش‌فرض را خاموش می‌کند.","سرور فقط روی 127.0.0.1 اجرا می‌شود و پورت آزاد دریافت می‌کند.","Thread سرور را شروع می‌کند.","URL شامل دو پارامتر q و page است.","urlopen درخواست را می‌فرستد و response.read بدنه پاسخ را می‌خواند.","decode بایت‌های پاسخ را به متن تبدیل می‌کند.","finally سرور را خاموش و منابع آن را آزاد می‌کند."],"practice":"پارامتر sort را به URL اضافه کن؛ آن را در سرور بخوان و در متن پاسخ نمایش بده."},
{"id":162,"cat":"API","title":"خواندن داده‌های JSON تو‌در‌تو از پاسخ API","level":"متوسط","goal":"دسترسی به اشیای تو‌در‌تو و آرایه‌های داخل پاسخ JSON؛ داده نمونه به‌صورت محلی قرار دارد.","code":"import json\n\nresponse_text = '''\n{\n    \"user\": {\n        \"id\": 7,\n        \"profile\": {\n            \"name\": \"Mina\",\n            \"city\": \"Herat\"\n        }\n    },\n    \"roles\": [\"student\", \"reader\"]\n}\n'''\n\ndata = json.loads(response_text)\n\nprint(\"ID:\", data[\"user\"][\"id\"])\nprint(\"Name:\", data[\"user\"][\"profile\"][\"name\"])\nprint(\"City:\", data[\"user\"][\"profile\"][\"city\"])\nprint(\"First role:\", data[\"roles\"][0])","output":"ID: 7\nName: Mina\nCity: Herat\nFirst role: student","lines":["import json ماژول استاندارد پردازش JSON را وارد می‌کند.","response_text یک رشته چندخطی شامل یک نمونه پاسخ API است.","user یک شیء JSON تو‌در‌تو است که اطلاعات کاربر را نگه می‌دارد.","profile درون user قرار گرفته و مشخصات تکمیلی را نگه می‌دارد.","roles یک آرایه از نقش‌های کاربر است.","json.loads متن JSON را به دیکشنری‌ها و فهرست‌های پایتون تبدیل می‌کند.","data[\"user\"][\"id\"] ابتدا کلید user و سپس id را می‌خواند.","data[\"user\"][\"profile\"][\"name\"] برای رسیدن به نام، دو سطح تو‌در‌تو را طی می‌کند.","دسترسی به city نیز از داخل profile انجام می‌شود.","data[\"roles\"][0] اولین عضو فهرست نقش‌ها را می‌خواند؛ شماره‌گذاری فهرست از صفر آغاز می‌شود."],"practice":"کلید email را به profile اضافه کن و مقدار آن را از ساختار تو‌در‌تو چاپ کن؛ سپس نقش دوم را نمایش بده."},
{"id":163,"cat":"API","title":"ساخت API محلی برای مدیریت فهرست کاربران","level":"حرفه‌ای","goal":"ساخت endpointهای ساده برای نمایش فهرست کاربران و نمایش یک کاربر با شناسه؛ اطلاعات در حافظه برنامه نگهداری می‌شود.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.parse import urlparse\nfrom urllib.request import urlopen\n\nusers = [\n    {\"id\": 1, \"name\": \"Sara\"},\n    {\"id\": 2, \"name\": \"Ali\"}\n]\n\nclass UserApi(BaseHTTPRequestHandler):\n    def send_json(self, data, status=200):\n        body = json.dumps(data).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        path = urlparse(self.path).path\n        if path == \"/api/users\":\n            self.send_json({\"items\": users})\n        elif path.startswith(\"/api/users/\"):\n            user_id = path.rsplit(\"/\", 1)[-1]\n            found = next((u for u in users if str(u[\"id\"]) == user_id), None)\n            if found:\n                self.send_json(found)\n            else:\n                self.send_json({\"error\": \"User not found\"}, 404)\n        else:\n            self.send_json({\"error\": \"Route not found\"}, 404)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), UserApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    for path in (\"/api/users\", \"/api/users/2\"):\n        with urlopen(f\"http://127.0.0.1:{server.server_port}{path}\") as response:\n            print(json.loads(response.read().decode(\"utf-8\")))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"{'items': [{'id': 1, 'name': 'Sara'}, {'id': 2, 'name': 'Ali'}]}\n{'id': 2, 'name': 'Ali'}","lines":["json برای تبدیل داده‌ها به JSON استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه handler سرور است.","HTTPServer سرور HTTP محلی را ایجاد می‌کند.","Thread امکان اجرای سرور در پس‌زمینه را می‌دهد.","urlparse مسیر را از query string جدا می‌کند.","urlopen درخواست‌های GET را ارسال می‌کند.","users فهرست کاربران نمونه است که در حافظه پایتون نگهداری می‌شود.","هر کاربر یک دیکشنری با id و name است.","کلاس UserApi مسیرهای API کاربران را تعریف می‌کند.","send_json متد کمکی برای ساخت پاسخ JSON است.","json.dumps داده را به متن JSON تبدیل می‌کند و encode آن را به بایت تبدیل می‌کند.","send_response کد وضعیت را تنظیم می‌کند.","هدر Content-Type نوع داده پاسخ را JSON اعلام می‌کند.","Content-Length طول بدنه پاسخ را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را ارسال می‌کند.","do_GET هنگام درخواست GET اجرا می‌شود.","urlparse(self.path).path مسیر را بدون query string استخراج می‌کند.","اگر مسیر /api/users باشد، فهرست همه کاربران در کلید items فرستاده می‌شود.","startswith بررسی می‌کند که مسیر با پیشوند شناسه کاربر آغاز شده باشد.","rsplit(\"/\", 1) مسیر را از آخرین علامت / جدا می‌کند تا شناسه به‌دست آید.","next با یک عبارت مولد اولین کاربری را پیدا می‌کند که شناسه‌اش با متن مسیر برابر باشد؛ اگر پیدا نشود None می‌دهد.","اگر کاربر پیدا شود، پاسخ همان کاربر ارسال می‌شود.","اگر شناسه وجود نداشته باشد، پاسخ 404 ساخته می‌شود.","مسیرهای ناشناخته نیز پاسخ 404 می‌گیرند.","log_message خروجی ثبت پیش‌فرض را خاموش می‌کند.","سرور روی localhost و پورت آزاد ایجاد می‌شود.","Thread سرور را آغاز می‌کند.","حلقه دو endpoint را آزمایش می‌کند.","urlopen درخواست را می‌فرستد و json.loads پاسخ را به دیکشنری تبدیل می‌کند.","finally سرور را خاموش و منابع را آزاد می‌کند."],"practice":"کاربر سوم را به users اضافه کن و endpoint /api/users/3 را آزمایش کن؛ سپس شناسه‌ای ناموجود را امتحان کن و خطای HTTPError را مدیریت کن."},
{"id":164,"cat":"API","title":"اعتبارسنجی داده‌های دریافتی در API","level":"حرفه‌ای","goal":"بررسی نوع و محتوای داده‌های JSON پیش از پذیرفتن آن‌ها؛ استفاده از تابع اعتبارسنجی مستقل و پاسخ خطای مناسب در API محلی.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import Request, urlopen\nfrom urllib.error import HTTPError\n\ndef validate_user(data):\n    if not isinstance(data, dict):\n        return False, \"Body must be an object\"\n    name = data.get(\"name\")\n    age = data.get(\"age\")\n    if not isinstance(name, str) or not name.strip():\n        return False, \"Name is required\"\n    if not isinstance(age, int) or isinstance(age, bool) or not 1 <= age <= 120:\n        return False, \"Age must be an integer from 1 to 120\"\n    return True, \"Valid\"\n\nclass ValidateApi(BaseHTTPRequestHandler):\n    def send_json(self, data, status):\n        body = json.dumps(data).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_POST(self):\n        size = int(self.headers.get(\"Content-Length\", 0))\n        try:\n            data = json.loads(self.rfile.read(size).decode(\"utf-8\"))\n        except (json.JSONDecodeError, UnicodeDecodeError):\n            self.send_json({\"error\": \"Invalid JSON\"}, 400)\n            return\n        valid, message = validate_user(data)\n        if not valid:\n            self.send_json({\"error\": message}, 400)\n            return\n        self.send_json({\"accepted\": True, \"name\": data[\"name\"]}, 201)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), ValidateApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    payload = json.dumps({\"name\": \"Mina\", \"age\": 19}).encode(\"utf-8\")\n    request = Request(f\"http://127.0.0.1:{server.server_port}/users\", data=payload,\n                      headers={\"Content-Type\": \"application/json\"}, method=\"POST\")\n    with urlopen(request) as response:\n        print(\"Status:\", response.status)\n        print(\"Result:\", json.loads(response.read().decode(\"utf-8\")))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: 201\nResult: {'accepted': True, 'name': 'Mina'}","lines":["json ماژول پردازش داده JSON است.","BaseHTTPRequestHandler برای ساخت handler سرور HTTP استفاده می‌شود.","HTTPServer سرور محلی را اجرا می‌کند.","Thread اجرای سرور را در پس‌زمینه قرار می‌دهد.","Request و urlopen برای ساخت و ارسال درخواست HTTP هستند.","HTTPError برای مدیریت پاسخ‌های ناموفق در سمت درخواست‌کننده وارد شده است.","validate_user تابع مستقلی برای بررسی داده‌های ورودی است.","isinstance(data, dict) بررسی می‌کند که بدنه دریافتی یک دیکشنری باشد.","data.get(\"name\") مقدار نام را بدون ایجاد خطای KeyError می‌خواند.","data.get(\"age\") مقدار سن را می‌خواند.","نام باید رشته و پس از حذف فاصله‌ها غیرخالی باشد.","سن باید عدد صحیح باشد؛ شرط دوم bool را جداگانه رد می‌کند چون bool در پایتون زیرنوع int است.","بازه سن پذیرفته‌شده در این مثال 1 تا 120 است.","اگر بررسی‌ها ناموفق باشند، تابع False و پیام خطا را برمی‌گرداند.","اگر همه بررسی‌ها موفق باشند، تابع True و پیام Valid را برمی‌گرداند.","ValidateApi رفتار endpoint دریافت کاربر را تعریف می‌کند.","send_json داده پاسخ را به JSON تبدیل و با کد وضعیت مشخص ارسال می‌کند.","do_POST هنگام درخواست POST اجرا می‌شود.","Content-Length اندازه بدنه درخواست را مشخص می‌کند.","try تلاش می‌کند بدنه را بخواند، به متن تبدیل کند و JSON را تجزیه کند.","JSONDecodeError برای متن JSON نامعتبر و UnicodeDecodeError برای داده‌ای که UTF-8 معتبر نیست گرفته می‌شود.","در صورت JSON نامعتبر، پاسخ 400 ارسال و return اجرای متد را متوقف می‌کند.","validate_user داده را بررسی می‌کند و دو مقدار اعتبار و پیام برمی‌گرداند.","اگر داده معتبر نباشد، پاسخ 400 با پیام خطا ارسال می‌شود.","در صورت معتبر بودن، پاسخ 201 همراه با نام پذیرفته‌شده ارسال می‌شود.","log_message خروجی ثبت پیش‌فرض را خاموش می‌کند.","سرور فقط روی localhost و پورت آزاد اجرا می‌شود.","payload یک دیکشنری نمونه را به JSON و سپس بایت تبدیل می‌کند.","Request بدنه JSON را با متد POST و هدر Content-Type ارسال می‌کند.","urlopen درخواست را به سرور محلی می‌فرستد.","response.status کد 201 را نشان می‌دهد و بدنه پاسخ به دیکشنری تبدیل می‌شود.","finally سرور را متوقف و منابع را آزاد می‌کند."],"practice":"برای داده کاربر شرط اضافه کن که نام حداکثر 40 نویسه باشد؛ سپس یک درخواست با نام خالی و یک درخواست معتبر آزمایش کن."},
{"id":165,"cat":"API","title":"ساخت قالب استاندارد پاسخ موفق و خطای API","level":"حرفه‌ای","goal":"یکسان‌سازی شکل پاسخ‌های API با کلیدهای success، data و error تا مصرف‌کننده همیشه ساختار قابل پیش‌بینی دریافت کند.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import urlopen\nfrom urllib.error import HTTPError\n\ndef success_response(data):\n    return {\"success\": True, \"data\": data, \"error\": None}\n\ndef error_response(message):\n    return {\"success\": False, \"data\": None, \"error\": message}\n\nclass StandardApi(BaseHTTPRequestHandler):\n    def send_json(self, payload, status):\n        body = json.dumps(payload).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def do_GET(self):\n        if self.path == \"/api/info\":\n            self.send_json(success_response({\"name\": \"Demo API\"}), 200)\n        else:\n            self.send_json(error_response(\"Endpoint not found\"), 404)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), StandardApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    for path in (\"/api/info\", \"/wrong\"):\n        try:\n            with urlopen(f\"http://127.0.0.1:{server.server_port}{path}\") as response:\n                result = json.loads(response.read().decode(\"utf-8\"))\n                print(\"HTTP:\", response.status, \"Success:\", result[\"success\"])\n        except HTTPError as error:\n            result = json.loads(error.read().decode(\"utf-8\"))\n            print(\"HTTP:\", error.code, \"Error:\", result[\"error\"])\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"HTTP: 200 Success: True\nHTTP: 404 Error: Endpoint not found","lines":["json ماژول تبدیل ساختارهای پایتون به JSON را فراهم می‌کند.","BaseHTTPRequestHandler کلاس پایه handler سرور است.","HTTPServer سرور محلی HTTP را ایجاد می‌کند.","Thread اجرای سرور را در رشته جداگانه انجام می‌دهد.","urlopen درخواست GET را ارسال می‌کند.","HTTPError پاسخ‌های HTTP ناموفق مانند 404 را در سمت درخواست‌کننده قابل مدیریت می‌کند.","success_response تابعی است که قالب ثابت پاسخ موفق را می‌سازد.","success برابر True اعلام می‌کند عملیات موفق بوده است.","data داده اصلی پاسخ را نگه می‌دارد.","error برابر None است چون خطایی رخ نداده است.","error_response قالب پاسخ خطا را می‌سازد.","در پاسخ خطا success برابر False است و data مقدار None دارد.","message توضیح خطا را در کلید error قرار می‌دهد.","StandardApi رفتار endpointها را تعریف می‌کند.","send_json داده را به JSON تبدیل می‌کند و با status مشخص می‌فرستد.","send_response کد وضعیت HTTP را تنظیم می‌کند.","هدر Content-Type نوع پاسخ را JSON اعلام می‌کند.","Content-Length طول بدنه پاسخ را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را می‌فرستد.","do_GET هنگام درخواست GET اجرا می‌شود.","اگر مسیر /api/info باشد، پاسخ موفق با اطلاعات نمونه ارسال می‌شود.","در مسیر دیگر پاسخ استاندارد خطا با وضعیت 404 ارسال می‌شود.","log_message ثبت پیش‌فرض درخواست‌ها را خاموش می‌کند.","سرور فقط روی آدرس محلی اجرا می‌شود و پورت آزاد دریافت می‌کند.","Thread سرور را آغاز می‌کند.","حلقه دو مسیر را یکی‌یکی آزمایش می‌کند.","در مسیر موفق، urlopen پاسخ را می‌خواند و json.loads آن را به دیکشنری تبدیل می‌کند.","کد وضعیت و مقدار success چاپ می‌شود.","اگر سرور 404 بدهد، urlopen یک HTTPError ایجاد می‌کند.","error.read بدنه پاسخ خطا را می‌خواند؛ پاسخ خطا نیز JSON استاندارد است.","کد 404 و متن کلید error چاپ می‌شوند.","finally سرور را متوقف و منابع را آزاد می‌کند."],"practice":"یک endpoint به نام /api/version اضافه کن که نسخه برنامه را در قالب success_response برگرداند؛ برای مسیر ناشناخته نیز پیام خطای متفاوتی بساز."},
{"id":166,"cat":"API","title":"افزودن کاربر جدید به API با درخواست POST","level":"حرفه‌ای","goal":"ساخت endpoint برای دریافت اطلاعات کاربر و افزودن آن به فهرست در حافظه؛ همراه با اعتبارسنجی ساده و پاسخ 201.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import Request, urlopen\n\nusers = []\nnext_id = 1\n\nclass UserApi(BaseHTTPRequestHandler):\n    def do_POST(self):\n        global next_id\n        size = int(self.headers.get(\"Content-Length\", 0))\n        try:\n            data = json.loads(self.rfile.read(size).decode(\"utf-8\"))\n        except (json.JSONDecodeError, UnicodeDecodeError):\n            self.send_error(400, \"Invalid JSON\")\n            return\n        name = data.get(\"name\") if isinstance(data, dict) else None\n        if not isinstance(name, str) or not name.strip():\n            self.send_error(400, \"Name is required\")\n            return\n        user = {\"id\": next_id, \"name\": name.strip()}\n        users.append(user)\n        next_id += 1\n        body = json.dumps(user).encode(\"utf-8\")\n        self.send_response(201)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), UserApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    payload = json.dumps({\"name\": \"Mina\"}).encode(\"utf-8\")\n    request = Request(f\"http://127.0.0.1:{server.server_port}/api/users\",\n                      data=payload, headers={\"Content-Type\": \"application/json\"},\n                      method=\"POST\")\n    with urlopen(request) as response:\n        print(\"Status:\", response.status)\n        print(\"Created:\", json.loads(response.read().decode(\"utf-8\")))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: 201\nCreated: {'id': 1, 'name': 'Mina'}","lines":["json برای تبدیل داده‌ها به قالب JSON استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه‌ای برای تعریف رفتار سرور HTTP است.","HTTPServer سرور محلی آزمایشی را می‌سازد.","Thread سرور را در پس‌زمینه اجرا می‌کند.","Request و urlopen برای ساخت و ارسال درخواست HTTP هستند.","users فهرست کاربران فعلی است؛ داده‌ها فقط تا زمان پایان برنامه در حافظه می‌مانند.","next_id شناسه بعدی کاربر را نگه می‌دارد.","کلاس UserApi رفتار endpoint را تعریف می‌کند.","do_POST هنگام دریافت درخواست POST اجرا می‌شود.","global next_id اعلام می‌کند که تابع مقدار سراسری next_id را تغییر خواهد داد.","Content-Length تعداد بایت‌های بدنه درخواست را مشخص می‌کند.","try تلاش می‌کند بدنه درخواست را بخواند و JSON را تجزیه کند.","JSONDecodeError و UnicodeDecodeError خطاهای متن JSON نامعتبر یا رمزگذاری نامعتبر را می‌گیرند.","اگر بدنه JSON نامعتبر باشد، پاسخ 400 ارسال می‌شود و return ادامه متد را متوقف می‌کند.","نام فقط وقتی پذیرفته می‌شود که بدنه یک دیکشنری باشد؛ در غیر این صورت None در نظر گرفته می‌شود.","نام باید رشته و پس از حذف فاصله‌ها غیرخالی باشد.","اگر نام معتبر نباشد، سرور پاسخ 400 می‌فرستد.","دیکشنری user با شناسه و نام تمیزشده ساخته می‌شود.","append کاربر جدید را به فهرست اضافه می‌کند.","next_id یک واحد افزایش می‌یابد تا شناسه بعدی تکراری نباشد.","json.dumps داده کاربر را به متن JSON تبدیل می‌کند و encode آن را به بایت تبدیل می‌کند.","send_response(201) اعلام می‌کند منبع جدید ساخته شده است.","هدر Content-Type نوع پاسخ را JSON اعلام می‌کند.","Content-Length طول بدنه را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را ارسال می‌کند.","log_message خروجی ثبت پیش‌فرض سرور را خاموش می‌کند.","سرور فقط روی 127.0.0.1 اجرا می‌شود و پورت آزاد دریافت می‌کند.","Thread اجرای سرور را آغاز می‌کند.","payload اطلاعات کاربر را به JSON و سپس بایت تبدیل می‌کند.","Request یک درخواست POST با بدنه و هدر JSON می‌سازد.","urlopen درخواست را به سرور محلی می‌فرستد.","response.status کد 201 را نمایش می‌دهد.","بدنه پاسخ خوانده و از JSON به دیکشنری پایتون تبدیل می‌شود.","finally سرور را خاموش و منابع آن را آزاد می‌کند."],"practice":"کاربر دوم را با نام Ali اضافه کن و بررسی کن شناسه او 2 باشد؛ سپس ورودی بدون name را ارسال و پاسخ 400 را مدیریت کن."},
{"id":167,"cat":"API","title":"ویرایش اطلاعات کاربر با درخواست PUT","level":"حرفه‌ای","goal":"ساخت endpoint برای یافتن کاربر بر اساس شناسه و به‌روزرسانی نام او با متد PUT؛ داده‌ها در حافظه نگهداری می‌شوند.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import Request, urlopen\n\nusers = [{\"id\": 1, \"name\": \"Sara\"}]\n\nclass UserApi(BaseHTTPRequestHandler):\n    def do_PUT(self):\n        user_id = self.path.rstrip(\"/\").split(\"/\")[-1]\n        user = next((u for u in users if str(u[\"id\"]) == user_id), None)\n        if user is None:\n            self.send_error(404, \"User not found\")\n            return\n        size = int(self.headers.get(\"Content-Length\", 0))\n        try:\n            data = json.loads(self.rfile.read(size).decode(\"utf-8\"))\n        except (json.JSONDecodeError, UnicodeDecodeError):\n            self.send_error(400, \"Invalid JSON\")\n            return\n        name = data.get(\"name\") if isinstance(data, dict) else None\n        if not isinstance(name, str) or not name.strip():\n            self.send_error(400, \"Name is required\")\n            return\n        user[\"name\"] = name.strip()\n        body = json.dumps(user).encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), UserApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    payload = json.dumps({\"name\": \"Sara Rahmani\"}).encode(\"utf-8\")\n    request = Request(f\"http://127.0.0.1:{server.server_port}/api/users/1\",\n                      data=payload, headers={\"Content-Type\": \"application/json\"},\n                      method=\"PUT\")\n    with urlopen(request) as response:\n        print(\"Status:\", response.status)\n        print(\"Updated:\", json.loads(response.read().decode(\"utf-8\")))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: 200\nUpdated: {'id': 1, 'name': 'Sara Rahmani'}","lines":["json برای تبدیل داده‌ها به JSON استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه handler سرور HTTP است.","HTTPServer سرور محلی را اجرا می‌کند.","Thread امکان اجرای سرور در پس‌زمینه را فراهم می‌کند.","Request و urlopen برای ساخت و ارسال درخواست HTTP هستند.","users فهرست اولیه کاربران است و یک کاربر با شناسه 1 دارد.","کلاس UserApi رفتار مسیر ویرایش کاربر را تعریف می‌کند.","do_PUT هنگام دریافت درخواست با متد PUT اجرا می‌شود.","self.path مسیر درخواست را نگه می‌دارد.","rstrip(\"/\") اسلش انتهایی را حذف می‌کند و split شناسه آخر مسیر را جدا می‌کند.","next با عبارت مولد کاربر دارای شناسه موردنظر را پیدا می‌کند؛ اگر وجود نداشته باشد None برمی‌گرداند.","اگر کاربر پیدا نشود، پاسخ 404 ارسال و متد متوقف می‌شود.","Content-Length اندازه بدنه درخواست را مشخص می‌کند.","try بدنه را می‌خواند و JSON را به دیکشنری تبدیل می‌کند.","خطاهای JSON نامعتبر یا رمزگذاری نامعتبر با پاسخ 400 مدیریت می‌شوند.","نام فقط از یک دیکشنری خوانده می‌شود.","نام باید رشته و غیرخالی باشد؛ در غیر این صورت پاسخ 400 ارسال می‌شود.","مقدار name کاربر پیدا‌شده با نام جدید جایگزین می‌شود.","json.dumps کاربر به‌روزشده را به متن JSON تبدیل می‌کند و encode آن را بایتی می‌کند.","send_response(200) موفقیت ویرایش را اعلام می‌کند.","هدر Content-Type نوع پاسخ را JSON اعلام می‌کند.","Content-Length اندازه بدنه پاسخ را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را ارسال می‌کند.","log_message پیام‌های ثبت پیش‌فرض سرور را خاموش می‌کند.","سرور فقط روی localhost و پورت آزاد ایجاد می‌شود.","Thread سرور را اجرا می‌کند.","payload نام جدید را به JSON و سپس بایت تبدیل می‌کند.","Request درخواست PUT را با شناسه کاربر و بدنه JSON می‌سازد.","urlopen درخواست را به سرور محلی ارسال می‌کند.","response.status کد موفقیت 200 را نشان می‌دهد.","پاسخ خوانده و از JSON به دیکشنری تبدیل می‌شود.","finally سرور را متوقف و منابع را آزاد می‌کند."],"practice":"نام کاربر را به Ali تغییر بده؛ سپس شناسه 99 را آزمایش کن و خطای 404 را با HTTPError بگیر."},
{"id":168,"cat":"API","title":"حذف کاربر از API با درخواست DELETE","level":"حرفه‌ای","goal":"ساخت endpoint حذف کاربر با متد DELETE و بازگرداندن پاسخ مناسب در صورت موفقیت یا نبودن شناسه.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import Request, urlopen\nfrom urllib.error import HTTPError\n\nusers = [{\"id\": 1, \"name\": \"Ali\"}, {\"id\": 2, \"name\": \"Mina\"}]\n\nclass UserApi(BaseHTTPRequestHandler):\n    def do_DELETE(self):\n        user_id = self.path.rstrip(\"/\").split(\"/\")[-1]\n        user = next((u for u in users if str(u[\"id\"]) == user_id), None)\n        if user is None:\n            self.send_error(404, \"User not found\")\n            return\n        users.remove(user)\n        body = json.dumps({\"deleted\": True, \"user\": user}).encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), UserApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    request = Request(f\"http://127.0.0.1:{server.server_port}/api/users/1\",\n                      method=\"DELETE\")\n    with urlopen(request) as response:\n        print(\"Status:\", response.status)\n        print(\"Result:\", json.loads(response.read().decode(\"utf-8\")))\n    print(\"Remaining users:\", users)\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"Status: 200\nResult: {'deleted': True, 'user': {'id': 1, 'name': 'Ali'}}\nRemaining users: [{'id': 2, 'name': 'Mina'}]","lines":["json ماژول پردازش JSON است.","BaseHTTPRequestHandler برای تعریف رفتار endpointها استفاده می‌شود.","HTTPServer سرور HTTP محلی را ایجاد می‌کند.","Thread سرور را در پس‌زمینه اجرا می‌کند.","Request و urlopen برای ساخت و ارسال درخواست استفاده می‌شوند.","HTTPError برای گرفتن پاسخ‌های HTTP ناموفق وارد شده است؛ در این اجرای موفق استفاده نمی‌شود.","users فهرست دو کاربر نمونه را نگه می‌دارد.","کلاس UserApi endpoint حذف را تعریف می‌کند.","do_DELETE هنگام دریافت درخواست DELETE اجرا می‌شود.","شناسه از آخرین بخش مسیر استخراج می‌شود.","next کاربر دارای شناسه خواسته‌شده را پیدا می‌کند یا None برمی‌گرداند.","اگر کاربر وجود نداشته باشد، سرور پاسخ 404 می‌دهد و ادامه متوقف می‌شود.","users.remove(user) کاربر پیدا‌شده را از فهرست حذف می‌کند.","پاسخ شامل نشانگر deleted و اطلاعات کاربر حذف‌شده است.","json.dumps پاسخ را به JSON و encode آن را به بایت تبدیل می‌کند.","send_response(200) حذف موفق را اعلام می‌کند.","هدر Content-Type نوع پاسخ را JSON مشخص می‌کند.","Content-Length اندازه بدنه پاسخ را تعیین می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را ارسال می‌کند.","log_message خروجی ثبت پیش‌فرض سرور را خاموش می‌کند.","سرور روی localhost و یک پورت آزاد اجرا می‌شود.","Thread سرور را آغاز می‌کند.","Request یک درخواست DELETE برای شناسه 1 می‌سازد.","urlopen درخواست را ارسال می‌کند.","response.status کد موفقیت را نشان می‌دهد.","بدنه پاسخ خوانده و به دیکشنری پایتون تبدیل می‌شود.","فهرست users پس از حذف چاپ می‌شود تا تغییر حافظه دیده شود.","finally سرور را خاموش و منابع را آزاد می‌کند."],"practice":"درخواست DELETE را برای شناسه 2 اجرا کن؛ سپس شناسه‌ای ناموجود را بفرست و HTTPError با کد 404 را مدیریت کن."},
{"id":169,"cat":"API","title":"جست‌وجو و فیلتر کاربران در API","level":"حرفه‌ای","goal":"دریافت پارامترهای جست‌وجو از URL و فیلترکردن فهرست کاربران بر اساس نام؛ با امکان محدودکردن تعداد نتایج.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.parse import urlparse, parse_qs\nfrom urllib.request import urlopen\n\nusers = [\n    {\"id\": 1, \"name\": \"Sara\"},\n    {\"id\": 2, \"name\": \"Ali\"},\n    {\"id\": 3, \"name\": \"Sara Mina\"}\n]\n\nclass SearchApi(BaseHTTPRequestHandler):\n    def do_GET(self):\n        params = parse_qs(urlparse(self.path).query)\n        keyword = params.get(\"name\", [\"\"])[0].casefold()\n        limit_text = params.get(\"limit\", [\"10\"])[0]\n        try:\n            limit = max(1, min(int(limit_text), 50))\n        except ValueError:\n            limit = 10\n        results = [u for u in users if keyword in u[\"name\"].casefold()]\n        body = json.dumps({\"count\": len(results[:limit]), \"items\": results[:limit]}).encode(\"utf-8\")\n        self.send_response(200)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), SearchApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\n\ntry:\n    url = f\"http://127.0.0.1:{server.server_port}/api/users?name=sara&limit=1\"\n    with urlopen(url) as response:\n        print(json.loads(response.read().decode(\"utf-8\")))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"{'count': 1, 'items': [{'id': 1, 'name': 'Sara'}]}","lines":["json برای ساخت پاسخ JSON استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه handler سرور است.","HTTPServer سرور محلی را اجرا می‌کند.","Thread اجرای سرور را در پس‌زمینه ممکن می‌کند.","urlparse و parse_qs برای تجزیه مسیر و پارامترهای URL هستند.","urlopen درخواست GET را ارسال می‌کند.","users داده‌های نمونه جست‌وجو هستند.","SearchApi endpoint جست‌وجوی کاربران را تعریف می‌کند.","do_GET هنگام دریافت درخواست GET اجرا می‌شود.","urlparse(self.path).query بخش پارامترهای بعد از ? را استخراج می‌کند.","parse_qs پارامترها را به دیکشنری‌ای از فهرست‌ها تبدیل می‌کند.","پارامتر name خوانده می‌شود و casefold برای جست‌وجوی بدون حساسیت به بزرگی حروف استفاده می‌شود.","limit_text تعداد نتایج درخواستی را به‌صورت متن می‌خواند.","int مقدار limit را به عدد تبدیل می‌کند.","max و min مقدار limit را بین 1 و 50 نگه می‌دارند تا درخواست تعداد بسیار زیاد نخواهد.","اگر limit عددی نباشد، ValueError گرفته می‌شود و مقدار پیش‌فرض 10 انتخاب می‌شود.","فهرست‌سازی results فقط کاربرانی را نگه می‌دارد که عبارت جست‌وجو در نامشان وجود داشته باشد.","casefold مقایسه متنی را برای حروف بزرگ و کوچک مناسب‌تر می‌کند.","len تعداد نتایج پس از اعمال محدودیت را محاسبه می‌کند.","results[:limit] فقط تا تعداد تعیین‌شده از نتایج را برمی‌گرداند.","json.dumps پاسخ شامل count و items را به JSON تبدیل می‌کند و encode آن را بایتی می‌کند.","send_response(200) وضعیت موفق را تنظیم می‌کند.","هدر Content-Type نوع پاسخ را JSON اعلام می‌کند.","Content-Length اندازه بدنه پاسخ را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را می‌فرستد.","log_message خروجی ثبت پیش‌فرض را خاموش می‌کند.","سرور روی localhost و پورت آزاد ساخته می‌شود.","Thread سرور را آغاز می‌کند.","URL پارامتر جست‌وجوی sara و محدودیت یک نتیجه را دارد.","urlopen درخواست را ارسال و پاسخ JSON را دریافت می‌کند.","finally سرور را خاموش و منابع را آزاد می‌کند."],"practice":"فیلتر city را به داده کاربران اضافه کن و endpoint را طوری توسعه بده که علاوه بر name بتواند بر اساس شهر نیز فیلتر کند."},
{"id":170,"cat":"API","title":"ساخت سیستم CRUD کامل کاربران با API محلی","level":"حرفه‌ای","goal":"ترکیب چهار عملیات Create، Read، Update و Delete در یک API آموزشی؛ داده‌ها در حافظه هستند و با خاموش‌شدن برنامه پاک می‌شوند.","code":"import json\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\nfrom threading import Thread\nfrom urllib.request import Request, urlopen\nfrom urllib.error import HTTPError\n\nusers = [{\"id\": 1, \"name\": \"Sara\"}]\nnext_id = 2\n\nclass CrudApi(BaseHTTPRequestHandler):\n    def send_json(self, data, status=200):\n        body = json.dumps(data).encode(\"utf-8\")\n        self.send_response(status)\n        self.send_header(\"Content-Type\", \"application/json\")\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.end_headers()\n        self.wfile.write(body)\n\n    def read_json(self):\n        size = int(self.headers.get(\"Content-Length\", 0))\n        return json.loads(self.rfile.read(size).decode(\"utf-8\"))\n\n    def do_GET(self):\n        self.send_json({\"items\": users})\n\n    def do_POST(self):\n        global next_id\n        try:\n            data = self.read_json()\n        except (json.JSONDecodeError, UnicodeDecodeError):\n            self.send_json({\"error\": \"Invalid JSON\"}, 400)\n            return\n        name = data.get(\"name\") if isinstance(data, dict) else None\n        if not isinstance(name, str) or not name.strip():\n            self.send_json({\"error\": \"Name is required\"}, 400)\n            return\n        user = {\"id\": next_id, \"name\": name.strip()}\n        users.append(user)\n        next_id += 1\n        self.send_json(user, 201)\n\n    def do_PUT(self):\n        user_id = self.path.rstrip(\"/\").split(\"/\")[-1]\n        user = next((u for u in users if str(u[\"id\"]) == user_id), None)\n        if user is None:\n            self.send_json({\"error\": \"Not found\"}, 404)\n            return\n        try:\n            data = self.read_json()\n        except (json.JSONDecodeError, UnicodeDecodeError):\n            self.send_json({\"error\": \"Invalid JSON\"}, 400)\n            return\n        name = data.get(\"name\") if isinstance(data, dict) else None\n        if not isinstance(name, str) or not name.strip():\n            self.send_json({\"error\": \"Name is required\"}, 400)\n            return\n        user[\"name\"] = name.strip()\n        self.send_json(user)\n\n    def do_DELETE(self):\n        user_id = self.path.rstrip(\"/\").split(\"/\")[-1]\n        user = next((u for u in users if str(u[\"id\"]) == user_id), None)\n        if user is None:\n            self.send_json({\"error\": \"Not found\"}, 404)\n            return\n        users.remove(user)\n        self.send_json({\"deleted\": True, \"id\": user_id})\n\n    def log_message(self, format, *args):\n        pass\n\nserver = HTTPServer((\"127.0.0.1\", 0), CrudApi)\nthread = Thread(target=server.serve_forever, daemon=True)\nthread.start()\nbase = f\"http://127.0.0.1:{server.server_port}/api/users\"\n\ntry:\n    with urlopen(base) as response:\n        print(\"GET:\", json.loads(response.read().decode(\"utf-8\")))\n\n    payload = json.dumps({\"name\": \"Ali\"}).encode(\"utf-8\")\n    create = Request(base, data=payload, headers={\"Content-Type\": \"application/json\"}, method=\"POST\")\n    with urlopen(create) as response:\n        created = json.loads(response.read().decode(\"utf-8\"))\n        print(\"POST:\", response.status, created)\n\n    payload = json.dumps({\"name\": \"Ali Updated\"}).encode(\"utf-8\")\n    update = Request(base + \"/2\", data=payload, headers={\"Content-Type\": \"application/json\"}, method=\"PUT\")\n    with urlopen(update) as response:\n        print(\"PUT:\", json.loads(response.read().decode(\"utf-8\")))\n\n    delete = Request(base + \"/2\", method=\"DELETE\")\n    with urlopen(delete) as response:\n        print(\"DELETE:\", json.loads(response.read().decode(\"utf-8\")))\nfinally:\n    server.shutdown()\n    server.server_close()\n    thread.join()","output":"GET: {'items': [{'id': 1, 'name': 'Sara'}]}\nPOST: 201 {'id': 2, 'name': 'Ali'}\nPUT: {'id': 2, 'name': 'Ali Updated'}\nDELETE: {'deleted': True, 'id': '2'}","lines":["json برای تبدیل داده‌ها به قالب JSON استفاده می‌شود.","BaseHTTPRequestHandler کلاس پایه برای تعریف endpointهای HTTP است.","HTTPServer سرور محلی را ایجاد می‌کند.","Thread اجرای سرور را در پس‌زمینه انجام می‌دهد.","Request و urlopen برای ساخت و ارسال درخواست‌ها هستند.","HTTPError برای مدیریت پاسخ‌های HTTP ناموفق وارد شده است؛ مسیر آزمایش‌شده در این نمونه موفق است.","users فهرست اولیه کاربران را نگه می‌دارد.","next_id شناسه بعدی برای ساخت کاربر جدید است.","CrudApi چهار عملیات اصلی CRUD را در یک کلاس جمع می‌کند.","send_json پاسخ را به JSON تبدیل می‌کند و با کد وضعیت دلخواه می‌فرستد.","json.dumps داده را به متن JSON تبدیل می‌کند و encode آن را به بایت تبدیل می‌کند.","send_response کد وضعیت HTTP را تنظیم می‌کند.","هدر Content-Type نوع پاسخ را JSON معرفی می‌کند.","Content-Length اندازه بدنه پاسخ را مشخص می‌کند.","end_headers پایان هدرها را اعلام می‌کند و wfile.write بدنه را ارسال می‌کند.","read_json طول بدنه درخواست را از Content-Length می‌خواند.","rfile.read بدنه را می‌خواند و decode و json.loads آن را به داده پایتون تبدیل می‌کنند.","do_GET عملیات Read را انجام می‌دهد و همه کاربران را برمی‌گرداند.","do_POST عملیات Create را انجام می‌دهد.","global next_id اجازه می‌دهد شناسه سراسری پس از ساخت کاربر افزایش یابد.","در do_POST داده JSON خوانده می‌شود و خطاهای تجزیه مدیریت می‌شوند.","نام باید رشته و غیرخالی باشد؛ ورودی نامعتبر پاسخ 400 می‌گیرد.","کاربر جدید با شناسه فعلی ساخته و به فهرست اضافه می‌شود.","شناسه بعدی افزایش می‌یابد و پاسخ 201 ارسال می‌شود.","do_PUT عملیات Update را انجام می‌دهد.","شناسه از آخرین بخش مسیر استخراج می‌شود.","next کاربر موردنظر را پیدا می‌کند یا None برمی‌گرداند.","اگر کاربر پیدا نشود پاسخ 404 ارسال می‌شود.","داده جدید با read_json خوانده می‌شود و JSON نامعتبر پاسخ 400 می‌گیرد.","نام جدید بررسی و سپس در رکورد کاربر جایگزین می‌شود.","do_DELETE عملیات Delete را انجام می‌دهد.","شناسه کاربر از مسیر استخراج و رکورد پیدا می‌شود.","اگر رکورد موجود نباشد پاسخ 404 ارسال می‌شود.","users.remove رکورد را از فهرست حذف می‌کند.","پاسخ حذف موفق با شناسه رکورد ارسال می‌شود.","log_message خروجی ثبت پیش‌فرض سرور را خاموش می‌کند.","سرور فقط روی 127.0.0.1 و یک پورت آزاد اجرا می‌شود.","Thread سرور را آغاز می‌کند و base نشانی اصلی endpoint را می‌سازد.","درخواست GET فهرست کاربران را می‌خواند.","payload اطلاعات کاربر جدید را به JSON و سپس بایت تبدیل می‌کند.","Request با متد POST درخواست ایجاد کاربر را می‌سازد.","پاسخ POST خوانده می‌شود و شناسه کاربر جدید در created ذخیره می‌شود.","payload دوم نام جدید را برای ویرایش آماده می‌کند.","Request با متد PUT مسیر کاربر 2 را هدف می‌گیرد.","پاسخ ویرایش چاپ می‌شود.","Request با متد DELETE درخواست حذف کاربر 2 را می‌سازد.","پاسخ حذف چاپ می‌شود.","finally سرور را خاموش و منابع را آزاد می‌کند."],"practice":"یک endpoint برای دریافت یک کاربر با شناسه در GET اضافه کن؛ سپس پس از حذف کاربر، فهرست نهایی را دوباره با GET دریافت و چاپ کن."},
{"id":171,"cat":"API","title":"ساخت اولین API با FastAPI","level":"متوسط","goal":"آشنایی با FastAPI، ساخت برنامه و تعریف نخستین مسیر GET برای پاسخ ساده JSON. برای اجرا باید بسته fastapi و سرور uvicorn نصب باشند.","code":"from fastapi import FastAPI\n\napp = FastAPI(title=\"My First API\")\n\n@app.get(\"/\")\ndef home():\n    return {\"message\": \"Hello from FastAPI\", \"status\": \"ready\"}\n\n@app.get(\"/about\")\ndef about():\n    return {\"project\": \"Python API\", \"version\": 1}\n\n# Run in terminal:\n# uvicorn main:app --reload\n# Open: http://127.0.0.1:8000/\n# API docs: http://127.0.0.1:8000/docs","output":"GET /  -> {\"message\": \"Hello from FastAPI\", \"status\": \"ready\"}\nGET /about  -> {\"project\": \"Python API\", \"version\": 1}\nGET /docs  -> صفحه مستندات تعاملی Swagger UI","lines":["from fastapi import FastAPI کلاس FastAPI را وارد می‌کند؛ این کلاس هسته ساخت برنامه API است.","app = FastAPI(...) یک نمونه از برنامه می‌سازد.","پارامتر title عنوان برنامه را برای مستندات API تعیین می‌کند.","علامت @ یک decorator را معرفی می‌کند؛ decorator در اینجا مسیر و روش HTTP تابع را ثبت می‌کند.","app.get(\"/\") مسیر اصلی سایت را برای درخواست GET تعریف می‌کند.","def home(): تابعی است که هنگام درخواست GET به مسیر / اجرا می‌شود.","return یک دیکشنری پایتون برمی‌گرداند؛ FastAPI آن را به پاسخ JSON تبدیل می‌کند.","app.get(\"/about\") مسیر دیگری با نام about تعریف می‌کند.","def about(): تابع پاسخ‌دهنده مسیر /about است.","دیکشنری خروجی اطلاعات ساده پروژه را نگه می‌دارد.","خط توضیحی با # اجرا نمی‌شود و فقط دستور اجرای برنامه را یادآوری می‌کند.","uvicorn main:app یعنی فایل main.py و شیء app را به Uvicorn معرفی کن؛ نام فایل باید با فایل واقعی یکسان باشد.","گزینه --reload در زمان توسعه با تغییر فایل سرور را دوباره بارگذاری می‌کند.","نشانی 127.0.0.1:8000 برای بازکردن API محلی در مرورگر است.","مسیر /docs مستندات تعاملی Swagger UI را نمایش می‌دهد.","برای اجرای این نمونه، بسته‌های fastapi و uvicorn باید از قبل در محیط پایتون نصب شده باشند."],"practice":"یک مسیر GET به نام /contact بساز که دیکشنری شامل email و phone را برگرداند؛ سپس آن را در /docs بررسی کن."},
{"id":172,"cat":"API","title":"دریافت شناسه با Path Parameters در FastAPI","level":"متوسط","goal":"یادگیری پارامتر مسیر برای ساخت endpointهایی که شناسه یک منبع را از URL دریافت می‌کنند.","code":"from fastapi import FastAPI\n\napp = FastAPI()\n\nproducts = {\n    1: {\"name\": \"Keyboard\", \"price\": 25},\n    2: {\"name\": \"Mouse\", \"price\": 12}\n}\n\n@app.get(\"/products/{product_id}\")\ndef get_product(product_id: int):\n    product = products.get(product_id)\n    if product is None:\n        return {\"error\": \"Product not found\", \"id\": product_id}\n    return {\"id\": product_id, \"product\": product}\n\n# Run: uvicorn main:app --reload\n# Try: http://127.0.0.1:8000/products/1\n# Try: http://127.0.0.1:8000/products/99","output":"GET /products/1\n{\"id\": 1, \"product\": {\"name\": \"Keyboard\", \"price\": 25}}\n\nGET /products/99\n{\"error\": \"Product not found\", \"id\": 99}","lines":["FastAPI برای ساخت endpointهای وب استفاده می‌شود.","app یک برنامه FastAPI می‌سازد.","products یک دیکشنری با دو محصول نمونه است.","کلیدهای 1 و 2 شناسه محصولات هستند.","مقدار هر کلید، دیکشنری مشخصات محصول است.","app.get مسیر GET را ثبت می‌کند.","بخش {product_id} در مسیر یک پارامتر مسیر است؛ مقدار آن از URL گرفته می‌شود.","product_id: int به FastAPI می‌گوید مقدار را به عدد صحیح تبدیل و اعتبارسنجی کند.","تابع get_product برای هر درخواست به این مسیر اجرا می‌شود.","products.get(product_id) محصول متناظر را می‌خواند؛ اگر کلید نباشد None می‌دهد.","if product is None نبودن محصول را بررسی می‌کند.","دیکشنری خطا در صورت نبودن محصول برگردانده می‌شود.","در حالت موفق شناسه و اطلاعات محصول برگردانده می‌شوند.","FastAPI دیکشنری برگشتی را به JSON تبدیل می‌کند.","دستور uvicorn برنامه را در سرور توسعه اجرا می‌کند؛ فرض شده فایل main.py نام دارد.","نشانی نخست شناسه 1 را می‌فرستد و محصول اول را می‌گیرد.","نشانی دوم شناسه ناموجود 99 را آزمایش می‌کند.","اگر به‌جای عدد در مسیر مقدار غیرعددی بفرستید، FastAPI به‌دلیل نوع int پاسخ اعتبارسنجی 422 می‌دهد.","برای اجرای نمونه باید fastapi و uvicorn نصب باشند."],"practice":"محصول سوم اضافه کن و مسیر را طوری آزمایش کن که شناسه 3 اطلاعات محصول جدید را برگرداند."},
{"id":173,"cat":"API","title":"دریافت و اعتبارسنجی Query Parameters در FastAPI","level":"متوسط","goal":"یادگیری پارامترهای پرس‌وجو برای جست‌وجو و محدودکردن نتایج از طریق بخش بعد از علامت سؤال در URL.","code":"from fastapi import FastAPI\n\napp = FastAPI()\n\nbooks = [\n    {\"id\": 1, \"title\": \"Python Basics\", \"year\": 2022},\n    {\"id\": 2, \"title\": \"Learning APIs\", \"year\": 2024},\n    {\"id\": 3, \"title\": \"Advanced Python\", \"year\": 2025}\n]\n\n@app.get(\"/books\")\ndef list_books(keyword: str = \"\", limit: int = 10):\n    matches = [book for book in books if keyword.casefold() in book[\"title\"].casefold()]\n    return {\"count\": len(matches[:limit]), \"items\": matches[:limit]}\n\n# Run: uvicorn main:app --reload\n# Try: http://127.0.0.1:8000/books?keyword=python&limit=1","output":"GET /books?keyword=python&limit=1\n{\"count\": 1, \"items\": [{\"id\": 1, \"title\": \"Python Basics\", \"year\": 2022}]}","lines":["FastAPI کلاس اصلی ساخت API را فراهم می‌کند.","app نمونه برنامه است.","books فهرست داده‌های نمونه کتاب‌ها است.","هر کتاب یک دیکشنری با شناسه، عنوان و سال انتشار است.","app.get(\"/books\") مسیر GET برای فهرست کتاب‌ها را ثبت می‌کند.","تابع list_books هنگام درخواست این مسیر اجرا می‌شود.","keyword: str = \"\" یک Query Parameter متنی با مقدار پیش‌فرض رشته خالی تعریف می‌کند.","limit: int = 10 یک Query Parameter عدد صحیح با مقدار پیش‌فرض 10 تعریف می‌کند.","پارامترهای تابع که در مسیر وجود ندارند، به‌طور معمول از query string خوانده می‌شوند.","علامت ? در URL شروع پارامترهای پرس‌وجو است.","علامت & دو پارامتر keyword و limit را از هم جدا می‌کند.","عبارت داخل کروشه یک list comprehension برای فیلترکردن کتاب‌ها است.","casefold مقایسه عنوان را بدون حساسیت به بزرگی و کوچکی حروف انجام می‌دهد.","len تعداد نتایج پس از اعمال limit را می‌شمارد.","matches[:limit] فقط تعداد درخواستی از نتایج را انتخاب می‌کند.","دیکشنری خروجی تعداد و فهرست کتاب‌های پیدا‌شده را نگه می‌دارد.","FastAPI پاسخ دیکشنری را به JSON تبدیل می‌کند.","Uvicorn سرور توسعه را اجرا می‌کند.","URL نمونه کتاب‌هایی را می‌خواهد که عنوانشان شامل python است و حداکثر یک نتیجه می‌خواهد.","اگر limit عدد صحیح نباشد، FastAPI پاسخ اعتبارسنجی 422 می‌دهد.","برای اجرای نمونه باید fastapi و uvicorn نصب باشند."],"practice":"پارامتر min_year از نوع int اضافه کن تا فقط کتاب‌هایی نمایش داده شوند که سال انتشارشان برابر یا بزرگ‌تر از آن مقدار است."},
{"id":174,"cat":"API","title":"دریافت بدنه JSON با مدل Pydantic در FastAPI","level":"حرفه‌ای","goal":"تعریف مدل داده با Pydantic و دریافت امن و اعتبارسنجی‌شده اطلاعات هنگام درخواست POST.","code":"from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass Student(BaseModel):\n    name: str = Field(min_length=2, max_length=40)\n    age: int = Field(ge=10, le=100)\n\n@app.post(\"/students\")\ndef create_student(student: Student):\n    return {\n        \"message\": \"Student received\",\n        \"student\": student.model_dump()\n    }\n\n# Run: uvicorn main:app --reload\n# POST http://127.0.0.1:8000/students\n# JSON body: {\"name\": \"Karim\", \"age\": 18}","output":"POST /students\nRequest JSON: {\"name\": \"Karim\", \"age\": 18}\n\nResponse JSON:\n{\"message\": \"Student received\", \"student\": {\"name\": \"Karim\", \"age\": 18}}\n\nاگر name کوتاه‌تر از 2 نویسه یا age خارج از بازه 10 تا 100 باشد، FastAPI پاسخ 422 می‌دهد.","lines":["FastAPI برای تعریف API استفاده می‌شود.","BaseModel کلاس پایه مدل‌های داده Pydantic است.","Field ابزار تعیین محدودیت و اعتبارسنجی فیلدها است.","app نمونه برنامه FastAPI است.","class Student یک مدل داده به نام Student تعریف می‌کند.","Student از BaseModel ارث‌بری می‌کند تا اعتبارسنجی خودکار داشته باشد.","name: str مشخص می‌کند نام باید رشته باشد.","Field(min_length=2, max_length=40) طول نام را بین 2 و 40 نویسه محدود می‌کند.","age: int مشخص می‌کند سن باید عدد صحیح باشد.","Field(ge=10, le=100) مقدار سن را بین 10 و 100 محدود می‌کند؛ ge یعنی بزرگ‌تر یا مساوی و le یعنی کوچک‌تر یا مساوی.","app.post مسیر POST برای دریافت اطلاعات دانشجو را تعریف می‌کند.","تابع create_student هنگام ارسال درخواست POST به مسیر /students اجرا می‌شود.","student: Student به FastAPI می‌گوید بدنه JSON را با مدل Student اعتبارسنجی کند.","اگر نوع یا مقدار ورودی نامعتبر باشد، FastAPI به‌طور خودکار پاسخ 422 می‌دهد.","return دیکشنری پاسخ را آماده می‌کند.","student.model_dump() مدل Pydantic را به دیکشنری معمولی پایتون تبدیل می‌کند.","FastAPI دیکشنری خروجی را به JSON تبدیل می‌کند.","دستور uvicorn سرور را اجرا می‌کند؛ فایل نمونه main.py فرض شده است.","درخواست POST باید به مسیر /students ارسال شود.","بدنه درخواست باید JSON معتبر با فیلدهای name و age باشد.","برای اجرای نمونه باید fastapi، uvicorn و pydantic نصب باشند؛ Pydantic وابستگی FastAPI است."],"practice":"فیلد email را به مدل اضافه کن و با Field یک محدودیت مناسب برای آن تعیین کن؛ سپس ورودی معتبر و نامعتبر را از /docs آزمایش کن."},
{"id":175,"cat":"API","title":"تعریف Response Model و کد وضعیت در FastAPI","level":"حرفه‌ای","goal":"استفاده از response_model برای تعیین ساختار پاسخ و status_code برای مشخص‌کردن کد HTTP در زمان ایجاد منبع جدید.","code":"from fastapi import FastAPI, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass ProductInput(BaseModel):\n    name: str = Field(min_length=2)\n    price: float = Field(gt=0)\n\nclass ProductOutput(BaseModel):\n    id: int\n    name: str\n    price: float\n\nproducts = []\nnext_id = 1\n\n@app.post(\"/products\", response_model=ProductOutput,\n          status_code=status.HTTP_201_CREATED)\ndef create_product(item: ProductInput):\n    global next_id\n    product = {\"id\": next_id, \"name\": item.name, \"price\": item.price}\n    products.append(product)\n    next_id += 1\n    return product\n\n# Run: uvicorn main:app --reload\n# POST /products with JSON: {\"name\": \"Notebook\", \"price\": 4.5}","output":"POST /products\nRequest JSON: {\"name\": \"Notebook\", \"price\": 4.5}\n\nHTTP Status: 201 Created\nResponse JSON: {\"id\": 1, \"name\": \"Notebook\", \"price\": 4.5}","lines":["FastAPI ابزار ساخت API است.","status برای استفاده از ثابت‌های استاندارد کد وضعیت HTTP وارد می‌شود.","BaseModel کلاس پایه مدل‌های Pydantic است.","Field برای تعریف محدودیت روی داده‌ها استفاده می‌شود.","app نمونه برنامه API است.","ProductInput مدل داده ورودی درخواست را تعریف می‌کند.","name باید رشته‌ای با حداقل دو نویسه باشد.","price باید عددی بزرگ‌تر از صفر باشد؛ gt مخفف greater than است.","ProductOutput مدل ساختار پاسخ خروجی را تعریف می‌کند.","id شناسه عدد صحیح محصول است.","name نام محصول در پاسخ است.","price قیمت عددی محصول در پاسخ است.","products فهرست موقت محصولات ایجادشده را نگه می‌دارد.","next_id شناسه بعدی را مشخص می‌کند.","app.post مسیر POST ایجاد محصول را تعریف می‌کند.","response_model=ProductOutput ساختار پاسخ را با مدل ProductOutput مشخص می‌کند.","status_code=status.HTTP_201_CREATED کد 201 را برای ایجاد موفق منبع تعیین می‌کند.","تابع create_product داده ورودی معتبر از نوع ProductInput دریافت می‌کند.","global next_id اجازه تغییر شناسه سراسری را می‌دهد.","دیکشنری product از شناسه، نام و قیمت ساخته می‌شود.","append محصول جدید را به فهرست موقت اضافه می‌کند.","next_id یک واحد افزایش می‌یابد تا شناسه بعدی یکتا باشد.","return محصول ساخته‌شده را برمی‌گرداند.","FastAPI پاسخ را با ProductOutput تطبیق می‌دهد و به JSON تبدیل می‌کند.","دستور uvicorn سرور توسعه را اجرا می‌کند؛ فرض شده فایل main.py است.","درخواست نمونه یک محصول با نام Notebook و قیمت 4.5 ارسال می‌کند.","کد 201 نشان می‌دهد منبع جدید با موفقیت ایجاد شده است.","این نمونه داده‌ها را فقط در حافظه نگه می‌دارد؛ برای ذخیره دائمی باید بعداً پایگاه داده اضافه شود.","برای اجرای نمونه باید fastapi، uvicorn و pydantic نصب باشند."],"practice":"یک فیلد description اختیاری به ورودی اضافه کن و تصمیم بگیر آیا باید در ProductOutput نیز نمایش داده شود؛ سپس پاسخ را در /docs بررسی کن."},
{"id":176,"cat":"API","title":"ساخت endpoint ثبت‌نام کاربران با FastAPI","level":"حرفه‌ای","goal":"ساخت مسیر POST برای ثبت کاربر، اعتبارسنجی ورودی با Pydantic و جلوگیری از ثبت ایمیل تکراری. این نمونه آموزشی از فهرست حافظه استفاده می‌کند.","code":"from fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field, EmailStr\n\napp = FastAPI()\n\nclass RegisterInput(BaseModel):\n    name: str = Field(min_length=2, max_length=50)\n    email: EmailStr\n\nusers = []\nnext_id = 1\n\n@app.post(\"/register\", status_code=status.HTTP_201_CREATED)\ndef register(data: RegisterInput):\n    global next_id\n    if any(user[\"email\"] == data.email for user in users):\n        raise HTTPException(status_code=409, detail=\"Email already exists\")\n    user = {\"id\": next_id, \"name\": data.name, \"email\": str(data.email)}\n    users.append(user)\n    next_id += 1\n    return {\"message\": \"Registration successful\", \"user\": user}\n\n# Install: pip install fastapi uvicorn email-validator\n# Run: uvicorn main:app --reload\n# POST /register with JSON: {\"name\":\"Karim\",\"email\":\"karim@example.com\"}","output":"POST /register\nRequest: {\"name\":\"Karim\",\"email\":\"karim@example.com\"}\nStatus: 201 Created\nResponse: {\"message\":\"Registration successful\",\"user\":{\"id\":1,\"name\":\"Karim\",\"email\":\"karim@example.com\"}}\n\nثبت دوباره همان ایمیل: 409 Conflict","lines":["FastAPI ابزار ساخت API است.","HTTPException برای بازگرداندن خطاهای HTTP با کد وضعیت مشخص استفاده می‌شود.","status شامل ثابت‌های استاندارد کد وضعیت HTTP است.","BaseModel کلاس پایه مدل‌های Pydantic است.","Field برای تعیین محدودیت فیلدها استفاده می‌شود.","EmailStr نوع ایمیل را اعتبارسنجی می‌کند و به بسته email-validator نیاز دارد.","app نمونه برنامه FastAPI است.","RegisterInput مدل ورودی ثبت‌نام را تعریف می‌کند.","name باید رشته‌ای با طول 2 تا 50 نویسه باشد.","email باید یک نشانی ایمیل معتبر باشد.","users فهرست کاربران ثبت‌شده در حافظه است؛ با توقف برنامه پاک می‌شود.","next_id شناسه بعدی را نگه می‌دارد.","app.post مسیر POST ثبت‌نام را تعریف می‌کند.","status_code مقدار 201 را برای ثبت موفق تنظیم می‌کند.","تابع register داده‌ای را دریافت می‌کند که پیش از ورود به تابع با RegisterInput اعتبارسنجی شده است.","global next_id اجازه تغییر متغیر سراسری را می‌دهد.","any بررسی می‌کند آیا دست‌کم یک کاربر ایمیل برابر با ایمیل جدید دارد.","اگر ایمیل تکراری باشد HTTPException با کد 409 ایجاد می‌شود.","دیکشنری user شناسه، نام و ایمیل کاربر را نگه می‌دارد.","str(data.email) مقدار EmailStr را به رشته معمولی تبدیل می‌کند.","append کاربر را به فهرست اضافه می‌کند.","next_id یک واحد افزایش می‌یابد.","دیکشنری پاسخ شامل پیام موفقیت و اطلاعات کاربر است.","دستور نصب، FastAPI و Uvicorn و اعتبارسنج ایمیل را نصب می‌کند.","uvicorn main:app فرض می‌کند کد در فایل main.py و شیء برنامه با نام app است.","درخواست POST باید JSON شامل name و email بفرستد.","برای اجرای نمونه باید وابستگی‌های نوشته‌شده نصب باشند؛ داده‌ها پایدار نیستند و این نمونه سامانه ثبت‌نام آماده انتشار نیست."],"practice":"یک فیلد username اضافه کن و قبل از ثبت کاربر، تکراری‌بودن username را نیز بررسی کن."},
{"id":177,"cat":"API","title":"ساخت endpoint ورود و بررسی گذرواژه در FastAPI","level":"حرفه‌ای","goal":"آشنایی آموزشی با هش‌کردن گذرواژه و مقایسه امن مقدار واردشده؛ گذرواژه خام در فهرست کاربران ذخیره نمی‌شود. برای سامانه واقعی از راهکار احراز هویت بازبینی‌شده استفاده کنید.","code":"import hashlib\nimport hmac\nimport secrets\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass LoginInput(BaseModel):\n    username: str = Field(min_length=3, max_length=30)\n    password: str = Field(min_length=8, max_length=128)\n\ndef hash_password(password: str, salt: bytes) -> str:\n    digest = hashlib.pbkdf2_hmac(\"sha256\", password.encode(\"utf-8\"), salt, 200_000)\n    return digest.hex()\n\nsalt = secrets.token_bytes(16)\nusers = {\"karim\": {\"salt\": salt, \"password_hash\": hash_password(\"ExamplePass123\", salt)}}\n\n@app.post(\"/login\")\ndef login(data: LoginInput):\n    user = users.get(data.username)\n    if user is None:\n        raise HTTPException(status_code=401, detail=\"Invalid username or password\")\n    submitted_hash = hash_password(data.password, user[\"salt\"])\n    if not hmac.compare_digest(submitted_hash, user[\"password_hash\"]):\n        raise HTTPException(status_code=401, detail=\"Invalid username or password\")\n    return {\"message\": \"Login successful\", \"username\": data.username}\n\n# Run: uvicorn main:app --reload\n# POST /login with JSON: {\"username\":\"karim\",\"password\":\"ExamplePass123\"}","output":"POST /login with the example credentials\nStatus: 200 OK\n{\"message\":\"Login successful\",\"username\":\"karim\"}\n\nورود با گذرواژه نادرست: 401 Unauthorized","lines":["hashlib ابزارهای هش رمزنگارانه را فراهم می‌کند.","hmac تابع مقایسه امن مقدارهای حساس را فراهم می‌کند.","secrets برای تولید داده تصادفی مناسب کاربردهای امنیتی استفاده می‌شود.","FastAPI برنامه API را می‌سازد.","HTTPException پاسخ خطای HTTP ایجاد می‌کند.","BaseModel مدل داده ورودی را تعریف می‌کند.","Field محدودیت طول ورودی را مشخص می‌کند.","app نمونه برنامه FastAPI است.","LoginInput مدل درخواست ورود است.","username باید رشته‌ای با طول 3 تا 30 نویسه باشد.","password باید رشته‌ای با طول 8 تا 128 نویسه باشد.","تابع hash_password گذرواژه و salt را دریافت می‌کند.","pbkdf2_hmac الگوریتم مشتق‌سازی کلید را با SHA-256 اجرا می‌کند.","encode متن گذرواژه را به بایت تبدیل می‌کند.","عدد 200000 تعداد تکرارهای محاسبه است؛ مقدار نمونه آموزشی است و تنظیم تولیدی باید با راهنمای امنیتی روز سنجیده شود.","hex نتیجه بایتی هش را به رشته شانزده‌شانزدهی تبدیل می‌کند.","secrets.token_bytes یک salt تصادفی 16 بایتی می‌سازد.","users رکورد آزمایشی کاربر را با salt و هش گذرواژه نگه می‌دارد؛ متن خام گذرواژه در دیکشنری ذخیره نشده است.","app.post مسیر POST ورود را تعریف می‌کند.","تابع login داده معتبر LoginInput را دریافت می‌کند.","users.get کاربر متناظر با نام کاربری را جست‌وجو می‌کند.","اگر کاربر پیدا نشود، خطای عمومی 401 برمی‌گردد تا جزئیات حساب افشا نشود.","گذرواژه واردشده با salt همان کاربر هش می‌شود.","hmac.compare_digest دو هش را با روش مقایسه مناسب مقدارهای حساس مقایسه می‌کند.","اگر هش‌ها برابر نباشند، همان خطای عمومی 401 برگردانده می‌شود.","در صورت موفقیت پیام ورود و نام کاربری برگردانده می‌شود.","Uvicorn برنامه را اجرا می‌کند؛ فرض شده فایل main.py نام دارد.","درخواست نمونه باید نام کاربری و گذرواژه متناظر با رکورد آزمایشی را بفرستد.","این نمونه فقط برای یادگیری مفهوم است؛ ذخیره‌سازی حافظه‌ای، نبود محدودسازی تلاش ورود، نشست و توکن، و تنظیمات امنیتی تولیدی را ندارد."],"practice":"تابع hash_password را با دو salt متفاوت برای یک گذرواژه اجرا و تفاوت هش‌ها را بررسی کن؛ سپس برای ورود ناموفق همان پیام عمومی را نگه دار."},
{"id":178,"cat":"API","title":"مدیریت خطاهای API با HTTPException در FastAPI","level":"متوسط","goal":"ساخت پاسخ‌های خطای روشن برای شناسه ناموجود، ورودی نامعتبر و وضعیت‌های HTTP مناسب.","code":"from fastapi import FastAPI, HTTPException\n\napp = FastAPI()\n\nitems = {\n    1: {\"name\": \"Notebook\", \"stock\": 12},\n    2: {\"name\": \"Pen\", \"stock\": 0}\n}\n\n@app.get(\"/items/{item_id}\")\ndef get_item(item_id: int):\n    item = items.get(item_id)\n    if item is None:\n        raise HTTPException(status_code=404, detail=\"Item not found\")\n    return {\"id\": item_id, \"item\": item}\n\n@app.get(\"/items/{item_id}/purchase\")\ndef check_purchase(item_id: int):\n    item = items.get(item_id)\n    if item is None:\n        raise HTTPException(status_code=404, detail=\"Item not found\")\n    if item[\"stock\"] < 1:\n        raise HTTPException(status_code=409, detail=\"Item is out of stock\")\n    return {\"message\": \"Item is available\", \"name\": item[\"name\"]}\n\n# Run: uvicorn main:app --reload\n# Try /items/99 and /items/2/purchase","output":"GET /items/1\n200 OK -> {\"id\":1,\"item\":{\"name\":\"Notebook\",\"stock\":12}}\n\nGET /items/99\n404 Not Found -> {\"detail\":\"Item not found\"}\n\nGET /items/2/purchase\n409 Conflict -> {\"detail\":\"Item is out of stock\"}","lines":["FastAPI چارچوب ساخت API است.","HTTPException برای متوقف‌کردن درخواست و فرستادن پاسخ خطا استفاده می‌شود.","app نمونه برنامه است.","items دیکشنری اطلاعات دو محصول را نگه می‌دارد.","هر محصول نام و تعداد موجودی دارد.","app.get مسیر GET دریافت محصول را تعریف می‌کند.","item_id از مسیر URL گرفته می‌شود و به عدد صحیح تبدیل می‌شود.","تابع get_item درخواست دریافت محصول را پردازش می‌کند.","items.get محصول را بر اساس شناسه پیدا می‌کند یا None می‌دهد.","if item is None نبودن محصول را بررسی می‌کند.","raise اجرای عادی تابع را متوقف و پاسخ 404 می‌فرستد.","detail متن توضیح خطا را در پاسخ JSON قرار می‌دهد.","در صورت وجود محصول، شناسه و اطلاعات آن برگردانده می‌شود.","مسیر دوم برای بررسی امکان خرید یک محصول تعریف شده است.","تابع check_purchase درخواست بررسی موجودی را پردازش می‌کند.","محصول دوباره بر اساس شناسه جست‌وجو می‌شود.","اگر محصول وجود نداشته باشد پاسخ 404 برگردانده می‌شود.","اگر موجودی کمتر از یک باشد، محصول قابل خرید نیست.","کد 409 نشان‌دهنده تعارض با وضعیت فعلی منبع است.","در صورت موجودبودن کالا، پیام موفقیت و نام آن برگردانده می‌شود.","Uvicorn برنامه را اجرا می‌کند؛ نام فایل نمونه main.py است.","مسیر /items/99 نمونه شناسه ناموجود و مسیر /items/2/purchase نمونه کالای بدون موجودی را آزمایش می‌کند.","FastAPI خطاهای HTTPException را به پاسخ JSON با کد وضعیت مشخص تبدیل می‌کند.","برای اجرای نمونه باید fastapi و uvicorn نصب باشند."],"practice":"یک مسیر /items/{item_id}/restock بساز که اگر کالا وجود نداشت 404 و اگر مقدار افزایش موجودی صفر یا منفی بود 422 برگرداند."},
{"id":179,"cat":"API","title":"ساخت مسیرهای CRUD برای کاربران با FastAPI","level":"حرفه‌ای","goal":"پیاده‌سازی عملیات ایجاد، خواندن، ویرایش و حذف کاربران با مدل‌های Pydantic و مسیرهای HTTP؛ داده‌ها در حافظه نگهداری می‌شوند.","code":"from fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass UserInput(BaseModel):\n    name: str = Field(min_length=2, max_length=50)\n\nusers = {1: {\"id\": 1, \"name\": \"Sara\"}}\nnext_id = 2\n\n@app.get(\"/users\")\ndef list_users():\n    return list(users.values())\n\n@app.get(\"/users/{user_id}\")\ndef get_user(user_id: int):\n    user = users.get(user_id)\n    if user is None:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    return user\n\n@app.post(\"/users\", status_code=status.HTTP_201_CREATED)\ndef create_user(data: UserInput):\n    global next_id\n    user = {\"id\": next_id, \"name\": data.name}\n    users[next_id] = user\n    next_id += 1\n    return user\n\n@app.put(\"/users/{user_id}\")\ndef update_user(user_id: int, data: UserInput):\n    if user_id not in users:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    users[user_id][\"name\"] = data.name\n    return users[user_id]\n\n@app.delete(\"/users/{user_id}\")\ndef delete_user(user_id: int):\n    if user_id not in users:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    deleted = users.pop(user_id)\n    return {\"message\": \"User deleted\", \"user\": deleted}\n\n# Run: uvicorn main:app --reload\n# Test all routes at http://127.0.0.1:8000/docs","output":"GET /users -> [{\"id\":1,\"name\":\"Sara\"}]\n\nPOST /users with {\"name\":\"Ali\"}\n201 Created -> {\"id\":2,\"name\":\"Ali\"}\n\nPUT /users/2 with {\"name\":\"Ali Updated\"}\n200 OK -> {\"id\":2,\"name\":\"Ali Updated\"}\n\nDELETE /users/2\n200 OK -> {\"message\":\"User deleted\",\"user\":{\"id\":2,\"name\":\"Ali Updated\"}}","lines":["FastAPI برای ساخت مسیرهای وب API استفاده می‌شود.","HTTPException برای پاسخ خطا و status برای کدهای استاندارد وضعیت وارد شده‌اند.","BaseModel مدل داده Pydantic را فراهم می‌کند.","Field محدودیت طول نام را تعیین می‌کند.","app نمونه برنامه است.","UserInput مدل ورودی ایجاد و ویرایش کاربر است.","نام باید حداقل 2 و حداکثر 50 نویسه داشته باشد.","users دیکشنری کاربران است؛ کلید هر رکورد شناسه عددی آن است.","next_id شناسه بعدی را نگه می‌دارد.","مسیر GET /users فهرست کاربران را برمی‌گرداند.","list(users.values()) مقدارهای دیکشنری را به یک فهرست تبدیل می‌کند.","مسیر GET /users/{user_id} یک کاربر را بر اساس شناسه می‌خواند.","تابع get_user شناسه را به‌عنوان عدد صحیح دریافت می‌کند.","users.get کاربر را پیدا می‌کند یا None برمی‌گرداند.","اگر کاربر وجود نداشته باشد، HTTPException پاسخ 404 می‌فرستد.","در غیر این صورت رکورد کاربر برگردانده می‌شود.","مسیر POST /users برای ایجاد کاربر است.","status.HTTP_201_CREATED کد 201 را برای ایجاد موفق تنظیم می‌کند.","تابع create_user داده اعتبارسنجی‌شده را دریافت می‌کند.","global next_id اجازه تغییر شناسه سراسری را می‌دهد.","دیکشنری user با شناسه و نام ساخته می‌شود.","users[next_id] رکورد را با کلید شناسه در دیکشنری ذخیره می‌کند.","next_id یک واحد افزایش می‌یابد.","رکورد تازه‌ساخته‌شده به‌عنوان پاسخ برگردانده می‌شود.","مسیر PUT /users/{user_id} برای ویرایش کاربر است.","اگر شناسه در دیکشنری نباشد، پاسخ 404 ارسال می‌شود.","نام رکورد موجود با مقدار معتبر جدید جایگزین می‌شود.","کاربر ویرایش‌شده برگردانده می‌شود.","مسیر DELETE /users/{user_id} برای حذف کاربر است.","اگر شناسه وجود نداشته باشد پاسخ 404 ارسال می‌شود.","pop رکورد را حذف و مقدار حذف‌شده را برمی‌گرداند.","پاسخ شامل پیام حذف و اطلاعات رکورد حذف‌شده است.","Uvicorn برنامه را اجرا می‌کند؛ فرض شده فایل main.py نام دارد.","صفحه /docs امکان آزمایش همه مسیرها را از مرورگر فراهم می‌کند.","داده‌ها فقط در حافظه هستند و با راه‌اندازی دوباره برنامه به حالت اولیه برمی‌گردند."],"practice":"یک مسیر PATCH برای تغییر فقط نام کاربر اضافه کن؛ سپس بررسی کن که مسیرهای GET و DELETE همچنان درست کار می‌کنند."},
{"id":180,"cat":"API","title":"اتصال FastAPI به پایگاه داده SQLite","level":"حرفه‌ای","goal":"ذخیره دائمی اطلاعات کاربران در SQLite با کتابخانه استاندارد sqlite3 و ساخت endpointهای ساده ایجاد و خواندن؛ برای این مثال به نصب بسته دیتابیس جداگانه نیاز نیست.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"users.db\"\n\nclass UserInput(BaseModel):\n    name: str = Field(min_length=2, max_length=50)\n\ndef get_connection():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\nwith closing(get_connection()) as connection:\n    connection.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS users (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL\n        )\n    \"\"\")\n    connection.commit()\n\n@app.get(\"/users\")\ndef list_users():\n    with closing(get_connection()) as connection:\n        rows = connection.execute(\"SELECT id, name FROM users ORDER BY id\").fetchall()\n        return [dict(row) for row in rows]\n\n@app.post(\"/users\", status_code=status.HTTP_201_CREATED)\ndef create_user(data: UserInput):\n    with closing(get_connection()) as connection:\n        cursor = connection.execute(\n            \"INSERT INTO users (name) VALUES (?)\", (data.name,)\n        )\n        connection.commit()\n        user_id = cursor.lastrowid\n        row = connection.execute(\n            \"SELECT id, name FROM users WHERE id = ?\", (user_id,)\n        ).fetchone()\n        if row is None:\n            raise HTTPException(status_code=500, detail=\"Could not read created user\")\n        return dict(row)\n\n# Run: uvicorn main:app --reload\n# Open: http://127.0.0.1:8000/docs\n# SQLite creates users.db beside this file.","output":"پس از اجرای برنامه، فایل users.db ساخته می‌شود.\n\nPOST /users with {\"name\":\"Karim\"}\n201 Created -> {\"id\":1,\"name\":\"Karim\"}\n\nGET /users\n[{\"id\":1,\"name\":\"Karim\"}]\n\nبا اجرای دوباره برنامه، رکورد در فایل SQLite باقی می‌ماند.","lines":["sqlite3 رابط کتابخانه استاندارد پایتون برای کار با SQLite است.","closing ابزار مدیریت زمینه است تا اتصال هنگام خروج از بلوک بسته شود.","FastAPI چارچوب ساخت API است.","HTTPException برای پاسخ خطا استفاده می‌شود.","status شامل کدهای استاندارد HTTP است.","BaseModel و Field برای تعریف و اعتبارسنجی داده ورودی استفاده می‌شوند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده است؛ اگر وجود نداشته باشد SQLite آن را ایجاد می‌کند.","UserInput مدل ورودی ساخت کاربر است.","نام باید رشته‌ای با طول 2 تا 50 نویسه باشد.","get_connection تابع ساخت اتصال جدید به پایگاه داده است.","sqlite3.connect فایل SQLite را باز یا ایجاد می‌کند.","row_factory باعث می‌شود سطرها مانند sqlite3.Row با نام ستون قابل دسترسی باشند.","تابع اتصال را برمی‌گرداند.","closing اتصال را پس از پایان بلوک with می‌بندد.","CREATE TABLE IF NOT EXISTS جدول users را فقط اگر از قبل وجود نداشته باشد ایجاد می‌کند.","id کلید اصلی خودافزا است و SQLite شناسه را تولید می‌کند.","name ستون متنی است و NOT NULL خالی‌بودن مقدار را منع می‌کند.","execute دستور SQL ساخت جدول را اجرا می‌کند.","commit تغییرات ساخت جدول را ثبت می‌کند.","مسیر GET /users برای خواندن همه کاربران است.","اتصال در بلوک with باز و پس از آن بسته می‌شود.","SELECT ستون‌های id و name را می‌خواند.","ORDER BY id نتایج را بر اساس شناسه مرتب می‌کند.","fetchall همه سطرهای نتیجه را دریافت می‌کند.","list comprehension هر sqlite3.Row را به دیکشنری معمولی تبدیل می‌کند.","مسیر POST /users برای افزودن کاربر جدید است.","کد وضعیت 201 موفقیت ایجاد منبع را اعلام می‌کند.","تابع create_user داده اعتبارسنجی‌شده را دریافت می‌کند.","دستور INSERT رکورد جدید را در جدول ذخیره می‌کند.","علامت سؤال placeholder پارامتر SQL است؛ مقدار از طریق tuple جداگانه فرستاده می‌شود تا از چسباندن مستقیم ورودی به SQL جلوگیری شود.","ویرگول پس از data.name باعث می‌شود پارامترها یک tuple تک‌عضوی باشند.","commit درج رکورد را به‌صورت دائمی در فایل پایگاه داده ثبت می‌کند.","lastrowid شناسه خودکار رکورد تازه‌ساخته‌شده را می‌دهد.","SELECT رکورد درج‌شده را با شناسه‌اش دوباره می‌خواند.","fetchone یک سطر یا None برمی‌گرداند.","اگر رکورد خوانده نشود، پاسخ خطای 500 ارسال می‌شود.","dict(row) سطر SQLite را به دیکشنری تبدیل می‌کند.","Uvicorn برنامه را اجرا می‌کند؛ فرض شده کد در main.py قرار دارد.","مسیر /docs صفحه مستندات تعاملی API را باز می‌کند.","فایل users.db کنار فایل برنامه ساخته می‌شود و داده‌ها پس از توقف برنامه باقی می‌مانند.","این نمونه آموزشی است؛ برای پروژه واقعی باید تنظیمات هم‌زمانی، مدیریت مهاجرت پایگاه داده، پیکربندی و کنترل دسترسی نیز طراحی شوند."],"practice":"یک endpoint GET برای دریافت کاربر بر اساس id اضافه کن؛ از SELECT با WHERE id = ? و پارامتر جداگانه استفاده کن و برای شناسه ناموجود پاسخ 404 بده."},
{"id":181,"cat":"API","title":"دریافت یک کاربر از SQLite با شناسه در FastAPI","level":"حرفه‌ای","goal":"ساخت مسیر GET برای دریافت یک رکورد مشخص از SQLite با شناسه و مدیریت پاسخ 404 در صورت نبودن کاربر.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nDATABASE = \"users.db\"\n\ndef get_connection():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/users/{user_id}\")\ndef get_user(user_id: int):\n    with closing(get_connection()) as connection:\n        row = connection.execute(\n            \"SELECT id, name FROM users WHERE id = ?\", (user_id,)\n        ).fetchone()\n    if row is None:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    return dict(row)\n\n# Run: uvicorn main:app --reload\n# Try: GET http://127.0.0.1:8000/users/1\n# The users table must already exist.","output":"اگر رکورد 1 موجود باشد:\nGET /users/1\n200 OK -> {\"id\":1,\"name\":\"Karim\"}\n\nاگر شناسه وجود نداشته باشد:\nGET /users/999\n404 Not Found -> {\"detail\":\"User not found\"}","lines":["sqlite3 کتابخانه استاندارد پایتون برای کار با پایگاه داده SQLite است.","closing از contextlib اتصال را پس از پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای بازگرداندن خطای HTTP استفاده می‌شود.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده است؛ این مثال از همان users.db مثال قبلی استفاده می‌کند.","get_connection تابع ساخت اتصال به پایگاه داده است.","sqlite3.connect فایل پایگاه داده را باز می‌کند یا در صورت نیاز می‌سازد.","row_factory باعث می‌شود ستون‌های هر ردیف با نام قابل دسترسی باشند.","تابع اتصال آماده را برمی‌گرداند.","app.get مسیر GET را ثبت می‌کند.","{user_id} بخش متغیر مسیر است و شناسه از URL گرفته می‌شود.","user_id: int اعلام می‌کند شناسه باید عدد صحیح باشد.","تابع get_user برای هر درخواست این مسیر اجرا می‌شود.","closing اتصال را مدیریت می‌کند و پس از خروج از بلوک آن را می‌بندد.","SELECT فقط ستون‌های id و name را درخواست می‌کند.","WHERE id = ? رکوردی را انتخاب می‌کند که شناسه‌اش با پارامتر برابر باشد.","علامت سؤال placeholder پارامتر SQL است؛ مقدار واقعی جداگانه ارسال می‌شود تا ورودی به‌عنوان دستور SQL تفسیر نشود.","ویرگول پس از user_id یک tuple تک‌عضوی می‌سازد.","fetchone فقط یک ردیف را برمی‌گرداند یا اگر نتیجه‌ای نباشد None می‌دهد.","اگر row برابر None باشد، کاربر در پایگاه داده وجود ندارد.","HTTPException با کد 404 پاسخ Not Found ایجاد می‌کند.","dict(row) ردیف SQLite را به دیکشنری پایتون تبدیل می‌کند؛ FastAPI آن را به JSON تبدیل می‌کند.","Uvicorn برنامه را اجرا می‌کند؛ فرض شده کد در فایل main.py و شیء برنامه app است.","جدول users باید از قبل با ستون‌های id و name ساخته شده باشد.","برای اجرای نمونه باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است."],"practice":"مسیر GET /users را بساز تا همه کاربران را از جدول بخواند؛ سپس نتیجه خالی و نتیجه دارای چند رکورد را آزمایش کن."},
{"id":182,"cat":"API","title":"ویرایش کاربر در SQLite با درخواست PUT و FastAPI","level":"حرفه‌ای","goal":"به‌روزرسانی رکورد موجود در SQLite با دستور UPDATE، بررسی rowcount و بازگرداندن خطای 404 برای شناسه ناموجود.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"users.db\"\n\nclass UserUpdate(BaseModel):\n    name: str = Field(min_length=2, max_length=50)\n\ndef get_connection():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.put(\"/users/{user_id}\")\ndef update_user(user_id: int, data: UserUpdate):\n    with closing(get_connection()) as connection:\n        cursor = connection.execute(\n            \"UPDATE users SET name = ? WHERE id = ?\",\n            (data.name, user_id)\n        )\n        connection.commit()\n        if cursor.rowcount == 0:\n            raise HTTPException(status_code=404, detail=\"User not found\")\n        row = connection.execute(\n            \"SELECT id, name FROM users WHERE id = ?\", (user_id,)\n        ).fetchone()\n    return dict(row)\n\n# Run: uvicorn main:app --reload\n# PUT /users/1 with JSON: {\"name\":\"Karim Updated\"}","output":"PUT /users/1\nRequest JSON: {\"name\":\"Karim Updated\"}\n200 OK -> {\"id\":1,\"name\":\"Karim Updated\"}\n\nPUT /users/999\n404 Not Found -> {\"detail\":\"User not found\"}","lines":["sqlite3 رابط پایتون با پایگاه داده SQLite است.","closing اتصال را پس از پایان بلوک with می‌بندد.","FastAPI برای ساخت API استفاده می‌شود.","HTTPException برای پاسخ خطای HTTP است.","BaseModel مدل داده Pydantic را فراهم می‌کند.","Field محدودیت طول نام را تعیین می‌کند.","app نمونه برنامه است.","DATABASE نام فایل پایگاه داده است.","UserUpdate مدل ورودی ویرایش را تعریف می‌کند.","name باید رشته‌ای با طول 2 تا 50 نویسه باشد.","get_connection یک اتصال جدید به SQLite می‌سازد.","row_factory نتیجه کوئری را به شکل sqlite3.Row برمی‌گرداند.","app.put مسیر ویرایش با متد PUT را ثبت می‌کند.","user_id از مسیر URL دریافت می‌شود.","data از بدنه JSON درخواست خوانده و با UserUpdate اعتبارسنجی می‌شود.","اتصال در بلوک closing مدیریت می‌شود.","UPDATE مقدار ستون name را برای رکورد موردنظر تغییر می‌دهد.","علامت سؤال اول برای نام جدید و علامت سؤال دوم برای شناسه است.","tuple شامل مقادیر پارامترهای SQL است؛ ترتیب آن باید با placeholderها یکسان باشد.","commit تغییرات را در فایل پایگاه داده ثبت می‌کند.","cursor اطلاعات اجرای دستور SQL را نگه می‌دارد.","rowcount تعداد ردیف‌های تغییرکرده را نشان می‌دهد؛ صفر یعنی شناسه‌ای با این شرط به‌روزرسانی نشده است.","اگر rowcount صفر باشد، خطای 404 برگردانده می‌شود.","SELECT رکورد ویرایش‌شده را دوباره می‌خواند.","fetchone رکورد را دریافت می‌کند.","پس از بسته‌شدن اتصال، dict ردیف را به دیکشنری تبدیل می‌کند.","Uvicorn برنامه را اجرا می‌کند؛ نام فایل نمونه main.py است.","بدنه PUT باید JSON شامل فیلد name باشد.","جدول users باید از قبل وجود داشته باشد و ستون‌های id و name داشته باشد.","برای اجرا fastapi و uvicorn لازم‌اند؛ sqlite3 در کتابخانه استاندارد پایتون است."],"practice":"یک فیلد email به جدول و مدل اضافه کن و UPDATE را طوری توسعه بده که نام و ایمیل را با هم تغییر دهد."},
{"id":183,"cat":"API","title":"حذف کاربر از SQLite با درخواست DELETE و FastAPI","level":"حرفه‌ای","goal":"حذف رکورد از پایگاه داده SQLite با دستور DELETE، ثبت تغییرات و مدیریت شناسه ناموجود.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nDATABASE = \"users.db\"\n\ndef get_connection():\n    return sqlite3.connect(DATABASE)\n\n@app.delete(\"/users/{user_id}\")\ndef delete_user(user_id: int):\n    with closing(get_connection()) as connection:\n        cursor = connection.execute(\n            \"DELETE FROM users WHERE id = ?\", (user_id,)\n        )\n        connection.commit()\n        if cursor.rowcount == 0:\n            raise HTTPException(status_code=404, detail=\"User not found\")\n    return {\"message\": \"User deleted\", \"id\": user_id}\n\n# Run: uvicorn main:app --reload\n# DELETE http://127.0.0.1:8000/users/1","output":"DELETE /users/1\n200 OK -> {\"message\":\"User deleted\",\"id\":1}\n\nDELETE /users/999\n404 Not Found -> {\"detail\":\"User not found\"}","lines":["sqlite3 کتابخانه استاندارد کار با SQLite است.","closing اتصال پایگاه داده را در پایان بلوک می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای پاسخ خطا استفاده می‌شود.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده است.","get_connection یک اتصال به فایل SQLite باز می‌کند.","sqlite3.connect اتصال را برمی‌گرداند.","app.delete مسیر DELETE را ثبت می‌کند.","user_id شناسه را از مسیر URL دریافت می‌کند.","تابع delete_user هنگام درخواست حذف اجرا می‌شود.","اتصال در بلوک closing باز و مدیریت می‌شود.","DELETE FROM users رکورد را از جدول users حذف می‌کند.","WHERE id = ? حذف را به شناسه مشخص محدود می‌کند.","(user_id,) پارامتر SQL را به‌صورت tuple تک‌عضوی ارسال می‌کند.","commit حذف را در پایگاه داده ثبت می‌کند.","rowcount تعداد ردیف‌های حذف‌شده را نشان می‌دهد.","اگر rowcount صفر باشد، شناسه‌ای حذف نشده و پاسخ 404 مناسب است.","HTTPException اجرای عادی را متوقف و پیام خطا برمی‌گرداند.","پس از حذف موفق، دیکشنری تأیید حذف و شناسه برگردانده می‌شود.","Uvicorn برنامه را اجرا می‌کند؛ فرض شده فایل main.py است.","مسیر نمونه شناسه 1 را برای حذف هدف می‌گیرد.","جدول users باید پیش‌تر ساخته شده باشد.","برای اجرا به fastapi و uvicorn نیاز دارید؛ sqlite3 همراه پایتون است.","در برنامه واقعی، حذف داده باید با کنترل دسترسی و سیاست پشتیبان‌گیری همراه باشد."],"practice":"پیش از حذف، رکورد را با SELECT بخوان و اطلاعات حذف‌شده را در پاسخ API برگردان؛ برای شناسه ناموجود همچنان 404 ارسال کن."},
{"id":184,"cat":"API","title":"جداسازی مدل ورودی و خروجی با Pydantic در FastAPI","level":"حرفه‌ای","goal":"استفاده از مدل جداگانه برای داده دریافتی و پاسخ API؛ فیلد داخلی مانند رمز محرمانه در پاسخ عمومی نمایش داده نمی‌شود.","code":"from fastapi import FastAPI, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass AccountCreate(BaseModel):\n    username: str = Field(min_length=3, max_length=30)\n    display_name: str = Field(min_length=2, max_length=50)\n    internal_note: str = \"\"\n\nclass AccountPublic(BaseModel):\n    id: int\n    username: str\n    display_name: str\n\naccounts = []\nnext_id = 1\n\n@app.post(\"/accounts\", response_model=AccountPublic,\n          status_code=status.HTTP_201_CREATED)\ndef create_account(data: AccountCreate):\n    global next_id\n    account = {\n        \"id\": next_id,\n        \"username\": data.username,\n        \"display_name\": data.display_name,\n        \"internal_note\": data.internal_note\n    }\n    accounts.append(account)\n    next_id += 1\n    return account\n\n# Run: uvicorn main:app --reload\n# POST /accounts with JSON containing username and display_name","output":"POST /accounts\nRequest: {\"username\":\"karim\",\"display_name\":\"Karim\",\"internal_note\":\"private staff note\"}\n\n201 Created\nResponse: {\"id\":1,\"username\":\"karim\",\"display_name\":\"Karim\"}\n\nفیلد internal_note در پاسخ عمومی دیده نمی‌شود.","lines":["FastAPI چارچوب ساخت API است.","status ثابت‌های کد وضعیت HTTP را فراهم می‌کند.","BaseModel کلاس پایه مدل‌های Pydantic است.","Field محدودیت فیلدها را تعیین می‌کند.","app نمونه برنامه است.","AccountCreate مدل ورودی درخواست ایجاد حساب را تعریف می‌کند.","username باید رشته‌ای بین 3 تا 30 نویسه باشد.","display_name باید رشته‌ای بین 2 تا 50 نویسه باشد.","internal_note یک فیلد متنی با مقدار پیش‌فرض خالی است؛ این فیلد فقط برای نمونه داده داخلی است.","AccountPublic مدل خروجی عمومی API را تعریف می‌کند.","id شناسه حساب است.","username نام کاربری را در پاسخ نشان می‌دهد.","display_name نام نمایشی را در پاسخ نشان می‌دهد.","در AccountPublic فیلد internal_note تعریف نشده است.","accounts فهرست موقت حساب‌ها را نگه می‌دارد.","next_id شناسه بعدی را نگه می‌دارد.","app.post مسیر POST ایجاد حساب را ثبت می‌کند.","response_model=AccountPublic مشخص می‌کند پاسخ باید با مدل عمومی تطبیق داده شود.","status.HTTP_201_CREATED کد وضعیت 201 را برای ایجاد موفق تنظیم می‌کند.","تابع create_account داده ورودی اعتبارسنجی‌شده را دریافت می‌کند.","global next_id اجازه افزایش شناسه سراسری را می‌دهد.","account دیکشنری داخلی شامل همه فیلدها را می‌سازد.","internal_note در داده داخلی وجود دارد اما جزو مدل پاسخ نیست.","accounts.append حساب را به فهرست اضافه می‌کند.","next_id برای حساب بعدی افزایش می‌یابد.","return داده کامل داخلی را برمی‌گرداند؛ FastAPI به کمک response_model فیلدهای تعریف‌نشده در مدل عمومی را از پاسخ حذف می‌کند.","Uvicorn برنامه را اجرا می‌کند؛ فرض شده فایل main.py است.","درخواست نمونه سه فیلد می‌فرستد؛ فیلد داخلی اختیاری است.","پاسخ 201 فقط شناسه و فیلدهای عمومی را نمایش می‌دهد.","برای اجرای نمونه باید fastapi و uvicorn نصب باشند.","این جداسازی به طراحی پاسخ کمک می‌کند، اما به‌تنهایی جایگزین کنترل دسترسی و مدیریت امن داده حساس نیست."],"practice":"یک مدل AccountDetail جداگانه برای مدیر بساز که internal_note را نیز داشته باشد؛ مسیر عمومی را همچنان با AccountPublic نگه دار."},
{"id":185,"cat":"API","title":"ساخت پروژه مدیریت کاربران با FastAPI و SQLite","level":"حرفه‌ای","goal":"ترکیب مدل‌های Pydantic، مسیرهای GET و POST و PUT و DELETE و پایگاه داده SQLite در یک برنامه یکپارچه آموزشی.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title=\"User Management API\")\nDATABASE = \"user_manager.db\"\n\nclass UserInput(BaseModel):\n    name: str = Field(min_length=2, max_length=50)\n\nclass UserOutput(BaseModel):\n    id: int\n    name: str\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\nwith closing(connect_db()) as connection:\n    connection.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS users (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL\n        )\n    \"\"\")\n    connection.commit()\n\n@app.get(\"/users\", response_model=list[UserOutput])\ndef list_users():\n    with closing(connect_db()) as connection:\n        rows = connection.execute(\n            \"SELECT id, name FROM users ORDER BY id\"\n        ).fetchall()\n    return [dict(row) for row in rows]\n\n@app.get(\"/users/{user_id}\", response_model=UserOutput)\ndef get_user(user_id: int):\n    with closing(connect_db()) as connection:\n        row = connection.execute(\n            \"SELECT id, name FROM users WHERE id = ?\", (user_id,)\n        ).fetchone()\n    if row is None:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    return dict(row)\n\n@app.post(\"/users\", response_model=UserOutput,\n          status_code=status.HTTP_201_CREATED)\ndef create_user(data: UserInput):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\n            \"INSERT INTO users (name) VALUES (?)\", (data.name,)\n        )\n        connection.commit()\n        row = connection.execute(\n            \"SELECT id, name FROM users WHERE id = ?\", (cursor.lastrowid,)\n        ).fetchone()\n    return dict(row)\n\n@app.put(\"/users/{user_id}\", response_model=UserOutput)\ndef update_user(user_id: int, data: UserInput):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\n            \"UPDATE users SET name = ? WHERE id = ?\", (data.name, user_id)\n        )\n        connection.commit()\n        if cursor.rowcount == 0:\n            raise HTTPException(status_code=404, detail=\"User not found\")\n        row = connection.execute(\n            \"SELECT id, name FROM users WHERE id = ?\", (user_id,)\n        ).fetchone()\n    return dict(row)\n\n@app.delete(\"/users/{user_id}\")\ndef delete_user(user_id: int):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\n            \"DELETE FROM users WHERE id = ?\", (user_id,)\n        )\n        connection.commit()\n    if cursor.rowcount == 0:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    return {\"message\": \"User deleted\", \"id\": user_id}\n\n# Run: uvicorn main:app --reload\n# Docs: http://127.0.0.1:8000/docs\n# Database file: user_manager.db","output":"پس از اجرا فایل user_manager.db ساخته می‌شود.\n\nPOST /users {\"name\":\"Sara\"}\n201 Created -> {\"id\":1,\"name\":\"Sara\"}\n\nGET /users\n[{\"id\":1,\"name\":\"Sara\"}]\n\nPUT /users/1 {\"name\":\"Sara Updated\"}\n200 OK -> {\"id\":1,\"name\":\"Sara Updated\"}\n\nDELETE /users/1\n200 OK -> {\"message\":\"User deleted\",\"id\":1}\n\nGET /users/1 پس از حذف\n404 Not Found -> {\"detail\":\"User not found\"}","lines":["sqlite3 کتابخانه استاندارد اتصال به پایگاه داده SQLite را فراهم می‌کند.","closing اتصال‌ها را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای پاسخ خطا استفاده می‌شود.","status کدهای استاندارد HTTP را فراهم می‌کند.","BaseModel کلاس پایه مدل‌های Pydantic است.","Field محدودیت داده ورودی را تعیین می‌کند.","app برنامه FastAPI را با عنوان مستندات مشخص می‌سازد.","DATABASE نام فایل پایگاه داده پروژه است.","UserInput مدل داده ورودی ایجاد و ویرایش را تعریف می‌کند.","name باید رشته‌ای بین 2 و 50 نویسه باشد.","UserOutput مدل پاسخ عمومی را تعریف می‌کند.","id شناسه عددی کاربر است.","name نام کاربر در پاسخ است.","connect_db تابع اتصال تازه به فایل پایگاه داده را می‌سازد.","sqlite3.connect فایل user_manager.db را باز یا ایجاد می‌کند.","row_factory نتیجه را به شکل sqlite3.Row درمی‌آورد.","تابع اتصال آماده را برمی‌گرداند.","بلوک with جدول users را در شروع برنامه ایجاد می‌کند، اگر از قبل وجود نداشته باشد.","id کلید اصلی خودافزا است.","name ستون متنی و اجباری جدول است.","execute دستور ساخت جدول را اجرا می‌کند.","commit ساخت جدول را ثبت می‌کند.","مسیر GET /users برای دریافت فهرست کاربران است.","response_model=list[UserOutput] اعلام می‌کند پاسخ باید فهرستی از مدل‌های UserOutput باشد.","SELECT همه شناسه‌ها و نام‌ها را مرتب‌شده بر اساس شناسه می‌خواند.","fetchall همه رکوردها را دریافت می‌کند.","list comprehension هر ردیف SQLite را به دیکشنری تبدیل می‌کند.","مسیر GET /users/{user_id} یک کاربر را می‌خواند.","user_id از مسیر دریافت و به عدد صحیح تبدیل می‌شود.","SELECT با WHERE فقط رکورد دارای شناسه را انتخاب می‌کند.","fetchone یک رکورد یا None برمی‌گرداند.","اگر رکورد وجود نداشته باشد، پاسخ 404 ارسال می‌شود.","در حالت موفق رکورد به دیکشنری تبدیل و برگردانده می‌شود.","مسیر POST /users کاربر تازه ایجاد می‌کند.","response_model ساختار خروجی را محدود می‌کند و status code برابر 201 است.","داده ورودی پیش از ورود به تابع با UserInput اعتبارسنجی می‌شود.","INSERT رکورد تازه را ایجاد می‌کند.","علامت سؤال placeholder امن برای مقدار ورودی است و tuple مقدار را جداگانه می‌فرستد.","commit ایجاد کاربر را در فایل پایگاه داده ثبت می‌کند.","lastrowid شناسه رکورد تازه را برمی‌گرداند.","SELECT رکورد تازه را برای ساخت پاسخ می‌خواند.","مسیر PUT /users/{user_id} برای ویرایش است.","UPDATE نام کاربر دارای شناسه مشخص را تغییر می‌دهد.","commit تغییر را ثبت می‌کند.","اگر rowcount صفر باشد، شناسه‌ای به‌روزرسانی نشده و پاسخ 404 مناسب است.","رکورد ویرایش‌شده دوباره خوانده و برگردانده می‌شود.","مسیر DELETE /users/{user_id} برای حذف است.","DELETE رکورد دارای شناسه را حذف می‌کند.","commit حذف را ثبت می‌کند.","اگر rowcount صفر باشد، پاسخ 404 ارسال می‌شود.","در صورت موفقیت پیام حذف و شناسه برگردانده می‌شود.","Uvicorn سرور را اجرا می‌کند؛ فرض شده کد در main.py قرار دارد.","مسیر /docs مستندات تعاملی برای آزمایش endpointها را باز می‌کند.","فایل user_manager.db کنار فایل برنامه ساخته می‌شود و اطلاعات بین اجراها باقی می‌ماند.","این پروژه آموزشی است؛ برای انتشار واقعی باید احراز هویت، مجوز دسترسی، پیکربندی امن، آزمون‌ها و مدیریت خطاهای پایگاه داده نیز اضافه شوند."],"practice":"برای پروژه یک فیلد email اضافه کن؛ مدل‌های ورودی و خروجی و دستور CREATE TABLE و همه کوئری‌های SELECT را هماهنگ تغییر بده، سپس مسیرها را از /docs آزمایش کن."},
{"id":186,"cat":"API","title":"جست‌وجوی کاربران در SQLite با پارامترهای FastAPI","level":"حرفه‌ای","goal":"ساخت endpoint جست‌وجوی کاربران با Query Parameter و جست‌وجوی بخشی از نام با LIKE و پارامترگذاری امن SQL.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, Query\n\napp = FastAPI()\nDATABASE = \"user_manager.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/users/search\")\ndef search_users(q: str = Query(min_length=1, max_length=50)):\n    pattern = f\"%{q}%\"\n    with closing(connect_db()) as connection:\n        rows = connection.execute(\n            \"SELECT id, name FROM users WHERE name LIKE ? ORDER BY id\",\n            (pattern,)\n        ).fetchall()\n    return [dict(row) for row in rows]\n\n# Run: uvicorn main:app --reload\n# Try: GET /users/search?q=kar","output":"GET /users/search?q=Kar\n200 OK\n[\n  {\"id\": 1, \"name\": \"Karim\"},\n  {\"id\": 4, \"name\": \"Karam\"}\n]\n\nاگر هیچ نامی تطبیق نداشته باشد:\n200 OK -> []","lines":["sqlite3 کتابخانه استاندارد پایتون برای کار با SQLite است.","closing اتصال را پس از خروج از بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","Query برای تعریف و اعتبارسنجی پارامترهای query در URL استفاده می‌شود.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده‌ای است که جدول users در آن قرار دارد.","connect_db تابع اتصال به SQLite را می‌سازد.","sqlite3.connect فایل پایگاه داده را باز می‌کند.","row_factory نتیجه را به صورت sqlite3.Row برمی‌گرداند تا ستون‌ها با نام خوانده شوند.","تابع اتصال را تحویل می‌دهد.","app.get مسیر GET جست‌وجو را ثبت می‌کند.","q یک پارامتر query است؛ برای نمونه مقدار آن از ?q=Kar می‌آید.","Query حداقل و حداکثر طول عبارت جست‌وجو را تعیین می‌کند.","pattern عبارت جست‌وجو را در دو طرف با % می‌پوشاند تا تطبیق بخشی از نام انجام شود.","در بلوک closing اتصال باز و در پایان بسته می‌شود.","SELECT فقط شناسه و نام کاربران را می‌خواند.","LIKE تطبیق الگو را انجام می‌دهد و ? محل پارامتر امن SQL است.","ORDER BY id نتیجه‌ها را بر اساس شناسه مرتب می‌کند.","tuple مقدار pattern را جدا از متن SQL ارسال می‌کند تا ورودی کاربر به دستور SQL تبدیل نشود.","fetchall همه ردیف‌های مطابق را دریافت می‌کند.","list comprehension هر ردیف را به دیکشنری معمولی تبدیل می‌کند.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py نام داشته باشد.","در URL نمونه عبارت Kar به‌عنوان پارامتر جست‌وجو ارسال می‌شود.","اگر نتیجه‌ای وجود نداشته باشد، فهرست خالی برمی‌گردد؛ این وضعیت خطای سرور نیست.","جدول users باید ستون‌های id و name داشته باشد و بسته‌های fastapi و uvicorn نصب باشند.","در SQLite، LIKE معمولاً برای حروف لاتین بدون حساسیت به بزرگی و کوچکی حروف رفتار می‌کند؛ رفتار دقیق می‌تواند به collation و تنظیمات وابسته باشد."],"practice":"یک پارامتر اختیاری min_id اضافه کن تا فقط کاربران با شناسه بزرگ‌تر یا مساوی مقدار واردشده در نتایج باشند؛ مقدار را با placeholder SQL ارسال کن."},
{"id":187,"cat":"API","title":"صفحه‌بندی کاربران با limit و offset در FastAPI و SQLite","level":"حرفه‌ای","goal":"تقسیم فهرست بزرگ کاربران به صفحه‌های کوچک با پارامترهای limit و offset و تعیین محدودیت برای تعداد نتایج هر درخواست.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, Query\n\napp = FastAPI()\nDATABASE = \"user_manager.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/users\")\ndef list_users(\n    limit: int = Query(default=10, ge=1, le=100),\n    offset: int = Query(default=0, ge=0)\n):\n    with closing(connect_db()) as connection:\n        rows = connection.execute(\n            \"SELECT id, name FROM users ORDER BY id LIMIT ? OFFSET ?\",\n            (limit, offset)\n        ).fetchall()\n        total = connection.execute(\n            \"SELECT COUNT(*) FROM users\"\n        ).fetchone()[0]\n    return {\n        \"items\": [dict(row) for row in rows],\n        \"total\": total,\n        \"limit\": limit,\n        \"offset\": offset\n    }\n\n# Run: uvicorn main:app --reload\n# Try: GET /users?limit=5&offset=10","output":"GET /users?limit=5&offset=10\n200 OK\n{\n  \"items\": [\n    {\"id\": 11, \"name\": \"User 11\"},\n    {\"id\": 12, \"name\": \"User 12\"},\n    {\"id\": 13, \"name\": \"User 13\"},\n    {\"id\": 14, \"name\": \"User 14\"},\n    {\"id\": 15, \"name\": \"User 15\"}\n  ],\n  \"total\": 25,\n  \"limit\": 5,\n  \"offset\": 10\n}\n\nخروجی نمونه با فرض وجود 25 کاربر و شناسه‌های پیوسته است.","lines":["sqlite3 کتابخانه استاندارد پایتون برای پایگاه داده SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","Query پارامترهای URL را تعریف و اعتبارسنجی می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل SQLite است.","connect_db تابع اتصال به پایگاه داده را می‌سازد.","sqlite3.connect فایل پایگاه داده را باز می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row می‌سازد.","تابع اتصال را برمی‌گرداند.","app.get مسیر GET فهرست کاربران را ثبت می‌کند.","تابع list_users دو پارامتر query دارد.","limit تعداد بیشینه ردیف‌های درخواستی را تعیین می‌کند.","default=10 مقدار پیش‌فرض limit را 10 قرار می‌دهد.","ge=1 اجازه مقدار کمتر از 1 را نمی‌دهد.","le=100 اجازه درخواست بیش از 100 ردیف را نمی‌دهد.","offset تعداد ردیف‌هایی را مشخص می‌کند که از ابتدای نتیجه رد می‌شوند.","ge=0 مقدار منفی offset را رد می‌کند.","اتصال در بلوک closing باز و در پایان بسته می‌شود.","SELECT شناسه و نام کاربران را می‌خواند.","ORDER BY id ترتیب نتایج را ثابت و قابل پیش‌بینی می‌کند.","LIMIT تعداد ردیف‌های خروجی را محدود می‌کند.","OFFSET تعدادی ردیف ابتدایی را رد می‌کند.","limit و offset با tuple جدا از متن SQL ارسال می‌شوند.","fetchall همه ردیف‌های صفحه جاری را می‌گیرد.","SELECT COUNT تعداد کل کاربران جدول را محاسبه می‌کند.","fetchone یک ردیف شامل شمارش را برمی‌گرداند و [0] مقدار نخست آن را می‌خواند.","پاسخ شامل فهرست این صفحه، تعداد کل، limit و offset است.","dict(row) هر ردیف را به دیکشنری تبدیل می‌کند.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py باشد.","در URL نمونه پنج رکورد پس از ردکردن ده رکورد نخست درخواست شده‌اند.","محتوای نمونه فرض می‌کند جدول دارای 25 کاربر با شناسه‌های پیوسته است؛ داده واقعی ممکن است متفاوت باشد.","صفحه‌بندی offset برای داده‌های بسیار بزرگ یا تغییرپذیر محدودیت‌هایی دارد؛ در سامانه‌های بزرگ می‌توان از cursor pagination استفاده کرد."],"practice":"یک پارامتر page با مقدار پیش‌فرض 1 اضافه کن و offset را با فرمول (page - 1) * limit محاسبه کن؛ برای page کمتر از 1 اعتبارسنجی بگذار."},
{"id":188,"cat":"API","title":"مرتب‌سازی امن کاربران با پارامترهای API","level":"حرفه‌ای","goal":"افزودن قابلیت مرتب‌سازی نتایج بر اساس ستون‌های مجاز و جهت صعودی یا نزولی، بدون قراردادن مستقیم ورودی ناشناس در SQL.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, Query\n\napp = FastAPI()\nDATABASE = \"user_manager.db\"\nALLOWED_SORT_FIELDS = {\"id\": \"id\", \"name\": \"name\"}\n\n@app.get(\"/users/sort\")\ndef sort_users(\n    sort_by: str = Query(default=\"id\"),\n    order: str = Query(default=\"asc\")\n):\n    column = ALLOWED_SORT_FIELDS.get(sort_by)\n    direction = order.lower()\n    if column is None:\n        raise HTTPException(status_code=400, detail=\"Invalid sort field\")\n    if direction not in {\"asc\", \"desc\"}:\n        raise HTTPException(status_code=400, detail=\"Invalid sort order\")\n\n    sql = f\"SELECT id, name FROM users ORDER BY {column} {direction.upper()}\"\n    with closing(sqlite3.connect(DATABASE)) as connection:\n        connection.row_factory = sqlite3.Row\n        rows = connection.execute(sql).fetchall()\n    return [dict(row) for row in rows]\n\n# Run: uvicorn main:app --reload\n# Try: GET /users/sort?sort_by=name&order=desc","output":"GET /users/sort?sort_by=name&order=desc\n200 OK\n[\n  {\"id\": 3, \"name\": \"Zahra\"},\n  {\"id\": 1, \"name\": \"Karim\"},\n  {\"id\": 2, \"name\": \"Ali\"}\n]\n\nGET /users/sort?sort_by=password\n400 Bad Request -> {\"detail\":\"Invalid sort field\"}","lines":["sqlite3 رابط پایتون با SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای بازگرداندن خطاهای HTTP استفاده می‌شود.","Query پارامترهای URL را تعریف می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده است.","ALLOWED_SORT_FIELDS نگاشت نام‌های مجاز ورودی به نام ستون‌های ثابت SQL است.","کلید id فقط به ستون id اشاره می‌کند.","کلید name فقط به ستون name اشاره می‌کند.","app.get مسیر GET مرتب‌سازی را ثبت می‌کند.","sort_by نام ستون درخواستی را از URL دریافت می‌کند و پیش‌فرض آن id است.","order جهت مرتب‌سازی را دریافت می‌کند و پیش‌فرض آن asc است.","get فقط مقدارهای مجاز نگاشت را برمی‌گرداند؛ ورودی ناشناخته None می‌شود.","lower حروف جهت مرتب‌سازی را کوچک می‌کند تا ASC و asc یکسان پردازش شوند.","اگر ستون مجاز نباشد، خطای 400 ارسال می‌شود.","اگر جهت مرتب‌سازی asc یا desc نباشد، خطای 400 ارسال می‌شود.","در این نقطه column فقط از مقادیر ثابت و مورد تأیید برنامه آمده است.","f-string نام ستون و جهت را به SQL اضافه می‌کند؛ این کار فقط به دلیل allowlist ثابت امن است و نباید برای ورودی آزاد کاربر انجام شود.","sqlite3.connect اتصال پایگاه داده را باز می‌کند و closing آن را می‌بندد.","row_factory نتیجه‌ها را به شکل sqlite3.Row تنظیم می‌کند.","execute کوئری مرتب‌سازی را اجرا می‌کند.","fetchall همه ردیف‌های مرتب‌شده را می‌گیرد.","list comprehension ردیف‌ها را به دیکشنری تبدیل می‌کند.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py نام داشته باشد.","URL نمونه کاربران را بر اساس نام و به ترتیب نزولی مرتب می‌کند.","درخواست با sort_by=password رد می‌شود، چون این ستون در فهرست مجاز نیست.","نام ستون و کلمه کلیدی ORDER BY معمولاً با placeholder مقدار SQL جایگزین نمی‌شوند؛ به همین دلیل allowlist ضروری است.","جدول users باید ستون‌های id و name داشته باشد و بسته‌های fastapi و uvicorn نصب باشند."],"practice":"ستون created_at را پس از افزودن واقعی آن به جدول، به ALLOWED_SORT_FIELDS اضافه کن و مرتب‌سازی صعودی و نزولی آن را آزمایش کن."},
{"id":189,"cat":"API","title":"ساخت API مدیریت محصولات با FastAPI و SQLite","level":"حرفه‌ای","goal":"ساخت جدول مستقل محصولات و endpointهای افزودن و فهرست‌کردن محصول‌ها با اعتبارسنجی قیمت و موجودی.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title=\"Products API\")\nDATABASE = \"shop.db\"\n\nclass ProductInput(BaseModel):\n    name: str = Field(min_length=2, max_length=80)\n    price: float = Field(gt=0)\n    stock: int = Field(ge=0)\n\nclass ProductOutput(BaseModel):\n    id: int\n    name: str\n    price: float\n    stock: int\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\nwith closing(connect_db()) as connection:\n    connection.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS products (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            price REAL NOT NULL CHECK(price > 0),\n            stock INTEGER NOT NULL CHECK(stock >= 0)\n        )\n    \"\"\")\n    connection.commit()\n\n@app.post(\"/products\", response_model=ProductOutput,\n          status_code=status.HTTP_201_CREATED)\ndef create_product(data: ProductInput):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\n            \"INSERT INTO products (name, price, stock) VALUES (?, ?, ?)\",\n            (data.name, data.price, data.stock)\n        )\n        connection.commit()\n        row = connection.execute(\n            \"SELECT id, name, price, stock FROM products WHERE id = ?\",\n            (cursor.lastrowid,)\n        ).fetchone()\n    return dict(row)\n\n@app.get(\"/products\", response_model=list[ProductOutput])\ndef list_products():\n    with closing(connect_db()) as connection:\n        rows = connection.execute(\n            \"SELECT id, name, price, stock FROM products ORDER BY id\"\n        ).fetchall()\n    return [dict(row) for row in rows]\n\n# Run: uvicorn main:app --reload\n# Docs: http://127.0.0.1:8000/docs","output":"POST /products\nRequest: {\"name\":\"Keyboard\",\"price\":25.5,\"stock\":8}\n201 Created -> {\"id\":1,\"name\":\"Keyboard\",\"price\":25.5,\"stock\":8}\n\nGET /products\n200 OK -> [{\"id\":1,\"name\":\"Keyboard\",\"price\":25.5,\"stock\":8}]\n\nقیمت صفر یا موجودی منفی در اعتبارسنجی درخواست رد می‌شود.","lines":["sqlite3 کتابخانه استاندارد پایتون برای کار با SQLite است.","closing اتصال پایگاه داده را پس از بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای خطاهای HTTP وارد شده است؛ این مثال در مسیرهای فعلی به‌طور مستقیم از آن استفاده نمی‌کند.","status کدهای استاندارد HTTP را فراهم می‌کند.","BaseModel مدل‌های Pydantic را می‌سازد.","Field محدودیت‌های مقدار ورودی را مشخص می‌کند.","app برنامه FastAPI با عنوان Products API است.","DATABASE نام فایل پایگاه داده فروشگاه است.","ProductInput مدل داده ورودی محصول را تعریف می‌کند.","name نام محصول است و باید بین 2 تا 80 نویسه باشد.","price قیمت را به‌صورت عدد اعشاری می‌گیرد و gt=0 مقدار صفر یا منفی را رد می‌کند.","stock تعداد موجودی را به‌صورت عدد صحیح می‌گیرد و ge=0 مقدار منفی را رد می‌کند.","ProductOutput مدل پاسخ عمومی محصول است.","id شناسه محصول را نشان می‌دهد.","name نام محصول را در پاسخ نگه می‌دارد.","price قیمت محصول را نشان می‌دهد.","stock موجودی محصول را نشان می‌دهد.","connect_db اتصال جدید به پایگاه داده را می‌سازد.","sqlite3.connect فایل shop.db را باز یا ایجاد می‌کند.","row_factory نتیجه کوئری را به شکل sqlite3.Row درمی‌آورد.","تابع اتصال را برمی‌گرداند.","در آغاز برنامه، جدول products در صورت نبودن ایجاد می‌شود.","id کلید اصلی خودافزا است.","name ستون متنی اجباری است.","price ستون عددی REAL است و قید CHECK مقدار مثبت را الزامی می‌کند.","stock ستون عدد صحیح است و قید CHECK مقدار غیرمنفی را الزامی می‌کند.","execute دستور ساخت جدول را اجرا می‌کند.","commit تغییرات ساخت جدول را ثبت می‌کند.","مسیر POST /products برای ایجاد محصول است.","response_model پاسخ را با ProductOutput محدود می‌کند.","status.HTTP_201_CREATED کد وضعیت ایجاد موفق را تعیین می‌کند.","تابع create_product داده اعتبارسنجی‌شده را دریافت می‌کند.","اتصال در بلوک closing باز و در پایان بسته می‌شود.","INSERT یک محصول تازه به جدول اضافه می‌کند.","سه placeholder برای نام، قیمت و موجودی وجود دارد.","tuple مقدارهای ورودی را جدا از متن SQL می‌فرستد.","commit رکورد تازه را ثبت می‌کند.","cursor.lastrowid شناسه محصول تازه را می‌دهد.","SELECT رکورد تازه را برای پاسخ می‌خواند.","fetchone یک ردیف یا None برمی‌گرداند.","dict ردیف را به دیکشنری تبدیل می‌کند؛ response_model ساختار خروجی را بررسی می‌کند.","مسیر GET /products فهرست محصولات را ارائه می‌کند.","response_model=list[ProductOutput] خروجی را فهرستی از مدل‌های محصول تعریف می‌کند.","SELECT همه ستون‌های عمومی محصول را می‌خواند.","ORDER BY id ترتیب نتایج را مشخص می‌کند.","fetchall همه محصولات را دریافت می‌کند.","list comprehension هر ردیف را به دیکشنری تبدیل می‌کند.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py نام داشته باشد.","صفحه /docs مستندات تعاملی API را نشان می‌دهد.","فایل shop.db کنار فایل برنامه ساخته می‌شود و داده‌ها را بین اجراها نگه می‌دارد.","این نمونه endpointهای ایجاد و فهرست را پیاده‌سازی می‌کند؛ ویرایش و حذف محصول در درس‌های بعدی اضافه می‌شود.","برای اجرای نمونه باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است."],"practice":"دو مسیر PUT و DELETE برای محصولات بساز؛ در هر دو مسیر ابتدا وجود شناسه را بررسی کن و برای شناسه ناموجود 404 برگردان."},
{"id":190,"cat":"API","title":"ساختاردهی مسیرهای API با APIRouter در FastAPI","level":"حرفه‌ای","goal":"آشنایی با APIRouter برای جداکردن مسیرهای کاربران از برنامه اصلی و اتصال router به FastAPI با prefix و tag.","code":"# File: routers/users.py\nfrom fastapi import APIRouter, HTTPException\nfrom pydantic import BaseModel, Field\n\nrouter = APIRouter(prefix=\"/users\", tags=[\"users\"])\n\nclass UserInput(BaseModel):\n    name: str = Field(min_length=2, max_length=50)\n\nusers = {1: {\"id\": 1, \"name\": \"Karim\"}}\n\n@router.get(\"/\")\ndef list_users():\n    return list(users.values())\n\n@router.get(\"/{user_id}\")\ndef get_user(user_id: int):\n    user = users.get(user_id)\n    if user is None:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    return user\n\n@router.post(\"/\")\ndef create_user(data: UserInput):\n    user_id = max(users, default=0) + 1\n    user = {\"id\": user_id, \"name\": data.name}\n    users[user_id] = user\n    return user\n\n# File: main.py\nfrom fastapi import FastAPI\nfrom routers.users import router as users_router\n\napp = FastAPI(title=\"Modular API\")\napp.include_router(users_router)\n\n# Project layout:\n# project/\n#   main.py\n#   routers/\n#     __init__.py\n#     users.py\n# Run from project folder: uvicorn main:app --reload","output":"ساختار فایل‌ها:\nproject/\n  main.py\n  routers/\n    __init__.py\n    users.py\n\nGET /users/\n200 OK -> [{\"id\":1,\"name\":\"Karim\"}]\n\nGET /users/99\n404 Not Found -> {\"detail\":\"User not found\"}\n\nPOST /users/ with {\"name\":\"Sara\"}\n200 OK -> {\"id\":2,\"name\":\"Sara\"}\n\nمستندات: http://127.0.0.1:8000/docs","lines":["این نمونه عمداً دو فایل جدا را نشان می‌دهد؛ کد را در یک فایل واحد کپی نکنید.","بخش نخست باید در فایل routers/users.py قرار بگیرد.","APIRouter امکان تعریف گروهی از مسیرها را بیرون از فایل اصلی برنامه فراهم می‌کند.","HTTPException برای بازگرداندن خطای HTTP استفاده می‌شود.","BaseModel مدل ورودی Pydantic را تعریف می‌کند.","Field محدودیت‌های داده را تعیین می‌کند.","router با پیشوند /users ساخته می‌شود؛ این پیشوند به مسیرهای تعریف‌شده در آن اضافه خواهد شد.","tags نام گروه مسیرها را در مستندات تعاملی مشخص می‌کند.","UserInput مدل ورودی ایجاد کاربر است.","name باید بین 2 تا 50 نویسه باشد.","users دیکشنری نمونه کاربران در حافظه است.","مسیر router.get با prefix نهایی GET /users/ خواهد بود.","list_users مقدارهای دیکشنری را به شکل فهرست برمی‌گرداند.","مسیر دوم با ترکیب prefix و الگوی مسیر به GET /users/{user_id} تبدیل می‌شود.","user_id از مسیر URL دریافت می‌شود.","users.get کاربر را بر اساس شناسه جست‌وجو می‌کند.","اگر کاربر وجود نداشته باشد، پاسخ 404 ارسال می‌شود.","در صورت وجود، رکورد کاربر برگردانده می‌شود.","مسیر POST با prefix نهایی POST /users/ خواهد بود.","تابع create_user داده ورودی اعتبارسنجی‌شده را می‌گیرد.","max(users, default=0) بزرگ‌ترین شناسه موجود را پیدا می‌کند و اگر دیکشنری خالی باشد صفر می‌دهد.","یک واحد به شناسه بزرگ‌تر افزوده می‌شود تا شناسه تازه ساخته شود.","رکورد جدید ساخته می‌شود.","کاربر در دیکشنری ذخیره می‌شود.","رکورد ایجادشده برگردانده می‌شود.","بخش دوم باید در فایل اصلی main.py قرار بگیرد.","FastAPI برنامه اصلی را می‌سازد.","router کاربران با نام users_router وارد می‌شود تا نام متغیر با ماژول اشتباه نشود.","app نمونه برنامه اصلی است.","include_router مسیرهای تعریف‌شده در router کاربران را به برنامه اصلی متصل می‌کند.","ساختار پروژه باید پوشه routers و فایل __init__.py را داشته باشد؛ فایل __init__.py می‌تواند خالی باشد.","دستور اجرا باید از پوشه project اجرا شود تا واردسازی routers.users درست انجام شود.","Uvicorn فایل main.py و شیء app را اجرا می‌کند.","صفحه /docs مسیرهای ثبت‌شده در router را نمایش می‌دهد.","این نمونه از دیکشنری حافظه‌ای استفاده می‌کند تا تمرکز بر معماری مسیرها باشد؛ برای ذخیره پایدار، لایه SQLite یا مخزن داده جداگانه اضافه کنید.","برای اجرا fastapi و uvicorn نصب باشند."],"practice":"یک فایل routers/products.py بساز، برای آن APIRouter با prefix برابر /products تعریف کن و سپس router محصولات را با include_router به main.py اضافه کن."},
{"id":191,"cat":"API","title":"ساخت API مدیریت سفارش‌های فروشگاه با FastAPI و SQLite","level":"حرفه‌ای","goal":"ساخت endpoint ثبت سفارش که وجود کاربر و محصول را بررسی کند، سفارش را در SQLite ذخیره کند و قیمت محصول را از پایگاه داده بخواند.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\nclass OrderInput(BaseModel):\n    user_id: int = Field(gt=0)\n    product_id: int = Field(gt=0)\n    quantity: int = Field(gt=0, le=1000)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\ndef init_db():\n    with closing(connect_db()) as connection:\n        connection.execute(\"CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT NOT NULL)\")\n        connection.execute(\"CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price REAL NOT NULL CHECK(price > 0))\")\n        connection.execute(\"\"\"CREATE TABLE IF NOT EXISTS orders (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            user_id INTEGER NOT NULL,\n            product_id INTEGER NOT NULL,\n            quantity INTEGER NOT NULL CHECK(quantity > 0),\n            total REAL NOT NULL,\n            FOREIGN KEY(user_id) REFERENCES users(id),\n            FOREIGN KEY(product_id) REFERENCES products(id)\n        )\"\"\")\n        connection.commit()\n\ninit_db()\n\n@app.post(\"/orders\", status_code=status.HTTP_201_CREATED)\ndef create_order(data: OrderInput):\n    with closing(connect_db()) as connection:\n        user = connection.execute(\"SELECT id FROM users WHERE id = ?\", (data.user_id,)).fetchone()\n        product = connection.execute(\"SELECT id, price FROM products WHERE id = ?\", (data.product_id,)).fetchone()\n        if user is None:\n            raise HTTPException(status_code=404, detail=\"User not found\")\n        if product is None:\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        total = product[\"price\"] * data.quantity\n        cursor = connection.execute(\n            \"INSERT INTO orders (user_id, product_id, quantity, total) VALUES (?, ?, ?, ?)\",\n            (data.user_id, data.product_id, data.quantity, total)\n        )\n        connection.commit()\n        return {\"id\": cursor.lastrowid, \"user_id\": data.user_id,\n                \"product_id\": data.product_id, \"quantity\": data.quantity, \"total\": total}\n\n# Add sample rows to users and products before sending a request.\n# Run: uvicorn main:app --reload","output":"فرض کنید users دارای کاربر 1 و products دارای محصول 2 با قیمت 25.5 باشد.\n\nPOST /orders\nRequest: {\"user_id\":1,\"product_id\":2,\"quantity\":3}\n201 Created\n{\n  \"id\": 1,\n  \"user_id\": 1,\n  \"product_id\": 2,\n  \"quantity\": 3,\n  \"total\": 76.5\n}\n\nشناسه کاربر یا محصول ناموجود: 404 Not Found","lines":["sqlite3 رابط استاندارد پایتون برای پایگاه داده SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI برای ساخت API استفاده می‌شود.","HTTPException پاسخ خطای HTTP ایجاد می‌کند.","status کدهای استاندارد وضعیت HTTP را فراهم می‌کند.","BaseModel مدل ورودی Pydantic را می‌سازد.","Field محدودیت‌های داده ورودی را تعیین می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","OrderInput مدل درخواست ثبت سفارش را تعریف می‌کند.","user_id شناسه کاربر را می‌گیرد و gt=0 عددهای صفر و منفی را رد می‌کند.","product_id شناسه محصول را می‌گیرد و باید مثبت باشد.","quantity تعداد محصول را می‌گیرد و باید بین 1 و 1000 باشد.","connect_db اتصال تازه به پایگاه داده ایجاد می‌کند.","sqlite3.connect فایل shop.db را باز یا در صورت نبودن ایجاد می‌کند.","row_factory اجازه می‌دهد ستون‌ها با نام خوانده شوند.","تابع اتصال را برمی‌گرداند.","init_db مسئول ایجاد جدول‌های موردنیاز است.","اتصال در بلوک closing باز و در پایان بسته می‌شود.","جدول users برای نگهداری کاربران ایجاد می‌شود؛ اگر وجود داشته باشد دوباره ساخته نمی‌شود.","جدول products محصولات و قیمت آن‌ها را نگه می‌دارد.","جدول orders هر سفارش را به یک کاربر و یک محصول پیوند می‌دهد.","id شناسه خودافزای سفارش است.","user_id و product_id شناسه‌های مرتبط و اجباری‌اند.","quantity تعداد سفارش را نگه می‌دارد و قید CHECK مقدار مثبت را الزامی می‌کند.","total مبلغ کل سفارش را ذخیره می‌کند.","FOREIGN KEY رابطه ارجاعی با جدول کاربران را تعریف می‌کند.","FOREIGN KEY دوم سفارش را به محصول پیوند می‌دهد.","execute دستور ساخت جدول سفارش را اجرا می‌کند.","commit تغییرات ساخت جدول را ثبت می‌کند.","init_db در زمان بارگذاری برنامه، جدول‌ها را آماده می‌کند.","post مسیر POST /orders را برای ثبت سفارش می‌سازد.","status_code کد 201 را برای ایجاد موفق سفارش تعیین می‌کند.","تابع داده اعتبارسنجی‌شده سفارش را دریافت می‌کند.","اتصال پایگاه داده باز می‌شود و در پایان بسته خواهد شد.","SELECT بررسی می‌کند کاربر با شناسه داده‌شده وجود دارد یا نه.","پارامتر شناسه با placeholder ارسال می‌شود، نه با چسباندن متن ورودی به SQL.","SELECT شناسه و قیمت محصول را از جدول محصولات می‌خواند.","اگر کاربر پیدا نشود، خطای 404 برگردانده می‌شود.","اگر محصول پیدا نشود، خطای 404 برگردانده می‌شود.","قیمت کل از قیمت ذخیره‌شده محصول ضرب‌در تعداد محاسبه می‌شود؛ قیمت از درخواست کاربر گرفته نمی‌شود.","INSERT سفارش را با شناسه‌های مرتبط، تعداد و مبلغ کل ثبت می‌کند.","چهار placeholder برای چهار مقدار SQL وجود دارد.","tuple مقدارها را به شکل پارامتر امن به SQLite می‌دهد.","commit سفارش را در پایگاه داده ثبت می‌کند.","lastrowid شناسه تازه ساخته‌شده سفارش را برمی‌گرداند.","دیکشنری پاسخ اطلاعات سفارش تازه را به مشتری API می‌دهد.","برای آزمایش باید ابتدا یک کاربر و یک محصول در جدول‌های مربوط وجود داشته باشد.","دستور اجرای Uvicorn فرض می‌کند فایل برنامه main.py نام دارد.","برای اجرای API باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است.","برای فعال‌شدن بررسی خودکار کلیدهای خارجی در SQLite، در هر اتصال باید PRAGMA foreign_keys = ON اجرا شود؛ این موضوع در درس بعدی بررسی می‌شود."],"practice":"یک فیلد note اختیاری به سفارش اضافه کن و آن را در جدول orders و مدل ورودی ذخیره کن؛ برای مقدار خالی یک مقدار پیش‌فرض مناسب تعیین کن."},
{"id":192,"cat":"API","title":"ارتباط محصولات و دسته‌بندی‌ها با رابطه یک‌به‌چند","level":"حرفه‌ای","goal":"ساخت جدول categories و افزودن category_id به محصولات تا هر دسته بتواند چند محصول داشته باشد و هر محصول به یک دسته تعلق بگیرد.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"catalog.db\"\n\nclass CategoryInput(BaseModel):\n    name: str = Field(min_length=2, max_length=60)\n\nclass ProductInput(BaseModel):\n    name: str = Field(min_length=2, max_length=80)\n    price: float = Field(gt=0)\n    category_id: int = Field(gt=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"PRAGMA foreign_keys = ON\")\n    return connection\n\nwith closing(connect_db()) as connection:\n    connection.execute(\"CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE)\")\n    connection.execute(\"\"\"CREATE TABLE IF NOT EXISTS products (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        name TEXT NOT NULL,\n        price REAL NOT NULL CHECK(price > 0),\n        category_id INTEGER NOT NULL,\n        FOREIGN KEY(category_id) REFERENCES categories(id)\n    )\"\"\")\n    connection.commit()\n\n@app.post(\"/categories\")\ndef create_category(data: CategoryInput):\n    try:\n        with closing(connect_db()) as connection:\n            cursor = connection.execute(\"INSERT INTO categories (name) VALUES (?)\", (data.name,))\n            connection.commit()\n            return {\"id\": cursor.lastrowid, \"name\": data.name}\n    except sqlite3.IntegrityError:\n        raise HTTPException(status_code=409, detail=\"Category already exists\")\n\n@app.post(\"/products\")\ndef create_product(data: ProductInput):\n    with closing(connect_db()) as connection:\n        category = connection.execute(\"SELECT id FROM categories WHERE id = ?\", (data.category_id,)).fetchone()\n        if category is None:\n            raise HTTPException(status_code=404, detail=\"Category not found\")\n        cursor = connection.execute(\n            \"INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)\",\n            (data.name, data.price, data.category_id)\n        )\n        connection.commit()\n        return {\"id\": cursor.lastrowid, **data.model_dump()}\n\n@app.get(\"/categories/{category_id}/products\")\ndef category_products(category_id: int):\n    with closing(connect_db()) as connection:\n        rows = connection.execute(\n            \"SELECT id, name, price FROM products WHERE category_id = ? ORDER BY id\",\n            (category_id,)\n        ).fetchall()\n    return [dict(row) for row in rows]\n\n# Run: uvicorn main:app --reload","output":"POST /categories\n{\"name\":\"Accessories\"}\n201/200 OK -> {\"id\":1,\"name\":\"Accessories\"}\n\nPOST /products\n{\"name\":\"Keyboard\",\"price\":25.5,\"category_id\":1}\n200 OK -> {\"id\":1,\"name\":\"Keyboard\",\"price\":25.5,\"category_id\":1}\n\nGET /categories/1/products\n200 OK -> [{\"id\":1,\"name\":\"Keyboard\",\"price\":25.5}]","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را پس از پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای پاسخ خطا استفاده می‌شود.","BaseModel مدل‌های داده Pydantic را تعریف می‌کند.","Field محدودیت ورودی را مشخص می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده کاتالوگ است.","CategoryInput مدل ورودی دسته‌بندی است.","نام دسته‌بندی باید بین 2 تا 60 نویسه باشد.","ProductInput مدل ورودی محصول است.","نام محصول باید بین 2 تا 80 نویسه باشد.","قیمت باید بزرگ‌تر از صفر باشد.","category_id شناسه دسته‌بندی مرتبط را می‌گیرد و باید مثبت باشد.","connect_db اتصال به SQLite را می‌سازد.","sqlite3.connect فایل catalog.db را باز یا ایجاد می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row درمی‌آورد.","PRAGMA foreign_keys = ON بررسی کلیدهای خارجی را برای همین اتصال فعال می‌کند؛ باید برای هر اتصال اجرا شود.","تابع اتصال را برمی‌گرداند.","در آغاز برنامه، جدول categories در صورت نبودن ساخته می‌شود.","id کلید اصلی خودافزا برای دسته‌بندی است.","name نام دسته است و UNIQUE از ثبت نام تکراری جلوگیری می‌کند.","جدول products در صورت نبودن ساخته می‌شود.","id شناسه محصول است.","name نام محصول را نگه می‌دارد.","price قیمت مثبت محصول را نگه می‌دارد.","category_id شناسه دسته‌بندی هر محصول است.","FOREIGN KEY این ستون را به id جدول categories مرتبط می‌کند.","commit تغییرات ساخت جدول را ثبت می‌کند.","مسیر POST /categories برای ساخت دسته‌بندی است.","تابع داده معتبر دسته‌بندی را دریافت می‌کند.","try اجرای عملیاتی را آغاز می‌کند تا خطای یکتایی مدیریت شود.","اتصال پایگاه داده باز می‌شود و پس از بلوک بسته می‌شود.","INSERT نام دسته‌بندی را با placeholder ثبت می‌کند.","lastrowid شناسه تازه ساخته‌شده را می‌دهد.","commit ثبت دسته‌بندی را نهایی می‌کند.","دیکشنری شناسه و نام دسته را برمی‌گرداند.","IntegrityError برای نقض قیدهای پایگاه داده، مانند نام تکراری، رخ می‌دهد.","در صورت نام تکراری، API پاسخ 409 Conflict می‌دهد.","مسیر POST /products برای ساخت محصول است.","SELECT بررسی می‌کند دسته‌بندی موردنظر وجود دارد.","اگر دسته‌بندی وجود نداشته باشد، پاسخ 404 داده می‌شود.","INSERT محصول را به همراه شناسه دسته‌بندی ثبت می‌کند.","پارامترهای SQL جداگانه ارسال می‌شوند تا ورودی به متن دستور تبدیل نشود.","commit محصول را ثبت می‌کند.","پاسخ شامل شناسه تازه و فیلدهای داده ورودی است؛ model_dump داده مدل را به دیکشنری تبدیل می‌کند.","مسیر GET دسته‌بندی، فهرست محصولات همان دسته را می‌گیرد.","SELECT فقط محصولات دارای category_id مشخص را انتخاب می‌کند.","ORDER BY id ترتیب محصولات را تعیین می‌کند.","fetchall همه محصولات مرتبط را دریافت می‌کند.","list comprehension ردیف‌ها را به دیکشنری تبدیل می‌کند.","رابطه یک‌به‌چند یعنی یک دسته‌بندی می‌تواند چند محصول داشته باشد، اما هر محصول در این طراحی یک دسته دارد.","برای اجرای نمونه fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است.","کد از model_dump در Pydantic نسخه 2 استفاده می‌کند."],"practice":"یک مسیر GET /categories بساز که همه دسته‌بندی‌ها را همراه تعداد محصولات هر دسته برگرداند؛ برای شمارش از LEFT JOIN و GROUP BY استفاده کن."},
{"id":193,"cat":"API","title":"فعال‌سازی و آزمایش Foreign Key در SQLite","level":"حرفه‌ای","goal":"درک کلید خارجی و فعال‌سازی آن در هر اتصال SQLite برای جلوگیری از ثبت رکوردی که به والد ناموجود اشاره می‌کند.","code":"import sqlite3\nfrom contextlib import closing\n\nDATABASE = \"relations.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"PRAGMA foreign_keys = ON\")\n    return connection\n\ndef init_db():\n    with closing(connect_db()) as connection:\n        connection.execute(\"CREATE TABLE IF NOT EXISTS departments (id INTEGER PRIMARY KEY, name TEXT NOT NULL)\")\n        connection.execute(\"\"\"CREATE TABLE IF NOT EXISTS employees (\n            id INTEGER PRIMARY KEY,\n            name TEXT NOT NULL,\n            department_id INTEGER NOT NULL,\n            FOREIGN KEY(department_id) REFERENCES departments(id)\n        )\"\"\")\n        connection.execute(\"INSERT OR IGNORE INTO departments (id, name) VALUES (1, 'Engineering')\")\n        connection.commit()\n\ndef add_employee(name, department_id):\n    with closing(connect_db()) as connection:\n        connection.execute(\n            \"INSERT INTO employees (name, department_id) VALUES (?, ?)\",\n            (name, department_id)\n        )\n        connection.commit()\n\ninit_db()\nadd_employee(\"Sara\", 1)\n\ntry:\n    add_employee(\"Ali\", 999)\nexcept sqlite3.IntegrityError as error:\n    print(\"Foreign key error:\", error)\n\nwith closing(connect_db()) as connection:\n    rows = connection.execute(\"\"\"\n        SELECT employees.name, departments.name AS department\n        FROM employees\n        JOIN departments ON employees.department_id = departments.id\n    \"\"\").fetchall()\n    for row in rows:\n        print(dict(row))","output":"Foreign key error: FOREIGN KEY constraint failed\n{'name': 'Sara', 'department': 'Engineering'}\n\nنکته: اجرای دوباره برنامه ممکن است کارمند Sara را دوباره اضافه کند؛ برای جلوگیری از تکرار، می‌توان ستون یکتا یا بررسی پیش از INSERT افزود.","lines":["sqlite3 ماژول استاندارد پایتون برای SQLite است.","closing اتصال را پس از بلوک with می‌بندد.","DATABASE نام فایل پایگاه داده است.","connect_db اتصال تازه ایجاد می‌کند.","sqlite3.connect فایل relations.db را باز یا ایجاد می‌کند.","row_factory دسترسی به ستون‌ها با نام را فراهم می‌کند.","PRAGMA foreign_keys = ON بررسی کلیدهای خارجی را برای این اتصال روشن می‌کند.","تابع اتصال را برمی‌گرداند.","init_db جدول‌های رابطه را آماده می‌کند.","اتصال در بلوک closing باز و در پایان بسته می‌شود.","جدول departments اطلاعات بخش‌ها را نگه می‌دارد.","جدول employees اطلاعات کارمندان را نگه می‌دارد.","department_id در جدول employees شناسه بخش مرتبط است.","FOREIGN KEY ارتباط department_id با id جدول departments را تعریف می‌کند.","INSERT OR IGNORE بخش نمونه با شناسه 1 را فقط در صورت نبودن آن اضافه می‌کند.","commit تغییرات جدول و داده نمونه را ثبت می‌کند.","add_employee تابع افزودن کارمند است.","اتصال تازه به پایگاه داده باز می‌شود.","INSERT نام کارمند و شناسه بخش را ثبت می‌کند.","دو placeholder مقدارهای ورودی را امن به SQL می‌رسانند.","commit رکورد را ذخیره می‌کند.","init_db ابتدا جدول‌ها و بخش نمونه را آماده می‌کند.","add_employee کارمند Sara را به بخش با شناسه 1 متصل می‌کند.","try بلوک آزمایشی را آغاز می‌کند.","این بار شناسه 999 به‌عنوان بخش والد ارسال می‌شود؛ اگر چنین بخشی وجود نداشته باشد، قید خارجی اجازه ثبت نمی‌دهد.","IntegrityError خطای نقض قید پایگاه داده را دریافت می‌کند.","print پیام خطای کلید خارجی را نمایش می‌دهد.","اتصال تازه برای خواندن داده‌ها باز می‌شود.","SELECT نام کارمند و نام بخش را درخواست می‌کند.","JOIN دو جدول را با شرط تطبیق شناسه بخش به هم وصل می‌کند.","ON شرط اتصال ردیف‌های مرتبط را تعیین می‌کند.","fetchall ردیف‌های مرتبط را دریافت می‌کند.","حلقه for روی هر ردیف نتیجه حرکت می‌کند.","dict ردیف SQLite را به دیکشنری تبدیل می‌کند و print آن را نمایش می‌دهد.","نکته مهم: PRAGMA foreign_keys باید روی هر اتصال جداگانه فعال شود؛ فعال‌کردن آن فقط در یک اتصال کافی نیست.","کلید خارجی از ایجاد ارجاع به رکورد والد ناموجود جلوگیری می‌کند.","برای API نیز می‌توان همین تابع connect_db را در هر endpoint به کار برد؛ بسته fastapi برای این مثال لازم نیست.","برای جلوگیری از ثبت تکراری Sara در اجرای چندباره، می‌توان برای داده نمونه قید UNIQUE تعریف کرد یا قبل از درج وجود رکورد را بررسی کرد."],"practice":"یک جدول projects بساز که هر پروژه به یک department متصل باشد؛ سپس تلاش کن پروژه‌ای با department_id ناموجود ثبت کنی و نتیجه را بررسی کن."},
{"id":194,"cat":"API","title":"نمایش جزئیات سفارش و اقلام آن با JOIN","level":"حرفه‌ای","goal":"ساخت endpoint جزئیات سفارش که اطلاعات کاربر، سفارش و محصول را با JOIN از چند جدول مرتبط دریافت کند.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"PRAGMA foreign_keys = ON\")\n    return connection\n\n@app.get(\"/orders/{order_id}\")\ndef get_order(order_id: int):\n    with closing(connect_db()) as connection:\n        row = connection.execute(\"\"\"\n            SELECT orders.id AS order_id,\n                   users.name AS customer,\n                   products.name AS product,\n                   products.price AS unit_price,\n                   orders.quantity,\n                   orders.total\n            FROM orders\n            JOIN users ON users.id = orders.user_id\n            JOIN products ON products.id = orders.product_id\n            WHERE orders.id = ?\n        \"\"\", (order_id,)).fetchone()\n\n    if row is None:\n        raise HTTPException(status_code=404, detail=\"Order not found\")\n    return dict(row)\n\n# Run: uvicorn main:app --reload\n# Try: GET /orders/1","output":"فرض کنید سفارش شماره 1 برای کاربر Karim و محصول Keyboard با قیمت 25.5 و تعداد 3 ثبت شده باشد.\n\nGET /orders/1\n200 OK\n{\n  \"order_id\": 1,\n  \"customer\": \"Karim\",\n  \"product\": \"Keyboard\",\n  \"unit_price\": 25.5,\n  \"quantity\": 3,\n  \"total\": 76.5\n}\n\nشناسه سفارش ناموجود: 404 Not Found","lines":["sqlite3 ماژول استاندارد پایتون برای پایگاه داده SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI برای ساخت API استفاده می‌شود.","HTTPException خطای HTTP قابل فهم برای مشتری API ایجاد می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است؛ جدول‌های orders و users و products باید از قبل ساخته شده باشند.","connect_db اتصال SQLite را می‌سازد.","sqlite3.connect فایل پایگاه داده را باز می‌کند.","row_factory نتیجه را به شکل sqlite3.Row برمی‌گرداند.","PRAGMA foreign_keys بررسی کلیدهای خارجی را برای این اتصال فعال می‌کند.","تابع اتصال را برمی‌گرداند.","app.get مسیر GET /orders/{order_id} را ثبت می‌کند.","order_id شناسه سفارش را از بخش مسیر URL می‌گیرد.","اتصال در بلوک closing باز و در پایان بسته می‌شود.","SELECT ستون‌های موردنیاز جزئیات سفارش را انتخاب می‌کند.","orders.id با نام مستعار order_id در خروجی نمایش داده می‌شود.","users.name با نام customer در خروجی قرار می‌گیرد.","products.name با نام product نمایش داده می‌شود.","قیمت واحد محصول انتخاب می‌شود.","تعداد سفارش انتخاب می‌شود.","مبلغ کل ذخیره‌شده سفارش انتخاب می‌شود.","FROM orders جدول اصلی پرس‌وجو را تعیین می‌کند.","JOIN users اطلاعات کاربر مرتبط را به سفارش متصل می‌کند.","شرط ON شناسه کاربر سفارش را با شناسه جدول کاربران برابر می‌کند.","JOIN products اطلاعات محصول مرتبط را اضافه می‌کند.","شرط ON شناسه محصول سفارش را با شناسه جدول محصولات برابر می‌کند.","WHERE فقط سفارش دارای شناسه درخواستی را انتخاب می‌کند.","placeholder علامت ? برای مقدار order_id استفاده می‌شود.","tuple مقدار شناسه را جدا از متن SQL می‌فرستد.","fetchone یک ردیف یا None برمی‌گرداند.","اگر سفارش وجود نداشته باشد، خطای 404 ارسال می‌شود.","dict ردیف نتیجه را به دیکشنری قابل تبدیل به JSON تبدیل می‌کند.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py باشد.","در URL نمونه شناسه سفارش 1 درخواست می‌شود.","خروجی فرضی است و به وجود داده‌های هماهنگ در هر سه جدول بستگی دارد.","JOIN داخلی فقط سفارش‌هایی را برمی‌گرداند که رکورد مرتبط کاربر و محصول آن‌ها موجود باشد.","برای اجرای API باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است."],"practice":"مسیر GET /users/{user_id}/orders بساز که همه سفارش‌های یک کاربر را همراه نام محصول و مبلغ کل با JOIN برگرداند."},
{"id":195,"cat":"API","title":"ساخت API یکپارچه فروشگاه با کاربران، محصولات و سفارش‌ها","level":"حرفه‌ای","goal":"ترکیب سه موجودیت کاربران، محصولات و سفارش‌ها در یک API کوچک با SQLite، کلید خارجی، ثبت سفارش و مشاهده فهرست سفارش‌ها.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title=\"Mini Shop API\")\nDATABASE = \"mini_shop.db\"\n\nclass UserInput(BaseModel):\n    name: str = Field(min_length=2, max_length=60)\n\nclass ProductInput(BaseModel):\n    name: str = Field(min_length=2, max_length=80)\n    price: float = Field(gt=0)\n\nclass OrderInput(BaseModel):\n    user_id: int = Field(gt=0)\n    product_id: int = Field(gt=0)\n    quantity: int = Field(gt=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"PRAGMA foreign_keys = ON\")\n    return connection\n\ndef init_db():\n    with closing(connect_db()) as connection:\n        connection.execute(\"CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL)\")\n        connection.execute(\"CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price REAL NOT NULL CHECK(price > 0))\")\n        connection.execute(\"\"\"CREATE TABLE IF NOT EXISTS orders (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            user_id INTEGER NOT NULL,\n            product_id INTEGER NOT NULL,\n            quantity INTEGER NOT NULL CHECK(quantity > 0),\n            total REAL NOT NULL,\n            FOREIGN KEY(user_id) REFERENCES users(id),\n            FOREIGN KEY(product_id) REFERENCES products(id)\n        )\"\"\")\n        connection.commit()\n\ninit_db()\n\n@app.post(\"/users\", status_code=status.HTTP_201_CREATED)\ndef add_user(data: UserInput):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\"INSERT INTO users (name) VALUES (?)\", (data.name,))\n        connection.commit()\n        return {\"id\": cursor.lastrowid, \"name\": data.name}\n\n@app.post(\"/products\", status_code=status.HTTP_201_CREATED)\ndef add_product(data: ProductInput):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\"INSERT INTO products (name, price) VALUES (?, ?)\", (data.name, data.price))\n        connection.commit()\n        return {\"id\": cursor.lastrowid, **data.model_dump()}\n\n@app.post(\"/orders\", status_code=status.HTTP_201_CREATED)\ndef add_order(data: OrderInput):\n    with closing(connect_db()) as connection:\n        user = connection.execute(\"SELECT id FROM users WHERE id = ?\", (data.user_id,)).fetchone()\n        product = connection.execute(\"SELECT id, price FROM products WHERE id = ?\", (data.product_id,)).fetchone()\n        if user is None or product is None:\n            raise HTTPException(status_code=404, detail=\"User or product not found\")\n        total = product[\"price\"] * data.quantity\n        cursor = connection.execute(\n            \"INSERT INTO orders (user_id, product_id, quantity, total) VALUES (?, ?, ?, ?)\",\n            (data.user_id, data.product_id, data.quantity, total)\n        )\n        connection.commit()\n        return {\"id\": cursor.lastrowid, **data.model_dump(), \"total\": total}\n\n@app.get(\"/orders\")\ndef list_orders():\n    with closing(connect_db()) as connection:\n        rows = connection.execute(\"\"\"\n            SELECT orders.id, users.name AS customer,\n                   products.name AS product, orders.quantity, orders.total\n            FROM orders\n            JOIN users ON users.id = orders.user_id\n            JOIN products ON products.id = orders.product_id\n            ORDER BY orders.id DESC\n        \"\"\").fetchall()\n    return [dict(row) for row in rows]\n\n# Run: uvicorn main:app --reload\n# API docs: http://127.0.0.1:8000/docs","output":"نمونه درخواست‌ها به ترتیب:\n\nPOST /users\n{\"name\":\"Karim\"}\n-> {\"id\":1,\"name\":\"Karim\"}\n\nPOST /products\n{\"name\":\"Keyboard\",\"price\":25.5}\n-> {\"id\":1,\"name\":\"Keyboard\",\"price\":25.5}\n\nPOST /orders\n{\"user_id\":1,\"product_id\":1,\"quantity\":2}\n-> {\"id\":1,\"user_id\":1,\"product_id\":1,\"quantity\":2,\"total\":51.0}\n\nGET /orders\n-> [{\"id\":1,\"customer\":\"Karim\",\"product\":\"Keyboard\",\"quantity\":2,\"total\":51.0}]\n\nاین خروجی نمونه پس از اجرای درخواست‌ها روی پایگاه داده خالی است.","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException پاسخ خطای HTTP می‌سازد.","status کدهای وضعیت استاندارد HTTP را فراهم می‌کند.","BaseModel مدل داده ورودی Pydantic را تعریف می‌کند.","Field محدودیت‌های ورودی را تعیین می‌کند.","app برنامه اصلی Mini Shop API است.","DATABASE نام فایل پایگاه داده فروشگاه است.","UserInput مدل ورودی ساخت کاربر است.","نام کاربر باید بین 2 تا 60 نویسه باشد.","ProductInput مدل ورودی محصول است.","نام محصول باید بین 2 تا 80 نویسه باشد.","قیمت محصول باید مثبت باشد.","OrderInput مدل ورودی سفارش است.","user_id شناسه کاربر را دریافت می‌کند و باید مثبت باشد.","product_id شناسه محصول را دریافت می‌کند و باید مثبت باشد.","quantity تعداد محصول را دریافت می‌کند و باید مثبت باشد.","connect_db اتصال جدید به پایگاه داده می‌سازد.","sqlite3.connect فایل mini_shop.db را باز یا ایجاد می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row درمی‌آورد.","PRAGMA foreign_keys = ON بررسی کلیدهای خارجی را برای این اتصال فعال می‌کند.","تابع اتصال را برمی‌گرداند.","init_db سه جدول اصلی فروشگاه را آماده می‌کند.","جدول users اطلاعات مشتریان را نگه می‌دارد.","جدول products اطلاعات کالا و قیمت را نگه می‌دارد.","جدول orders اطلاعات سفارش را نگه می‌دارد.","id شناسه یکتای سفارش است.","user_id و product_id شناسه‌های ارجاعی به جدول‌های کاربران و محصولات هستند.","quantity تعداد سفارش است و قید CHECK آن را مثبت نگه می‌دارد.","total مبلغ کل سفارش را ذخیره می‌کند.","کلید خارجی user_id سفارش را به یک کاربر موجود پیوند می‌دهد.","کلید خارجی product_id سفارش را به یک محصول موجود پیوند می‌دهد.","commit ساخت جدول‌ها را ثبت می‌کند.","init_db در زمان شروع برنامه اجرا می‌شود تا جدول‌ها آماده باشند.","مسیر POST /users برای ایجاد مشتری است.","status_code پاسخ ایجاد موفق را با کد 201 مشخص می‌کند.","add_user داده ورودی معتبر کاربر را دریافت می‌کند.","اتصال پایگاه داده باز می‌شود و پس از بلوک بسته می‌شود.","INSERT نام کاربر را با placeholder ثبت می‌کند.","lastrowid شناسه کاربر تازه را برمی‌گرداند.","commit کاربر را ذخیره می‌کند.","پاسخ شامل شناسه و نام کاربر است.","مسیر POST /products برای ایجاد محصول است.","add_product داده معتبر محصول را دریافت می‌کند.","INSERT نام و قیمت محصول را ذخیره می‌کند.","دو placeholder مقدارها را امن به SQL می‌رسانند.","commit محصول را ذخیره می‌کند.","model_dump داده مدل Pydantic را به دیکشنری تبدیل می‌کند.","مسیر POST /orders برای ثبت سفارش است.","add_order اطلاعات سفارش را دریافت می‌کند.","SELECT بررسی می‌کند کاربر در جدول users وجود داشته باشد.","SELECT دوم محصول و قیمت آن را از جدول products می‌خواند.","اگر کاربر یا محصول وجود نداشته باشد، پاسخ 404 برگردانده می‌شود.","مبلغ کل از قیمت ذخیره‌شده محصول ضرب‌در تعداد محاسبه می‌شود.","INSERT سفارش را همراه شناسه کاربر و محصول، تعداد و مبلغ کل ذخیره می‌کند.","پارامترهای SQL جدا از متن کوئری ارسال می‌شوند.","commit سفارش را ثبت می‌کند.","پاسخ سفارش شامل شناسه تازه و اطلاعات درخواست و مبلغ کل است.","مسیر GET /orders فهرست سفارش‌ها را نمایش می‌دهد.","SELECT اطلاعات سفارش، نام مشتری و نام محصول را کنار هم می‌آورد.","JOIN users اطلاعات مشتری را با شناسه کاربر سفارش پیوند می‌دهد.","JOIN products نام محصول مرتبط را به نتیجه اضافه می‌کند.","ORDER BY orders.id DESC جدیدترین شناسه‌ها را زودتر نمایش می‌دهد.","fetchall همه سفارش‌های حاصل از کوئری را می‌گیرد.","list comprehension هر ردیف را به دیکشنری تبدیل می‌کند.","Uvicorn فایل main.py و شیء app را اجرا می‌کند.","مستندات /docs امکان آزمایش endpointها را از مرورگر فراهم می‌کند.","خروجی نمونه با پایگاه داده خالی و اجرای درخواست‌های درج به ترتیب نشان داده شده است.","PRAGMA باید در هر اتصال اجرا شود تا کنترل کلید خارجی در همه endpointها فعال باشد.","برای اجرا باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است.","این پروژه یک نمونه آموزشی است؛ در برنامه واقعی باید احراز هویت، مدیریت خطا، تراکنش‌های مناسب و آزمون‌ها نیز اضافه شوند."],"practice":"به API یک مسیر GET /products اضافه کن که فهرست محصولات را همراه شناسه و قیمت برگرداند؛ سپس مسیر GET /users/{user_id}/orders را برای مشاهده سفارش‌های یک مشتری بساز."},
{"id":196,"cat":"API","title":"مدیریت موجودی محصولات با FastAPI و SQLite","level":"حرفه‌ای","goal":"ساخت endpoint برای مشاهده و تغییر موجودی یک محصول با اعتبارسنجی مقدار و بررسی وجود محصول.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\nclass StockUpdate(BaseModel):\n    stock: int = Field(ge=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/products/{product_id}/stock\")\ndef get_stock(product_id: int):\n    with closing(connect_db()) as connection:\n        row = connection.execute(\n            \"SELECT id, name, stock FROM products WHERE id = ?\",\n            (product_id,)\n        ).fetchone()\n    if row is None:\n        raise HTTPException(status_code=404, detail=\"Product not found\")\n    return dict(row)\n\n@app.patch(\"/products/{product_id}/stock\")\ndef update_stock(product_id: int, data: StockUpdate):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\n            \"UPDATE products SET stock = ? WHERE id = ?\",\n            (data.stock, product_id)\n        )\n        connection.commit()\n        if cursor.rowcount == 0:\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        row = connection.execute(\n            \"SELECT id, name, stock FROM products WHERE id = ?\",\n            (product_id,)\n        ).fetchone()\n    return dict(row)\n\n# Required products columns: id, name, stock\n# Run: uvicorn main:app --reload","output":"فرض کنید محصول شماره 7 با نام Mouse در جدول موجود باشد.\n\nGET /products/7/stock\n200 OK -> {\"id\":7,\"name\":\"Mouse\",\"stock\":12}\n\nPATCH /products/7/stock\nRequest: {\"stock\":20}\n200 OK -> {\"id\":7,\"name\":\"Mouse\",\"stock\":20}\n\nمقدار stock برابر -1: پاسخ اعتبارسنجی 422\nشناسه ناموجود: 404 Not Found","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI برای ساخت API استفاده می‌شود.","HTTPException پاسخ خطای HTTP ایجاد می‌کند.","BaseModel مدل ورودی Pydantic را تعریف می‌کند.","Field محدودیت مقدار ورودی را مشخص می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","StockUpdate مدل داده درخواست تغییر موجودی است.","stock تعداد موجودی را به صورت عدد صحیح می‌گیرد.","ge=0 مقدار منفی را رد می‌کند؛ بنابراین موجودی نمی‌تواند منفی باشد.","connect_db اتصال تازه SQLite را ایجاد می‌کند.","sqlite3.connect فایل shop.db را باز می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row برمی‌گرداند.","تابع اتصال را تحویل می‌دهد.","مسیر GET موجودی یک محصول را دریافت می‌کند.","product_id شناسه محصول را از مسیر URL می‌گیرد.","اتصال باز می‌شود و در پایان بلوک بسته می‌شود.","SELECT شناسه، نام و موجودی محصول را می‌خواند.","علامت ? محل پارامتر SQL است.","tuple شناسه محصول را جدا از متن SQL می‌فرستد.","fetchone یک ردیف یا None برمی‌گرداند.","اگر محصول پیدا نشود، پاسخ 404 برگردانده می‌شود.","dict ردیف SQLite را به دیکشنری تبدیل می‌کند.","مسیر PATCH برای تغییر بخشی از اطلاعات محصول تعریف شده است.","تابع شناسه محصول و داده اعتبارسنجی‌شده را دریافت می‌کند.","UPDATE مقدار stock را فقط برای محصول دارای شناسه مشخص تغییر می‌دهد.","مقدار موجودی و شناسه با placeholder امن ارسال می‌شوند.","commit تغییر موجودی را ثبت می‌کند.","rowcount تعداد ردیف‌های تغییرکرده را نشان می‌دهد؛ صفر یعنی شناسه محصولی را پیدا نکرده است.","اگر محصولی تغییر نکرده باشد، پاسخ 404 داده می‌شود.","SELECT اطلاعات تازه محصول را می‌خواند.","fetchone ردیف تازه را دریافت می‌کند.","پاسخ شامل شناسه، نام و موجودی جدید است.","جدول products باید ستون stock از نوع عدد صحیح داشته باشد؛ در صورت نبودن باید ساختار جدول را به‌روزرسانی کنید.","برای اجرا fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است.","این نمونه مقدار موجودی را مستقیم تنظیم می‌کند؛ کاهش موجودی هنگام ثبت سفارش در مثال بعدی انجام می‌شود."],"practice":"یک endpoint به نام POST /products/{product_id}/stock/add بساز که یک مقدار مثبت به موجودی فعلی اضافه کند و اگر محصول وجود نداشت 404 بدهد."},
{"id":197,"cat":"API","title":"کاهش خودکار موجودی هنگام ثبت سفارش در FastAPI","level":"حرفه‌ای","goal":"ثبت سفارش تنها در صورتی که موجودی کافی باشد؛ کاهش موجودی و ایجاد سفارش باید با هم انجام شوند تا سفارش ناقص ثبت نشود.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException, status\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\nclass OrderInput(BaseModel):\n    user_id: int = Field(gt=0)\n    product_id: int = Field(gt=0)\n    quantity: int = Field(gt=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"PRAGMA foreign_keys = ON\")\n    return connection\n\n@app.post(\"/orders\", status_code=status.HTTP_201_CREATED)\ndef create_order(data: OrderInput):\n    with closing(connect_db()) as connection:\n        connection.execute(\"BEGIN IMMEDIATE\")\n        product = connection.execute(\n            \"SELECT id, price, stock FROM products WHERE id = ?\",\n            (data.product_id,)\n        ).fetchone()\n        if product is None:\n            connection.rollback()\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        if product[\"stock\"] < data.quantity:\n            connection.rollback()\n            raise HTTPException(status_code=409, detail=\"Insufficient stock\")\n\n        connection.execute(\n            \"UPDATE products SET stock = stock - ? WHERE id = ?\",\n            (data.quantity, data.product_id)\n        )\n        total = product[\"price\"] * data.quantity\n        cursor = connection.execute(\n            \"INSERT INTO orders (user_id, product_id, quantity, total) VALUES (?, ?, ?, ?)\",\n            (data.user_id, data.product_id, data.quantity, total)\n        )\n        connection.commit()\n    return {\"order_id\": cursor.lastrowid, \"quantity\": data.quantity,\n            \"total\": total, \"remaining_stock\": product[\"stock\"] - data.quantity}\n\n# Required tables: products(id, price, stock), orders(user_id, product_id, quantity, total)\n# Run: uvicorn main:app --reload","output":"فرض کنید محصول شماره 2 قیمت 25.5 و موجودی 10 دارد.\n\nPOST /orders\n{\"user_id\":1,\"product_id\":2,\"quantity\":3}\n201 Created\n{\"order_id\":1,\"quantity\":3,\"total\":76.5,\"remaining_stock\":7}\n\nدرخواست سفارش 20 عدد از همان محصول:\n409 Conflict -> {\"detail\":\"Insufficient stock\"}\n\nدر درخواست ناموفق، موجودی کاهش نمی‌یابد.","lines":["sqlite3 کتابخانه استاندارد پایتون برای پایگاه داده SQLite است.","closing اتصال را پس از پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای پاسخ خطای HTTP استفاده می‌شود.","status کدهای وضعیت HTTP را فراهم می‌کند.","BaseModel مدل ورودی Pydantic را تعریف می‌کند.","Field محدودیت ورودی را تعیین می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","OrderInput مدل ورودی سفارش است.","user_id شناسه مشتری است و باید مثبت باشد.","product_id شناسه محصول است و باید مثبت باشد.","quantity تعداد درخواستی است و باید مثبت باشد.","connect_db اتصال جدید به SQLite می‌سازد.","sqlite3.connect فایل پایگاه داده را باز می‌کند.","row_factory دسترسی به ستون‌ها با نام را ممکن می‌کند.","PRAGMA foreign_keys = ON کنترل کلیدهای خارجی را برای این اتصال فعال می‌کند.","تابع اتصال را برمی‌گرداند.","مسیر POST /orders برای ثبت سفارش است.","کد وضعیت موفق ایجاد سفارش 201 است.","تابع داده اعتبارسنجی‌شده سفارش را دریافت می‌کند.","اتصال باز می‌شود و در پایان بسته خواهد شد.","BEGIN IMMEDIATE یک تراکنش نوشتن را آغاز می‌کند و پیش از تغییر داده، قفل نوشتن را می‌گیرد تا دو درخواست هم‌زمان موجودی را به شکل ناسازگار مصرف نکنند.","SELECT قیمت و موجودی محصول را از پایگاه داده می‌خواند.","شناسه محصول با placeholder امن ارسال می‌شود.","fetchone ردیف محصول یا None را برمی‌گرداند.","اگر محصول وجود نداشته باشد، rollback تراکنش را لغو می‌کند.","خطای 404 اعلام می‌کند محصول پیدا نشده است.","اگر موجودی کمتر از تعداد درخواستی باشد، تراکنش لغو می‌شود.","کد 409 Conflict نشان می‌دهد موجودی کافی نیست.","UPDATE موجودی را به اندازه تعداد سفارش کم می‌کند.","مقدار کاهش و شناسه محصول با پارامترهای SQL ارسال می‌شوند.","مبلغ کل از قیمت ذخیره‌شده محصول ضرب‌در تعداد محاسبه می‌شود.","INSERT سفارش را با کاربر، محصول، تعداد و مبلغ کل ایجاد می‌کند.","مقدارهای سفارش با placeholder امن ارسال می‌شوند.","commit هم کاهش موجودی و هم درج سفارش را نهایی می‌کند.","اگر عملیات پیش از commit با خطا متوقف شود، اتصال هنگام بسته‌شدن تراکنش ثبت‌نشده را لغو می‌کند؛ برای خطاهای مدیریت‌شده نیز rollback صریح استفاده شده است.","پاسخ شناسه سفارش، تعداد، مبلغ و موجودی باقی‌مانده را نشان می‌دهد.","جداول products و orders باید ستون‌های نشان‌داده‌شده را داشته باشند و شناسه user_id نیز باید به کاربر معتبر اشاره کند.","برای اجرای API باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است.","تراکنش باعث می‌شود کاهش موجودی و ایجاد سفارش به عنوان یک واحد کاری انجام شوند."],"practice":"اگر درج سفارش به هر دلیل شکست خورد، مطمئن شو موجودی به مقدار قبلی برمی‌گردد؛ سپس یک ستون created_at برای زمان سفارش اضافه کن."},
{"id":198,"cat":"API","title":"مدیریت تراکنش و Rollback در SQLite با FastAPI","level":"حرفه‌ای","goal":"یادگیری تراکنش برای اجرای چند تغییر وابسته؛ اگر هر مرحله شکست خورد همه تغییرات همان تراکنش لغو شوند.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"bank_demo.db\"\n\nclass TransferInput(BaseModel):\n    source_id: int = Field(gt=0)\n    target_id: int = Field(gt=0)\n    amount: float = Field(gt=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\nwith closing(connect_db()) as connection:\n    connection.execute(\"CREATE TABLE IF NOT EXISTS accounts (id INTEGER PRIMARY KEY, owner TEXT NOT NULL, balance REAL NOT NULL CHECK(balance >= 0))\")\n    connection.execute(\"INSERT OR IGNORE INTO accounts (id, owner, balance) VALUES (1, 'Amina', 100)\")\n    connection.execute(\"INSERT OR IGNORE INTO accounts (id, owner, balance) VALUES (2, 'Omid', 40)\")\n    connection.commit()\n\n@app.post(\"/transfers\")\ndef transfer(data: TransferInput):\n    if data.source_id == data.target_id:\n        raise HTTPException(status_code=400, detail=\"Accounts must be different\")\n    with closing(connect_db()) as connection:\n        try:\n            connection.execute(\"BEGIN IMMEDIATE\")\n            source = connection.execute(\n                \"SELECT balance FROM accounts WHERE id = ?\", (data.source_id,)\n            ).fetchone()\n            target = connection.execute(\n                \"SELECT id FROM accounts WHERE id = ?\", (data.target_id,)\n            ).fetchone()\n            if source is None or target is None:\n                raise HTTPException(status_code=404, detail=\"Account not found\")\n            if source[\"balance\"] < data.amount:\n                raise HTTPException(status_code=409, detail=\"Insufficient balance\")\n            connection.execute(\n                \"UPDATE accounts SET balance = balance - ? WHERE id = ?\",\n                (data.amount, data.source_id)\n            )\n            connection.execute(\n                \"UPDATE accounts SET balance = balance + ? WHERE id = ?\",\n                (data.amount, data.target_id)\n            )\n            connection.commit()\n        except Exception:\n            connection.rollback()\n            raise\n    return {\"message\": \"Transfer completed\", \"amount\": data.amount}\n\n# Run: uvicorn main:app --reload","output":"داده اولیه:\nAccount 1: Amina, balance=100\nAccount 2: Omid, balance=40\n\nPOST /transfers\n{\"source_id\":1,\"target_id\":2,\"amount\":25}\n200 OK -> {\"message\":\"Transfer completed\",\"amount\":25}\n\nموجودی پس از انتقال:\nAmina: 75\nOmid: 65\n\nاگر مبلغ از موجودی حساب مبدأ بیشتر باشد، پاسخ 409 داده می‌شود و تغییرات لغو می‌شوند.","lines":["sqlite3 ماژول استاندارد پایتون برای پایگاه داده SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException پاسخ خطای HTTP می‌سازد.","BaseModel مدل ورودی Pydantic را تعریف می‌کند.","Field محدودیت داده را مشخص می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده آزمایشی است.","TransferInput مدل درخواست انتقال را تعریف می‌کند.","source_id شناسه حساب مبدأ است و باید مثبت باشد.","target_id شناسه حساب مقصد است و باید مثبت باشد.","amount مبلغ انتقال است و باید مثبت باشد.","connect_db اتصال SQLite را ایجاد می‌کند.","sqlite3.connect فایل bank_demo.db را باز یا ایجاد می‌کند.","row_factory نتیجه را به شکل sqlite3.Row برمی‌گرداند.","تابع اتصال را برمی‌گرداند.","در آغاز برنامه جدول accounts در صورت نبودن ساخته می‌شود.","id شناسه اصلی حساب است.","owner نام صاحب حساب را نگه می‌دارد.","balance موجودی را نگه می‌دارد و CHECK مانع مقدار منفی می‌شود.","INSERT OR IGNORE حساب Amina را فقط اگر شناسه 1 وجود نداشته باشد اضافه می‌کند.","INSERT OR IGNORE حساب Omid را فقط اگر شناسه 2 وجود نداشته باشد اضافه می‌کند.","commit جدول و داده‌های اولیه را ثبت می‌کند.","مسیر POST /transfers برای درخواست انتقال است.","اگر حساب مبدأ و مقصد یکسان باشند، پاسخ 400 برمی‌گردد.","اتصال پایگاه داده باز می‌شود و در پایان بسته می‌شود.","try بلوک عملیات تراکنشی را آغاز می‌کند.","BEGIN IMMEDIATE تراکنش نوشتن را شروع می‌کند.","SELECT موجودی حساب مبدأ را می‌خواند.","SELECT بررسی می‌کند حساب مقصد وجود داشته باشد.","اگر یکی از حساب‌ها موجود نباشد، خطای 404 ایجاد می‌شود.","اگر موجودی کافی نباشد، خطای 409 ایجاد می‌شود.","UPDATE مبلغ انتقال را از حساب مبدأ کم می‌کند.","UPDATE همان مبلغ را به حساب مقصد اضافه می‌کند.","commit هر دو تغییر را با هم ثبت می‌کند.","اگر هر استثنایی رخ دهد، except اجرا می‌شود.","rollback تمام تغییرات ثبت‌نشده در تراکنش را لغو می‌کند.","raise همان خطا را دوباره به FastAPI می‌فرستد تا پاسخ مناسب ساخته شود.","پاسخ موفقیت انتقال و مبلغ آن را اعلام می‌کند.","در یک تراکنش، کم‌کردن از مبدأ و افزودن به مقصد باید با هم موفق شوند یا هر دو لغو شوند.","این مثال آموزشی برای نمایش تراکنش است و جایگزین سامانه مالی واقعی، احراز هویت و کنترل‌های امنیتی نیست.","برای اجرای API fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است."],"practice":"یک جدول transfer_logs بساز و داخل همان تراکنش، پس از دو UPDATE، رکورد انتقال را ثبت کن؛ اگر درج گزارش شکست خورد، هر دو تغییر موجودی نیز باید rollback شوند."},
{"id":199,"cat":"API","title":"ساخت گزارش فروش با SUM و GROUP BY در FastAPI","level":"حرفه‌ای","goal":"ساخت endpoint گزارش فروش برای محاسبه مجموع درآمد و تعداد سفارش‌ها و گروه‌بندی فروش بر اساس محصول.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/reports/sales\")\ndef sales_report():\n    with closing(connect_db()) as connection:\n        summary = connection.execute(\"\"\"\n            SELECT COUNT(*) AS order_count,\n                   COALESCE(SUM(total), 0) AS revenue\n            FROM orders\n        \"\"\").fetchone()\n        by_product = connection.execute(\"\"\"\n            SELECT products.id AS product_id,\n                   products.name AS product_name,\n                   SUM(orders.quantity) AS units_sold,\n                   SUM(orders.total) AS revenue\n            FROM orders\n            JOIN products ON products.id = orders.product_id\n            GROUP BY products.id, products.name\n            ORDER BY revenue DESC\n        \"\"\").fetchall()\n    return {\n        \"order_count\": summary[\"order_count\"],\n        \"total_revenue\": summary[\"revenue\"],\n        \"products\": [dict(row) for row in by_product]\n    }\n\n# Run: uvicorn main:app --reload","output":"فرض کنید دو سفارش برای Keyboard و یک سفارش برای Mouse ثبت شده باشد.\n\nGET /reports/sales\n200 OK\n{\n  \"order_count\": 3,\n  \"total_revenue\": 151.0,\n  \"products\": [\n    {\"product_id\": 1, \"product_name\": \"Keyboard\", \"units_sold\": 4, \"revenue\": 102.0},\n    {\"product_id\": 2, \"product_name\": \"Mouse\", \"units_sold\": 2, \"revenue\": 49.0}\n  ]\n}\n\nاعداد خروجی نمونه فرضی هستند و به داده‌های واقعی جدول بستگی دارند.","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","connect_db اتصال تازه به SQLite می‌سازد.","sqlite3.connect فایل shop.db را باز می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row درمی‌آورد.","تابع اتصال را برمی‌گرداند.","مسیر GET /reports/sales گزارش فروش را ارائه می‌کند.","تابع sales_report نیازی به پارامتر ورودی ندارد.","اتصال باز می‌شود و پس از بلوک بسته خواهد شد.","SELECT COUNT تعداد سفارش‌ها را می‌شمارد.","AS order_count نام قابل فهمی برای ستون محاسبه‌شده تعیین می‌کند.","COALESCE اگر SUM مقدار NULL برگرداند، عدد صفر را جایگزین می‌کند.","SUM(total) مجموع مبلغ کل سفارش‌ها را محاسبه می‌کند.","FROM orders محاسبه را روی جدول سفارش‌ها انجام می‌دهد.","fetchone یک ردیف شامل شمارش و درآمد کلی را برمی‌گرداند.","کوئری دوم گزارش را به تفکیک محصول می‌سازد.","products.id شناسه محصول را در نتیجه قرار می‌دهد.","products.name نام محصول را در نتیجه قرار می‌دهد.","SUM(orders.quantity) تعداد کل واحدهای فروخته‌شده را برای هر محصول محاسبه می‌کند.","SUM(orders.total) درآمد هر محصول را محاسبه می‌کند.","JOIN محصولات را با سفارش‌های مربوط به آن‌ها پیوند می‌دهد.","ON شناسه محصول در جدول محصولات را با product_id سفارش برابر می‌کند.","GROUP BY سفارش‌ها را بر اساس شناسه و نام محصول گروه‌بندی می‌کند.","ORDER BY revenue DESC محصول دارای درآمد بیشتر را زودتر نمایش می‌دهد.","fetchall همه ردیف‌های گروه‌بندی‌شده را دریافت می‌کند.","پاسخ شامل تعداد سفارش، درآمد کل و گزارش هر محصول است.","summary با نام ستون‌ها مقدارهای محاسبه‌شده را می‌خواند.","list comprehension هر ردیف محصول را به دیکشنری تبدیل می‌کند.","Uvicorn فایل main.py و شیء app را اجرا می‌کند.","خروجی نمونه فقط برای نمایش شکل پاسخ است؛ مقدار واقعی به داده‌های orders و products بستگی دارد.","اگر جدول orders خالی باشد، COUNT برابر صفر و COALESCE درآمد را صفر می‌کند.","برای اجرای API باید fastapi و uvicorn نصب باشند؛ sqlite3 همراه پایتون است.","برای گزارش دقیق مالی، نوع داده پولی و قواعد گردکردن باید در طراحی واقعی با دقت انتخاب شوند."],"practice":"پارامتر اختیاری start_date و end_date به گزارش اضافه کن و با شرط WHERE فقط سفارش‌های بازه زمانی انتخاب‌شده را جمع بزن؛ ابتدا ستون created_at را به جدول سفارش‌ها اضافه کن."},
{"id":200,"cat":"API","title":"جست‌وجو و فیلتر سفارش‌ها با پارامترهای FastAPI","level":"حرفه‌ای","goal":"ساخت endpoint جست‌وجوی سفارش‌ها با فیلتر شناسه کاربر، شناسه محصول و محدودیت تعداد نتایج؛ شرط‌ها به‌صورت امن و پویا ساخته می‌شوند.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, Query\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/orders/search\")\ndef search_orders(\n    user_id: int | None = Query(default=None, gt=0),\n    product_id: int | None = Query(default=None, gt=0),\n    limit: int = Query(default=20, ge=1, le=100)\n):\n    conditions = []\n    parameters = []\n\n    if user_id is not None:\n        conditions.append(\"orders.user_id = ?\")\n        parameters.append(user_id)\n    if product_id is not None:\n        conditions.append(\"orders.product_id = ?\")\n        parameters.append(product_id)\n\n    sql = \"\"\"\n        SELECT orders.id, users.name AS customer,\n               products.name AS product, orders.quantity, orders.total\n        FROM orders\n        JOIN users ON users.id = orders.user_id\n        JOIN products ON products.id = orders.product_id\n    \"\"\"\n    if conditions:\n        sql += \" WHERE \" + \" AND \".join(conditions)\n    sql += \" ORDER BY orders.id DESC LIMIT ?\"\n    parameters.append(limit)\n\n    with closing(connect_db()) as connection:\n        rows = connection.execute(sql, parameters).fetchall()\n    return [dict(row) for row in rows]\n\n# Run: uvicorn main:app --reload\n# Try: GET /orders/search?user_id=1&limit=10","output":"GET /orders/search?user_id=1&limit=10\n200 OK\n[\n  {\"id\":5,\"customer\":\"Karim\",\"product\":\"Keyboard\",\"quantity\":2,\"total\":51.0},\n  {\"id\":2,\"customer\":\"Karim\",\"product\":\"Mouse\",\"quantity\":1,\"total\":12.5}\n]\n\nGET /orders/search?product_id=2\nفقط سفارش‌های محصول شماره 2 برگردانده می‌شوند.\n\nبدون هیچ فیلتر، آخرین 20 سفارش برگردانده می‌شود.\n\nخروجی‌ها نمونه‌اند و به داده‌های موجود در پایگاه داده بستگی دارند.","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را پس از بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","Query پارامترهای URL را تعریف و اعتبارسنجی می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","connect_db اتصال تازه SQLite را ایجاد می‌کند.","sqlite3.connect فایل پایگاه داده را باز می‌کند.","row_factory نتیجه را به شکل sqlite3.Row برمی‌گرداند.","تابع اتصال را تحویل می‌دهد.","مسیر GET /orders/search برای جست‌وجوی سفارش‌ها است.","user_id پارامتر اختیاری فیلتر مشتری است؛ None یعنی فیلتر مشتری اعمال نشود.","علامت | None اجازه می‌دهد مقدار پارامتر عدد صحیح یا None باشد؛ این نگارش در Python 3.10 و جدیدتر پشتیبانی می‌شود.","product_id پارامتر اختیاری فیلتر محصول است.","limit تعداد بیشینه نتایج را تعیین می‌کند.","default=20 مقدار پیش‌فرض را 20 می‌گذارد.","ge=1 و le=100 مقدار limit را به بازه 1 تا 100 محدود می‌کنند.","conditions فهرست شرط‌های SQL را نگه می‌دارد.","parameters فهرست مقدارهای متناظر با placeholderها را نگه می‌دارد.","اگر user_id ارسال شده باشد، شرط شناسه مشتری به فهرست افزوده می‌شود.","شرط از placeholder استفاده می‌کند و مقدار ورودی مستقیماً وارد متن SQL نمی‌شود.","شناسه مشتری به فهرست پارامترها اضافه می‌شود.","اگر product_id ارسال شده باشد، شرط محصول نیز اضافه می‌شود.","شناسه محصول به‌عنوان پارامتر جداگانه ذخیره می‌شود.","کوئری پایه اطلاعات سفارش، نام مشتری و نام محصول را انتخاب می‌کند.","JOIN جدول users را با شناسه مشتری سفارش متصل می‌کند.","JOIN جدول products را با شناسه محصول سفارش متصل می‌کند.","اگر حداقل یک شرط وجود داشته باشد، بخش WHERE به کوئری اضافه می‌شود.","AND شرط‌های انتخاب‌شده را هم‌زمان اعمال می‌کند.","ORDER BY شناسه سفارش را نزولی مرتب می‌کند تا جدیدترین سفارش‌ها زودتر باشند.","LIMIT تعداد نتایج را محدود می‌کند.","limit نیز به فهرست پارامترهای SQL افزوده می‌شود.","اتصال باز می‌شود و پس از بلوک بسته می‌شود.","execute کوئری نهایی و پارامترهای جداگانه را اجرا می‌کند.","fetchall ردیف‌های منطبق را دریافت می‌کند.","list comprehension ردیف‌ها را به دیکشنری تبدیل می‌کند.","Uvicorn فایل main.py و شیء app را اجرا می‌کند.","URL نمونه سفارش‌های کاربر شماره 1 را با حداکثر ده نتیجه می‌گیرد.","اگر فقط product_id داده شود، فیلتر محصول اعمال می‌شود.","اگر هیچ فیلتر داده نشود، آخرین تعداد پیش‌فرض سفارش‌ها برگردانده می‌شود.","جدول‌های orders و users و products باید از قبل وجود داشته باشند و ستون‌های استفاده‌شده را داشته باشند.","برای اجرا fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است.","ساخت نام ستون‌ها و شرط‌ها از رشته‌های ثابت برنامه انجام می‌شود؛ مقادیر ورودی فقط از طریق پارامترهای SQL ارسال می‌شوند.","این نمونه از نگارش نوعی Python 3.10+ استفاده می‌کند."],"practice":"یک پارامتر min_total اضافه کن تا سفارش‌هایی که total آن‌ها از مبلغ تعیین‌شده بیشتر یا برابر است نمایش داده شوند؛ مقدار را با placeholder SQL ارسال کن."},
{"id":201,"cat":"API","title":"ویرایش اطلاعات محصول با درخواست PUT در FastAPI","level":"حرفه‌ای","goal":"ساخت endpoint ویرایش کامل اطلاعات محصول با مدل Pydantic، بررسی شناسه و کوئری امن SQLite.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\nclass ProductUpdate(BaseModel):\n    name: str = Field(min_length=2, max_length=80)\n    price: float = Field(gt=0)\n    stock: int = Field(ge=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.put(\"/products/{product_id}\")\ndef update_product(product_id: int, data: ProductUpdate):\n    with closing(connect_db()) as connection:\n        cursor = connection.execute(\n            \"UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?\",\n            (data.name, data.price, data.stock, product_id)\n        )\n        if cursor.rowcount == 0:\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        connection.commit()\n        row = connection.execute(\n            \"SELECT id, name, price, stock FROM products WHERE id = ?\",\n            (product_id,)\n        ).fetchone()\n    return dict(row)\n\n# Required table columns: id, name, price, stock\n# Run: uvicorn main:app --reload","output":"فرض کنید محصول شماره 3 از قبل وجود دارد.\n\nPUT /products/3\n{\"name\":\"Wireless Mouse\",\"price\":18.5,\"stock\":25}\n\n200 OK\n{\"id\":3,\"name\":\"Wireless Mouse\",\"price\":18.5,\"stock\":25}\n\nشناسه ناموجود: 404 Not Found\nقیمت منفی یا موجودی منفی: 422 Validation Error","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای ارسال خطای HTTP استفاده می‌شود.","BaseModel مدل ورودی Pydantic را تعریف می‌کند.","Field محدودیت‌های داده ورودی را مشخص می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","ProductUpdate مدل داده‌هایی است که برای ویرایش کامل محصول لازم‌اند.","name نام محصول است و باید بین 2 تا 80 نویسه باشد.","price قیمت محصول است و باید بزرگ‌تر از صفر باشد.","stock موجودی محصول است و نباید منفی باشد.","connect_db اتصال تازه SQLite را می‌سازد.","sqlite3.connect فایل shop.db را باز می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row برمی‌گرداند.","تابع اتصال را تحویل می‌دهد.","put مسیر HTTP PUT را ثبت می‌کند؛ این روش معمولاً برای جایگزینی مجموعه فیلدهای قابل ویرایش استفاده می‌شود.","product_id شناسه محصول را از مسیر URL می‌گیرد.","data داده اعتبارسنجی‌شده مدل ProductUpdate است.","اتصال پایگاه داده باز می‌شود و در پایان بسته خواهد شد.","UPDATE ستون‌های نام، قیمت و موجودی را تغییر می‌دهد.","چهار placeholder برای سه مقدار جدید و شناسه محصول وجود دارد.","tuple مقدارهای ورودی را جدا از متن SQL ارسال می‌کند.","rowcount تعداد ردیف‌های تغییرکرده را نشان می‌دهد؛ صفر یعنی محصولی با این شناسه پیدا نشده است.","در صورت نبودن محصول، پاسخ 404 برگردانده می‌شود.","commit تغییرات را در پایگاه داده ثبت می‌کند.","SELECT نسخه به‌روزشده محصول را می‌خواند.","fetchone ردیف محصول را دریافت می‌کند.","dict ردیف SQLite را به دیکشنری پاسخ تبدیل می‌کند.","جدول products باید ستون‌های id و name و price و stock را داشته باشد.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py نام داشته باشد.","PUT در این مثال همه فیلدهای تعریف‌شده در مدل را لازم دارد؛ برای ویرایش جزئی می‌توان PATCH و فیلدهای اختیاری طراحی کرد.","برای اجرا fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است."],"practice":"یک مدل ProductPatch بساز که name و price و stock اختیاری باشند؛ با PATCH فقط فیلدهای ارسال‌شده را تغییر بده و برای فیلدهای ارسال‌نشده مقدار قبلی را نگه دار."},
{"id":202,"cat":"API","title":"حذف محصول با DELETE و بررسی وابستگی سفارش‌ها","level":"حرفه‌ای","goal":"ساخت endpoint حذف محصول و مدیریت محدودیت کلید خارجی؛ محصولی که در سفارش‌ها استفاده شده است نباید بی‌احتیاط حذف شود.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    connection.execute(\"PRAGMA foreign_keys = ON\")\n    return connection\n\n@app.delete(\"/products/{product_id}\")\ndef delete_product(product_id: int):\n    with closing(connect_db()) as connection:\n        row = connection.execute(\n            \"SELECT id FROM products WHERE id = ?\", (product_id,)\n        ).fetchone()\n        if row is None:\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        try:\n            connection.execute(\"DELETE FROM products WHERE id = ?\", (product_id,))\n            connection.commit()\n        except sqlite3.IntegrityError:\n            connection.rollback()\n            raise HTTPException(\n                status_code=409,\n                detail=\"Product is referenced by existing orders\"\n            )\n    return {\"message\": \"Product deleted\", \"product_id\": product_id}\n\n# products table should be referenced by orders.product_id\n# Configure FOREIGN KEY without ON DELETE CASCADE to protect order history.\n# Run: uvicorn main:app --reload","output":"DELETE /products/8\n200 OK\n{\"message\":\"Product deleted\",\"product_id\":8}\n\nاگر محصول در جدول orders استفاده شده باشد:\n409 Conflict\n{\"detail\":\"Product is referenced by existing orders\"}\n\nشناسه ناموجود: 404 Not Found","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException پاسخ خطای HTTP ایجاد می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","connect_db اتصال تازه SQLite را ایجاد می‌کند.","sqlite3.connect فایل پایگاه داده را باز می‌کند.","row_factory نتیجه را به شکل sqlite3.Row برمی‌گرداند.","PRAGMA foreign_keys = ON بررسی کلیدهای خارجی را برای همین اتصال فعال می‌کند.","تابع اتصال را برمی‌گرداند.","delete مسیر HTTP DELETE را برای شناسه محصول ثبت می‌کند.","product_id شناسه محصول را از مسیر URL می‌گیرد.","اتصال پایگاه داده باز می‌شود و در پایان بسته خواهد شد.","SELECT بررسی می‌کند محصول موردنظر وجود داشته باشد.","placeholder شناسه را جدا از متن SQL ارسال می‌کند.","fetchone ردیف محصول یا None را برمی‌گرداند.","اگر محصول وجود نداشته باشد، پاسخ 404 برگردانده می‌شود.","try عملیات حذف را آغاز می‌کند تا محدودیت کلید خارجی مدیریت شود.","DELETE محصول دارای شناسه مشخص را حذف می‌کند.","commit حذف موفق را ثبت می‌کند.","اگر سفارش موجود به این محصول ارجاع دهد و قید خارجی فعال باشد، SQLite خطای IntegrityError ایجاد می‌کند.","rollback تراکنش حذف ناموفق را لغو می‌کند.","کد 409 اعلام می‌کند حذف به دلیل وابستگی رکوردهای سفارش ممکن نیست.","پیام خطا توضیح می‌دهد محصول در سفارش‌های قبلی استفاده شده است.","پس از حذف موفق، پیام و شناسه محصول برگردانده می‌شود.","جدول orders باید product_id را با FOREIGN KEY به products.id متصل کرده باشد.","برای حفظ تاریخچه سفارش‌ها از ON DELETE CASCADE استفاده نشده است؛ حذف آبشاری می‌تواند اطلاعات مرتبط سفارش را نیز حذف کند.","Uvicorn برنامه main:app را اجرا می‌کند؛ فایل باید main.py نام داشته باشد.","در طراحی فروشگاه واقعی اغلب به‌جای حذف محصول فروخته‌شده، وضعیت active یا archived برای غیرفعال‌کردن آن نگهداری می‌شود.","برای اجرا fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است."],"practice":"به جدول products ستون is_active اضافه کن و endpointی بساز که محصول را به‌جای حذف فیزیکی غیرفعال کند؛ فهرست محصولات فقط موارد فعال را نمایش دهد."},
{"id":203,"cat":"API","title":"استفاده از Dependency برای مدیریت اتصال SQLite در FastAPI","level":"حرفه‌ای","goal":"جلوگیری از تکرار کد اتصال پایگاه داده با ساخت تابع dependency و تزریق اتصال به endpointها.","code":"import sqlite3\nfrom collections.abc import Generator\nfrom fastapi import Depends, FastAPI\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\ndef get_db() -> Generator[sqlite3.Connection, None, None]:\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    try:\n        yield connection\n    finally:\n        connection.close()\n\n@app.get(\"/products\")\ndef list_products(connection: sqlite3.Connection = Depends(get_db)):\n    rows = connection.execute(\n        \"SELECT id, name, price FROM products ORDER BY id\"\n    ).fetchall()\n    return [dict(row) for row in rows]\n\n@app.get(\"/products/{product_id}\")\ndef get_product(\n    product_id: int,\n    connection: sqlite3.Connection = Depends(get_db)\n):\n    row = connection.execute(\n        \"SELECT id, name, price FROM products WHERE id = ?\",\n        (product_id,)\n    ).fetchone()\n    if row is None:\n        from fastapi import HTTPException\n        raise HTTPException(status_code=404, detail=\"Product not found\")\n    return dict(row)\n\n# Run: uvicorn main:app --reload","output":"GET /products\n200 OK -> [{\"id\":1,\"name\":\"Keyboard\",\"price\":25.5}]\n\nGET /products/1\n200 OK -> {\"id\":1,\"name\":\"Keyboard\",\"price\":25.5}\n\nپس از پایان هر درخواست، بلوک finally اتصال همان درخواست را می‌بندد.","lines":["sqlite3 ماژول استاندارد پایتون برای SQLite است.","Generator نوعی مولد را برای توضیح نوع خروجی تابع فراهم می‌کند.","Depends ابزار تزریق وابستگی در FastAPI است.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده است.","get_db تابع وابستگی برای ساخت و تحویل اتصال است.","نوع Generator نشان می‌دهد تابع یک اتصال را yield می‌کند و سپس پایان می‌یابد.","sqlite3.connect اتصال جدید به پایگاه داده را باز می‌کند.","row_factory دسترسی به ستون‌ها با نام را ممکن می‌کند.","try بخش آماده‌سازی و تحویل اتصال را آغاز می‌کند.","yield اتصال را در اختیار endpoint قرار می‌دهد؛ FastAPI ادامه تابع را برای زمان پاک‌سازی نگه می‌دارد.","finally پس از پایان کار درخواست اجرا می‌شود، حتی اگر خطایی رخ دهد.","connection.close اتصال پایگاه داده را می‌بندد.","مسیر GET /products فهرست محصولات را ارائه می‌کند.","پارامتر connection با Depends(get_db) از تابع وابستگی دریافت می‌شود.","execute کوئری فهرست محصولات را اجرا می‌کند.","ORDER BY id ترتیب نتیجه‌ها را مشخص می‌کند.","fetchall همه ردیف‌ها را می‌گیرد.","list comprehension ردیف‌ها را به دیکشنری تبدیل می‌کند.","مسیر GET محصول با شناسه را تعریف می‌کند.","product_id از مسیر URL دریافت می‌شود.","این پارامتر نیز اتصال را از همان dependency می‌گیرد.","SELECT اطلاعات محصول دارای شناسه را می‌خواند.","placeholder شناسه را به شکل پارامتر امن ارسال می‌کند.","fetchone یک ردیف یا None می‌دهد.","اگر محصول وجود نداشته باشد، پاسخ 404 برگردانده می‌شود.","dict ردیف SQLite را به دیکشنری پاسخ تبدیل می‌کند.","FastAPI برای هر درخواست dependency را اجرا می‌کند و پس از پایان درخواست بخش پاک‌سازی generator را اجرا می‌کند.","این الگو از تکرار connect و close در هر endpoint جلوگیری می‌کند.","در برنامه‌های بزرگ‌تر می‌توان dependency پایگاه داده را در فایل جداگانه قرار داد.","جدول products باید از قبل وجود داشته باشد و ستون‌های id و name و price را داشته باشد.","برای اجرای نمونه fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است.","در این الگوی ساده هر درخواست اتصال مستقل دارد؛ اتصال SQLite را نباید هم‌زمان بین درخواست‌های مختلف به اشتراک گذاشت."],"practice":"تابع get_db را در فایل database.py قرار بده و آن را در main.py وارد کن؛ سپس یک endpoint برای خواندن یک محصول با همین dependency بساز."},
{"id":204,"cat":"API","title":"ساخت مدل پاسخ استاندارد با Pydantic در FastAPI","level":"حرفه‌ای","goal":"تعریف response_model برای کنترل ساختار پاسخ API و جلوگیری از نمایش فیلدهای داخلی پایگاه داده.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, ConfigDict, Field\n\napp = FastAPI()\nDATABASE = \"shop.db\"\n\nclass ProductResponse(BaseModel):\n    model_config = ConfigDict(from_attributes=True)\n    id: int\n    name: str\n    price: float = Field(gt=0)\n    stock: int = Field(ge=0)\n\ndef connect_db():\n    connection = sqlite3.connect(DATABASE)\n    connection.row_factory = sqlite3.Row\n    return connection\n\n@app.get(\"/products/{product_id}\", response_model=ProductResponse)\ndef get_product(product_id: int):\n    with closing(connect_db()) as connection:\n        row = connection.execute(\n            \"SELECT id, name, price, stock, internal_note FROM products WHERE id = ?\",\n            (product_id,)\n        ).fetchone()\n    if row is None:\n        raise HTTPException(status_code=404, detail=\"Product not found\")\n    return dict(row)\n\n# Required table columns include internal_note for this demonstration.\n# Run: uvicorn main:app --reload","output":"فرض کنید ردیف پایگاه داده چنین باشد:\n{\"id\":4,\"name\":\"Monitor\",\"price\":150,\"stock\":6,\"internal_note\":\"Supplier code X9\"}\n\nGET /products/4\n200 OK\n{\"id\":4,\"name\":\"Monitor\",\"price\":150.0,\"stock\":6}\n\nفیلد internal_note در پاسخ نمایش داده نمی‌شود.","lines":["sqlite3 کتابخانه استاندارد پایتون برای SQLite است.","closing اتصال را در پایان بلوک with می‌بندد.","FastAPI چارچوب ساخت API است.","HTTPException برای پاسخ خطای HTTP استفاده می‌شود.","BaseModel مدل پاسخ Pydantic را تعریف می‌کند.","ConfigDict تنظیمات مدل Pydantic نسخه 2 را فراهم می‌کند.","Field محدودیت‌های فیلدهای مدل را مشخص می‌کند.","app نمونه برنامه FastAPI است.","DATABASE نام فایل پایگاه داده فروشگاه است.","ProductResponse مدل عمومی پاسخ محصول را تعریف می‌کند.","model_config تنظیمات مدل را نگه می‌دارد.","from_attributes اجازه می‌دهد مدل از ویژگی‌های یک شیء نیز ساخته شود؛ در این مثال پاسخ دیکشنری است و این گزینه ضروری نیست، اما برای سازگاری با اشیای مدل مفید است.","id شناسه محصول را در پاسخ نگه می‌دارد.","name نام محصول را نگه می‌دارد.","price قیمت را به عدد اعشاری تبدیل و مثبت‌بودن آن را بررسی می‌کند.","stock موجودی را به عدد صحیح تبدیل و غیرمنفی‌بودن آن را بررسی می‌کند.","connect_db اتصال SQLite را ایجاد می‌کند.","sqlite3.connect فایل shop.db را باز می‌کند.","row_factory نتیجه‌ها را به شکل sqlite3.Row درمی‌آورد.","تابع اتصال را برمی‌گرداند.","مسیر GET محصول را ثبت می‌کند.","response_model ساختار پاسخ را به ProductResponse محدود می‌کند.","product_id شناسه محصول را از URL می‌گیرد.","اتصال پایگاه داده باز و در پایان بسته می‌شود.","SELECT ستون‌های عمومی به همراه internal_note را از پایگاه داده می‌خواند.","placeholder شناسه را امن به SQL می‌فرستد.","fetchone ردیف یا None را برمی‌گرداند.","اگر محصول پیدا نشود، پاسخ 404 برگردانده می‌شود.","dict ردیف را به دیکشنری تبدیل می‌کند.","FastAPI پاسخ را با ProductResponse اعتبارسنجی می‌کند و فقط فیلدهای تعریف‌شده در مدل پاسخ را منتشر می‌کند.","فیلد internal_note در مدل پاسخ تعریف نشده است، بنابراین در خروجی عمومی حذف می‌شود.","این روش برای جدا نگه‌داشتن داده‌های داخلی از پاسخ API مفید است.","در این مثال ستون internal_note باید در جدول products وجود داشته باشد؛ اگر وجود ندارد، آن را به ساختار جدول اضافه کنید.","کد از ConfigDict و model_config در Pydantic نسخه 2 استفاده می‌کند.","برای اجرای API fastapi و uvicorn لازم‌اند؛ sqlite3 همراه پایتون است."],"practice":"یک مدل ProductSummary بساز که فقط id و name را نمایش دهد و یک endpoint فهرست محصولات با response_model=list[ProductSummary] ایجاد کن."},
{"id":205,"cat":"API","title":"آزمایش endpointهای FastAPI با TestClient","level":"حرفه‌ای","goal":"نوشتن آزمون خودکار برای endpointها تا پاسخ موفق، داده JSON و خطای شناسه ناموجود بررسی شوند.","code":"# File: main.py\nfrom fastapi import FastAPI, HTTPException\n\napp = FastAPI()\n\nproducts = {\n    1: {\"id\": 1, \"name\": \"Keyboard\", \"price\": 25.5}\n}\n\n@app.get(\"/products/{product_id}\")\ndef get_product(product_id: int):\n    product = products.get(product_id)\n    if product is None:\n        raise HTTPException(status_code=404, detail=\"Product not found\")\n    return product\n\n# File: test_main.py\nfrom fastapi.testclient import TestClient\nfrom main import app\n\nclient = TestClient(app)\n\ndef test_get_existing_product():\n    response = client.get(\"/products/1\")\n    assert response.status_code == 200\n    assert response.json() == {\n        \"id\": 1,\n        \"name\": \"Keyboard\",\n        \"price\": 25.5\n    }\n\ndef test_get_missing_product():\n    response = client.get(\"/products/999\")\n    assert response.status_code == 404\n    assert response.json() == {\"detail\": \"Product not found\"}\n\n# Install for tests: pip install fastapi httpx pytest\n# Run from project folder: pytest -q","output":"اجرای دستور pytest -q:\n\n2 passed\n\nآزمون اول پاسخ 200 و اطلاعات محصول موجود را بررسی می‌کند.\nآزمون دوم پاسخ 404 برای شناسه ناموجود را بررسی می‌کند.\n\nنکته: کد برنامه در main.py و آزمون‌ها در test_main.py ذخیره می‌شوند.","lines":["این مثال دو فایل جداگانه دارد؛ کدها را در فایل‌های مشخص‌شده قرار دهید.","بخش نخست در فایل main.py ذخیره می‌شود.","FastAPI چارچوب ساخت API است.","HTTPException برای ایجاد خطای HTTP استفاده می‌شود.","app نمونه برنامه است.","products داده نمونه در حافظه است؛ برای ساده نگه‌داشتن آزمون از SQLite استفاده نشده است.","کلید 1 شناسه محصول نمونه است.","مسیر GET محصول را بر اساس شناسه URL ثبت می‌کند.","product_id مقدار شناسه دریافت‌شده از مسیر است.","get محصول را از دیکشنری پیدا می‌کند یا None می‌دهد.","اگر محصول وجود نداشته باشد، پاسخ 404 ایجاد می‌شود.","اگر محصول وجود داشته باشد، همان دیکشنری برگردانده می‌شود.","بخش دوم در فایل test_main.py ذخیره می‌شود.","TestClient ابزار آزمایش برنامه FastAPI بدون راه‌اندازی سرور واقعی است.","app از فایل main وارد می‌شود.","client نمونه آزمایش HTTP را ایجاد می‌کند.","نام تابع آزمون با test_ شروع شده تا pytest آن را شناسایی کند.","client.get یک درخواست GET آزمایشی به endpoint می‌فرستد.","assert بررسی می‌کند کد وضعیت پاسخ 200 باشد؛ اگر نباشد آزمون شکست می‌خورد.","response.json بدنه JSON را به داده پایتون تبدیل می‌کند و با دیکشنری مورد انتظار مقایسه می‌شود.","آزمون دوم رفتار شناسه ناموجود را بررسی می‌کند.","درخواست برای شناسه 999 فرستاده می‌شود.","assert انتظار دارد پاسخ 404 باشد.","بدنه خطا نیز با دیکشنری detail مقایسه می‌شود.","fastapi خود چارچوب است؛ httpx برای TestClient و pytest برای کشف و اجرای آزمون‌ها لازم‌اند.","دستور pytest -q آزمون‌ها را با خروجی خلاصه اجرا می‌کند.","از پوشه‌ای اجرا کنید که main.py و test_main.py در آن قرار دارند.","این آزمون‌ها شبکه یا سرور Uvicorn لازم ندارند.","در پروژه واقعی بهتر است آزمون‌ها از پایگاه داده آزمایشی جدا استفاده کنند تا داده اصلی تغییر نکند.","اگر وابستگی httpx نصب نباشد، TestClient اجرا نمی‌شود؛ آن را همراه pytest در محیط توسعه نصب کنید."],"practice":"یک آزمون سوم برای شناسه محصول 1 بنویس که نام محصول را بررسی کند؛ سپس یک آزمون برای شناسه ناموجود و یک آزمون برای endpoint فهرست محصولات اضافه کن."},
{"id":206,"cat":"API","title":"ساخت API ثبت و مشاهده سفارش‌های فروشگاه","level":"حرفه‌ای","goal":"ساخت endpoint برای ثبت سفارش با اعتبارسنجی شناسه کاربر و محصول، محاسبه مبلغ کل و ذخیره سفارش در SQLite.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title=\"Orders API\")\nDB = \"orders.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    con.execute(\"PRAGMA foreign_keys = ON\")\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.executescript(\"\"\"\n        CREATE TABLE IF NOT EXISTS users (\n            id INTEGER PRIMARY KEY,\n            name TEXT NOT NULL\n        );\n        CREATE TABLE IF NOT EXISTS products (\n            id INTEGER PRIMARY KEY,\n            name TEXT NOT NULL,\n            price REAL NOT NULL CHECK(price >= 0)\n        );\n        CREATE TABLE IF NOT EXISTS orders (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            user_id INTEGER NOT NULL REFERENCES users(id),\n            product_id INTEGER NOT NULL REFERENCES products(id),\n            quantity INTEGER NOT NULL CHECK(quantity > 0),\n            total REAL NOT NULL\n        );\n        INSERT OR IGNORE INTO users(id, name) VALUES (1, 'Sara');\n        INSERT OR IGNORE INTO products(id, name, price) VALUES (1, 'Book', 12.5);\n        \"\"\")\n        con.commit()\n\nsetup()\n\nclass OrderInput(BaseModel):\n    user_id: int\n    product_id: int\n    quantity: int = Field(gt=0)\n\n@app.post(\"/orders\", status_code=201)\ndef create_order(data: OrderInput):\n    with closing(connect()) as con:\n        user = con.execute(\"SELECT id FROM users WHERE id = ?\", (data.user_id,)).fetchone()\n        product = con.execute(\"SELECT price FROM products WHERE id = ?\", (data.product_id,)).fetchone()\n        if user is None:\n            raise HTTPException(status_code=404, detail=\"User not found\")\n        if product is None:\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        total = product[\"price\"] * data.quantity\n        cur = con.execute(\n            \"INSERT INTO orders(user_id, product_id, quantity, total) VALUES (?, ?, ?, ?)\",\n            (data.user_id, data.product_id, data.quantity, total)\n        )\n        con.commit()\n        return {\"id\": cur.lastrowid, \"total\": total}\n\n@app.get(\"/orders\")\ndef list_orders():\n    with closing(connect()) as con:\n        rows = con.execute(\"SELECT * FROM orders ORDER BY id DESC\").fetchall()\n        return [dict(row) for row in rows]","output":"درخواست POST /orders با بدنه:\n{\"user_id\":1,\"product_id\":1,\"quantity\":2}\n\nپاسخ نمونه:\n{\"id\":1,\"total\":25.0}\n\nدرخواست GET /orders:\n[{\"id\":1,\"user_id\":1,\"product_id\":1,\"quantity\":2,\"total\":25.0}]\n\nبرای اجرا:\nuvicorn main:app --reload","lines":["sqlite3 برای ذخیره سفارش‌ها در پایگاه داده محلی استفاده می‌شود.","connect یک اتصال تازه می‌سازد و فعال‌سازی foreign_keys را برای همین اتصال انجام می‌دهد.","setup جدول‌های کاربران، محصولات و سفارش‌ها را فقط در صورت نبودن ایجاد می‌کند.","کلیدهای خارجی مانع ثبت سفارش با شناسه کاربر یا محصول نامعتبر می‌شوند.","INSERT OR IGNORE داده نمونه را بدون تکرار شناسه وارد می‌کند.","OrderInput شکل داده ورودی را تعریف می‌کند و gt=0 مقدار quantity را مثبت نگه می‌دارد.","تابع create_order ابتدا وجود کاربر و محصول را بررسی می‌کند.","مبلغ کل از قیمت محصول ضرب‌در تعداد به دست می‌آید.","علامت‌های ? پارامترهای SQL هستند و داده را جدا از دستور SQL می‌فرستند.","commit تغییرات سفارش را ذخیره می‌کند.","lastrowid شناسه سفارش تازه‌ساخته‌شده را برمی‌گرداند.","list_orders سفارش‌ها را به دیکشنری تبدیل می‌کند تا FastAPI آن‌ها را به JSON پاسخ دهد."],"practice":"یک فیلد note برای توضیحات سفارش اضافه کن و آن را در مدل Pydantic و جدول orders ذخیره کن."},
{"id":207,"cat":"API","title":"ارتباط محصولات و دسته‌بندی‌ها با کلید خارجی","level":"حرفه‌ای","goal":"طراحی رابطه یک‌به‌چند؛ هر دسته‌بندی می‌تواند چند محصول داشته باشد و هر محصول به یک دسته‌بندی متصل شود.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDB = \"catalog.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    con.execute(\"PRAGMA foreign_keys = ON\")\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.executescript(\"\"\"\n        CREATE TABLE IF NOT EXISTS categories(\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            title TEXT NOT NULL UNIQUE\n        );\n        CREATE TABLE IF NOT EXISTS products(\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            title TEXT NOT NULL,\n            price REAL NOT NULL CHECK(price >= 0),\n            category_id INTEGER NOT NULL REFERENCES categories(id)\n        );\n        INSERT OR IGNORE INTO categories(id, title) VALUES (1, 'Books');\n        \"\"\")\n        con.commit()\n\nsetup()\n\nclass ProductInput(BaseModel):\n    title: str = Field(min_length=1)\n    price: float = Field(ge=0)\n    category_id: int\n\n@app.post(\"/products\", status_code=201)\ndef add_product(data: ProductInput):\n    with closing(connect()) as con:\n        category = con.execute(\n            \"SELECT id FROM categories WHERE id = ?\", (data.category_id,)\n        ).fetchone()\n        if category is None:\n            raise HTTPException(status_code=404, detail=\"Category not found\")\n        cur = con.execute(\n            \"INSERT INTO products(title, price, category_id) VALUES (?, ?, ?)\",\n            (data.title, data.price, data.category_id)\n        )\n        con.commit()\n        return {\"id\": cur.lastrowid, **data.model_dump()}\n\n@app.get(\"/categories/{category_id}/products\")\ndef category_products(category_id: int):\n    with closing(connect()) as con:\n        category = con.execute(\n            \"SELECT id, title FROM categories WHERE id = ?\", (category_id,)\n        ).fetchone()\n        if category is None:\n            raise HTTPException(status_code=404, detail=\"Category not found\")\n        rows = con.execute(\n            \"SELECT id, title, price FROM products WHERE category_id = ? ORDER BY id\",\n            (category_id,)\n        ).fetchall()\n        return {\"category\": dict(category), \"products\": [dict(row) for row in rows]}","output":"POST /products\n{\"title\":\"Python Basics\",\"price\":18.5,\"category_id\":1}\n\nپاسخ نمونه:\n{\"id\":1,\"title\":\"Python Basics\",\"price\":18.5,\"category_id\":1}\n\nGET /categories/1/products\n{\"category\":{\"id\":1,\"title\":\"Books\"},\"products\":[{\"id\":1,\"title\":\"Python Basics\",\"price\":18.5}]}\n\nاجرا: uvicorn main:app --reload","lines":["تابع connect اتصال SQLite را می‌سازد و ردیف‌ها را با نام ستون قابل دسترسی می‌کند.","PRAGMA foreign_keys = ON بررسی کلید خارجی را در اتصال فعال می‌کند.","جدول categories اطلاعات دسته‌بندی‌ها را نگه می‌دارد.","جدول products ستون category_id را به categories.id متصل می‌کند.","رابطه یک‌به‌چند یعنی یک دسته‌بندی می‌تواند چند محصول داشته باشد.","ProductInput داده ورودی را اعتبارسنجی می‌کند.","در add_product ابتدا وجود دسته‌بندی بررسی می‌شود تا خطای رابطه‌ای قابل فهم برگردد.","دستور INSERT از پارامترهای جداگانه برای داده‌های کاربر استفاده می‌کند.","model_dump داده معتبر Pydantic را به دیکشنری تبدیل می‌کند.","مسیر category_products شناسه دسته‌بندی را از URL دریافت می‌کند.","دستور SELECT فقط محصولات همان دسته‌بندی را بازیابی می‌کند.","در صورت نبود دسته‌بندی پاسخ 404 برگردانده می‌شود."],"practice":"یک endpoint برای ایجاد دسته‌بندی جدید با عنوان یکتا بساز و خطای عنوان تکراری را مدیریت کن."},
{"id":208,"cat":"API","title":"کاهش موجودی محصول با تراکنش SQLite","level":"حرفه‌ای","goal":"کاهش موجودی هنگام ثبت سفارش و استفاده از تراکنش برای جلوگیری از ذخیره ناقص عملیات.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDB = \"inventory.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS products(\n                id INTEGER PRIMARY KEY,\n                title TEXT NOT NULL,\n                price REAL NOT NULL,\n                stock INTEGER NOT NULL CHECK(stock >= 0)\n            )\n        \"\"\")\n        con.execute(\n            \"INSERT OR IGNORE INTO products(id, title, price, stock) VALUES (1, 'Notebook', 4.5, 10)\"\n        )\n        con.commit()\n\nsetup()\n\nclass SaleInput(BaseModel):\n    quantity: int = Field(gt=0)\n\n@app.post(\"/products/{product_id}/sell\")\ndef sell_product(product_id: int, data: SaleInput):\n    with closing(connect()) as con:\n        try:\n            con.execute(\"BEGIN IMMEDIATE\")\n            product = con.execute(\n                \"SELECT id, price, stock FROM products WHERE id = ?\", (product_id,)\n            ).fetchone()\n            if product is None:\n                raise HTTPException(status_code=404, detail=\"Product not found\")\n            if product[\"stock\"] < data.quantity:\n                raise HTTPException(status_code=409, detail=\"Insufficient stock\")\n            new_stock = product[\"stock\"] - data.quantity\n            con.execute(\n                \"UPDATE products SET stock = ? WHERE id = ?\",\n                (new_stock, product_id)\n            )\n            con.commit()\n            return {\n                \"product_id\": product_id,\n                \"sold\": data.quantity,\n                \"remaining_stock\": new_stock,\n                \"total\": product[\"price\"] * data.quantity\n            }\n        except Exception:\n            con.rollback()\n            raise\n\n@app.get(\"/products/{product_id}\")\ndef get_product(product_id: int):\n    with closing(connect()) as con:\n        row = con.execute(\n            \"SELECT id, title, price, stock FROM products WHERE id = ?\", (product_id,)\n        ).fetchone()\n        if row is None:\n            raise HTTPException(status_code=404, detail=\"Product not found\")\n        return dict(row)","output":"POST /products/1/sell\n{\"quantity\":3}\n\nپاسخ نمونه:\n{\"product_id\":1,\"sold\":3,\"remaining_stock\":7,\"total\":13.5}\n\nGET /products/1\n{\"id\":1,\"title\":\"Notebook\",\"price\":4.5,\"stock\":7}\n\nاجرا: uvicorn main:app --reload","lines":["جدول products علاوه بر قیمت، تعداد موجودی را در ستون stock ذخیره می‌کند.","قید CHECK(stock >= 0) از ذخیره موجودی منفی جلوگیری می‌کند.","SaleInput تعداد فروش را عددی بزرگ‌تر از صفر می‌پذیرد.","BEGIN IMMEDIATE تراکنش نوشتن را آغاز می‌کند و قفل نوشتن SQLite را زودتر می‌گیرد.","محصول با شناسه پارامتری جست‌وجو می‌شود.","اگر محصول وجود نداشته باشد خطای 404 برگردانده می‌شود.","اگر موجودی کافی نباشد خطای 409 برگردانده می‌شود.","موجودی جدید با کم‌کردن تعداد فروش محاسبه می‌شود.","UPDATE مقدار موجودی را با پارامترهای SQL تغییر می‌دهد.","commit همه تغییرات تراکنش را ثبت می‌کند.","در صورت بروز هر استثنا rollback تغییرات ثبت‌نشده را لغو می‌کند.","مسیر GET اطلاعات فعلی محصول را برای بررسی موجودی برمی‌گرداند."],"practice":"یک شرط اضافه کن که فروش بیشتر از 5 واحد را رد کند و پاسخ 400 بدهد."},
{"id":209,"cat":"API","title":"گزارش مجموع فروش با GROUP BY در FastAPI و SQLite","level":"حرفه‌ای","goal":"ساخت endpoint گزارش‌گیری که تعداد سفارش‌ها و مجموع مبلغ فروش را برای هر محصول محاسبه کند.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI\n\napp = FastAPI()\nDB = \"sales_report.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.executescript(\"\"\"\n        CREATE TABLE IF NOT EXISTS products(\n            id INTEGER PRIMARY KEY,\n            title TEXT NOT NULL\n        );\n        CREATE TABLE IF NOT EXISTS orders(\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            product_id INTEGER NOT NULL REFERENCES products(id),\n            quantity INTEGER NOT NULL,\n            total REAL NOT NULL\n        );\n        INSERT OR IGNORE INTO products(id, title) VALUES (1, 'Book');\n        INSERT OR IGNORE INTO products(id, title) VALUES (2, 'Pen');\n        INSERT INTO orders(product_id, quantity, total)\n        SELECT 1, 2, 20.0\n        WHERE NOT EXISTS (SELECT 1 FROM orders WHERE id = 1);\n        INSERT INTO orders(product_id, quantity, total)\n        SELECT 2, 5, 10.0\n        WHERE NOT EXISTS (SELECT 1 FROM orders WHERE id = 2);\n        \"\"\")\n        con.commit()\n\nsetup()\n\n@app.get(\"/reports/sales\")\ndef sales_report():\n    with closing(connect()) as con:\n        rows = con.execute(\"\"\"\n            SELECT\n                products.id AS product_id,\n                products.title AS product_title,\n                COUNT(orders.id) AS order_count,\n                COALESCE(SUM(orders.quantity), 0) AS units_sold,\n                COALESCE(SUM(orders.total), 0) AS revenue\n            FROM products\n            LEFT JOIN orders ON orders.product_id = products.id\n            GROUP BY products.id, products.title\n            ORDER BY revenue DESC\n        \"\"\").fetchall()\n        return [dict(row) for row in rows]\n\n@app.get(\"/reports/summary\")\ndef sales_summary():\n    with closing(connect()) as con:\n        row = con.execute(\"\"\"\n            SELECT COUNT(*) AS order_count,\n                   COALESCE(SUM(total), 0) AS revenue\n            FROM orders\n        \"\"\").fetchone()\n        return dict(row)","output":"GET /reports/sales\n[\n {\"product_id\":1,\"product_title\":\"Book\",\"order_count\":1,\"units_sold\":2,\"revenue\":20.0},\n {\"product_id\":2,\"product_title\":\"Pen\",\"order_count\":1,\"units_sold\":5,\"revenue\":10.0}\n]\n\nGET /reports/summary\n{\"order_count\":2,\"revenue\":30.0}\n\nاجرا: uvicorn main:app --reload","lines":["دو جدول محصولات و سفارش‌ها برای گزارش به هم مرتبط هستند.","داده نمونه محصولات با INSERT OR IGNORE فقط در صورت نبود شناسه وارد می‌شود.","درج نمونه سفارش با WHERE NOT EXISTS از درج دوباره همان شناسه جلوگیری می‌کند.","مسیر sales_report گزارش هر محصول را می‌سازد.","LEFT JOIN همه محصولات را نگه می‌دارد؛ حتی محصولی که هنوز سفارشی ندارد.","COUNT تعداد سفارش‌های مرتبط را می‌شمارد.","SUM مجموع تعداد فروخته‌شده یا مبلغ را محاسبه می‌کند.","COALESCE مقدار NULL را به صفر تبدیل می‌کند تا محصول بدون سفارش گزارش صفر داشته باشد.","GROUP BY ردیف‌ها را بر اساس محصول گروه‌بندی می‌کند.","ORDER BY revenue DESC بیشترین درآمد را در ابتدای گزارش قرار می‌دهد.","sales_summary با یک پرس‌وجو تعداد کل سفارش‌ها و درآمد کل را برمی‌گرداند.","closing اتصال پایگاه داده را پس از پایان کار می‌بندد."],"practice":"به گزارش خلاصه، میانگین مبلغ سفارش را با AVG(total) اضافه کن و حالت نبود سفارش را هم با COALESCE پوشش بده."},
{"id":210,"cat":"API","title":"جست‌وجو و فیلتر سفارش‌ها با پارامترهای Query","level":"حرفه‌ای","goal":"ساخت API برای فیلتر سفارش‌ها بر اساس شناسه کاربر، حداقل مبلغ و حداکثر مبلغ با کوئری پارامتری امن.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, Query\n\napp = FastAPI()\nDB = \"order_search.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS orders(\n                id INTEGER PRIMARY KEY,\n                user_id INTEGER NOT NULL,\n                total REAL NOT NULL\n            )\n        \"\"\")\n        con.executemany(\n            \"INSERT OR IGNORE INTO orders(id, user_id, total) VALUES (?, ?, ?)\",\n            [(1, 10, 25.0), (2, 10, 80.0), (3, 20, 45.0)]\n        )\n        con.commit()\n\nsetup()\n\n@app.get(\"/orders/search\")\ndef search_orders(\n    user_id: int | None = None,\n    min_total: float = Query(default=0, ge=0),\n    max_total: float | None = Query(default=None, ge=0)\n):\n    if max_total is not None and max_total < min_total:\n        return {\"error\": \"max_total must be greater than or equal to min_total\"}\n\n    sql = \"SELECT id, user_id, total FROM orders WHERE total >= ?\"\n    params = [min_total]\n\n    if user_id is not None:\n        sql += \" AND user_id = ?\"\n        params.append(user_id)\n\n    if max_total is not None:\n        sql += \" AND total <= ?\"\n        params.append(max_total)\n\n    sql += \" ORDER BY id\"\n    with closing(connect()) as con:\n        rows = con.execute(sql, params).fetchall()\n        return [dict(row) for row in rows]","output":"GET /orders/search?user_id=10&min_total=20&max_total=50\n\nپاسخ:\n[{\"id\":1,\"user_id\":10,\"total\":25.0}]\n\nGET /orders/search?min_total=40\nپاسخ:\n[{\"id\":2,\"user_id\":10,\"total\":80.0},{\"id\":3,\"user_id\":20,\"total\":45.0}]\n\nاجرا: uvicorn main:app --reload","lines":["Query پارامترهای اختیاری را از نشانی درخواست دریافت می‌کند.","user_id می‌تواند None باشد؛ در آن صورت فیلتر کاربر اعمال نمی‌شود.","Query با ge=0 اجازه مقدار منفی برای min_total و max_total نمی‌دهد.","اگر حداکثر از حداقل کمتر باشد، پاسخ خطای قابل فهم داده می‌شود.","sql ابتدا شرط حداقل مبلغ را با یک جای‌نگهدار ? می‌سازد.","params مقادیر را جدا از متن SQL نگه می‌دارد.","در صورت ارسال user_id شرط مربوط به کاربر به پرس‌وجو اضافه می‌شود.","در صورت ارسال max_total شرط سقف مبلغ نیز اضافه می‌شود.","مقادیر فقط با append به پارامترها افزوده می‌شوند؛ ورودی کاربر به متن SQL چسبانده نمی‌شود.","ORDER BY id نتیجه‌ها را به ترتیب شناسه مرتب می‌کند.","execute دستور SQL و پارامترها را جداگانه دریافت می‌کند.","dict(row) هر نتیجه SQLite را به دیکشنری JSON‌پذیر تبدیل می‌کند."],"practice":"پارامتر status را به جدول اضافه کن و امکان فیلتر سفارش‌ها بر اساس وضعیت pending یا completed را پیاده‌سازی کن."},
{"id":211,"cat":"API","title":"ساخت API ثبت‌نام کاربران با FastAPI و SQLite","level":"حرفه‌ای","goal":"ساخت endpoint ثبت‌نام با اعتبارسنجی نام کاربری و ذخیره کاربر در SQLite؛ رمز عبور خام هرگز ذخیره نمی‌شود و برای نمونه از هش PBKDF2 استفاده می‌شود.","code":"from contextlib import closing\nimport hashlib\nimport secrets\nimport sqlite3\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDB = \"accounts.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS users(\n                id INTEGER PRIMARY KEY AUTOINCREMENT,\n                username TEXT NOT NULL UNIQUE,\n                salt TEXT NOT NULL,\n                password_hash TEXT NOT NULL\n            )\n        \"\"\")\n        con.commit()\n\nsetup()\n\ndef hash_password(password: str, salt: bytes) -> str:\n    result = hashlib.pbkdf2_hmac(\n        \"sha256\", password.encode(\"utf-8\"), salt, 200_000\n    )\n    return result.hex()\n\nclass RegisterInput(BaseModel):\n    username: str = Field(min_length=3, max_length=40)\n    password: str = Field(min_length=8, max_length=128)\n\n@app.post(\"/register\", status_code=201)\ndef register(data: RegisterInput):\n    salt = secrets.token_bytes(16)\n    password_hash = hash_password(data.password, salt)\n    try:\n        with closing(connect()) as con:\n            cur = con.execute(\n                \"INSERT INTO users(username, salt, password_hash) VALUES (?, ?, ?)\",\n                (data.username, salt.hex(), password_hash)\n            )\n            con.commit()\n            return {\"id\": cur.lastrowid, \"username\": data.username}\n    except sqlite3.IntegrityError:\n        raise HTTPException(status_code=409, detail=\"Username already exists\")","output":"POST /register\n{\n  \"username\": \"sara\",\n  \"password\": \"example-password\"\n}\n\nپاسخ نمونه:\n{\n  \"id\": 1,\n  \"username\": \"sara\"\n}\n\nنکته: پاسخ، salt و هش رمز عبور را نمایش نمی‌دهد.\nاجرا: uvicorn main:app --reload","lines":["sqlite3 پایگاه داده محلی حساب‌های کاربری را فراهم می‌کند.","hashlib برای مشتق‌سازی هش رمز عبور و secrets برای تولید salt تصادفی استفاده می‌شوند.","جدول users نام کاربری یکتا، salt و هش رمز را نگه می‌دارد؛ ستون رمز خام وجود ندارد.","hash_password رمز را به UTF-8 تبدیل می‌کند و با PBKDF2-HMAC-SHA256 و ۲۰۰ هزار تکرار مشتق‌سازی می‌کند.","salt باعث می‌شود رمزهای یکسان لزوماً هش ذخیره‌شده یکسانی نداشته باشند.","RegisterInput حداقل و حداکثر طول ورودی‌ها را بررسی می‌کند.","در register برای هر حساب salt تصادفی ۱۶ بایتی ساخته می‌شود.","هش رمز پیش از ذخیره‌سازی محاسبه می‌شود.","دستور INSERT از placeholder و پارامترهای جداگانه استفاده می‌کند.","قید UNIQUE در پایگاه داده از تکرار نام کاربری جلوگیری می‌کند.","IntegrityError به پاسخ HTTP 409 تبدیل می‌شود.","این نمونه آموزشی است؛ در سامانه واقعی از کتابخانه احراز هویت معتبر، محدودسازی تلاش‌ها، HTTPS و مدیریت امن کلیدها استفاده کن."],"practice":"یک فیلد email با قید UNIQUE اضافه کن و پیش از ثبت، قالب ایمیل را با Pydantic اعتبارسنجی کن."},
{"id":212,"cat":"API","title":"بررسی رمز عبور با PBKDF2 و مقایسه امن هش","level":"حرفه‌ای","goal":"یادگیری روش بررسی رمز واردشده با salt ذخیره‌شده و مقایسه هش‌ها به‌صورت زمان‌ثابت با hmac.compare_digest.","code":"import hashlib\nimport hmac\nimport secrets\n\ndef hash_password(password: str, salt: bytes) -> str:\n    digest = hashlib.pbkdf2_hmac(\n        \"sha256\",\n        password.encode(\"utf-8\"),\n        salt,\n        200_000\n    )\n    return digest.hex()\n\ndef create_password_record(password: str) -> tuple[str, str]:\n    salt = secrets.token_bytes(16)\n    password_hash = hash_password(password, salt)\n    return salt.hex(), password_hash\n\ndef verify_password(password: str, salt_hex: str, saved_hash: str) -> bool:\n    salt = bytes.fromhex(salt_hex)\n    candidate_hash = hash_password(password, salt)\n    return hmac.compare_digest(candidate_hash, saved_hash)\n\nsalt_value, saved_value = create_password_record(\"safe-example-123\")\nprint(\"رمز درست:\", verify_password(\"safe-example-123\", salt_value, saved_value))\nprint(\"رمز نادرست:\", verify_password(\"wrong-password\", salt_value, saved_value))","output":"رمز درست: True\nرمز نادرست: False","lines":["hashlib الگوریتم‌های هش و مشتق‌سازی کلید را فراهم می‌کند.","hmac.compare_digest برای مقایسه‌ای طراحی شده که اختلاف زمان اجرا به مقدار مقایسه وابسته نباشد.","secrets برای ساخت داده تصادفی مناسب کاربردهای امنیتی است.","hash_password رمز و salt را به PBKDF2 می‌دهد و خروجی باینری را به رشته hex تبدیل می‌کند.","تعداد تکرار ۲۰۰ هزار در این مثال آموزشی انتخاب شده و باید در محیط واقعی با توجه به سخت‌افزار و توصیه‌های روز تنظیم شود.","create_password_record یک salt تازه تولید می‌کند.","salt و هش خروجی به‌صورت دو مقدار جدا برگردانده می‌شوند تا در پایگاه داده ذخیره شوند.","verify_password رشته salt را از قالب hex به bytes تبدیل می‌کند.","رمز ورودی با همان salt و تنظیمات قبلی دوباره مشتق‌سازی می‌شود.","compare_digest هش تازه را با هش ذخیره‌شده مقایسه می‌کند.","اگر رمز درست باشد True و در غیر این صورت False برمی‌گردد.","salt محرمانه نیست، اما هش رمز و اطلاعات حساب باید از دسترسی غیرمجاز محافظت شوند."],"practice":"این تابع را به جدول users متصل کن تا با دریافت username، salt و هش همان کاربر را بازیابی و رمز را بررسی کند."},
{"id":213,"cat":"API","title":"ورود کاربران و ساخت توکن JWT در FastAPI","level":"حرفه‌ای","goal":"ساخت endpoint ورود با OAuth2 و صدور JWT زمان‌دار؛ برای اجرای نمونه به fastapi، uvicorn، PyJWT و python-multipart نیاز است.","code":"# نصب وابستگی‌ها:\n# pip install fastapi uvicorn PyJWT python-multipart\n\nfrom datetime import datetime, timedelta, timezone\nimport os\nimport jwt\nfrom fastapi import FastAPI, HTTPException, status\nfrom fastapi.security import OAuth2PasswordRequestForm\nfrom fastapi import Depends\n\napp = FastAPI()\nSECRET_KEY = os.getenv(\"JWT_SECRET_KEY\")\nif not SECRET_KEY:\n    raise RuntimeError(\"Set JWT_SECRET_KEY in the environment\")\n\nALGORITHM = \"HS256\"\nACCESS_TOKEN_MINUTES = 20\n\n# تابع verify_password باید به سامانه ذخیره امن رمز متصل شود.\ndef verify_password(username: str, password: str) -> bool:\n    # فقط برای نمایش جریان کار؛ در پروژه واقعی از پایگاه داده استفاده کن.\n    return username == \"demo\" and password == \"correct-demo-password\"\n\ndef create_access_token(subject: str) -> str:\n    now = datetime.now(timezone.utc)\n    payload = {\n        \"sub\": subject,\n        \"iat\": now,\n        \"exp\": now + timedelta(minutes=ACCESS_TOKEN_MINUTES)\n    }\n    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)\n\n@app.post(\"/token\")\ndef login(form: OAuth2PasswordRequestForm = Depends()):\n    if not verify_password(form.username, form.password):\n        raise HTTPException(\n            status_code=status.HTTP_401_UNAUTHORIZED,\n            detail=\"Incorrect username or password\",\n            headers={\"WWW-Authenticate\": \"Bearer\"}\n        )\n    token = create_access_token(form.username)\n    return {\"access_token\": token, \"token_type\": \"bearer\"}","output":"متغیر محیطی JWT_SECRET_KEY باید پیش از اجرا تنظیم شود.\n\nدرخواست POST /token با فرم:\nusername=demo\npassword=correct-demo-password\n\nپاسخ نمونه:\n{\n  \"access_token\": \"<signed-jwt-token>\",\n  \"token_type\": \"bearer\"\n}\n\nاجرا پس از تنظیم کلید:\nuvicorn main:app --reload","lines":["PyJWT کتابخانه امضای و بررسی JSON Web Token است.","OAuth2PasswordRequestForm اطلاعات ورود را از فرم دریافت می‌کند؛ به همین دلیل python-multipart لازم است.","کلید امضای توکن از متغیر محیطی خوانده می‌شود و در کد ثابت نوشته نشده است.","اگر کلید تنظیم نشده باشد برنامه با پیام روشن متوقف می‌شود.","HS256 الگوریتم امضای مبتنی بر HMAC و SHA-256 است.","ACCESS_TOKEN_MINUTES مدت اعتبار توکن را به دقیقه مشخص می‌کند.","verify_password در این مثال فقط داده نمایشی را بررسی می‌کند؛ برای محصول واقعی باید به پایگاه داده و تابع بررسی هش متصل شود.","create_access_token زمان فعلی را با منطقه زمانی UTC می‌گیرد.","sub شناسه یا نام کاربری صاحب توکن است.","iat زمان صدور و exp زمان انقضای توکن را ثبت می‌کنند.","jwt.encode payload را با کلید مخفی امضا می‌کند.","login در صورت ورود نامعتبر پاسخ 401 می‌دهد و در صورت موفقیت توکن Bearer برمی‌گرداند.","کلید قوی و تصادفی نگه دارید، توکن را در URL قرار ندهید و فقط از HTTPS استفاده کنید."],"practice":"زمان اعتبار توکن را به ۱۰ دقیقه تغییر بده و یک claim به نام role به payload اضافه کن."},
{"id":214,"cat":"API","title":"محافظت از مسیر خصوصی با اعتبارسنجی JWT","level":"حرفه‌ای","goal":"خواندن Bearer token از درخواست، بررسی امضا و زمان انقضا و محدودکردن دسترسی به endpoint خصوصی.","code":"# نصب: pip install fastapi uvicorn PyJWT\n\nfrom datetime import datetime, timedelta, timezone\nimport os\nimport jwt\nfrom jwt.exceptions import InvalidTokenError\nfrom fastapi import FastAPI, Depends, HTTPException, status\nfrom fastapi.security import OAuth2PasswordBearer\n\napp = FastAPI()\nSECRET_KEY = os.getenv(\"JWT_SECRET_KEY\")\nif not SECRET_KEY:\n    raise RuntimeError(\"Set JWT_SECRET_KEY in the environment\")\n\nALGORITHM = \"HS256\"\noauth2_scheme = OAuth2PasswordBearer(tokenUrl=\"token\")\n\ndef create_demo_token(username: str) -> str:\n    now = datetime.now(timezone.utc)\n    return jwt.encode(\n        {\"sub\": username, \"exp\": now + timedelta(minutes=10)},\n        SECRET_KEY,\n        algorithm=ALGORITHM\n    )\n\ndef get_current_user(token: str = Depends(oauth2_scheme)):\n    try:\n        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])\n        username = payload.get(\"sub\")\n        if not username:\n            raise InvalidTokenError(\"Missing subject\")\n        return {\"username\": username}\n    except InvalidTokenError:\n        raise HTTPException(\n            status_code=status.HTTP_401_UNAUTHORIZED,\n            detail=\"Invalid or expired token\",\n            headers={\"WWW-Authenticate\": \"Bearer\"}\n        )\n\n@app.get(\"/private\")\ndef private_page(current_user: dict = Depends(get_current_user)):\n    return {\"message\": \"Access granted\", \"user\": current_user[\"username\"]}\n\n@app.post(\"/demo-token\")\ndef demo_token():\n    return {\"access_token\": create_demo_token(\"demo\"), \"token_type\": \"bearer\"}","output":"ابتدا JWT_SECRET_KEY را تنظیم کنید.\n\nPOST /demo-token\nپاسخ:\n{\"access_token\":\"<signed-jwt-token>\",\"token_type\":\"bearer\"}\n\nسپس درخواست GET /private با سربرگ:\nAuthorization: Bearer <signed-jwt-token>\n\nپاسخ:\n{\"message\":\"Access granted\",\"user\":\"demo\"}\n\nبدون توکن معتبر: HTTP 401","lines":["OAuth2PasswordBearer توکن را از سربرگ Authorization با قالب Bearer دریافت می‌کند.","tokenUrl مسیر ورود را برای مستندات جریان OAuth2 معرفی می‌کند.","کلید امضا از محیط خوانده می‌شود و نبود آن باعث توقف برنامه می‌شود.","create_demo_token فقط برای آزمایش مسیر محافظت‌شده توکن نمایشی می‌سازد؛ در برنامه واقعی توکن پس از ورود موفق صادر می‌شود.","claim مربوط به sub نام کاربری صاحب توکن را نگه می‌دارد.","exp زمان انقضا را تعیین می‌کند.","get_current_user با Depends توکن را از درخواست دریافت می‌کند.","jwt.decode امضا و انقضای توکن را بررسی می‌کند.","فهرست algorithms صریح است تا الگوریتم مورد قبول محدود بماند.","نبود sub به‌عنوان توکن نامعتبر در نظر گرفته می‌شود.","InvalidTokenError خطاهای اعتبارسنجی توکن را پوشش می‌دهد.","HTTP 401 همراه WWW-Authenticate برای ورود نامعتبر برگردانده می‌شود.","پارامتر Depends در private_page باعث می‌شود پیش از اجرای مسیر، اعتبار توکن بررسی شود.","در برنامه واقعی endpoint نمایشی صدور توکن را حذف و مسیر ورود امن را جایگزین کنید."],"practice":"یک endpoint به نام /profile بساز که نام کاربر جاری را از get_current_user دریافت و برگرداند."},
{"id":215,"cat":"API","title":"مدیریت نقش کاربران و سطح دسترسی در FastAPI","level":"حرفه‌ای","goal":"افزودن نقش به کاربر و ساخت وابستگی قابل استفاده مجدد برای محدودکردن endpointها به نقش‌های مجاز.","code":"from fastapi import FastAPI, Depends, HTTPException, status\n\napp = FastAPI()\n\n# در برنامه واقعی این اطلاعات از توکن معتبر و پایگاه داده استخراج می‌شود.\ndef get_current_user():\n    return {\"username\": \"sara\", \"role\": \"editor\"}\n\ndef require_roles(*allowed_roles: str):\n    def role_checker(user: dict = Depends(get_current_user)):\n        if user[\"role\"] not in allowed_roles:\n            raise HTTPException(\n                status_code=status.HTTP_403_FORBIDDEN,\n                detail=\"You do not have permission\"\n            )\n        return user\n    return role_checker\n\n@app.get(\"/profile\")\ndef profile(user: dict = Depends(get_current_user)):\n    return {\"username\": user[\"username\"], \"role\": user[\"role\"]}\n\n@app.get(\"/editor-area\")\ndef editor_area(user: dict = Depends(require_roles(\"editor\", \"admin\"))):\n    return {\"message\": \"Editor access granted\", \"username\": user[\"username\"]}\n\n@app.delete(\"/admin/users/{user_id}\")\ndef delete_user(\n    user_id: int,\n    user: dict = Depends(require_roles(\"admin\"))\n):\n    return {\"message\": \"Admin action accepted\", \"user_id\": user_id}","output":"با کاربر نمایشی با نقش editor:\n\nGET /profile\n{\"username\":\"sara\",\"role\":\"editor\"}\n\nGET /editor-area\n{\"message\":\"Editor access granted\",\"username\":\"sara\"}\n\nDELETE /admin/users/5\nپاسخ: HTTP 403\n\nتوجه: نقش نمونه ثابت است؛ در برنامه واقعی باید از هویت تأییدشده استخراج شود.","lines":["get_current_user در این نمونه یک کاربر نمایشی برمی‌گرداند؛ در برنامه واقعی باید توکن را اعتبارسنجی کند.","نقش کاربر می‌تواند user، editor یا admin باشد.","require_roles یک وابستگی‌ساز دریافت می‌کند؛ یعنی فهرست نقش‌های مجاز را به تابع بررسی تبدیل می‌کند.","تابع داخلی role_checker با Depends کاربر جاری را دریافت می‌کند.","اگر نقش کاربر در allowed_roles نباشد پاسخ 403 Forbidden صادر می‌شود.","در صورت مجازبودن، همان اطلاعات کاربر برگردانده می‌شود.","مسیر profile فقط اطلاعات پایه کاربر جاری را نشان می‌دهد.","editor-area برای نقش editor و admin قابل دسترسی است.","مسیر حذف کاربر فقط نقش admin را می‌پذیرد.","کد نمایشی عملیات واقعی حذف از دیتابیس انجام نمی‌دهد؛ فقط الگوی کنترل دسترسی را نشان می‌دهد.","برای سامانه واقعی نقش را از داده امضاشده و معتبر یا پایگاه داده بخوانید و اجازه ندهید کاربر نقش خود را در درخواست دلخواه تعیین کند.","کنترل دسترسی را در سمت سرور انجام دهید؛ پنهان‌کردن دکمه در رابط کاربری جایگزین مجوزدهی نیست."],"practice":"نقش viewer را اضافه کن که فقط به /profile دسترسی داشته باشد و برای endpoint ویرایش، نقش editor یا admin لازم باشد."},
{"id":216,"cat":"API","title":"آپلود فایل با FastAPI و UploadFile","level":"حرفه‌ای","goal":"دریافت فایل از درخواست multipart، محدودکردن پسوندهای مجاز و ذخیره آن با نام تصادفی به‌جای اعتماد به نام ارسالی کاربر.","code":"# نصب وابستگی‌ها:\n# pip install fastapi uvicorn python-multipart\n\nfrom pathlib import Path\nfrom uuid import uuid4\nfrom fastapi import FastAPI, UploadFile, File, HTTPException\n\napp = FastAPI()\nUPLOAD_DIR = Path(\"uploads\")\nALLOWED_SUFFIXES = {\".txt\", \".pdf\", \".png\", \".jpg\"}\nMAX_SIZE = 2 * 1024 * 1024  # دو مگابایت\n\n@app.post(\"/files\", status_code=201)\nasync def upload_file(file: UploadFile = File(...)):\n    suffix = Path(file.filename or \"\").suffix.lower()\n    if suffix not in ALLOWED_SUFFIXES:\n        raise HTTPException(status_code=415, detail=\"File type not allowed\")\n\n    content = await file.read(MAX_SIZE + 1)\n    if len(content) > MAX_SIZE:\n        raise HTTPException(status_code=413, detail=\"File is too large\")\n\n    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)\n    stored_name = f\"{uuid4().hex}{suffix}\"\n    destination = UPLOAD_DIR / stored_name\n    destination.write_bytes(content)\n\n    return {\n        \"stored_name\": stored_name,\n        \"original_name\": Path(file.filename or \"upload\").name,\n        \"size\": len(content)\n    }","output":"درخواست POST /files با فرم multipart و فیلد file\n\nپاسخ نمونه:\n{\n  \"stored_name\": \"a1b2c3d4e5f6478899aabbccddeeff00.pdf\",\n  \"original_name\": \"report.pdf\",\n  \"size\": 24576\n}\n\nنکته: نام ذخیره‌شده تصادفی است و مقدار نمونه صرفاً نمایشی است.\nاجرا: uvicorn main:app --reload","lines":["Path برای ساخت و مدیریت مسیر فایل‌ها به شکل مستقل از سیستم‌عامل استفاده می‌شود.","uuid4 برای تولید شناسه تصادفی مناسب نام داخلی فایل به کار می‌رود.","UPLOAD_DIR پوشه ذخیره فایل‌ها را تعیین می‌کند.","ALLOWED_SUFFIXES فهرست پسوندهای مجاز این نمونه آموزشی است؛ پسوند به‌تنهایی نوع واقعی فایل را ثابت نمی‌کند.","MAX_SIZE سقف اندازه فایل را بر حسب بایت مشخص می‌کند.","UploadFile فایل multipart را به شکل شیء قابل خواندن در اختیار endpoint می‌گذارد.","پسوند نام ارسالی استخراج و به حروف کوچک تبدیل می‌شود.","اگر پسوند مجاز نباشد پاسخ 415 برگردانده می‌شود.","read با اندازه MAX_SIZE + 1 حداکثر یک بایت بیشتر از سقف می‌خواند تا فایل بزرگ شناسایی شود.","اگر اندازه از سقف عبور کند پاسخ 413 برگردانده می‌شود.","mkdir با parents پوشه را همراه پوشه‌های والد می‌سازد و exist_ok از خطای وجود قبلی جلوگیری می‌کند.","نام ذخیره‌شده از UUID ساخته می‌شود تا نام مسیر ارسالی کاربر به‌عنوان مسیر مقصد استفاده نشود.","write_bytes محتوای فایل را ذخیره می‌کند.","برای سامانه واقعی، نوع فایل را با بررسی محتوای آن تشخیص بده، دسترسی فایل‌ها را محدود کن و در صورت نیاز اسکن امنیتی انجام بده."],"practice":"پسوند .csv را به فهرست مجاز اضافه کن و برای فایل خالی پاسخ خطای 400 برگردان."},
{"id":217,"cat":"API","title":"دانلود امن فایل با FileResponse در FastAPI","level":"حرفه‌ای","goal":"ارائه فایل ذخیره‌شده از طریق API با FileResponse و جلوگیری از دریافت مسیر دلخواه از کاربر.","code":"from pathlib import Path\nfrom fastapi import FastAPI, HTTPException\nfrom fastapi.responses import FileResponse\n\napp = FastAPI()\nUPLOAD_DIR = Path(\"uploads\").resolve()\n\n@app.get(\"/files/{stored_name}\")\ndef download_file(stored_name: str):\n    # فقط نام ساده فایل پذیرفته می‌شود، نه مسیر پوشه.\n    if Path(stored_name).name != stored_name:\n        raise HTTPException(status_code=400, detail=\"Invalid file name\")\n\n    file_path = (UPLOAD_DIR / stored_name).resolve()\n\n    # اطمینان از باقی‌ماندن مسیر داخل پوشه مجاز\n    if file_path.parent != UPLOAD_DIR:\n        raise HTTPException(status_code=400, detail=\"Invalid file path\")\n\n    if not file_path.is_file():\n        raise HTTPException(status_code=404, detail=\"File not found\")\n\n    return FileResponse(\n        path=file_path,\n        filename=stored_name,\n        media_type=\"application/octet-stream\"\n    )","output":"فرض کنید فایل زیر از قبل ذخیره شده باشد:\nuploads/manual.pdf\n\nGET /files/manual.pdf\n\nپاسخ:\nفایل manual.pdf به‌صورت دانلودی ارسال می‌شود.\n\nاگر فایل وجود نداشته باشد:\nHTTP 404\n\nاجرا: uvicorn main:app --reload","lines":["FileResponse پاسخ HTTP مناسب برای ارسال فایل فراهم می‌کند.","UPLOAD_DIR مسیر مطلق پوشه فایل‌های مجاز را مشخص می‌کند.","stored_name فقط شناسه یا نام ذخیره‌شده فایل است و نباید مسیر دلخواه سیستم باشد.","Path(stored_name).name بررسی می‌کند ورودی فقط نام ساده فایل باشد.","resolve مسیر نهایی را به شکل مطلق و نرمال‌شده محاسبه می‌کند.","بررسی parent اطمینان می‌دهد فایل مستقیماً در پوشه مجاز قرار داشته باشد.","is_file بررسی می‌کند مسیر به یک فایل موجود اشاره کند.","اگر فایل پیدا نشود پاسخ 404 برگردانده می‌شود.","FileResponse فایل را به‌عنوان پاسخ HTTP ارسال می‌کند.","filename نام پیشنهادی هنگام دانلود را تعیین می‌کند.","application/octet-stream مرورگر را به دریافت فایل به‌عنوان داده عمومی راهنمایی می‌کند.","در برنامه واقعی قبل از دانلود، مجوز دسترسی کاربر به همان فایل را نیز بررسی کن."],"practice":"یک جدول SQLite برای فایل‌ها بساز و فقط وقتی شناسه فایل در جدول متعلق به کاربر جاری است اجازه دانلود بده."},
{"id":218,"cat":"API","title":"ذخیره مشخصات فایل‌های آپلودشده در SQLite","level":"حرفه‌ای","goal":"ثبت نام اصلی، نام ذخیره‌شده، اندازه و زمان ایجاد فایل در SQLite تا بتوان فایل‌ها را از طریق شناسه مدیریت کرد.","code":"from contextlib import closing\nfrom datetime import datetime, timezone\nimport sqlite3\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDB = \"file_records.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS files(\n                id INTEGER PRIMARY KEY AUTOINCREMENT,\n                original_name TEXT NOT NULL,\n                stored_name TEXT NOT NULL UNIQUE,\n                size_bytes INTEGER NOT NULL CHECK(size_bytes >= 0),\n                created_at TEXT NOT NULL\n            )\n        \"\"\")\n        con.commit()\n\nsetup()\n\nclass FileRecordInput(BaseModel):\n    original_name: str = Field(min_length=1, max_length=255)\n    stored_name: str = Field(min_length=1, max_length=100)\n    size_bytes: int = Field(ge=0)\n\n@app.post(\"/file-records\", status_code=201)\ndef create_file_record(data: FileRecordInput):\n    created_at = datetime.now(timezone.utc).isoformat()\n    with closing(connect()) as con:\n        cur = con.execute(\n            \"\"\"INSERT INTO files\n               (original_name, stored_name, size_bytes, created_at)\n               VALUES (?, ?, ?, ?)\"\"\",\n            (data.original_name, data.stored_name, data.size_bytes, created_at)\n        )\n        con.commit()\n        return {\"id\": cur.lastrowid, **data.model_dump(), \"created_at\": created_at}\n\n@app.get(\"/file-records/{file_id}\")\ndef get_file_record(file_id: int):\n    with closing(connect()) as con:\n        row = con.execute(\n            \"SELECT * FROM files WHERE id = ?\", (file_id,)\n        ).fetchone()\n        if row is None:\n            from fastapi import HTTPException\n            raise HTTPException(status_code=404, detail=\"File record not found\")\n        return dict(row)","output":"POST /file-records\n{\n  \"original_name\": \"notes.pdf\",\n  \"stored_name\": \"f8a21c.pdf\",\n  \"size_bytes\": 4096\n}\n\nپاسخ نمونه:\n{\n  \"id\": 1,\n  \"original_name\": \"notes.pdf\",\n  \"stored_name\": \"f8a21c.pdf\",\n  \"size_bytes\": 4096,\n  \"created_at\": \"2026-12-24T...\"\n}\n\nGET /file-records/1 اطلاعات همان رکورد را برمی‌گرداند.\nاجرا: uvicorn main:app --reload","lines":["closing برای بستن اتصال SQLite پس از پایان بلوک استفاده می‌شود.","datetime و timezone زمان ثبت فایل را به شکل UTC تولید می‌کنند.","جدول files اطلاعات توصیفی فایل را ذخیره می‌کند، نه محتوای باینری آن را.","stored_name قید UNIQUE دارد تا نام ذخیره‌شده تکراری ثبت نشود.","CHECK اندازه منفی را در سطح پایگاه داده نیز ممنوع می‌کند.","FileRecordInput ورودی را اعتبارسنجی می‌کند.","Field(min_length و max_length) طول نام‌ها را محدود می‌کند.","Field(ge=0) اندازه صفر یا بیشتر را می‌پذیرد.","isoformat زمان را به رشته استاندارد تبدیل می‌کند.","INSERT چهار مقدار را با placeholder به پایگاه داده می‌فرستد.","commit رکورد را پایدار می‌کند.","lastrowid شناسه رکورد تازه را برمی‌گرداند.","در مسیر GET، رکورد با شناسه پارامتری جست‌وجو می‌شود.","اگر رکورد وجود نداشته باشد پاسخ 404 برگردانده می‌شود.","در سامانه واقعی، این endpoint باید فقط پس از آپلود موفق و بررسی مجوز کاربر فراخوانی شود."],"practice":"یک ستون owner_id به جدول اضافه کن و endpoint فهرست فایل‌ها را طوری بساز که فقط فایل‌های یک کاربر را نمایش دهد."},
{"id":219,"cat":"API","title":"نمایش فهرست فایل‌ها با صفحه‌بندی در FastAPI","level":"حرفه‌ای","goal":"ساخت endpoint فهرست فایل‌ها با پارامترهای limit و offset و مرتب‌سازی بر اساس زمان ثبت.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, Query\n\napp = FastAPI()\nDB = \"file_records.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\n@app.get(\"/file-records\")\ndef list_file_records(\n    limit: int = Query(default=10, ge=1, le=100),\n    offset: int = Query(default=0, ge=0)\n):\n    with closing(connect()) as con:\n        total = con.execute(\n            \"SELECT COUNT(*) AS count FROM files\"\n        ).fetchone()[\"count\"]\n\n        rows = con.execute(\n            \"\"\"SELECT id, original_name, stored_name, size_bytes, created_at\n               FROM files\n               ORDER BY id DESC\n               LIMIT ? OFFSET ?\"\"\",\n            (limit, offset)\n        ).fetchall()\n\n        return {\n            \"total\": total,\n            \"limit\": limit,\n            \"offset\": offset,\n            \"items\": [dict(row) for row in rows]\n        }","output":"GET /file-records?limit=10&offset=0\n\nپاسخ نمونه:\n{\n  \"total\": 23,\n  \"limit\": 10,\n  \"offset\": 0,\n  \"items\": [\n    {\n      \"id\": 23,\n      \"original_name\": \"report.pdf\",\n      \"stored_name\": \"a81f.pdf\",\n      \"size_bytes\": 2048,\n      \"created_at\": \"2026-12-24T...\"\n    }\n  ]\n}\n\nتعداد items به داده‌های موجود بستگی دارد.\nاجرا: uvicorn main:app --reload","lines":["Query پارامترهای صفحه‌بندی را از URL می‌گیرد.","limit تعداد رکوردهای هر صفحه است و مقدار آن بین ۱ تا ۱۰۰ محدود شده است.","offset تعداد رکوردهایی است که پیش از شروع نتایج نادیده گرفته می‌شوند.","COUNT تعداد کل فایل‌ها را مستقل از صفحه جاری محاسبه می‌کند.","ORDER BY id DESC جدیدترین رکوردها را ابتدا نمایش می‌دهد.","LIMIT تعداد نتیجه‌های بازگشتی را محدود می‌کند.","OFFSET نقطه شروع نتیجه‌ها را تعیین می‌کند.","علامت‌های ? برای مقادیر limit و offset از تزریق SQL جلوگیری می‌کنند.","fetchall همه ردیف‌های همان صفحه را دریافت می‌کند.","dict(row) ردیف‌ها را به داده‌های قابل تبدیل به JSON تبدیل می‌کند.","total به رابط کاربری کمک می‌کند تعداد کل نتایج را نشان دهد.","اگر جدول files هنوز ایجاد نشده باشد، ابتدا باید setup مثال ۲۱۸ اجرا شده باشد."],"practice":"یک پارامتر search اضافه کن تا نام اصلی فایل با LIKE جست‌وجو شود و جست‌وجو با صفحه‌بندی ترکیب گردد."},
{"id":220,"cat":"API","title":"حذف فایل و رکورد آن با کنترل مسیر در FastAPI","level":"حرفه‌ای","goal":"حذف فایل از پوشه مجاز و سپس حذف رکورد SQLite، با بررسی وجود رکورد و جلوگیری از پذیرش مسیر دلخواه.","code":"from contextlib import closing\nfrom pathlib import Path\nimport sqlite3\nfrom fastapi import FastAPI, HTTPException, status\n\napp = FastAPI()\nDB = \"file_records.db\"\nUPLOAD_DIR = Path(\"uploads\").resolve()\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\n@app.delete(\"/file-records/{file_id}\", status_code=status.HTTP_204_NO_CONTENT)\ndef delete_file_record(file_id: int):\n    with closing(connect()) as con:\n        row = con.execute(\n            \"SELECT stored_name FROM files WHERE id = ?\", (file_id,)\n        ).fetchone()\n\n        if row is None:\n            raise HTTPException(status_code=404, detail=\"File record not found\")\n\n        stored_name = row[\"stored_name\"]\n        if Path(stored_name).name != stored_name:\n            raise HTTPException(status_code=400, detail=\"Invalid stored file name\")\n\n        file_path = (UPLOAD_DIR / stored_name).resolve()\n        if file_path.parent != UPLOAD_DIR:\n            raise HTTPException(status_code=400, detail=\"Invalid file path\")\n\n        if file_path.exists():\n            if not file_path.is_file():\n                raise HTTPException(status_code=400, detail=\"Target is not a file\")\n            file_path.unlink()\n\n        con.execute(\"DELETE FROM files WHERE id = ?\", (file_id,))\n        con.commit()\n    return None","output":"DELETE /file-records/1\n\nاگر رکورد و فایل موجود باشند:\nHTTP 204 No Content\n\nاگر شناسه وجود نداشته باشد:\nHTTP 404\n\nاگر فایل قبلاً از دیسک حذف شده باشد، رکورد پایگاه داده نیز حذف می‌شود.\nاجرا: uvicorn main:app --reload\n\nاین مثال به جدول files از مثال ۲۱۸ و پوشه uploads از مثال ۲۱۶ نیاز دارد.","lines":["status.HTTP_204_NO_CONTENT کد پاسخ موفق بدون بدنه را تعیین می‌کند.","connect اتصال SQLite را با دسترسی ردیف‌ها از طریق نام ستون ایجاد می‌کند.","ابتدا فقط نام ذخیره‌شده فایل با شناسه موردنظر از جدول خوانده می‌شود.","مقدار file_id به‌صورت پارامتر SQL ارسال می‌شود.","اگر رکورد وجود نداشته باشد پاسخ 404 صادر می‌شود.","stored_name از پایگاه داده خوانده می‌شود؛ مسیر مستقیم از درخواست کاربر پذیرفته نمی‌شود.","بررسی Path.name مانع استفاده از نامی می‌شود که شامل مسیر پوشه باشد.","resolve مسیر نهایی را نرمال می‌کند.","بررسی parent اطمینان می‌دهد مسیر در پوشه مجاز باقی بماند.","اگر فایل وجود داشته باشد، is_file بررسی می‌کند مقصد فایل معمولی باشد.","unlink فایل را از دیسک حذف می‌کند.","سپس DELETE رکورد متناظر را با شناسه پارامتری حذف می‌کند.","commit حذف رکورد را ثبت می‌کند.","این نمونه عملیات فایل و دیتابیس را در یک تراکنش مشترک اتمی نمی‌کند؛ در پروژه واقعی برای خطاهای میانی، ثبت وضعیت و روند پاک‌سازی قابل بازیابی طراحی کن.","این endpoint باید فقط برای مالک فایل یا کاربر دارای مجوز حذف قابل دسترسی باشد."],"practice":"به‌جای حذف فوری فایل، ابتدا آن را به پوشه trash منتقل کن و یک endpoint جدا برای حذف دائمی بساز."},
{"id":221,"cat":"API","title":"جست‌وجوی پیشرفته محصولات با FastAPI و SQLite","level":"حرفه‌ای","goal":"جست‌وجوی محصولات با عبارت، حداقل و حداکثر قیمت و شناسه دسته؛ همه مقادیر با پارامترهای امن SQL ارسال می‌شوند.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, Query, HTTPException\n\napp = FastAPI()\nDB = \"products.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.execute(\"\"\"CREATE TABLE IF NOT EXISTS products(\n            id INTEGER PRIMARY KEY, title TEXT NOT NULL,\n            price REAL NOT NULL CHECK(price >= 0), category_id INTEGER NOT NULL\n        )\"\"\")\n        con.executemany(\n            \"INSERT OR IGNORE INTO products VALUES (?, ?, ?, ?)\",\n            [(1,\"Python Book\",250,1),(2,\"Laptop Stand\",900,2),\n             (3,\"Python Course\",500,1),(4,\"USB Cable\",80,3)]\n        )\n        con.commit()\n\nsetup()\n\n@app.get(\"/products/search\")\ndef search_products(\n    q: str = Query(default=\"\", max_length=80),\n    min_price: float | None = Query(default=None, ge=0),\n    max_price: float | None = Query(default=None, ge=0),\n    category_id: int | None = Query(default=None, ge=1)\n):\n    if min_price is not None and max_price is not None and min_price > max_price:\n        raise HTTPException(status_code=400, detail=\"Invalid price range\")\n\n    sql = \"SELECT id, title, price, category_id FROM products WHERE 1=1\"\n    params = []\n    if q.strip():\n        sql += \" AND title LIKE ?\"\n        params.append(\"%\" + q.strip() + \"%\")\n    if min_price is not None:\n        sql += \" AND price >= ?\"\n        params.append(min_price)\n    if max_price is not None:\n        sql += \" AND price <= ?\"\n        params.append(max_price)\n    if category_id is not None:\n        sql += \" AND category_id = ?\"\n        params.append(category_id)\n\n    sql += \" ORDER BY id\"\n    with closing(connect()) as con:\n        rows = con.execute(sql, params).fetchall()\n        return {\"count\": len(rows), \"items\": [dict(row) for row in rows]}","output":"GET /products/search?q=Python&min_price=200&max_price=600&category_id=1\n\n{\n  \"count\": 2,\n  \"items\": [\n    {\"id\": 1, \"title\": \"Python Book\", \"price\": 250.0, \"category_id\": 1},\n    {\"id\": 3, \"title\": \"Python Course\", \"price\": 500.0, \"category_id\": 1}\n  ]\n}\n\nاجرا: uvicorn main:app --reload","lines":["sqlite3 کتابخانه داخلی پایتون است و نصب جداگانه نمی‌خواهد.","closing اتصال پایگاه داده را پس از پایان بلوک می‌بندد.","row_factory اجازه می‌دهد ستون‌ها با نامشان خوانده شوند.","CREATE TABLE IF NOT EXISTS جدول را در صورت نبودن می‌سازد.","INSERT OR IGNORE داده‌های نمونه با شناسه ثابت را بدون تکثیر وارد می‌کند.","Query پارامترهای URL را دریافت و اعتبارسنجی می‌کند.","مقدار None یعنی کاربر آن فیلتر اختیاری را نفرستاده است.","اگر حداقل قیمت از حداکثر بیشتر باشد پاسخ ۴۰۰ برمی‌گردد.","WHERE 1=1 نقطه شروعی ساده برای افزودن شرط‌های اختیاری است.","هر شرط فقط وقتی افزوده می‌شود که پارامتر مربوطه مقدار داشته باشد.","علامت ? جای‌نگهدار مقدار SQL است و مقدار ورودی جداگانه در params قرار می‌گیرد.","LIKE همراه درصدها جست‌وجوی بخشی از عنوان را انجام می‌دهد.","execute دستور SQL و مقادیر را جداگانه اجرا می‌کند؛ ورودی به متن SQL چسبانده نمی‌شود.","fetchall ردیف‌های منطبق را دریافت می‌کند.","dict(row) ردیف SQLite را به دیکشنری قابل تبدیل به JSON تبدیل می‌کند.","برای اجرای API باید FastAPI و Uvicorn نصب باشند: python -m pip install fastapi uvicorn."],"practice":"پارامتر min_category_id یا یک فیلتر موجودی اضافه کن و نتیجه‌ها را بر اساس آن محدود کن."},
{"id":222,"cat":"API","title":"فیلتر چندشرطی سفارش‌ها با FastAPI","level":"حرفه‌ای","goal":"فیلتر سفارش‌ها با وضعیت، شناسه کاربر و بازه مبلغ، همراه با اعتبارسنجی ورودی و query پارامتری.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI, Query, HTTPException\n\napp = FastAPI()\nDB = \"orders.db\"\n\ndef connect():\n    con = sqlite3.connect(DB)\n    con.row_factory = sqlite3.Row\n    return con\n\ndef setup():\n    with closing(connect()) as con:\n        con.execute(\"\"\"CREATE TABLE IF NOT EXISTS orders(\n            id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL,\n            status TEXT NOT NULL, total REAL NOT NULL CHECK(total >= 0)\n        )\"\"\")\n        con.executemany(\n            \"INSERT OR IGNORE INTO orders VALUES (?, ?, ?, ?)\",\n            [(1,10,\"paid\",1200),(2,10,\"pending\",450),\n             (3,11,\"paid\",800),(4,12,\"cancelled\",300)]\n        )\n        con.commit()\n\nsetup()\n\n@app.get(\"/orders\")\ndef filter_orders(\n    status: str | None = Query(default=None, max_length=20),\n    user_id: int | None = Query(default=None, ge=1),\n    min_total: float | None = Query(default=None, ge=0),\n    max_total: float | None = Query(default=None, ge=0)\n):\n    if status is not None and status not in {\"paid\",\"pending\",\"cancelled\"}:\n        raise HTTPException(status_code=400, detail=\"Invalid status\")\n    if min_total is not None and max_total is not None and min_total > max_total:\n        raise HTTPException(status_code=400, detail=\"Invalid total range\")\n\n    sql = \"SELECT id, user_id, status, total FROM orders WHERE 1=1\"\n    params = []\n    if status is not None:\n        sql += \" AND status = ?\"\n        params.append(status)\n    if user_id is not None:\n        sql += \" AND user_id = ?\"\n        params.append(user_id)\n    if min_total is not None:\n        sql += \" AND total >= ?\"\n        params.append(min_total)\n    if max_total is not None:\n        sql += \" AND total <= ?\"\n        params.append(max_total)\n\n    sql += \" ORDER BY id\"\n    with closing(connect()) as con:\n        rows = con.execute(sql, params).fetchall()\n        return {\"count\": len(rows), \"orders\": [dict(row) for row in rows]}","output":"GET /orders?status=paid&user_id=10&min_total=500\n\n{\n  \"count\": 1,\n  \"orders\": [\n    {\"id\": 1, \"user_id\": 10, \"status\": \"paid\", \"total\": 1200.0}\n  ]\n}\n\nاجرا: uvicorn main:app --reload","lines":["FastAPI مسیر API را می‌سازد و Query پارامترهای URL را اعتبارسنجی می‌کند.","جدول orders اطلاعات شناسه سفارش، کاربر، وضعیت و مبلغ را نگه می‌دارد.","قید CHECK مانع ذخیره مبلغ منفی می‌شود.","داده‌های نمونه با شناسه ثابت و INSERT OR IGNORE تکراری نمی‌شوند.","status وضعیت سفارش را می‌گیرد و طول آن محدود است.","user_id باید عدد مثبت باشد.","min_total و max_total بازه مبلغ را تعیین می‌کنند.","وضعیت ورودی با مجموعه وضعیت‌های مجاز مقایسه می‌شود.","بازه مبلغ پیش از اجرای query بررسی می‌شود.","SQL پایه ستون‌های موردنیاز را انتخاب می‌کند.","params مقادیر ورودی را جدا از متن SQL نگه می‌دارد.","برای هر فیلتر فعال، شرط مشخصی با جای‌نگهدار ? اضافه می‌شود.","نام ستون‌ها ثابت و در خود برنامه نوشته شده‌اند، نه از ورودی کاربر.","execute مقدارها را به‌صورت پارامتری ارسال می‌کند.","ORDER BY id ترتیب نتیجه‌ها را ثابت می‌کند.","ردیف‌ها به دیکشنری تبدیل می‌شوند تا FastAPI آن‌ها را JSON کند.","نصب موردنیاز: python -m pip install fastapi uvicorn."],"practice":"فیلتر تاریخ ثبت سفارش را اضافه کن؛ ورودی تاریخ را اعتبارسنجی و مقدار آن را با جای‌نگهدار SQL بفرست."},
{"id":223,"cat":"API","title":"خروجی گرفتن از اطلاعات به CSV در FastAPI","level":"حرفه‌ای","goal":"ساخت فایل CSV در حافظه و ارسال آن برای دانلود از endpoint؛ csv و io داخلی پایتون هستند.","code":"import csv\nimport io\nfrom contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI\nfrom fastapi.responses import StreamingResponse\n\napp = FastAPI()\nDB = \"products.db\"\n\ndef setup():\n    with closing(sqlite3.connect(DB)) as con:\n        con.execute(\"\"\"CREATE TABLE IF NOT EXISTS products(\n            id INTEGER PRIMARY KEY, title TEXT NOT NULL, price REAL NOT NULL\n        )\"\"\")\n        con.executemany(\n            \"INSERT OR IGNORE INTO products VALUES (?, ?, ?)\",\n            [(1,\"Python Book\",250),(2,\"Keyboard\",700),(3,\"USB Cable\",80)]\n        )\n        con.commit()\n\nsetup()\n\n@app.get(\"/products/export.csv\")\ndef export_products_csv():\n    with closing(sqlite3.connect(DB)) as con:\n        con.row_factory = sqlite3.Row\n        rows = con.execute(\n            \"SELECT id, title, price FROM products ORDER BY id\"\n        ).fetchall()\n\n    buffer = io.StringIO()\n    writer = csv.DictWriter(buffer, fieldnames=[\"id\",\"title\",\"price\"])\n    writer.writeheader()\n    writer.writerows([dict(row) for row in rows])\n\n    csv_text = \"\\ufeff\" + buffer.getvalue()\n    return StreamingResponse(\n        iter([csv_text]),\n        media_type=\"text/csv; charset=utf-8\",\n        headers={\"Content-Disposition\":\"attachment; filename=products.csv\"}\n    )","output":"GET /products/export.csv\n\nمحتوای فایل:\nid,title,price\n1,Python Book,250.0\n2,Keyboard,700.0\n3,USB Cable,80.0\n\nBOM ابتدای فایل به سازگاری بهتر برخی نسخه‌های Excel با UTF-8 کمک می‌کند.\nاجرا: uvicorn main:app --reload","lines":["csv و io ماژول‌های داخلی پایتون‌اند و نیاز به pip ندارند.","StreamingResponse پاسخ HTTP را برای ارسال محتوای متنی یا جریانی فراهم می‌کند.","جدول نمونه در صورت نبودن ساخته می‌شود.","INSERT OR IGNORE از تکثیر داده‌های آزمایشی در اجرای مجدد جلوگیری می‌کند.","row_factory دسترسی به ستون‌ها را با نام فراهم می‌کند.","SELECT فقط ستون‌هایی را می‌خواند که باید صادر شوند.","StringIO یک جریان متنی در حافظه می‌سازد و فایل واقعی روی دیسک ایجاد نمی‌کند.","DictWriter دیکشنری‌ها را بر اساس ترتیب fieldnames به ردیف CSV تبدیل می‌کند.","writeheader نام ستون‌ها را می‌نویسد.","writerows چندین ردیف را پشت سر هم می‌نویسد.","dict(row) ردیف SQLite را به دیکشنری معمولی تبدیل می‌کند.","getvalue کل متن تولیدشده را برمی‌گرداند؛ بنابراین seek لازم نیست.","BOM در ابتدای متن به تشخیص UTF-8 در بعضی نرم‌افزارها کمک می‌کند.","iter یک iterable تک‌عضوی برای StreamingResponse می‌سازد.","media_type نوع محتوای پاسخ را CSV اعلام می‌کند.","Content-Disposition نام فایل پیشنهادی برای دانلود را تعیین می‌کند.","برای این API فقط FastAPI و Uvicorn نصب می‌شوند: python -m pip install fastapi uvicorn."],"practice":"ستون category را به جدول اضافه کن و آن را نیز در فایل CSV قرار بده."},
{"id":224,"cat":"API","title":"خروجی گرفتن از اطلاعات به JSON و دانلود فایل","level":"حرفه‌ای","goal":"خواندن داده‌ها از SQLite، تبدیل آن‌ها به JSON خوانا و ارائه فایل دانلودی با نام مشخص.","code":"import json\nfrom contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI\nfrom fastapi.responses import Response\n\napp = FastAPI()\nDB = \"products.db\"\n\ndef setup():\n    with closing(sqlite3.connect(DB)) as con:\n        con.execute(\"\"\"CREATE TABLE IF NOT EXISTS products(\n            id INTEGER PRIMARY KEY, title TEXT NOT NULL, price REAL NOT NULL\n        )\"\"\")\n        con.executemany(\n            \"INSERT OR IGNORE INTO products VALUES (?, ?, ?)\",\n            [(1,\"Python Book\",250),(2,\"Keyboard\",700)]\n        )\n        con.commit()\n\nsetup()\n\n@app.get(\"/products/export.json\")\ndef export_products_json():\n    with closing(sqlite3.connect(DB)) as con:\n        con.row_factory = sqlite3.Row\n        rows = con.execute(\n            \"SELECT id, title, price FROM products ORDER BY id\"\n        ).fetchall()\n\n    data = [dict(row) for row in rows]\n    json_text = json.dumps(data, ensure_ascii=False, indent=2)\n    return Response(\n        content=json_text,\n        media_type=\"application/json\",\n        headers={\"Content-Disposition\":\"attachment; filename=products.json\"}\n    )","output":"GET /products/export.json\n\nمحتوای فایل:\n[\n  {\"id\": 1, \"title\": \"Python Book\", \"price\": 250.0},\n  {\"id\": 2, \"title\": \"Keyboard\", \"price\": 700.0}\n]\n\nاجرا: uvicorn main:app --reload","lines":["json و sqlite3 کتابخانه‌های داخلی پایتون هستند.","Response پاسخ HTTP با محتوای مشخص ایجاد می‌کند.","جدول محصولات در صورت نبودن ساخته می‌شود.","INSERT OR IGNORE داده‌های نمونه را بدون تکثیر وارد می‌کند.","row_factory اجازه دسترسی به ستون‌ها با نام را می‌دهد.","SELECT داده‌های لازم را از SQLite می‌خواند.","fetchall همه ردیف‌های نتیجه را می‌گیرد.","dict(row) هر ردیف را به دیکشنری تبدیل می‌کند.","data فهرستی از دیکشنری‌های محصولات است.","json.dumps داده پایتون را به رشته JSON تبدیل می‌کند.","ensure_ascii=False حروف فارسی را به شکل قابل‌خواندن نگه می‌دارد.","indent=2 خروجی را با تورفتگی مرتب می‌کند.","Response متن JSON را در بدنه پاسخ HTTP می‌فرستد.","media_type نوع محتوا را application/json مشخص می‌کند.","Content-Disposition نام فایل دانلودی را تعیین می‌کند.","برای اجرای API باید FastAPI و Uvicorn نصب باشند: python -m pip install fastapi uvicorn."],"practice":"یک پارامتر category_id به endpoint اضافه کن و فقط محصولات همان دسته را به JSON صادر کن."},
{"id":225,"cat":"API","title":"واردکردن گروهی محصولات به SQLite با FastAPI","level":"حرفه‌ای","goal":"دریافت فهرست محصولات، اعتبارسنجی با Pydantic و درج گروهی در SQLite همراه گزارش تعداد ثبت‌شده و موارد تکراری.","code":"from contextlib import closing\nimport sqlite3\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\nDB = \"bulk_products.db\"\n\ndef setup():\n    with closing(sqlite3.connect(DB)) as con:\n        con.execute(\"\"\"CREATE TABLE IF NOT EXISTS products(\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            sku TEXT NOT NULL UNIQUE,\n            title TEXT NOT NULL,\n            price REAL NOT NULL CHECK(price >= 0)\n        )\"\"\")\n        con.commit()\n\nsetup()\n\nclass ProductInput(BaseModel):\n    sku: str = Field(min_length=2, max_length=30)\n    title: str = Field(min_length=2, max_length=100)\n    price: float = Field(ge=0)\n\nclass BulkProductsInput(BaseModel):\n    items: list[ProductInput] = Field(min_length=1, max_length=100)\n\n@app.post(\"/products/bulk\")\ndef bulk_create_products(payload: BulkProductsInput):\n    values = [(item.sku, item.title, item.price) for item in payload.items]\n\n    with closing(sqlite3.connect(DB)) as con:\n        try:\n            before = con.total_changes\n            con.executemany(\n                \"INSERT OR IGNORE INTO products(sku, title, price) VALUES (?, ?, ?)\",\n                values\n            )\n            inserted = con.total_changes - before\n            con.commit()\n        except Exception:\n            con.rollback()\n            raise\n\n    return {\n        \"received\": len(values),\n        \"inserted\": inserted,\n        \"ignored_duplicates\": len(values) - inserted\n    }\n\n@app.get(\"/products\")\ndef list_products():\n    with closing(sqlite3.connect(DB)) as con:\n        con.row_factory = sqlite3.Row\n        rows = con.execute(\"SELECT id, sku, title, price FROM products ORDER BY id\").fetchall()\n        return [dict(row) for row in rows]","output":"POST /products/bulk\nContent-Type: application/json\n\n{\n  \"items\": [\n    {\"sku\":\"BK-01\",\"title\":\"Python Book\",\"price\":250},\n    {\"sku\":\"KB-01\",\"title\":\"Keyboard\",\"price\":700},\n    {\"sku\":\"BK-01\",\"title\":\"Duplicate Book\",\"price\":300}\n  ]\n}\n\nپاسخ:\n{\n  \"received\": 3,\n  \"inserted\": 2,\n  \"ignored_duplicates\": 1\n}\n\nاجرا: uvicorn main:app --reload","lines":["Pydantic مدل‌های ورودی را اعتبارسنجی می‌کند.","جدول products با شناسه خودکار ساخته می‌شود.","قید UNIQUE روی sku مانع ثبت دوباره یک کد محصول می‌شود.","قید CHECK مبلغ منفی را در سطح پایگاه داده نیز رد می‌کند.","ProductInput ساختار و محدودیت‌های هر محصول را تعریف می‌کند.","Field طول SKU و عنوان را محدود می‌کند.","ge=0 قیمت صفر یا بیشتر را می‌پذیرد.","BulkProductsInput فهرست محصولات را دریافت می‌کند.","min_length=1 فهرست خالی را رد می‌کند.","max_length=100 اندازه هر درخواست گروهی را محدود می‌کند.","values داده‌های اعتبارسنجی‌شده را به tupleهای مناسب دستور SQL تبدیل می‌کند.","total_changes تعداد تغییرات اتصال SQLite را ثبت می‌کند.","executemany یک دستور پارامتری را برای همه tupleها اجرا می‌کند.","INSERT OR IGNORE ردیف‌هایی را که با قید یکتایی تعارض دارند نادیده می‌گیرد.","اختلاف total_changes قبل و بعد تعداد ردیف‌های واقعاً درج‌شده را نشان می‌دهد.","commit تراکنش موفق را ثبت می‌کند.","در صورت بروز خطا rollback تراکنش را برمی‌گرداند و raise خطا را دوباره منتشر می‌کند.","ignored_duplicates تعداد ورودی‌های درج‌نشده را گزارش می‌کند؛ در این مثال علت معمول، SKU تکراری است.","در endpoint فهرست، ردیف‌ها به دیکشنری تبدیل می‌شوند تا FastAPI آن‌ها را JSON کند.","نصب موردنیاز: python -m pip install fastapi uvicorn pydantic."],"practice":"فیلد description اختیاری اضافه کن و پاسخ را گسترش بده تا SKUهای تکراری را نیز جداگانه گزارش کند."},
{"id":226,"cat":"API","title":"ثبت‌نام کاربر و هش امن رمز عبور","level":"حرفه‌ای","goal":"ساخت endpoint ثبت‌نام، اعتبارسنجی ایمیل، هش رمز عبور با Argon2 و جلوگیری از ایمیل تکراری.","code":"import sqlite3\nfrom contextlib import closing\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, EmailStr, Field\nfrom pwdlib import PasswordHash\n\napp = FastAPI()\nDB = \"users.db\"\nhasher = PasswordHash.recommended()\n\ndef setup():\n    with closing(sqlite3.connect(DB)) as con:\n        con.execute(\"\"\"CREATE TABLE IF NOT EXISTS users(\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            email TEXT NOT NULL UNIQUE,\n            password_hash TEXT NOT NULL,\n            role TEXT NOT NULL DEFAULT 'user'\n        )\"\"\")\n        con.commit()\n\nsetup()\n\nclass RegisterInput(BaseModel):\n    email: EmailStr\n    password: str = Field(min_length=8, max_length=128)\n\n@app.post(\"/auth/register\", status_code=201)\ndef register(data: RegisterInput):\n    hashed = hasher.hash(data.password)\n    email = str(data.email).lower()\n    try:\n        with closing(sqlite3.connect(DB)) as con:\n            cursor = con.execute(\n                \"INSERT INTO users(email, password_hash) VALUES (?, ?)\",\n                (email, hashed)\n            )\n            con.commit()\n            new_id = cursor.lastrowid\n    except sqlite3.IntegrityError:\n        raise HTTPException(status_code=409, detail=\"Email already registered\")\n    return {\"id\": new_id, \"email\": email, \"message\": \"Account created\"}","output":"POST /auth/register\n{\n  \"email\": \"student@example.com\",\n  \"password\": \"A-Strong-Demo-Password-123\"\n}\n\nپاسخ:\n{\n  \"id\": 1,\n  \"email\": \"student@example.com\",\n  \"message\": \"Account created\"\n}\n\nرمز اصلی ذخیره نمی‌شود؛ فقط هش آن در پایگاه داده قرار می‌گیرد.","lines":["sqlite3 و closing ابزارهای داخلی پایتون برای کار با پایگاه داده و بستن اتصال هستند.","FastAPI endpoint ثبت‌نام را ایجاد می‌کند.","EmailStr قالب ایمیل را بررسی می‌کند و به بسته email-validator نیاز دارد.","PasswordHash از pwdlib برای هش‌کردن و بررسی رمز استفاده می‌کند.","recommended روش هش پیشنهادی کتابخانه را انتخاب می‌کند؛ در این نمونه Argon2 استفاده می‌شود.","جدول users شناسه، ایمیل یکتا، هش رمز و نقش را نگه می‌دارد.","قید UNIQUE مانع ثبت ایمیل تکراری در سطح پایگاه داده می‌شود.","RegisterInput ساختار داده ورودی را مشخص می‌کند.","Field حداقل ۸ و حداکثر ۱۲۸ نویسه برای رمز تعیین می‌کند.","تابع register پس از اعتبارسنجی داده اجرا می‌شود.","hasher.hash رمز خام را به هش یک‌طرفه تبدیل می‌کند.","ایمیل به حروف کوچک تبدیل می‌شود تا اختلاف حروف بزرگ و کوچک حساب تکراری نسازد.","علامت ? جای‌نگهدار مقدار SQL است و داده‌ها جدا از دستور ارسال می‌شوند.","commit درج موفق را ثبت می‌کند.","IntegrityError هنگام نقض قید یکتایی مدیریت می‌شود.","خطای 409 نشان می‌دهد ایمیل قبلاً ثبت شده است.","پاسخ شامل شناسه و ایمیل است و هش رمز را افشا نمی‌کند.","نصب: python -m pip install fastapi uvicorn 'pwdlib[argon2]' email-validator."],"practice":"فیلد display_name را به مدل و جدول اضافه کن و در پاسخ ثبت‌نام نمایش بده."},
{"id":227,"cat":"API","title":"ورود کاربر و ساخت توکن JWT","level":"حرفه‌ای","goal":"بررسی رمز عبور با هش ذخیره‌شده و صدور توکن JWT امضاشده با زمان انقضا.","code":"import os\nimport sqlite3\nfrom contextlib import closing\nfrom datetime import datetime, timedelta, timezone\nimport jwt\nfrom pwdlib import PasswordHash\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, EmailStr\n\napp = FastAPI()\nDB = \"users.db\"\nhasher = PasswordHash.recommended()\nSECRET_KEY = os.getenv(\"JWT_SECRET_KEY\")\nif not SECRET_KEY:\n    raise RuntimeError(\"Set JWT_SECRET_KEY before starting\")\n\nclass LoginInput(BaseModel):\n    email: EmailStr\n    password: str\n\n@app.post(\"/auth/login\")\ndef login(data: LoginInput):\n    with closing(sqlite3.connect(DB)) as con:\n        con.row_factory = sqlite3.Row\n        user = con.execute(\n            \"SELECT id, email, password_hash, role FROM users WHERE email = ?\",\n            (str(data.email).lower(),)\n        ).fetchone()\n\n    if user is None or not hasher.verify(data.password, user[\"password_hash\"]):\n        raise HTTPException(status_code=401, detail=\"Incorrect email or password\")\n\n    now = datetime.now(timezone.utc)\n    claims = {\n        \"sub\": str(user[\"id\"]),\n        \"role\": user[\"role\"],\n        \"iat\": now,\n        \"exp\": now + timedelta(minutes=30)\n    }\n    token = jwt.encode(claims, SECRET_KEY, algorithm=\"HS256\")\n    return {\"access_token\": token, \"token_type\": \"bearer\", \"expires_in\": 1800}","output":"POST /auth/login\n{\n  \"email\": \"student@example.com\",\n  \"password\": \"A-Strong-Demo-Password-123\"\n}\n\nپاسخ نمونه:\n{\n  \"access_token\": \"<signed-jwt-token>\",\n  \"token_type\": \"bearer\",\n  \"expires_in\": 1800\n}\n\nدر PowerShell پیش از اجرای برنامه، کلید محرمانه را برای همان نشست تنظیم کن:\n$env:JWT_SECRET_KEY = \"یک-کلید-تصادفی-طولانی-و-محرمانه\"","lines":["os برای خواندن متغیر محیطی سیستم استفاده می‌شود.","sqlite3 پایگاه داده کاربران را می‌خواند.","datetime و timezone زمان را با منطقه UTC ثبت می‌کنند.","PyJWT با نام ماژول jwt توکن را امضا و بررسی می‌کند.","PasswordHash رمز واردشده را با هش ذخیره‌شده مقایسه می‌کند.","کلید امضای توکن از محیط خوانده می‌شود و نباید در کد یا Git ثبت شود.","اگر کلید تنظیم نشده باشد برنامه متوقف می‌شود تا با کلید پیش‌فرض ناامن اجرا نشود.","LoginInput ساختار درخواست ورود را مشخص می‌کند.","SELECT فقط شناسه، ایمیل، هش رمز و نقش را می‌خواند.","جای‌نگهدار ? ایمیل را به‌صورت پارامتری می‌فرستد.","اگر کاربر وجود نداشته باشد یا رمز نادرست باشد، پاسخ عمومی 401 برمی‌گردد.","hasher.verify رمز ورودی را با هش پایگاه داده بررسی می‌کند.","datetime.now(timezone.utc) زمان فعلی UTC را می‌سازد.","sub شناسه کاربر را به رشته در ادعاهای توکن می‌گذارد.","role نقش فعلی کاربر را در توکن نگه می‌دارد.","iat زمان صدور توکن است.","exp زمان انقضا را ۳۰ دقیقه بعد تعیین می‌کند.","jwt.encode ادعاها را با HS256 و کلید محرمانه امضا می‌کند.","پاسخ توکن را با نوع bearer و زمان اعتبار برمی‌گرداند.","نصب: python -m pip install fastapi uvicorn PyJWT 'pwdlib[argon2]' email-validator."],"practice":"مدت اعتبار را به ۱۵ دقیقه تغییر بده و expires_in را به ۹۰۰ ثانیه اصلاح کن."},
{"id":228,"cat":"API","title":"احراز هویت درخواست‌ها با JWT","level":"حرفه‌ای","goal":"دریافت Bearer Token از هدر، بررسی امضا و انقضا و شناسایی کاربر جاری از پایگاه داده.","code":"import os\nimport sqlite3\nfrom contextlib import closing\nimport jwt\nfrom jwt import InvalidTokenError\nfrom fastapi import FastAPI, Depends, HTTPException\nfrom fastapi.security import HTTPBearer, HTTPAuthorizationCredentials\n\napp = FastAPI()\nDB = \"users.db\"\nSECRET_KEY = os.getenv(\"JWT_SECRET_KEY\")\nif not SECRET_KEY:\n    raise RuntimeError(\"Set JWT_SECRET_KEY before starting\")\n\nbearer = HTTPBearer()\n\ndef get_current_user(\n    credentials: HTTPAuthorizationCredentials = Depends(bearer)\n):\n    try:\n        payload = jwt.decode(\n            credentials.credentials,\n            SECRET_KEY,\n            algorithms=[\"HS256\"]\n        )\n        user_id = int(payload[\"sub\"])\n    except (InvalidTokenError, KeyError, ValueError):\n        raise HTTPException(\n            status_code=401,\n            detail=\"Invalid or expired token\",\n            headers={\"WWW-Authenticate\": \"Bearer\"}\n        )\n\n    with closing(sqlite3.connect(DB)) as con:\n        con.row_factory = sqlite3.Row\n        user = con.execute(\n            \"SELECT id, email, role FROM users WHERE id = ?\",\n            (user_id,)\n        ).fetchone()\n\n    if user is None:\n        raise HTTPException(status_code=401, detail=\"User no longer exists\")\n    return dict(user)\n\n@app.get(\"/auth/me\")\ndef read_me(current_user: dict = Depends(get_current_user)):\n    return {\"user\": current_user}","output":"GET /auth/me\nAuthorization: Bearer <access_token>\n\nپاسخ نمونه:\n{\n  \"user\": {\n    \"id\": 1,\n    \"email\": \"student@example.com\",\n    \"role\": \"user\"\n  }\n}\n\nتوکن نامعتبر یا منقضی‌شده: HTTP 401","lines":["HTTPBearer توکن را از هدر Authorization درخواست دریافت می‌کند.","HTTPAuthorizationCredentials نوع احراز هویت و رشته توکن را در اختیار تابع می‌گذارد.","Depends اجرای تابع احراز هویت را پیش از endpoint انجام می‌دهد.","credentials.credentials مقدار Bearer Token است.","jwt.decode امضا و زمان انقضای توکن را بررسی می‌کند.","الگوریتم HS256 در سمت سرور ثابت شده است و از مقدار ورودی انتخاب نمی‌شود.","شناسه sub به عدد صحیح تبدیل می‌شود.","توکن نامعتبر، منقضی یا ناقص با خطای 401 رد می‌شود.","هدر WWW-Authenticate نوع Bearer را به کلاینت اعلام می‌کند.","پس از بررسی توکن، کاربر از پایگاه داده خوانده می‌شود تا حذف حساب نیز تشخیص داده شود.","علامت ? شناسه را به‌شکل پارامتری به SQL می‌فرستد.","اگر کاربر حذف شده باشد، دسترسی رد می‌شود.","dict(user) ردیف را به دیکشنری تبدیل می‌کند.","endpoint /auth/me فقط پس از موفقیت وابستگی اجرا می‌شود.","این endpoint هیچ رمز یا هش رمز عبوری را برنمی‌گرداند.","نصب: python -m pip install fastapi uvicorn PyJWT."],"practice":"endpoint /auth/check بساز که شناسه کاربر احراز هویت‌شده و پیام authenticated را برگرداند."},
{"id":229,"cat":"API","title":"کنترل سطح دسترسی مدیر و کاربر عادی","level":"حرفه‌ای","goal":"استفاده از وابستگی احراز هویت مشترک و محدودکردن مسیر مدیریتی به نقش admin.","code":"from typing import Annotated\nfrom fastapi import FastAPI, Depends, HTTPException\nfrom auth import get_current_user\n\napp = FastAPI()\n\ndef require_admin(\n    current_user: Annotated[dict, Depends(get_current_user)]\n):\n    if current_user[\"role\"] != \"admin\":\n        raise HTTPException(status_code=403, detail=\"Admin access required\")\n    return current_user\n\n@app.get(\"/admin/dashboard\")\ndef admin_dashboard(\n    admin: Annotated[dict, Depends(require_admin)]\n):\n    return {\n        \"message\": \"Welcome to admin dashboard\",\n        \"admin_id\": admin[\"id\"]\n    }\n\n@app.get(\"/profile\")\ndef profile(\n    current_user: Annotated[dict, Depends(get_current_user)]\n):\n    return {\n        \"id\": current_user[\"id\"],\n        \"email\": current_user[\"email\"]\n    }","output":"پیش‌نیاز: کد مثال ۲۲۸ را در فایل auth.py ذخیره کن و تابع get_current_user را از آن صادر کن.\n\nGET /admin/dashboard\nاگر نقش admin باشد:\n{\n  \"message\": \"Welcome to admin dashboard\",\n  \"admin_id\": 1\n}\n\nاگر نقش user باشد:\nHTTP 403\n{\"detail\": \"Admin access required\"}","lines":["Annotated برای ترکیب نوع داده و اطلاعات وابستگی استفاده می‌شود.","FastAPI و Depends سیستم تزریق وابستگی را فراهم می‌کنند.","get_current_user از ماژول auth وارد می‌شود؛ این همان تابع واقعی بررسی JWT در مثال ۲۲۸ است.","require_admin کاربر احراز هویت‌شده را دریافت می‌کند.","مقدار role سطح دسترسی ذخیره‌شده برای کاربر را مشخص می‌کند.","اگر نقش admin نباشد، خطای 403 یعنی کاربر شناخته شده اما مجاز نیست.","در صورت مجازبودن، اطلاعات مدیر به endpoint تحویل داده می‌شود.","مسیر /admin/dashboard فقط به وابستگی require_admin متصل است.","admin_id شناسه مدیر جاری را نشان می‌دهد.","مسیر /profile برای هر کاربر احراز هویت‌شده قابل استفاده است.","نقش را از body درخواست برای اعطای دسترسی قبول نکن؛ نقش باید از پایگاه داده یا منبع معتبر سمت سرور بیاید.","برای اجرای این فایل، auth.py باید در همان پروژه و قابل import باشد.","نصب: python -m pip install fastapi uvicorn PyJWT."],"practice":"وابستگی require_editor بساز و مسیر /editor/articles را فقط برای نقش editor مجاز کن."},
{"id":230,"cat":"API","title":"مدیریت کاربران و ویرایش پروفایل","level":"حرفه‌ای","goal":"ویرایش نام نمایشی کاربر جاری و ساخت فهرست مدیریتی کاربران با محدودیت دسترسی.","code":"import sqlite3\nfrom contextlib import closing\nfrom typing import Annotated\nfrom fastapi import FastAPI, Depends, HTTPException\nfrom pydantic import BaseModel, Field\nfrom auth import get_current_user\n\napp = FastAPI()\nDB = \"users.db\"\n\ndef require_admin(\n    current_user: Annotated[dict, Depends(get_current_user)]\n):\n    if current_user[\"role\"] != \"admin\":\n        raise HTTPException(status_code=403, detail=\"Admin access required\")\n    return current_user\n\nclass ProfileUpdate(BaseModel):\n    display_name: str = Field(min_length=2, max_length=60)\n\n@app.patch(\"/users/me\")\ndef update_my_profile(\n    data: ProfileUpdate,\n    current_user: Annotated[dict, Depends(get_current_user)]\n):\n    with closing(sqlite3.connect(DB)) as con:\n        con.execute(\n            \"UPDATE users SET display_name = ? WHERE id = ?\",\n            (data.display_name, current_user[\"id\"])\n        )\n        con.commit()\n        row = con.execute(\n            \"SELECT id, email, display_name, role FROM users WHERE id = ?\",\n            (current_user[\"id\"],)\n        ).fetchone()\n\n    if row is None:\n        raise HTTPException(status_code=404, detail=\"User not found\")\n    return {\n        \"id\": row[0], \"email\": row[1],\n        \"display_name\": row[2], \"role\": row[3]\n    }\n\n@app.get(\"/admin/users\")\ndef list_users(\n    admin: Annotated[dict, Depends(require_admin)]\n):\n    with closing(sqlite3.connect(DB)) as con:\n        rows = con.execute(\n            \"SELECT id, email, display_name, role FROM users ORDER BY id\"\n        ).fetchall()\n    return [\n        {\"id\": r[0], \"email\": r[1], \"display_name\": r[2], \"role\": r[3]}\n        for r in rows\n    ]","output":"پیش‌نیاز پایگاه داده: یک بار ستون نام نمایشی را اضافه کن:\nALTER TABLE users ADD COLUMN display_name TEXT NOT NULL DEFAULT '';\n\nPATCH /users/me\nAuthorization: Bearer <token>\n{\n  \"display_name\": \"Python Student\"\n}\n\nپاسخ نمونه:\n{\n  \"id\": 1,\n  \"email\": \"student@example.com\",\n  \"display_name\": \"Python Student\",\n  \"role\": \"user\"\n}\n\nGET /admin/users فقط برای مدیر مجاز است.","lines":["sqlite3 و closing برای دسترسی و بستن اتصال پایگاه داده استفاده می‌شوند.","get_current_user از ماژول auth وارد می‌شود تا هویت را با JWT واقعی بررسی کند.","require_admin دسترسی مسیر مدیریتی را محدود می‌کند.","ProfileUpdate مدل داده ورودی ویرایش پروفایل است.","Field طول نام نمایشی را بین ۲ تا ۶۰ نویسه محدود می‌کند.","PATCH برای تغییر بخشی از یک منبع به کار می‌رود.","شناسه کاربر از هویت احراز‌شده گرفته می‌شود، نه از پارامتر ارسالی کاربر.","UPDATE فقط نام نمایشی همان کاربر را تغییر می‌دهد.","جای‌نگهدارهای ? مقادیر را امن به SQL می‌رسانند.","commit تغییرات را ثبت می‌کند.","SELECT اطلاعات عمومی کاربر را دوباره می‌خواند.","اگر کاربر در پایگاه داده وجود نداشته باشد، پاسخ 404 برمی‌گردد.","پاسخ هیچ‌گاه password_hash را انتخاب یا نمایش نمی‌دهد.","مسیر /admin/users به require_admin وابسته است.","فهرست مدیریتی فقط ستون‌های عمومی را انتخاب می‌کند.","auth.py باید شامل تابع get_current_user مثال ۲۲۸ باشد.","برای افزودن ستون display_name دستور ALTER TABLE بخش خروجی را فقط یک بار اجرا کن.","نصب: python -m pip install fastapi uvicorn pydantic PyJWT."],"practice":"مسیر مدیریتی تغییر نقش کاربر را بساز؛ فقط نقش‌های user و admin پذیرفته شوند و فقط مدیر اجازه تغییر داشته باشد."}
];

(()=>{
 try {
 const list=document.getElementById("codeBankList"),search=document.getElementById("codeBankSearch"),category=document.getElementById("codeBankCategory"),count=document.getElementById("codeBankCount"),nav=document.getElementById("codeBankCategories");
 if(!list||!search||!category||!count)return;
 const categoryMap={
  "مبانی":"مبانی پایتون","ورودی و خروجی":"ورودی و محاسبات","محاسبات":"ورودی و محاسبات","اعداد و ریاضی":"ورودی و محاسبات","ریاضی":"ورودی و محاسبات",
  "شرط‌ها":"شرط‌ها و حلقه‌ها","حلقه‌ها":"شرط‌ها و حلقه‌ها",
  "رشته‌ها":"رشته‌ها و پردازش متن","پردازش متن":"رشته‌ها و پردازش متن",
  "فهرست‌ها":"ساختارهای داده","دیکشنری":"ساختارهای داده","ساختار داده":"ساختارهای داده","تاپل‌ها":"ساختارهای داده","مرتب‌سازی":"ساختارهای داده",
  "توابع":"توابع و ماژول‌ها","توابع پیشرفته":"توابع و ماژول‌ها","ماژول‌ها":"توابع و ماژول‌ها","نوع‌گذاری":"توابع و ماژول‌ها",
  "خطا و فایل":"فایل‌ها و داده‌ها","فایل و JSON":"فایل‌ها و داده‌ها","فایل و پوشه":"فایل‌ها و داده‌ها","داده و CSV":"فایل‌ها و داده‌ها","فایل و CSV":"فایل‌ها و داده‌ها","فایل و داده":"فایل‌ها و داده‌ها","JSON":"فایل‌ها و داده‌ها","داده و JSON":"فایل‌ها و داده‌ها",
  "توابع و خطاها":"تست و مدیریت خطا","مدیریت خطا":"تست و مدیریت خطا","گزارش‌گیری":"تست و مدیریت خطا","آزمون و تست":"تست و مدیریت خطا","آزمون‌نویسی":"تست و مدیریت خطا","ثبت رویداد":"تست و مدیریت خطا",
  "کلاس و شیء":"برنامه‌نویسی شیءگرا","برنامه‌نویسی شیءگرا":"برنامه‌نویسی شیءگرا","وراثت و چندریختی":"برنامه‌نویسی شیءگرا","کلاس و فهرست‌ها":"برنامه‌نویسی شیءگرا","کلاس و آزمون":"برنامه‌نویسی شیءگرا","کلاس و مدیریت داده":"برنامه‌نویسی شیءگرا","کلاس و پیگیری":"برنامه‌نویسی شیءگرا","کلاس و سفارش":"برنامه‌نویسی شیءگرا",
  "الگوریتم‌ها":"الگوریتم و حل مسئله",
  "رابط گرافیکی":"رابط گرافیکی",
  "پایگاه داده":"کار با پایگاه داده",
  "API":"کار با API",
  "ابزار خط فرمان":"ابزارهای برنامه‌نویسی",
  "ساختار برنامه":"ساختار و معماری نرم‌افزار",
  "تاریخ و گزارش":"تحلیل داده","تاریخ و زمان":"تحلیل داده","پردازش داده":"تحلیل داده","تحلیل داده":"تحلیل داده","آمار":"تحلیل داده",
  "هم‌روندی":"برنامه‌نویسی پیشرفته","پردازش موازی":"برنامه‌نویسی پیشرفته","مدیریت منابع":"برنامه‌نویسی پیشرفته","بهینه‌سازی":"برنامه‌نویسی پیشرفته"
 };
 const roadmap=[
  "مبانی پایتون","ورودی و محاسبات","شرط‌ها و حلقه‌ها","رشته‌ها و پردازش متن","ساختارهای داده","توابع و ماژول‌ها",
  "فایل‌ها و داده‌ها","الگوریتم و حل مسئله","تست و مدیریت خطا","برنامه‌نویسی شیءگرا","رابط گرافیکی","ابزارهای برنامه‌نویسی",
  "کار با پایگاه داده","کار با API","بک‌اند و ساخت وب‌سرویس","ساختار و معماری نرم‌افزار","برنامه‌نویسی پیشرفته","تحلیل داده","هوش مصنوعی و یادگیری ماشین","پروژه‌های حرفه‌ای"
 ];
 const stageOrder=["مبتدی","متوسط","حرفه‌ای"];
 const normalizeLevel=x=>x.level==="مبتدی تا متوسط"?"متوسط":x.level==="متوسط تا پیشرفته"?"حرفه‌ای":x.level==="پیشرفته"?"حرفه‌ای":stageOrder.includes(x.level)?x.level:"متوسط";
 const groupOf=x=>categoryMap[x.cat]||"پروژه‌های حرفه‌ای";
 const counts={};PYTHON_CODE_BANK.forEach(x=>{const g=groupOf(x);counts[g]=(counts[g]||0)+1;});
 const levelCounts={};PYTHON_CODE_BANK.forEach(x=>{const l=normalizeLevel(x);levelCounts[l]=(levelCounts[l]||0)+1;});
 let activeLevel="all";
 const toolbar=document.querySelector(".codebank-toolbar");
 if(toolbar&&!document.getElementById("codeBankLevel")){
  const select=document.createElement("select");select.id="codeBankLevel";select.setAttribute("aria-label","سطح مهارت");
  select.innerHTML='<option value="all">همهٔ سطح‌ها</option>'+stageOrder.map(x=>'<option value="'+x+'">'+x+' — '+(levelCounts[x]||0)+'</option>').join("");
  toolbar.insertBefore(select,category);
 }
 const levelSelect=document.getElementById("codeBankLevel");
 category.innerHTML='<option value="all">همهٔ موضوع‌ها</option>'+roadmap.map(g=>'<option value="'+g+'"'+(counts[g]?'':' disabled')+'>'+g+' — '+(counts[g]||'به‌زودی')+'</option>').join("");
 if(nav){
  nav.innerHTML='<div class="codebank-stage-heading"><strong>۱. سطح یادگیری</strong><span>از پایه تا حرفه‌ای</span></div>'+stageOrder.map((l,i)=>'<button type="button" class="codebank-category-tile codebank-level-tile" data-code-level="'+l+'"><span class="codebank-category-number">۰'+(i+1)+'</span><strong>'+l+'</strong><small>'+(levelCounts[l]||0)+' نمونه</small></button>').join("")+'<div class="codebank-stage-heading"><strong>۲. موضوع تخصصی</strong><span>مسیرهای موضوعی بانک کد</span></div>'+roadmap.map((g,index)=>'<button type="button" class="codebank-category-tile'+(counts[g]?'':' is-coming')+'" data-code-category="'+g+'" '+(counts[g]?'':'disabled')+'><span class="codebank-category-number">'+String(index+1).padStart(2,"0")+'</span><strong>'+g+'</strong><small>'+(counts[g]||'به‌زودی')+(counts[g]?' نمونه':'')+'</small></button>').join("");
  nav.addEventListener("click",e=>{const level=e.target.closest("[data-code-level]"),topic=e.target.closest("[data-code-category]");if(level){activeLevel=level.dataset.codeLevel;levelSelect.value=activeLevel;nav.querySelectorAll("[data-code-level]").forEach(b=>b.classList.toggle("is-selected",b===level));render();list.scrollIntoView({behavior:"smooth",block:"start"});}else if(topic){category.value=topic.dataset.codeCategory;render();list.scrollIntoView({behavior:"smooth",block:"start"});}});
 }
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function render(){
  const q=search.value.trim().toLocaleLowerCase(),cat=category.value,level=levelSelect?levelSelect.value:activeLevel;
  const items=PYTHON_CODE_BANK.filter(x=>(cat==="all"||groupOf(x)===cat)&&(level==="all"||normalizeLevel(x)===level)&&[x.title,x.goal,x.cat,groupOf(x),x.level].join(" ").toLocaleLowerCase().includes(q)).sort((a,b)=>stageOrder.indexOf(normalizeLevel(a))-stageOrder.indexOf(normalizeLevel(b))||groupOf(a).localeCompare(groupOf(b),"fa")||a.id-b.id);
  count.textContent=items.length+" از "+PYTHON_CODE_BANK.length+" نمونه";
  if(!items.length){list.innerHTML='<div class="codebank-empty">هنوز نمونه‌ای در این سطح و موضوع منتشر نشده است. این بخش در برنامهٔ توسعه قرار دارد.</div>';return;}
  let lastStage="",lastGroup="";
  list.innerHTML=items.map(x=>{
   const stage=normalizeLevel(x),group=groupOf(x);
   let heading="";
   if(stage!==lastStage){heading+='<div class="codebank-group-heading"><h2>سطح '+esc(stage)+'</h2><span>'+items.filter(y=>normalizeLevel(y)===stage).length+' نمونه</span></div>';lastStage=stage;lastGroup="";}
   if(group!==lastGroup){heading+='<div class="codebank-group-heading"><h3>'+esc(group)+'</h3><span>'+items.filter(y=>normalizeLevel(y)===stage&&groupOf(y)===group).length+' نمونه</span></div>';lastGroup=group;}
   return heading+'<article class="codebank-card"><div class="codebank-meta"><span class="tag">'+esc(group)+'</span><span class="tag tag-soft">'+esc(stage)+'</span><span class="muted">کد شماره '+String(x.id).padStart(4,"0")+'</span></div><h3>'+esc(x.title)+'</h3><p><b>هدف:</b> '+esc(x.goal)+'</p><pre><code>'+esc(x.code)+'</code></pre><details><summary>توضیح خط‌به‌خط و خروجی را ببین</summary><h4>تشریح کد</h4><ol>'+x.lines.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ol><h4>خروجی نمونه</h4><pre>'+esc(x.output)+'</pre><h4>تمرین مستقل</h4><p>'+esc(x.practice)+'</p></details><div class="codebank-actions"><button type="button" data-load-code="'+x.id+'">بازکردن در محیط تمرین</button><button type="button" data-copy-code="'+x.id+'">کپی کد</button></div></article>';
  }).join("");
 }
 search.addEventListener("input",render);category.addEventListener("change",render);if(levelSelect)levelSelect.addEventListener("change",render);
 list.addEventListener("click",async e=>{
  const load=e.target.closest("[data-load-code]"),copy=e.target.closest("[data-copy-code]");const button=load||copy;if(!button)return;
  const id=Number(button.dataset.loadCode||button.dataset.copyCode),item=PYTHON_CODE_BANK.find(x=>x.id===id);if(!item)return;
  if(copy){try{await navigator.clipboard.writeText(item.code);alert("کد کپی شد.");}catch{alert("کپی خودکار در این مرورگر در دسترس نیست؛ کد را انتخاب و کپی کن.");}return;}
  const editor=document.getElementById("codeEditor");if(editor){editor.value=item.code;editor.dispatchEvent(new Event("input",{bubbles:true}));}
  if(typeof showPage==="function")showPage("practice");
 });
 render();
 } catch(error) {
  const target=document.getElementById("codeBankList");
  if(target)target.innerHTML='<p class="codebank-empty">بارگذاری بانک کدها با خطا روبه‌رو شد. صفحه را تازه‌سازی کن.</p>';
  console.error("Code bank error:",error);
 }
})();
