// 跨檔案程式結構的靜態檢查（不開瀏覽器，約 3 秒）：
//  1. 每個 JS 檔語法正確（node --check）
//  2. index.html 載入的檔案都存在；js/、data/ 下的 .js 都有被載入
//  3. 不同檔案的頂層宣告（function/const/let/var/class、window.X =）沒有同名
//  4. 沒有引用任何檔案都沒定義、也不是瀏覽器內建的全域名稱
//  5. 載入順序：頂層程式（含預設參數以外、在載入時就執行的呼叫，遞迴追進被呼叫的函式）沒有用到排在後面才載入的檔案
//  6. getElementById / querySelector('#…') 用到的 id 都存在於 index.html 或由 JS 建立；index.html 沒有重複 id
//  7. PROJECT_CONTEXT.md 檔案結構表寫的「排在 X 之後／之前」與 index.html 實際順序一致
//  8. 所有腳本能在 Node vm 裡載入（只給 localStorage 替身、不給 DOM；去掉 app.js 最後的 init()），
//     並檢查成就條件的 value 都由 computeAchievementValues 提供、flag 都有程式設定
// 執行：node tests/structure/static-structure.test.mjs
// 掃描用的斷詞器在 ./js-scan.mjs（簡化版，不是完整解析器；寧可少報）。
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { ROOT } from '../lib/browser.mjs';
import { analyze, topLevelDecls, scriptOrder, KEYWORDS } from './js-scan.mjs';

let failed = 0;
const fail = (title, items) => { failed++; console.log(`✗ ${title}`); for (const x of items.slice(0, 30)) console.log('   ', x); };
const pass = (title) => console.log(`✓ ${title}`);
const check = (title, items) => (items.length ? fail(title, items) : pass(title));

const files = scriptOrder(ROOT);
const read = (f) => readFileSync(join(ROOT, f), 'utf8');

// 1. 語法
check('語法（node --check）', files.filter((f) => existsSync(join(ROOT, f))).flatMap((f) => {
  try { execFileSync(process.execPath, ['--check', join(ROOT, f)], { stdio: 'pipe' }); return []; } catch (e) { return [`${f}: ${String(e.stderr).split('\n').slice(0, 4).join(' ')}`]; }
}));

// 2. 檔案載入
const onDisk = ['js', 'data', 'data/chat', 'data/topics'].flatMap((dir) => readdirSync(join(ROOT, dir)).filter((n) => n.endsWith('.js')).map((n) => `${dir}/${n}`));
check('index.html 載入的檔案都存在、js/ data/ 下的檔案都有載入', [
  ...files.filter((f) => !existsSync(join(ROOT, f))).map((f) => `不存在：${f}`),
  ...onDisk.filter((f) => !files.includes(f)).map((f) => `沒有載入：${f}`),
]);

// 3. 頂層宣告
const parsed = files.map((f, idx) => ({ f, idx, t: analyze(read(f), f).tokens }));
const G = new Map();
const dups = [];
for (const p of parsed) {
  const add = (name, kind, line) => {
    if (G.has(name)) { const g = G.get(name); if (g.file !== p.f || kind !== 'window') dups.push(`${name}：${g.file}:${g.line}（${g.kind}）與 ${p.f}:${line}（${kind}）`); return; }
    G.set(name, { file: p.f, idx: p.idx, line, kind });
  };
  for (const d of topLevelDecls(p.t)) add(d.name, d.kind, d.line);
  const t = p.t;
  for (let i = 0; i < t.length - 3; i++) if (t[i].value === 'window' && t[i + 1].value === '.' && t[i + 2].type === 'ident' && t[i + 3].value === '=' && t[i - 1]?.value !== '.') if (!G.has(t[i + 2].value)) G.set(t[i + 2].value, { file: p.f, idx: p.idx, line: t[i].line, kind: 'window' });
}
// 已知：js/announcement.js 用 const announcementMessages 遮蔽資料檔的 window.announcementMessages（刻意的，執行正常），
// 但資料檔若改成 const 宣告就會 SyntaxError 讓整個 announcement.js 載入失敗。列為警告、不算失敗。
const knownShadow = ['announcementMessages'];
const shadowWarnings = dups.filter((d) => knownShadow.some((n) => d.startsWith(`${n}：`)));
check(`頂層名稱沒有跨檔衝突（共 ${G.size} 個全域名稱）`, dups.filter((d) => !shadowWarnings.includes(d)));
for (const w of shadowWarnings) console.log(`  ⚠ 已知的遮蔽：${w}`);

