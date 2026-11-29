// 【稽核】CSS 靜態分析（不開瀏覽器）：寫死顏色沒有深色覆寫、沒用到的選擇器、同屬性覆寫、重複宣告、!important。
// 執行：node tests/audit/css-audit.mjs（約 1 秒）。「沒用到」是字串搜尋判斷，動態組出的 class 會誤判；見健檢報告 A-10。
// CSS 靜態分析：寫死顏色未覆寫、未使用選擇器、重複規則、!important
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const css = readFileSync(join(ROOT, 'styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
const lineOf = (idx) => css.slice(0, idx).split('\n').length;

// 簡易解析：rules = { selectors, body, line, media }
const rules = [];
function parse(text, offset, media) {
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf('{', i);
    if (open < 0) break;
    const prelude = text.slice(i, open).trim();
    // 找對應的 }
    let depth = 1, j = open + 1;
    while (j < text.length && depth) { if (text[j] === '{') depth++; else if (text[j] === '}') depth--; j++; }
    const body = text.slice(open + 1, j - 1);
    if (prelude.startsWith('@media') || prelude.startsWith('@supports') || prelude.startsWith('@container') || prelude.startsWith('@layer')) parse(body, offset + open + 1, prelude);
    else if (prelude.startsWith('@keyframes') || prelude.startsWith('@font-face')) rules.push({ at: prelude, body, line: lineOf(offset + i + (text.slice(i, open).length - text.slice(i, open).trimStart().length)), media });
    else rules.push({ selectors: prelude.split(',').map((s) => s.trim()).filter(Boolean), body, line: lineOf(offset + open), media });
    i = j;
  }
}
parse(css, 0, null);
const styleRules = rules.filter((r) => r.selectors);
console.log('rules', styleRules.length, 'keyframes/font-face', rules.length - styleRules.length);

const important = (css.match(/!important/g) || []).length;
console.log('!important', important);
[...css.matchAll(/!important/g)].forEach((m) => console.log('  important at', lineOf(m.index), css.slice(css.lastIndexOf('\n', m.index) + 1, css.indexOf('\n', m.index)).trim()));

// 寫死顏色
const colorProps = /^(color|background|background-color|border|border-(top|bottom|left|right)(-color)?|border-color|outline(-color)?|fill|stroke|box-shadow|text-shadow|caret-color|accent-color|text-decoration-color)$/;
const colorRe = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|\b(white|black)\b/g;
const isDark = (sel) => /data-theme="?dark|prefers-color-scheme:\s*dark/.test(sel);
const darkSelectors = new Set();
for (const r of styleRules) for (const s of r.selectors) if (isDark(s) || (r.media && /dark/.test(r.media))) darkSelectors.add(s.replace(/:root\[data-theme="dark"\]\s*/g, '').replace(/html\[data-theme="dark"\]\s*/g, '').trim());
const darkRoot = (s) => s.replace(/:root\[data-theme="dark"\]\s*/g, '').trim();
// 基底選擇器（去掉 :root 前綴）有沒有深色版本
const hard = [];
for (const r of styleRules) {
  if (r.selectors.every((s) => isDark(s)) || r.selectors.includes(':root')) continue;
  const decls = r.body.split(';').map((d) => d.trim()).filter(Boolean);
  for (const d of decls) {
    const k = d.slice(0, d.indexOf(':')).trim();
    let v = d.slice(d.indexOf(':') + 1).trim();
    if (!colorProps.test(k) || k.startsWith('--')) continue;
    // 移除 var(--x, fallback) 的 fallback
    const stripped = v.replace(/var\([^()]*(\([^()]*\))?[^()]*\)/g, '');
    const colors = stripped.match(colorRe);
    if (!colors) continue;
    const covered = r.selectors.every((s) => darkSelectors.has(s));
    if (!covered) hard.push({ line: r.line, sel: r.selectors.join(', ').slice(0, 90), prop: k, val: v.slice(0, 80), media: r.media });
  }
}
// 只挑「亮色」數值（淺底、白、深字）較可能在深色模式出問題
function lum(c) {
  let m;
  if ((m = c.match(/^#([0-9a-f]{3,8})$/i))) { let h = m[1]; if (h.length <= 4) h = h.split('').map((x) => x + x).join(''); const n = parseInt(h.slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; }
  if ((m = c.match(/^rgba?\(([^)]*)\)$/))) { const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; }
  if (c === 'white') return [255, 255, 255, 1];
  if (c === 'black') return [0, 0, 0, 1];
  return null;
}
const bright = hard.filter((h) => /background/.test(h.prop) && (h.val.match(colorRe) || []).some((c) => { const l = lum(c); return l && l[3] > 0.6 && (l[0] + l[1] + l[2]) / 3 > 215; }));
const darkText = hard.filter((h) => h.prop === 'color' && (h.val.match(colorRe) || []).some((c) => { const l = lum(c); return l && l[3] > 0.6 && (l[0] + l[1] + l[2]) / 3 < 90; }));
console.log('hardcoded color decls without dark override', hard.length);
console.log('  bright backgrounds:', bright.length);
bright.forEach((h) => console.log('   ', h.line, h.sel, '|', h.prop, h.val));
console.log('  dark text colors:', darkText.length);
darkText.forEach((h) => console.log('   ', h.line, h.sel, '|', h.prop, h.val));

// 未使用的 class / id
const sources = [readFileSync(join(ROOT, 'index.html'), 'utf8'), readFileSync(join(ROOT, 'app.js'), 'utf8')];
for (const dir of ['js', 'data', 'data/topics', 'data/chat']) for (const f of readdirSync(join(ROOT, dir))) if (f.endsWith('.js')) sources.push(readFileSync(join(ROOT, dir, f), 'utf8'));
const src = sources.join('\n');
const tokens = new Map();
for (const r of styleRules) for (const s of r.selectors) for (const m of s.matchAll(/([.#])([A-Za-z_][\w-]*)/g)) {
  const key = m[1] + m[2]; if (!tokens.has(key)) tokens.set(key, r.line);
}
const unused = [];
for (const [key, line] of tokens) {
  const name = key.slice(1);
  if (/^[0-9a-f]{3,6}$/i.test(name) && key[0] === '#') continue;
  const re = new RegExp(`(^|[^\\w-])${name.replace(/-/g, '\\-')}($|[^\\w-])`);
  if (!re.test(src)) {
    // 動態組字：前綴-${…}
    const parts = name.split('-');
    let dyn = false;
    for (let k = parts.length - 1; k > 0; k--) { const pre = parts.slice(0, k).join('-') + '-'; if (src.includes(pre + '${') || src.includes(`'${pre}' +`) || src.includes(`"${pre}"`) || src.includes(`\`${pre}`)) { dyn = true; break; } }
    unused.push({ key, line, dyn });
  }
}
console.log('selector tokens', tokens.size, 'not found in HTML/JS', unused.length, '(of which maybe dynamic', unused.filter((u) => u.dyn).length, ')');
unused.filter((u) => !u.dyn).forEach((u) => console.log('  ', u.line, u.key));
console.log('  maybe-dynamic:', unused.filter((u) => u.dyn).map((u) => u.key).join(' '));

// 重複：完全相同的選擇器（同 media）出現多次
const bySel = new Map();
for (const r of styleRules) { const k = (r.media || '') + '|' + r.selectors.join(','); if (!bySel.has(k)) bySel.set(k, []); bySel.get(k).push(r); }
const dups = [...bySel].filter(([, v]) => v.length > 1);
console.log('selectors defined in multiple blocks (same media)', dups.length);
// 同一選擇器、同屬性在不同區塊被覆寫
let overrides = 0; const overList = [];
for (const [k, v] of dups) {
  const seen = new Map();
  for (const r of v) for (const d of r.body.split(';')) { const p = d.slice(0, d.indexOf(':')).trim(); if (!p) continue; if (seen.has(p)) { overrides++; overList.push(`${k.split('|')[1].slice(0, 60)} { ${p} } L${seen.get(p)} → L${r.line}`); } else seen.set(p, r.line); }
}
console.log('same selector+property re-declared in a later block', overrides);
overList.slice(0, 40).forEach((s) => console.log('  ', s));
// 完全相同的宣告區塊（不同選擇器）
const byBody = new Map();
for (const r of styleRules) { const b = r.body.replace(/\s+/g, ' ').trim(); if (b.length < 60) continue; if (!byBody.has(b)) byBody.set(b, []); byBody.get(b).push(r); }
const sameBody = [...byBody].filter(([, v]) => v.length > 1);
console.log('identical declaration blocks (>=60 chars) used by multiple rules', sameBody.length);
sameBody.sort((a, b) => b[1].length - a[1].length).slice(0, 10).forEach(([b, v]) => console.log('  x' + v.length, v.map((r) => 'L' + r.line).join(','), b.slice(0, 80)));

// 新 CSS 功能
for (const [name, re] of [[':has(', /:has\(/g], ['@container', /@container/g], ['color-mix(', /color-mix\(/g], ['text-wrap', /text-wrap/g], ['backdrop-filter', /(?<!-webkit-)backdrop-filter/g], ['-webkit-backdrop-filter', /-webkit-backdrop-filter/g], ['inset:', /\binset:/g], ['aspect-ratio', /aspect-ratio/g], ['gap (flex)', /\bgap:/g], ['dvh/svh/lvh', /\d(dvh|svh|lvh)/g], ['clamp(', /clamp\(/g], [':focus-visible', /:focus-visible/g], [':where(/:is(', /:(where|is)\(/g], ['nesting &', /&[:.\s]/g], ['@layer', /@layer/g], ['oklch/oklab', /okl(ch|ab)\(/g], ['::backdrop', /::backdrop/g], ['scrollbar-gutter', /scrollbar-gutter/g], ['overscroll-behavior', /overscroll-behavior/g], ['field-sizing', /field-sizing/g], ['@starting-style', /@starting-style/g], ['transition-behavior/allow-discrete', /allow-discrete/g], ['interpolate-size', /interpolate-size/g], ['anchor', /anchor-name|position-anchor/g], ['light-dark(', /light-dark\(/g], ['@property', /@property/g], ['view-transition', /view-transition/g], ['scroll-timeline/animation-timeline', /animation-timeline|scroll-timeline/g], ['text-box', /text-box/g], ['-webkit-line-clamp', /line-clamp/g], ['mask', /\bmask(-image)?:/g], ['-webkit-mask', /-webkit-mask/g], ['user-select', /(?<!-webkit-)user-select/g], ['-webkit-user-select', /-webkit-user-select/g], ['scrollbar-width', /scrollbar-width/g], ['::-webkit-scrollbar', /::-webkit-scrollbar/g], ['image-rendering', /image-rendering/g], ['round()/mod()', /\b(round|mod|rem)\(/g], ['subgrid', /subgrid/g], ['@media (hover', /hover:\s*hover/g], ['translate:/rotate:/scale: (individual)', /^\s*(translate|rotate|scale):/gm], ['font-variant', /font-variant/g], ['math functions sin/cos', /\b(sin|cos|atan2)\(/g], ['contain-intrinsic', /contain-intrinsic/g], ['content-visibility', /content-visibility/g], ['@supports', /@supports/g], ['dialog:modal/:popover-open', /:modal|:popover-open/g], ['accent-color', /accent-color/g]]) {
  const ms = [...css.matchAll(re)];
  if (ms.length) console.log('feature', name, ms.length, 'first L' + lineOf(ms[0].index), ms.slice(0, 6).map((m) => 'L' + lineOf(m.index)).join(','));
}
