@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "NURAI_MODEL=GANTI_NAMA_MODEL_LOKAL"
if "%NURAI_MODEL%"=="GANTI_NAMA_MODEL_LOKAL" (
  echo Isi nama model lokal dari ollama list di jadwal.cmd terlebih dahulu.
  exit /b 2
)
node "%~dp0malam.mjs" --ollama
exit /b %errorlevel%
