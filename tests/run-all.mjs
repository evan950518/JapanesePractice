// 依序執行 tests/ 底下（含子資料夾，不含 lib/）所有 *.test.mjs，最後列出結果。
// 執行：node tests/run-all.mjs [關鍵字]
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT } from './lib/browser.mjs';

const testsDir = join(ROOT, 'tests');
const filter = process.argv[2] || '';
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) { if (name !== 'lib') walk(full); }
    else if (name.endsWith('.test.mjs') && full.includes(filter)) files.push(full);
  }
})(testsDir);

const results = [];
for (const file of files.sort()) {
  const name = relative(testsDir, file);
  console.log(`\n=== ${name}`);
  const started = Date.now();
  const res = spawnSync(process.execPath, [file], { stdio: 'inherit', timeout: 10 * 60e3 });
  results.push({ name, ok: res.status === 0, seconds: ((Date.now() - started) / 1000).toFixed(1) });
}
console.log('\n=== 結果');
for (const r of results) console.log(`${r.ok ? '✓' : '✗'} ${r.name} (${r.seconds}s)`);
process.exitCode = results.every((r) => r.ok) ? 0 : 1;
