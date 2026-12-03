/* Abschnitte für 1.4.1: Die Vollversion lässt sich nicht umgehen.
   - Kopieren, Einfügen, Ausschneiden und Duplizieren (Element und Seite)
     erzeugen ohne Kauf keine gesperrten Elemente.
   - Beispielblatt: Koordinatensystem und QR-Code zum Ausprobieren, aber nicht
     ändern, kopieren oder als Vorlage mitnehmen.
   - Browser: frei nur auf localhost/127.0.0.1; auf fremder Adresse wie die
     App ohne Kauf, ?kauf=test und ein vermerkter Kauf wirken dort nicht.
   Wird von smoketest.js aufgerufen:
   await require('./test/neu-1.4.1.js')({ browser, base, check, section, OUT, path }) */
module.exports = async function neu141(T) {
  const { browser, base, check, section, OUT, path } = T;
  const kauf = base + '?kauf=test';

  async function open(url, ctxOpts = {}) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 1400, height: 900 }, serviceWorkers: 'block' }, ctxOpts));
    const pg = await ctx.newPage();
    const errs = [];
    pg.on('pageerror', e => errs.push('Seitenfehler: ' + e.message));
    pg.on('console', m => { if (m.type() === 'error') errs.push('Konsole: ' + m.text()); });
    await pg.addInitScript(() => { try { if (!localStorage.getItem('bw:prefs')) localStorage.setItem('bw:prefs', JSON.stringify({ mode: 'all', start: 'last' })); } catch (e) {} });
    return { ctx, pg, errs };
  }
  const helpers = pg => {
    const S = expr => pg.evaluate(`(async () => { const S = window.__bw.S, B = window.__bw; return (${expr}); })()`);
    const paywall = () => pg.locator('.dlg .voll').count().then(n => n === 1);
    const closePay = async () => { if (await paywall()) await pg.click('.dlg [data-voll="close"]'); };
    const toast = () => pg.evaluate(() => [...document.querySelectorAll('.tst span')].map(s => s.textContent).join(' | '));
    const clearToasts = () => pg.evaluate(() => document.querySelectorAll('.tst').forEach(t => t.remove()));
    const count = t => S(`S.objs.filter(o => o.type === '${t}').length`);
    const sel = expr => S(`(() => { const os = (${expr}); B.selectIds(os.map(o => o.id)); return os.length; })()`);
    const key = async k => { await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.keyboard.press(k); await pg.waitForTimeout(100); };
    return { S, paywall, closePay, toast, clearToasts, count, sel, key };
  };
  const COORD = `S.objs.filter(o => o.type === 'coord')`, QR = `S.objs.filter(o => o.type === 'qr')`;
  const TEXT1 = `S.objs.filter(o => o.type === 'text' && /Kreuze alle Geraden/.test(o.text)).slice(0, 1)`;

  /* ================================================================ */
  section('1.4.1 Gratis: Kopieren und Duplizieren gesperrter Elemente');
  {
    const { ctx, pg, errs } = await open(kauf);
    const { S, paywall, closePay, toast, clearToasts, count, sel, key } = helpers(pg);
    await pg.goto(kauf); await pg.waitForSelector('html[data-ready="1"]', { timeout: 20000 });
    await S('B.hideHome()');
    check('Gratis, Beispielblatt offen: Koordinatensystem und QR-Code da', !(await S('B.hasVoll()')) && (await count('coord')) === 1 && (await count('qr')) === 1);
    check('Beispielblatt: Koordinatensystem, QR-Code und Formel als Beispiel markiert', await S(`['coord', 'qr', 'formula'].every(t => S.objs.filter(o => o.type === t).every(o => o.demo === true)) && S.objs.filter(o => o.demo).length === 3`));
    check('Beispielblatt: Hinweistext nennt die Vollversion statt „Probiere den Export mit Lösungsblatt“',
      await S(`S.objs.some(o => o.type === 'text' && /gehören zur Vollversion/.test(o.text)) && !S.objs.some(o => o.type === 'text' && /Probiere den Export mit Lösungsblatt/.test(o.text))`));

    /* Kopieren (Strg+C) */
    await sel(COORD); await key('Control+c');
    check('Koordinatensystem kopieren: Hinweis, nichts in der Zwischenablage', await paywall() && !(await S('S.clip')));
    await closePay();
    await sel(QR); await key('Control+c');
    check('QR-Code kopieren: Hinweis „Hilfen und Lösungen“', await paywall() && /Hilfen und Lösungen/.test(await pg.textContent('.dlg .voll li.on')) && !(await S('S.clip')));
    await closePay();

    /* Duplizieren (Knopf in der Leiste und Strg+D) */
    await sel(COORD); await pg.click('#panel [data-act="dup"]');
    check('Koordinatensystem duplizieren (Knopf): Hinweis, kein zweites', await paywall() && (await count('coord')) === 1);
    await closePay();
    await sel(QR); await key('Control+d');
    check('QR-Code duplizieren (Strg+D): Hinweis, kein zweiter', await paywall() && (await count('qr')) === 1);
    await closePay();

    /* Gemischte Auswahl: nur das Freie kommt mit */
    const nText = await count('text');
    await clearToasts();
    await sel(`${COORD}.concat(${TEXT1})`); await key('Control+c');
    check('Gemischt kopieren: kein Hinweis-Dialog, Meldung „außen vor“, nur der Text in der Zwischenablage',
      !(await paywall()) && /außen vor/.test(await toast()) && (await S(`S.clip && S.clip.objs.length === 1 && S.clip.objs[0].type === 'text'`)), await toast());
    await S('B.selectIds([])'); await key('Control+v');
    check('Einfügen: ein Text mehr, kein zweites Koordinatensystem', (await count('text')) === nText + 1 && (await count('coord')) === 1);
    await clearToasts();
    await sel(`${COORD}.concat(${TEXT1})`); await key('Control+d');
    check('Gemischt duplizieren: nur der Text, Meldung „außen vor“', (await count('text')) === nText + 2 && (await count('coord')) === 1 && /außen vor/.test(await toast()) && !(await paywall()));

    /* Ausschneiden: Gesperrtes bleibt liegen, statt verloren zu gehen */
    const nT2 = await count('text');
    await sel(`${COORD}.concat(S.objs.filter(o => o.type === 'text').slice(-1))`); await key('Control+x');
    check('Gemischt ausschneiden: Text weg und in der Zwischenablage, Koordinatensystem bleibt', (await count('text')) === nT2 - 1 && (await count('coord')) === 1 && await S(`S.clip.objs.length === 1 && S.clip.objs[0].type === 'text'`));
    await sel(COORD); await key('Control+x');
    check('Nur Koordinatensystem ausschneiden: Hinweis, es bleibt liegen', await paywall() && (await count('coord')) === 1);
    await closePay();

    /* Freies bleibt frei */
    await clearToasts();
    await sel(TEXT1); await key('Control+c'); await S('B.selectIds([])'); await key('Control+v');
    check('Normale Elemente: kopieren und einfügen ohne Hinweis', !(await paywall()) && /Element kopiert\.$/.test((await toast()).split(' | ')[0]));

    /* Zwischenablage mit gesperrtem Inhalt (z. B. aus älterem Stand): wird beim Einfügen gefiltert */
    const nc = await count('coord');
    await S(`(() => { const o = ${COORD}[0]; S.clip = { objs: [JSON.parse(JSON.stringify(o))], imgs: {}, page: o.page, doc: S.docId }; })()`);
    await S('B.selectIds([])'); await S('B.pasteClip()');
    check('Einfügen gesperrter Elemente aus der Zwischenablage: Hinweis, nichts eingefügt', await paywall() && (await count('coord')) === nc);
    await closePay(); await S('S.clip = null');

    /* Seite duplizieren */
    const np = await S('S.pages.length'), nq = await count('qr');
    await S('B.selectIds([])'); await clearToasts();
    await S('B.dupPage()');
    const dp = await S(`(() => { const p = S.pages[S.pages.findIndex(p => p.id === S.cur)]; const os = S.objs.filter(o => o.page === p.id); return { n: S.pages.length, coord: os.filter(o => o.type === 'coord').length, qr: os.filter(o => o.type === 'qr').length, help: os.filter(o => (o.layer || 'base') !== 'base').length, text: os.filter(o => o.type === 'text').length }; })()`);
    check('Seite duplizieren: neue Seite ohne Koordinatensystem, QR-Code und Hilfen, Text kommt mit', dp.n === np + 1 && dp.coord === 0 && dp.qr === 0 && dp.help === 0 && dp.text > 3 && (await count('qr')) === nq, JSON.stringify(dp));
    check('Seite duplizieren: Meldung „außen vor“ mit Knopf', /Seite dupliziert\. .*außen vor/.test(await toast()) && (await pg.locator('.tst button').count()) >= 1, await toast());

    /* Geometrische Formen und Lösungsebene (z. B. aus einem erhaltenen Blatt) */
    await S(`(() => { const pid = S.pages[0].id; S.objs.push({ id: 'tri1', page: pid, type: 'shape', kind: 'triangle', layer: 'base', x: 300, y: 700, w: 60, h: 50, x1: 300, y1: 750, x2: 360, y2: 750, x3: 330, y3: 700, color: '#000000', sw: 1 }); S.objs.push({ id: 'rect1', page: pid, type: 'shape', kind: 'rect', layer: 'base', x: 400, y: 700, w: 60, h: 40, x1: 400, y1: 700, x2: 460, y2: 740, color: '#000000', sw: 1 }); B.renderObjs(pid); })()`);
    await sel(`S.objs.filter(o => o.id === 'tri1')`); await key('Control+d');
    check('Dreieck (Vollversion) duplizieren: Hinweis', await paywall() && (await S(`S.objs.filter(o => o.type === 'shape' && o.kind === 'triangle').length`)) === 1);
    await closePay();
    await sel(`S.objs.filter(o => o.id === 'rect1')`); await key('Control+d');
    check('Rechteck (frei) duplizieren: geht', !(await paywall()) && (await S(`S.objs.filter(o => o.type === 'shape' && o.kind === 'rect').length`)) === 2);
    check('Elemente auf Hilfe- und Lösungsebene gelten als gesperrt', await S(`B.lockFeat({ type: 'text', layer: 'help' }) === 'loesung' && B.lockFeat({ type: 'text', layer: 'sol' }) === 'loesung' && B.lockFeat({ type: 'text', layer: 'base' }) === null`));

    /* ================================================================ */
    section('1.4.1 Gratis: Beispielblatt – ausprobieren ja, mitnehmen nein');
    await sel(COORD);
    check('Koordinatensystem aus dem Beispiel: Eingaben gesperrt, Hinweis in der Leiste',
      await S(`[...document.querySelectorAll('#panel .demo-ro input, #panel .demo-ro button')].length > 5 && [...document.querySelectorAll('#panel .demo-ro input, #panel .demo-ro button')].every(x => x.disabled) && !!document.querySelector('#panel [data-act="voll-demo"]')`));
    const before = await S(`JSON.stringify(${COORD}[0].funcs) + ${COORD}[0].xmin`);
    await S(`B.applyProp('xmin', -8)`);
    check('Achsen ändern (direkt): Hinweis, nichts geändert', await paywall() && (await S(`JSON.stringify(${COORD}[0].funcs) + ${COORD}[0].xmin`)) === before);
    await closePay();
    await S(`(() => { const i = document.querySelector('#panel [data-fk="src"]'); i.disabled = false; i.value = 'x^2'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    check('Funktion ändern (auch wenn das Feld freigeschaltet wird): bleibt 2x - 1', (await S(`${COORD}[0].funcs[0].src`)) === '2x - 1');
    await pg.click('#panel [data-act="voll-demo"]');
    check('„Mehr zur Vollversion“ öffnet den Hinweis zu den Mathe-Werkzeugen', await paywall() && /Mathe-Werkzeuge/.test(await pg.textContent('.dlg .voll li.on')));
    await closePay();
    await sel(QR);
    check('QR-Code aus dem Beispiel: Inhalt nicht umstellbar', await S(`[...document.querySelectorAll('#panel .demo-ro button')].length >= 2 && [...document.querySelectorAll('#panel .demo-ro button')].every(x => x.disabled)`));
    await S(`B.applyProp('mode', 'text')`);
    check('QR-Inhalt direkt ändern: Hinweis, bleibt „Lösungen dieser Seite“', await paywall() && (await S(`${QR}[0].mode`)) === 'auto');
    await closePay();
    /* Verschieben und Löschen gehen */
    const xy = await S(`${COORD}[0].x`);
    await sel(COORD); await key('ArrowRight');
    check('Koordinatensystem verschieben geht', (await S(`${COORD}[0].x`)) > xy && !(await paywall()));

    /* Als Vorlage sichern: ohne Beispiel-Elemente */
    await S('B.selectIds([])'); await clearToasts();
    await S('B.saveTemplateDialog()'); await pg.fill('#tplName', 'Aus dem Beispiel'); await pg.click('.dlg [data-r="1"]'); await pg.waitForTimeout(300);
    const tpl = await S(`(async () => { const t = (await B.DB.listTpls()).find(t => t.name === 'Aus dem Beispiel'); const j = JSON.parse(await B.DB.getTpl(t.id)); return { coord: j.objs.filter(o => o.type === 'coord').length, qr: j.objs.filter(o => o.type === 'qr').length, formula: j.objs.filter(o => o.type === 'formula').length, text: j.objs.filter(o => o.type === 'text').length }; })()`);
    check('Vorlage aus dem Beispielblatt: ohne Koordinatensystem, QR-Code und Formel, Rest dabei', tpl.coord === 0 && tpl.qr === 0 && tpl.formula === 0 && tpl.text > 5, JSON.stringify(tpl));
    check('Vorlage: Meldung nennt, was fehlt', /nicht dabei/.test(await toast()), await toast());

    /* Lesefreundliche Kopie: ebenfalls ohne */
    const docBefore = await S('S.docId');
    await S('B.readableCopy()');
    check('Lesefreundliche Kopie des Beispiels: ohne Koordinatensystem und QR-Code', (await S('S.docId')) !== docBefore && (await count('coord')) === 0 && (await count('qr')) === 0);
    await S(`B.openStored('${docBefore}')`);

    /* Markierung übersteht Speichern, Neustart und Projektdatei */
    await S('B.flushSave()');
    await pg.reload(); await pg.waitForSelector('html[data-ready="1"]', { timeout: 20000 }); await S('B.hideHome()');
    check('Nach Neustart: bearbeitetes Beispielblatt, Koordinatensystem weiter gesperrt', (await S('S.docId')) === docBefore && await S(`${COORD}.length === 1 && ${COORD}[0].demo === true`));
    await sel(COORD); await key('Control+d');
    check('Nach Neustart: Duplizieren weiter gesperrt', await paywall() && (await count('coord')) === 1);
    await closePay();
    await S(`(async () => { const j = JSON.parse(B.projectJSON()); await B.loadProject(j); })()`);
    check('Projektdatei hin und zurück: Markierung bleibt', await S(`${COORD}.length === 1 && ${COORD}[0].demo === true && ${QR}[0].demo === true`));

    /* Erhaltenes Blatt (Koordinatensystem ohne Markierung): nutzen ja, vervielfältigen nein */
    await S(`(async () => { const j = JSON.parse(B.projectJSON()); j.objs.forEach(o => { delete o.demo; }); await B.loadProject(j); })()`);
    await sel(COORD);
    check('Erhaltenes Blatt: Koordinatensystem bearbeitbar (Vorhandenes bleibt bedienbar)', await S(`!document.querySelector('#panel .demo-ro') && !!document.querySelector('#panel [data-fk="src"]:not([disabled])')`));
    await key('Control+d');
    check('Erhaltenes Blatt: Koordinatensystem duplizieren gesperrt', await paywall() && (await count('coord')) === 1);
    await closePay();

    /* ================================================================ */
    section('1.4.1 Nach dem Testkauf geht alles');
    await S('B.selectIds([])');
    await S(`B.newSheet(true)`); await S('B.hideHome()');
    await S('B.vollDialog()'); await pg.click('.dlg [data-voll="buy"]'); await pg.click('.dlg [data-r="1"]'); await pg.waitForTimeout(200);
    check('Testkauf: freigeschaltet', await S('B.hasVoll()'));
    await sel(COORD);
    check('Beispiel-Koordinatensystem jetzt bearbeitbar', await S(`!document.querySelector('#panel .demo-ro') && !document.querySelector('#panel [data-act="voll-demo"]')`));
    await S(`B.applyProp('xmin', -5)`);
    check('Achsen ändern geht', (await S(`${COORD}[0].xmin`)) === -5 && !(await paywall()));
    await key('Control+d');
    check('Koordinatensystem duplizieren geht; die Kopie ist kein Beispiel mehr', (await count('coord')) === 2 && !(await paywall()) && await S(`${COORD}.filter(o => !o.demo).length === 1`));
    await sel(QR); await key('Control+c'); await S('B.selectIds([])'); await key('Control+v');
    check('QR-Code kopieren und einfügen geht', (await count('qr')) === 2 && !(await paywall()));
    const np2 = await S('S.pages.length'), nc2 = await count('coord');
    await S('B.selectIds([])'); await S(`S.cur = S.pages[0].id`); await S('B.dupPage()');
    check('Seite duplizieren: alles kommt mit', (await S('S.pages.length')) === np2 + 1 && (await count('coord')) === nc2 * 2);
    check('Keine Fehler (1.4.1 gratis und gekauft)', errs.length === 0, errs.slice(0, 3).join(' / '));
    await ctx.close();
  }

  /* ================================================================ */
  section('1.4.1 Browser auf fremder Adresse: wie die App ohne Kauf');
  {
    const origin = new URL(base).origin, FOREIGN = 'http://blattwerk.example';
    const { ctx, pg, errs } = await open(FOREIGN + '/index.html');
    await ctx.route(FOREIGN + '/**', async route => {
      const u = new URL(route.request().url());
      const r = await route.fetch({ url: origin + u.pathname + u.search });
      await route.fulfill({ response: r });
    });
    const { S, paywall, closePay } = helpers(pg);
    /* Vermerkter Kauf (z. B. von Hand in den Entwicklerwerkzeugen) zählt im Browser nicht */
    await pg.addInitScript(() => { try { localStorage.setItem('bw:voll', '1'); localStorage.setItem('bw:voll-test-konto', '1'); } catch (e) {} });
    await pg.goto(FOREIGN + '/index.html?kauf=test'); await pg.waitForSelector('html[data-ready="1"]', { timeout: 20000 });
    check('Fremde Adresse: keine Vollversion, trotz vermerktem Kauf und ?kauf=test', !(await S('B.hasVoll()')) && !(await S('B.Voll.owned')));
    check('Startbildschirm: Knopf „Vollversion“', (await pg.locator('#home [data-h="voll"]').count()) === 1);
    await S('B.hideHome()');
    check('Fremde Adresse: Schlösser an Formel, Koordinaten, QR-Code und „+ Lösung“', await S(`['formula','coord','qr'].every(t => document.querySelector('[data-tool="' + t + '"]').classList.contains('lk')) && document.querySelector('#viewSeg [data-vm="sol"]').classList.contains('lk')`));
    await pg.click('[data-tool="coord"]');
    check('Koordinatensystem-Werkzeug: Hinweis', await paywall() && (await S('S.tool')) === 'select');
    check('Hinweis im Browser: Vollversion gibt es in der App, kein Kaufen, kein Wiederherstellen', /in der Blattwerk-App/.test(await pg.textContent('.dlg .voll')) && (await pg.locator('.dlg [data-voll="buy"], .dlg [data-voll="restore"]').count()) === 0);
    await pg.screenshot({ path: path.join(OUT, 'vollversion-browser.png') });
    await closePay();
    await S('B.buyVoll()'); await S('B.restoreVoll()'); await pg.waitForTimeout(200);
    check('Kaufen und Wiederherstellen tun im Browser nichts', !(await S('B.hasVoll()')) && !(await paywall()) && (await pg.locator('.dlg').count()) === 0);
    await S(`B.selectIds(S.objs.filter(o => o.type === 'coord').map(o => o.id))`);
    await pg.evaluate(() => document.activeElement && document.activeElement.blur()); await pg.keyboard.press('Control+d');
    check('Fremde Adresse: Koordinatensystem duplizieren gesperrt', await paywall() && (await S(`S.objs.filter(o => o.type === 'coord').length`)) === 1);
    await closePay();
    const files = await (async () => {
      await pg.click('#btnExport');
      await pg.waitForSelector('.dlg input[data-v]', { timeout: 3000 });
      return S(`['help', 'solution'].map(v => document.querySelector('.dlg input[data-v="' + v + '"]').disabled)`);
    })();
    check('Fremde Adresse: Export mit Hilfen und Lösungsblatt ausgegraut', files.every(Boolean), JSON.stringify(files));
    await pg.click('.dlg [data-r="0"]');
    await S(`B.showHome('settings')`);
    check('Einstellungen: Abschnitt Vollversion ohne „Käufe wiederherstellen“', /Vollversion/.test(await pg.textContent('#home')) && (await pg.locator('#home [data-h="voll-restore"]').count()) === 0);
    check('Keine Fehler (fremde Adresse)', errs.length === 0, errs.slice(0, 3).join(' / '));
    await ctx.close();
  }
  {
    /* localhost bleibt Entwicklung: alles frei, Beispieltext wie bisher */
    const { ctx, pg, errs } = await open(base);
    const { S } = helpers(pg);
    await pg.goto(base); await pg.waitForSelector('html[data-ready="1"]', { timeout: 20000 });
    check('127.0.0.1 ohne ?kauf=test: alles frei, keine Schlösser', await S(`B.hasVoll() && !document.querySelector('.tool.lk')`));
    check('Beispielblatt mit Vollversion: Hinweis auf den Export mit Lösungsblatt', await S(`S.objs.some(o => o.type === 'text' && /Probiere den Export mit Lösungsblatt/.test(o.text))`));
    check('Keine Fehler (Entwicklung)', errs.length === 0, errs.slice(0, 3).join(' / '));
    await ctx.close();
  }
  {
    /* App-Adresse ohne Cordova (z. B. cordova.js nicht geladen): nie „Entwicklung“ */
    const origin = new URL(base).origin, APPURL = 'https://localhost';
    const { ctx, pg, errs } = await open(APPURL, { ignoreHTTPSErrors: true });
    await ctx.route(APPURL + '/**', async route => { const u = new URL(route.request().url()); await route.fulfill({ response: await route.fetch({ url: origin + u.pathname + u.search }) }); });
    const { S } = helpers(pg);
    await pg.goto(APPURL + '/index.html'); await pg.waitForSelector('html[data-ready="1"]', { timeout: 20000 });
    check('https://localhost ohne Cordova: gesperrt wie ohne Kauf', !(await S('B.hasVoll()')) && await S(`!!document.querySelector('.tool.lk')`));
    await ctx.close();
  }
};
