@echo off
chcp 65001 >nul
title Attendance - Offline
cd /d "%~dp0"

echo ==========================================
echo    سيستم حاضري ديجيتالي کارمندان
echo ==========================================
echo.
python --version
if errorlevel 1 (
    echo Python در PATH پيدا نشد. ابتدا Python را نصب کن.
    pause
    exit /b 1
)

echo.
echo برنامه در حال اجرا است...
python attendance_app.py

if errorlevel 1 (
    echo.
    echo برنامه با خطا متوقف شد. متن خطا را بررسي کن.
)
pause
