// 【稽核】無障礙：可讀名稱、alt、對話框焦點與 Esc、Tab 焦點、文字對比（深淺兩模式）、prefers-reduced-motion 下仍在跑的動畫。
// 執行：node tests/audit/a11y.mjs > tests/results/a11y.json（約 3 分鐘）。只輸出數字；判讀見健檢報告 A-03、A-05、A-06。
// 無障礙探查：可讀名稱、alt、對話框焦點與 Esc、Tab 焦點樣式、對比、reduced-motion
const { launchBrowser, sleep } = await import('../lib/browser.mjs');
const browser = await launchBrowser();
const out = { names: {}, alt: {}, contrast: {}, dialogs: [], focus: {}, motion: {} };
const ROUTES = ['#/chart', '#/practice', '#/topics', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days', '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/fishing', '#/other/achievements'];
const nameAudit = () => {
  const vis = (el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
  const nm = (el) => {
    if (el.getAttribute('aria-label')?.trim()) return el.getAttribute('aria-label');
    const lb = el.getAttribute('aria-labelledby'); if (lb) return lb.split(' ').map((i) => document.getElementById(i)?.textContent || '').join(' ').trim();
    if (el.labels && el.labels.length) return [...el.labels].map((l) => l.textContent).join(' ').trim();
    const t = el.textContent.trim(); if (t) return t;
    const img = el.querySelector('img[alt]'); if (img && img.alt.trim()) return img.alt;
    return (el.getAttribute('title') || '').trim();
  };
  const p = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const noName = [], titleOnly = [];
  for (const el of document.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, [role=button], [tabindex]:not([tabindex="-1"]), canvas')) {
    if (!vis(el)) continue;
    const n = nm(el);
    if (!n) noName.push(p(el));
    else if (!el.getAttribute('aria-label') && !el.textContent.trim() && el.getAttribute('title')) titleOnly.push(p(el));
  }
  const imgs = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map(p);
  return { noName: [...new Set(noName)], titleOnly: [...new Set(titleOnly)], imgNoAlt: imgs };
};
const contrastAudit = () => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] ?? 1]; };
  const L = ([r, g, b]) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (top, bot) => { const a = top[3]; return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1]; };
  const bgOf = (el) => {
    const stack = [];
    for (let a = el; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.backgroundImage !== 'none' && !/^url/.test(s.backgroundImage)) return { unknown: 'gradient' };
      if (/^url/.test(s.backgroundImage)) return { unknown: 'image' };
      const c = parse(s.backgroundColor); if (c && c[3] > 0) { stack.push(c); if (c[3] >= 0.99) break; }
      if (a.tagName === 'DIALOG' && a.open && !stack.length) {}
    }
    let col = [255, 255, 255, 1];
    if (!stack.length || stack[stack.length - 1][3] < 0.99) col = parse(getComputedStyle(document.body).backgroundColor) || col;
    for (let i = stack.length - 1; i >= 0; i--) col = blend(stack[i], col);
    return { col };
  };
  const p = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const fails = [];
  let checked = 0, unknown = 0;
  for (const el of document.body.querySelectorAll('*')) {
    if (!el.getClientRects().length) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || Number(s.opacity) < 0.3) continue;
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    if (!text) continue;
    if (el.closest('[aria-hidden="true"], [disabled], .is-locked')) continue;
    const fg = parse(s.color); if (!fg) continue;
    const bg = bgOf(el);
    if (bg.unknown) { unknown++; continue; }
    const f = fg[3] < 1 ? blend(fg, bg.col) : fg;
    const l1 = L(f), l2 = L(bg.col);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    checked++;
    const size = parseFloat(s.fontSize), bold = Number(s.fontWeight) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    if (ratio < (large ? 3 : 4.5)) fails.push(`${ratio.toFixed(2)} ${p(el)} "${text.slice(0, 18)}" fg=${s.color} size=${size}`);
  }
  return { checked, unknown, fails: [...new Set(fails)].slice(0, 25), failCount: fails.length };
};
try {
  for (const scheme of ['dark', 'light']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, storage: { 'kana-practice-theme': scheme, 'kana-settings-v1': { dailyWordAutoOpen: false } } });
    for (const r of ROUTES) {
      await page.evaluate((r) => { location.hash = r; }, r); await sleep(250);
      if (scheme === 'dark') { const n = await page.evaluate(nameAudit); if (n.noName.length || n.titleOnly.length || n.imgNoAlt.length) out.names[r] = n; }
      const c = await page.evaluate(contrastAudit); out.contrast[`${scheme} ${r}`] = c;
    }
    // 對話框中的對比
    for (const [btn, id] of [['#settingsToggle', 'settingsDialog'], ['#dailyWordToggle', 'dailyWordDialog'], ['#chatToggle', 'chatDialog']]) {
      await page.click(btn); await sleep(1500);
      out.contrast[`${scheme} dialog ${id}`] = await page.evaluate(contrastAudit);
      if (scheme === 'dark') { const n = await page.evaluate(nameAudit); out.names['dialog ' + id] = n; }
      await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    }
    await page.close();
  }

  // 對話框：鍵盤開啟、焦點進入、Esc 關閉、焦點回到觸發按鈕
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const cases = [['#/topics', 'settingsToggle', 'settingsDialog'], ['#/topics', 'dailyWordToggle', 'dailyWordDialog'], ['#/topics', 'chatToggle', 'chatDialog'], ['#/topics', 'announcementCompose', 'announcementDialog'],
    ['#/other/fortune', 'openFortuneCollection', 'fortuneCollectionDialog'], ['#/other/fishing', 'openFishDex', 'fishDexDialog'], ['#/other/fishing', 'openBottleDex', 'bottleDexDialog'], ['#/other/fishing', 'openFishWeather', 'fishWeatherDialog'],
    ['#/topics/minna-lesson-1', 'startTopicExam', 'topicExamDialog'], ['#/chart', null, 'kanaStrokeDialog'], ['#/topics', null, 'majorExamDialog']];
  for (const [route, trig, id] of cases) {
    await page.evaluate((r) => { location.hash = r; }, route); await sleep(300);
    const sel = trig ? '#' + trig : id === 'kanaStrokeDialog' ? '.kana-card button' : '.major-exam-start';
    await page.evaluate((s) => document.querySelector(s)?.focus(), sel);
    await page.press('Enter'); await sleep(500);
    const st = await page.evaluate((id) => { const d = document.getElementById(id); const a = document.activeElement; return { open: d.open, focusInside: d.contains(a), active: a ? a.tagName + '#' + a.id + '.' + a.className : null }; }, id);
    // Tab 幾次是否還留在對話框內
    let escaped = false;
    for (let i = 0; i < 25; i++) { await page.press('Tab'); const inside = await page.evaluate((id) => document.getElementById(id).contains(document.activeElement) || document.activeElement === document.body, id); if (!inside) { escaped = true; break; } }
    await page.press('Escape'); await sleep(400);
    const after = await page.evaluate((id, s) => { const d = document.getElementById(id); const a = document.activeElement; return { closed: !d.open, focusBack: a === document.querySelector(s), active: a ? a.tagName + '#' + a.id + '.' + (a.className || '') : null, otherOpen: [...document.querySelectorAll('dialog[open]')].map((x) => x.id) }; }, id, sel);
    out.dialogs.push({ id, trig: sel, ...st, tabEscaped: escaped, ...after });
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
  }

  // Tab 走訪：焦點樣式
  for (const r of ['#/practice', '#/topics', '#/other/fishing', '#/topics/time']) {
    await page.evaluate((r) => { location.hash = r; document.activeElement?.blur(); window.scrollTo(0, 0); }, r); await sleep(300);
    const noRing = []; let stops = 0;
    for (let i = 0; i < 70; i++) {
      await page.press('Tab'); await sleep(15);
      const info = await page.evaluate(() => {
        const a = document.activeElement; if (!a || a === document.body) return null;
        const s = getComputedStyle(a);
        const ring = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || (s.boxShadow !== 'none');
        return { ring, el: a.tagName.toLowerCase() + (a.id ? '#' + a.id : '') + (typeof a.className === 'string' && a.className ? '.' + a.className.trim().split(/\s+/)[0] : ''), visible: a.getClientRects().length > 0 };
      });
      if (!info) continue; stops++;
      if (!info.ring) noRing.push(info.el);
      if (!info.visible) noRing.push('(invisible) ' + info.el);
    }
    out.focus[r] = { stops, noRing: [...new Set(noRing)] };
  }
  await page.close();

  // reduced motion：開著的動畫數
  for (const reduce of [false, true]) {
    const p2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await p2.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
    await p2.reload();
    for (const r of ['#/topics', '#/other/fishing', '#/other/achievements', '#/stats/usage', '#/chart']) {
      await p2.evaluate((r) => { location.hash = r; }, r); await sleep(800);
      out.motion[`${reduce ? 'reduce' : 'normal'} ${r}`] = await p2.evaluate(() => {
        const anims = document.getAnimations().filter((a) => a.playState === 'running');
        return { running: anims.length, infinite: [...new Set(anims.filter((a) => a.effect?.getTiming().iterations === Infinity).map((a) => (a.animationName || 'js') + '@' + (a.effect.target?.id || a.effect.target?.className || '').toString().slice(0, 40)))] };
      });
    }
    // 釣魚畫布是否仍在跑 rAF
    await p2.evaluate(() => { location.hash = '#/other/fishing'; }); await sleep(500);
    await p2.evaluate(() => { window.__raf = 0; const o = window.requestAnimationFrame; window.requestAnimationFrame = (f) => o((t) => { window.__raf++; f(t); }); });
    await sleep(1000);
    out.motion[`${reduce ? 'reduce' : 'normal'} fishing rAF/s`] = await p2.evaluate(() => window.__raf);
    await p2.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify(out, null, 1));
