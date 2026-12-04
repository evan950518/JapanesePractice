// 整合測試的共用輔助：載入網站、檢查 init 是否跑完、走過所有畫面與主要功能操作。
// 由 tests/integration/*.test.mjs 匯入，本身不是測試。
import { sleep } from '../lib/browser.mjs';

// init 的最後一步是 setupSiteNav；側欄清單有內容、網址是 #/… 才算整個 init 跑完。
export async function initCompleted(page) {
  try {
    return await page.evaluate(() => typeof state !== 'undefined'
      && location.hash.startsWith('#/')
      && document.getElementById('siteNavRailList')?.children.length > 0);
  } catch {
    return false;
  }
}

export async function openPage(browser, options = {}) {
  const page = await browser.newPage({ ...options, waitInit: false });
  await sleep(400);
  return page;
}

async function step(page, name, fn, log) {
  try {
    await fn();
  } catch (error) {
    log.push(`${name}: ${String(error.message || error).slice(0, 200)}`);
  }
}

const closeDialogs = (page) => page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));

// 走過所有畫面與主要操作；回傳操作失敗（找不到元素、evaluate 例外）的紀錄。頁面錯誤看 page.errors。
export async function walkSite(page, { quick = false } = {}) {
  const log = [];
  const routes = await page.evaluate(() => {
    const list = ['#/chart', '#/practice', '#/topics', '#/topics/grammar', '#/topics/vocab', '#/topics/time', '#/topics/time/days', '#/topics/time/calendar',
      '#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/fortune', '#/other/fishing', '#/other/achievements'];
    if (typeof topicModules !== 'undefined') for (const topic of topicModules) list.push(`#/topics/${topic.id}/${topic.lessons[0].id}`);
    return list;
  }).catch(() => []);
  for (const route of routes) {
    await step(page, `route ${route}`, async () => {
      await page.evaluate((r) => { location.hash = r; }, route);
      await sleep(60);
    }, log);
  }
  if (quick) return log;
  // 對話框類
  for (const id of ['dailyWordToggle', 'settingsToggle', 'chatToggle']) {
    await step(page, id, async () => { await page.click(`#${id}`); await sleep(id === 'chatToggle' ? 1200 : 150); await closeDialogs(page); }, log);
  }
  // 假名練習：開始並作答一題
  await step(page, 'practice', async () => {
    await page.evaluate(() => { location.hash = '#/practice'; });
    await sleep(80);
    await page.click('#startPractice');
    await sleep(100);
    await page.click('#answerOptions button');
    await sleep(100);
  }, log);
  // 主題練習：第 1 課
  await step(page, 'topic practice', async () => {
    await page.evaluate(() => { location.hash = `#/topics/${topicModules[2].id}/${topicModules[2].lessons[0].id}`; });
    await sleep(120);
    await page.click('#startTopicPractice');
    await sleep(100);
    await page.click('#topicAnswerOptions button');
    await sleep(100);
  }, log);
  await step(page, 'topic exam', async () => { await page.click('#startTopicExam'); await sleep(200); await closeDialogs(page); }, log);
  await step(page, 'major exam', async () => {
    await page.evaluate(() => { location.hash = '#/topics'; });
    await sleep(100);
    await page.click('#majorExamDirectory button');
    await sleep(200);
    await closeDialogs(page);
  }, log);
  await step(page, 'fortune', async () => {
    await page.evaluate(() => { location.hash = '#/other/fortune'; });
    await sleep(80);
    await page.click('#drawFortune');
    await sleep(2500);
    await page.click('#openFortuneCollection');
    await sleep(100);
    await closeDialogs(page);
  }, log);
  await step(page, 'fishing', async () => {
    await page.evaluate(() => { location.hash = '#/other/fishing'; });
    await sleep(100);
    for (const id of ['openFishDex', 'openBottleDex', 'openFishWeather']) { await page.click(`#${id}`); await sleep(100); await closeDialogs(page); }
    await page.click('#fishingAction');
    await sleep(300);
  }, log);
  await step(page, 'time practice', async () => {
    await page.evaluate(() => { location.hash = '#/topics/time'; });
    await sleep(100);
    await page.click('#timePracticeStart');
    await sleep(100);
  }, log);
  await step(page, 'stats', async () => {
    for (const r of ['#/stats/practice', '#/stats/exam', '#/stats/usage', '#/other/achievements', '#/topics']) {
      await page.evaluate((x) => { location.hash = x; }, r);
      await sleep(80);
    }
  }, log);
  return log;
}
