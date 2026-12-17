/* KiezSite48 – reine Logik (Browser + Node): Website-Check & One-Page-Generator. Keine Rechtsberatung. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.KSLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* Checkliste: Gewicht = max. Punkte; Summe 100 */
  var QUESTIONS = [
    { id: 'https', w: 15, q: 'Zeigt der Browser ein Schloss-Symbol (https://)?', fix: 'SSL-Zertifikat aktivieren (https). Viele Browser warnen sonst vor der Seite.' },
    { id: 'mobile', w: 15, q: 'Ist die Seite auf dem Smartphone ohne Zoomen gut lesbar?', fix: 'Mobiles (responsives) Layout umsetzen: große Schrift, eine Spalte, Buttons zum Antippen.' },
    { id: 'call', w: 10, q: 'Lässt sich die Telefonnummer auf dem Handy direkt antippen?', fix: 'Telefonnummer als Klick-zum-Anrufen-Link (tel:) gut sichtbar oben platzieren.' },
    { id: 'speed', w: 10, q: 'Lädt die Seite auf dem Handy gefühlt in unter 3 Sekunden?', fix: 'Bilder verkleinern und unnötige Skripte entfernen, damit die Seite schneller lädt.' },
    { id: 'hours', w: 10, q: 'Sind aktuelle Öffnungszeiten leicht zu finden?', fix: 'Öffnungszeiten auf der Startseite anzeigen und mit dem Google-Profil abgleichen.' },
    { id: 'impressum', w: 10, q: 'Ist ein Impressum mit einem Klick erreichbar?', fix: 'Impressum-Link im Fußbereich jeder Seite ergänzen (Inhalte bitte selbst bzw. rechtlich prüfen lassen).' },
    { id: 'privacy', w: 10, q: 'Ist eine Datenschutzerklärung erreichbar?', fix: 'Datenschutzerklärung verlinken (Inhalte bitte selbst bzw. rechtlich prüfen lassen).' },
    { id: 'address', w: 5, q: 'Sind Adresse und Anfahrt (z. B. Karte) vorhanden?', fix: 'Adresse mit Routen-Link bzw. datensparsamer 2-Klick-Karte einbinden.' },
    { id: 'contact', w: 5, q: 'Gibt es eine funktionierende Kontaktmöglichkeit (Formular, E-Mail, WhatsApp)?', fix: 'Kontaktweg testen und eine einfache, funktionierende Kontaktmöglichkeit anbieten.' },
    { id: 'gbp', w: 5, q: 'Ist ein Google-Unternehmensprofil vorhanden und mit der Website verknüpft?', fix: 'Google-Unternehmensprofil pflegen und auf die Website verlinken.' },
    { id: 'fresh', w: 5, q: 'Wirken die Inhalte aktuell (keine veralteten Jahreszahlen, Angebote, Fotos)?', fix: 'Veraltete Inhalte, Jahreszahlen und Fotos aktualisieren.' }
  ];
  var ANSWERS = { ja: 1, teilweise: 0.5, nein: 0 }; // 'unklar' oder leer = nicht gewertet

  function scoreAudit(answers) {
    var pts = 0, max = 0, items = [], answered = 0;
    QUESTIONS.forEach(function (q) {
      var a = answers && answers[q.id];
      if (Object.prototype.hasOwnProperty.call(ANSWERS, a)) {
        var got = q.w * ANSWERS[a]; pts += got; max += q.w; answered++;
        items.push({ id: q.id, q: q.q, answer: a, got: got, w: q.w, lost: q.w - got, fix: q.fix });
      } else items.push({ id: q.id, q: q.q, answer: 'unklar', got: null, w: q.w, lost: 0, fix: q.fix });
    });
    var score = max ? Math.round(pts / max * 100) : 0;
    var fixes = items.filter(function (i) { return i.lost > 0; })
      .sort(function (a, b) { return b.lost - a.lost || QUESTIONS.findIndex(function (q) { return q.id === a.id; }) - QUESTIONS.findIndex(function (q) { return q.id === b.id; }); })
      .slice(0, 3);
    return { points: pts, max: max, score: score, answered: answered, total: QUESTIONS.length,
      rating: !answered ? 'offen' : score >= 85 ? 'gut' : score >= 60 ? 'ausbaufähig' : 'dringend', items: items, fixes: fixes };
  }

  /** URL nur normalisieren/anzeigen – es wird nichts abgerufen. */
  function normalizeUrl(u) {
    var s = String(u || '').trim(); if (!s) return '';
    if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
    try { var x = new URL(s); if (!/\./.test(x.hostname)) return ''; return x.protocol + '//' + x.hostname + (x.pathname === '/' ? '' : x.pathname); } catch (e) { return ''; }
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function telHref(phone) { var d = String(phone || '').replace(/[^\d+]/g, ''); if (d.indexOf('00') === 0) d = '+' + d.slice(2); return d.length >= 5 ? 'tel:' + d : ''; }
  function lines(s) { return String(s || '').split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function slug(s) { return String(s || 'website').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'website'; }
  function safeColor(c, d) { return /^#[0-9a-f]{6}$/i.test(c || '') ? c : d; }

  var PRESETS = {
    handwerk: { label: 'Handwerk', color: '#1f4e79', hero: 'Ihr Fachbetrieb in der Region', heroIn: 'Ihr Fachbetrieb in ', cta: 'Jetzt anrufen' },
    praxis: { label: 'Praxis', color: '#0f766e', hero: 'Ihre Praxis in der Nähe', heroIn: 'Ihre Praxis in ', cta: 'Termin vereinbaren' },
    gastro: { label: 'Gastro / Café', color: '#9a3412', hero: 'Herzlich willkommen', heroIn: 'Herzlich willkommen in ', cta: 'Tisch reservieren' }
  };

  function validateConfig(c) {
    var e = [];
    if (!c.businessName || !String(c.businessName).trim()) e.push('Name des Betriebs fehlt.');
    if (!PRESETS[c.preset]) e.push('Bitte eine Vorlage wählen.');
    if (c.phone && !telHref(c.phone)) e.push('Telefonnummer ist ungültig.');
    if (c.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) e.push('E-Mail-Adresse ist ungültig.');
    return e;
  }

  /** Erzeugt eine eigenständige, statische One-Page (ohne externe Schriften/Skripte; Karte erst nach Klick). */
  function buildSite(c) {
    var p = PRESETS[c.preset] || PRESETS.handwerk, color = safeColor(c.color, p.color);
    var name = esc(c.businessName), tel = telHref(c.phone), services = lines(c.services), hours = lines(c.hours);
    var mapQ = encodeURIComponent(String(c.address || '').replace(/\s+/g, ' ').trim()).replace(/'/g, '%27');
    var year = c.year || new Date().getFullYear();
    var headline = c.tagline ? esc(c.tagline) + (c.city ? ' in ' + esc(c.city) : '') : (c.city ? esc(p.heroIn + c.city) : esc(p.hero));
    return '<!DOCTYPE html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<title>' + name + (c.city ? ' – ' + esc(c.city) : '') + '</title>\n<meta name="description" content="' + esc(c.tagline || p.hero) + (c.city ? ' in ' + esc(c.city) : '') + '">\n' +
      '<style>\n:root{--c:' + color + '}*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;line-height:1.6;color:#1b1f24;background:#fff}' +
      'a{color:var(--c)}:focus-visible{outline:3px solid var(--c);outline-offset:2px}.w{max-width:960px;margin:0 auto;padding:0 1.1rem}' +
      'header{background:var(--c);color:#fff}header .w{display:flex;justify-content:space-between;align-items:center;gap:1rem;min-height:64px;flex-wrap:wrap}header strong{font-size:1.2rem}' +
      '.call{display:inline-block;background:#fff;color:var(--c);font-weight:800;text-decoration:none;padding:.6rem 1rem;border-radius:10px;min-height:44px}' +
      '.hero{padding:3rem 0;background:linear-gradient(180deg,#f4f6f8,#fff)}.hero h1{font-size:clamp(1.8rem,5vw,2.6rem);line-height:1.15;margin:0 0 .6rem}.hero p{font-size:1.15rem;color:#4a5361;margin:0 0 1.2rem}' +
      '.btn{display:inline-block;background:var(--c);color:#fff;font-weight:800;text-decoration:none;padding:.75rem 1.2rem;border-radius:10px;border:0;font-size:1rem;cursor:pointer;min-height:44px}' +
      'section{padding:2rem 0}h2{font-size:1.5rem;margin:0 0 1rem}.grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}' +
      '.card{border:1px solid #e3e7ec;border-radius:12px;padding:1rem}ul.svc{list-style:none;padding:0;margin:0;display:grid;gap:.6rem;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}ul.svc li{border-left:4px solid var(--c);background:#f6f8fa;padding:.7rem .9rem;border-radius:6px}' +
      'table{border-collapse:collapse}td{padding:.25rem 1rem .25rem 0}#map{border:1px dashed #b8c0cb;border-radius:12px;padding:1rem;text-align:center;background:#fafbfc}#map iframe{width:100%;height:320px;border:0;border-radius:8px}' +
      'footer{background:#1b1f24;color:#cfd5dc;padding:1.5rem 0;font-size:.9rem}footer a{color:#fff}\n</style>\n</head>\n<body>\n' +
      '<header><div class="w"><strong>' + name + '</strong>' + (tel ? '<a class="call" href="' + tel + '">📞 ' + esc(c.phone) + '</a>' : '') + '</div></header>\n<main>\n' +
      '<div class="hero"><div class="w"><h1>' + headline + '</h1>' + (c.intro ? '<p>' + esc(c.intro) + '</p>' : '') +
      (tel ? '<a class="btn" href="' + tel + '">' + esc(p.cta) + '</a>' : (c.email ? '<a class="btn" href="mailto:' + esc(c.email) + '">Kontakt aufnehmen</a>' : '')) + '</div></div>\n' +
      (services.length ? '<section><div class="w"><h2>Leistungen</h2><ul class="svc">' + services.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div></section>\n' : '') +
      '<section><div class="w grid"><div class="card"><h2>Öffnungszeiten</h2>' + (hours.length ? '<table>' + hours.map(function (h) { var m = h.split(/:\s+|\t/); return '<tr><td>' + esc(m[0]) + '</td><td>' + esc(m.slice(1).join(' ')) + '</td></tr>'; }).join('') + '</table>' : '<p>Nach Vereinbarung</p>') + '</div>' +
      '<div class="card"><h2>Kontakt</h2>' + (c.address ? '<p>' + esc(c.address).replace(/\n/g, '<br>') + '</p>' : '') + (tel ? '<p><a href="' + tel + '">' + esc(c.phone) + '</a></p>' : '') + (c.email ? '<p><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></p>' : '') +
      (mapQ ? '<p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=' + mapQ + '" rel="noopener" target="_blank">Route planen</a></p>' : '') + '</div></div></section>\n' +
      (mapQ ? '<section><div class="w"><div id="map"><p>Zum Schutz Ihrer Daten wird die Karte erst nach Klick geladen. Dabei werden Daten an Google übertragen.</p><button class="btn" type="button" onclick="this.parentNode.innerHTML=\'<iframe title=&quot;Karte&quot; loading=&quot;lazy&quot; src=&quot;https://www.google.com/maps?q=' + mapQ + '&amp;output=embed&quot;></iframe>\'">Karte laden</button></div></div></section>\n' : '') +
      '</main>\n<footer><div class="w"><p>© ' + year + ' ' + name + '</p><p id="impressum"><strong>Impressum:</strong> ' + (c.impressum ? esc(c.impressum).replace(/\n/g, '<br>') : '[PLATZHALTER – vom Betrieb bereitzustellen]') + '</p>' +
      '<p id="datenschutz"><strong>Datenschutz:</strong> [PLATZHALTER – vom Betrieb bereitzustellen]</p></div></footer>\n</body>\n</html>\n';
  }

  function cell(v) { var s = String(v == null ? '' : v); return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  var STATUS = { audited: 'Geprüft', pitched: 'Angeboten', won: 'Gewonnen', lost: 'Verloren' };
  function leadsCSV(checks) {
    var rows = [['Datum', 'Betrieb', 'Ort', 'Branche', 'Website', 'Score', 'Bewertung', 'Status']];
    checks.forEach(function (c) { var r = scoreAudit(c.answers); rows.push([c.date, c.businessName, c.city || '', c.category || '', c.url || '', r.score, r.rating, STATUS[c.status] || '']); });
    return rows.map(function (r) { return r.map(cell).join(';'); }).join('\r\n');
  }
  function parseBackup(text) {
    var d; try { d = JSON.parse(text); } catch (e) { throw new Error('Die Datei ist kein gültiges JSON.'); }
    if (!d || !Array.isArray(d.checks)) throw new Error('Keine KiezSite48-Sicherung (checks fehlt).');
    d.checks.forEach(function (c, i) { if (!c || !c.businessName) throw new Error('Check ' + (i + 1) + ': Betriebsname fehlt.'); c.answers = c.answers || {}; if (!STATUS[c.status]) c.status = 'audited'; });
    return { checks: d.checks, site: d.site || null };
  }

  return { QUESTIONS: QUESTIONS, PRESETS: PRESETS, STATUS: STATUS, scoreAudit: scoreAudit, normalizeUrl: normalizeUrl, telHref: telHref, slug: slug,
    validateConfig: validateConfig, buildSite: buildSite, leadsCSV: leadsCSV, parseBackup: parseBackup, esc: esc };
});
