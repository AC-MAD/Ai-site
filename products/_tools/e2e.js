const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); } }); }).listen(8765);
const B = 'http://localhost:8765/';
const assert = (c, m) => { if (!c) throw new Error('FAIL: ' + m); console.log('  ✓', m); };
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  async function page(w = 1280, h = 900) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    p.on('dialog', d => d.accept());
    return p;
  }
  const shot = async (p, prod, name) => { fs.mkdirSync(path.join(root, prod, 'docs'), { recursive: true }); await p.screenshot({ path: path.join(root, prod, 'docs', name), fullPage: false }); };

  for (const prod of ['wg-kasse', 'trainerdesk', 'dhbw-klausur-engine']) {
    console.log(prod + ': Landing & Checkout');
    const p = await page();
    await p.goto(B + prod + '/index.html');
    assert(await p.locator('h1').count() === 1, 'genau eine H1');
    for (const id of ['#features', '#preise', '#faq']) assert(await p.locator(id).count() === 1, 'Sektion ' + id);
    await shot(p, prod, 'landing.png');
    await p.goto(B + prod + '/checkout.html?plan=' + (prod === 'trainerdesk' ? 'verein' : prod === 'wg-kasse' ? 'wg-flat' : 'semester'));
    assert(await p.locator('.demo-banner').innerText().then(t => t.includes('DEMO')), 'Demo-Banner sichtbar');
    assert(await p.locator('input[type=text],input[type=email],input[type=tel],input[autocomplete*=cc]').count() === 0, 'keine Eingabefelder für Zahlungs-/Personendaten');
    await p.click('button[type=submit]');
    assert(await p.locator('#form-error').innerText().then(t => t.includes('Demo')), 'Bestätigung erforderlich');
    await p.check('#ack'); await p.click('button[type=submit]');
    assert(await p.locator('#success').isVisible(), 'Demo-Erfolgsseite');
    await shot(p, prod, 'checkout.png');
    await p.goto(B + prod + '/app.html');
    assert((await p.locator('#plan-pill').innerText()).startsWith('Demo-Plan'), 'App zeigt Demo-Plan');
    await p.context().close();
  }

  console.log('wg-kasse: App');
  { const p = await page();
    await p.goto(B + 'wg-kasse/app.html');
    for (const n of ['Alex', 'Sam', 'Robin']) { await p.fill('#member-name', n); await p.press('#member-name', 'Enter'); }
    assert(await p.locator('#member-list .chip').count() === 3, '3 Mitglieder');
    await p.fill('#exp-desc', 'Einkauf'); await p.fill('#exp-amount', '84,60'); await p.click('#expense-form button[type=submit]');
    await p.fill('#exp-desc', 'Internet'); await p.fill('#exp-amount', '39,99'); await p.selectOption('#exp-payer', { label: 'Sam' }); await p.click('#expense-form button[type=submit]');
    await p.check('input[name=mode][value=custom]');
    await p.fill('#exp-desc', 'Pizza'); await p.fill('#exp-amount', '42'); await p.selectOption('#exp-payer', { label: 'Robin' });
    const ins = p.locator('[data-share]'); await ins.nth(0).fill('12'); await ins.nth(1).fill('18'); await ins.nth(2).fill('10');
    await p.click('#expense-form button[type=submit]');
    assert((await p.locator('#exp-error').innerText()).includes('müssen den Betrag'), 'Fehler bei falscher Summe');
    await ins.nth(2).fill('12'); await p.click('#expense-form button[type=submit]');
    const s = await p.locator('#settle-list').innerText();
    assert(s.includes('Sam → Alex: 19,54 €') && s.includes('Robin → Alex: 11,53 €'), 'Ausgleich korrekt: ' + s.replace(/\n/g, ' | '));
    await shot(p, 'wg-kasse', 'app.png');
    await p.reload();
    assert(await p.locator('#expense-table tbody tr').count() === 3, 'Daten nach Reload erhalten (localStorage)');
    await p.locator('#settle-list button[data-pay]').first().click(); await p.locator('#settle-list button[data-pay]').first().click();
    assert((await p.locator('#settle-list').innerText()).includes('ausgeglichen'), 'Nach Ausgleich alles ausgeglichen');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btn-csv')]);
    assert(dl.suggestedFilename() === 'wg-kasse.csv', 'CSV-Download');
    await p.context().close();
    const m = await page(390, 844); await m.goto(B + 'wg-kasse/app.html'); await m.click('#btn-demo');
    assert(await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Mobil: kein horizontales Scrollen');
    await shot(m, 'wg-kasse', 'mobile.png'); await m.context().close();
  }

  console.log('trainerdesk: App');
  { const p = await page();
    await p.goto(B + 'trainerdesk/app.html');
    await p.click('#tab-groups'); await p.fill('#g-name', 'U12 Fußball'); await p.fill('#g-rate', '15'); await p.click('#group-form button[type=submit]');
    for (const n of ['Mia', 'Leon']) { await p.fill('form[data-add-p] input', n); await p.click('form[data-add-p] button'); }
    assert(await p.locator('#group-list .chip').count() === 2, '2 Teilnehmende');
    await p.click('#tab-sessions');
    const month = await p.inputValue('#r-month');
    await p.fill('#s-date', month + '-02'); await p.fill('#s-start', '17:00'); await p.fill('#s-end', '18:30');
    await p.click('#all-present'); await p.click('#session-form button[type=submit]');
    await p.fill('#s-date', month + '-09'); await p.fill('#s-start', '17:00'); await p.fill('#s-end', '16:00'); await p.click('#session-form button[type=submit]');
    assert((await p.locator('#s-error').innerText()).includes('Ende'), 'Validierung Endzeit');
    await p.fill('#s-end', '18:00'); await p.locator('input[name=att]').first().check(); await p.click('#session-form button[type=submit]');
    await p.click('#tab-report');
    const r = await p.locator('#report').innerText();
    assert(r.includes('2,50') && r.includes('37,50 €') && r.includes('75 %'), 'Abrechnung: 2,5 h, 37,50 €, 75 % Anwesenheit');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#r-csv')]);
    const csv = fs.readFileSync(await dl.path(), 'utf8');
    assert(csv.includes('Summe;;;;;2,50;;37,50'), 'CSV-Summe korrekt');
    await p.click('#tab-settings'); await p.click('#btn-demo'); await p.click('#tab-report');
    await shot(p, 'trainerdesk', 'app.png');
    await p.keyboard.press('ArrowLeft'); assert(await p.locator('#tab-groups').getAttribute('aria-selected') === 'true', 'Tabs per Pfeiltaste');
    await p.context().close();
    const m = await page(390, 844); await m.goto(B + 'trainerdesk/app.html');
    assert(await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Mobil: kein horizontales Scrollen');
    await shot(m, 'trainerdesk', 'mobile.png'); await m.context().close();
  }

  console.log('klausur-engine: App');
  { const p = await page();
    await p.goto(B + 'dhbw-klausur-engine/app.html');
    assert(await p.locator('#set-list article').count() === 1, 'Beispielset vorhanden');
    await shot(p, 'dhbw-klausur-engine', 'library.png');
    await p.click('button[data-start]'); await p.click('#start-form button[type=submit]');
    assert((await p.locator('#timer').innerText()).includes('15:0') || (await p.locator('#timer').innerText()).includes('14:5'), 'Timer läuft (15 Min.)');
    const sample = require(path.join(root, 'dhbw-klausur-engine', 'sample-set.js'));
    for (let i = 0; i < sample.questions.length; i++) {
      const q = sample.questions[i];
      if (q.type === 'mc') { const pick = i < 4 ? q.correct : [0]; for (const c of pick) await p.locator('input[name=mc]').nth(c).check(); }
      else await p.fill('#open-answer', 'Es geht um Redundanz und Anomalien sowie Schulden.');
      if (i === 2) await shot(p, 'dhbw-klausur-engine', 'exam.png');
      if (i < sample.questions.length - 1) await p.click('#btn-next');
    }
    await p.click('#btn-submit');
    let sum = await p.locator('#result-summary').innerText();
    assert(sum.includes('5 / 14'), 'Vorläufig 5/14 (Fragen 1–4 richtig): ' + sum.split('\n')[1]);
    assert(sum.includes('2 offene Frage'), '2 offene Fragen ausstehend');
    await p.locator('input[data-self][value="1"]').nth(0).check();
    await p.locator('input[data-self][value="0.5"]').nth(1).check();
    sum = await p.locator('#result-summary').innerText();
    assert(sum.includes('9 / 14'), 'Nach Selbstbewertung 9/14');
    assert((await p.locator('#btn-retry-mistakes').innerText()).includes('(4)'), '4 Fehler zum Wiederholen');
    await p.evaluate(() => window.scrollTo(0, 0)); await shot(p, 'dhbw-klausur-engine', 'result.png');
    await p.click('#btn-retry-mistakes'); await p.uncheck('#opt-timed'); await p.click('#start-form button[type=submit]');
    assert((await p.locator('#question').innerText()).includes('von 4'), 'Fehlertraining mit 4 Fragen');
    await p.click('#btn-submit'); await p.click('[data-go=library]:visible');
    assert(await p.locator('#history tbody tr').count() === 2, 'Verlauf hat 2 Versuche');
    // Timer-Ablauf
    await p.click('button[data-start]'); await p.fill('#opt-minutes', '1'); await p.click('#start-form button[type=submit]');
    await p.evaluate(() => { const c = JSON.parse(localStorage.getItem('klausurengine.current')); c.endAt = Date.now() + 1500; localStorage.setItem('klausurengine.current', JSON.stringify(c)); });
    await p.reload(); await p.waitForTimeout(2500);
    assert(await p.locator('#view-result').isVisible(), 'Automatische Abgabe bei Zeitablauf (auch nach Reload)');
    // Editor + Export/Import
    await p.click('[data-go=library]:visible'); await p.click('#btn-new'); await p.click('#editor-form button[type=submit]');
    assert((await p.locator('#e-errors').innerText()).includes('Titel fehlt'), 'Editor-Validierung');
    await p.fill('#e-title', 'Mein Set'); await p.fill('#qp-0', '2+2?'); await p.locator('[data-opt]').nth(0).fill('4'); await p.locator('[data-opt]').nth(1).fill('5');
    await p.locator('[data-correct]').nth(0).check(); await p.click('#add-open'); await p.fill('#qp-1', 'Erkläre X'); await p.fill('#qs-1', 'X ist Y');
    await p.click('#editor-form button[type=submit]');
    assert(await p.locator('#set-list article').count() === 2, 'Neues Set gespeichert');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btn-export-all')]);
    await p.setInputFiles('#import-file', await dl.path());
    await p.waitForTimeout(300);
    assert(await p.locator('#set-list article').count() === 4, 'Import nach Export: 4 Sets');
    await p.context().close();
    const m = await page(390, 844); await m.goto(B + 'dhbw-klausur-engine/app.html');
    assert(await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Mobil: kein horizontales Scrollen');
    await m.goto(B + 'dhbw-klausur-engine/index.html');
    assert(await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'Landing mobil ok');
    await m.context().close();
  }
  console.log(errors.length ? 'JS-FEHLER:\n' + errors.join('\n') : '\nKeine JS-Fehler in der Konsole.');
  await browser.close(); srv.close();
  if (errors.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
