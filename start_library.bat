@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if not errorlevel 1 (
    set "PYTHON=py"
) else (
    where python >nul 2>nul
    if errorlevel 1 (
        echo Python was not found. Install Python 3 or add it to PATH.
        pause
        exit /b 1
    )
    set "PYTHON=python"
)

echo Starting the offline Python learning library...
echo Open: http://127.0.0.1:8080
echo The browser will open after the local server starts...
start "" /B cmd /c "timeout /t 2 /nobreak >nul & start http://127.0.0.1:8080"
%PYTHON% serve_library.py
pause
