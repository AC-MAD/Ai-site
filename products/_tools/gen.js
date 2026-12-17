// Erzeugt index.html (Landingpage) + checkout.html aus einer Produkt-Config.
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const c = require(path.resolve(dir, 'product.config.js'));
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const head = (title, desc) => `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${c.emoji}</text></svg>">
<link rel="stylesheet" href="assets/base.css">
<style>:root{--accent:${c.accent};--accent-soft:${c.accentSoft}}</style>
</head>
<body>
<a class="skip" href="#main">Zum Inhalt springen</a>`;
const header = active => `<header class="site"><div class="wrap">
  <a class="brand" href="index.html"><span class="logo" aria-hidden="true">${c.logo}</span>${esc(c.name)}</a>
  <nav class="main" aria-label="Hauptnavigation"><ul>
    <li><a href="index.html#features"${active==='home'?'':''}>Funktionen</a></li>
    <li><a href="index.html#preise">Preise</a></li>
    <li><a href="index.html#faq">FAQ</a></li>
    <li><a href="app.html">App öffnen</a></li>
  </ul></nav>
</div></header>`;
const footer = `<footer class="site"><div class="wrap">
  <span>© 2026 ${esc(c.name)} · Alle Rechte vorbehalten</span>
  <span>${c.disclaimer ? esc(c.disclaimer) + ' · ' : ''}Impressum: [PLATZHALTER] · Datenschutz: Daten bleiben lokal im Browser</span>
</div></footer>`;

const pricing = c.plans.map(p => `<article class="card price${p.featured?' featured':''}" aria-labelledby="plan-${p.id}">
      ${p.featured?'<span class="badge">Beliebt</span>':''}
      <h3 id="plan-${p.id}">${esc(p.name)}</h3>
      <div class="amount">${esc(p.price)} <small>${esc(p.per)}</small></div>
      <p>${esc(p.tagline)}</p>
      <ul>${p.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
      <a class="btn${p.featured?'':' secondary'}" href="${p.id==='free'?'app.html':'checkout.html?plan='+p.id}">${p.id==='free'?'Kostenlos starten':esc(p.name)+' wählen (Demo)'}</a>
    </article>`).join('\n    ');

const index = `${head(c.name + ' – ' + c.claim, c.description)}
${header('home')}
<main id="main">
<section class="hero"><div class="wrap">
  <div>
    <span class="eyebrow">${esc(c.eyebrow)}</span>
    <h1>${esc(c.headline)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <div class="cta">
      <a class="btn" href="app.html">App kostenlos öffnen</a>
      <a class="btn secondary" href="#preise">Preise ansehen</a>
    </div>
    <p class="muted" style="font-size:.9rem;margin-top:1rem">Ohne Anmeldung · Daten bleiben auf deinem Gerät · Läuft im Browser</p>
  </div>
  <div class="mock" aria-hidden="true">${c.heroMock}</div>
</div></section>

<section class="block" id="features"><div class="wrap">
  <h2>Funktionen</h2>
  <p class="sub">${esc(c.featuresSub)}</p>
  <div class="grid">
    ${c.features.map(f=>`<article class="card"><div class="icon" aria-hidden="true">${f[0]}</div><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></article>`).join('\n    ')}
  </div>
</div></section>

<section class="block" style="background:var(--surface)"><div class="wrap">
  <h2>So funktioniert’s</h2>
  <div class="grid">
    ${c.steps.map((s,i)=>`<article class="card"><h3>${i+1}. ${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join('\n    ')}
  </div>
</div></section>

<section class="block" id="preise"><div class="wrap">
  <h2>Preise</h2>
  <p class="sub">Transparent und monatlich kündbar. Hinweis: Dies ist ein Produkt-Prototyp – der Checkout ist eine Demo, es findet keine echte Zahlung statt.</p>
  <div class="grid">
    ${pricing}
  </div>
</div></section>