// 4. 未定義的全域：瀏覽器內建清單用 vm 的全域加上常見 Web API 名稱（保守：只回報看起來是程式自己的名稱）
const browserGlobals = new Set([...Object.getOwnPropertyNames(globalThis), 'window', 'document', 'navigator', 'location', 'history', 'localStorage', 'sessionStorage',
  'speechSynthesis', 'SpeechSynthesisUtterance', 'requestAnimationFrame', 'cancelAnimationFrame', 'getComputedStyle', 'matchMedia', 'Image', 'Element', 'HTMLElement',
  'Node', 'NodeFilter', 'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'CustomEvent', 'Event', 'KeyboardEvent', 'DOMParser', 'XMLSerializer', 'CSS',
  'devicePixelRatio', 'innerWidth', 'innerHeight', 'scrollTo', 'alert', 'confirm', 'Option', 'HTMLDialogElement', 'HTMLCanvasElement', 'OffscreenCanvas', 'Path2D', 'SVGElement', 'screen', 'visualViewport', 'Audio', 'AudioContext', 'webkitAudioContext', 'FileReader', 'Blob', 'Notification']);
const localNames = (t) => {
  const s = new Set();
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (x.type === 'ident' && ['const', 'let', 'var', 'function', 'class'].includes(x.value)) {
      let j = i + 1; if (t[j]?.value === '*') j++;
      if (t[j]?.type === 'ident') s.add(t[j].value);
      else if (t[j]?.value === '{' || t[j]?.value === '[') { const base = t[j].depth; for (let k = j + 1; k < t.length && t[k].depth > base; k++) if (t[k].type === 'ident') s.add(t[k].value); }
      if (x.value !== 'function' && x.value !== 'class') { const base = x.depth; for (let k = j + 1; k < t.length && t[k].depth >= base; k++) { if (t[k].depth === base && t[k].value === ';') break; if (t[k].depth === base && t[k].value === ',' && t[k + 1]?.type === 'ident') s.add(t[k + 1].value); } }
    }
    if (x.value === '=>' && x.type === 'punct') {
      if (t[i - 1]?.type === 'ident') s.add(t[i - 1].value);
      else if (t[i - 1]?.value === ')') { let d = 0; for (let k = i - 1; k >= 0; k--) { if (t[k].value === ')') d++; else if (t[k].value === '(') { if (--d === 0) break; } else if (t[k].type === 'ident') s.add(t[k].value); } }
    }
    if (x.value === '(' && x.type === 'punct' && t[i - 1]?.type === 'ident' && !['if', 'for', 'while', 'switch', 'return', 'typeof'].includes(t[i - 1].value)) {
      let d = 0, k = i; for (; k < t.length; k++) { if (t[k].value === '(') d++; else if (t[k].value === ')') { if (--d === 0) break; } }
      if (t[k + 1]?.value === '{' || t[i - 1].value === 'catch' || t[i - 1].value === 'function' || t[i - 2]?.value === 'function') for (let q = i + 1; q < k; q++) if (t[q].type === 'ident') s.add(t[q].value);
    }
  }
  return s;
};
const paramMask = (t) => {
  const mask = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) {
    if (t[i].type !== 'punct' || t[i].value !== '(') continue;
    let d = 0, k = i; for (; k < t.length; k++) { if (t[k].type === 'punct' && t[k].value === '(') d++; else if (t[k].type === 'punct' && t[k].value === ')') { if (--d === 0) break; } }
    const after = t[k + 1], before = t[i - 1];
    if (after?.value === '=>' || (after?.value === '{' && before?.type === 'ident' && !['if', 'for', 'while', 'switch', 'catch', 'with'].includes(before.value))) mask.fill(1, i, k + 1);
  }
  return mask;
};
const isReference = (t, i) => {
  const x = t[i], prev = t[i - 1], next = t[i + 1];
  if (x.type !== 'ident' || KEYWORDS.has(x.value)) return false;
  if (prev?.type === 'punct' && (prev.value === '.' || prev.value === '?.')) return false;
  if (next?.value === ':' && x.frame === 'object' && (prev?.value === '{' || prev?.value === ',')) return false; // 物件鍵
  if ((x.frame === 'object' || x.frame === 'class') && next?.value === '(' && ['{', ',', '}', ';', 'async', 'static'].includes(prev?.value)) return false; // 方法簡寫
  return true;
};
const undefinedRefs = [];
const loadRisks = [];
const masks = new Map();
for (const p of parsed) {
  const locals = localNames(p.t);
  const mask = paramMask(p.t); masks.set(p.f, mask);
  for (let i = 0; i < p.t.length; i++) {
    if (!isReference(p.t, i)) continue;
    const name = p.t[i].value;
    if (!G.has(name) && !browserGlobals.has(name) && !locals.has(name)) undefinedRefs.push(`${p.f}:${p.t[i].line} ${name}`);
    const g = G.get(name);
    if (g && !p.t[i].inFunction && !mask[i] && g.idx > p.idx) loadRisks.push(`${p.f}:${p.t[i].line} 載入時用到 ${name}（${g.file}，較晚載入）`);
  }
}
check('沒有引用未定義的全域名稱', undefinedRefs);

