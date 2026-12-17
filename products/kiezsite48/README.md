# KiezSite48 – Schnelle Websites für lokale Betriebe

KiezSite48: Kostenloser 60-Sekunden-Website-Check für lokale Betriebe und schlanke One-Page-Websites zum Festpreis – mobil, schnell und datensparsam. Prototyp, Angebot in Vorbereitung.

> **Hinweis:** Prototyp – derzeit keine Auftragsannahme · Keine Rechtsberatung.

**Live:** https://www.chouifi.com/kiezsite48/ · **App:** [app.html](https://www.chouifi.com/kiezsite48/app.html) · **Demo-Checkout:** [checkout.html](https://www.chouifi.com/kiezsite48/checkout.html)

## Funktionen

- **60-Sekunden-Website-Check** – 11 einfache Fragen am Smartphone – Ergebnis mit Punktzahl und den 3 wichtigsten Verbesserungen.
- **Audit-Karte als PDF** – Das Ergebnis als übersichtliche Karte drucken oder als PDF speichern.
- **Sofort-Vorschau** – Aus Name, Leistungen und Öffnungszeiten entsteht live eine One-Page-Vorschau – Vorlagen für Handwerk, Praxis und Gastro.
- **Klick-zum-Anrufen** – Telefonnummer oben und als großer Button – damit Kundschaft vom Handy direkt anruft.
- **Datensparsam gebaut** – Keine externen Schriften, keine Tracker; Google-Karte erst nach Klick. Impressum & Datenschutz liefert der Betrieb.
- **Ihre Dateien** – Die erzeugte Seite ist eine einzelne HTML-Datei zum Herunterladen – ohne Baukasten-Abo.

## Preise

| Tarif | Preis | Enthalten |
|---|---|---|
| **Website-Check** | 0 € kostenlos | 60-Sekunden-Check · Audit-Karte als PDF · One-Page-Vorschau · HTML-Download |
| **Starter One-Pager** | 399 € einmalig | Individuelle One-Page · Mobil-optimiert, lokale Schriften · 1 Korrekturrunde · Veröffentlichung auf Ihrer Domain |
| **Sorglos-Paket** | 19 € / Monat (optional) | Hosting & SSL · Bis zu 2 kleine Text-/Öffnungszeiten-Änderungen pro Monat · Monatlich kündbar |
| **Express + Foto-Check** | 599 € einmalig | Alles aus Starter · Aufräumen des Google-Unternehmensprofils · Zweite Seite (z. B. Leistungen oder Karriere) |

> Der Checkout (`checkout.html`) ist ein **klar gekennzeichneter Demo-Checkout**: Tarifauswahl + Demo-Erfolgsseite, **keine echte Zahlung, keine Karten- oder Personendatenfelder**. Der gewählte Demo-Tarif wird nur im localStorage gespeichert. In der Demo sind alle Funktionen freigeschaltet; mit „(geplant)“ markierte Punkte sind noch nicht umgesetzt.

## Nutzung

1. **Website prüfen** – Den 60-Sekunden-Check am Smartphone ausfüllen.
2. **Vorschau ansehen** – Daten eintragen und die One-Page live sehen.
3. **Paket wählen** – Festpreis-Paket auswählen (derzeit nur als Demo).

## Website-Check: Bewertung

11 Ja/Teilweise/Nein-Fragen mit Gewichten (HTTPS 15, mobil lesbar 15, Klick-zum-Anrufen 10, Ladezeit 10, Öffnungszeiten 10, Impressum 10, Datenschutz 10, Adresse/Anfahrt 5, Kontakt 5, Google-Profil 5, Aktualität 5 = 100). „Teilweise“ = halbe Punkte, „Weiß nicht“ wird nicht gewertet. Score = erreichte / gewertete Punkte. Bewertung: ab 85 gut, ab 60 ausbaufähig, darunter dringend. Die 3 Empfehlungen sind die Punkte mit dem größten Punktverlust.

Der Check ist eine **manuelle Selbsteinschätzung** – es wird keine fremde Website abgerufen oder gemessen.

## Vorschau-Generator

Erzeugt eine einzelne, statische HTML-Datei (Vorlagen Handwerk / Praxis / Gastro): Klick-zum-Anrufen, Leistungen, Öffnungszeiten, Kontakt, Routen-Link, **Google-Karte erst nach Klick**, keine externen Schriften oder Skripte. Impressum und Datenschutz bleiben `[PLATZHALTER]`, bis der Betrieb eigene Texte liefert. **Keine Rechtsberatung.**

## Status

Prototyp. Die Pakete beschreiben ein geplantes Angebot und sind derzeit nicht buchbar; es gibt keine Kund:innen, Referenzen oder Bewertungen.


## Screenshots

![check](docs/check.png)
![checkout](docs/checkout.png)
![generated-mobile](docs/generated-mobile.png)
![landing](docs/landing.png)
![mobile](docs/mobile.png)
![preview](docs/preview.png)

## Technik

- Vanilla HTML/CSS/JS, keine Abhängigkeiten, kein Build-Schritt, kein Backend
- Daten ausschließlich im `localStorage` des Browsers (JSON-Backup/Export möglich)
- Mobil-optimiert, Tastaturbedienung, sichtbarer Fokus, ARIA-Labels, Skip-Link
- Deutsche Oberfläche

| Datei | Zweck |
|---|---|
| `index.html` | Landingpage (Hero, Funktionen, Preise, FAQ) |
| `app.html`, `app.js` | Die App |
| `logic.js` | Reine Rechen-/Bewertungslogik (Browser + Node) |
| `checkout.html` | Demo-Checkout |
| `tests/logic.test.js` | Unit-Tests der Logik |

### Lokal starten & testen

```bash
python3 -m http.server 8000
```

```bash
node tests/logic.test.js
```

## Rechtliches

- Impressum: [PLATZHALTER]
- Alle Beispieldaten sind fiktiv. Es gibt keine echten Kund:innen, Bewertungen oder Ergebnisse.

## Lizenz

© 2026 AC-MAD. **Alle Rechte vorbehalten.** Siehe [LICENSE](LICENSE). Der Quellcode ist einsehbar, aber nicht zur Nutzung, Vervielfältigung oder Weiterverbreitung freigegeben.
