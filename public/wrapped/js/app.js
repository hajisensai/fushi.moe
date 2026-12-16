/*
 * 入口：语言、「用 Fushi 打开」、接住 app 回传的载荷、选年份、开故事。
 *
 * 打开 fushi://wrapped?year=&return=<本页>；Fushi 在本机汇总那一年，再用浏览器打开
 * <本页>#d=<载荷>（payload.js）。# 后的内容不会发给服务器，读完立刻从地址栏抹掉。
 * 全程不发任何网络请求（除了本页自己的静态资源）。
 */

import { LANGS, detectLang, setLang, t } from './i18n.js';
import { decodePayload, summarize, yearsOf, PayloadError } from './payload.js';
import { Story } from './story.js';
import { demoPayload } from './demo.js';

const $ = (id) => document.getElementById(id);
const thisYear = new Date().getFullYear();

/** payload：app 回传的（或示例）；pickYear：还没拿到数据时选的年份。 */
const state = { payload: null, demo: false, pickYear: thisYear, waitTimer: 0, giveUpTimer: 0, waitYear: thisYear };

/** 等 app 回跳的上限：过了就不再转圈，改成「没等到」+ 再试一次（旧版 app 会静默忽略这条链接）。 */
const GIVE_UP_MS = 20000;

function applyI18n() {
  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
  document.title = t('meta.title');
  $('hero-year').textContent = thisYear;
  renderIdle();
  if (state.payload && !state.demo) renderReady();
}

function initLang() {
  const select = $('lang-select');
  for (const [code, name] of LANGS) select.append(new Option(name, code));
  const code = detectLang();
  setLang(code);
  select.value = code;
  select.addEventListener('change', () => { setLang(select.value); applyI18n(); });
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

/** 回跳地址：本页目录（不带 index.html / query / 片段），与 app 的白名单对齐。 */
function returnUrl() {
  return location.origin + location.pathname.replace(/index\.html$/, '');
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
  location.href = `fushi://wrapped?year=${year}&return=${encodeURIComponent(returnUrl())}`;
}

function renderIdle() {
  const years = [thisYear, thisYear - 1];
  $('idle-year-chips').replaceChildren(...years.map((y) => chip(String(y), y === state.pickYear, () => {
    state.pickYear = y;
    renderIdle();
  })));
  $('open').textContent = t('open.button', { year: state.pickYear });
}

function renderReady() {
  const p = state.payload;
  $('year-chips').replaceChildren(...yearsOf(p).map((y) => chip(y, y === String(p.y), () => {
    if (y !== String(p.y)) launch(+y);
  })));
  $('go').textContent = t('ready.go', { year: p.y });
}

function startStory() {
  story.open(summarize(state.payload), { demo: state.demo });
}

const story = new Story({
  onClose: (pickNew) => {
    if (state.demo) { state.payload = null; state.demo = false; show('idle'); }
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
    startStory();
  } catch (e) {
    console.error(e);
    show('idle');
    setError(t('err.' + (e instanceof PayloadError ? e.code : 'broken')));
  }
}

function initActions() {
  $('open').addEventListener('click', () => launch(state.pickYear));
  $('retry').addEventListener('click', () => launch(state.waitYear));
  $('cancel').addEventListener('click', () => show(state.payload ? 'ready' : 'idle'));
  $('demo').addEventListener('click', () => {
    state.payload = demoPayload(thisYear);
    state.demo = true;
    startStory();
  });
  $('go').addEventListener('click', startStory);
  $('again').addEventListener('click', () => launch(state.payload.y));
  // 浏览器复用这个标签页回跳时只是改了片段、不重新加载。
  window.addEventListener('hashchange', takeHash);
}

initLang();
applyI18n();
initActions();
takeHash();