// 5. 載入順序（遞迴追進載入時呼叫的函式）
const bodies = new Map();
for (const p of parsed) {
  const t = p.t;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (x.depth !== 0 || x.type !== 'ident') continue;
    let name = null, start = -1;
    if (x.value === 'function' && t[i + 1]?.type === 'ident') { name = t[i + 1].value; start = i + 2; }
    else if ((x.value === 'const' || x.value === 'let') && t[i + 1]?.type === 'ident' && t[i + 2]?.value === '=') {
      let j = i + 3; if (t[j]?.value === 'async') j++;
      if (t[j]?.value === 'function' || t[j]?.value === '(' || (t[j]?.type === 'ident' && t[j + 1]?.value === '=>')) { name = t[i + 1].value; start = j; }
    }
    if (!name) continue;
    const refs = new Set(); let seen = false;
    for (let k = start; k < t.length; k++) {
      const y = t[k];
      if (y.depth > 0 || (y.value === '=>' && y.depth === 0)) seen = true;
      if (seen && y.depth === 0 && !y.inFunction && y.value !== '=>') break;
      if (y.type === 'ident' && t[k - 1]?.value !== '.' && t[k - 1]?.value !== '?.') refs.add(y.value);
    }
    bodies.set(name, refs);
  }
}
for (const p of parsed) {
  const t = p.t, mask = masks.get(p.f);
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (x.type !== 'ident' || x.inFunction || mask[i] || t[i + 1]?.value !== '(' || !bodies.has(x.value) || !isReference(t, i) || t[i - 1]?.value === 'function') continue;
    const seen = new Set(); const stack = [[x.value, x.value]];
    while (stack.length) {
      const [fn, path] = stack.pop(); if (seen.has(fn)) continue; seen.add(fn);
      for (const r of bodies.get(fn) || []) {
        const g = G.get(r);
        if (g && g.idx > p.idx) loadRisks.push(`${p.f}:${x.line} 載入時呼叫 ${path} 會用到 ${r}（${g.file}，較晚載入）`);
        if (bodies.has(r) && !seen.has(r)) stack.push([r, `${path}→${r}`]);
      }
    }
  }
}
check('載入順序：頂層程式沒有用到較晚載入的檔案', [...new Set(loadRisks)]);

