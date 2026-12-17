@echo off
rem Start Frans met Coco lokaal om te testen. Venster sluiten = server stopt.
cd /d "%~dp0"
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do set IP=%%a
set IP=%IP: =%
echo.
echo  Frans met Coco draait.
echo  Op deze computer:  http://localhost:8765
echo  Op de tablet (zelfde wifi):  http://%IP%:8765
echo.
echo  Sluit dit venster om te stoppen.
start "" http://localhost:8765
python -m http.server 8765 --bind 0.0.0.0
