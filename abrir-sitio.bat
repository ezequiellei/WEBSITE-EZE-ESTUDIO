@echo off
cd /d "%~dp0"
title EZE ESTUDIO - sitio local
echo Cerrando servidores viejos en el puerto 8000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8000" ^| findstr "LISTENING"') do taskkill /F /PID %%a >nul 2>&1
timeout /t 1 /nobreak >nul
python servidor.py
if errorlevel 1 py servidor.py
pause
