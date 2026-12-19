# Lernmaterial erweitern (`CONTENT_ANLEITUNG.md`)

VoltWissen nutzt eine **modulare Content-Pack-Architektur**. Du kannst neues Lernmaterial jederzeit auf **zwei einfache Arten** ergänzen:

1. **Direkt im Projekt als `.json`-Datei** (ideal am PC oder gemeinsam mit mir)
2. **Direkt in der App** (auch offline auf dem Handy – per Import oder eingebautem Editor)

---

## Methode 1: Neue `.json`-Datei im Projekt anlegen

Lege einfach eine neue Datei im Ordner **`src/content/packs/`** an (z. B. `07-steuerungstechnik.json`).

- **Kein Code nötig:** Vite erkennt neue `.json`-Dateien automatisch über `import.meta.glob`.
- **Automatische Prüfung:** Führe danach `npm test` aus. Der Test prüft automatisch:
  - gültiges JSON-Schema & Pflichtfelder
  - keine doppelten IDs über alle Pakete hinweg
  - gültige Verweise (`categoryId`, `articleId`, `diagramId`)
  - fehlerfreie KaTeX-Formeln (`latex`)
  - alle Rechenaufgaben (`calcTemplates`) mit 20 Durchläufen auf endliche Werte & aufgelöste `{{Platzhalter}}`

> **Wichtig bei LaTeX in JSON:** Jeder Backslash muss doppelt geschrieben werden, z. B. `"\\frac{U}{I}"` statt `"\frac{U}{I}"`.

### Minimalvorlage für ein komplettes Lernpaket

```json
{
  "packId": "07-steuerungstechnik",
  "title": "Steuerungstechnik & SPS",
  "description": "Logikgatter, Schützschaltungen und Grundlagen der SPS.",
  "version": "1.0.0",
  "author": "Dein Name",
  "categories": [
    {
      "id": "steuerungstechnik",
      "title": "Steuerungstechnik & SPS",
      "shortTitle": "Steuerung / SPS",
      "description": "UND/ODER-Logik, Selbsthaltung, Zeitrelais & SPS-Grundlagen.",
      "icon": "lightbulb",
      "color": "indigo",
      "order": 7
    }
  ],
  "articles": [
    {
      "id": "logikgatter-grundlagen",
      "categoryId": "steuerungstechnik",
      "title": "Logikgatter: UND, ODER & NICHT",
      "subtitle": "Wahrheitstabellen und Schaltungsäquivalente",
      "difficulty": "basis",
      "readTimeMinutes": 4,
      "tags": ["Logik", "UND", "ODER", "NICHT", "SPS"],
      "keyTakeaway": "UND entspricht einer Reihenschaltung von Schließern, ODER einer Parallelschaltung.",
      "summary": "Kurze Übersicht über die drei logischen Grundverknüpfungen.",
      "sections": [
        {
          "heading": "Grundverknüpfungen",
          "paragraphs": ["Jede digitale Steuerung baut auf UND, ODER und NICHT auf."],
          "bullets": [
            "UND (AND): Ausgang 1 nur wenn alle Eingänge 1 sind.",
            "ODER (OR): Ausgang 1 sobald mindestens ein Eingang 1 ist."
          ],
          "formulas": [
            {
              "label": "Schaltalgebra",
              "latex": "Q = I_1 \\land I_2"
            }
          ],
          "table": {
            "caption": "Wahrheitstabelle UND",
            "headers": ["I1", "I2", "Q"],
            "rows": [
              ["0", "0", "0"],
              ["0", "1", "0"],
              ["1", "0", "0"],
              ["1", "1", "1"]
            ]
          },
          "callout": {
            "variant": "tip",
            "title": "Merkhilfe",
            "body": "Schließer in Reihe = UND, Schließer parallel = ODER."
          }
        }
      ]
    }
  ],
  "quizQuestions": [
    {
      "id": "q-st-01",
      "categoryId": "steuerungstechnik",
      "articleId": "logikgatter-grundlagen",
      "difficulty": "basis",
      "question": "Welche Schaltung entspricht einem logischen UND-Gatter?",
      "options": [
        "Zwei Schließer parallel",
        "Zwei Schließer in Reihe",
        "Ein einzelner Öffner",
        "Ein Zeitrelais"
      ],
      "correctIndex": 1,
      "explanation": "Nur wenn beide in Reihe geschalteten Schließer betätigt sind, fließt Strom."
    }
  ],
  "calcTemplates": [
    {
      "id": "calc-beispiel-leistung",
      "categoryId": "steuerungstechnik",
      "articleId": "logikgatter-grundlagen",
      "difficulty": "basis",
      "title": "Spulenleistung berechnen",
      "prompt": "Eine Schützspule zieht an U = {{U}} V einen Strom von I = {{I_mA}} mA. Berechne die Leistung P in Watt.",
      "hintLatex": "P = U \\cdot I",
      "unit": "W",
      "variables": {
        "U": { "pick": [12, 24] },
        "I_mA": { "min": 50, "max": 300, "step": 25 }
      },
      "derived": {
        "I_A": "I_mA / 1000"
      },
      "constraints": ["I_A > 0"],
      "answerExpression": "U * I_A",
      "answerDecimals": 2,
      "steps": [
        { "label": "Umrechnen", "text": "I = {{I_mA}} mA = {{I_A:3}} A" },
        { "label": "Rechnung", "latex": "P = {{U}}\\,\\text{V} \\cdot {{I_A:3}}\\,\\text{A} = {{answer:2}}\\,\\text{W}" }
      ]
    }
  ]
}
```

