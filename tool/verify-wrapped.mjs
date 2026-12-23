/*
 * 年度总结页的浏览器验证（先 npm run docs:build）。排行榜头像接口用 CDP 拦截来模拟，不碰线上。
 *   node tool/verify-wrapped.mjs [截图目录] [--only=flow|desktop|laptop|phone]
 * 四部分互不依赖，各用各的端口，可以同时跑。
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';
import { LANGS, WRAPPED_PAGE, routeFor } from '../.vitepress/theme/lang-routes.mjs';
import { demoPayload } from '../public/wrapped/js/demo.js';
import { HEADLESS_ARGS, findBrowser, openCdp } from './cdp-client.mjs';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', '.vitepress', 'dist');
const PARTS = ['flow', 'desktop', 'laptop', 'phone'];
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
if (ONLY && !PARTS.includes(ONLY)) throw new Error('--only 只能是 ' + PARTS.join(' / '));
const SHOTS = process.argv.slice(2).find((a) => !a.startsWith('--'));
const PORT = 4791 + PARTS.indexOf(ONLY) + 1;
const DEBUG_PORT = 9391 + PARTS.indexOf(ONLY) + 1;
const ORIGIN = 'http://127.0.0.1:' + PORT;
const AVATAR = 'https://rank.fushi.moe/img/a/test-1.png';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log((ok ? '  ok   ' : '  FAIL ') + name + (ok || !detail ? '' : '  → ' + JSON.stringify(detail)));
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 先列出 dist 里的全部文件，请求路径只用来查表、不拼成磁盘路径，所以读不到 dist 以外的东西
const FILES = new Map();
for (const entry of readdirSync(DIST, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const url = '/' + relative(DIST, file).split(sep).join('/');
  FILES.set(url, file);
  if (entry.name === 'index.html') FILES.set(url.slice(0, -'index.html'.length), file);
}

const server = createServer((req, res) => {
  const file = FILES.get(decodeURIComponent(new URL(req.url, ORIGIN).pathname));
  if (!file) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const payload = { ...demoPayload(2026), lb: ['test1', 'Tester', 42, AVATAR, 'https://rank.fushi.moe/u/test1'] };
const raw = deflateRawSync(JSON.stringify(payload)).toString('base64url');

const profile = mkdtempSync(join(tmpdir(), 'fushi-wrapped-'));
const browser = spawn(findBrowser(), [...HEADLESS_ARGS, '--no-first-run', '--no-proxy-server', '--lang=en-US',
  '--remote-debugging-port=' + DEBUG_PORT, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });

let cdp;
try {
  cdp = await openCdp(DEBUG_PORT);
  const errors = [];
  let cors = true;
  cdp.onEvent((m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Fetch.requestPaused') {
      void cdp.send('Fetch.fulfillRequest', {
        requestId: m.params.requestId, responseCode: 200,
        responseHeaders: [{ name: 'Content-Type', value: 'image/png' }, ...(cors ? [{ name: 'Access-Control-Allow-Origin', value: '*' }] : [])],
        body: readFileSync(join(DIST, 'fushi-icon.png')).toString('base64'),
      });
    }
  });
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  // 入场动画和数字滚动直接到终态：不用等，量出来的位置也是最终位置
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await cdp.send('Fetch.enable', { patterns: [{ urlPattern: 'https://rank.fushi.moe/*' }] });
  const js = async (expression) => {
    const r = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const until = async (expression, what) => {
    for (let i = 0; i < 80; i++) { if (await js(expression).catch(() => false)) return; await sleep(100); }
    throw new Error('等不到：' + what);
  };
  const size = (width, height) => cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  const go = async (path) => {
    await cdp.send('Page.navigate', { url: 'about:blank' });
    await until("location.href === 'about:blank'", '空白页');
    await cdp.send('Page.navigate', { url: ORIGIN + path });
    await until("document.readyState === 'complete' && document.querySelector('#story .lang-select')?.options.length > 0", path);
  };
  const shot = async (name) => {
    if (!SHOTS) return;
    mkdirSync(SHOTS, { recursive: true });
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(SHOTS, name + '.png'), Buffer.from(data, 'base64'));
  };
  const openStory = () => until("!document.getElementById('story').hidden", '故事打开');
  const clickAct = (act) => js(`document.querySelector('#story [data-act="${act}"]').click()`);
  const toEnd = async () => {
    await js("document.getElementById('story-pause').click()");
    await js("(() => { const n = document.getElementById('story-next'); while (!n.disabled) n.click(); })()");
  };
  const hasAvatar = "getComputedStyle(document.querySelector('.who-img')).backgroundImage.startsWith('url(\"data:image/jpeg')";
  const path = () => js('location.pathname + location.search + location.hash');

  if (!ONLY || ONLY === 'flow') {
  console.log('地址与语言');
  await size(2209, 1266);
  await go(WRAPPED_PAGE);
  check('英文浏览器开 /wrapped/ 是英文、地址不变', (await path()) === '/wrapped/' && (await js('document.documentElement.lang')) === 'en', await path());
  await js("localStorage.setItem('fushi-lang', 'ja')");
  await go('/zh-cn/wrapped/');
  check('地址里的语言压过记住的选择，且不改写它', (await js("document.documentElement.lang + localStorage.getItem('fushi-lang')")) === 'zh-CNja');
  await go('/wrapped/?s=nope&lang=de');
  check('?lang= 换成对应路由，?s= 保留', (await path()) === '/de/wrapped/?s=nope', await path());
  await js("localStorage.clear(); localStorage.setItem('fushi-wrapped-back', 'zh-CN')");

  console.log('头像');
  cors = false;
  await go('/wrapped/#d=' + raw);
  await openStory();
  check('app 跳回 /wrapped/ 后接着用出发时的语言，载荷从地址栏抹掉', (await path()) === '/zh-cn/wrapped/', await path());
  await toEnd();
  await clickAct('share');
  check('没有 CORS 头：取不到头像时有提示', !(await js(hasAvatar)) && (await js("!document.querySelector('.avatar-fail').hidden")));
  await clickAct('lb-reset');
  await until("localStorage.getItem('fushi-wrapped-me')", '署名存下');
  cors = true;
  await go('/wrapped/#d=' + raw);
  await openStory();
  await toEnd();
  await clickAct('share');
  check('接口恢复后自动补上头像（之前存过空头像也补）', (await js(hasAvatar)) && (await js("document.querySelector('.avatar-fail').hidden")));
  await sleep(100);
  await shot('desktop-share');
  await clickAct('clear');
  await go('/wrapped/#d=' + raw);
  await openStory();
  await toEnd();
  await clickAct('share');
  check('自己移除的头像不会又冒出来', !(await js(hasAvatar)) && (await js("document.querySelector('.avatar-fail').hidden")));

  console.log('故事页里换语言');
  await js("(() => { const s = document.querySelector('.story-lang select'); s.value = 'de'; s.dispatchEvent(new Event('change')); })()");
  await until("document.documentElement.lang === 'de'", '换成德语');
  check('停在最后一屏、分享面板还开着、地址换成 /de/', (await path()) === '/de/wrapped/' && (await js("document.getElementById('story-next').disabled && !!document.querySelector('.share-sheet')")), await path());

  }

  console.log('版面');
  // 溢出：文字比自己的盒子宽，或跑出故事框
  const overflow = `(() => {
    const f = document.getElementById('story-frame').getBoundingClientRect();
    const bad = [];
    for (const el of document.querySelectorAll('#story-frame :is(.btn, .sticker, .s-label, .s-big, .s-mid, .s-sub, .mix-row > span, .mini, .story-top > *, .share-sheet p, .duo span)')) {
      if (!el.getClientRects().length) continue;
      const r = el.getBoundingClientRect();
      if (r.left < f.left - 1 || r.right > f.right + 1 || r.bottom > f.bottom + 1 || el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).display !== 'inline') bad.push((el.className || el.tagName) + ': ' + el.textContent.trim().slice(0, 40));
    }
    return bad;
  })()`;
  for (const [name, w, h] of [['desktop', 2209, 1266], ['laptop', 1366, 768], ['phone', 390, 844]]) {
    if (ONLY && ONLY !== name) continue;
    await size(w, h);
    await go(WRAPPED_PAGE);
    await js('localStorage.clear()'); // 记住的语言会把无前缀的英文页换掉
    for (const code of LANGS) {
      await go(routeFor(code, WRAPPED_PAGE));
      const wide = await js('document.documentElement.scrollWidth - document.documentElement.clientWidth');
      check(`${name} ${code} 首屏不横向溢出`, wide <= 0, wide);
      if (code === 'ar' || code === 'zh-CN') await shot(`${name}-${code}-landing`);
      await js("document.getElementById('demo').click()");
      await openStory();
      await js("document.getElementById('story-pause').click()");
      const bad = [];
      for (let i = 0; ; i++) {
        await sleep(30);
        bad.push(...(await js(overflow)).map((b) => i + ' ' + b));
        if (['zh-CN', 'de', 'ar'].includes(code)) { if (SHOTS) await sleep(60); await shot(`${name}-${code}-${String(i).padStart(2, '0')}`); }
        if (await js("document.getElementById('story-next').disabled")) break;
        await js("document.getElementById('story-next').click()");
      }
      await clickAct('share');
      await js("Promise.all(document.querySelector('.share-sheet').getAnimations({ subtree: true }).map((x) => x.finished)).then(() => true)");
      bad.push(...(await js(overflow)).map((b) => 'sheet ' + b));
      check(`${name} ${code} 每一屏文字都放得下`, bad.length === 0, bad);
    }
    if (name !== 'phone') {
      const fill = await js("(() => { const r = document.getElementById('story-frame').getBoundingClientRect(); return [r.width / innerWidth, r.height / innerHeight]; })()");
      check(name + ' 故事框占满窗口', fill[0] > 0.84 && fill[1] > 0.9, fill);
    }
  }
  check('没有脚本异常', errors.length === 0, errors);
} finally {
  // Windows 上 kill() 只杀得到启动器，真正的浏览器会留下来占着端口：让它自己退出
  await cdp?.send('Browser.close').catch(() => {});
  browser.kill();
  server.close();
  await sleep(500);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* 浏览器还没放手 */ }
}
console.log(failed ? `\n${failed} 项失败` : '\n全部通过');
process.exit(failed ? 1 : 0);
