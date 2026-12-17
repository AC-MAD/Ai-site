module.exports = {
  name: 'KiezSite48', emoji: '🏪', logo: '48', accent: '#be123c', accentSoft: '#fdebef', planKey: 'kiezsite48.plan',
  claim: 'Schnelle Websites für lokale Betriebe',
  disclaimer: 'Prototyp – derzeit keine Auftragsannahme · Keine Rechtsberatung',
  description: 'KiezSite48: Kostenloser 60-Sekunden-Website-Check für lokale Betriebe und schlanke One-Page-Websites zum Festpreis – mobil, schnell und datensparsam. Prototyp, Angebot in Vorbereitung.',
  eyebrow: 'Für Handwerk, Praxen & Gastro in der Region',
  headline: 'Ihre neue Firmen-Website in 48 Stunden – mobil, schnell und zum Festpreis.',
  lead: 'Kein Agentur-Blabla, keine monatelange Wartezeit. Prüfen Sie Ihre aktuelle Website in 60 Sekunden selbst und sehen Sie direkt eine Vorschau, wie eine klare One-Page für Ihren Betrieb aussehen könnte.',
  heroMock: `<p style="margin:0 0 .3rem;font-weight:800">Audit-Karte · Beispielbetrieb</p>
    <p style="margin:0"><span style="font-size:2.4rem;font-weight:800">55</span><span class="muted"> / 100</span> <span style="background:#fdeceb;color:#7a1a12;border-radius:999px;padding:.15rem .6rem;font-weight:800;font-size:.85rem">dringend</span></p>
    <ol style="padding-left:1.2rem;margin:.6rem 0 0;color:var(--muted)"><li>Mobiles Layout umsetzen</li><li>Telefonnummer antippbar machen</li><li>Öffnungszeiten auf die Startseite</li></ol>
    <p class="muted" style="font-size:.85rem;margin:.6rem 0 0">Illustration mit fiktiven Werten.</p>`,
  featuresSub: 'Der Check ist kostenlos und läuft komplett in Ihrem Browser. Die Pakete beschreiben das geplante Festpreis-Angebot.',
  features: [
    ['⏱️','60-Sekunden-Website-Check','11 einfache Fragen am Smartphone – Ergebnis mit Punktzahl und den 3 wichtigsten Verbesserungen.'],
    ['🖨️','Audit-Karte als PDF','Das Ergebnis als übersichtliche Karte drucken oder als PDF speichern.'],
    ['👀','Sofort-Vorschau','Aus Name, Leistungen und Öffnungszeiten entsteht live eine One-Page-Vorschau – Vorlagen für Handwerk, Praxis und Gastro.'],
    ['📞','Klick-zum-Anrufen','Telefonnummer oben und als großer Button – damit Kundschaft vom Handy direkt anruft.'],
    ['🔒','Datensparsam gebaut','Keine externen Schriften, keine Tracker; Google-Karte erst nach Klick. Impressum & Datenschutz liefert der Betrieb.'],
    ['⬇️','Ihre Dateien','Die erzeugte Seite ist eine einzelne HTML-Datei zum Herunterladen – ohne Baukasten-Abo.']
  ],
  steps: [
    ['Website prüfen','Den 60-Sekunden-Check am Smartphone ausfüllen.'],
    ['Vorschau ansehen','Daten eintragen und die One-Page live sehen.'],
    ['Paket wählen','Festpreis-Paket auswählen (derzeit nur als Demo).']
  ],
  plans: [
    { id:'free', name:'Website-Check', price:'0 €', per:'kostenlos', tagline:'Selbst prüfen & Vorschau', features:['60-Sekunden-Check','Audit-Karte als PDF','One-Page-Vorschau','HTML-Download'] },
    { id:'starter', name:'Starter One-Pager', price:'399 €', per:'einmalig', tagline:'Die schnelle, klare Website', featured:true, features:['Individuelle One-Page','Mobil-optimiert, lokale Schriften','1 Korrekturrunde','Veröffentlichung auf Ihrer Domain'] },
    { id:'sorglos', name:'Sorglos-Paket', price:'19 €', per:'/ Monat (optional)', tagline:'Hosting & kleine Änderungen', features:['Hosting & SSL','Bis zu 2 kleine Text-/Öffnungszeiten-Änderungen pro Monat','Monatlich kündbar'] },
    { id:'express', name:'Express + Foto-Check', price:'599 €', per:'einmalig', tagline:'Mehr Sichtbarkeit', features:['Alles aus Starter','Aufräumen des Google-Unternehmensprofils','Zweite Seite (z. B. Leistungen oder Karriere)'] }
  ],
  faq: [
    ['Kann ich schon ein Paket buchen?','Noch nicht. KiezSite48 ist ein Prototyp, das Festpreis-Angebot ist in Vorbereitung. Der Checkout ist eine klar gekennzeichnete Demo ohne Zahlung und ohne Vertrag. Der Website-Check und die Vorschau funktionieren bereits vollständig und kostenlos.'],
    ['Wie kann eine Website in 48 Stunden fertig sein?','Statt jedes Rad neu zu erfinden, werden bewährte, schnelle Grundstrukturen genutzt und nur Texte, Bilder und Farben an Ihren Betrieb angepasst. Voraussetzung: Alle Inhalte liegen vollständig vor.'],
    ['Was wird von mir benötigt?','Kontaktdaten, Öffnungszeiten, 3–5 Fotos (Smartphone reicht), Ihre Leistungen sowie Ihr Impressum- und Datenschutztext.'],
    ['Erstellt KiezSite48 mein Impressum oder meine Datenschutzerklärung?','Nein. Das ist keine Rechtsberatung. Diese Texte stellt der Betrieb selbst bereit oder lässt sie rechtlich prüfen; in der Vorlage stehen bis dahin Platzhalter.'],
    ['Werden beim Check Daten meiner Website abgerufen oder gespeichert?','Nein. Sie beantworten die Fragen selbst; es wird nichts automatisch abgerufen. Alle Eingaben bleiben lokal in Ihrem Browser.'],
    ['Gehört die Website danach mir?','Ja. Die erzeugte Seite ist eine einzelne HTML-Datei, die Sie herunterladen und behalten können.']
  ]
};