### Erlaubte Werte für Kategorien, Schwierigkeit & Diagramme

- **`icon`:** `zap`, `git-branch`, `cpu`, `activity`, `shield-check`, `gauge`, `book-open`, `wrench`, `lightbulb`
- **`color`:** `amber`, `sky`, `emerald`, `violet`, `rose`, `cyan`, `indigo`, `orange`
- **`difficulty`:** `basis`, `fortgeschritten`, `pruefung`
- **`callout.variant`:** `info`, `warning`, `exam`, `tip`
- **`diagramId` (optional):** `uri-triangle`, `series-circuit`, `parallel-circuit`, `led-resistor`, `rc-charge-curve`, `sine-wave`, `power-triangle`, `star-delta`, `five-safety-rules`, `tn-cs-network`, `multimeter-measurement`, `circuit-symbols`

### Hinweise zu `calcTemplates` (Rechenaufgaben)

- **`variables`:** Entweder eine feste Auswahl (`"pick": [12, 24, 48]`) oder ein Bereich (`"min": 10, "max": 100, "step": 5`).
- **`derived`:** Optionale Zwischenwerte, die in Reihenfolge berechnet werden (erlaubte Funktionen: `sqrt`, `abs`, `round`, `floor`, `ceil`, `min`, `max`, `sin`, `cos`, `tan`, `acos`, `atan`; Konstanten: `pi`, `e`; Operatoren: `+ - * / ^`).
- **`constraints`:** Optionale Bedingungen (`<`, `<=`, `>`, `>=`, `==`, `!=`), z. B. `"P_V < P_zu * 0.45"`.
- **Platzhalter:** `{{var}}` nutzt automatisch deutsches Komma; `{{var:2}}` rundet auf maximal 2 Nachkommastellen; `{{answer:1}}` steht für das berechnete Ergebnis.

---

## Methode 2: Direkt in der App erweitern (auch offline am Handy)

- **Pakete importieren:** Unter **Fortschritt → Lernmaterial & Pakete verwalten → Paket importieren (.json)** kannst du jede gültige Lernpaket-Datei sofort laden (auch ohne die App neu zu bauen).
- **Eigene Artikel, Fragen & Kategorien:** Über **Wissen → Eigener Inhalt** bzw. **Fortschritt → Eigene Inhalte** legst du unterwegs neue Notizen/Artikel (mit Live-LaTeX-Vorschau) und Quizfragen an.
- **Exportieren & ins Projekt übernehmen:** Mit **„Als Lernpaket (.json) exportieren“** speicherst du deine eigenen Inhalte als `.json`-Datei und kannst sie bei Bedarf einfach an Freunde schicken oder direkt in `src/content/packs/` ablegen.
