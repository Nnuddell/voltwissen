@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==============================================
echo   VoltWissen - Lokale Vorschau (PWA)
echo ==============================================
echo.

if not exist "dist\index.html" (
  echo Baue die App zuerst einmalig...
  call npm run build
  if errorlevel 1 (
    echo.
    echo Fehler beim Bauen der App.
    pause
    exit /b 1
  )
)

echo Oeffne http://localhost:4173 im Browser...
echo Zum Beenden einfach dieses Fenster schliessen (oder Strg+C).
echo.
start "" "http://localhost:4173"
call npm run preview -- --port 4173
pause
