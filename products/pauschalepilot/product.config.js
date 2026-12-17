module.exports = {
  name: 'PauschalePilot', emoji: '🧭', logo: 'PP', accent: '#b45309', accentSoft: '#fdf1e3', planKey: 'pauschalepilot.plan',
  claim: 'Die 3.300 € Übungsleiterpauschale im Blick',
  disclaimer: 'Keine Steuer- oder Rechtsberatung',
  description: 'PauschalePilot: Einnahmen als Übungsleiter:in aus allen Vereinen erfassen, den Freibetrag von 3.300 € (§ 3 Nr. 26 EStG) live verfolgen und die Jahresübersicht für die Steuererklärung als CSV oder PDF exportieren. Lokal im Browser, ohne Konto.',
  eyebrow: 'Für Übungsleiter:innen in mehreren Vereinen',
  headline: 'Nie wieder die 3.300 € Übungsleiterpauschale aus dem Blick verlieren.',
  lead: 'Erfasse Zahlungen aus allen Vereinen in Sekunden, sieh dein verbleibendes Freibetrag-Budget live und exportiere eine saubere Jahresübersicht für die Steuererklärung – komplett lokal im Browser.',
  heroMock: `<p style="margin:0 0 .5rem;font-weight:800">Übungsleiterpauschale · Beispieljahr</p>
    <div style="height:18px;border-radius:999px;background:var(--line);overflow:hidden"><span style="display:block;height:100%;width:82%;background:#d97706"></span></div>
    <p style="margin:.6rem 0 0"><strong>2.700,00 €</strong> von 3.300,00 € · noch <strong>600,00 €</strong> frei</p>
    <p style="margin:.3rem 0 0;color:#7a4500;font-weight:600">Achtung: 81,8 % erreicht – Grenze voraussichtlich im Oktober.</p>
    <p class="muted" style="font-size:.85rem;margin:.6rem 0 0">Illustration mit fiktiven Werten.</p>`,
  featuresSub: 'Alles, was du für den Überblick über deine nebenberuflichen Einnahmen brauchst – ohne Excel-Gefummel.',
  features: [
    ['🏊','Alle Vereine, eine Übersicht','Ideal, wenn du gleichzeitig bei Schwimmverein, DLRG-Gruppe oder Sportclub tätig bist. Summen pro Zahler inklusive.'],
    ['📊','Live-Fortschrittsbalken','Freibetrag, Rest und Prozent auf einen Blick – mit Warnungen bei 80 %, 95 %, 100 % und bei Überschreitung.'],
    ['🔮','Prognose zum Jahresende','Aus deinem Monatsdurchschnitt hochgerechnet: „Bei diesem Tempo erreichst du den Freibetrag im Oktober.“'],
    ['🗂️','Kategorien getrennt','Übungsleiter (§ 3 Nr. 26), Ehrenamt (§ 3 Nr. 26a) und Sonstiges werden getrennt gegen den jeweiligen Freibetrag gerechnet.'],
    ['🧾','Export für die Steuererklärung','Jahresübersicht als CSV (Excel/LibreOffice) und druckfertig als PDF mit Monatsübersicht und Unterschriftszeile.'],
    ['🔒','Lokal & ohne Konto','Deine Daten bleiben auf deinem Gerät (localStorage). JSON-Backup zum Sichern und Umziehen.']
  ],
  steps: [
    ['Zahlung eintragen','Datum, Verein, Betrag – optional Stunden × Satz.'],
    ['Freibetrag verfolgen','Balken, Rest und Prognose aktualisieren sich sofort.'],
    ['Jahr abschließen','CSV oder PDF exportieren und mit den Vereinsbescheinigungen abgleichen.']
  ],
  plans: [
    { id:'free', name:'Free', price:'0 €', per:'für immer', tagline:'Zum Starten', features:['Live-Freibetrag-Tracker','Monats- & Zahlerübersicht','CSV-Export','JSON-Backup'] },
    { id:'pro', name:'Pro', price:'2,99 €', per:'/ Monat', tagline:'Für Übungsleiter:innen mit mehreren Vereinen', featured:true, features:['Alles aus Free','Druck-/PDF-Jahresübersicht','Prognose & Warnstufen','Mehrjahres-Archiv','Vereinslogo im PDF (geplant)'] }
  ],
  faq: [
    ['Ersetzt PauschalePilot eine Steuerberatung?','Nein. PauschalePilot ist ein reines Organisations- und Rechentool für deine eigenen Einnahmen. Es bietet keine Steuer- oder Rechtsberatung und berechnet keine Steuerschuld.'],
    ['Warum 3.300 €?','Voreingestellt ist der Übungsleiterfreibetrag nach § 3 Nr. 26 EStG mit 3.300 € pro Jahr sowie 960 € für die Ehrenamtspauschale (§ 3 Nr. 26a). Beide Werte kannst du in den Einstellungen ändern – bitte prüfe selbst, welche Beträge für dein Jahr gelten.'],
    ['Was passiert, wenn ich für mehrere Vereine tätig bin?','Genau dafür ist das Tool gebaut: Du trägst jede Zahlung mit dem jeweiligen Verein ein, und der Fortschrittsbalken rechnet alle Übungsleiter-Einnahmen gemeinsam gegen den Freibetrag.'],
    ['Wo werden meine Daten gespeichert?','Ausschließlich lokal in deinem Browser. Es gibt keinen Server und kein Konto. Lade regelmäßig ein JSON-Backup herunter.'],
    ['Kann ich schon bezahlen?','Nein. PauschalePilot ist ein Prototyp. Der Checkout ist eine klar gekennzeichnete Demo ohne echte Zahlung; in der Demo sind alle Funktionen freigeschaltet.']
  ]
};
