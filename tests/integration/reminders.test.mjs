// 紅點與網址的跨系統一致性：
//  - 使用時間特殊背卡紅點 ↔ 快速前往側欄「使用時間」紅點（觸發、查看後清除）
//  - 收起導覽時紅點顯示在箭頭上；大考暫存紅點（重新整理後、交卷後）；運勢圖鑑紅點
//  - 聊天：已不存在的劇本留下「沒聊完」的對話時，之後每天的新對話是否還會來
//  - 網址：重新整理、上一頁／下一頁、對話框開著時改網址、練習中切換單元
// 執行：node tests/integration/reminders.test.mjs（約 1 分鐘）
import { launchBrowser, sleep } from '../lib/browser.mjs';

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
};
const T = '2026-11-29T15:00:00+08:00';
const hours = Array(24).fill(0); hours[14] = 95 * 60;
const fireUsage = { days: { '2026-11-29': { tabs: { stats: 95 * 60 }, idle: 0, hours, firstOpen: 600 } } };
const dots = (page) => page.evaluate(() => {
  const vis = (sel) => { const el = document.querySelector(sel); return el ? !el.classList.contains('hidden') : null; };
  const rail = (src) => { const el = [...document.querySelectorAll('#siteNavRailList .site-nav-dot')].find((d) => d.dataset.dotSource === src); return el ? !el.classList.contains('hidden') : null; };
  return {
    usageSub: vis('#statsTabUsage .tab-reminder-dot'), railUsage: rail('#statsTabUsage .tab-reminder-dot'),
    topics: vis('.tab-button[data-tab="topics"] .tab-reminder-dot'), railTopics: rail('.tab-button[data-tab="topics"] .tab-reminder-dot'),
    other: vis('.tab-button[data-tab="other"] .tab-reminder-dot'), arrow: vis('#navToggle .tab-reminder-dot'),
    fortuneDex: vis('#openFortuneCollection .tab-reminder-dot'),
  };
});
const wide = { width: 1500, height: 900 };

