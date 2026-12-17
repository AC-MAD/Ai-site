const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), P = 'pauschalepilot';
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' };
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(8768);
const B = 'http://localhost:8768/' + P + '/';
const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); console.log('  ✓', m); };
(async () => {
  const browser = await chromium.launch(), errors = [];
  async function page(w = 1280, h = 900) { const ctx = await browser.newContext({ viewport: { width: w, height: h } }); const p = await ctx.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text())); p.on('dialog', d => d.accept()); return p; }
  const shot = (p, n) => (fs.mkdirSync(path.join(root, P, 'docs'), { recursive: true }), p.screenshot({ path: path.join(root, P, 'docs', n) }));
  const Y = new Date().getFullYear();
  let p = await page();
  await p.goto(B + 'index.html');
  assert(await p.locator('h1').count() === 1, 'Landing: eine H1');
  for (const id of ['#features', '#preise', '#faq']) assert(await p.locator(id).count() === 1, 'Landing: ' + id);
  assert((await p.locator('#preise').innerText()).includes('2,99 €'), 'Preis 2,99 € sichtbar');
  await shot(p, 'landing.png');
  await p.goto(B + 'checkout.html?plan=pro');
  assert((await p.locator('.demo-banner').innerText()).includes('DEMO'), 'Checkout: DEMO-Banner');
  assert(await p.locator('input[type=text],input[type=email],input[type=tel],input[autocomplete*=cc]').count() === 0, 'Checkout: keine Zahlungs-/Personendatenfelder');
  await p.check('#ack'); await p.click('button[type=submit]');
  assert(await p.locator('#success').isVisible(), 'Checkout: Demo-Erfolg');
  await shot(p, 'checkout.png');

  await p.goto(B + 'app.html');
  assert((await p.locator('#plan-pill').innerText()).includes('Pro'), 'App zeigt Demo-Plan Pro');
  const add = async (date, payer, amt, cat = 'uebungsleiter', note = '') => { await p.fill('#e-date', date); await p.fill('#e-payer', payer); await p.fill('#e-amount', amt); await p.selectOption('#e-cat', cat); await p.fill('#e-note', note); await p.click('#e-submit'); };
  await add(`${Y}-01-10`, 'Schwimmverein A', '1.000,00');
  assert((await p.locator('#ul-alert').innerText()).includes('grünen Bereich'), 'Stufe ok');
  await add(`${Y}-02-10`, 'Turnverein B', '1700');
  assert((await p.locator('#ul-alert').innerText()).includes('81,8 %'), 'Warnung ab 80 %');
  await add(`${Y}-03-10`, 'Turnverein B', '450');
  assert((await p.locator('#ul-alert').innerText()).includes('Fast ausgeschöpft'), 'Warnung ab 95 %');
  await add(`${Y}-04-10`, 'Schwimmverein A', '150');
  assert((await p.locator('#ul-alert').innerText()).includes('genau ausgeschöpft'), 'Stufe 100 %');
  await add(`${Y}-05-10`, 'schwimmverein a', '200');
  const al = await p.locator('#ul-alert').innerText();
  assert(al.includes('200,00 € überschritten') && al.includes('keine Steuerberatung'), 'Überschreitung mit Hinweis');
  assert(await p.locator('#ul-bar').getAttribute('aria-valuenow') === '100', 'Progressbar ARIA gedeckelt bei 100');
  await add(`${Y}-05-15`, 'Förderverein C', '100', 'ehrenamt', 'Kasse; "Prüfung"');
  await p.fill('#e-date', ''); await p.click('#e-submit');
  assert((await p.locator('#e-error').innerText()).includes('Datum'), 'Validierung Datum');
  await p.fill('#e-date', `${Y}-06-01`); await p.fill('#e-payer', 'X'); await p.fill('#e-hours', '8'); await p.fill('#e-rate', '15');
  assert(await p.inputValue('#e-amount') === '120,00', 'Stunden × Satz → Betrag');
  await p.fill('#e-hours', ''); await p.fill('#e-rate', ''); await p.fill('#e-amount', '');
  const payers = await p.locator('#payer-table tbody tr').allInnerTexts();
  assert(payers.length === 3 && payers[0].includes('Turnverein B') && payers.some(r => r.includes('Schwimmverein A (3)')), 'Zahler gruppiert (case-insensitiv)');
  assert((await p.locator('#month-table tbody tr').count()) === 12, 'Monatsübersicht 12 Zeilen');
  assert((await p.locator('#k-total').innerText()) === '3.600,00 €', 'Gesamtsumme inkl. Ehrenamt');
  assert((await p.locator('#forecast').innerText()).includes('Ø'), 'Prognose angezeigt');
  // Bearbeiten & Löschen
  await p.locator('#entry-table button[data-edit]').last().click();
  await p.fill('#e-amount', '900'); await p.click('#e-submit');
  assert((await p.locator('#k-ul').innerText()) === '3.400,00 €', 'Bearbeiten aktualisiert Summe');
  await p.locator('#entry-table button[data-del]').nth(1).click();
  assert((await p.locator('#entry-table tbody tr').count()) === 5, 'Löschen');

  // CSV
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btn-csv')]);
  const csv = fs.readFileSync(await dl.path(), 'utf8');
  assert(csv.includes('Datum;Zahler/Verein;Kategorie;Betrag (EUR);Notiz') && csv.includes('"Kasse; ""Prüfung"""'), 'CSV-Export korrekt escaped');
  // JSON Roundtrip
  const [bk] = await Promise.all([p.waitForEvent('download'), p.click('#btn-json')]);
  const bkPath = await bk.path();
  await p.click('#btn-clear');
  assert((await p.locator('#entry-table').innerText()).includes('Keine Einträge'), 'Alles löschen');
  await p.setInputFiles('#import-json', bkPath); await p.waitForTimeout(300);
  assert((await p.locator('#entry-table tbody tr').count()) === 5, 'Backup-Import stellt 5 Einträge wieder her');
  await p.reload();
  assert((await p.locator('#entry-table tbody tr').count()) === 5, 'Persistenz nach Reload');
  // Jahreswechsel
  await p.selectOption('#year', String(Y + 1));
  assert((await p.locator('#k-ul').innerText()) === '0,00 €', 'Neues Jahr startet bei 0');
  await p.selectOption('#year', String(Y));
  // Einstellungen
  await p.click('summary'); await p.fill('#set-ul', '4000'); await p.click('#settings-form button');
  assert((await p.locator('#ul-alert').innerText()).includes('Achtung'), 'Eigener Freibetrag wirkt');
  await p.fill('#set-ul', '3300'); await p.click('#settings-form button');
  await p.click('#btn-demo');
  assert((await p.locator('#payer-table').innerText()).includes('(fiktiv)'), 'Beispieldaten als fiktiv markiert');
  await p.waitForTimeout(3000); await p.evaluate(() => scrollTo(0, 0)); await shot(p, 'app.png');
  await p.emulateMedia({ media: 'print' });
  assert(await p.locator('#entry-form').isHidden() && await p.locator('#print-title').isVisible(), 'Druckansicht: Formular aus, Titel an');
  await p.emulateMedia({ media: 'screen' });
  await p.context().close();
  const m = await page(390, 844);
  for (const f of ['index.html', 'app.html', 'checkout.html']) { await m.goto(B + f); if (f === 'app.html') await m.click('#btn-demo'); assert(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Mobil ohne horizontales Scrollen: ' + f); }
  await m.goto(B + 'app.html'); await shot(m, 'mobile.png');
  await m.context().close();
  console.log(errors.length ? 'JS-FEHLER:\n' + errors.join('\n') : '\nKeine JS-Fehler in der Konsole.');
  await browser.close(); srv.close(); if (errors.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
