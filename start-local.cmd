@echo off
setlocal
cd /d "%~dp0" || exit /b 1
call "%~dp0start-both.cmd" --local %*
set "AEGIS_EXIT=%errorlevel%"
if not "%AEGIS_EXIT%"=="0" if "%~1"=="" pause
exit /b %AEGIS_EXIT%
