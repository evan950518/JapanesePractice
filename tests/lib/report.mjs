// 新測試共用的輸出格式：每個案例一行「✓ [編號] 描述」或「✗ [編號] 描述」，run-all 依編號比對 tests/baseline.json。
// 編號：對應健檢問題時用問題編號（例如 C-01）；其他案例用「資料夾-代稱」（例如 timing-midnight-datekey），之後不要改。
//
//   import { createReport } from '../lib/report.mjs';
//   const report = createReport();
//   report.check('C-01', ok, '24 小時制撥時鐘差 12 小時要判錯', '題目 19:30，撥到 7:30');
//   report.info('人工判斷：…');   // △ 不算失敗
//   report.finish();              // 有失敗時 process.exitCode = 1
export function createReport() {
  let failed = 0;
  let passed = 0;
  const line = (mark, id, message, detail) => console.log(`${mark} [${id}] ${message}${detail ? ` — ${detail}` : ''}`);
  return {
    check(id, ok, message, detail = '') {
      if (ok) { passed++; line('✓', id, message); } else { failed++; line('✗', id, message, detail); }
      return ok;
    },
    pass(id, message) { passed++; line('✓', id, message); },
    fail(id, message, detail = '') { failed++; line('✗', id, message, detail); },
    info(message) { console.log(`△ ${message}`); },
    finish() {
      console.log(failed ? `${failed} 項失敗，${passed} 項通過` : `全部 ${passed} 項通過`);
      process.exitCode = failed ? 1 : 0;
    },
  };
}