// 6. id
const html = read('index.html');
const htmlIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const htmlIdSet = new Set(htmlIds);
check('index.html 沒有重複的 id', htmlIds.filter((id, i) => htmlIds.indexOf(id) !== i));
const dynamicIds = new Set();
const usedIds = [];
for (const f of files) {
  const src = read(f);
  for (const m of src.matchAll(/\.id\s*=\s*['"`]([^'"`$]+)['"`]/g)) dynamicIds.add(m[1]);
  for (const m of src.matchAll(/\bid[=:]\s*["']([^"'$]+)["']/g)) dynamicIds.add(m[1]);
  src.split('\n').forEach((line, n) => {
    for (const m of line.matchAll(/getElementById\(\s*'([^']+)'\s*\)/g)) usedIds.push([m[1], `${f}:${n + 1}`]);
    for (const m of line.matchAll(/querySelector(?:All)?\(\s*['`]([^'`]+)['`]/g)) for (const s of m[1].matchAll(/#([A-Za-z][\w-]*)/g)) usedIds.push([s[1], `${f}:${n + 1}`]);
  });
}
check(`JS 用到的 id 都存在（${usedIds.length} 處）`, usedIds.filter(([id]) => !htmlIdSet.has(id) && !dynamicIds.has(id)).map(([id, at]) => `${at} #${id}`));
const ariaRefs = [...html.matchAll(/\s(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/));
check('index.html 的 aria-controls／aria-labelledby／for 指向的 id 都存在', ariaRefs.filter((id) => !htmlIdSet.has(id)));

// 7. PROJECT_CONTEXT.md 的載入順序說明
const ctx = read('PROJECT_CONTEXT.md');
const orderIssues = [];
for (const line of ctx.split('\n')) {
  const row = line.match(/^\|\s*`([^`]+\.js)`[^|]*\|(.*)\|\s*$/);
  if (!row || !files.includes(row[1])) continue;
  const self = files.indexOf(row[1]);
  for (const m of row[2].matchAll(/排在\s*`([^`]+)`\s*之後/g)) if (files.includes(m[1]) && files.indexOf(m[1]) > self) orderIssues.push(`${row[1]} 應排在 ${m[1]} 之後，實際在前`);
  for (const m of row[2].matchAll(/`([^`]+\.js)`\s*之前/g)) if (files.includes(m[1]) && files.indexOf(m[1]) < self) orderIssues.push(`${row[1]} 應排在 ${m[1]} 之前，實際在後`);
}
check('PROJECT_CONTEXT.md 檔案結構表的載入順序與 index.html 一致', orderIssues);

// 8. Node vm 載入與成就接線
const store = new Map();
const sandbox = {
  console, Intl, performance, setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {},
  localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear(), key: () => null, length: 0 },
};
sandbox.window = sandbox;
vm.createContext(sandbox);
const vmErrors = [];
for (const f of files) {
  let src = read(f);
  if (f === 'app.js') src = src.replace(/\ninit\(\);\s*$/, '\n');
  try { vm.runInContext(src, sandbox, { filename: f }); } catch (e) { vmErrors.push(`${f}: ${e.message}`); }
}
check('所有腳本能在沒有 DOM 的 Node vm 裡載入（純邏輯可直接在 Node 測）', vmErrors);
if (!vmErrors.length) {
  const result = vm.runInContext(`(() => {
    const values = computeAchievementValues();
    return { keys: Object.keys(values), achievements: achievementData.achievements.map((a) => ({ id: a.id, category: a.category, ...a.condition })), categories: achievementData.categories.map((c) => c.id) };
  })()`, sandbox);
  const allSrc = files.map(read).join('\n');
  const issues = [];
  const ids = result.achievements.map((a) => a.id);
  ids.forEach((id, i) => { if (ids.indexOf(id) !== i) issues.push(`成就 id 重複：${id}`); });
  for (const a of result.achievements) {
    if (!result.categories.includes(a.category)) issues.push(`${a.id}：分類 ${a.category} 不存在`);
    if (a.value && !result.keys.includes(a.value)) issues.push(`${a.id}：條件 value「${a.value}」沒有任何數據來源提供（永遠達不到）`);
    if (a.flag && !(allSrc.includes(`flags.${a.flag}`) || allSrc.includes(`'${a.flag}'`))) issues.push(`${a.id}：flag「${a.flag}」沒有任何程式設定`);
    if (!a.value && !a.flag) issues.push(`${a.id}：沒有條件`);
    if (a.value && !(a.target > 0)) issues.push(`${a.id}：target 不是正數`);
  }
  check(`成就條件都接得上數據來源（${result.achievements.length} 個成就、${result.keys.length} 個數值）`, issues);

  // 新增一課時要手動在 app.js 的 topicModules 登記；有載入卻沒登記的主題資料不會出現在任何地方。
  const topicFiles = files.filter((f) => f.startsWith('data/topics/'));
  const topicIssues = [];
  for (const f of topicFiles) {
    const names = topLevelDecls(parsed.find((p) => p.f === f).t).map((d) => d.name)
      .filter((n) => vm.runInContext(`typeof ${n} === 'object' && ${n} !== null && Array.isArray(${n}.lessons)`, sandbox));
    if (!names.length) topicIssues.push(`${f}：找不到主題物件（有 lessons 的頂層常數）`);
    for (const n of names) if (!vm.runInContext(`topicModules.includes(${n})`, sandbox)) topicIssues.push(`${f}：${n} 沒有登記在 app.js 的 topicModules`);
  }
  const topicIds = vm.runInContext('topicModules.map((t) => t.id)', sandbox);
  topicIds.forEach((id, i) => { if (topicIds.indexOf(id) !== i) topicIssues.push(`主題 id 重複：${id}`); });
  check(`data/topics/ 的主題都登記在 topicModules（${topicFiles.length} 個檔案）`, topicIssues);
}

console.log(failed ? `✗ ${failed} 項失敗` : '✓ 全部通過');
process.exitCode = failed ? 1 : 0;
