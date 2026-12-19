# VoltWissen – Offline Elektrotechnik Lern- & Wissens-App (PWA)

Eine **100 % offline-fähige Mobile-First Progressive Web App (PWA)** für die Elektrotechnik-Ausbildung (Grundlagen bis Praxis / Gesellenprüfung) – nutzbar auf **Android**, **iPhone (iOS)** und am PC ohne Backend und ohne App-Store.

## Funktionen

- **Wissens-Lexikon (11 Kategorien, 40 Artikel):** Grundlagen, Schaltungen & Netzwerke, Bauelemente & Felder, Wechselstrom & Drehstrom, Schutzmaßnahmen & Sicherheit (DIN VDE 0100), Messtechnik & Praxis, Steuerungstechnik & SPS, Motoren & Antriebstechnik, Gebäudeinstallation & Normen, Energie / PV / Wallbox & Beleuchtung sowie Elektronik & Fehlersuche.
- **Interaktive Zeichen & Symbole:** 24 DIN EN 60617 Schaltzeichen und 56 Formelzeichen & Einheiten zum Antippen (inkl. Lernmodus „Zum Lernen abdecken“) sowie antippebare Zeichen-Hilfe direkt unter jeder Formel im Artikel.
- **100 % Offline:** Alle Skripte, Styles, Icons, 18 Inline-SVG-Schaltbilder & Grafiken sowie **lokal gebündelten KaTeX-Schriften** werden über den Service Worker gecacht.
- **Offline-Volltextsuche:** Blitzschnelle Suche mit Umlaut-Erkennung (`größe` ↔ `groesse`, `µ` ↔ `u`, `Ω` ↔ `ohm`) und Kategorie-/Lesezeichen-Filter.
- **Quiz- & Rechentrainer:**
  - **163 Multiple-Choice-Prüfungsfragen** mit sofortiger Erklärung & Link zum passenden Artikel
  - **34 dynamische Rechenaufgaben-Generatoren** mit immer neuen Zahlenwerten, Formel-Hinweis und **Schritt-für-Schritt-Lösungsweg**
  - **Fehler-Training:** gezielt falsch beantwortete Fragen wiederholen
- **Einfach erweiterbar (Content-Packs):** Neue `.json`-Lernpakete in `src/content/packs/` werden automatisch geladen – oder direkt auf dem Handy importiert bzw. im eingebauten Editor erstellt. Details siehe [CONTENT_ANLEITUNG.md](CONTENT_ANLEITUNG.md).
- **Datensicherung:** Lernstand und eigene Pakete werden lokal in `IndexedDB` (mit `localStorage`-Fallback) gespeichert und lassen sich jederzeit als JSON exportieren & wiederherstellen.

## Lokale Entwicklung & Tests

```bash
npm install
npm run dev       # Lokaler Entwicklungsserver
npm test          # Unit-Tests + Validierung aller Content-Packs & KaTeX-Formeln
npm run build     # TypeScript-Check + Produktions-Build (dist/)
npm run preview   # Produktions-Build lokal testen
```

## Kostenlos per HTTPS hosten (z. B. GitHub Pages)

Ein fertiger Workflow liegt unter `.github/workflows/deploy-pages.yml`:

1. Projekt in ein GitHub-Repository pushen (`main`-Branch).
2. In GitHub unter **Settings → Pages → Build and deployment** als Quelle **GitHub Actions** wählen.
3. Nach dem automatischen Build ist die App unter `https://<dein-name>.github.io/<repo-name>/` erreichbar (relative Pfade `base: './'` sind bereits konfiguriert).

Alternativ lässt sich der Ordner `dist/` nach `npm run build` auch per Drag & Drop bei Netlify Drop hochladen.

## Auf dem Handy installieren (danach offline nutzbar)

- **Android (Chrome):** URL über HTTPS öffnen → Menü (⋮) → **„App installieren“** / „Zum Startbildschirm hinzufügen“.
- **iPhone (Safari):** URL über HTTPS öffnen → Teilen-Symbol → **„Zum Home-Bildschirm“**.

Nach dem ersten Laden sind alle Artikel, Formeln, Diagramme und Quiz-Aufgaben komplett im Flugmodus verfügbar.