const browser = await launchBrowser();
try {
  // 使用時間紅點：停在統計頁時才觸發背卡
  {
    const page = await browser.newPage({ hash: '#/stats/practice', now: T, viewport: wide });
    await page.evaluate((usage) => { localStorage.setItem('kana-usage-v1', JSON.stringify(usage)); updateUsageEventReminder(); }, fireUsage);
    await sleep(100);
    const d = await dots(page);
    check('統計頁內觸發背卡：側欄「使用時間」紅點同步亮起', d.usageSub && d.railUsage, JSON.stringify(d));
    await page.close();
  }
  // 使用時間紅點：載入時已有背卡、在統計頁點「使用時間」小分頁
  {
    const page = await browser.newPage({ hash: '#/stats/practice', now: T, viewport: wide, storage: { 'kana-usage-v1': fireUsage } });
    await page.click('#statsTabUsage'); await sleep(200);
    const d = await dots(page);
    check('看過背卡後：側欄「使用時間」紅點同步消失', !d.usageSub && !d.railUsage, JSON.stringify(d));
    await page.close();
  }
  // 收起導覽：其他分頁的每日紅點顯示在箭頭上
  {
    const page = await browser.newPage({ hash: '#/topics', viewport: { width: 1000, height: 900 }, storage: { 'kana-nav-collapsed-v1': 'true' } });
    const a = await dots(page);
    await page.click('#navToggle'); await sleep(100);
    const b = await dots(page);
    check('收起時紅點在箭頭上、展開時移回分頁', a.other && a.arrow && b.other && !b.arrow, JSON.stringify({ a, b }));
    await page.close();
  }
  // 大考暫存紅點與運勢圖鑑紅點
  {
    const page = await browser.newPage({ hash: '#/topics', viewport: wide });
    await page.evaluate(() => {
      startMajorExam(majorExams[0], { fresh: true });
      const input = document.querySelector('#majorExamDialog input[type=text]');
      input.value = 'あ'; input.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelectorAll('dialog[open]').forEach((d) => d.close());
      location.hash = '#/chart';
    });
    await sleep(150);
    await page.reload();
    const a = await dots(page);
    await page.evaluate(() => { startMajorExam(majorExams[0]); submitMajorExam(); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });
    await sleep(150);
    const b = await dots(page);
    check('大考暫存紅點：重新整理後仍在、交卷後清除（側欄同步）', a.topics && a.railTopics && !b.topics && !b.railTopics, JSON.stringify({ a, b }));
    await page.evaluate(() => { location.hash = '#/other/fortune'; }); await sleep(100);
    await page.click('#drawFortune'); await sleep(3500);
    const c = await dots(page);
    await page.click('#openFortuneCollection'); await sleep(100);
    await page.evaluate(() => document.getElementById('fortuneCollectionDialog').close());
    // close 事件是非同步的，頁面忙時（例如瀏覽器剛開的第一頁）會晚到 200ms 以上；等紅點收起再量，最多 2 秒（2026-12-02 偶發誤判）
    await page.waitFor("localStorage.getItem('kana-fortune-collection-unseen-v1') === null", 2000).catch(() => {});
    await sleep(50);
    const e = await dots(page);
    check('運勢圖鑑紅點：抽籤後亮、看過後清除', c.fortuneDex && !e.fortuneDex, JSON.stringify({ c: c.fortuneDex, e: e.fortuneDex }));
    check('過程中沒有頁面錯誤', page.errors.length === 0, JSON.stringify(page.errors.slice(0, 2)));
    await page.close();
  }
  // 聊天：沒聊完的對話所屬劇本已不存在（例如劇本 id 改名）
  {
    const now = Date.parse('2026-11-29T10:00:00+08:00');
    const chat = { conversations: { renamed_old_script: { characterId: 'sunglasses_fish', date: '2026-11-21', startedAt: now - 8e8, cursor: 'n3', delivered: false, log: [], done: false } }, lastPickDate: '2026-11-21', lastCharacterId: 'sunglasses_fish' };
    const page = await browser.newPage({ hash: '#/topics', now, storage: { 'kana-chat-state-v2': chat, 'kana-fishing-records-v1': { fish: { sunglasses: { count: 1 } }, casts: 50, misses: 0 } } });
    const r = await page.evaluate(() => ({ open: getOpenChatConversation(loadChatState())?.scriptId || null, last: loadChatState().lastPickDate }));
    check('失效的未完成對話不會擋住每天的新對話', r.open !== 'renamed_old_script' && r.last === '2026-11-29', JSON.stringify(r));
    await page.close();
  }
  // 聊天：劇本還在，但進度指向的節點已被改名（D-03 的延伸）
  {
    const now = Date.parse('2026-11-29T10:00:00+08:00');
    const page = await browser.newPage({ hash: '#/topics', now });
    const scriptId = await page.evaluate(() => window.chatData.scripts.find((script) => script.characterId === 'sunglasses_fish').id);
    const chat = { conversations: { [scriptId]: { characterId: 'sunglasses_fish', date: '2026-11-21', startedAt: now - 8e8, cursor: 'renamed_node', delivered: false, log: [], done: false } }, lastPickDate: '2026-11-21', lastCharacterId: 'sunglasses_fish' };
    await page.evaluate((value) => localStorage.setItem('kana-chat-state-v2', JSON.stringify(value)), chat);
    await page.reload();
    const r = await page.evaluate((id) => {
      const state = loadChatState();
      const open = getOpenChatConversation(state);
      return { open: open ? `${open.scriptId}/${open.cursor}` : null, staleUnread: isChatConversationUnread({ scriptId: id, ...state.conversations[id] }), last: state.lastPickDate };
    }, scriptId);
    check('[D-03-node] 進度節點不存在的對話不算未完成、不亮紅點，當天照常派送新對話', !r.open?.endsWith('/renamed_node') && !r.staleUnread && r.last === '2026-11-29', JSON.stringify(r));
    await page.close();
  }
  // 網址
  {
    const page = await browser.newPage({ hash: '#/topics/minna-lesson-2' });
    const h = () => page.evaluate(() => location.hash);
    const first = await h();
    await page.reload();
    check('重新整理回到同一畫面', (await h()) === first && first.startsWith('#/topics/minna-lesson-2/'), first);
    await page.evaluate(() => { location.hash = '#/stats/usage'; }); await sleep(150);
    await page.evaluate(() => { location.hash = '#/other/fishing'; }); await sleep(150);
    await page.evaluate(() => history.back()); await sleep(250);
    const back = await page.evaluate(() => `${location.hash} ${state.currentTab}/${state.statsSubtab}`);
    await page.evaluate(() => history.forward()); await sleep(250);
    check('上一頁／下一頁', back === '#/stats/usage stats/usage' && (await h()) === '#/other/fishing', back);
    await page.click('#settingsToggle'); await sleep(100);
    await page.evaluate(() => { location.hash = '#/chart'; }); await sleep(200);
    check('對話框開著時改網址不切換並改回', (await h()) === '#/other/fishing' && (await page.evaluate(() => state.currentTab)) === 'other');
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    await page.evaluate(() => { location.hash = `#/topics/minna-lesson-1/${topicModules[2].lessons[0].id}`; }); await sleep(200);
    await page.click('#startTopicPractice'); await sleep(100);
    await page.click('#topicAnswerOptions button'); await sleep(50);
    await page.evaluate(() => { location.hash = `#/topics/minna-lesson-1/${topicModules[2].lessons[1].id}`; }); await sleep(200);
    const locked = await page.evaluate(() => ({ hash: location.hash, lesson: getSelectedTopicLesson().id, first: topicModules[2].lessons[0].id }));
    check('練習中網址指定別的單元不切換', locked.lesson === locked.first && locked.hash.endsWith(locked.first), JSON.stringify(locked));
    check('網址測試沒有頁面錯誤', page.errors.length === 0, JSON.stringify(page.errors.slice(0, 2)));
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
