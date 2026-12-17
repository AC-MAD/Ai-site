const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(__dirname, '..'), P = 'klausurdrill';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css' };
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(8770);
const B = 'http://localhost:8770/' + P + '/';
const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); console.log('  ✓', m); };
const SAMPLE = require(path.join(root, P, 'sample.js'));
(async () => {
  const browser = await chromium.launch(), errors = [], external = [];
  async function page(w = 1280, h = 900) { const ctx = await browser.newContext({ viewport: { width: w, height: h }, acceptDownloads: true }); const p = await ctx.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text())); p.on('dialog', d => d.accept()); p.on('request', r => { const u = r.url(); if (!/^(http:\/\/localhost|blob:|data:|about:)/.test(u)) external.push(u); }); return p; }
  const shot = (p, n) => (fs.mkdirSync(path.join(root, P, 'docs'), { recursive: true }), p.screenshot({ path: path.join(root, P, 'docs', n) }));
  // Test-PDFs aus fiktiven Beispielklausuren erzeugen
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kd-'));
  const g = await browser.newPage(); const pdfs = [];
  for (const [i, ex] of SAMPLE.exams.entries()) {
    await g.setContent('<html lang="de"><body style="font-family:sans-serif"><h1>' + ex.label + '</h1>' + ex.text.split('\n').map(l => '<p>' + l + '</p>').join('') + '</body></html>');
    const f = path.join(tmp, 'Probeklausur-' + 'ABC'[i] + '.pdf'); await g.pdf({ path: f, format: 'A4' }); pdfs.push(f);
  }
  await g.close();

  let p = await page();
  await p.goto(B + 'index.html');
  assert(await p.locator('h1').count() === 1, 'Landing: eine H1');
  for (const id of ['#features', '#preise', '#faq']) assert(await p.locator(id).count() === 1, 'Landing: ' + id);
  const pr = await p.locator('#preise').innerText();
  assert(pr.includes('7,90 €') && pr.includes('24 €') && pr.includes('0 €'), 'Preise laut Drive-Doc: 0 / 7,90 / 24 €');
  await shot(p, 'landing.png');
  await p.goto(B + 'checkout.html?plan=semester');
  assert(await p.isChecked('#p-semester'), 'Checkout: Semester-Pass vorausgewählt');
  assert(await p.locator('input[type=text],input[type=email],input[type=tel],input[autocomplete*=cc]').count() === 0, 'Checkout: keine Zahlungs-/Personendatenfelder');
  await p.check('#ack'); await p.click('button[type=submit]');
  assert(await p.locator('#success').isVisible(), 'Checkout: Demo-Erfolg');
  await shot(p, 'checkout.png');

  await p.goto(B + 'app.html');
  assert((await p.locator('#plan-pill').innerText()).includes('Semester'), 'App zeigt Demo-Plan');
  await p.fill('#mod-name', 'Test-Modul'); await p.click('#mod-form button');
  await p.setInputFiles('#pdf-input', pdfs);
  await p.waitForFunction(() => document.querySelectorAll('#exam-list li').length === 3, null, { timeout: 30000 });
  assert(true, '3 PDFs lokal mit pdf.js gelesen');
  const qn = await p.locator('#q-list .qrow').count();
  assert(qn === 11, 'Fragen aus PDFs erkannt: ' + qn + ' (erwartet 11)');
  assert((await p.locator('#exam-list').innerText()).includes('PDF · 4 Fragen'), 'Klausur A: 4 Fragen aus PDF');
  await p.click('#tab-freq');
  const heat = await p.locator('#heat').innerText();
  assert(heat.includes('Break-even-Point') && heat.includes('3/3'), 'Häufigkeit: Break-even-Point 3/3');
  assert(await p.locator('#top-q li').count() === 5, 'Top-Fragen: 5 Cluster');
  assert((await p.locator('#top-q li').first().innerText()).includes('in 3 von 3 Klausuren'), 'Top-Frage in 3 von 3 Klausuren');
  // Text einfügen + Validierung
  await p.click('#tab-import'); await p.fill('#ex-text', 'kurz'); await p.click('#text-form button');
  assert((await p.locator('#ex-error').innerText()).length > 0, 'Validierung Text');
  await p.fill('#ex-label', 'Eigene Notizen'); await p.fill('#ex-text', '1. Erläutern Sie die SWOT-Analyse am Beispiel eines Start-ups.\n2. Berechnen Sie den Break-even-Point bei Fixkosten von 9.000 € und Deckungsbeitrag 30 €.');
  await p.click('#text-form button');
  assert(await p.locator('#q-list .qrow').count() === 13, 'Eingefügter Text: +2 Fragen');
  // Thema manuell + Musterlösung
  const firstTopic = p.locator('[data-k=topic]').first(); await firstTopic.fill('Kostenrechnung'); await firstTopic.press('Tab');
  await p.locator('[data-k=answer]').first().fill('BEP = Fixkosten / DB'); await p.locator('[data-k=answer]').first().press('Tab');
  await p.click('#tab-freq'); assert((await p.locator('#heat').innerText()).includes('Kostenrechnung'), 'Manuelles Thema in Häufigkeit');
  // Drill
  await p.click('#tab-drill'); await p.click('#drill-start');
  assert((await p.locator('#drill-pos').innerText()) === 'Frage 1 von 13', 'Drill über alle Fragen');
  assert((await p.locator('#drill-q').innerText()).includes('von 4 Klausuren'), 'Erste Drill-Frage = häufigste (4 von 4)');
  await shot(p, 'drill.png');
  for (let i = 0; i < 13; i++) { await p.click('#reveal'); await p.click(i < 5 ? '[data-r=gewusst]' : i < 9 ? '[data-r=unsicher]' : '[data-r=nicht]'); }
  assert((await p.locator('#drill-done').innerText()).includes('5 von 13 gewusst'), 'Drill-Ergebnis');
  await p.click('#drill-again'); await p.check('input[name=dmode][value=weak]');
  assert((await p.locator('#drill-info').innerText()).includes('13 Fragen, davon 13 Schwachstellen'), 'Nach 1 Runde: alle noch Schwachstellen (Mastery < 2)');
  await p.click('#drill-start'); await p.click('#reveal'); await p.click('[data-r=gewusst]'); await p.click('#drill-stop');
  // Simulation
  await p.click('#tab-mock'); await p.fill('#mock-n', '3'); await p.fill('#mock-min', '10'); await p.click('#mock-setup button');
  assert(await p.locator('#mock-qs .qrow').count() === 3, 'Simulation: 3 Fragen');
  assert((await p.locator('#mock-timer').innerText()).includes('10:00') || (await p.locator('#mock-timer').innerText()).includes('09:5'), 'Timer läuft');
  await p.locator('#mock-qs textarea').first().fill('Fixkosten durch Deckungsbeitrag');
  await shot(p, 'mock.png');
  await p.click('#mock-submit');
  const ids = await p.locator('[data-grade][value="1"]').evaluateAll(els => els.map(e => e.dataset.grade));
  await p.check(`[data-grade="${ids[0]}"][value="1"]`); await p.check(`[data-grade="${ids[1]}"][value="0.5"]`); await p.check(`[data-grade="${ids[2]}"][value="0"]`);
  assert((await p.locator('#mock-result').innerText()).includes('50 %'), 'Simulation: Selbstbewertung 50 %');
  await p.click('#mock-save');
  assert((await p.locator('#sessions').innerText()).includes('50 %'), 'Verlauf enthält Simulation');
  // Spickzettel + Druck
  await p.click('#tab-sheet');
  assert((await p.locator('#sheet').innerText()).includes('→ BEP = Fixkosten / DB'), 'Spickzettel mit Musterlösung');
  await p.emulateMedia({ media: 'print' });
  assert(await p.locator('#sheet').isVisible() && await p.locator('.tabs').isHidden() && await p.locator('#view-import').isHidden(), 'Druckansicht: nur Spickzettel');
  await p.emulateMedia({ media: 'screen' });
  // Backup / Persistenz
  await p.reload(); await p.click('#tab-import');
  assert(await p.locator('#q-list .qrow').count() === 13, 'Persistenz nach Reload');
  await p.click('#tab-data');
  const [bk] = await Promise.all([p.waitForEvent('download'), p.click('#btn-json')]); const bkp = await bk.path();
  await p.click('#btn-clear'); await p.click('#tab-import');
  assert((await p.locator('#q-list').innerText()).includes('Noch keine'), 'Alles löschen');
  await p.click('#tab-data'); await p.setInputFiles('#import-json', bkp); await p.waitForTimeout(300); await p.click('#tab-import');
  assert(await p.locator('#q-list .qrow').count() === 13, 'Backup-Import');
  await p.click('#tab-data'); await p.click('#btn-sample'); await p.click('#tab-freq');
  assert((await p.locator('#mod-select').innerText()).includes('(fiktiv)'), 'Fiktives Beispielmodul');
  await shot(p, 'frequency.png');
  await p.click('#tab-freq'); await p.keyboard.press('ArrowRight'); assert(await p.locator('#tab-drill').getAttribute('aria-selected') === 'true', 'Tabs per Pfeiltaste');
  await p.context().close();
  const m = await page(390, 844);
  for (const f of ['index.html', 'app.html', 'checkout.html']) { await m.goto(B + f); if (f === 'app.html') { await m.click('#tab-data'); await m.click('#btn-sample'); await m.click('#tab-import'); } assert(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Mobil ohne horizontales Scrollen: ' + f); }
  await m.goto(B + 'app.html'); await m.click('#tab-freq'); await shot(m, 'mobile.png'); await m.context().close();
  assert(external.length === 0, 'Keine externen Requests' + (external.length ? ': ' + external.join(', ') : ''));
  console.log(errors.length ? 'JS-FEHLER:\n' + errors.join('\n') : '\nKeine JS-Fehler in der Konsole.');
  await browser.close(); srv.close(); if (errors.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
