// 輔助模組（不是測試）：極簡 JavaScript 斷詞與頂層宣告掃描，給 tests/structure/*.test.mjs 用。
// 網站沒有套件，不能用 acorn 之類的解析器，所以自己寫一個「夠用」的版本：
//  - 處理註解、字串、樣板字串（含 ${} 巢狀）、正規表達式字面值
//  - 每個 token 帶 line、括號深度，以及是否位在「函式內」（載入時不會立刻執行）
// 限制：不是完整解析器；物件鍵、標籤、ASI 等邊角情況以保守方式處理（寧可少報）。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const PUNCT_REGEX_BEFORE = new Set(['(', ',', '=', ':', '[', '!', '&', '|', '?', '{', '}', ';', '+', '-', '*', '%', '<', '>', '~', '^', '=>', '==', '===', '!=', '!==', '&&', '||', '??', '+=', '-=', '*=', '/=', '<=', '>=', '...', '?.']);
const KEYWORDS_REGEX_BEFORE = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await']);
export const KEYWORDS = new Set(['break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default', 'delete', 'do', 'else', 'export', 'extends', 'finally', 'for', 'function', 'if', 'import', 'in', 'instanceof', 'new', 'return', 'super', 'switch', 'this', 'throw', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield', 'let', 'static', 'async', 'await', 'of', 'get', 'set', 'true', 'false', 'null', 'undefined', 'NaN', 'Infinity', 'arguments']);

const isIdStart = (c) => /[A-Za-z_$À-￿]/.test(c);
const isIdPart = (c) => /[A-Za-z0-9_$À-￿]/.test(c);

export function tokenize(src) {
  const tokens = [];
  let i = 0, line = 1;
  const tmplStack = []; // 每層樣板字串 ${ 開啟時的大括號深度
  let braceDepth = 0;
  const last = () => tokens[tokens.length - 1];
  const regexAllowed = () => {
    const t = last();
    if (!t) return true;
    if (t.type === 'punct') return PUNCT_REGEX_BEFORE.has(t.value);
    if (t.type === 'ident') return KEYWORDS_REGEX_BEFORE.has(t.value);
    return false;
  };
  const readTemplate = (cont = false) => {
    // 從 ` 或 } 之後讀到下一個 ` 或 ${
    const startLine = line;
    while (i < src.length) {
      const c = src[i];
      if (c === '\\') { i += 2; continue; }
      if (c === '\n') line++;
      if (c === '`') { i++; tokens.push({ type: 'tmpl', value: '', line: startLine, _cont: cont }); return; }
      if (c === '$' && src[i + 1] === '{') { i += 2; tmplStack.push(braceDepth); tokens.push({ type: 'tmpl', value: '${', line: startLine, _cont: cont }); return; }
      i++;
    }
  };
  while (i < src.length) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') line++; i++; }
      i += 2; continue;
    }
    if (c === '"' || c === "'") {
      const startLine = line; let j = i + 1; let val = '';
      while (j < src.length && src[j] !== c) { if (src[j] === '\\') { val += src[j + 1]; j += 2; continue; } if (src[j] === '\n') line++; val += src[j]; j++; }
      tokens.push({ type: 'str', value: val, line: startLine }); i = j + 1; continue;
    }
    if (c === '`') { i++; readTemplate(); continue; }
    if (c === '}' && tmplStack.length && tmplStack[tmplStack.length - 1] === braceDepth) { tmplStack.pop(); i++; readTemplate(true); continue; }
    if (c === '/' && regexAllowed()) {
      let j = i + 1, inClass = false;
      while (j < src.length) {
        const d = src[j];
        if (d === '\\') { j += 2; continue; }
        if (d === '[') inClass = true; else if (d === ']') inClass = false;
        else if (d === '/' && !inClass) break;
        else if (d === '\n') break;
        j++;
      }
      j++; while (j < src.length && /[a-z]/.test(src[j])) j++;
      tokens.push({ type: 'regex', value: src.slice(i, j), line }); i = j; continue;
    }
    if (isIdStart(c)) {
      let j = i + 1; while (j < src.length && isIdPart(src[j])) j++;
      tokens.push({ type: 'ident', value: src.slice(i, j), line }); i = j; continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1]))) {
      let j = i + 1; while (j < src.length && /[0-9a-zA-Z_.]/.test(src[j])) j++;
      tokens.push({ type: 'num', value: src.slice(i, j), line }); i = j; continue;
    }
    const three = src.slice(i, i + 3), two = src.slice(i, i + 2);
    let p = c;
    if (['===', '!==', '...', '**=', '>>>', '<<=', '>>=', '&&=', '||=', '??='].includes(three)) p = three;
    else if (['=>', '==', '!=', '&&', '||', '??', '+=', '-=', '*=', '/=', '<=', '>=', '++', '--', '?.', '**', '<<', '>>', '%=', '|=', '&='].includes(two)) p = two;
    if (p === '{') braceDepth++;
    if (p === '}') braceDepth--;
    tokens.push({ type: 'punct', value: p, line }); i += p.length;
  }
  return tokens;
}

/**
 * 標註每個 token：depth（{ [ ( 的總深度）、braceDepth、inFunction（在函式主體或箭頭函式運算式裡）。
 * 也回傳頂層宣告（depth 0 的 function/class/const/let/var）。
 */
export function analyze(src, file = '') {
  const tokens = tokenize(src);
  return { tokens: annotateWithTemplates(tokens), file };
}

