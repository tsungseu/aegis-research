@echo off
setlocal
title Aegis Research - private LAN
echo For a trusted private network only. LAN debugging uses plain HTTP and a temporary pairing key.
call "%~dp0start-mini.cmd" --lan --port 8767 %*
if errorlevel 1 pause
exit /b %errorlevel%
