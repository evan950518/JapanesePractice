// 跨系統資料流：實際操作後檢查紀錄 → 統計／圖鑑 → 成就（通知、大喇叭、紅點）→ 重新整理後仍在。
// 涵蓋：假名練習、主題練習（熟悉度與新主題紅點）、主題考卷、釣魚（超稀有魚公告）、漂流瓶、聊天贈禮進收藏、
//      時鐘練習算進第 4 課「時刻」、使用時間計時與成就、成就重置不誤刪別的系統。
// 執行：node tests/integration/dataflow.test.mjs（約 1 分鐘）
import { launchBrowser, sleep } from '../lib/browser.mjs';

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
};

// 攔截大喇叭與成就通知，記在 window.__bc、window.__toasts
const spy = () => {
  window.__bc = []; window.__toasts = [];
  const bc = broadcastAnnouncement; broadcastAnnouncement = (text, tone) => { window.__bc.push([text, tone]); bc(text, tone); };
  const tq = enqueueAchievementToast; enqueueAchievementToast = (t) => { window.__toasts.push(t.title); tq(t); };
};
const dot = (sel) => `!document.querySelector('${sel}').classList.contains('hidden')`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ hash: '#/practice', now: '2026-11-29T15:00:00+08:00', viewport: { width: 1500, height: 900 } });
  await page.evaluate(spy);

  // 1. 假名練習一回合 → 練習紀錄、成就「第一回合」類、統計頁
  await page.click('#startPractice');
  for (let i = 0; i < 10; i++) { await page.click('#answerOptions button'); await sleep(40); await page.click('#nextQuestion').catch(() => {}); await sleep(40); }
  const kana = await page.evaluate(() => ({ n: loadPracticeHistory().length, sessions: loadAchievementCounters().kanaSessions }));
  check('假名練習 10 題寫進練習紀錄', kana.n === 10, JSON.stringify(kana));

  // 2. 主題練習（第 1 課）→ 新主題紅點、熟悉度
  const lesson = await page.evaluate(() => { const t = topicModules[2]; location.hash = `#/topics/${t.id}/${t.lessons[0].id}`; return t.id; });
  await sleep(200);
  await page.click('#startTopicPractice');
  for (let i = 0; i < 10; i++) { await page.click('#topicAnswerOptions button'); await sleep(40); await page.click('#nextTopicQuestion').catch(() => {}); await sleep(40); }
  const topic = await page.evaluate((id) => ({
    newTopic: JSON.parse(localStorage.getItem('kana-topic-stats-new-v1') || '[]'),
    statsDot: !document.querySelector('.tab-button[data-tab="stats"] .tab-reminder-dot').classList.contains('hidden'),
    attempts: loadPracticeHistory().filter((a) => a.topic === id).length,
  }), lesson);
  check('主題練習記錄並亮統計紅點', topic.attempts === 10 && topic.newTopic.includes(lesson) && topic.statsDot, JSON.stringify(topic));
  await page.evaluate(() => { location.hash = '#/topics'; }); await sleep(200);
  const card = await page.evaluate((id) => [...document.querySelectorAll('.topic-directory-card')].find((c) => c.innerText.includes(topicModules.find((t) => t.id === id).title))?.innerText || '', lesson);
  check('主題目錄卡片顯示熟悉度', /%|答對|熟悉/.test(card), card.slice(0, 80).replace(/\n/g, ' '));

  // 3. 主題考卷交白卷 → 成績、考卷統計、成就（初次應考、白卷先生）、大喇叭
  await page.evaluate((id) => { location.hash = `#/topics/${id}/${topicModules[2].lessons[0].id}`; }, lesson); await sleep(200);
  await page.click('#startTopicExam'); await sleep(200);
  await page.evaluate(() => submitTopicExam()); await sleep(100);
  const exam = await page.evaluate(() => ({ results: Object.values(loadTopicExamResults()).flat().length, unlocked: Object.keys(loadAchievementState().unlocked) }));
  check('考卷成績寫入', exam.results === 1);
  check('考卷成就解鎖（exam-first、secret-exam-blank）', exam.unlocked.includes('exam-first') && exam.unlocked.includes('secret-exam-blank'), exam.unlocked.filter((id) => id.includes('exam')).join(','));
  await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));

  // 4. 釣魚：直接進入「上鉤」階段並收竿一條超稀有魚
  await page.evaluate(() => { location.hash = '#/other/fishing'; }); await sleep(300);
  const fish = await page.evaluate(() => {
    const target = fishData.fish.find((f) => f.rarity === 'superRare');
    fishingState.phase = 'bite'; fishingState.biteFish = target; fishingState.biteAt = performance.now() - 500;
    handleFishingAction();
    return { id: target.id, name: target.name, count: loadFishingRecords().fish[target.id]?.count, unseen: [...loadFishingUnseen()], bc: window.__bc.map((b) => b[1]), unlocked: Object.keys(loadAchievementState().unlocked).filter((id) => id.startsWith('fishing')) };
  });
  check('釣到的魚寫進紀錄與未查看', fish.count === 1 && fish.unseen.includes(fish.id), JSON.stringify(fish));
  check('超稀有魚大喇叭公告', fish.bc.includes('fish-superRare'), fish.bc.join(','));
  check('釣魚成就（初次上鉤、稀客、可遇不可求）', ['fishing-first', 'fishing-rare', 'fishing-super-rare'].every((id) => fish.unlocked.includes(id)), fish.unlocked.join(','));

  // 5. 漂流瓶
  await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close())); await sleep(1500);
  const bottle = await page.evaluate(() => { driftBottleState.bottle = { x: 100, y: 100, phase: 0 }; openDriftBottle(); return { found: loadDriftBottleRecords().found, unlocked: Boolean(loadAchievementState().unlocked['bottle-first']) }; });
  check('漂流瓶寫入收藏並解鎖成就', bottle.found === 1 && bottle.unlocked, JSON.stringify(bottle));

  // 6. 聊天贈禮進漂流瓶收藏
  await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close())); await sleep(1500);
  const gift = await page.evaluate(() => { const g = chatData.gifts[0]; collectChatGift(g.id); renderDriftBottleDex(); return { id: g.id, collected: getCollectedChatGifts().map((x) => x.gift.id) }; });
  check('聊天贈禮出現在收藏', gift.collected.includes(gift.id), JSON.stringify(gift));

  // 7. 成就紅點：到成就頁查看、離開後消失、重新整理後仍解鎖
  const before = await page.evaluate(() => ({ unseen: loadAchievementState().unseen.length, other: !document.querySelector('.tab-button[data-tab="other"] .tab-reminder-dot').classList.contains('hidden'), sub: !document.querySelector('#otherTabAchievements .tab-reminder-dot').classList.contains('hidden'), toasts: window.__toasts.length, bcAch: window.__bc.filter((b) => b[1] === 'achievement' || b[1] === 'secret').length }));
  check('新成就有通知、大喇叭與紅點', before.unseen > 0 && before.sub && before.toasts > 0 && before.bcAch > 0, JSON.stringify(before));
  await page.evaluate(() => { location.hash = '#/other/achievements'; }); await sleep(200);
  await page.evaluate(() => { location.hash = '#/topics'; }); await sleep(200);
  const after = await page.evaluate(() => ({ unseen: loadAchievementState().unseen.length, sub: !document.querySelector('#otherTabAchievements .tab-reminder-dot').classList.contains('hidden') }));
  check('查看成就頁後紅點清除', after.unseen === 0 && !after.sub, JSON.stringify(after));
  const unlockedCount = await page.evaluate(() => Object.keys(loadAchievementState().unlocked).length);
  await page.reload();
  const reloaded = await page.evaluate(() => ({ n: Object.keys(loadAchievementState().unlocked).length, sub: !document.querySelector('#otherTabAchievements .tab-reminder-dot').classList.contains('hidden') }));
  check('重新整理後成就與紅點狀態一致', reloaded.n === unlockedCount && !reloaded.sub, JSON.stringify(reloaded));

  // 8. 時鐘練習 → 第 4 課「時刻」紀錄
  await page.evaluate(() => { location.hash = '#/topics/time'; }); await sleep(200);
  await page.click('#timePracticeStart'); await sleep(100);
  const clock = await page.evaluate(async () => {
    const before = loadPracticeHistory().length;
    const choice = document.querySelector('#timePracticeChoices button');
    if (choice) choice.click();
    document.getElementById('timePracticeConfirm')?.click();
    await new Promise((r) => setTimeout(r, 100));
    const last = loadPracticeHistory().slice(before);
    return last.map((a) => `${a.topic}/${a.topicLesson}`);
  });
  check('時鐘練習寫進第 4 課紀錄', clock.length > 0 && clock.every((x) => x.startsWith('minna-lesson-4/')), clock.join(','));

  // 9. 使用時間：計時寫入
  await page.evaluate(() => { usageTracker.lastTick = Date.now() - 5000; usageTracker.lastActivity = Date.now(); recordUsageTick(); });
  const usage = await page.evaluate(() => getUsageTotalSeconds(loadUsageRecord().days[getLocalDateKey(new Date())]));
  check('使用時間有計時', usage > 0, String(usage));

  // 10. 成就重置：只清成就兩個鍵；記錄其他鍵與 visitDates 的變化
  const snapshot = await page.storage();
  await page.evaluate(() => { location.hash = '#/other/achievements'; }); await sleep(150);
  await page.click('#resetAchievements'); await page.click('#confirmAchievementReset'); await sleep(200);
  const post = await page.storage();
  const changed = Object.keys({ ...snapshot, ...post }).filter((k) => snapshot[k] !== post[k] && !['kana-usage-v1', 'kana-usage-lock-v1', 'kana-usage-comment-v1'].includes(k));
  check('成就重置只改成就兩個鍵', changed.every((k) => k.startsWith('kana-achievement')), changed.join(','));
  const visit = JSON.parse(post['kana-achievement-counters-v1']).visitDates;
  console.log(`  （資訊）成就重置後 visitDates = ${JSON.stringify(visit)}（重置前 ${JSON.stringify(JSON.parse(snapshot['kana-achievement-counters-v1']).visitDates)}）`);

  check('過程中沒有頁面錯誤', page.errors.length === 0, JSON.stringify(page.errors.slice(0, 3)));
} finally {
  await browser.close();
}
process.exitCode = failed ? 1 : 0;
