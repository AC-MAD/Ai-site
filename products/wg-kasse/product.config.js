module.exports = {
  name: 'WG-Kasse', emoji: '💶', logo: '€', accent: '#0f766e', accentSoft: '#e3f3f1', planKey: 'wgkasse.plan',
  claim: 'WG-Ausgaben fair teilen',
  description: 'WG-Kasse: Gemeinsame Ausgaben in der WG erfassen, gleich oder individuell aufteilen und mit möglichst wenigen Überweisungen ausgleichen. Läuft im Browser, ohne Anmeldung.',
  eyebrow: 'Für WGs, Pärchen & Reisegruppen',
  headline: 'Schluss mit „Wer schuldet wem?“',
  lead: 'Erfasse Einkäufe, Miete-Nebenkosten oder den Pizza-Abend in Sekunden. WG-Kasse rechnet die Salden aus und zeigt, wer wem wie viel überweisen muss – mit so wenigen Überweisungen wie möglich.',
  heroMock: `<p style="margin:0 0 .6rem;font-weight:800">Beispiel-WG · Ausgleich</p>
    <table><tbody>
    <tr><td>Sam → Alex</td><td class="num">19,54 €</td></tr>
    <tr><td>Robin → Alex</td><td class="num">11,53 €</td></tr>
    </tbody></table>
    <p class="muted" style="font-size:.85rem;margin:.6rem 0 0">Fiktive Beispieldaten – so sieht die Ausgleichs-Übersicht aus.</p>`,
  featuresSub: 'Alles, was eine WG-Kasse braucht – ohne Tabellenchaos und ohne Konto.',
  features: [
    ['👥','Mitglieder in Sekunden','Namen eintragen, fertig. Keine Registrierung, keine E-Mail-Adressen nötig.'],
    ['⚖️','Gleich oder individuell','Ausgaben gleichmäßig auf ausgewählte Personen verteilen oder exakte Einzelbeträge festlegen – centgenau.'],
    ['📊','Salden auf einen Blick','Sieh sofort, wer im Plus und wer im Minus ist und wie viel jede Person bezahlt hat.'],
    ['🔁','Minimaler Ausgleich','Der Ausgleichsplan reduziert die Zahl der Überweisungen. Bezahlte Ausgleiche lassen sich mit einem Klick verbuchen.'],
    ['🖨️','Export & Druck','CSV für Excel/LibreOffice, druckbare Zusammenfassung (auch als PDF) und JSON-Backup.'],
    ['🔒','Lokal & privat','Alle Daten bleiben im localStorage deines Browsers. Kein Server, kein Tracking.']
  ],
  steps: [
    ['Mitglieder anlegen','Trage alle Mitbewohner:innen ein.'],
    ['Ausgaben erfassen','Betrag, wer bezahlt hat und wie geteilt wird.'],
    ['Ausgleichen','WG-Kasse zeigt, wer wem überweist – fertig.']
  ],
  plans: [
    { id:'free', name:'Free', price:'0 €', per:'für immer', tagline:'Für den Einstieg', features:['Bis zu 4 Mitglieder','Gleiche & individuelle Aufteilung','Salden & Ausgleichsplan','Lokale Speicherung'] },
    { id:'pro', name:'Pro', price:'2,99 €', per:'/ Monat', tagline:'Für eine Person, die die Kasse führt', featured:true, features:['Unbegrenzte Mitglieder','CSV-Export & Druckansicht','JSON-Backup & Wiederherstellung','Mehrere Kassen (geplant)'] },
    { id:'wg-flat', name:'WG-Flat', price:'4,99 €', per:'/ Monat pro WG', tagline:'Pro-Funktionen für die ganze WG', features:['Alles aus Pro','Für alle Mitglieder einer WG','Gemeinsame Kassen (geplant)','Priorisierter Support (geplant)'] }
  ],
  faq: [
    ['Brauche ich ein Konto?','Nein. WG-Kasse läuft komplett im Browser. Es gibt keine Anmeldung.'],
    ['Wo werden meine Daten gespeichert?','Ausschließlich lokal im localStorage deines Browsers auf deinem Gerät. Mit dem JSON-Backup kannst du die Daten sichern oder auf ein anderes Gerät übertragen.'],
    ['Wie wird bei krummen Beträgen gerundet?','Intern wird in Cent gerechnet. Bleiben beim gleichmäßigen Teilen Rest-Cent übrig, werden sie der Reihe nach auf die Beteiligten verteilt – die Summe stimmt immer exakt.'],
    ['Kann ich wirklich schon bezahlen?','Nein. WG-Kasse ist derzeit ein Prototyp. Der Checkout ist eine klar gekennzeichnete Demo ohne echte Zahlung; in der Demo sind alle Funktionen freigeschaltet.'],
    ['Funktioniert das auf dem Handy?','Ja, die Oberfläche ist für Smartphone, Tablet und Desktop optimiert.']
  ]
};
