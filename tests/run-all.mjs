// 依序執行 tests/ 底下（不含 lib/、audit/、results/）所有 *.test.mjs，並和 tests/baseline.json 的已知失敗比對。
//
// 執行：
//   node tests/run-all.mjs                 全部（約 15 分鐘）
//   node tests/run-all.mjs timing          只跑路徑含「timing」的
//   node tests/run-all.mjs --quick         快速組：smoke、structure/static-structure、logic、content（約 2 分鐘）
//   node tests/run-all.mjs --strict        有任何失敗（含已知失敗）就回傳 1
//
// 結果分成三類：新失敗（退步，要處理）、已知失敗（baseline 裡有，照常）、已知失敗卻通過（可能已修好，去更新追蹤表與 baseline）。
// 沒有新失敗時回傳 0。每次的結果寫到 tests/results/run-<時間>-<commit>.json（不進 git）。
import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { spawnSync, execSync } from 'node:child_process';
import { ROOT } from './lib/browser.mjs';

const testsDir = join(ROOT, 'tests');
const args = process.argv.slice(2);
const quick = args.includes('--quick');
const strict = args.includes('--strict');
const filter = args.find((a) => !a.startsWith('--')) || '';
const QUICK = ['smoke.test.mjs', 'structure/static-structure.test.mjs', 'logic/', 'content/'];
const SKIP_DIRS = new Set(['lib', 'audit', 'results']);

const toPosix = (p) => p.split(sep).join('/');
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) { if (!SKIP_DIRS.has(name)) walk(full); continue; }
    if (!name.endsWith('.test.mjs')) continue;
    const rel = toPosix(relative(testsDir, full));
    if (filter && !rel.includes(filter)) continue;
    if (quick && !QUICK.some((q) => rel === q || rel.startsWith(q))) continue;
    files.push(rel);
  }
})(testsDir);

const baselinePath = join(testsDir, 'baseline.json');
const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : { knownFailures: [], summaryPatterns: [] };
const summaryPatterns = baseline.summaryPatterns || [];

// 一行失敗是否符合某筆已知失敗：有 id 就找「[id]」，否則找 match 字串。
const matches = (entry, line) => (entry.match ? line.includes(entry.match) : line.includes(`[${entry.id}]`));

const results = [];
for (const rel of files.sort()) {
  console.log(`\n=== ${rel}`);
  const started = Date.now();
  const res = spawnSync(process.execPath, [join(testsDir, rel)], { encoding: 'utf8', timeout: 10 * 60e3, maxBuffer: 64 * 1024 * 1024 });
  const output = `${res.stdout || ''}${res.stderr || ''}`;
  process.stdout.write(output);
  const failLines = output.split('\n').map((l) => l.trim()).filter((l) => l.startsWith('✗'))
    .filter((l) => !summaryPatterns.some((p) => l.includes(p)));
  const known = (baseline.knownFailures || []).filter((e) => e.file === rel);
  const knownHit = new Set();
  const unexpected = [];
  for (const line of failLines) {
    const entry = known.find((e) => matches(e, line));
    if (entry) knownHit.add(entry); else unexpected.push(line);
  }
  const ok = res.status === 0;
  // 測試失敗卻沒有任何 ✗ 行（例如當掉、逾時），整個檔案算新失敗，也不判斷「可能已修好」。
  const crashed = !ok && failLines.length === 0;
  if (crashed) unexpected.push(`（${res.error ? res.error.message : `結束碼 ${res.status}`}，沒有 ✗ 行，可能當掉或逾時）`);
  const maybeFixed = crashed ? [] : known.filter((e) => !knownHit.has(e));
  results.push({
    file: rel, ok, seconds: Number(((Date.now() - started) / 1000).toFixed(1)),
    newFailures: unexpected,
    knownFailures: [...knownHit].map((e) => e.issue),
    maybeFixed: maybeFixed.map((e) => `${e.issue}（${e.match || `[${e.id}]`}）`),
  });
}

let sha = 'unknown';
try {
  sha = execSync('git rev-parse --short HEAD', { cwd: ROOT, encoding: 'utf8' }).trim();
  if (execSync('git status --porcelain', { cwd: ROOT, encoding: 'utf8' }).trim()) sha += '-dirty';
} catch {}

console.log('\n=== 結果');
for (const r of results) {
  const mark = r.newFailures.length ? '✗' : r.ok ? '✓' : '○';
  const note = !r.ok && !r.newFailures.length ? `  已知失敗：${[...new Set(r.knownFailures)].join('、')}` : '';
  console.log(`${mark} ${r.file} (${r.seconds}s)${note}`);
}
const newFailures = results.flatMap((r) => r.newFailures.map((l) => `${r.file}：${l}`));
const maybeFixed = results.flatMap((r) => r.maybeFixed.map((l) => `${r.file}：${l}`));
if (newFailures.length) { console.log(`\n✗ 新失敗 ${newFailures.length} 筆（不在 baseline 裡，可能是退步）：`); newFailures.forEach((l) => console.log(`  ${l}`)); }
if (maybeFixed.length) { console.log(`\n★ 已知失敗卻沒有出現 ${maybeFixed.length} 筆（可能已修好：更新健檢報告的追蹤表，並從 tests/baseline.json 移除）：`); maybeFixed.forEach((l) => console.log(`  ${l}`)); }
if (!newFailures.length) console.log(`\n沒有新失敗（○ 表示只有已知失敗）。基準：${baseline.baseline || '無'}`);

const resultsDir = join(testsDir, 'results');
mkdirSync(resultsDir, { recursive: true });
const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
const outFile = join(resultsDir, `run-${stamp}-${sha}.json`);
writeFileSync(outFile, JSON.stringify({ date: new Date().toISOString(), commit: sha, args, results }, null, 1));
console.log(`結果已寫到 ${toPosix(relative(ROOT, outFile))}`);

process.exitCode = newFailures.length || (strict && results.some((r) => !r.ok)) ? 1 : 0;
