@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1
set "PYTHONUTF8=1"
if not exist ".venv\Scripts\python.exe" (
    call "%~dp0start-both.cmd" --check --no-browser
    if errorlevel 1 exit /b 1
)
if "%~1"=="" (
    ".venv\Scripts\python.exe" -B wechat_admin.py configure
    if errorlevel 1 goto failed
    pause
    exit /b 0
)
".venv\Scripts\python.exe" -B wechat_admin.py %*
exit /b %errorlevel%
:failed
pause
exit /b 1
