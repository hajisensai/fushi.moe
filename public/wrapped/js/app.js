/*
 * 入口：语言、「用 Fushi 打开」、接住 app 回传的载荷、选年份、开故事。
 *
 * 打开 fushi://wrapped?year=&return=<本页>；Fushi 在本机汇总那一年，再用浏览器打开
 * <本页>#d=<载荷>（payload.js）。# 后的内容不会发给服务器，读完立刻从地址栏抹掉。
 * 默认不发任何网络请求（除了本页自己的静态资源）。只有用户在最后一页主动点「上传并生成链接」
 * 才会把这份载荷 POST 给 /api/wrapped（share.js）；别人打开 ?s=<id> 时从那里取回来回放。
 */

import { LANGS, detectLang, rememberBack, rememberLang, setLang, sitePath, t, wrappedPath } from './i18n.js';
import { decodePayload, summarize, yearsOf, PayloadError } from './payload.js';
import { Story } from './story.js';
import { demoPayload } from './demo.js';
import { fetchShare, loadIdentity, ShareError } from './share.js';

const $ = (id) => document.getElementById(id);
const now = new Date();
const thisYear = now.getFullYear();
/**
 * 还没拿到数据时生成哪一年：1 月还在回顾去年，其余月份是今年。不再在首屏摆年份按钮——
 * 「2025」突然出现在 2026 年的页面上只会让人困惑；app 回传后，它真正有数据的年份
 * （payload.years）会出现在「拿到了」那块里，想看别的年份从那里切。
 */
const defaultYear = now.getMonth() === 0 ? thisYear - 1 : thisYear;

/** payload：app 回传的（或示例）；raw：它原样的 `#d=` 值（上传分享时用）。 */
const state = { payload: null, raw: null, demo: false, pickYear: defaultYear, waitTimer: 0, giveUpTimer: 0, waitYear: defaultYear };

/** 等 app 回跳的上限：过了就不再转圈，改成「没等到」+ 再试一次（旧版 app 会静默忽略这条链接）。 */
const GIVE_UP_MS = 20000;

function applyI18n() {
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const text = t(el.dataset.i18n);
    if (text !== el.dataset.i18n) el.textContent = text; // 字典没取到就留着构建时烤好的文字
  }
  for (const el of document.querySelectorAll('[data-i18n-label]')) el.setAttribute('aria-label', t(el.dataset.i18nLabel));
  for (const el of document.querySelectorAll('[data-page]')) el.href = sitePath(el.dataset.page);
  document.title = t('meta.title');
  $('hero-year').textContent = defaultYear;
  renderIdle();
  if (state.payload && !state.demo) renderReady();
}

/** 顶栏和故事框里各有一个语言选择，两个始终同步。 */
const langSelects = () => document.querySelectorAll('.lang-select');

function syncLangSelects(code) {
  for (const el of langSelects()) el.value = code;
  $('story-lang-name').textContent = LANGS.find(([c]) => c === code)[1];
}

async function initLang() {
  let shown = detectLang();
  try {
    await setLang(shown);
  } catch (e) {
    // 字典取不到：页面是构建时按地址烤好的那种语言，照常能看。
    console.error(e);
  }
  for (const select of langSelects()) {
    for (const [code, name] of LANGS) select.append(new Option(name, code));
    select.addEventListener('change', async () => {
      const code = select.value;
      try {
        if (!await setLang(code)) return;
      } catch (e) {
        console.error(e);
        syncLangSelects(shown);
        return;
      }
      shown = code;
      rememberLang(code);
      syncLangSelects(code);
      applyI18n();
      story.relabel();
    });
  }
  syncLangSelects(shown);
}

function show(panel) {
  $('drop-idle').hidden = panel !== 'idle';
  $('drop-busy').hidden = panel !== 'busy';
  $('drop-ready').hidden = panel !== 'ready';
  if (panel !== 'busy') { clearTimeout(state.waitTimer); clearTimeout(state.giveUpTimer); }
}

function setError(msg) {
  const el = $('drop-error');
  el.hidden = !msg;
  el.textContent = msg || '';
}

function chip(label, pressed, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.textContent = label;
  b.setAttribute('aria-pressed', String(pressed));
  b.addEventListener('click', onClick);
  return b;
}

/**
 * 回跳地址：固定用无前缀的 /wrapped/。app 的白名单只认它，带语言前缀的会被改回正式站默认地址；
 * 回来后按 rememberBack 记下的语言换回 /zh-cn/wrapped/ 这类地址。
 */
function returnUrl() {
  return location.origin + wrappedPath('en');
}

