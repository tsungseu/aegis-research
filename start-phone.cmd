@echo off
setlocal
title Aegis Research - private LAN
echo Guest quotes only. Sign-in requires HTTPS. Use this temporary key on a trusted private network only.
call "%~dp0start-mini.cmd" --lan --port 8767 %*
if errorlevel 1 pause
exit /b %errorlevel%
