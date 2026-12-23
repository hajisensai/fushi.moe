/*
 * 年度总结页的语言：文案在 ../i18n/<code>.json（17 种，与站点同集），用到哪种取哪种。
 *
 * 判定顺序与站点 site.js 一致：?lang= → 地址里的语言前缀（/zh-cn/wrapped/）→ 记住的选择 → 浏览器语言。
 * 无前缀的 /wrapped/ 是英文默认路由，也是 app 唯一认得的回跳地址（app 的白名单只放行 /wrapped/），
 * 所以从 app 跳回来时先看出发前记下的语言（BACK_KEY）。页面显示哪种语言，地址栏就改成哪种的路由。
 *
 * 前缀表与 .vitepress/theme/lang-routes.mjs 同一张（tool/wrapped-routes.test.mjs 守两边一致）。
 */

export const LANGS = [
  ['zh-CN', '简体中文'], ['zh-HK', '繁體中文'], ['en', 'English'], ['ja', '日本語'], ['ko', '한국어'],
  ['de', 'Deutsch'], ['es', 'Español'], ['fr', 'Français'], ['it', 'Italiano'], ['nl', 'Nederlands'],
  ['pt-BR', 'Português (Brasil)'], ['ru', 'Русский'], ['tr', 'Türkçe'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'],
  ['id', 'Bahasa Indonesia'], ['ar', 'العربية'],
];
const DEFAULT = 'en';
const STORE = 'fushi-lang';
const BACK_KEY = 'fushi-wrapped-back';

/** 语言 → 路径前缀：小写语言码，英文没有。 */
export const prefixOf = (code) => (code === DEFAULT ? '' : '/' + code.toLowerCase());

const PATH_RE = new RegExp('^(.*?)(?:/(' + LANGS.map(([c]) => c.toLowerCase()).filter((c) => c !== DEFAULT).join('|') + '))?/wrapped(?:/(?:index\\.html)?)?$');

/**
 * 地址拆成 { base, code }：base 是站点根（正式站是空串，GitHub Pages 镜像是 /fushi.moe），
 * code 是地址里写明的语言，没写为 null。
 * @param {string} pathname
 * @returns {{ base: string, code: string | null }}
 */
export function parsePath(pathname) {
  const m = PATH_RE.exec(pathname);
  if (!m) return { base: '', code: null };
  const hit = LANGS.find(([c]) => c.toLowerCase() === m[2]);
  return { base: m[1], code: hit ? hit[0] : null };
}

/** 当前站点下，某语言的年度总结页路径。 @param {string} code */
export const wrappedPath = (code) => parsePath(location.pathname).base + prefixOf(code) + '/wrapped/';
/** 当前语言的站内页面路径（'/'、'/download'）。 @param {string} page */
export const sitePath = (page) => parsePath(location.pathname).base + prefixOf(current) + page;

/** @param {string} tag BCP 47 标签 @returns {string | null} */
export function matchTag(tag) {
  const s = String(tag || '').toLowerCase();
  if (!s) return null;
  if (/^zh\b/.test(s)) return /hant|tw|hk|mo/.test(s) ? 'zh-HK' : 'zh-CN';
  const hit = LANGS.find(([c]) => c.toLowerCase() === s) || LANGS.find(([c]) => c.toLowerCase().split('-')[0] === s.split('-')[0]);
  return hit ? hit[0] : null;
}

function read(key) { try { return localStorage.getItem(key); } catch { return null; } }
function write(key, value) { try { localStorage.setItem(key, value); } catch { /* 隐私模式：只是记不住 */ } }

/** @returns {string} */
export function detectLang() {
  const query = matchTag(new URLSearchParams(location.search).get('lang'));
  if (query) return query;
  const { code } = parsePath(location.pathname);
  if (code) return code;
  const back = location.hash.startsWith('#d=') && matchTag(read(BACK_KEY));
  if (back) return back;
  const stored = matchTag(read(STORE));
  if (stored) return stored;
  for (const l of navigator.languages || [navigator.language]) {
    const hit = matchTag(l);
    if (hit) return hit;
  }
  return DEFAULT;
}

/** 访客在菜单里选的语言：与站点其他页共用。 */
export const rememberLang = (code) => write(STORE, code);
/** 去唤起 app 之前记下当前语言，跳回 /wrapped/ 时接着用。 */
export const rememberBack = () => write(BACK_KEY, current);

let current = DEFAULT;
let dict = {};
const cache = new Map();

function load(code) {
  if (!cache.has(code)) {
    const p = fetch(new URL('../i18n/' + code + '.json', import.meta.url)).then((r) => {
      if (!r.ok) throw new Error('dictionary ' + code + ': HTTP ' + r.status);
      return r.json();
    });
    p.catch(() => cache.delete(code)); // 失败不留着，下次选还能再取
    cache.set(code, p);
  }
  return cache.get(code);
}

let request = 0;
/**
 * 换语言：取字典、改 <html lang/dir>、把地址栏改成该语言的路由。连着换几次以最后一次为准。
 * @param {string} code
 * @returns {Promise<boolean>} 是否真的换成了（取不到字典会抛）
 */
export async function setLang(code) {
  const mine = ++request;
  const next = await load(code);
  if (mine !== request) return false;
  current = code;
  dict = next;
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  url.pathname = wrappedPath(code);
  if (url.href !== location.href) history.replaceState(null, '', url);
  return true;
}

export function lang() { return current; }

export function t(key, vars) {
  let v = dict[key] ?? key;
  if (vars) v = v.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  return v;
}

/** 阿拉伯语也用西式数字：和卡片上的大数字、单位排在一起不乱。 */
const locale = () => (current === 'ar' ? 'ar-u-nu-latn' : current === 'en' ? 'en-US' : current);

export function fmt(num, digits = 0) {
  return new Intl.NumberFormat(locale(), { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(num);
}

const dateText = (utcMs, options) => new Intl.DateTimeFormat(locale(), { ...options, timeZone: 'UTC' }).format(utcMs);
/** 句首字母大写（欧洲语言的星期 / 月份名在句中是小写）。 */
export const capital = (s) => s.charAt(0).toLocaleUpperCase(current) + s.slice(1);

/** 'yyyy-MM-dd' → 本地化日期（不带年份）。 */
export const fmtDate = (key) => dateText(Date.parse(key + 'T00:00:00Z'), { month: 'long', day: 'numeric' });
/** 0 = 一月。 */
export const monthName = (m) => capital(dateText(Date.UTC(2024, m, 1), { month: 'long' }));
/** 0 = 周一（2024-01-01 是周一）。 */
export const weekdayName = (d) => dateText(Date.UTC(2024, 0, 1 + d), { weekday: 'long' });
