$ErrorActionPreference = "Stop"
$Version = "314.0.8"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$Target = Join-Path $ProjectRoot "assets\pyodide"
$Temp = Join-Path $env:TEMP ("pyodide-core-" + $Version)
$Archive = Join-Path $env:TEMP ("pyodide-core-" + $Version + ".tar.bz2")
$Download = "https://github.com/pyodide/pyodide/releases/download/$Version/pyodide-core-$Version.tar.bz2"

Write-Host "دریافت موتور پایتون آفلاین (Pyodide $Version)..." -ForegroundColor Cyan
Write-Host "بسته هسته از نسخه کامل بسیار کوچک‌تر است؛ حجم دانلود را در صفحه دریافت بررسی کن. بسته‌های علمی بزرگ در این مرحله دانلود نمی‌شوند." -ForegroundColor Yellow
Invoke-WebRequest -Uri $Download -OutFile $Archive
if (Test-Path $Temp) { Remove-Item $Temp -Recurse -Force }
New-Item -ItemType Directory -Path $Temp | Out-Null
tar.exe -xjf $Archive -C $Temp
if ($LASTEXITCODE -ne 0) { throw "استخراج بسته Pyodide ناموفق بود." }
New-Item -ItemType Directory -Force -Path $Target | Out-Null
$Required = @("pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json")
foreach ($Name in $Required) {
  $Found = Get-ChildItem -Path $Temp -Filter $Name -Recurse | Select-Object -First 1
  if (-not $Found) { throw "فایل ضروری پیدا نشد: $Name" }
  Copy-Item $Found.FullName (Join-Path $Target $Name) -Force
}
Write-Host ""
Write-Host "آماده شد. فایل‌های موتور در assets\pyodide ذخیره شدند." -ForegroundColor Green
Write-Host "حالا start_library.bat را اجرا کن و کتابخانه را در مرورگر باز کن." -ForegroundColor Green
