module.exports = {
  name: 'KlausurDrill', emoji: '🎯', logo: 'KD', accent: '#4338ca', accentSoft: '#eceafd', planKey: 'klausurdrill.plan',
  claim: 'Lerne, was wirklich drankommt',
  disclaimer: 'Unabhängiges Projekt, kein offizielles Angebot der DHBW',
  description: 'KlausurDrill: Eigene Altklausuren als PDF lokal im Browser auswerten, wiederkehrende Themen und Fragen erkennen und mit Active-Recall-Drills, Prüfungssimulation und Schwachstellen-Modus gezielt üben. Ohne Upload, ohne KI.',
  eyebrow: 'Für dual Studierende – DHBW, HWG & Co.',
  headline: 'Schluss mit Altklausuren-Chaos – lerne genau das, was wirklich drankommt.',
  lead: 'Zieh deine Altklausuren-PDFs rein und sieh in Sekunden, welche Themen in wie vielen Klausuren vorkamen. Dann drillst du die häufigsten Fragen aktiv – und wiederholst gezielt nur deine Schwachstellen.',
  heroMock: `<p style="margin:0 0 .6rem;font-weight:800">Häufigkeit · Beispielmodul (fiktiv)</p>
    <div style="display:grid;grid-template-columns:auto 1fr auto;gap:.4rem .7rem;align-items:center;font-size:.92rem">
    <span>Break-even-Point</span><span style="height:12px;border-radius:999px;background:var(--line);overflow:hidden"><span style="display:block;height:100%;width:100%;background:#4338ca"></span></span><span>3/3</span>
    <span>Marketing-Mix</span><span style="height:12px;border-radius:999px;background:var(--line);overflow:hidden"><span style="display:block;height:100%;width:67%;background:#4338ca"></span></span><span>2/3</span>
    <span>SWOT-Analyse</span><span style="height:12px;border-radius:999px;background:var(--line);overflow:hidden"><span style="display:block;height:100%;width:67%;background:#4338ca"></span></span><span>2/3</span>
    </div>
    <p class="muted" style="font-size:.85rem;margin:.6rem 0 0">Aus dem fiktiven Beispielmodul der App.</p>`,
  featuresSub: 'Aktiv üben statt passiv lesen – und deine Dateien bleiben bei dir.',
  features: [
    ['📄','PDFs lokal auslesen','Mehrere Altklausuren per Drag & Drop. Der Text wird direkt im Browser gelesen (pdf.js) – nichts wird hochgeladen.'],
    ['📊','Sofort sehen, was zählt','Themen-Häufigkeit: „Break-even-Point – in 3 von 3 Klausuren“. Ähnliche Fragen aus verschiedenen Klausuren werden zusammengefasst.'],
    ['🧠','Active-Recall-Drill','Frage lesen, Antwort formulieren, aufdecken, ehrlich bewerten: Gewusst / Unsicher / Nicht gewusst.'],
    ['🎯','Schwachstellen-Modus','Nur die Fragen wiederholen, die noch nicht sitzen – häufige Themen zuerst.'],
    ['⏱️','Prüfungssimulation','Die häufigsten Fragen mit Timer, danach Selbstbewertung mit deiner Musterlösung. Keine KI-Bewertung.'],
    ['🖨️','Spickzettel-Export','Druckbare Zusammenfassung nach Themen mit deinen Stichpunkten – als PDF speichern.']
  ],
  steps: [
    ['Altklausuren reinziehen','Eigene PDFs auswählen oder Text einfügen.'],
    ['Häufigkeit prüfen','Sehen, welche Themen immer wieder drankommen.'],
    ['Drillen','Häufige Fragen aktiv üben und Schwachstellen wiederholen.']
  ],
  plans: [
    { id:'free', name:'Free', price:'0 €', per:'kostenlos', tagline:'Der Aha-Moment in 60 Sekunden', features:['1 Modul (bis zu 3 PDFs)','Vollständiger Häufigkeits-Report','10 Drill-Fragen'] },
    { id:'semester', name:'Semester-Pass', price:'7,90 €', per:'einmalig (4 Monate)', tagline:'Eine ganze Klausurenphase', featured:true, features:['Bis zu 10 Module','Unbegrenzte Drills & Simulationen','Schwachstellen-Modus','Spickzettel-Export','Kein Abo'] },
    { id:'lerngruppe', name:'Lerngruppen-Pack', price:'24 €', per:'einmalig (4 Plätze)', tagline:'4 Semester-Pässe für eure Lerngruppe', features:['4 × Semester-Pass','6 € pro Person','Kein Abo'] }
  ],
  faq: [
    ['Werden meine Altklausuren hochgeladen oder geteilt?','Nein. Die PDFs werden ausschließlich in deinem Browser gelesen. Es gibt keinen Server; nur der erkannte Text wird lokal in deinem Browser gespeichert. Nutze nur Material, das du verwenden darfst.'],
    ['Benutzt KlausurDrill KI?','Nein. Fragen werden anhand typischer Marker („Aufgabe 1“, „Frage 2“, „3.“) erkannt, Themen über gemeinsame Fachbegriffe gezählt. Bewertet wird durch dich selbst mit deiner Musterlösung – nachvollziehbar und ohne KI.'],
    ['Funktioniert das bei Rechen- oder BWL-Klausuren?','Ja, solange die PDF eine Textebene hat. Bei gescannten oder handschriftlichen Klausuren kannst du den Text manuell einfügen; Formeln und Grafiken werden nicht ausgewertet.'],
    ['Muss ich ein Abo abschließen?','Nein. Geplant ist ein einmaliger Semester-Pass für eine Klausurenphase. Aktuell ist KlausurDrill ein Prototyp: Der Checkout ist eine klar gekennzeichnete Demo ohne Zahlung, in der Demo sind alle Funktionen freigeschaltet.'],
    ['Ist das ein offizielles Tool der DHBW?','Nein. KlausurDrill ist ein unabhängiges Projekt und steht in keiner Verbindung zur Dualen Hochschule Baden-Württemberg.']
  ]
};
