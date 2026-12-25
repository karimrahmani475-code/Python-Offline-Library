
/* تمرینگاه مرحله‌ای با راهنمایی و پاسخ تشریحی */
(()=>{
const tasks=[
  {
    "title": "چاپ پیام",
    "level": "مبتدی",
    "goal": "پیامی شامل نام زبان Python را چاپ کن.",
    "hint": "از print() و یک رشته متنی استفاده کن.",
    "solution": "print(\"I am learning Python\")",
    "explain": [
      "print() تابع نمایش خروجی است.",
      "متن باید داخل کوتیشن قرار گیرد."
    ]
  },
  {
    "title": "متغیر دانشجو",
    "level": "مبتدی",
    "goal": "متغیر name و age بساز و هر دو را چاپ کن.",
    "hint": "برای نام از str و برای سن از int استفاده کن.",
    "solution": "name = \"Karim\"\nage = 17\nprint(name)\nprint(age)",
    "explain": [
      "name یک متغیر متنی است.",
      "age یک متغیر عددی صحیح است.",
      "دو دستور print هر مقدار را نمایش می‌دهند."
    ]
  },
  {
    "title": "محاسبه سن آینده",
    "level": "مبتدی",
    "goal": "سن را در متغیر ذخیره کن و سن سال آینده را نمایش بده.",
    "hint": "یک واحد به سن اضافه کن.",
    "solution": "age = 17\nprint(age + 1)",
    "explain": [
      "سن در age ذخیره شده است.",
      "عملگر + یک واحد به سن اضافه می‌کند.",
      "print نتیجه محاسبه را نشان می‌دهد."
    ]
  },
  {
    "title": "مساحت مستطیل",
    "level": "مبتدی",
    "goal": "طول و عرض را تعریف و مساحت مستطیل را محاسبه کن.",
    "hint": "مساحت برابر طول ضرب در عرض است.",
    "solution": "length = 8\nwidth = 4\narea = length * width\nprint(area)",
    "explain": [
      "دو متغیر طول و عرض را نگه می‌دارند.",
      "* عملگر ضرب است.",
      "نتیجه در area ذخیره و سپس چاپ می‌شود."
    ]
  },
  {
    "title": "تشخیص زوج یا فرد",
    "level": "مبتدی",
    "goal": "با شرط بررسی کن عدد زوج است یا فرد.",
    "hint": "باقی‌مانده تقسیم بر ۲ را بررسی کن.",
    "solution": "number = 14\nif number % 2 == 0:\n    print(\"زوج\")\nelse:\n    print(\"فرد\")",
    "explain": [
      "% باقی‌مانده تقسیم را محاسبه می‌کند.",
      "== برابری دو مقدار را می‌سنجد.",
      "اگر باقی‌مانده صفر باشد عدد زوج است؛ در غیر این صورت فرد است."
    ]
  },
  {
    "title": "بزرگ‌ترین دو عدد",
    "level": "مبتدی",
    "goal": "با if و else بزرگ‌تر بودن دو عدد را مشخص کن.",
    "hint": "از عملگر > استفاده کن.",
    "solution": "a = 12\nb = 19\nif a > b:\n    print(a)\nelse:\n    print(b)",
    "explain": [
      "دو عدد در a و b ذخیره شده‌اند.",
      "> بررسی می‌کند آیا a از b بزرگ‌تر است.",
      "بر اساس نتیجه، یکی از دو بلوک اجرا می‌شود."
    ]
  },
  {
    "title": "شمارش تا ده",
    "level": "مبتدی",
    "goal": "با حلقه for عددهای ۱ تا ۱۰ را چاپ کن.",
    "hint": "از range(1, 11) استفاده کن.",
    "solution": "for number in range(1, 11):\n    print(number)",
    "explain": [
      "for حلقه را آغاز می‌کند.",
      "range(1, 11) از ۱ شروع می‌کند و تا ۱۰ ادامه می‌دهد.",
      "در هر دور مقدار number چاپ می‌شود."
    ]
  },
  {
    "title": "مجموع پنج عدد",
    "level": "مبتدی",
    "goal": "مجموع عددهای ۱ تا ۵ را با حلقه به دست بیاور.",
    "hint": "یک متغیر total با مقدار صفر بساز.",
    "solution": "total = 0\nfor number in range(1, 6):\n    total += number\nprint(total)",
    "explain": [
      "total محل نگهداری مجموع است.",
      "حلقه پنج عدد را تولید می‌کند.",
      "+= مقدار جدید را به مجموع قبلی می‌افزاید.",
      "در پایان مجموع ۱۵ چاپ می‌شود."
    ]
  },
  {
    "title": "ساخت فهرست مضمون‌ها",
    "level": "مبتدی",
    "goal": "یک List از سه مضمون بساز و همه را با حلقه چاپ کن.",
    "hint": "یک for روی نام فهرست اجرا کن.",
    "solution": "subjects = [\"Python\", \"Math\", \"English\"]\nfor subject in subjects:\n    print(subject)",
    "explain": [
      "کروشه‌ها یک List می‌سازند.",
      "for هر عضو را به subject می‌دهد.",
      "print عضو جاری را نمایش می‌دهد."
    ]
  },
  {
    "title": "تابع جمع",
    "level": "مبتدی",
    "goal": "تابعی بنویس که دو عدد را بگیرد و مجموع را برگرداند.",
    "hint": "از def و return استفاده کن.",
    "solution": "def add(a, b):\n    return a + b\n\nprint(add(7, 5))",
    "explain": [
      "def تابع add را تعریف می‌کند.",
      "a و b پارامترهای تابع‌اند.",
      "return حاصل جمع را برمی‌گرداند.",
      "فراخوانی add(7, 5) نتیجه ۱۲ می‌دهد."
    ]
  },
  {
    "title": "شمارش حروف",
    "level": "مبتدی",
    "goal": "طول یک رشته را با len محاسبه کن.",
    "hint": "len(text) تعداد نویسه‌ها را برمی‌گرداند.",
    "solution": "text = \"Python\"\nprint(len(text))",
    "explain": [
      "رشته Python در text ذخیره می‌شود.",
      "len() تعداد نویسه‌ها را می‌شمارد.",
      "خروجی این مثال ۶ است."
    ]
  },
  {
    "title": "دیکشنری مشخصات",
    "level": "مبتدی تا متوسط",
    "goal": "دیکشنری دانشجو با نام و شهر بساز و شهر را چاپ کن.",
    "hint": "از کلیدهای name و city استفاده کن.",
    "solution": "student = {\"name\": \"Mina\", \"city\": \"Herat\"}\nprint(student[\"city\"])",
    "explain": [
      "دیکشنری داده‌ها را به شکل جفت‌های کلید و مقدار نگه می‌دارد.",
      "name و city کلیدهای دیکشنری هستند.",
      "برای خواندن مقدار از کلید، از student[\"city\"] استفاده می‌کنیم؛ نقطه برای ویژگی‌های شیء است، نه کلید دیکشنری."
    ]
  },
  {
    "title": "تابع میانگین",
    "level": "مبتدی تا متوسط",
    "goal": "تابعی بنویس که فهرست نمره‌ها را بگیرد و میانگین را برگرداند؛ فهرست خالی را مدیریت کن.",
    "hint": "از len، sum و شرط خالی‌بودن استفاده کن.",
    "solution": "def average(scores):\n    if not scores:\n        return None\n    return sum(scores) / len(scores)\n\nprint(average([80, 90, 70]))\nprint(average([]))",
    "explain": [
      "تابع average یک فهرست می‌گیرد.",
      "اگر فهرست خالی باشد، میانگین تعریف نشده و None برمی‌گردد.",
      "sum مجموع را می‌سازد و len تعداد اعضا را می‌دهد.",
      "برای سه نمره نمونه، خروجی 80.0 و سپس None است."
    ]
  },
  {
    "title": "مدیریت خطای تبدیل",
    "level": "متوسط",
    "goal": "متن را به عدد صحیح تبدیل کن و اگر متن عددی نبود پیام مناسب بده.",
    "hint": "تبدیل را در try و مدیریت ValueError را در except بنویس.",
    "solution": "value = \"25\"\ntry:\n    number = int(value)\n    print(number * 2)\nexcept ValueError:\n    print(\"Invalid integer\")",
    "explain": [
      "int متن عددی را به عدد صحیح تبدیل می‌کند.",
      "اگر تبدیل موفق باشد، عدد دو برابر می‌شود.",
      "اگر متن نامعتبر باشد، ValueError رخ می‌دهد و بخش except اجرا می‌شود."
    ]
  },
  {
    "title": "فهرست‌سازی با شرط",
    "level": "متوسط",
    "goal": "از یک فهرست، فهرست تازه‌ای بساز که فقط عددهای زوج را نگه دارد.",
    "hint": "از List Comprehension و شرط % استفاده کن.",
    "solution": "numbers = [2, 5, 8, 11, 14]\neven_numbers = [number for number in numbers if number % 2 == 0]\nprint(even_numbers)",
    "explain": [
      "حلقه درون عبارت روی همه عددها پیمایش می‌کند.",
      "شرط باقی‌مانده تقسیم بر ۲ را بررسی می‌کند.",
      "فقط عددهای زوج وارد فهرست تازه می‌شوند."
    ]
  },
  {
    "title": "مرتب‌سازی با کلید",
    "level": "متوسط",
    "goal": "فهرست دیکشنری‌های دانشجو را بر اساس نمره از بیشترین به کمترین مرتب کن.",
    "hint": "از sorted و key با یک تابع lambda استفاده کن.",
    "solution": "students = [{\"name\": \"A\", \"score\": 78}, {\"name\": \"B\", \"score\": 92}, {\"name\": \"C\", \"score\": 85}]\nordered = sorted(students, key=lambda item: item[\"score\"], reverse=True)\nfor student in ordered:\n    print(student[\"name\"], student[\"score\"])",
    "explain": [
      "sorted فهرست تازه می‌سازد و فهرست اصلی را تغییر نمی‌دهد.",
      "key مشخص می‌کند مرتب‌سازی بر اساس کدام مقدار انجام شود.",
      "reverse=True ترتیب را نزولی می‌کند."
    ]
  },
  {
    "title": "ساخت کلاس ساده",
    "level": "متوسط",
    "goal": "کلاس Book با عنوان و تعداد صفحه بساز و متدی برای معرفی آن تعریف کن.",
    "hint": "از __init__ و self استفاده کن.",
    "solution": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\n    def describe(self):\n        return f\"{self.title}: {self.pages} pages\"\n\nbook = Book(\"Python\", 120)\nprint(book.describe())",
    "explain": [
      "class نقشه ساخت شیء را تعریف می‌کند.",
      "__init__ هنگام ساخت شیء ویژگی‌ها را مقداردهی می‌کند.",
      "self به شیء جاری اشاره دارد.",
      "describe متن معرفی کتاب را برمی‌گرداند."
    ]
  },
  {
    "title": "محاسبه بازگشتی",
    "level": "متوسط تا پیشرفته",
    "goal": "تابعی بازگشتی بنویس که مجموع عددهای صفر تا n را محاسبه کند.",
    "hint": "حالت پایه n برابر صفر و حالت بازگشتی n + sum_to(n-1) است.",
    "solution": "def sum_to(number):\n    if number == 0:\n        return 0\n    return number + sum_to(number - 1)\n\nprint(sum_to(5))",
    "explain": [
      "حالت پایه از ادامه فراخوانی جلوگیری می‌کند.",
      "در هر مرحله عدد کوچک‌تر می‌شود.",
      "نتیجه 5+4+3+2+1+0 برابر 15 است."
    ]
  },
  {
    "title": "جست‌وجوی دودویی",
    "level": "پیشرفته",
    "goal": "در فهرست مرتب‌شده، جایگاه یک عدد را با Binary Search پیدا کن.",
    "hint": "در هر مرحله محدوده را به نیمه چپ یا راست کاهش بده.",
    "solution": "def binary_search(items, target):\n    left, right = 0, len(items) - 1\n    while left <= right:\n        middle = (left + right) // 2\n        if items[middle] == target:\n            return middle\n        if items[middle] < target:\n            left = middle + 1\n        else:\n            right = middle - 1\n    return -1\n\nprint(binary_search([3, 8, 12, 19, 25], 19))",
    "explain": [
      "فهرست باید از پیش مرتب باشد.",
      "middle جایگاه میانی محدوده جاری است.",
      "در هر دور یکی از نیمه‌ها کنار گذاشته می‌شود.",
      "خروجی 3 است؛ چون Index از صفر آغاز می‌شود."
    ]
  },
  {
    "title": "ساخت پشته (Stack)",
    "level": "متوسط",
    "goal": "با List یک پشته بساز؛ سه مقدار اضافه کن و آخرین مقدار را بردار.",
    "hint": "برای افزودن از append و برای برداشتن از pop استفاده کن.",
    "solution": "stack = []\nstack.append(\"A\")\nstack.append(\"B\")\nstack.append(\"C\")\nprint(stack.pop())\nprint(stack)",
    "explain": [
      "Stack از قانون LIFO پیروی می‌کند.",
      "append مقدار را به انتها اضافه می‌کند.",
      "pop آخرین مقدار را حذف و برمی‌گرداند.",
      "ابتدا C چاپ می‌شود و سپس A و B باقی می‌مانند."
    ]
  },
  {
    "title": "ساخت صف (Queue)",
    "level": "متوسط",
    "goal": "با deque صفی بساز و نخستین درخواست را پردازش کن.",
    "hint": "از collections.deque، append و popleft استفاده کن.",
    "solution": "from collections import deque\n\nqueue = deque([\"A\", \"B\", \"C\"])\nqueue.append(\"D\")\nprint(queue.popleft())\nprint(list(queue))",
    "explain": [
      "deque برای افزودن و حذف از دو سر ساختار مناسب است.",
      "append عضو را به انتهای صف اضافه می‌کند.",
      "popleft نخستین عضو واردشده را برمی‌دارد.",
      "خروجی نخست A و سپس B، C و D است."
    ]
  },
  {
    "title": "تست یک تابع",
    "level": "متوسط",
    "goal": "برای تابع جمع، سه بررسی ساده با assert بنویس.",
    "hint": "نتیجه تابع را با مقدار مورد انتظار مقایسه کن.",
    "solution": "def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nassert add(0, 0) == 0\nprint(\"All checks passed\")",
    "explain": [
      "تابع add دو مقدار را جمع می‌کند.",
      "assert شرط را بررسی می‌کند و در صورت نادرستی AssertionError می‌دهد.",
      "این مثال سه حالت عادی و مرزی را بررسی می‌کند.",
      "assert برای تست توسعه مناسب است، نه اعتبارسنجی امنیتی ورودی کاربر."
    ]
  }
];
const root=document.getElementById("practiceTaskList"),progress=document.getElementById("practiceTaskProgress");if(!root||!progress)return;
const key="pythonLibraryPracticeTasksV1";let done={};try{done=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{}
const render=()=>{const n=tasks.filter((_,i)=>done[i]).length;progress.textContent=n+" از "+tasks.length+" انجام‌شده";root.innerHTML=tasks.map((t,i)=>'<article class="practice-task"><div class="practice-task-head"><span class="tag">'+t.level+'</span><label><input type="checkbox" data-task-done="'+i+'" '+(done[i]?"checked":"")+'> انجام شد</label></div><h3>'+String(i+1).padStart(2,"0")+' · '+t.title+'</h3><p>'+t.goal+'</p><details><summary>راهنمایی</summary><p>'+t.hint+'</p></details><details><summary>پاسخ نمونه و توضیح</summary><pre><code>'+t.solution.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</code></pre><ol>'+t.explain.map(x=>'<li>'+x+'</li>').join("")+'</ol><p class="muted">کد نمونه را به محیط تمرین منتقل کن، اجرا کن و سپس بدون نگاه‌کردن دوباره بنویس.</p></details><button type="button" data-task-load="'+i+'" class="secondary-button">انتقال پاسخ به ویرایشگر</button></article>').join("")};
root.addEventListener("change",e=>{const box=e.target.closest("[data-task-done]");if(!box)return;done[box.dataset.taskDone]=box.checked;localStorage.setItem(key,JSON.stringify(done));render()});
root.addEventListener("click",e=>{const b=e.target.closest("[data-task-load]");if(!b)return;const t=tasks[Number(b.dataset.taskLoad)],editor=document.getElementById("codeEditor");if(editor){editor.value=t.solution;editor.dispatchEvent(new Event("input",{bubbles:true}));editor.focus();}});render();
})();
