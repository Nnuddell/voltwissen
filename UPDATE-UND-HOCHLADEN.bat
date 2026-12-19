@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ==============================================
echo   VoltWissen - Pruefen, Bauen und Hochladen
echo ==============================================
echo.

echo [1/4] Pruefe Lernpakete und Tests...
call npm test
if errorlevel 1 (
  echo.
  echo FEHLER: Tests oder Lernpakete sind nicht gueltig. Upload abgebrochen.
  pause
  exit /b 1
)

echo.
echo [2/4] Baue Produktions-Version (dist)...
call npm run build
if errorlevel 1 (
  echo.
  echo FEHLER: Build fehlgeschlagen. Upload abgebrochen.
  pause
  exit /b 1
)

echo.
echo [3/4] Speichere Aenderungen in Git...
git add .
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Lernmaterial aktualisiert"
  if errorlevel 1 (
    echo.
    echo FEHLER: Git-Commit fehlgeschlagen.
    pause
    exit /b 1
  )
) else (
  echo Keine neuen Aenderungen zum Speichern.
)

echo.
echo [4/4] Lade Aenderungen zu GitHub hoch...
git remote get-url origin >nul 2>&1
if errorlevel 1 (
  echo.
  echo HINWEIS: Es ist noch kein GitHub-Repository verbunden ("origin" fehlt).
  echo Bitte folge zuerst Weg B in ANLEITUNG-HANDY.md oder schick mir den GitHub-Link im Chat.
  echo Dein fertiger Ordner "dist" ist aber bereits aktuell fuer Netlify Drop!
  pause
  exit /b 0
)

git push
if errorlevel 1 (
  echo.
  echo FEHLER beim Hochladen (git push). Pruefe Internetverbindung und Anmeldung.
  pause
  exit /b 1
)

echo.
echo FERTIG! GitHub Pages aktualisiert deine App automatisch in ca. 1 Minute.
pause
