// 文字對比稽核：在頁面裡執行，供 a11y.mjs 與 palettes.mjs 共用。
export const contrastAudit = () => {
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
