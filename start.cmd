@echo off
setlocal
title Aegis Research
echo Aegis Research - local research workspace
cd /d "%~dp0" || exit /b 1
set "PYTHONUTF8=1"
set "CMQ_PY=%CD%\.venv\Scripts\python.exe"
set "CMQ_PY311=%USERPROFILE%\.local\bin\python3.11.exe"
if exist "%APPDATA%\uv\python\cpython-3.11-windows-x86_64-none\python.exe" set "CMQ_PY311=%APPDATA%\uv\python\cpython-3.11-windows-x86_64-none\python.exe"

for /l %%I in (1,1,3) do (
    call :prepare
    if not errorlevel 1 goto dependencies
    echo Retrying environment setup...
    powershell.exe -NoProfile -NonInteractive -Command "Start-Sleep -Seconds 1"
)
goto failed

:prepare
if not exist "%CMQ_PY%" (
    echo Creating local Python environment...
    call :create
    if errorlevel 1 exit /b 1
)
"%CMQ_PY%" -c "import sys; sys.exit(0 if sys.version_info >= (3, 11) else 1)" || exit /b 1
"%CMQ_PY%" -m pip --version >nul 2>&1 && exit /b 0
echo Installing pip into the local environment...
"%CMQ_PY%" -m ensurepip --upgrade --default-pip
exit /b %errorlevel%

:create
if exist "%CMQ_PY311%" (
    "%CMQ_PY311%" -m venv --without-pip .venv
) else (
    py -3.11 -m venv --without-pip .venv 2>nul || py -3 -m venv --without-pip .venv 2>nul || python -m venv --without-pip .venv
)
exit /b %errorlevel%

:dependencies
rem Keep the same project venv but use its short path during pip installation.
rem Some wheels use ../ paths, which do not work with an extended prefix.
for %%I in ("%CMQ_PY%") do set "CMQ_INSTALLER=%%~sI"
if not "%CMQ_INSTALLER:~134,1%"=="" if "%CMQ_PY:~1,1%"==":" (
    rem Filesystems without short names can still install Streamlit's deep templates.
    for /f "usebackq tokens=*" %%R in ("requirements.txt") do call :streamlit_wheel "%%R"
)
"%CMQ_INSTALLER%" -m pip --disable-pip-version-check install -q -r requirements.txt || goto failed
if "%~1"=="" (
    "%CMQ_PY%" -m streamlit run app.py --server.headless false
) else (
    "%CMQ_PY%" -m streamlit run app.py %*
)
if errorlevel 1 goto failed
exit /b 0

:streamlit_wheel
set "CMQ_REQ=%~1"
if /i not "%CMQ_REQ:~0,9%"=="streamlit" exit /b 0
"%CMQ_PY%" -m pip --disable-pip-version-check install -q --no-deps --prefix "\\?\%CD%\.venv" "%CMQ_REQ%"
exit /b %errorlevel%

:failed
echo Startup failed. Check Python 3.11+, the network, and the error above.
if "%~1"=="" pause
exit /b 1
