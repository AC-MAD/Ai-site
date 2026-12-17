module.exports = {
  name: 'TrainerDesk', emoji: '📋', logo: 'TD', accent: '#1d4ed8', accentSoft: '#e8eefc', planKey: 'trainerdesk.plan',
  claim: 'Der Übungsleiter-Helfer',
  description: 'TrainerDesk: Trainingseinheiten, Anwesenheit und Stunden erfassen und die monatliche Übungsleiter-Abrechnung als CSV oder PDF exportieren. Im Browser, ohne Anmeldung.',
  eyebrow: 'Für Übungsleiter:innen & Vereine',
  headline: 'Training erfassen. Abrechnung fertig.',
  lead: 'Einheiten, Anwesenheit und Stunden pro Gruppe an einem Ort. Am Monatsende erstellt TrainerDesk die Abrechnung mit Stunden und Vergütung – als CSV für die Kasse oder druckfertig als PDF.',
  heroMock: `<p style="margin:0 0 .6rem;font-weight:800">Abrechnung · Beispielmonat</p>
    <table><thead><tr><th>Gruppe</th><th class="num">Std.</th><th class="num">Vergütung</th></tr></thead><tbody>
    <tr><td>U12 Fußball</td><td class="num">4,50</td><td class="num">67,50 €</td></tr>
    <tr><td>Seniorensport</td><td class="num">3,00</td><td class="num">37,50 €</td></tr>
    </tbody></table>
    <p class="muted" style="font-size:.85rem;margin:.6rem 0 0">Fiktive Beispieldaten – so sieht die Monatsübersicht aus.</p>`,
  featuresSub: 'Weniger Zettelwirtschaft, mehr Zeit auf dem Platz.',
  features: [
    ['🗓️','Einheiten in Sekunden','Datum, Uhrzeit, Gruppe und Thema – die Dauer wird automatisch berechnet.'],
    ['✅','Anwesenheitsliste','Teilnehmende per Klick abhaken, „Alle anwesend“ inklusive. Quoten pro Person und Gruppe.'],
    ['👥','Gruppen & Stundensätze','Beliebig viele Gruppen mit eigenem Stundensatz, z. B. für Jugend- und Erwachsenentraining.'],
    ['🧾','Monatsabrechnung','Stunden und Vergütung pro Monat und Gruppe, mit Unterschriftszeile – als CSV oder Druck/PDF.'],
    ['🚦','Freibetrag-Ampel','Behalte deine Jahresvergütung gegenüber einem selbst eingetragenen Freibetrag im Blick.'],
    ['🔒','Lokal & DSGVO-freundlich','Teilnehmerdaten verlassen dein Gerät nicht. Kein Server, kein Konto, kein Tracking.']
  ],
  steps: [
    ['Gruppen anlegen','Gruppe, Stundensatz und Teilnehmende eintragen.'],
    ['Nach jedem Training','Einheit speichern und Anwesenheit abhaken.'],
    ['Monatsende','Abrechnung als CSV oder PDF exportieren und einreichen.']
  ],
  plans: [
    { id:'free', name:'Free', price:'0 €', per:'für immer', tagline:'Für eine Gruppe', features:['1 Gruppe','Einheiten & Anwesenheit','Monatsübersicht','Lokale Speicherung'] },
    { id:'pro', name:'Pro', price:'4,99 €', per:'/ Monat', tagline:'Für aktive Übungsleiter:innen', featured:true, features:['Unbegrenzte Gruppen','CSV-Export & Druck/PDF','Freibetrag-Ampel','JSON-Backup'] },
    { id:'verein', name:'Verein', price:'9,99 €', per:'/ Monat', tagline:'Für Abteilungen & kleine Vereine', features:['Alles aus Pro','Mehrere Übungsleiter:innen (geplant)','Vereins-Logo auf der Abrechnung (geplant)','Sammel-Export (geplant)'] }
  ],
  faq: [
    ['Ersetzt TrainerDesk eine Steuerberatung?','Nein. TrainerDesk hilft beim Erfassen und Abrechnen. Der Freibetrag ist ein selbst eingetragener Wert für deine Übersicht – prüfe die aktuell gültigen Regeln selbst. Keine Steuer- oder Rechtsberatung.'],
    ['Wo liegen die Daten meiner Teilnehmenden?','Nur lokal im Browser auf deinem Gerät (localStorage). Es gibt keinen Server. Sichere deine Daten regelmäßig per JSON-Backup.'],
    ['Kann mein Verein die CSV-Datei öffnen?','Ja. Die CSV nutzt Semikolon und Dezimalkomma und lässt sich direkt in Excel oder LibreOffice öffnen.'],
    ['Kann ich schon bezahlen?','Nein. TrainerDesk ist ein Prototyp. Der Checkout ist eine klar gekennzeichnete Demo ohne echte Zahlung; in der Demo sind alle Funktionen freigeschaltet.'],
    ['Funktioniert es am Spielfeldrand auf dem Handy?','Ja, die App ist für Smartphones optimiert und funktioniert nach dem ersten Laden auch mit schwachem Empfang, solange die Seite geöffnet bleibt.']
  ]
};
