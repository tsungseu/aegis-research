@echo off
setlocal
title Aegis Research - Shared paper account
set "AEGIS_PAIR_MODE=1"
call "%~dp0start-mini.cmd" %*
exit /b %errorlevel%
