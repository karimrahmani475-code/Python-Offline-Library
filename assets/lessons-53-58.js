/* Python curriculum lessons 53–58 — detailed Dari edition */
(function(){
const lessons={
53:{title:'درس پنجاه‌وسوم: کار با JSON؛ ذخیره و تبادل داده‌ها',lead:'JSON یکی از قالب‌های پرکاربرد برای ذخیره تنظیمات و تبادل داده میان برنامه‌ها است. در این درس ساختار آن، تبدیل داده‌های Python و مدیریت خطاهای فایل را یاد می‌گیری.',sections:`
<h2>۱. JSON چیست و چرا مهم است؟</h2><p>JSON کوتاه‌شده JavaScript Object Notation است؛ قالبی متنی برای نمایش داده‌های ساخت‌یافته. با وجود نامش، مخصوص JavaScript نیست و زبان‌های زیادی از آن پشتیبانی می‌کنند. برنامه‌های وب، APIها، ابزارهای توسعه و فایل‌های تنظیمات اغلب از JSON استفاده می‌کنند. JSON برای انتقال داده مناسب است؛ اما خودش پایگاه داده کامل نیست.</p><p>ساختارهای اصلی JSON عبارت‌اند از شیء با آکولاد، آرایه با قلاب، رشته، عدد، مقدار true و false و مقدار null. در JSON نام کلید و مقدار رشته باید با کوتیشن دوتایی نوشته شود.</p><pre><code>{
  "name": "Amina",
  "age": 20,
  "active": true,
  "skills": ["Python", "HTML"],
  "address": null
}</code></pre><p>این نمونه یک شیء است. name رشته، age عدد، active مقدار منطقی، skills آرایه و address مقدار تهی JSON است.</p>
<h2>۲. واردکردن ماژول json</h2><pre><code>import json

student = {
    "name": "Amina",
    "age": 20,
    "score": 91,
    "active": True
}

json_text = json.dumps(student, ensure_ascii=False, indent=4)
print(json_text)</code></pre><p>json ماژول استاندارد Python است. dumps یک شیء Python را به رشته JSON تبدیل می‌کند. ensure_ascii=False باعث می‌شود حروف فارسی به شکل خوانا باقی بمانند؛ indent=4 خروجی را مرتب و قابل خواندن می‌کند. بدون indent نیز JSON معتبر تولید می‌شود، فقط فشرده‌تر است.</p>
<h2>۳. تبدیل JSON به داده Python با loads</h2><pre><code>import json

text = '{"name": "Farid", "age": 21, "active": true}'
student = json.loads(text)

print(student["name"])
print(student["age"])
print(student["active"])
print(type(student))</code></pre><p>loads رشته JSON را می‌خواند و به ساختار مناسب Python تبدیل می‌کند: شیء JSON به dict، آرایه به list، true به True، false به False و null به None تبدیل می‌شود. پس از تبدیل می‌توان مانند دیکشنری به مقدارها دسترسی داشت.</p>
<h2>۴. تفاوت dump و dumps</h2><ul><li><code>json.dumps(data)</code> داده را به رشته JSON تبدیل می‌کند و رشته را برمی‌گرداند.</li><li><code>json.dump(data, file)</code> داده را مستقیم در فایل بازشده می‌نویسد.</li><li><code>json.loads(text)</code> رشته JSON را به داده Python تبدیل می‌کند.</li><li><code>json.load(file)</code> محتوای فایل JSON را می‌خواند و به داده Python تبدیل می‌کند.</li></ul><p>حرف s در dumps و loads به string اشاره دارد. این تفاوت کوچک را حفظ کن؛ یکی با رشته کار می‌کند و دیگری با شیء فایل.</p>
<h2>۵. ذخیره داده در فایل JSON</h2><pre><code>import json

settings = {
    "language": "fa",
    "font_size": 18,
    "dark_mode": True
}

with open("settings.json", "w", encoding="utf-8") as file:
    json.dump(settings, file, ensure_ascii=False, indent=4)</code></pre><p>ابتدا دیکشنری تنظیمات ساخته می‌شود. سپس فایل با حالت w باز می‌شود و dump داده را در آن ذخیره می‌کند. این حالت محتوای قبلی را جایگزین می‌کند؛ بنابراین اگر قرار است تنظیمات قبلی حفظ شود، باید ابتدا آن‌ها را بخوانی، تغییر بدهی و سپس ذخیره کنی.</p>
<h2>۶. خواندن فایل JSON</h2><pre><code>import json

with open("settings.json", "r", encoding="utf-8") as file:
    settings = json.load(file)

print("Language:", settings["language"])
print("Font size:", settings["font_size"])</code></pre><p>load فایل را می‌خواند و ساختار Python را برمی‌گرداند. اگر فایل وجود نداشته باشد FileNotFoundError، و اگر محتوای آن JSON معتبر نباشد JSONDecodeError رخ می‌دهد. همچنین ممکن است کلید مورد نظر وجود نداشته باشد و KeyError بگیری.</p>
<h2>۷. مدیریت خطا هنگام خواندن JSON</h2><pre><code>import json

try:
    with open("settings.json", "r", encoding="utf-8") as file:
        settings = json.load(file)
except FileNotFoundError:
    print("Settings file was not found.")
except json.JSONDecodeError as error:
    print("The JSON file is not valid:", error)
else:
    print("Settings loaded:", settings)</code></pre><p>هر خطا پیام مشخص خود را دارد. JSONDecodeError از ماژول json می‌آید. else فقط وقتی اجرا می‌شود که خواندن فایل بدون خطا انجام شده باشد. خطاها را بی‌دلیل با except عمومی پنهان نکن.</p>
<h2>۸. ساختارهای تو در تو</h2><pre><code>student = {
    "id": 101,
    "profile": {
        "name": "Karim",
        "city": "Herat"
    },
    "courses": [
        {"title": "Python", "score": 88},
        {"title": "English", "score": 92}
    ]
}

print(student["profile"]["name"])
print(student["courses"][0]["title"])
print(student["courses"][1]["score"])</code></pre><p>مقدار یک کلید می‌تواند خودش دیکشنری یا فهرست باشد. برای رسیدن به نام، ابتدا کلید profile و سپس name را می‌خوانیم. برای نخستین دوره، courses[0] را انتخاب می‌کنیم. هنگام دسترسی به داده تو در تو، وجود کلیدها و اندیس‌ها را بررسی کن.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
SET file path
TRY
    OPEN JSON file
    LOAD data
    VALIDATE expected keys
    DISPLAY selected values
EXCEPT FileNotFoundError
    DISPLAY missing file
EXCEPT JSONDecodeError
    DISPLAY invalid JSON
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Open JSON file</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">File exists and JSON valid?</div><div class="flow-arrow">No → Show suitable error</div><div class="flow-node flow-decision">Expected keys present?</div><div class="flow-arrow">No → Report missing data</div><div class="flow-arrow">Yes → Display values</div><div class="flow-node">END</div></div>
<h2>۱۰. پروژه اول: فایل تنظیمات برنامه</h2><pre><code>import json
from pathlib import Path

SETTINGS_FILE = Path("app_settings.json")

default_settings = {
    "language": "fa",
    "theme": "dark",
    "font_size": 18
}

def save_settings(settings):
    with SETTINGS_FILE.open("w", encoding="utf-8") as file:
        json.dump(settings, file, ensure_ascii=False, indent=4)

def load_settings():
    try:
        with SETTINGS_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
        if not isinstance(data, dict):
            raise ValueError("Settings must be a JSON object.")
        return data
    except FileNotFoundError:
        save_settings(default_settings)
        return default_settings.copy()
    except json.JSONDecodeError:
        print("Invalid settings; defaults will be restored.")
        save_settings(default_settings)
        return default_settings.copy()

settings = load_settings()
print("Current settings:", settings)
settings["font_size"] = 20
save_settings(settings)
print("Updated settings saved.")</code></pre><p>پروژه اگر فایل تنظیمات را پیدا نکند، مقدارهای پیش‌فرض می‌سازد. اگر JSON خراب باشد، پیام می‌دهد و تنظیمات پیش‌فرض را ذخیره می‌کند. سپس اندازه فونت را تغییر می‌دهد. در نسخه پیشرفته‌تر باید هر کلید و نوع مقدار را نیز جداگانه اعتبارسنجی کنی تا داده نامعتبر وارد برنامه نشود.</p>
<h2>۱۱. پروژه دوم: ذخیره پرونده دانشجو در JSON</h2><pre><code>import json
from pathlib import Path

database_file = Path("student_records.json")

def read_records():
    if not database_file.exists():
        return []
    with database_file.open("r", encoding="utf-8") as file:
        data = json.load(file)
    if not isinstance(data, list):
        raise ValueError("The top-level JSON value must be a list.")
    return data

def save_records(records):
    with database_file.open("w", encoding="utf-8") as file:
        json.dump(records, file, ensure_ascii=False, indent=4)

try:
    records = read_records()
    name = input("Student name: ").strip()
    score_text = input("Score: ").strip()
    score = float(score_text)
    if not name or not 0 <= score <= 100:
        raise ValueError("Name or score is invalid.")
    new_id = 101 if not records else max(item["id"] for item in records) + 1
    records.append({"id": new_id, "name": name, "score": score})
    save_records(records)
    print("Saved student:", new_id)
except (ValueError, KeyError, json.JSONDecodeError) as error:
    print("Could not save record:", error)
except OSError as error:
    print("File operation failed:", error)</code></pre><p>این پروژه داده‌ها را در فهرستی از دیکشنری‌ها نگه می‌دارد. شناسه از ۱۰۱ شروع می‌شود و با بزرگ‌ترین شناسه موجود افزایش می‌یابد. برای پروژه تمرینی تک‌کاربره مناسب است؛ JSON جایگزین امن پایگاه داده برای چندکاربر هم‌زمان نیست. اگر چند برنامه هم‌زمان فایل را تغییر دهند، ممکن است داده‌ها از دست بروند.</p>
<h2>۱۲. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>یک دیکشنری را با dumps به رشته JSON تبدیل کن.</li><li>همان رشته را با loads به dict تبدیل کن.</li><li>یک فایل JSON فارسی با dump بساز و دوباره با load بخوان.</li><li>تفاوت dump و dumps را با مثال توضیح بده.</li><li>یک ساختار تو در تو برای مشخصات دانشجو بساز.</li><li>JSON خراب را بخوان و JSONDecodeError را مدیریت کن.</li><li>پروژه تنظیمات را طوری توسعه بده که theme فقط light یا dark باشد.</li><li>در پروژه دانشجو امکان نمایش تمام رکوردها را اضافه کن.</li></ol><ul><li>نوشتن True به‌جای true در متن JSON؛ در JSON مقدار منطقی با حروف کوچک است.</li><li>استفاده از کوتیشن تکی برای کلیدها و رشته‌های JSON.</li><li>اشتباه‌گرفتن dump با dumps.</li><li>فرض‌کردن اینکه کلید همیشه وجود دارد.</li><li>استفاده از JSON به عنوان پایگاه داده چندکاربره بدون کنترل هم‌زمانی.</li><li>فراموش‌کردن ensure_ascii=False برای نمایش مستقیم حروف فارسی.</li></ul>
`,quiz:[['json.dumps چه می‌کند؟',['داده Python را به رشته JSON تبدیل می‌کند','فایل را حذف می‌کند','CSV می‌سازد'],0],['json.load چه ورودی می‌گیرد؟',['شیء فایل','فقط عدد','نام کلاس'],0],['مقدار منطقی درست در JSON چگونه نوشته می‌شود؟',['true','True','TRUE'],0],['کدام خطا برای JSON خراب رخ می‌دهد؟',['JSONDecodeError','IndexError','NameError'],0],['ensure_ascii=False چه فایده‌ای دارد؟',['حروف غیر ASCII مانند فارسی خوانا می‌مانند','فایل را فشرده می‌کند','کلیدها را مرتب می‌کند'],0]]},
54:{title:'درس پنجاه‌وچهارم: JSON پیشرفته، اعتبارسنجی و ساختار داده',lead:'در این درس روی داده‌های تو در تو، دسترسی امن، اعتبارسنجی ساختار و تبدیل داده‌ها به شکل قابل اعتماد تمرین می‌کنی.',sections:`
<h2>۱. چرا فقط parse کردن کافی نیست؟</h2><p>اگر json.load موفق شود، فقط ثابت شده که متن از نظر دستور زبان JSON معتبر است؛ نه اینکه داده برای برنامه تو مناسب باشد. ممکن است فایل JSON معتبر باشد اما نام دانشجو عدد، نمره منفی یا فهرست دوره‌ها رشته باشد. بنابراین پس از خواندن باید ساختار و نوع مقدارها را بررسی کنی.</p><pre><code>data = {
    "id": "not-a-number",
    "name": "",
    "score": 150
}</code></pre><p>این دیکشنری از نظر Python درست ساخته شده، اما برای پرونده دانشجو نامعتبر است.</p>
<h2>۲. بررسی نوع داده‌ها</h2><pre><code>def validate_student(record):
    if not isinstance(record, dict):
        raise TypeError("Student record must be a dictionary.")
    if not isinstance(record.get("id"), int):
        raise TypeError("Student ID must be an integer.")
    if not isinstance(record.get("name"), str):
        raise TypeError("Student name must be text.")
    if not isinstance(record.get("score"), (int, float)):
        raise TypeError("Score must be numeric.")
    return True</code></pre><p>get مقدار کلید را می‌دهد و اگر کلید نباشد به صورت پیش‌فرض None برمی‌گرداند. isinstance نوع داده را بررسی می‌کند. در شرط score از tuple نوع‌ها استفاده شده تا int یا float پذیرفته شود؛ bool در Python زیرنوع int است، بنابراین اگر لازم باشد باید bool را نیز جداگانه رد کنی.</p>
<h2>۳. کنترل محدوده و فیلدهای اجباری</h2><pre><code>def validate_student(record):
    required = {"id", "name", "score"}
    if not required.issubset(record):
        raise ValueError("Required fields are missing.")

    if isinstance(record["id"], bool) or not isinstance(record["id"], int):
        raise TypeError("ID must be an integer, not a boolean.")
    if record["id"] < 101:
        raise ValueError("ID must be 101 or greater.")

    name = record["name"]
    if not isinstance(name, str) or not name.strip():
        raise ValueError("Name cannot be empty.")

    score = record["score"]
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        raise TypeError("Score must be numeric.")
    if not 0 <= score <= 100:
        raise ValueError("Score must be from 0 to 100.")
    return True</code></pre><p>issubset بررسی می‌کند که همه فیلدهای مورد نیاز داخل دیکشنری باشند. سپس نوع و محدوده هر مقدار بررسی می‌شود. ردکردن bool مهم است چون در Python عبارت isinstance(True, int) نتیجه True می‌دهد.</p>
<h2>۴. استفاده از get و مقدار پیش‌فرض</h2><pre><code>settings = {"language": "fa"}

language = settings.get("language", "en")
theme = settings.get("theme", "light")

print(language)
print(theme)</code></pre><p>اگر کلید موجود باشد مقدار آن برمی‌گردد؛ در غیر آن مقدار پیش‌فرض استفاده می‌شود. این روش برای تنظیمات اختیاری مفید است. برای فیلدهای اجباری بهتر است نبودن کلید را صریح بررسی کنی، نه اینکه همیشه مقدار پیش‌فرض بسازی.</p>
<h2>۵. پیمایش داده‌های تو در تو</h2><pre><code>course_data = {
    "student": "Amina",
    "courses": [
        {"name": "Python", "score": 90},
        {"name": "English", "score": 86}
    ]
}

for course in course_data.get("courses", []):
    print(course.get("name", "Unknown"))
    print(course.get("score", 0))</code></pre><p>get("courses", []) اگر کلید نباشد فهرست خالی می‌دهد و حلقه بدون خطا اجرا می‌شود. هر course یک دیکشنری است. در داده خارجی نباید فرض کنی تمام رکوردها شکل درست دارند؛ پیش از استفاده آن‌ها را اعتبارسنجی کن.</p>
<h2>۶. مرتب‌سازی و جست‌وجو در فهرست رکوردها</h2><pre><code>students = [
    {"id": 101, "name": "Amina", "score": 91},
    {"id": 102, "name": "Farid", "score": 84},
    {"id": 103, "name": "Laila", "score": 95}
]

best_first = sorted(students, key=lambda item: item["score"], reverse=True)
for student in best_first:
    print(student["name"], student["score"])

wanted = next((item for item in students if item["id"] == 102), None)
print("Found:", wanted)</code></pre><p>sorted فهرست تازه‌ای مرتب‌شده می‌سازد و فهرست اصلی را تغییر نمی‌دهد. key مشخص می‌کند بر اساس کدام مقدار مرتب شود. lambda یک تابع کوتاه می‌سازد. next با مقدار پیش‌فرض None وقتی رکورد پیدا نشود، None برمی‌گرداند.</p>
<h2>۷. ذخیره نسخه پشتیبان پیش از تغییر</h2><p>هنگام تغییر فایل داده مهم، نسخه پشتیبان راهی برای بازگشت است. در پروژه‌های واقعی از روش نسخه‌بندی یا پایگاه داده استفاده می‌شود. در تمرین می‌توانی پیش از ذخیره، نسخه‌ای جدا با نام backup بسازی؛ اما نام‌گذاری و سیاست نگهداری آن باید روشن باشد. فایل مهم را بدون بررسی روی نسخه اصلی بازنویسی نکن.</p>
<h2>۸. الگوریتم و فلوچارت</h2><pre><code>START
LOAD JSON data
CHECK top-level type
FOR each student record
    CHECK required keys
    CHECK data types
    CHECK value ranges
    IF valid
        ADD to valid_records
    ELSE
        REPORT invalid record
END FOR
DISPLAY valid record count
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load JSON records</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Top level is a list?</div><div class="flow-arrow">No → Report structure error</div><div class="flow-node">Check each record</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Keys, types and ranges valid?</div><div class="flow-arrow">Yes → Keep record</div><div class="flow-arrow">No → Report issue</div><div class="flow-node">Show summary → END</div></div>
<h2>۹. پروژه اول: پاک‌سازی داده‌های دانشجو</h2><pre><code>def validate_record(record):
    required = {"id", "name", "score"}
    if not isinstance(record, dict) or not required.issubset(record):
        return False, "Missing fields or invalid record type."
    if isinstance(record["id"], bool) or not isinstance(record["id"], int):
        return False, "ID must be an integer."
    if not isinstance(record["name"], str) or not record["name"].strip():
        return False, "Name is empty or invalid."
    score = record["score"]
    if isinstance(score, bool) or not isinstance(score, (int, float)):
        return False, "Score must be numeric."
    if not 0 <= score <= 100:
        return False, "Score is outside the range."
    return True, "Valid"

records = [
    {"id": 101, "name": "Amina", "score": 90},
    {"id": "102", "name": "Farid", "score": 80},
    {"id": 103, "name": "   ", "score": 70},
    {"id": 104, "name": "Laila", "score": 105}
]

valid_records = []
for record in records:
    valid, message = validate_record(record)
    if valid:
        valid_records.append(record)
    else:
        print("Rejected:", message, record)

print("Accepted:", len(valid_records))</code></pre><p>تابع دو مقدار برمی‌گرداند: وضعیت و پیام. این روش در اعتبارسنجی دسته‌ای مفید است؛ چون یک رکورد خراب باعث توقف کل فهرست نمی‌شود. چهار رکورد نمونه را بررسی کن و یک رکورد درست دیگر اضافه کن.</p>
<h2>۱۰. پروژه دوم: جست‌وجو و گزارش از JSON</h2><pre><code>import json
from pathlib import Path

path = Path("student_records.json")

def load_students():
    with path.open("r", encoding="utf-8") as file:
        data = json.load(file)
    if not isinstance(data, list):
        raise ValueError("Expected a list of students.")
    return data

try:
    students = load_students()
    query = input("Search student name: ").strip().casefold()
    matches = [
        student for student in students
        if isinstance(student, dict)
        and isinstance(student.get("name"), str)
        and query in student["name"].casefold()
    ]
    if matches:
        for item in matches:
            print(item)
    else:
        print("No matching student.")
except FileNotFoundError:
    print("Student data file not found.")
except (json.JSONDecodeError, ValueError) as error:
    print("Data format problem:", error)</code></pre><p>casefold برای مقایسه متنی بدون حساسیت به بزرگی و کوچکی حروف مناسب‌تر از lower در بعضی زبان‌ها است. برنامه ابتدا نوع داده اصلی را بررسی می‌کند و هنگام جست‌وجو رکوردهای نامعتبر را کنار می‌گذارد. در نسخه کامل، بهتر است پیش از جست‌وجو تمام رکوردها را اعتبارسنجی و خطاها را گزارش کنی.</p>
<h2>۱۱. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>تابع اعتبارسنجی بساز که نوع دیکشنری را بررسی کند.</li><li>فیلدهای اجباری id، name و score را بررسی کن.</li><li>مقدار True را برای شناسه رد کن و دلیلش را توضیح بده.</li><li>داده‌های تو در تو را با get بخوان.</li><li>رکوردها را بر اساس نمره مرتب کن.</li><li>رکوردی را با next و مقدار پیش‌فرض جست‌وجو کن.</li><li>پروژه پاک‌سازی را با پنج رکورد جدید آزمایش کن.</li><li>گزارش تعداد رکوردهای درست و نادرست را اضافه کن.</li></ol><ul><li>اشتباه‌گرفتن معتبر بودن JSON با معتبر بودن داده برای برنامه.</li><li>فرض‌کردن اینکه کلید یا فهرست حتماً وجود دارد.</li><li>فراموش‌کردن بررسی bool در جایی که فقط عدد صحیح می‌خواهیم.</li><li>مرتب‌سازی داده بدون اطمینان از یکسان‌بودن نوع scoreها.</li><li>پنهان‌کردن رکورد خراب به‌جای گزارش دلیل ردشدن آن.</li></ul>
`,quiz:[['parse موفق JSON چه چیزی را ثابت می‌کند؟',['فقط معتبر بودن ساختار JSON','درست بودن همه داده‌ها','وجود همه کلیدها'],0],['dict.get برای چه مفید است؟',['گرفتن مقدار با پیش‌فرض','مرتب‌کردن فایل','ساخت کلاس'],0],['issubset چه بررسی می‌کند؟',['وجود همه اعضای یک مجموعه در مجموعه دیگر','نوع رشته','اندازه فایل'],0],['چرا bool را جداگانه از int رد می‌کنیم؟',['چون bool در Python زیرنوع int است','چون bool فایل است','چون bool رشته است'],0],['sorted چه برمی‌گرداند؟',['فهرست مرتب‌شده تازه','همیشه همان فهرست تغییرکرده','یک فایل JSON'],0]]},
55:{title:'درس پنجاه‌وپنجم: تاریخ و زمان با datetime',lead:'زمان ثبت‌نام، تاریخ انجام تمرین، مدت مطالعه و فاصله میان تاریخ‌ها از نیازهای واقعی برنامه‌ها هستند. در این درس ماژول datetime را دقیق‌تر می‌آموزی.',sections:`
<h2>۱. ماژول datetime</h2><p>ماژول datetime ابزارهای تاریخ و زمان را فراهم می‌کند. کلاس‌های مهم آن date برای تاریخ، time برای ساعت، datetime برای تاریخ و ساعت، و timedelta برای فاصله زمانی هستند. برای استفاده باید کلاس یا ماژول را وارد کنی.</p><pre><code>from datetime import date, time, datetime, timedelta

today = date.today()
now = datetime.now()
meeting_time = time(9, 30)

print(today)
print(now)
print(meeting_time)</code></pre><p>date.today تاریخ امروز سیستم را می‌گیرد. datetime.now تاریخ و زمان فعلی سیستم را برمی‌گرداند. time(9, 30) ساعت ۹ و ۳۰ دقیقه می‌سازد. ساعت سیستم باید درست تنظیم شده باشد.</p>
<h2>۲. ساخت تاریخ مشخص</h2><pre><code>from datetime import date

exam_day = date(2027, 1, 15)
print("Year:", exam_day.year)
print("Month:", exam_day.month)
print("Day:", exam_day.day)
print("Weekday:", exam_day.weekday())</code></pre><p>تاریخ با ترتیب سال، ماه و روز ساخته می‌شود. weekday روز هفته را به شکل عدد از صفر برای دوشنبه تا شش برای یکشنبه می‌دهد. تاریخ نامعتبر مانند ماه ۱۳ پذیرفته نمی‌شود و ValueError ایجاد می‌کند.</p>
<h2>۳. قالب‌بندی تاریخ با strftime</h2><pre><code>from datetime import datetime

now = datetime.now()
formatted = now.strftime("%Y-%m-%d %H:%M")
print(formatted)</code></pre><p>strftime تاریخ را به متن تبدیل می‌کند. %Y سال چهاررقمی، %m ماه، %d روز، %H ساعت ۲۴ ساعته، %M دقیقه و %S ثانیه است. خروجی رشته است و برای نمایش یا ذخیره گزارش مناسب است.</p>
<h2>۴. تبدیل متن به تاریخ با strptime</h2><pre><code>from datetime import datetime

date_text = "2026-12-20"
parsed_date = datetime.strptime(date_text, "%Y-%m-%d")
print(parsed_date)
print(parsed_date.date())</code></pre><p>strptime متن را بر اساس قالب مشخص به datetime تبدیل می‌کند. اگر متن با قالب مطابقت نداشته باشد ValueError رخ می‌دهد. برای ورودی کاربر همیشه خطا را مدیریت کن و قالب مورد انتظار را واضح بنویس.</p>
<h2>۵. محاسبه فاصله با timedelta</h2><pre><code>from datetime import date, timedelta

start = date(2026, 12, 20)
after_seven_days = start + timedelta(days=7)
yesterday = start - timedelta(days=1)

print(after_seven_days)
print(yesterday)</code></pre><p>timedelta یک فاصله زمانی را نشان می‌دهد. می‌توانی روزها، ثانیه‌ها و هفته‌ها را اضافه یا کم کنی. این کار برای موعد تکلیف و برنامه مطالعه مفید است.</p>
<h2>۶. اختلاف دو تاریخ</h2><pre><code>from datetime import date

first_day = date(2026, 12, 1)
last_day = date(2026, 12, 20)

difference = last_day - first_day
print("Days:", difference.days)</code></pre><p>کم‌کردن دو تاریخ یک timedelta می‌دهد. ویژگی days تعداد روزهای اختلاف را نشان می‌دهد. اگر تاریخ اول بعد از تاریخ دوم باشد، مقدار منفی می‌شود؛ در صورت نیاز abs(difference.days) فاصله بدون جهت را می‌دهد.</p>
<h2>۷. مقایسه تاریخ‌ها</h2><pre><code>from datetime import date

deadline = date(2027, 1, 10)
today = date.today()

if today < deadline:
    print("There is still time.")
elif today == deadline:
    print("The deadline is today.")
else:
    print("The deadline has passed.")</code></pre><p>تاریخ‌ها را می‌توان با عملگرهای مقایسه بررسی کرد. این مثال بر اساس تاریخ سیستم کار می‌کند. در سیستم‌هایی که کاربران در مناطق زمانی متفاوت هستند، باید زمان و منطقه زمانی را نیز در طراحی در نظر گرفت.</p>
<h2>۸. زمان آگاه از منطقه زمانی</h2><p>datetime.now() بدون منطقه زمانی، زمان محلی سیستم را برمی‌گرداند و timezone-naive است. برای برنامه‌هایی که زمان کاربران کشورهای مختلف را ثبت می‌کنند، زمان آگاه از منطقه زمانی اهمیت دارد. Python از zoneinfo در نسخه‌های جدید پشتیبانی می‌کند؛ داده منطقه زمانی در بعضی سیستم‌ها ممکن است نیاز به بسته داده داشته باشد.</p><pre><code>from datetime import datetime, timezone

utc_now = datetime.now(timezone.utc)
print(utc_now.isoformat())</code></pre><p>این نمونه زمان UTC را با اطلاعات منطقه زمانی تولید می‌کند. برای ذخیره زمان در سامانه‌های چندمنطقه‌ای، ذخیره UTC و تبدیل به زمان محلی هنگام نمایش، روش رایجی است.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
INPUT date text
TRY
    PARSE using expected format
    CALCULATE days until deadline
    IF days > 0
        DISPLAY remaining days
    ELSE IF days == 0
        DISPLAY due today
    ELSE
        DISPLAY overdue
EXCEPT ValueError
    DISPLAY invalid date format
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Read date text</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Date format valid?</div><div class="flow-arrow">No → Show format error</div><div class="flow-node">Calculate date difference</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Days remaining?</div><div class="flow-arrow">Positive → Show remaining</div><div class="flow-arrow">Zero / negative → Show due or overdue</div><div class="flow-node">END</div></div>
<h2>۱۰. پروژه اول: شمارش روزهای مانده تا امتحان</h2><pre><code>from datetime import date, datetime

date_text = input("Exam date (YYYY-MM-DD): ").strip()

try:
    exam_day = datetime.strptime(date_text, "%Y-%m-%d").date()
    today = date.today()
    days_left = (exam_day - today).days

    if days_left > 0:
        print("Days until exam:", days_left)
    elif days_left == 0:
        print("The exam is today.")
    else:
        print("The entered exam date has passed.")
except ValueError:
    print("Use a valid date such as 2027-01-15.")</code></pre><p>کاربر تاریخ امتحان را وارد می‌کند. strptime آن را بررسی می‌کند؛ سپس اختلاف با امروز محاسبه می‌شود. تاریخ گذشته نیز پیام جدا دارد. با چند تاریخ آینده، امروز و گذشته آزمایش کن.</p>
<h2>۱۱. پروژه دوم: گزارش مدت مطالعه</h2><pre><code>from datetime import datetime, timedelta

start_text = input("Start time (HH:MM): ").strip()
minutes_text = input("Study minutes: ").strip()

try:
    start_time = datetime.strptime(start_text, "%H:%M")
    minutes = int(minutes_text)
    if minutes <= 0:
        raise ValueError("Minutes must be positive.")
    end_time = start_time + timedelta(minutes=minutes)
    print("Start:", start_time.strftime("%H:%M"))
    print("End:", end_time.strftime("%H:%M"))
    print("Duration:", minutes, "minutes")
except ValueError as error:
    print("Invalid time or duration:", error)</code></pre><p>برنامه زمان آغاز و مدت مطالعه را می‌گیرد و زمان پایان را حساب می‌کند. اگر زمان آغاز ۲۳:۳۰ و مدت ۹۰ دقیقه باشد، زمان پایان روز بعد خواهد بود؛ این مثال فقط ساعت را چاپ می‌کند و تاریخ روز بعد را نمایش نمی‌دهد. توسعه بده تا تاریخ آغاز و پایان را نیز مدیریت کند.</p>
<h2>۱۲. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>تاریخ امروز و زمان فعلی را چاپ کن.</li><li>تاریخ یک روز مشخص را بساز و اجزای آن را نمایش بده.</li><li>با strftime تاریخ را به سه قالب مختلف تبدیل کن.</li><li>متن تاریخ را با strptime تبدیل کن.</li><li>هفت روز به تاریخ اضافه کن.</li><li>اختلاف دو تاریخ را بر حسب روز حساب کن.</li><li>برنامه موعد تکلیف را توسعه بده.</li><li>زمان UTC را با timezone.utc چاپ کن.</li></ol><ul><li>اشتباه‌گرفتن %m ماه با %M دقیقه.</li><li>فراموش‌کردن اینکه strptime قالب دقیق می‌خواهد.</li><li>فرض‌کردن ساعت سیستم همیشه درست است.</li><li>نادیده‌گرفتن اختلاف منطقه زمانی در برنامه چندکاربره.</li><li>مقایسه تاریخ به شکل متن به‌جای تبدیل به date.</li></ul>
`,quiz:[['date.today چه می‌دهد؟',['تاریخ امروز سیستم','فقط ساعت','زمان UTC حتماً'],0],['strftime چه می‌کند؟',['تاریخ را به رشته قالب‌بندی‌شده تبدیل می‌کند','رشته را به عدد تبدیل می‌کند','فایل CSV می‌سازد'],0],['strptime برای چیست؟',['تبدیل متن به تاریخ/زمان با قالب','افزودن روز','ساخت پوشه'],0],['timedelta چه چیزی را نمایش می‌دهد؟',['فاصله زمانی','نوع فایل','مجموعه'],0],['timezone.utc برای چیست؟',['زمان آگاه از منطقه زمانی UTC','زمان تصادفی','تاریخ شمسی خودکار'],0]]},
56:{title:'درس پنجاه‌وششم: logging؛ ثبت رویدادها و خطاهای برنامه',lead:'در برنامه واقعی فقط چاپ‌کردن پیام کافی نیست. با logging رویدادها، هشدارها و خطاها را با سطح و زمان ثبت کن تا عیب‌یابی آسان‌تر شود.',sections:`
<h2>۱. چرا logging لازم است؟</h2><p>print برای نمایش سریع خروجی تمرین مناسب است؛ اما در برنامه بزرگ نمی‌دانی کدام پیام اطلاعاتی، هشدار یا خطا بوده و چه زمانی رخ داده است. ماژول logging ابزار استاندارد Python برای ثبت رویدادها است. می‌توان پیام‌ها را در ترمینال یا فایل ثبت کرد و سطح اهمیت آن‌ها را مشخص ساخت.</p>
<h2>۲. پنج سطح متداول</h2><ul><li>DEBUG: جزئیات فنی برای عیب‌یابی.</li><li>INFO: رویداد عادی و مهم، مانند شروع برنامه.</li><li>WARNING: وضعیت غیرعادی که هنوز برنامه می‌تواند ادامه بدهد.</li><li>ERROR: یک عملیات شکست خورده است.</li><li>CRITICAL: مشکل بسیار جدی که ممکن است ادامه برنامه را ناممکن کند.</li></ul><p>سطح‌ها شدت متفاوت دارند. به طور پیش‌فرض logging معمولاً پیام‌های INFO و بالاتر را نمایش می‌دهد؛ می‌توان سطح را تنظیم کرد.</p>
<h2>۳. اولین پیام‌های logging</h2><pre><code>import logging

logging.basicConfig(level=logging.DEBUG)

logging.debug("Debug details")
logging.info("Application started")
logging.warning("This is a warning")
logging.error("An operation failed")
logging.critical("Critical problem")</code></pre><p>basicConfig پیکربندی اولیه را انجام می‌دهد. level تعیین می‌کند از چه سطحی به بالا ثبت شود. اگر level روی DEBUG باشد همه سطح‌های بالا نمایش داده می‌شوند. در بعضی محیط‌ها اگر logging قبلاً پیکربندی شده باشد، basicConfig دوباره اثر نمی‌کند مگر تنظیمات مناسب انجام شود.</p>
<h2>۴. ثبت پیام در فایل</h2><pre><code>import logging

logging.basicConfig(
    filename="app.log",
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    encoding="utf-8"
)

logging.info("Study application started")
logging.warning("A requested record was not found")</code></pre><p>filename محل فایل ثبت گزارش را تعیین می‌کند. format قالب هر پیام است. asctime زمان، levelname سطح و message متن پیام را نشان می‌دهد. encoding UTF-8 برای پیام فارسی مفید است. فایل گزارش در محل کاری برنامه ایجاد می‌شود.</p>
<h2>۵. استفاده از logger نام‌دار</h2><pre><code>import logging

logger = logging.getLogger(__name__)
logger.setLevel(logging.DEBUG)

logger.debug("Module loaded")
logger.info("Student list requested")
logger.warning("No records found")</code></pre><p>در پروژه چندفایلی بهتر است هر ماژول logger خودش را داشته باشد. __name__ نام ماژول را مشخص می‌کند. پیکربندی handlerها معمولاً در نقطه شروع برنامه انجام می‌شود و ماژول‌ها فقط پیام می‌فرستند.</p>
<h2>۶. ثبت جزئیات استثنا با exception</h2><pre><code>import logging

logging.basicConfig(level=logging.INFO)

try:
    number = int("abc")
except ValueError:
    logging.exception("Could not convert the input to an integer.")</code></pre><p>logging.exception را داخل except استفاده کن؛ پیام را همراه اطلاعات traceback ثبت می‌کند. traceback نشان می‌دهد خطا در کدام مسیر رخ داده است. گزارش‌ها ممکن است اطلاعات حساس داشته باشند؛ رمز عبور، کلید دسترسی و داده خصوصی را داخل log ننویس.</p>
<h2>۷. پیام‌های دارای مقدار متغیر</h2><pre><code>import logging

logger = logging.getLogger("student_app")
student_id = 101
logger.info("Student %s opened the lesson list", student_id)</code></pre><p>logging اجازه می‌دهد جای‌نگهدارهایی مانند %s را استفاده کنی و مقدار را جداگانه بدهی. این روش از ساختن رشته پیش از نیاز جلوگیری می‌کند و برای ثبت پیام‌های دارای متغیر مناسب است.</p>
<h2>۸. جداسازی منطق و ثبت گزارش</h2><pre><code>import logging

logger = logging.getLogger(__name__)

def find_student(student_id, records):
    logger.debug("Searching for student ID %s", student_id)
    if student_id not in records:
        logger.warning("Student ID %s was not found", student_id)
        return None
    logger.info("Student ID %s found", student_id)
    return records[student_id]</code></pre><p>تابع جست‌وجو نتیجه را برمی‌گرداند و هم‌زمان رویداد مناسب را ثبت می‌کند. سطح DEBUG برای جزئیات جست‌وجو، WARNING برای نبودن رکورد و INFO برای موفقیت انتخاب شده است. پیام‌ها را بیش از اندازه ثبت نکن؛ گزارش باید قابل استفاده بماند.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
CONFIGURE logging level and format
LOG application start
TRY operation
IF operation succeeds
    LOG INFO
ELSE IF recoverable issue
    LOG WARNING
ELSE IF exception occurs
    LOG exception details
LOG application end
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Configure logger</div><div class="flow-arrow">↓</div><div class="flow-node">Run operation</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Result?</div><div class="flow-arrow">Success → INFO</div><div class="flow-arrow">Unusual → WARNING</div><div class="flow-arrow">Exception → ERROR / traceback</div><div class="flow-node">Finish → END</div></div>
<h2>۱۰. پروژه اول: ثبت رویدادهای دفترچه مطالعه</h2><pre><code>import logging

logging.basicConfig(
    filename="study_app.log",
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    encoding="utf-8"
)

def save_topic(topic):
    topic = topic.strip()
    if not topic:
        logging.warning("Empty topic was rejected")
        return False
    try:
        with open("study_topics.txt", "a", encoding="utf-8") as file:
            file.write(topic + "\\n")
        logging.info("A study topic was saved")
        return True
    except OSError:
        logging.exception("Could not save study topic")
        return False

topic = input("Study topic: ")
if save_topic(topic):
    print("Saved.")
else:
    print("Not saved; check the log file.")</code></pre><p>پروژه دو فایل دارد: study_topics.txt برای داده و study_app.log برای گزارش. پیام log جزئیات فنی را نگه می‌دارد؛ کاربر پیام کوتاه و قابل فهم می‌بیند. توجه کن که متن گزارش عمداً محتوای یادداشت را ثبت نمی‌کند تا اطلاعات شخصی کاربر بی‌دلیل در log تکرار نشود.</p>
<h2>۱۱. پروژه دوم: بررسی فایل ورودی و گزارش خطا</h2><pre><code>import logging
from pathlib import Path

logging.basicConfig(
    filename="file_checker.log",
    level=logging.DEBUG,
    format="%(asctime)s | %(levelname)s | %(message)s",
    encoding="utf-8"
)

def count_lines(path_text):
    path = Path(path_text)
    logging.info("Checking a requested text file")
    if not path.is_file():
        logging.warning("Requested path is not a file")
        return None
    try:
        with path.open("r", encoding="utf-8") as file:
            total = sum(1 for line in file)
        logging.info("File was read successfully")
        return total
    except (OSError, UnicodeError):
        logging.exception("File reading failed")
        return None

result = count_lines(input("File path: "))
print("Line count:", result if result is not None else "Unavailable")</code></pre><p>تابع ابتدا بررسی می‌کند مسیر یک فایل واقعی باشد، سپس خط‌ها را می‌شمارد. خطاهای سیستم فایل یا رمزگذاری ثبت می‌شوند. sum روی یک generator کار می‌کند و لازم نیست تمام خط‌ها را در فهرست ذخیره کند. با فایل موجود، مسیر پوشه و نام اشتباه آزمایش کن.</p>
<h2>۱۲. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>هر پنج سطح logging را در ترمینال امتحان کن.</li><li>سطح را روی WARNING بگذار و تفاوت خروجی را ببین.</li><li>گزارش را در فایل app.log ذخیره کن.</li><li>قالب زمان، سطح و پیام را تغییر بده.</li><li>logging.exception را در except اجرا کن.</li><li>برای تابع جست‌وجو logger نام‌دار بساز.</li><li>پروژه دفترچه را توسعه بده و رویداد موفقیت و شکست را ثبت کن.</li><li>توضیح بده چرا نباید رمز عبور را در log نوشت.</li></ol><ul><li>استفاده از logging.exception بیرون از except.</li><li>ثبت بیش از اندازه پیام‌های DEBUG در محیط نهایی.</li><li>تسجيل اطلاعات خصوصی در گزارش.</li><li>پیکربندی logging در هر تابع به‌جای یک‌بار در نقطه شروع.</li><li>گرفتن خطا و نادیده‌گرفتن آن بدون پیام یا تصمیم روشن.</li></ul>
`,quiz:[['DEBUG برای چیست؟',['جزئیات عیب‌یابی','هشدار نهایی فقط','ساخت فایل'],0],['WARNING چه مفهومی دارد؟',['وضعیت غیرعادی اما قابل ادامه','موفقیت کامل','خاموشی سیستم'],0],['logging.exception کجا مناسب است؟',['داخل except برای ثبت traceback','داخل هر حلقه','برای ساخت کلاس'],0],['asctime در قالب log چیست؟',['زمان ثبت پیام','نام فایل','شماره دانشجو'],0],['کدام اطلاعات را نباید بی‌دلیل log کرد؟',['رمز عبور و کلیدهای محرمانه','پیام عمومی شروع برنامه','سطح INFO'],0]]},
57:{title:'درس پنجاه‌وهفتم: تنظیمات برنامه، متغیرهای محیطی و ماژول os',lead:'برنامه خوب نباید مسیرها و تنظیمات قابل تغییر را در همه جای کد پراکنده کند. در این درس تنظیمات، متغیرهای محیطی و ساختار قابل نگهداری را یاد می‌گیری.',sections:`
<h2>۱. چرا تنظیمات را از کد جدا کنیم؟</h2><p>فرض کن برنامه‌ای داری که نام پوشه داده، زبان رابط و سطح گزارش را تعیین می‌کند. اگر این مقدارها در ده تابع تکرار شوند، تغییرشان دشوار می‌شود. بهتر است تنظیمات در یک محل مشخص باشند. برای مقدارهای غیرمحرمانه می‌توان از فایل JSON استفاده کرد و برای تنظیمات وابسته به محیط اجرا از متغیرهای محیطی بهره برد.</p>
<h2>۲. ثابت‌های تنظیمات</h2><pre><code>APP_NAME = "Python Study Library"
DEFAULT_LANGUAGE = "fa"
MAX_SCORE = 100
PASS_SCORE = 70

print(APP_NAME)
print("Pass mark:", PASS_SCORE)</code></pre><p>نام ثابت‌ها معمولاً با حروف بزرگ نوشته می‌شود تا برنامه‌نویسان بفهمند قرار نیست مقدارشان در جریان برنامه تغییر کند. Python اجبار فنی برای ثابت‌بودن ایجاد نمی‌کند؛ این یک قرارداد خوانایی است.</p>
<h2>۳. ماژول os و محیط اجرا</h2><pre><code>import os

print("Operating system name:", os.name)
print("Current directory:", os.getcwd())</code></pre><p>os ابزارهایی برای تعامل با سیستم‌عامل فراهم می‌کند. os.name نام کلی خانواده سیستم‌عامل را می‌دهد و getcwd پوشه کاری فعلی را برمی‌گرداند. برای مدیریت مسیرها در کد جدید، pathlib معمولاً خواناتر است؛ os هنوز برای متغیرهای محیطی و بعضی عملیات سیستمی مفید است.</p>
<h2>۴. خواندن متغیر محیطی</h2><pre><code>import os

language = os.getenv("APP_LANGUAGE", "fa")
print("Application language:", language)</code></pre><p>getenv نام متغیر محیطی را می‌خواند. اگر وجود نداشته باشد مقدار پیش‌فرض برمی‌گردد. متغیر محیطی در محیط اجرای برنامه تنظیم می‌شود و می‌تواند بدون تغییر سورس‌کد مقدار متفاوتی داشته باشد.</p>
<h2>۵. تبدیل مقدار محیطی به نوع مناسب</h2><pre><code>import os

raw_port = os.getenv("APP_PORT", "8000")

try:
    port = int(raw_port)
    if not 1 <= port <= 65535:
        raise ValueError("Port is outside the valid range.")
except ValueError:
    print("Invalid APP_PORT; using default.")
    port = 8000

print("Configured port:", port)</code></pre><p>متغیرهای محیطی معمولاً به شکل متن دریافت می‌شوند. اگر عدد لازم داری باید آن را تبدیل و اعتبارسنجی کنی. این مثال فقط مقدار را بررسی و چاپ می‌کند؛ هیچ سرویس شبکه‌ای راه‌اندازی نمی‌کند.</p>
<h2>۶. تنظیم متغیر محیطی در Python</h2><pre><code>import os

os.environ["APP_LANGUAGE"] = "fa"
print(os.getenv("APP_LANGUAGE"))</code></pre><p>os.environ نمایی شبیه دیکشنری از محیط اجرای فعلی است. مقداردهی در این مثال فقط برای فرایند فعلی و فرزندهایی که بعداً از آن ایجاد شوند اثر دارد؛ تنظیم دائمی سیستم‌عامل نیست. برای تنظیم دائمی باید از تنظیمات محیطی سیستم‌عامل استفاده شود.</p>
<h2>۷. چرا اطلاعات محرمانه را داخل کد ننویسیم؟</h2><p>رمز عبور، کلید API و توکن دسترسی نباید در کد عمومی یا مخزن Git قرار گیرند. متغیر محیطی راهی برای جداکردن مقدار محرمانه از سورس‌کد است، اما به‌تنهایی سامانه کامل مدیریت رازها نیست. دسترسی به محیط اجرا و فایل‌های تنظیمات نیز باید محافظت شود. در تمرین این درس هیچ رمز واقعی وارد نکن.</p>
<h2>۸. ترکیب JSON و متغیر محیطی</h2><pre><code>import json
import os
from pathlib import Path

config_path = Path("config.json")

default_config = {
    "language": "fa",
    "theme": "light"
}

if config_path.exists():
    with config_path.open("r", encoding="utf-8") as file:
        config = json.load(file)
else:
    config = default_config.copy()

language = os.getenv("APP_LANGUAGE", config.get("language", "fa"))
print("Selected language:", language)</code></pre><p>برنامه ابتدا تنظیمات فایل را می‌خواند یا مقدار پیش‌فرض می‌سازد. سپس متغیر محیطی در صورت وجود بر مقدار فایل اولویت دارد. این الگو به برنامه اجازه می‌دهد تنظیمات پایه را از فایل بگیرد و در محیط‌های مختلف مقدار را تغییر دهد. برای نسخه واقعی، نوع و مقدارهای config را اعتبارسنجی کن.</p>
<h2>۹. الگوریتم و فلوچارت</h2><pre><code>START
LOAD default settings
IF config file exists
    READ and validate config
ELSE
    USE defaults
READ environment override
VALIDATE final setting
DISPLAY selected configuration
END</code></pre><div class="flowchart"><div class="flow-node">START</div><div class="flow-arrow">↓</div><div class="flow-node">Load defaults</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Config file exists?</div><div class="flow-arrow">Yes → Read and validate file</div><div class="flow-arrow">No → Keep defaults</div><div class="flow-node">Read environment override</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Final value valid?</div><div class="flow-arrow">No → Use safe default</div><div class="flow-arrow">Yes → Apply setting</div><div class="flow-node">END</div></div>
<h2>۱۰. پروژه اول: مدیریت تنظیمات زبان و پوسته</h2><pre><code>import json
import os
from pathlib import Path

CONFIG_FILE = Path("library_config.json")
DEFAULTS = {"language": "fa", "theme": "light"}

def load_config():
    try:
        if CONFIG_FILE.exists():
            with CONFIG_FILE.open("r", encoding="utf-8") as file:
                data = json.load(file)
            if not isinstance(data, dict):
                raise ValueError("Configuration must be an object.")
        else:
            data = DEFAULTS.copy()
    except (OSError, json.JSONDecodeError, ValueError) as error:
        print("Configuration problem:", error)
        data = DEFAULTS.copy()

    language = os.getenv("LIBRARY_LANGUAGE", data.get("language", "fa"))
    theme = data.get("theme", "light")

    if language not in {"fa", "en"}:
        language = "fa"
    if theme not in {"light", "dark"}:
        theme = "light"

    return {"language": language, "theme": theme}

config = load_config()
print("Library configuration:", config)</code></pre><p>پروژه تنظیمات فایل و متغیر محیطی را با هم ترکیب می‌کند. زبان فقط fa یا en و پوسته فقط light یا dark پذیرفته می‌شود. مقدار نادرست به پیش‌فرض امن تبدیل می‌شود. توسعه بده تا تغییر تنظیمات را در فایل ذخیره کند و سپس اجرای دوباره برنامه را آزمایش کن.</p>
<h2>۱۱. پروژه دوم: گزارش وضعیت محیط اجرا</h2><pre><code>import os
import sys
from pathlib import Path

def environment_report():
    report = {
        "python_version": sys.version.split()[0],
        "os_name": os.name,
        "working_directory": str(Path.cwd()),
        "app_language": os.getenv("APP_LANGUAGE", "not set")
    }
    for key, value in report.items():
        print(f"{key}: {value}")

environment_report()</code></pre><p>sys.version نسخه Python را نشان می‌دهد و split()[0] بخش نخست را جدا می‌کند. Path.cwd مسیر کاری فعلی را می‌دهد. این گزارش اطلاعات عمومی محیط اجرا را نمایش می‌دهد؛ متغیرهای محرمانه یا همه محیط را چاپ نکن، چون ممکن است اطلاعات حساس در آن وجود داشته باشد.</p>
<h2>۱۲. تمرین‌ها و اشتباه‌های رایج</h2><ol><li>چهار ثابت برای نام برنامه و نمره‌ها تعریف کن.</li><li>نام سیستم‌عامل و پوشه کاری را چاپ کن.</li><li>متغیر محیطی APP_LANGUAGE را بخوان.</li><li>مقدار APP_PORT را به عدد تبدیل و بازه‌اش را بررسی کن.</li><li>تفاوت os.environ و تنظیم دائمی سیستم‌عامل را توضیح بده.</li><li>فایل JSON تنظیمات را با مقدار محیطی ترکیب کن.</li><li>پروژه تنظیمات را با مقدارهای معتبر و نامعتبر آزمایش کن.</li><li>توضیح بده چرا نباید رازها را در Git commit کرد.</li></ol><ul><li>فراموش‌کردن اینکه getenv مقدار متنی می‌دهد.</li><li>اعتماد به تنظیمات فایل بدون اعتبارسنجی.</li><li>چاپ‌کردن همه متغیرهای محیطی و افشای اطلاعات حساس.</li><li>تصور اینکه os.environ مقدار را برای همیشه در سیستم ذخیره می‌کند.</li><li>پراکنده‌کردن ثابت‌ها در چند فایل بدون ساختار مشخص.</li></ul>
`,quiz:[['os.getcwd چه می‌دهد؟',['پوشه کاری فعلی','نسخه Python','نام متغیر'],0],['os.getenv چه می‌کند؟',['متغیر محیطی را می‌خواند','فایل CSV می‌سازد','کلاس تعریف می‌کند'],0],['مقدار محیطی معمولاً چه نوعی است؟',['رشته','همیشه عدد صحیح','همیشه فهرست'],0],['چرا رازها را داخل کد عمومی نمی‌نویسیم؟',['برای جلوگیری از افشای اعتبارنامه‌ها','برای زیباترشدن کد','برای سریع‌شدن حلقه'],0],['تنظیم متغیر با os.environ چه دامنه‌ای دارد؟',['فرایند جاری و فرایندهای فرزند بعدی','همیشه تمام سیستم و برای همیشه','فقط فایل JSON'],0]]},
58:{title:'درس پنجاه‌وهشتم: پروژه یکپارچه مدیریت دانشجو با فایل‌ها',lead:'اکنون آموخته‌های فایل متنی، CSV، JSON، pathlib، اعتبارسنجی، استثنا و logging را در یک برنامه کوچک و قابل توسعه کنار هم قرار می‌دهی.',sections:`
<h2>۱. پروژه اول: سیستم مدیریت دانشجو و محدوده آن</h2><p>یک برنامه خط فرمان می‌سازیم که بتواند پرونده دانشجو را ثبت کند، فهرست را نمایش دهد، بر اساس شناسه جست‌وجو کند و میانگین نمره‌ها را محاسبه کند. داده اصلی در CSV ذخیره می‌شود و JSON برای تنظیمات پروژه استفاده می‌شود. گزارش رخدادها نیز با logging ثبت خواهد شد.</p><p>این یک پروژه آموزشی تک‌کاربره است. CSV برای تمرین و تبادل داده خوب است؛ اما برای چندکاربر هم‌زمان، تراکنش و جست‌وجوی پیچیده باید بعداً پایگاه داده مانند SQLite را یاد بگیری.</p>
<h2>۲. طراحی پوشه پروژه</h2><pre><code>student_manager/
    main.py
    student_service.py
    storage.py
    validators.py
    config.json
    students.csv
    app.log</code></pre><p>main.py منوی برنامه را مدیریت می‌کند. validators.py اعتبارسنجی ورودی را انجام می‌دهد. storage.py خواندن و نوشتن CSV را بر عهده دارد. student_service.py عملیات ثبت، جست‌وجو و گزارش را مدیریت می‌کند. config.json تنظیمات و app.log گزارش رویدادها را نگه می‌دارد. این جداسازی کمک می‌کند هر فایل یک مسئولیت روشن داشته باشد.</p>
<h2>۳. فایل validators.py</h2><pre><code>class InvalidStudentError(Exception):
    pass

def validate_name(name):
    if not isinstance(name, str):
        raise TypeError("Name must be text.")
    cleaned = name.strip()
    if not cleaned:
        raise InvalidStudentError("Name cannot be empty.")
    return cleaned

def validate_score(score_text):
    try:
        score = float(score_text)
    except ValueError as error:
        raise InvalidStudentError("Score must be numeric.") from error

    if not 0 <= score <= 100:
        raise InvalidStudentError("Score must be from 0 to 100.")
    return score</code></pre><p>خطای اختصاصی InvalidStudentError برای قانون‌های پرونده دانشجو است. validate_name متن را پاک‌سازی می‌کند. validate_score متن را به عدد اعشاری تبدیل می‌کند و بازه را بررسی می‌کند. from error علت اصلی را به استثنای تازه پیوند می‌دهد تا زنجیره خطا حفظ شود.</p>
<h2>۴. فایل storage.py</h2><pre><code>import csv
from pathlib import Path

DATA_FILE = Path("students.csv")
FIELDS = ["id", "name", "score"]

def read_students():
    if not DATA_FILE.exists():
        return []
    students = []
    with DATA_FILE.open("r", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row in reader:
            students.append({
                "id": int(row["id"]),
                "name": row["name"],
                "score": float(row["score"])
            })
    return students

def write_students(students):
    with DATA_FILE.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(students)</code></pre><p>این فایل تنها مسئول ذخیره‌سازی است. read_students اگر فایل وجود نداشته باشد فهرست خالی می‌دهد؛ در غیر آن ردیف‌ها را می‌خواند و مقدارهای عددی را تبدیل می‌کند. write_students همه رکوردهای موجود در فهرست را در فایل می‌نویسد. چون حالت w محتوای قبلی را جایگزین می‌کند، ابتدا باید فهرست کامل را بخوانی و تغییر بدهی، سپس بنویسی.</p>
<h2>۵. فایل student_service.py</h2><pre><code>import logging
from validators import validate_name, validate_score
from storage import read_students, write_students

logger = logging.getLogger(__name__)

def add_student(name_text, score_text):
    name = validate_name(name_text)
    score = validate_score(score_text)
    students = read_students()

    next_id = 101 if not students else max(item["id"] for item in students) + 1
    student = {"id": next_id, "name": name, "score": score}
    students.append(student)
    write_students(students)

    logger.info("Student record %s was added", next_id)
    return student

def find_student(student_id):
    students = read_students()
    for student in students:
        if student["id"] == student_id:
            return student
    return None

def calculate_average():
    students = read_students()
    if not students:
        return None
    return sum(item["score"] for item in students) / len(students)</code></pre><p>add_student شناسه تازه می‌سازد، رکورد را به فهرست اضافه می‌کند و همه رکوردها را ذخیره می‌کند. find_student جست‌وجوی خطی انجام می‌دهد. calculate_average پیش از تقسیم بررسی می‌کند که فهرست خالی نباشد. برای داده بسیار بزرگ یا چندکاربره، این روش فایل‌محور کافی نیست.</p>
<h2>۶. فایل config.json</h2><pre><code>{
    "language": "fa",
    "show_ids": true
}</code></pre><p>این فایل تنظیمات ساده را نگه می‌دارد. در برنامه می‌توان آن را با json.load خواند. مقدارهای فایل را هم باید بررسی کنی؛ معتبر بودن JSON به معنای درست بودن همه تنظیمات نیست.</p>
<h2>۷. فایل main.py: منوی اصلی</h2><pre><code>import logging
from student_service import add_student, find_student, calculate_average
from validators import InvalidStudentError

logging.basicConfig(
    filename="app.log",
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    encoding="utf-8"
)

def show_menu():
    print("\\n1. Add student")
    print("2. Search student")
    print("3. Show average")
    print("4. Exit")

def main():
    while True:
        show_menu()
        choice = input("Choose: ").strip()

        try:
            if choice == "1":
                name = input("Name: ")
                score = input("Score: ")
                student = add_student(name, score)
                print("Saved:", student)

            elif choice == "2":
                student_id = int(input("Student ID: "))
                result = find_student(student_id)
                print(result if result else "Student not found.")

            elif choice == "3":
                average = calculate_average()
                if average is None:
                    print("No student records yet.")
                else:
                    print("Average:", round(average, 2))

            elif choice == "4":
                logging.info("Application closed by user")
                print("Goodbye.")
                break

            else:
                print("Choose 1, 2, 3 or 4.")

        except (ValueError, InvalidStudentError) as error:
            logging.warning("Invalid user input: %s", error)
            print("Input problem:", error)
        except OSError:
            logging.exception("Storage operation failed")
            print("A file operation failed. Check app.log.")

if __name__ == "__main__":
    main()</code></pre><p>حلقه while منو را تکرار می‌کند تا کاربر گزینه خروج را انتخاب کند. هر گزینه یک عملیات مشخص انجام می‌دهد. خطای ورودی و خطای فایل جدا مدیریت می‌شوند. شرط __name__ == "__main__" باعث می‌شود main فقط وقتی فایل مستقیماً اجرا شده باشد فراخوانی شود؛ هنگام import شدن، منو خودکار اجرا نمی‌شود.</p>
<h2>۸. چطور پروژه را اجرا کنی؟</h2><ol><li>یک پوشه به نام student_manager بساز.</li><li>چهار فایل Python را دقیقاً با نام‌های بالا ایجاد کن.</li><li>کد هر بخش را در فایل مربوط خودش قرار بده.</li><li>ترمینال را در پوشه student_manager باز کن.</li><li>دستور <code>python main.py</code> را اجرا کن.</li><li>گزینه ۱ را برای ثبت چند دانشجو آزمایش کن.</li><li>گزینه ۲ را با شناسه موجود و ناموجود امتحان کن.</li><li>گزینه ۳ را برای میانگین آزمایش کن و در پایان students.csv و app.log را بررسی کن.</li></ol><p>اگر دستور python در ترمینال شناخته نشد، مسیر نصب Python یا لانچر py را بررسی کن. نام فایل‌ها و حروف بزرگ و کوچک import باید با فایل واقعی هماهنگ باشند.</p>
<h2>۹. الگوریتم کلی و فلوچارت</h2><pre><code>START
LOAD configuration
CONFIGURE logging
REPEAT
    DISPLAY menu
    INPUT choice
    IF choice = 1
        INPUT name and score
        VALIDATE values
        LOAD existing CSV records
        GENERATE next ID
        SAVE updated records
    ELSE IF choice = 2
        INPUT ID
        SEARCH records
        DISPLAY result
    ELSE IF choice = 3
        LOAD records
        IF records exist
            CALCULATE average
        ELSE
            DISPLAY no records
    ELSE IF choice = 4
        LOG exit
        STOP LOOP
    ELSE
        DISPLAY invalid choice
UNTIL exit
END</code></pre><div class="flowchart"><div class="flow-node">START: configure logging</div><div class="flow-arrow">↓</div><div class="flow-node">Show menu and read choice</div><div class="flow-arrow">↓</div><div class="flow-node flow-decision">Which option?</div><div class="flow-arrow">1 → Validate and save student</div><div class="flow-arrow">2 → Search and display</div><div class="flow-arrow">3 → Calculate average</div><div class="flow-arrow">4 → Log and exit</div><div class="flow-arrow">Other → Show invalid option</div><div class="flow-node">Repeat unless exit → END</div></div>
<h2>۱۰. پروژه را حرفه‌ای‌تر کن: ویژگی‌های توسعه</h2><ul><li>گزینه ۵ برای نمایش همه دانشجویان اضافه کن.</li><li>گزینه ۶ برای جست‌وجو بر اساس بخشی از نام بساز.</li><li>گزینه ۷ برای محاسبه بالاترین و پایین‌ترین نمره بساز.</li><li>برای شناسه تکراری هنگام واردکردن داده از فایل خراب، اعتبارسنجی اضافه کن.</li><li>فایل CSV خراب یا دارای ستون ناقص را با پیام روشن مدیریت کن.</li><li>تنظیمات JSON را بخوان و زبان منو را بر اساس آن تغییر بده.</li><li>برای هر عملیات مهم، رویداد مناسب در log ثبت کن؛ اما داده خصوصی را log نکن.</li><li>برای تست، فایل داده آزمایشی جدا بساز تا اطلاعات واقعی از بین نرود.</li></ul>
<h2>۱۱. پروژه دوم: ساخت گزارش JSON از داده‌های CSV</h2><pre><code>import csv
import json
from pathlib import Path

csv_path = Path("students.csv")
json_path = Path("students_report.json")

def export_report():
    if not csv_path.is_file():
        print("Student CSV file does not exist.")
        return

    students = []
    with csv_path.open("r", encoding="utf-8", newline="") as file:
        reader = csv.DictReader(file)
        for row_number, row in enumerate(reader, start=2):
            try:
                student = {
                    "id": int(row["id"]),
                    "name": row["name"].strip(),
                    "score": float(row["score"])
                }
                if not student["name"] or not 0 <= student["score"] <= 100:
                    raise ValueError("Invalid name or score.")
                students.append(student)
            except (ValueError, KeyError) as error:
                print(f"Row {row_number} skipped:", error)

    report = {
        "record_count": len(students),
        "average_score": (
            round(sum(item["score"] for item in students) / len(students), 2)
            if students else None
        ),
        "students": students
    }

    with json_path.open("w", encoding="utf-8") as file:
        json.dump(report, file, ensure_ascii=False, indent=4)

    print("JSON report created:", json_path)

export_report()</code></pre><p>این پروژه CSV را می‌خواند، هر ردیف را به نوع مناسب تبدیل می‌کند، داده‌های نامعتبر را با شماره ردیف گزارش می‌دهد و خلاصه‌ای شامل تعداد رکوردها، میانگین و فهرست دانشجویان را در JSON ذخیره می‌کند. اگر فهرست خالی باشد، میانگین None می‌شود تا تقسیم بر صفر رخ ندهد. فایل CSV اصلی فقط خوانده می‌شود و تغییر نمی‌کند. خروجی JSON را باز کن و ساختار تو در توی آن را بررسی کن.</p>
<h2>۱۲. تمرین‌های ارزیابی پروژه</h2><ol><li>بدون نگاه‌کردن به نمونه، تابع validate_name را دوباره بنویس.</li><li>یک ورودی نمره غیرعددی وارد کن و مسیر خطا را توضیح بده.</li><li>سه دانشجو اضافه کن و شناسه‌های تولیدشده را بررسی کن.</li><li>یک شناسه موجود و یک شناسه ناموجود را جست‌وجو کن.</li><li>میانگین را دستی حساب و با خروجی برنامه مقایسه کن.</li><li>برنامه را ببند و دوباره اجرا کن؛ آیا داده‌ها باقی مانده‌اند؟ چرا؟</li><li>یک ردیف ناقص در فایل CSV آزمایشی بساز و خطای آن را مدیریت کن.</li><li>گزینه نمایش همه دانشجویان را بدون تکرار منطق ذخیره‌سازی اضافه کن.</li><li>برای تابع‌ها docstring بنویس و هر فایل را از نظر مسئولیت بررسی کن.</li><li>یک نمودار جریان تازه برای گزینه ثبت دانشجو رسم کن.</li></ol>
<h2>۱۳. معیار ارزیابی و جمع‌بندی</h2><p>برای سنجش پروژه از ۱۰۰ امتیاز استفاده کن: ساختار چندفایلی و جداسازی مسئولیت‌ها ۲۰، اعتبارسنجی و مدیریت خطا ۲۰، ذخیره و بازیابی CSV ۲۰، منو و عملیات درست ۲۰، گزارش‌گیری و توضیحات کد ۱۰، آزمون دستی و مستندسازی ۱۰. حداقل ۷۰ امتیاز برای قبولی در این پروژه لازم است.</p><p>این پروژه نشان می‌دهد چطور چند مفهوم مستقل Python در یک برنامه واقعی به هم وصل می‌شوند. گام بعدی در مسیر یادگیری، تست‌نویسی خودکار، کلاس‌ها و طراحی شیءگرا برای توسعه نسخه بزرگ‌تر خواهد بود. هنوز لازم نیست سراغ چارچوب‌های پیچیده بروی؛ ابتدا همین پروژه را کامل بفهم و خودت توسعه بده.</p>
`,quiz:[['چرا پروژه را به چند فایل تقسیم می‌کنیم؟',['برای جداسازی مسئولیت‌ها و نگهداری آسان‌تر','برای اینکه Python اجرا نشود','برای حذف توابع'],0],['کدام فایل مسئول خواندن و نوشتن CSV است؟',['storage.py','main.py فقط','config.json'],0],['چرا پیش از میانگین فهرست را بررسی می‌کنیم؟',['برای جلوگیری از تقسیم بر صفر','برای تغییر شناسه','برای ساخت پوشه'],0],['__name__ == "__main__" چه کاربردی دارد؟',['اجرای نقطه ورود هنگام اجرای مستقیم فایل','خواندن CSV','تعریف متغیر محیطی'],0],['CSV برای چندکاربر هم‌زمان با تراکنش‌ها بهترین انتخاب است؟',['خیر؛ برای آن پایگاه داده مناسب‌تر است','بله، همیشه','فقط در فایل خالی'],0]]}
};
const previous=window.openLesson;
window.openLesson=function(number){
 const lesson=lessons[number];
 if(!lesson)return previous(number);
 if(number>state.unlocked){toast('ابتدا درس‌های قبلی را تکمیل کن.');return;}
 showPage('lesson');
 const quiz=lesson.quiz.map((q,i)=>'<div class="quiz-question"><b>'+(i+1)+'. '+q[0]+'</b>'+q[1].map((v,j)=>'<label><input type="radio" name="q'+(i+1)+'" value="'+j+'"> '+v+'</label>').join('')+'</div>').join('');
 $('#lessonContent').innerHTML='<section class="lesson-reading"><span class="eyebrow">بخش داده‌ها و پروژه یکپارچه · درس '+fa(number)+'</span><h1>'+lesson.title+'</h1><p class="lesson-lead">'+lesson.lead+'</p><div class="info-box"><b>روش مطالعه:</b> مثال‌ها را فقط نخوان؛ خودت تایپ و اجرا کن. پس از هر بخش، خروجی را پیش‌بینی کن و دلیل آن را با زبان خودت توضیح بده. دو پروژه را در پوشه جدا اجرا کن. زمان پیشنهادی هر درس: ۹۰ تا ۱۲۰ دقیقه.</div>'+lesson.sections+'<div class="quiz-box"><h2>آزمون پایان درس</h2><p>هر پرسش ۲۰ امتیاز دارد؛ برای قبولی حداقل ۸۰ از ۱۰۰ لازم است.</p><form>'+quiz+'<button type="button" class="primary-button" id="submitDetailedQuiz">بررسی پاسخ‌ها</button><div id="detailedQuizResult" aria-live="polite"></div></form></div><div class="lesson-completion"><h2>تکمیل درس</h2><p>مثال‌ها را اجرا و دو پروژه را خودت پیاده‌سازی کن. آزمون باید حداقل ۸۰ امتیاز داشته باشد.</p><button class="primary-button" id="completeDetailedLesson" disabled>تکمیل درس و بازکردن درس بعدی</button></div></section>';
 let passed=false;
 $('#submitDetailedQuiz').onclick=async()=>{
  let score=0,answered=0;
  lesson.quiz.forEach((q,i)=>{const selected=document.querySelector('input[name="q'+(i+1)+'"]:checked');if(selected){answered++;if(Number(selected.value)===q[2])score+=20;}});
  if(answered!==5){$('#detailedQuizResult').textContent='لطفاً به هر پنج پرسش پاسخ بده.';passed=false;$('#completeDetailedLesson').disabled=true;return;}
  passed=score>= 80;$('#detailedQuizResult').textContent='نمره: '+score+' از ۱۰۰. '+(passed?'آزمون را قبول شدی.':'درس را مرور کن و دوباره تلاش کن.');
  if(backendOnline&&backendStudentId){try{await apiRequest('/api/students/'+backendStudentId+'/quiz',{method:'POST',body:JSON.stringify({lesson_id:number,score})});}catch(e){toast('نمره بررسی شد؛ ذخیره در پایگاه داده انجام نشد.');}}
  $('#completeDetailedLesson').disabled=!passed;
 };
 $('#completeDetailedLesson').onclick=()=>{if(!passed)return;if(!state.done.includes(number))state.done.push(number);state.unlocked=Math.max(state.unlocked,Math.min(TOTAL_LESSONS,number+1));save();renderLessons();toast('درس '+fa(number)+' تکمیل شد.');showPage('courses');};
};
})();