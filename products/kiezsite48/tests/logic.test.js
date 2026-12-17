// Ausführen: node tests/logic.test.js
const assert = require('assert');
const L = require('../logic.js');
let n = 0; const t = (name, fn) => { fn(); n++; console.log('✓', name); };
const all = v => Object.fromEntries(L.QUESTIONS.map(q => [q.id, v]));

t('Gewichte ergeben 100', () => assert.strictEqual(L.QUESTIONS.reduce((s, q) => s + q.w, 0), 100));
t('Alles ja → 100 / gut, keine Fixes', () => { const r = L.scoreAudit(all('ja')); assert.strictEqual(r.score, 100); assert.strictEqual(r.rating, 'gut'); assert.strictEqual(r.fixes.length, 0); });
t('Alles nein → 0 / dringend, 3 Fixes nach Gewicht', () => {
  const r = L.scoreAudit(all('nein'));
  assert.strictEqual(r.score, 0); assert.strictEqual(r.rating, 'dringend');
  assert.deepStrictEqual(r.fixes.map(f => f.id), ['https', 'mobile', 'call']);
});
t('Teilweise = halbe Punkte; unklar wird nicht gewertet', () => {
  const a = all('ja'); a.mobile = 'teilweise'; a.gbp = 'unklar'; delete a.fresh;
  const r = L.scoreAudit(a);
  assert.strictEqual(r.max, 90); assert.strictEqual(r.points, 82.5); assert.strictEqual(r.score, 92); assert.strictEqual(r.answered, 9);
  assert.deepStrictEqual(r.fixes.map(f => f.id), ['mobile']);
});
t('Bewertungsgrenzen 85 / 60', () => {
  const a = all('ja'); a.https = 'nein'; // 85
  assert.strictEqual(L.scoreAudit(a).rating, 'gut');
  a.mobile = 'nein'; a.call = 'nein'; // 60
  assert.strictEqual(L.scoreAudit(a).score, 60); assert.strictEqual(L.scoreAudit(a).rating, 'ausbaufähig');
  a.hours = 'teilweise'; assert.strictEqual(L.scoreAudit(a).rating, 'dringend');
});
t('Leerer Check → offen', () => assert.strictEqual(L.scoreAudit({}).rating, 'offen'));
t('normalizeUrl', () => {
  assert.strictEqual(L.normalizeUrl('baeckerei-muster.de'), 'https://baeckerei-muster.de');
  assert.strictEqual(L.normalizeUrl('http://x.de/kontakt'), 'http://x.de/kontakt');
  assert.strictEqual(L.normalizeUrl('kein url'), '');
  assert.strictEqual(L.normalizeUrl('javascript:alert(1)'), '');
});
t('telHref', () => {
  assert.strictEqual(L.telHref('06221 / 12 34-5'), 'tel:0622112345');
  assert.strictEqual(L.telHref('0049 621 123'), 'tel:+49621123');
  assert.strictEqual(L.telHref('abc'), '');
});
t('slug mit Umlauten', () => assert.strictEqual(L.slug('Bäckerei Müller & Söhne'), 'baeckerei-mueller-soehne'));
t('validateConfig', () => {
  assert.deepStrictEqual(L.validateConfig({ businessName: 'X', preset: 'praxis' }), []);
  assert.strictEqual(L.validateConfig({ businessName: '', preset: 'foo', phone: 'x', email: 'a@' }).length, 4);
});
const cfg = { businessName: 'Malerbetrieb <Muster>', preset: 'handwerk', city: 'Beispielstadt', phone: '0621 123456', email: 'info@example.org',
  address: 'Musterstraße 1\n12345 Beispielstadt', services: 'Innenanstrich\nFassade\n\n', hours: 'Mo–Fr: 7–17 Uhr\nSa: nach Vereinbarung', color: '#123456"><script>', year: 2027 };
t('buildSite: escaped, tel-Link, Leistungen, Öffnungszeiten', () => {
  const h = L.buildSite(cfg);
  assert.ok(h.startsWith('<!DOCTYPE html>')); assert.ok(h.includes('lang="de"'));
  assert.ok(h.includes('Malerbetrieb &lt;Muster&gt;')); assert.ok(!h.includes('<Muster>')); assert.ok(!h.includes('"><script>'));
  assert.ok(h.includes('href="tel:0621123456"'));
  assert.strictEqual((h.match(/<li>/g) || []).length, 2);
  assert.ok(h.includes('<td>Mo–Fr</td><td>7–17 Uhr</td>'));
  assert.ok(h.includes('--c:#1f4e79')); // ungültige Farbe → Vorlagenfarbe
  assert.ok(h.includes('© 2027'));
});
t('buildSite: Karte erst nach Klick, keine externen Schriften/Skripte', () => {
  const h = L.buildSite(cfg);
  assert.ok(!/<iframe/.test(h.replace(/&lt;iframe|<iframe title=&quot;/g, ''))); // kein iframe im initialen DOM
  assert.ok(h.includes('Karte laden'));
  assert.ok(!/fonts\.googleapis|<script/i.test(h));
  assert.ok(h.includes('[PLATZHALTER'));
});
t('Überschrift ohne doppeltes in', () => { assert.ok(L.buildSite(cfg).includes('<h1>Ihr Fachbetrieb in Beispielstadt</h1>')); assert.ok(L.buildSite({ businessName: 'X', preset: 'praxis' }).includes('<h1>Ihre Praxis in der Nähe</h1>')); assert.ok(L.buildSite({ businessName: 'X', preset: 'gastro', tagline: 'Frühstück & mehr', city: 'Y' }).includes('<h1>Frühstück &amp; mehr in Y</h1>')); });
t('buildSite ohne Adresse/Telefon', () => {
  const h = L.buildSite({ businessName: 'Café X', preset: 'gastro' });
  assert.ok(!h.includes('Karte laden')); assert.ok(!h.includes('tel:')); assert.ok(h.includes('Nach Vereinbarung'));
});
t('leadsCSV & parseBackup', () => {
  const checks = [{ date: '2026-12-17', businessName: 'Salon "Schnitt"; Nord', city: 'A', url: 'https://x.de', answers: all('ja'), status: 'pitched' }];
  const csv = L.leadsCSV(checks);
  assert.ok(csv.includes('"Salon ""Schnitt""; Nord"')); assert.ok(csv.endsWith(';100;gut;Angeboten'));
  const b = L.parseBackup(JSON.stringify({ checks: [{ businessName: 'Y', status: 'quatsch' }] }));
  assert.strictEqual(b.checks[0].status, 'audited');
  assert.throws(() => L.parseBackup('{}'), /checks fehlt/);
  assert.throws(() => L.parseBackup('x'), /kein gültiges JSON/);
});
t('Apostroph in Adresse bricht Karten-Button nicht', () => { const h = L.buildSite({ businessName: 'X', preset: 'gastro', address: "Rue d'Alsace 1" }); assert.ok(h.includes('Rue%20d%27Alsace')); assert.ok(!/q=[^&]*'/.test(h)); });
console.log(`\n${n} Tests bestanden.`);
