module.exports = {
  name: 'DHBW Klausur-Engine', emoji: '🎓', logo: 'KE', accent: '#7c3aed', accentSoft: '#f1eafe', planKey: 'klausurengine.plan',
  claim: 'Klausuren realistisch üben',
  disclaimer: 'Unabhängiges Projekt, kein offizielles Angebot der DHBW',
  description: 'Klausur-Engine für Studierende im dualen Studium: eigene Fragensets (Multiple Choice & offen) erstellen, Klausur mit Zeitlimit simulieren, auswerten und Fehler gezielt wiederholen. Im Browser, ohne Anmeldung.',
  eyebrow: 'Für dual Studierende – z. B. an der DHBW',
  headline: 'Probeklausur in 5 Minuten. Fehler gezielt wegtrainieren.',
  lead: 'Erstelle eigene Fragensets mit Multiple-Choice- und offenen Fragen, schreibe sie unter echtem Zeitdruck und sieh sofort, wo du stehst. Mit einem Klick wiederholst du nur die Fragen, die du falsch hattest.',
  heroMock: `<p style="margin:0 0 .3rem;font-weight:800">Auswertung · Beispielset</p>
    <p style="font-size:2rem;font-weight:800;margin:0">11 / 14 Punkte</p>
    <p class="muted" style="margin:.2rem 0 .6rem">78,6 % · Orientierungsnote 2,3</p>
    <span class="btn small">Fehler wiederholen (2)</span>
    <p class="muted" style="font-size:.85rem;margin:.6rem 0 0">Illustration mit fiktiven Werten.</p>`,
  featuresSub: 'Alles für realistische Prüfungsvorbereitung – ohne Konto, ohne Cloud.',
  features: [
    ['📝','Eigene Fragensets','Multiple-Choice (auch Mehrfachauswahl) und offene Fragen mit Musterlösung, Punkten und Erklärung.'],
    ['⏱️','Klausurmodus mit Timer','Zeitlimit, Fragen mischen, Fragenübersicht – und automatische Abgabe, wenn die Zeit abläuft.'],
    ['📈','Sofortige Auswertung','Punkte, Prozent und Orientierungsnote. Offene Fragen bewertest du selbst – mit Schlüsselbegriff-Hinweisen.'],
    ['🔁','Fehler wiederholen','Ein Klick startet ein Training nur mit den falsch oder teilweise beantworteten Fragen.'],
    ['📤','Import & Export (JSON)','Sets sichern oder mit der Lerngruppe teilen. Ein dokumentiertes JSON-Format macht es einfach.'],
    ['🔒','Offline-freundlich & privat','Alles bleibt im localStorage deines Browsers. Laufende Klausuren überstehen sogar ein Neuladen.']
  ],
  steps: [
    ['Set anlegen','Eigene Fragen eintippen oder JSON importieren – ein Beispielset ist schon dabei.'],
    ['Klausur schreiben','Mit Timer, wie in der echten Prüfung.'],
    ['Auswerten & wiederholen','Fehler ansehen und gezielt nachtrainieren.']
  ],
  plans: [
    { id:'free', name:'Free', price:'0 €', per:'für immer', tagline:'Zum Ausprobieren', features:['Bis zu 3 Fragensets','Klausurmodus mit Timer','Auswertung & Fehlertraining','JSON-Export'] },
    { id:'pro', name:'Pro', price:'3,99 €', per:'/ Monat', tagline:'Für die ganze Prüfungsphase', featured:true, features:['Unbegrenzte Fragensets','JSON-Import & -Export','Verlauf & Statistiken','Druckansicht der Auswertung'] },
    { id:'semester', name:'Semester-Pass', price:'9,99 €', per:'einmalig (6 Monate)', tagline:'Ein Semester lang alles drin', features:['Alles aus Pro','6 Monate Laufzeit','Kein Abo, keine Verlängerung','Ideal für die Klausurenphase'] }
  ],
  faq: [
    ['Ist das ein offizielles Tool der DHBW?','Nein. Die Klausur-Engine ist ein unabhängiges Projekt und steht in keiner Verbindung zur Dualen Hochschule Baden-Württemberg. Sie ist für Studierende jeder Hochschule nutzbar.'],
    ['Sind echte Klausuren enthalten?','Nein. Das mitgelieferte Beispielset enthält ausschließlich selbst formulierte, generische Übungsfragen. Lade bitte nur Inhalte hoch, an denen du die Rechte hast.'],
    ['Wie wird die Note berechnet?','Es handelt sich um eine Orientierungsnote nach einer eigenen linearen Skala (ab 50 % = 4,0, ab 95 % = 1,0). Die Bewertungsschemata deiner Hochschule können abweichen.'],
    ['Wie werden offene Fragen bewertet?','Nach der Abgabe siehst du deine Antwort neben der Musterlösung und bewertest dich selbst (0, ½ oder volle Punktzahl). Gefundene Schlüsselbegriffe werden als Hilfe angezeigt.'],
    ['Kann ich schon bezahlen?','Nein. Die Klausur-Engine ist ein Prototyp. Der Checkout ist eine klar gekennzeichnete Demo ohne echte Zahlung; in der Demo sind alle Funktionen freigeschaltet.']
  ]
};
