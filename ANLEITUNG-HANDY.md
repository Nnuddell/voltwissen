# Schritt-für-Schritt-Anleitung: VoltWissen aufs Handy bringen

Damit deine App **VoltWissen** auf Android und iPhone offline funktioniert, muss sie **einmalig über HTTPS** geöffnet und auf dem Startbildschirm gespeichert werden.

---

## Was bereits fertig für dich erledigt wurde

- Die komplette App ist getestet (`npm test`: alle 18 Tests bestanden) und fertig gebaut (`dist/`-Ordner).
- Das lokale **Git-Repository** ist angelegt (`main`-Branch) und der erste Commit ist gespeichert.
- Der automatische **GitHub-Pages-Workflow** (`.github/workflows/deploy-pages.yml`) ist fertig eingerichtet.
- Praktische Doppelklick-Dateien liegen im Projektordner bereit:
  - **`START-LOKAL.bat`** — startet die fertige App lokal am PC.
  - **`UPDATE-UND-HOCHLADEN.bat`** — prüft neue Inhalte, baut neu und lädt Änderungen zu GitHub hoch.

---

## Teil 1 (Optional): App sofort am PC ausprobieren

1. Öffne deinen Projektordner im Windows-Explorer.
2. Mache einen Doppelklick auf **`START-LOKAL.bat`**.
3. Dein Browser öffnet automatisch `http://localhost:4173` mit der fertigen App.
   *(Zum Beenden einfach das schwarze Fenster schließen.)*

---

## Teil 2: App kostenlos ins Internet (HTTPS) bringen

Wähle **einen** der beiden Wege:

### Weg A – Am schnellsten (ca. 1 Minute, ohne GitHub & ohne Befehle): Netlify Drop

1. Öffne im Browser: **https://app.netlify.com/drop**
   *(Tipp: Ein kostenloses Konto anlegen, damit dein Link dauerhaft erhalten bleibt und nicht abläuft.)*
2. Öffne deinen Projektordner im Windows-Explorer:
   `C:\Users\Jannik Haupt\Documents\antigravity\Elektrotechnik Lern und Wissens App`
3. Ziehe den bereits fertigen Ordner **`dist`** per Drag & Drop auf das Upload-Feld im Browser.
4. Nach wenigen Sekunden zeigt dir Netlify deinen persönlichen **`https://....netlify.app`**-Link an.

> **Später aktualisieren (Weg A):** Nach neuem Lernmaterial `UPDATE-UND-HOCHLADEN.bat` ausführen (baut `dist` neu) und den Ordner `dist` in Netlify erneut hochladen.

---

### Weg B – Dauerhaft & optimal für spätere Erweiterungen (Empfohlen): GitHub Pages

1. Öffne **https://github.com/new** (mit deinem GitHub-Konto anmelden).
2. Lege ein neues Repository an:
   - **Repository name:** `voltwissen`
   - **Visibility:** `Public` *(notwendig für kostenlose GitHub Pages)*
   - **Wichtig:** **Keinen** Haken bei *README*, *.gitignore* oder *license* setzen (ist lokal schon alles fertig!).
   - Klicke auf **Create repository**.
3. Verbinde deinen Ordner mit GitHub:
   - **Einfachste Option:** Kopiere die URL des neuen Repositorys (z. B. `https://github.com/Nnuddell/voltwissen.git`) und schicke sie mir einfach hier im Chat — dann verbinde und pushe ich es direkt für dich!
   - **Oder selbst in PowerShell** (im Projektordner; passe `Nnuddell` an, falls dein GitHub-Name anders ist):
     ```powershell
     git remote add origin https://github.com/Nnuddell/voltwissen.git
     git push -u origin main
     ```
     *(Windows öffnet dabei automatisch ein GitHub-Anmeldefenster.)*
4. Auf GitHub im neuen Repository:
   - Klicke oben auf **Settings** → links auf **Pages**.
   - Stelle unter **Build and deployment → Source** auf **GitHub Actions** um.
5. Klicke oben auf den Tab **Actions** und warte ca. **1 Minute**, bis der grüne Haken erscheint.
6. Deine dauerhafte App-Adresse lautet:
   `https://nnuddell.github.io/voltwissen/` *(mit deinem GitHub-Benutzernamen in Kleinbuchstaben)*.

> **Später aktualisieren (Weg B):** Nach neuem Lernmaterial einfach Doppelklick auf **`UPDATE-UND-HOCHLADEN.bat`** — oder mich im Chat bitten. GitHub Pages veröffentlicht die neue Version automatisch.

---

## Teil 3: App auf deinem Handy installieren (100 % offline)

Öffne deinen HTTPS-Link (aus Weg A oder B) auf dem Handy:

### Android (Chrome)
1. Link in **Chrome** öffnen und kurz warten, bis oben **„Offline bereit“** erscheint.
2. Oben rechts auf das Menü (**⋮**) tippen.
3. **„App installieren“** (oder *„Zum Startbildschirm hinzufügen“*) wählen und bestätigen.

### iPhone (Safari — wichtig: Safari nutzen, nicht Chrome!)
1. Link in **Safari** öffnen und kurz warten, bis oben **„Offline bereit“** erscheint.
2. Unten auf das **Teilen-Symbol** (Quadrat mit Pfeil nach oben) tippen.
3. Nach unten scrollen und **„Zum Home-Bildschirm“** antippen → oben rechts **„Hinzufügen“**.

---

## Teil 4: Offline-Test & Backup-Tipp

1. Schalte auf deinem Handy den **Flugmodus** ein (WLAN & mobile Daten aus).
2. Öffne **VoltWissen** über das neue App-Symbol auf deinem Home-Bildschirm.
3. Teste Artikel, Formeln, Schaltbilder, Volltextsuche und Rechentrainer — alles läuft komplett ohne Internet!
4. **Sicherungstipp:** Exportiere ab und zu unter **Fortschritt → Backup exportieren (JSON)** deinen Lernstand und deine eigenen Inhalte.

---

## Wie du später ganz einfach Lernmaterial erweiterst

- **Unterwegs direkt am Handy:** Unter *Wissen → Eigener Inhalt* eigene Artikel/Quizfragen anlegen oder unter *Fortschritt → Paket importieren (.json)* fertige Pakete laden.
- **Am PC / gemeinsam mit mir:** Neue `.json`-Dateien in `src/content/packs/` anlegen (siehe `CONTENT_ANLEITUNG.md`) und danach **`UPDATE-UND-HOCHLADEN.bat`** per Doppelklick starten.
