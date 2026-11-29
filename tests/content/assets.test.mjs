// assets/ 的引用檢查（不開瀏覽器，只掃原始碼）：
//   node tests/content/assets.test.mjs
//   - 網站程式（index.html、styles.css、app.js、js/、data/）引用了 assets/… 但檔案不存在 → 失敗
//   - assets/ 裡的檔案沒有被網站程式引用 → 列出（授權檔、只在說明文件提到的不算失敗）
// 引用寫法：字串 'assets/…'、CSS url(assets/…)；也接受 '../assets/…'。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT } from '../lib/browser.mjs';
import { createReporter } from './load-data.mjs';

const report = createReporter('assets 引用');
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const full = join(dir, name);
  return statSync(full).isDirectory() ? walk(full) : [full];
});
const toPath = (full) => relative(ROOT, full).replace(/\\/g, '/');
const codeFiles = ['index.html', 'styles.css', 'app.js', ...walk(join(ROOT, 'js')).map(toPath), ...walk(join(ROOT, 'data')).map(toPath)].filter((path) => /\.(html|css|js)$/.test(path));
const docFiles = ['README.md', 'PROJECT_CONTEXT.md', ...walk(join(ROOT, 'docs')).map(toPath)].filter((path) => path.endsWith('.md') && existsSync(join(ROOT, path)));
const assetFiles = walk(join(ROOT, 'assets')).map(toPath);

const referencePattern = /(?:\.\.\/)?(assets\/[A-Za-z0-9_\-./]+\.[A-Za-z0-9]+)/g;
const referenced = new Map(); // path → 引用的檔案
for (const file of codeFiles) {
  const text = readFileSync(join(ROOT, file), 'utf8');
  for (const match of text.matchAll(referencePattern)) {
    const path = match[1];
    referenced.set(path, [...new Set([...(referenced.get(path) || []), file])]);
  }
}
for (const [path, files] of referenced) {
  if (!existsSync(join(ROOT, path))) report.fail('引用的檔案不存在', `${path}（${files.join('、')}）`);
}
const docText = docFiles.map((file) => readFileSync(join(ROOT, file), 'utf8')).join('\n');
for (const path of assetFiles) {
  if (referenced.has(path)) continue;
  const name = path.split('/').pop();
  if (/LICENSE|OFL|\.txt$/i.test(name)) { console.log(`授權檔（不需引用）：${path}`); continue; }
  if (docText.includes(name)) report.warn('assets 檔案只在說明文件提到、網站程式沒有引用', path);
  else report.warn('assets 檔案沒有被任何地方引用', path);
}
console.log(`網站程式引用 ${referenced.size} 個 assets 路徑；assets/ 內有 ${assetFiles.length} 個檔案`);
report.finish();