<section class="block" id="faq"><div class="wrap">
  <h2>Häufige Fragen</h2>
  ${c.faq.map(q=>`<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('\n  ')}
</div></section>
</main>
${footer}
</body>
</html>
`;

const checkout = `${head('Demo-Checkout – ' + c.name, 'Demo-Checkout für ' + c.name + ' – keine echte Zahlung.')}
<div class="demo-banner" role="note">DEMO-CHECKOUT · Keine echte Zahlung · Es werden keine Zahlungsdaten erhoben</div>
${header('checkout')}
<main id="main" class="app-main"><div class="wrap" style="max-width:820px">
  <h1>Tarif wählen <span class="plan-pill">Demo</span></h1>
  <p class="note">Dies ist ein <strong>Demo-Checkout</strong> zur Veranschaulichung. Es wird nichts berechnet, es gibt keine Kartenfelder und es werden keine persönlichen Daten übertragen. Der gewählte Demo-Tarif wird nur lokal in deinem Browser gespeichert.</p>
  <form id="checkout-form" class="panel" novalidate>
    <fieldset style="border:0;padding:0;margin:0">
      <legend style="font-weight:800;font-size:1.1rem;margin-bottom:.7rem">1. Tarif</legend>
      <div class="plans">
        ${c.plans.filter(p=>p.id!=='free').map((p,i)=>`<div class="plan-opt"><input type="radio" name="plan" id="p-${p.id}" value="${p.id}"${i===0?' checked':''}><label for="p-${p.id}"><strong>${esc(p.name)}</strong>${esc(p.price)} ${esc(p.per)}<br><span class="muted">${esc(p.tagline)}</span></label></div>`).join('\n        ')}
      </div>
    </fieldset>
    <h2 style="font-size:1.1rem;margin:1.4rem 0 .4rem">2. Zusammenfassung</h2>
    <p id="summary" aria-live="polite" style="font-weight:700"></p>
    <p class="muted" style="font-size:.9rem">Zahlungsart: <em>entfällt in der Demo</em></p>
    <label style="display:flex;gap:.55rem;align-items:flex-start;font-weight:500;margin:1rem 0"><input type="checkbox" id="ack" style="margin-top:.3rem"> Mir ist klar, dass dies nur eine Demo ist und kein Vertrag zustande kommt.</label>
    <p id="form-error" class="neg" role="alert" style="min-height:1.2em"></p>
    <button class="btn" type="submit">Demo-Kauf abschließen</button>
    <a class="btn ghost" href="index.html#preise">Zurück zu den Preisen</a>
  </form>
  <section id="success" class="panel success" hidden>
    <div class="big" aria-hidden="true">✅</div>
    <h2 tabindex="-1">Demo erfolgreich!</h2>
    <p>Du hast den Tarif <strong id="success-plan"></strong> im Demo-Modus gewählt.<br>Demo-Referenz: <code id="demo-ref"></code></p>
    <p class="muted">Es wurde nichts bezahlt und nichts gebucht. In der App wird der Demo-Tarif angezeigt.</p>
    <p><a class="btn" href="app.html">Zur App</a> <button class="btn secondary" type="button" id="reset-plan">Demo-Tarif zurücksetzen</button></p>
  </section>
</div></main>
${footer}
<script>window.CHECKOUT_CONFIG=${JSON.stringify({storageKey:c.planKey,plans:c.plans.filter(p=>p.id!=='free').map(p=>({id:p.id,name:p.name,priceLabel:p.price+' '+p.per}))})};</script>
<script src="assets/checkout.js"></script>
</body>
</html>
`;
fs.mkdirSync(path.join(dir,'assets'),{recursive:true});
fs.writeFileSync(path.join(dir,'index.html'), index);
fs.writeFileSync(path.join(dir,'checkout.html'), checkout);
for (const f of ['base.css','checkout.js']) fs.copyFileSync(path.join(__dirname,'..','_shared',f), path.join(dir,'assets',f));
console.log('generated', dir);
