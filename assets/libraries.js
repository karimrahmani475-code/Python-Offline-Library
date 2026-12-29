(() => {
  "use strict";

  const packages = [
    {name:"requests",label:"Requests",category:"web",group:"وب و API",description:"ارسال درخواست HTTP و کار با APIها.",command:"python -m pip install requests",use:"دریافت داده از وب‌سرویس‌ها"},
    {name:"python-dotenv",label:"python-dotenv",category:"basics",group:"ابزارهای پایه",description:"خواندن تنظیمات محیطی از فایل .env در توسعه.",command:"python -m pip install python-dotenv",use:"مدیریت تنظیمات پروژه"},
    {name:"rich",label:"Rich",category:"basics",group:"ابزارهای پایه",description:"نمایش خروجی رنگی، جدول و گزارش در ترمینال.",command:"python -m pip install rich",use:"ساخت ابزارهای خط فرمان"},
    {name:"numpy",label:"NumPy",category:"data",group:"داده و نمودار",description:"آرایه‌ها و محاسبات عددی سریع.",command:"python -m pip install numpy",use:"پایه محاسبات علمی و هوش مصنوعی"},
    {name:"pandas",label:"Pandas",category:"data",group:"داده و نمودار",description:"خواندن، پاک‌سازی و تحلیل داده‌های جدولی.",command:"python -m pip install pandas",use:"تحلیل CSV و Excel"},
    {name:"matplotlib",label:"Matplotlib",category:"data",group:"داده و نمودار",description:"رسم نمودارهای دوبعدی و تصویری‌سازی داده.",command:"python -m pip install matplotlib",use:"نمودار و گزارش"},
    {name:"seaborn",label:"Seaborn",category:"data",group:"داده و نمودار",description:"رسم نمودارهای آماری با رابط ساده‌تر.",command:"python -m pip install seaborn",use:"تحلیل اکتشافی داده"},
    {name:"scikit-learn",label:"Scikit-learn",category:"ai",group:"هوش مصنوعی",description:"الگوریتم‌های یادگیری ماشین کلاسیک.",command:"python -m pip install scikit-learn",use:"طبقه‌بندی، رگرسیون و خوشه‌بندی"},
    {name:"jupyterlab",label:"JupyterLab",category:"data",group:"داده و نمودار",description:"محیط تعاملی برای یادداشت و اجرای کد پایتون.",command:"python -m pip install jupyterlab",use:"آموزش و آزمایش داده"},
    {name:"django",label:"Django",category:"web",group:"وب و API",description:"چارچوب کامل برای ساخت وب‌سایت و بک‌اند.",command:"python -m pip install django",use:"ساخت وب‌اپلیکیشن"},
    {name:"djangorestframework",label:"Django REST Framework",category:"web",group:"وب و API",description:"ساخت APIهای REST در پروژه Django.",command:"python -m pip install djangorestframework",use:"بک‌اند و API"},
    {name:"django-filter",label:"django-filter",category:"web",group:"وب و API",description:"فیلترکردن داده‌ها در endpointهای Django REST.",command:"python -m pip install django-filter",use:"جست‌وجو و فیلتر API"},
    {name:"fastapi",label:"FastAPI",category:"web",group:"وب و API",description:"ساخت API مدرن با پشتیبانی از type hints.",command:"python -m pip install fastapi",use:"ساخت سرویس‌های API"},
    {name:"uvicorn",label:"Uvicorn",category:"web",group:"وب و API",description:"سرور ASGI برای اجرای برنامه‌های FastAPI.",command:"python -m pip install uvicorn",use:"اجرای برنامه FastAPI"},
    {name:"flask",label:"Flask",category:"web",group:"وب و API",description:"چارچوب سبک برای وب‌اپلیکیشن‌های کوچک.",command:"python -m pip install flask",use:"نمونه‌سازی و وب‌اپلیکیشن"},
    {name:"sqlalchemy",label:"SQLAlchemy",category:"database",group:"پایگاه داده",description:"ابزار SQL و ORM برای کار با پایگاه داده.",command:"python -m pip install sqlalchemy",use:"ارتباط با پایگاه داده"},
    {name:"pillow",label:"Pillow",category:"data",group:"داده و تصویر",description:"بازکردن، ویرایش و ذخیره تصاویر.",command:"python -m pip install pillow",use:"پردازش تصویر و Django ImageField"},
    {name:"openpyxl",label:"OpenPyXL",category:"data",group:"داده و فایل",description:"خواندن و ساخت فایل‌های Excel با پسوند xlsx.",command:"python -m pip install openpyxl",use:"گزارش‌گیری Excel"},
    {name:"pytest",label:"pytest",category:"testing",group:"آزمون و کیفیت",description:"نوشتن و اجرای آزمون‌های خودکار پایتون.",command:"python -m pip install pytest",use:"تست واحد و کنترل کیفیت"},
    {name:"celery[redis]",label:"Celery + Redis",category:"web",group:"وب و API",description:"اجرای وظایف پس‌زمینه با broker مبتنی بر Redis.",command:"python -m pip install \"celery[redis]\"",use:"صف وظایف و پردازش پس‌زمینه"},
    {name:"opencv-python",label:"OpenCV",category:"ai",group:"هوش مصنوعی",description:"پردازش تصویر و ویدئو؛ با opencv-contrib-python هم‌زمان نصب نکن، یکی را انتخاب کن.",command:"python -m pip install opencv-python",use:"بینایی ماشین"},
    {name:"tkinter",label:"Tkinter",category:"desktop",group:"رابط گرافیکی دسکتاپ",description:"ساخت پنجره، فرم، دکمه و جدول؛ همراه نصب استاندارد Python در Windows.",command:"",use:"رابط گرافیکی سیستم حاضری"},
    {name:"sqlite3",label:"SQLite3",category:"database",group:"پایگاه داده",description:"پایگاه داده سبک و محلی؛ بخشی از کتابخانه استاندارد Python.",command:"",use:"ذخیره کارمندان و حاضری"},
    {name:"csv",label:"CSV",category:"data",group:"داده و فایل",description:"خواندن و نوشتن گزارش‌های جدولی؛ بدون نصب جداگانه.",command:"",use:"خروجی گزارش حاضری"},
    {name:"datetime",label:"Datetime",category:"basics",group:"ابزارهای پایه",description:"مدیریت تاریخ و ساعت سیستم؛ بخشی از Python.",command:"",use:"ثبت ساعت ورود و خروج"},
    {name:"opencv-contrib-python",label:"OpenCV Contrib",category:"ai",group:"هوش مصنوعی",description:"نسخه دارای ماژول‌های اضافی پردازش تصویر؛ جایگزین opencv-python است و نباید همراه آن نصب شود. بسته نسبتاً حجیم.",command:"python -m pip install opencv-contrib-python",use:"دوربین و تطبیق یک‌به‌یک چهره"},

    {name:"pydantic",label:"Pydantic",category:"web",group:"وب و API",description:"اعتبارسنجی و تبدیل داده با مدل‌های نوع‌دار؛ در FastAPI بسیار پرکاربرد است.",command:"python -m pip install pydantic",use:"اعتبارسنجی ورودی و خروجی API"},
    {name:"httpx",label:"HTTPX",category:"web",group:"وب و API",description:"ارسال درخواست HTTP همگام و ناهمگام و آزمایش endpointها.",command:"python -m pip install httpx",use:"ارتباط API و تست برنامه‌های FastAPI"},
    {name:"joblib",label:"Joblib",category:"ai",group:"هوش مصنوعی",description:"ذخیره و بارگذاری مدل‌ها و اشیای Python؛ فایل مدل ناشناس را بارگذاری نکن.",command:"python -m pip install joblib",use:"ذخیره مدل‌های scikit-learn"},
    {name:"torch",label:"PyTorch",category:"ai",group:"هوش مصنوعی",description:"چارچوب یادگیری عمیق برای tensor، شبکه عصبی و آموزش مدل؛ بسته بسیار حجیم است، پیش از نصب نسخه CPU/GPU و حجم دانلود را بررسی کن.",command:"python -m pip install torch",use:"یادگیری عمیق و شبکه عصبی"},
    {name:"transformers",label:"Hugging Face Transformers",category:"ai",group:"هوش مصنوعی",description:"کار با مدل‌های ازپیش‌آموزش‌دیده متن و چندرسانه‌ای؛ وزن مدل‌ها جداگانه دانلود می‌شوند و ممکن است چند گیگابایت باشند.",command:"python -m pip install transformers",use:"NLP، مدل زبانی و هوش مصنوعی مولد"},

    {name:"python-multipart",label:"python-multipart",category:"web",group:"وب و API",description:"پشتیبانی از دریافت فرم و آپلود فایل در FastAPI.",command:"python -m pip install python-multipart",use:"بارگذاری فایل در API"},
    {name:"alembic",label:"Alembic",category:"database",group:"پایگاه داده",description:"مدیریت نسخه و تغییر ساختار پایگاه داده با migration؛ معمولاً همراه SQLAlchemy استفاده می‌شود.",command:"python -m pip install alembic",use:"تغییر امن ساختار دیتابیس"},
    {name:"django-cors-headers",label:"Django CORS Headers",category:"web",group:"وب و API",description:"مدیریت هدرهای CORS برای دسترسی کنترل‌شده مرورگر به APIهای Django.",command:"python -m pip install django-cors-headers",use:"اتصال فرانت‌اند و بک‌اند در دامنه‌های جداگانه"},
    {name:"psycopg[binary]",label:"Psycopg 3",category:"database",group:"پایگاه داده",description:"درایور اتصال Python به PostgreSQL؛ نصب بسته به‌تنهایی سرور PostgreSQL را نصب یا اجرا نمی‌کند.",command:"python -m pip install \"psycopg[binary]\"",use:"ارتباط با پایگاه داده PostgreSQL"},
    {name:"redis",label:"Redis Python Client",category:"database",group:"پایگاه داده و حافظه",description:"کلاینت Python برای سرویس Redis؛ نصب این بسته به‌تنهایی سرور Redis را نصب یا اجرا نمی‌کند.",command:"python -m pip install redis",use:"کش، صف پیام و ارتباط با Redis"},
    {name:"pymupdf",label:"PyMuPDF",category:"data",group:"اسناد و گزارش",description:"خواندن PDF و استخراج متن و فراداده؛ PDF اسکن‌شده برای متن‌یابی به OCR جداگانه نیاز دارد. در کد جدید از import pymupdf استفاده کن.",command:"python -m pip install pymupdf",use:"پردازش و استخراج متن PDF"},
    {name:"python-docx",label:"python-docx",category:"data",group:"اسناد و گزارش",description:"ساخت و خواندن فایل‌های Word با پسوند DOCX؛ ماژول واردکردنی آن docx است.",command:"python -m pip install python-docx",use:"تولید و پردازش اسناد Word"},
    {name:"reportlab",label:"ReportLab",category:"data",group:"اسناد و گزارش",description:"ساخت فایل PDF از متن، جدول و عناصر گزارش؛ برای متن فارسی باید فونت مناسب تنظیم شود.",command:"python -m pip install reportlab",use:"تولید گزارش و سند PDF"},
    {name:"mediapipe",label:"MediaPipe",category:"ai",group:"هوش مصنوعی",description:"تشخیص نقاط کلیدی دست، چهره و بدن؛ سازگاری نسخه Python و سیستم‌عامل را پیش از نصب بررسی کن.",command:"python -m pip install mediapipe",use:"بینایی ماشین و نقاط کلیدی"},
  ];

  const categoryNames = {
    all:"همه دسته‌ها", basics:"ابزارهای پایه", data:"داده و نمودار",
    web:"وب و API", database:"پایگاه داده", testing:"آزمون و کیفیت", ai:"هوش مصنوعی", desktop:"رابط گرافیکی دسکتاپ"
  };

  const list = document.getElementById("libraryPackageList");
  const search = document.getElementById("libraryPackageSearch");
  const category = document.getElementById("libraryPackageCategory");
  const count = document.getElementById("libraryPackageCount");
  if (!list || !search || !category || !count) return;

  const fa = value => new Intl.NumberFormat("fa-IR").format(value);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[ch]);

  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    const selected = category.value;
    const filtered = packages.filter(pkg => {
      const matchesCategory = selected === "all" || pkg.category === selected;
      const haystack = [pkg.name,pkg.label,pkg.description,pkg.use,pkg.group].join(" ").toLocaleLowerCase();
      return matchesCategory && haystack.includes(query);
    });
    count.textContent = fa(filtered.length) + " کتابخانه";
    if (!filtered.length) {
      list.innerHTML = '<div class="library-empty">کتابخانه‌ای با این عبارت پیدا نشد. عبارت دیگری جست‌وجو کن.</div>';
      return;
    }
    list.innerHTML = filtered.map(pkg => `
      <article class="library-package-card">
        <div class="library-package-top"><span class="tag">${escapeHTML(pkg.group)}</span><span class="library-package-dot">●</span></div>
        <h3>${escapeHTML(pkg.label)}</h3>
        <p>${escapeHTML(pkg.description)}</p>
        <small>${escapeHTML(pkg.use)}</small>
        <code class="library-package-command">${pkg.command ? escapeHTML(pkg.command) : "همراه Python؛ نصب جداگانه لازم نیست"}</code>
        ${pkg.command ? `<button class="primary-button library-copy-button" type="button" data-copy-command="${escapeHTML(pkg.command)}">کپی دستور نصب</button>` : '<span class="library-builtin-note">کتابخانه استاندارد Python</span>'}
      </article>`).join("");
  }

  async function copyText(value) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const area = document.createElement("textarea");
        area.value = value;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        if (!ok) throw new Error("copy failed");
      }
      return true;
    } catch {
      window.prompt("دستور را کپی کن:", value);
      return false;
    }
  }

  document.addEventListener("click", async event => {
    const button = event.target.closest("[data-copy-command]");
    if (!button || !button.closest("#page-libraries")) return;
    const command = button.getAttribute("data-copy-command") || "";
    await copyText(command);
    const original = button.dataset.originalText || button.textContent.trim();
    button.dataset.originalText = original;
    button.textContent = "دستور آماده شد ✓";
    if (typeof window.toast === "function") window.toast("دستور نصب کپی شد؛ آن را در ترمینال اجرا کن.");
    else {
      const toast = document.getElementById("toast");
      if (toast) {
        toast.textContent = "دستور آماده کپی است؛ آن را در ترمینال اجرا کن.";
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2200);
      }
    }
    setTimeout(() => { button.textContent = original; }, 1800);
  });

  search.addEventListener("input", render);
  category.addEventListener("change", render);
  render();
})();
