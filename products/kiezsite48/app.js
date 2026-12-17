(function () {
  'use strict';
  var L = window.KSLogic, KEY = 'kiezsite48.v1';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var esc = L.esc;
  function uid() { return Math.random().toString(36).slice(2, 10); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 2600); }
  function download(name, text, type) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function blank() { return { checks: [], site: null }; }
  var state = (function () { try { return L.parseBackup(localStorage.getItem(KEY)); } catch (e) { return blank(); } })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast('Speichern nicht möglich.'); } }
  try { var p = JSON.parse(localStorage.getItem('kiezsite48.plan')); if (p && p.name) $('#plan-pill').textContent = 'Demo-Paket: ' + p.name; } catch (e) {}

  /* Tabs */
  var tabs = $$('[role=tab]');
  function selectTab(tab) { tabs.forEach(function (t) { var on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; }); if (tab.id === 'tab-saved') renderSaved(); if (tab.id === 'tab-site') renderPreview(); }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) { var j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : -1; if (j >= 0) { e.preventDefault(); tabs[j].focus(); selectTab(tabs[j]); } });
  });

  /* Check */
  $('#questions').innerHTML = L.QUESTIONS.map(function (q, i) {
    return '<fieldset class="q"><legend>' + (i + 1) + '. ' + esc(q.q) + ' <span class="muted" style="font-weight:500">(' + q.w + ' P.)</span></legend><div class="opts">' +
      [['ja', 'Ja'], ['teilweise', 'Teilweise'], ['nein', 'Nein'], ['unklar', 'Weiß nicht']].map(function (o) { return '<label><input type="radio" name="q-' + q.id + '" value="' + o[0] + '"> ' + o[1] + '</label>'; }).join('') + '</div></fieldset>';
  }).join('');
  function readCheck() {
    var answers = {}; L.QUESTIONS.forEach(function (q) { var r = document.querySelector('input[name="q-' + q.id + '"]:checked'); if (r) answers[q.id] = r.value; });
    return { id: $('#c-id').value || null, businessName: $('#c-name').value.trim(), city: $('#c-city').value.trim(), url: L.normalizeUrl($('#c-url').value), rawUrl: $('#c-url').value.trim(), category: $('#c-cat').value, answers: answers };
  }
  function renderCard() {
    var c = readCheck(), r = L.scoreAudit(c.answers);
    $('#card-meta').textContent = (c.businessName || 'Betrieb') + (c.city ? ', ' + c.city : '') + (c.url ? ' · ' + c.url : '') + ' · ' + new Date().toLocaleDateString('de-DE');
    $('#card-score').textContent = r.answered ? r.score : '–';
    var rt = $('#card-rating'); rt.textContent = r.rating; rt.className = 'rating ' + r.rating;
    $('#card-answered').textContent = r.answered + ' von ' + r.total + ' Fragen beantwortet';
    $('#card-result').innerHTML = '<table><tbody>' + r.items.map(function (i) { return '<tr><td style="font-size:.88rem">' + esc(i.q) + '</td><td class="res-' + i.answer + '" style="white-space:nowrap">' + ({ ja: '✔ Ja', teilweise: '◐ Teilweise', nein: '✘ Nein', unklar: '? unklar' })[i.answer] + '</td></tr>'; }).join('') + '</tbody></table>';
    $('#card-fixes').innerHTML = r.fixes.length ? r.fixes.map(function (f) { return '<li>' + esc(f.fix) + ' <span class="muted">(+' + f.lost + ' P.)</span></li>'; }).join('') : '<li class="muted" style="list-style:none;margin-left:-1.2rem">' + (r.answered ? 'Keine dringenden Punkte – sehr gut!' : 'Beantworte die Fragen, um Empfehlungen zu sehen.') + '</li>';
  }
  $('#check-form').addEventListener('change', renderCard); $('#check-form').addEventListener('input', renderCard);
  function fillCheck(c) {
    $('#c-id').value = c.id || ''; $('#c-name').value = c.businessName || ''; $('#c-city').value = c.city || ''; $('#c-url').value = c.rawUrl || c.url || ''; $('#c-cat').value = c.category || 'handwerk';
    $$('#questions input').forEach(function (r) { r.checked = (c.answers || {})[r.name.slice(2)] === r.value; }); $('#c-error').textContent = ''; renderCard();
  }
  $('#c-new').addEventListener('click', function () { fillCheck({}); $('#c-name').focus(); });
  $('#check-form').addEventListener('submit', function (e) {
    e.preventDefault(); var c = readCheck();
    if (!c.businessName) { $('#c-error').textContent = 'Bitte den Namen des Betriebs angeben.'; $('#c-name').focus(); return; }
    if (c.rawUrl && !c.url) { $('#c-error').textContent = 'Die Website-Adresse ist ungültig.'; $('#c-url').focus(); return; }
    $('#c-error').textContent = '';
    var i = state.checks.findIndex(function (x) { return x.id === c.id; });
    if (i >= 0) { c.date = state.checks[i].date; c.status = state.checks[i].status; state.checks[i] = c; } else { c.id = uid(); c.date = today(); c.status = 'audited'; state.checks.push(c); $('#c-id').value = c.id; }
    save(); toast('Check gespeichert.');
  });
  $('#btn-print-card').addEventListener('click', function () { document.body.classList.add('printing-card'); window.print(); setTimeout(function () { document.body.classList.remove('printing-card'); }, 500); });
  $('#btn-to-site').addEventListener('click', function () {
    var c = readCheck(); $('#s-name').value = c.businessName; $('#s-city').value = c.city;
    if (L.PRESETS[c.category]) { $('#s-preset').value = c.category; $('#s-color').value = L.PRESETS[c.category].color; }
    saveSite(); selectTab($('#tab-site')); $('#tab-site').focus();
  });

  /* Vorschau-Generator */
  var F = ['preset', 'color', 'name', 'city', 'tagline', 'intro', 'phone', 'email', 'address', 'services', 'hours', 'impressum'];
  function readSite() { var o = {}; F.forEach(function (k) { o[k === 'name' ? 'businessName' : k] = $('#s-' + k).value; }); return o; }
  function fillSite(o) { F.forEach(function (k) { var v = o[k === 'name' ? 'businessName' : k]; if (v != null) $('#s-' + k).value = v; }); }
  function saveSite() { state.site = readSite(); save(); renderPreview(); }
  var t;
  function renderPreview() {
    var c = readSite(), errs = L.validateConfig(Object.assign({}, c, { businessName: c.businessName || 'Ihr Betrieb' }));
    $('#s-error').textContent = errs.join(' ');
    $('#preview').srcdoc = L.buildSite(Object.assign({}, c, { businessName: c.businessName || 'Ihr Betrieb' }));
  }
  $('#s-preset').addEventListener('change', function () { $('#s-color').value = L.PRESETS[this.value].color; });
  $('#site-form').addEventListener('input', function () { clearTimeout(t); t = setTimeout(saveSite, 250); });
  $('#site-form').addEventListener('change', saveSite);
  function finalSite() { var c = readSite(), errs = L.validateConfig(c); if (errs.length) { $('#s-error').textContent = errs.join(' '); return null; } return { c: c, html: L.buildSite(c) }; }
  $('#btn-download').addEventListener('click', function () { var s = finalSite(); if (s) download(L.slug(s.c.businessName) + '.html', s.html, 'text/html;charset=utf-8'); });
  $('#btn-open').addEventListener('click', function () { var s = finalSite(); if (!s) return; var u = URL.createObjectURL(new Blob([s.html], { type: 'text/html;charset=utf-8' })); window.open(u, '_blank', 'noopener'); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); });

  /* Gespeicherte Checks */
  function renderSaved() {
    var list = state.checks.slice().sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
    $('#saved-table').innerHTML = list.length ? '<table><thead><tr><th scope="col">Datum</th><th scope="col">Betrieb</th><th scope="col" class="num">Score</th><th scope="col">Bewertung</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Aktionen</span></th></tr></thead><tbody>' + list.map(function (c) {
      var r = L.scoreAudit(c.answers);
      return '<tr><td>' + new Date(c.date + 'T00:00').toLocaleDateString('de-DE') + '</td><td><strong>' + esc(c.businessName) + '</strong><br><span class="muted" style="font-size:.85rem">' + esc([c.city, c.url].filter(Boolean).join(' · ')) + '</span></td><td class="num">' + (r.answered ? r.score : '–') + '</td><td><span class="rating ' + r.rating + '" style="margin:0">' + r.rating + '</span></td>' +
        '<td><label class="sr-only" for="st-' + c.id + '">Status ' + esc(c.businessName) + '</label><select id="st-' + c.id + '" data-status="' + c.id + '" style="min-width:130px">' + Object.keys(L.STATUS).map(function (k) { return '<option value="' + k + '"' + (c.status === k ? ' selected' : '') + '>' + L.STATUS[k] + '</option>'; }).join('') + '</select></td>' +
        '<td style="white-space:nowrap"><button class="btn small secondary" type="button" data-open="' + c.id + '">Öffnen</button> <button class="btn small danger" type="button" data-del="' + c.id + '" aria-label="Check ' + esc(c.businessName) + ' löschen">×</button></td></tr>';
    }).join('') + '</tbody></table>' : '<p class="empty">Noch keine gespeicherten Checks.</p>';
  }
  $('#saved-table').addEventListener('change', function (e) { var id = e.target.dataset.status; if (!id) return; state.checks.find(function (c) { return c.id === id; }).status = e.target.value; save(); toast('Status aktualisiert.'); });
  $('#saved-table').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var c = state.checks.find(function (x) { return x.id === (b.dataset.open || b.dataset.del); }); if (!c) return;
    if (b.dataset.del) { if (!confirm('Check „' + c.businessName + '“ löschen?')) return; state.checks = state.checks.filter(function (x) { return x !== c; }); save(); renderSaved(); return; }
    fillCheck(c); selectTab($('#tab-check')); $('#tab-check').focus();
  });
  $('#btn-csv').addEventListener('click', function () { download('kiezsite48-checks.csv', '\ufeff' + L.leadsCSV(state.checks), 'text/csv;charset=utf-8'); });
  $('#btn-json').addEventListener('click', function () { download('kiezsite48-backup.json', JSON.stringify(state, null, 2), 'application/json'); });
  $('#import-json').addEventListener('change', function () {
    var f = this.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () { try { state = L.parseBackup(r.result); save(); if (state.site) fillSite(state.site); renderSaved(); toast(state.checks.length + ' Checks geladen.'); } catch (e) { toast('Import fehlgeschlagen: ' + e.message); } };
    r.readAsText(f); this.value = '';
  });
  $('#btn-clear').addEventListener('click', function () { if (!confirm('Wirklich alle Checks und die Vorschau-Daten löschen?')) return; state = blank(); save(); fillCheck({}); renderSaved(); toast('Alle Daten gelöscht.'); });
  $('#btn-demo').addEventListener('click', function () {
    if (state.checks.length && !confirm('Vorhandene Checks durch fiktive Beispieldaten ersetzen?')) return;
    var mk = function (name, city, cat, url, ans, status) { var a = {}; L.QUESTIONS.forEach(function (q, i) { a[q.id] = ans[i]; }); return { id: uid(), date: today(), businessName: name, city: city, category: cat, url: url, rawUrl: url, answers: a, status: status }; };
    state.checks = [
      mk('Malerbetrieb Beispiel (fiktiv)', 'Musterstadt', 'handwerk', 'https://example.org', ['ja', 'nein', 'nein', 'teilweise', 'nein', 'ja', 'ja', 'teilweise', 'ja', 'unklar', 'nein'], 'audited'),
      mk('Physiopraxis Muster (fiktiv)', 'Beispielheim', 'praxis', 'https://example.com', ['ja', 'ja', 'ja', 'teilweise', 'ja', 'ja', 'ja', 'ja', 'teilweise', 'ja', 'ja'], 'pitched'),
      mk('Café Exempel (fiktiv)', 'Musterdorf', 'gastro', 'https://example.net', ['nein', 'nein', 'nein', 'nein', 'teilweise', 'nein', 'nein', 'ja', 'teilweise', 'ja', 'nein'], 'audited')
    ];
    state.site = { preset: 'handwerk', color: '#1f4e79', businessName: 'Malerbetrieb Beispiel (fiktiv)', city: 'Musterstadt', tagline: 'Malerarbeiten aus Meisterhand', intro: 'Fiktiver Beispielbetrieb zur Demonstration der Vorlage.', phone: '01234 567890', email: 'kontakt@example.org', address: 'Beispielstraße 1\n12345 Musterstadt', services: 'Innenanstrich\nFassadengestaltung\nTapezierarbeiten', hours: 'Mo–Fr: 7–17 Uhr\nSa: nach Vereinbarung', impressum: '' };
    save(); fillSite(state.site); fillCheck(state.checks[0]); renderSaved(); toast('Fiktive Beispieldaten geladen.');
  });

  if (state.site) fillSite(state.site);
  renderCard(); renderPreview();
})();