/** 唤起 Fushi 汇总 [year]。页面一直没被切走就提示去下载 / 更新。 */
function launch(year) {
  setError('');
  show('busy');
  state.waitYear = year;
  $('wait-help').hidden = true;
  $('retry').hidden = true;
  $('wait-spinner').hidden = false;
  $('wait-text').textContent = t('wait.text');
  let left = false;
  const onHide = () => { left = true; };
  document.addEventListener('visibilitychange', onHide, { once: true });
  window.addEventListener('blur', onHide, { once: true });
  state.waitTimer = setTimeout(() => {
    document.removeEventListener('visibilitychange', onHide);
    window.removeEventListener('blur', onHide);
    $('wait-help').hidden = false;
    if (left) $('wait-help').firstElementChild.textContent = t('wait.helpLeft');
    else $('wait-help').firstElementChild.textContent = t('wait.help');
  }, 3500);
  state.giveUpTimer = setTimeout(() => {
    $('wait-spinner').hidden = true;
    $('wait-text').textContent = t('wait.timeout');
    $('wait-help').hidden = false;
    $('wait-help').firstElementChild.textContent = t('wait.timeoutHelp');
    $('retry').hidden = false;
  }, GIVE_UP_MS);
  rememberBack();
  location.href = `fushi://wrapped?year=${year}&return=${encodeURIComponent(returnUrl())}`;
}

function renderIdle() {
  $('open').textContent = t('open.button', { year: state.pickYear });
}

function renderReady() {
  const p = state.payload;
  $('year-chips').replaceChildren(...yearsOf(p).map((y) => chip(y, y === String(p.y), () => {
    if (y !== String(p.y)) launch(+y);
  })));
  $('go').textContent = t('ready.go', { year: p.y });
}

async function startStory() {
  const summary = summarize(state.payload);
  const identity = await loadIdentity(summary.profileName, summary.leaderboard);
  story.open(summary, { demo: state.demo, raw: state.raw, identity });
}

const story = new Story({
  onClose: (pickNew) => {
    if (state.demo) { state.payload = null; state.raw = null; state.demo = false; show('idle'); }
    if (pickNew) launch(state.payload ? state.payload.y : state.pickYear);
    $('drop-section').scrollIntoView({ block: 'center' });
  },
});

/** 地址栏里有 app 回传的 `#d=` 就接住：先抹掉地址栏，再解码、开故事。 */
async function takeHash() {
  const m = /^#d=([A-Za-z0-9_-]+)$/.exec(location.hash);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  setError('');
  try {
    const payload = await decodePayload(m[1]);
    state.payload = payload;
    state.raw = m[1];
    state.demo = false;
    state.pickYear = payload.y;
    renderReady();
    if (!payload.tot || !payload.tot[0] && !payload.tot[1]) {
      show('idle');
      setError(t('err.empty', { year: payload.y }));
      renderIdle();
      return;
    }
    show('ready');
    await startStory();
  } catch (e) {
    console.error(e);
    show('idle');
    setError(t('err.' + (e instanceof PayloadError ? e.code : 'broken')));
  }
}

/** 别人分享的链接 ?s=<id>：取回那份载荷，以「看别人的」模式回放（不能再上传 / 重新生成）。 */
async function takeShared() {
  const id = new URLSearchParams(location.search).get('s');
  if (!id) return false;
  setError('');
  show('busy');
  $('wait-help').hidden = true;
  $('retry').hidden = true;
  $('wait-spinner').hidden = false;
  $('wait-text').textContent = t('shared.loading');
  try {
    const rec = await fetchShare(id);
    const payload = await decodePayload(rec.d);
    const summary = summarize(payload);
    // 署名以分享者填的为准；他没填就不显示 app 里的 Profile 名。
    summary.profileName = rec.name || '';
    show('idle');
    story.open(summary, { mode: 'shared', identity: { name: rec.name || '', avatar: rec.avatar || '' } });
  } catch (e) {
    console.error(e);
    show('idle');
    const code = e instanceof ShareError ? e.code : e instanceof PayloadError ? e.code : 'shareLoad';
    setError(t('err.' + code));
  }
  return true;
}

function initActions() {
  $('open').addEventListener('click', () => launch(state.pickYear));
  $('retry').addEventListener('click', () => launch(state.waitYear));
  $('cancel').addEventListener('click', () => show(state.payload ? 'ready' : 'idle'));
  $('demo').addEventListener('click', () => {
    state.payload = demoPayload(defaultYear);
    state.raw = null;
    state.demo = true;
    void startStory();
  });
  $('go').addEventListener('click', () => void startStory());
  $('again').addEventListener('click', () => launch(state.payload.y));
  // 浏览器复用这个标签页回跳时只是改了片段、不重新加载。
  window.addEventListener('hashchange', takeHash);
}

await initLang();
applyI18n();
initActions();
if (location.hash.startsWith('#d=')) takeHash();
else takeShared();
