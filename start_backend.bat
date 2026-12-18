@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
    set "PYTHON=py"
) else (
    set "PYTHON=python"
)

if not exist ".venv\Scripts\python.exe" (
    echo Creating local Python environment...
    %PYTHON% -m venv .venv
    if errorlevel 1 (
        echo Could not create the Python environment.
        pause
        exit /b 1
    )
)

if not exist ".venv\backend-ready" (
    echo Installing backend packages for the first time...
    echo This first step needs an internet connection.
    ".venv\Scripts\python.exe" -m pip install -r backend\requirements.txt
    if errorlevel 1 (
        echo.
        echo Package installation failed. Connect to the internet and run this file again.
        pause
        exit /b 1
    )
    echo ready> ".venv\backend-ready"
)

echo.
echo Starting Python Offline Library...
echo Open http://127.0.0.1:8000 in your browser.
echo API documentation: http://127.0.0.1:8000/docs
echo Press Ctrl+C to stop the server.
".venv\Scripts\python.exe" -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
pause
