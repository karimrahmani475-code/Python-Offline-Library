@echo off
cd /d "%~dp0"
echo Starting the offline Python learning library...
echo Open: http://127.0.0.1:8080
start "" http://127.0.0.1:8080
py -m http.server 8080 --bind 127.0.0.1
pause