// 重新標註：正確處理樣板字串 ${ } 的開關。
function annotateWithTemplates(tokens) {
  const stack = [];
  const inFunc = () => stack.some((f) => f.kind === 'func' || f.kind === 'arrowExpr');
  const realFrames = () => stack.filter((f) => f.kind !== 'arrowExpr');
  const findMatchingOpen = (closeIdx) => {
    let d = 0;
    for (let k = closeIdx; k >= 0; k--) {
      const t = tokens[k];
      if (t.type !== 'punct') continue;
      if (t.value === ')') d++;
      else if (t.value === '(') { d--; if (d === 0) return k; }
    }
    return -1;
  };
  const popArrowExprs = (atClose) => {
    while (stack.length && stack[stack.length - 1].kind === 'arrowExpr') {
      const f = stack[stack.length - 1];
      if (atClose || f.level === stack.length - 1) stack.pop(); else break;
    }
  };
  for (let idx = 0; idx < tokens.length; idx++) {
    const t = tokens[idx];
    const prev = tokens[idx - 1];
    t.inFunction = inFunc();
    t.depth = realFrames().length;
    t.frame = realFrames().at(-1)?.kind || 'top';
    if (t.type === 'tmpl') {
      // tmpl '${' 開啟一層；tmpl ''（樣板結尾或 } 之後接續的片段）如果前面有開啟的 tmpl 層就關閉
      // '}' 之後接續的片段（_cont）先關閉前一層 ${；遇到新的 ${ 再開一層
      if (t._cont) { popArrowExprs(true); stack.pop(); }
      if (t.value === '${') stack.push({ kind: 'tmpl' });
      continue;
    }
    if (t.type !== 'punct') continue;
    const v = t.value;
    if (v === '{') {
      let kind = 'object';
      if (prev?.type === 'punct' && prev.value === '=>') kind = 'func';
      else if (prev?.type === 'punct' && prev.value === ')') {
        const open = findMatchingOpen(idx - 1);
        const before = tokens[open - 1];
        const before2 = tokens[open - 2];
        if (before?.type === 'ident' && ['if', 'for', 'while', 'switch', 'catch', 'with'].includes(before.value)) kind = 'block';
        else if (before?.type === 'ident') kind = 'func';
        else if (before2?.type === 'ident' && before2.value === 'function') kind = 'func';
        else kind = 'block';
      } else if (prev?.type === 'ident' && ['else', 'try', 'finally', 'do'].includes(prev.value)) kind = 'block';
      else if (!prev || (prev.type === 'punct' && [';', '}', '{'].includes(prev.value))) kind = (realFrames().at(-1)?.kind === 'object' ? 'object' : 'block');
      for (let k = idx - 1; k >= Math.max(0, idx - 4); k--) {
        if (tokens[k].type === 'ident' && tokens[k].value === 'class') { kind = 'class'; break; }
        if (tokens[k].type === 'punct' && tokens[k].value !== '.') break;
      }
      stack.push({ kind });
    } else if (v === '(') stack.push({ kind: 'paren' });
    else if (v === '[') stack.push({ kind: 'bracket' });
    else if (v === '}' || v === ')' || v === ']') {
      popArrowExprs(true);
      stack.pop();
    } else if (v === ',' || v === ';') popArrowExprs(false);
    else if (v === '=>') {
      if (!(tokens[idx + 1]?.type === 'punct' && tokens[idx + 1].value === '{')) stack.push({ kind: 'arrowExpr', level: stack.length });
    }
  }
  return tokens;
}

/** 頂層宣告：{ name, kind, line } */
export function topLevelDecls(tokens) {
  const out = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type !== 'ident' || t.depth !== 0) continue;
    if (tokens[i - 1]?.type === 'punct' && tokens[i - 1].value === '.') continue;
    if (t.value === 'function' || t.value === 'class') {
      let j = i + 1;
      if (tokens[j]?.value === '*') j++;
      if (tokens[j]?.type === 'ident') out.push({ name: tokens[j].value, kind: t.value, line: tokens[j].line });
    } else if (['const', 'let', 'var'].includes(t.value)) {
      // 讀宣告子：name = ..., name2 = ...; 直到 depth 0 的 ;（或下一個頂層關鍵字）
      let j = i + 1;
      let expectName = true;
      while (j < tokens.length) {
        const u = tokens[j];
        if (u.depth === 0 && u.type === 'punct' && u.value === ';') break;
        if (u.depth === 0 && u.type === 'ident' && ['const', 'let', 'var', 'function', 'class', 'if', 'for', 'while', 'try', 'document', 'window'].includes(u.value) && !expectName) break;
        if (expectName && u.depth === 0) {
          if (u.type === 'ident') { out.push({ name: u.value, kind: t.value, line: u.line }); expectName = false; }
          else if (u.type === 'punct' && (u.value === '{' || u.value === '[')) {
            // 解構：收集 pattern 裡的識別字（略過 key:）
            let k = j + 1; const base = u.depth;
            while (k < tokens.length && tokens[k].depth > base) {
              const w = tokens[k];
              if (w.type === 'ident' && !(tokens[k + 1]?.type === 'punct' && tokens[k + 1].value === ':')) out.push({ name: w.value, kind: t.value, line: w.line });
              k++;
            }
            j = k; expectName = false;
          }
        } else if (u.depth === 0 && u.type === 'punct' && u.value === ',') expectName = true;
        j++;
      }
    }
  }
  return out;
}

/** 依 index.html 的 <script src> 順序列出檔案 */
export function scriptOrder(root) {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  return [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
}
