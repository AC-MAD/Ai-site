## So funktioniert die Auswertung (ohne KI)

- **PDF lesen:** lokal im Browser mit pdf.js – Dateien werden nicht hochgeladen. Gescannte PDFs ohne Textebene → Text manuell einfügen.
- **Fragen erkennen:** Marker wie „Aufgabe 1“, „Frage 2:“, „3.“ / „3)“; Punkteangaben („(10 Punkte)“) werden übernommen. Fallback: Absätze. Alles ist editierbar.
- **Themen & Häufigkeit:** Fachbegriffe (ohne Stoppwörter/Operatoren wie „erläutern“) werden normalisiert; Thema = häufigster Begriff einer Frage (manuell überschreibbar). Angezeigt wird, in wie vielen Klausuren ein Thema vorkommt.
- **Wiederkehrende Fragen:** Fragen aus verschiedenen Klausuren werden zusammengefasst, wenn sie sich stark ähneln (Jaccard ≥ 0,45) oder einen markanten Begriff teilen (in ≥ 2 Klausuren, aber in ≤ 30 % aller Fragen).
- **Drill:** Gewusst / Unsicher / Nicht gewusst → Sicherheitsstufe 0–3; Schwachstelle = Stufe < 2. Reihenfolge: häufige Fragen zuerst.
- **Simulation:** häufigste Fragen (eine pro Cluster) mit Timer, danach Selbstbewertung 0 / ½ / 1 mit eigener Musterlösung.

## Free-Tarif

Laut Preisplan: 1 Modul, bis zu 3 PDFs, vollständiger Häufigkeits-Report, 10 Drill-Fragen. Im Prototyp sind alle Funktionen freigeschaltet.

## Drittanbieter

`vendor/pdfjs/` enthält **pdf.js v4.10.38** (Mozilla, Apache License 2.0, siehe `vendor/pdfjs/LICENSE`). Der Vorbehalt „Alle Rechte vorbehalten“ gilt nur für den eigenen Code und die Inhalte von KlausurDrill.

