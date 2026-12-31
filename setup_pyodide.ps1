$ErrorActionPreference = "Stop"
$Version = "314.0.8"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$Target = Join-Path $ProjectRoot "assets\pyodide"
$Temp = Join-Path $env:TEMP ("pyodide-core-" + $Version)
$Archive = Join-Path $env:TEMP ("pyodide-core-" + $Version + ".tar.bz2")
$Download = "https://github.com/pyodide/pyodide/releases/download/$Version/pyodide-core-$Version.tar.bz2"
$ExpectedSize = 6759200
$ExpectedSha256 = "ff3e5f9d9bc8e98ff30b99515535fc24d375994f47a978c61975d653e162ca37"

Write-Host "دریافت موتور پایتون آفلاین (Pyodide $Version)..." -ForegroundColor Cyan
Write-Host "حجم بسته هسته حدود ۶٫۴۵ مگابایت است؛ بسته کامل ۳۲۱ مگابایتی دریافت نمی‌شود." -ForegroundColor Yellow
Write-Host "بسته‌های علمی بزرگ مانند NumPy و Pandas در این مرحله دانلود نمی‌شوند." -ForegroundColor Yellow
Invoke-WebRequest -Uri $Download -OutFile $Archive

if ((Get-Item $Archive).Length -ne $ExpectedSize) {
  Remove-Item $Archive -Force -ErrorAction SilentlyContinue
  throw "اندازه فایل دریافت‌شده با بسته رسمی مطابقت ندارد؛ دانلود را دوباره بررسی کن."
}
$ActualSha256 = (Get-FileHash -Path $Archive -Algorithm SHA256).Hash.ToLowerInvariant()
if ($ActualSha256 -ne $ExpectedSha256) {
  Remove-Item $Archive -Force -ErrorAction SilentlyContinue
  throw "بررسی صحت فایل Pyodide ناموفق بود؛ فایل دریافت‌شده معتبر نیست."
}

if (Test-Path $Temp) { Remove-Item $Temp -Recurse -Force }
New-Item -ItemType Directory -Path $Temp | Out-Null
tar.exe -xjf $Archive -C $Temp
if ($LASTEXITCODE -ne 0) { throw "استخراج بسته Pyodide ناموفق بود." }

$Required = @("pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json")
$FoundFiles = @{}
foreach ($Name in $Required) {
  $Found = Get-ChildItem -Path $Temp -Filter $Name -Recurse | Select-Object -First 1
  if (-not $Found) { throw "فایل ضروری در بسته رسمی پیدا نشد: $Name" }
  $FoundFiles[$Name] = $Found.FullName
}

New-Item -ItemType Directory -Force -Path $Target | Out-Null
foreach ($Name in $Required) {
  Copy-Item $FoundFiles[$Name] (Join-Path $Target $Name) -Force
}
Write-Host ""
Write-Host "آماده شد. فایل‌های موتور در assets\pyodide ذخیره شدند." -ForegroundColor Green
Write-Host "حالا start_library.bat را اجرا کن و کتابخانه را در مرورگر باز کن." -ForegroundColor Green
