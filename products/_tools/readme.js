const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2]); const c = require(path.join(dir, 'product.config.js'));
const extra = fs.existsSync(path.join(dir, 'README.extra.md')) ? fs.readFileSync(path.join(dir, 'README.extra.md'), 'utf8') : '';
const shots = fs.readdirSync(path.join(dir, 'docs')).filter(f => f.endsWith('.png')).sort();
const md = `# ${c.name} – ${c.claim}

${c.description}

${c.disclaimer ? `> **Hinweis:** ${c.disclaimer}.\n\n` : ''}**Live:** https://ac-mad.github.io/${path.basename(dir)}/ · **App:** [app.html](https://ac-mad.github.io/${path.basename(dir)}/app.html) · **Demo-Checkout:** [checkout.html](https://ac-mad.github.io/${path.basename(dir)}/checkout.html)

## Funktionen

${c.features.map(f => `- **${f[1]}** – ${f[2]}`).join('\n')}

## Preise

| Tarif | Preis | Enthalten |
|---|---|---|
${c.plans.map(p => `| **${p.name}** | ${p.price} ${p.per} | ${p.features.join(' · ')} |`).join('\n')}

> Der Checkout (\`checkout.html\`) ist ein **klar gekennzeichneter Demo-Checkout**: Tarifauswahl + Demo-Erfolgsseite, **keine echte Zahlung, keine Karten- oder Personendatenfelder**. Der gewählte Demo-Tarif wird nur im localStorage gespeichert. In der Demo sind alle Funktionen freigeschaltet; mit „(geplant)“ markierte Punkte sind noch nicht umgesetzt.

## Nutzung

${c.steps.map((s, i) => `${i + 1}. **${s[0]}** – ${s[1]}`).join('\n')}

${extra}
## Screenshots

${shots.map(s => `![${s.replace('.png', '')}](docs/${s})`).join('\n')}

## Technik

- Vanilla HTML/CSS/JS, keine Abhängigkeiten, kein Build-Schritt, kein Backend
- Daten ausschließlich im \`localStorage\` des Browsers (JSON-Backup/Export möglich)
- Mobil-optimiert, Tastaturbedienung, sichtbarer Fokus, ARIA-Labels, Skip-Link
- Deutsche Oberfläche

| Datei | Zweck |
|---|---|
| \`index.html\` | Landingpage (Hero, Funktionen, Preise, FAQ) |
| \`app.html\`, \`app.js\` | Die App |
| \`logic.js\` | Reine Rechen-/Bewertungslogik (Browser + Node) |
| \`checkout.html\` | Demo-Checkout |
| \`tests/logic.test.js\` | Unit-Tests der Logik |

### Lokal starten & testen

\`\`\`bash
python3 -m http.server 8000
\`\`\`

\`\`\`bash
node tests/logic.test.js
\`\`\`

## Rechtliches

- Impressum: [PLATZHALTER]
- Alle Beispieldaten sind fiktiv. Es gibt keine echten Kund:innen, Bewertungen oder Ergebnisse.

## Lizenz

© 2026 AC-MAD. **Alle Rechte vorbehalten.** Siehe [LICENSE](LICENSE). Der Quellcode ist einsehbar, aber nicht zur Nutzung, Vervielfältigung oder Weiterverbreitung freigegeben.
`;
fs.writeFileSync(path.join(dir, 'README.md'), md);
fs.writeFileSync(path.join(dir, 'LICENSE'), `Copyright (c) 2026 AC-MAD. Alle Rechte vorbehalten. / All rights reserved.

Dieser Quellcode und alle zugehörigen Inhalte (Texte, Design, Grafiken) sind urheberrechtlich geschützt.
Ohne vorherige schriftliche Zustimmung des Rechteinhabers ist jede Nutzung, Vervielfältigung,
Veränderung oder Weiterverbreitung – ganz oder in Teilen – untersagt. Die öffentliche Einsehbarkeit
des Repositorys stellt keine Lizenzerteilung dar.

This source code and all related content are protected by copyright. No license is granted.
Any use, reproduction, modification or distribution without prior written permission is prohibited.
`);
console.log('README', dir);
