/*
 * fushi.moe 站点脚本：深浅色主题 + 界面语言 + 顶栏语言菜单 + 浮动「回到顶部」。
 *
 * 主题那一段在文件最前面（<body> 解析之前就把 <html data-theme> 写好，不闪），
 * 与语言互不相干：语言要等字典、主题不等任何东西。深色 token 在 public/chrome.css。
 *
 * 语言集合与 app 的界面语言完全一致（17 种，fushi/lib/i18n/*.i18n.json）。
 * 源标记是简体中文（SOURCE，字典源语言）；构建后每种语言各烤一份静态页
 * （英文是默认路由，其余在 /<prefix>/ 下，表见 .vitepress/theme/lang-routes.mjs），
 * <html lang> 就是这一页烤的语言。访客语言与之不同时按 /i18n/<code>.json
 * 用 data-i18n="key" 把元素 innerHTML 换掉（字典值可含 <b>/<a> 等内联标记，
 * 全部是本仓库自己的文件，不接收任何外部输入），站内链接也改到该语言的页面。
 *
 * 地址与语言是一回事，两条规矩合起来维持这个不变式：
 *   ① 判定顺序 ?lang= → URL 语言前缀 → 记住的选择 → 浏览器 Accept-Language；
 *      地址里写了语言就按地址来，不让偏好把它顶掉。
 *   ② 页面换到哪种语言，就把地址栏的前缀 replaceState 成哪种（syncUrlLang）。
 * 违反它的表现是「地址栏 /zh-cn 页面却是英文」「切了语言地址还是上一种」，
 * 分享出去的链接因此打开是另一种语言。
 *
 * 这个文件**同步**挂在 <head> 里：非中文用户第一帧之前就得把 body 藏住，
 * 否则会先闪一屏中文再换语言。字典拿不到或超时就照常显示中文——脚本的
 * 任何失败都只能退化成「看到中文」，不能是白屏。
 *
 * VitePress 页（有 #app）由 Layout.vue 在 hydrate 之后调 fushiI18n.apply()：
 * hydrate 之前改 DOM 文本，Vue 会按服务端 vnode 把它改回去。静态首页
 * 在 DOMContentLoaded 自动应用。
 */
(function () {
  'use strict';

  /** 与 app 同集；顺序即菜单顺序。第二项是该语言的自称，菜单里不翻译。 */
  var LANGS = [
    ['zh-CN', '简体中文'],
    ['zh-HK', '繁體中文'],
    ['en', 'English'],
    ['ja', '日本語'],
    ['ko', '한국어'],
    ['de', 'Deutsch'],
    ['es', 'Español'],
    ['fr', 'Français'],
    ['it', 'Italiano'],
    ['nl', 'Nederlands'],
    ['pt-BR', 'Português (Brasil)'],
    ['ru', 'Русский'],
    ['tr', 'Türkçe'],
    ['vi', 'Tiếng Việt'],
    ['th', 'ไทย'],
    ['id', 'Bahasa Indonesia'],
    ['ar', 'العربية'],
  ];
  var SOURCE = 'zh-CN';
  /** 语言 → 路径前缀，与 .vitepress/theme/lang-routes.mjs 同一张表（tool/lang-routes.test.mjs 守两边一致）。 */
  var LANG_PREFIX = { en: '', 'zh-CN': '/zh-cn', 'zh-HK': '/zh-hk', ja: '/ja', ko: '/ko', de: '/de', es: '/es', fr: '/fr', it: '/it', nl: '/nl', 'pt-BR': '/pt-br', ru: '/ru', tr: '/tr', vi: '/vi', th: '/th', id: '/id', ar: '/ar' };
  /** 有语言版本的页面；/privacy 只有英文，/faq 下的文章各写各的语言。 */
  var LANG_PAGES = { '/': 1, '/download': 1, '/immersion': 1 };
  /** 常见问题文章写了哪几种语言（faq/<slug>.md 简体 + .en / .zh-HK 译文；tool/lang-routes.test.mjs 对着 faq/ 目录守）。 */
  var FAQ_LANGS = ['zh-CN', 'en', 'zh-HK'];
  var LINK_RE = /^(?:\/(zh-cn|zh-hk|ja|ko|de|es|fr|it|nl|pt-br|ru|tr|vi|th|id|ar)(?=\/|$))?(\/[^?#]*)?([?#].*)?$/;
  var STORE = 'fushi-lang';
  var RTL = { ar: true };
  var PENDING_CLASS = 'i18n-pending';
  var PENDING_TIMEOUT_MS = 2500;

  var root = document.documentElement;

  /* ------------------------------ 深浅色主题 ------------------------------ */
  /*
   * 这一段必须排在文件最前面做完：脚本同步挂在 <head>，此刻 <body> 还没解析，
   * 把 <html data-theme> 写好就不会先闪一屏亮色再翻面（i18n 那套藏 body 的办法
   * 在这里用不上——主题不需要等任何网络请求）。
   *
   * 三档选择 auto / light / dark 存 localStorage，写到 <html> 上的却只有解析后的
   * light | dark 两档（深色 token 的选择器见 public/chrome.css）：CSS 只关心现在是哪档，
   * 「跟随系统」是选择、不是一种配色。没选过（auto）时跟着系统实时变；显式选过就钉住，
   * 系统再变也不动——那是访客当面推翻过的判断。
   */
  var THEME_STORE = 'fushi-theme';
  var THEMES = ['light', 'dark'];
  var darkMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function readTheme() {
    try {
      var v = localStorage.getItem(THEME_STORE);
      if (THEMES.indexOf(v) >= 0) return v;
    } catch (_) { /* 隐私模式读不到 → 跟随系统 */ }
    return 'auto';
  }

  /** auto → 系统当前那一档；显式选择原样返回。拿不到 matchMedia 的旧引擎按亮色。 */
  function resolveTheme(choice) {
    if (choice !== 'auto') return choice;
    return darkMq && darkMq.matches ? 'dark' : 'light';
  }

  var themeChoice = readTheme();

  function applyTheme() {
    root.setAttribute('data-theme', resolveTheme(themeChoice));
    syncThemeButtons();
  }

  /** 顶栏那颗钮：aria-pressed 就是「现在是不是深色」，图标由 CSS 按 <html data-theme> 换。 */
  function syncThemeButtons() {
    var dark = root.getAttribute('data-theme') === 'dark';
    var btns = document.querySelectorAll('.site-nav-theme');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  /** 点一下 = 切到当前看到的那档的反面，并记成显式选择。 */
  function setTheme(choice) {
    if (choice !== 'auto' && THEMES.indexOf(choice) < 0) return;
    themeChoice = choice;
    try {
      if (choice === 'auto') localStorage.removeItem(THEME_STORE);
      else localStorage.setItem(THEME_STORE, choice);
    } catch (_) { /* 存不了不影响本次 */ }
    applyTheme();
    document.dispatchEvent(new CustomEvent('fushi:theme', { detail: { theme: resolveTheme(themeChoice), choice: themeChoice } }));
  }

  applyTheme();

  // 没选过时跟着系统实时变（改系统外观时页面当场翻面，不用刷新）。
  if (darkMq) {
    var onSystemTheme = function () { if (themeChoice === 'auto') applyTheme(); };
    if (darkMq.addEventListener) darkMq.addEventListener('change', onSystemTheme);
    else if (darkMq.addListener) darkMq.addListener(onSystemTheme);
  }

  function wireThemeButtons() {
    var btns = document.querySelectorAll('.site-nav-theme');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].__fushiThemeWired) continue;
      btns[i].__fushiThemeWired = true;
      btns[i].addEventListener('click', function () {
        setTheme(resolveTheme(themeChoice) === 'dark' ? 'light' : 'dark');
      });
    }
    syncThemeButtons();
  }

  var codes = LANGS.map(function (l) { return l[0]; });
  /**
   * 这一页烤在 HTML 里的语言：读 <html lang>。脚本在 <head> 里同步跑，html 起始标签已经解析，
   * body 还没有——所以只能看这个属性，不能看正文。手写首页源文件是简体中文，构建后
   * 每种语言各烤一份（tool/build_lang_routes.mjs）；VitePress 页按目录 locale 出 <html lang>。
   *
   * 每次 apply 都重新读，不能缓存：VitePress 页之间是站内路由、不整页刷新，切到新页面时
   * VitePress 会把 <html lang> 改成新页 locale 的语言（/faq 是英文、/zh-cn/immersion 是中文），
   * Layout.vue 随后再调一次 apply()，此时「页面自带的语言」就是这个新值。
   */
  function pageSource() { return matchTag(root.getAttribute('lang')) || SOURCE; }
  var PAGE_SOURCE = pageSource();

  /**
   * 这一页 URL 里的语言前缀：`/zh-cn/…` → `zh-CN`，默认路由（英文，无前缀）→ null。
   * 前缀是访客**显式**要的语言（分享链接、hreflang、收藏），压过记住的偏好和浏览器检测。
   * @param {string} pathname
   * @returns {string|null}
   */
  function prefixLangOf(pathname) {
    var m = LINK_RE.exec(pathname);
    if (!m || !m[1]) return null;
    for (var i = 0; i < codes.length; i++) {
      if (LANG_PREFIX[codes[i]] === '/' + m[1]) return codes[i];
    }
    return null;
  }
  var PAGE_PREFIX = prefixLangOf(location.pathname);

  function nameOf(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i][0] === code) return LANGS[i][1];
    return code;
  }

  /** 浏览器语言 → 站点语言。zh 按字形分流（繁体/港台澳 → zh-HK，其余 → zh-CN），pt 归 pt-BR。 */
  function matchTag(tag) {
    var t = String(tag || '').toLowerCase();
    if (!t) return null;
    for (var i = 0; i < codes.length; i++) if (codes[i].toLowerCase() === t) return codes[i];
    var primary = t.split('-')[0];
    if (primary === 'zh') {
      return /hant|tw|hk|mo/.test(t) ? 'zh-HK' : 'zh-CN';
    }
    if (primary === 'pt') return 'pt-BR';
    for (var j = 0; j < codes.length; j++) {
      if (codes[j].toLowerCase().split('-')[0] === primary) return codes[j];
    }
    return null;
  }

  /**
   * 浏览器语言列表 → 站点语言：navigator.languages（= 请求头 Accept-Language 的顺序）里
   * 第一个本站支持的语言，都不支持才退回英文。这是 Accept-Language 协商的标准做法，
   * 不掺任何地区/时区猜测——用户的浏览器把什么语言排在第一，就给什么。
   * 判定过程打到 console，用户核对「为什么给了我这个语言」时一眼能看到列表。
   */
  function detect() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    var code = 'en';
    for (var i = 0; i < list.length; i++) {
      var hit = matchTag(list[i]);
      if (hit) { code = hit; break; }
    }
    try { console.info('[fushi i18n] navigator.languages', Array.prototype.slice.call(list), '->', code); } catch (_) { /* 无 console 也无妨 */ }
    return code;
  }

  function readStored() {
    try {
      var v = localStorage.getItem(STORE);
      if (v === 'auto' || codes.indexOf(v) >= 0) return v;
    } catch (_) { /* 隐私模式读不到 → 自动 */ }
    return 'auto';
  }

  function writeStored(choice) {
    try { localStorage.setItem(STORE, choice); } catch (_) { /* 存不了不影响本次 */ }
  }

  /**
   * 这一次要显示哪种语言：`?lang=` → URL 语言前缀 → 记住的选择 → 自动。
   *
   * 前缀路由排在记住的选择前面：`/ja/download` 这种链接把语言写在地址里，
   * 是访客点进来时提出的要求，不能被上次记住的偏好或浏览器 Accept-Language 顶掉
   * （顶掉的表现就是「地址栏 /zh-cn 页面却是英文」）。它只作用于本次访问、不写
   * localStorage：别人分享的日语链接不该把这台机器的偏好改成日语。
   */
  function readChoice() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q) {
      var m = q === 'auto' ? 'auto' : matchTag(q);
      if (m) { writeStored(m); return m; }
    }
    if (PAGE_PREFIX) return PAGE_PREFIX;
    var stored = readStored();
    var article = articleLangOf(location.pathname);
    // 常见问题文章的地址也写明了语言（faq/<slug> 是简体、faq/<slug>.<lang> 是译文），和前缀一样压过偏好：
    // 从搜索结果 / 分享链接打开英文那篇，页壳就是英文，不会英文正文配中文页壳。
    // 例外：访客的语言根本没有文章（德语等），列表本来就退回英文版——那篇英文是退路不是访客要的语言，界面留在他的语言。
    if (article && (article !== 'en' || FAQ_LANGS.indexOf(resolve(stored)) >= 0)) return article;
    return stored;
  }

  /**
   * 常见问题文章地址里的语言：/faq/<slug> → zh-CN，/faq/<slug>.<lang> → lang；列表 /faq 与别的页 → null。
   * @param {string} pathname
   * @returns {string|null}
   */
  function articleLangOf(pathname) {
    var m = /^\/faq\/[^/.]+(?:\.([A-Za-z-]+))?(?:\.html)?\/?$/.exec(pathname);
    if (!m) return null;
    var l = m[1] ? matchTag(m[1]) : 'zh-CN';
    return l && FAQ_LANGS.indexOf(l) >= 0 ? l : null;
  }

  function resolve(choice) { return choice === 'auto' ? detect() : choice; }

  /** 烤好的页面随带的字典片段（内联脚本 T('key') 要用的键），同语言访客不必再拉整份字典。 */
  var INLINE = (function () {
    var el = document.getElementById('fushi-dict');
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (_) { return null; }
  })();

  /** 站内链接改到指定语言的页面；不是语言路由页的路径（/privacy、/releases/…）原样。 */
  function localizeHref(href, code) {
    if (href.charAt(0) !== '/') return href;
    var m = LINK_RE.exec(href);
    if (!m) return href;
    var page = m[2] || '/';
    if (!LANG_PAGES[page]) return href;
    var prefix = LANG_PREFIX[code] || '';
    return (prefix ? (page === '/' ? prefix + '/' : prefix + page) : page) + (m[3] || '');
  }

  function localizeLinks(code) {
    var as = document.querySelectorAll('a[href^="/"]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute('href');
      var to = localizeHref(h, code);
      if (to !== h) as[i].setAttribute('href', to);
    }
  }

  /**
   * 站点不变式：**地址栏的语言前缀 == 页面正在显示的语言**。
   *
   * 每种语言都有自己的静态路由，所以「显示的语言」总有一个地址能表达它。访客在默认
   * 路由上被自动判成中文、或从菜单换了语言，都要把地址栏改过去——否则复制出去的链接、
   * 刷新、加书签拿到的都是另一种语言。用 replaceState 而不是跳转：内容已经在页面上换
   * 好了，再发一次请求只会白闪一下，而刷新时那个地址烤的就是同一种语言。
   * 不是语言路由页（/privacy、/releases/…）localizeHref 原样返回，地址不动。
   */
  function syncUrlLang(code) {
    if (!window.history || !history.replaceState) return;
    var here = location.pathname + location.search + location.hash;
    var to = localizeHref(here, code);
    if (to !== here) history.replaceState(history.state, '', to);
  }

  var dicts = {};
  function loadDict(code) {
    if (dicts[code]) return dicts[code];
    dicts[code] = fetch('/i18n/' + code + '.json', { cache: 'default' })
      .then(function (r) { if (!r.ok) throw new Error('i18n ' + r.status); return r.json(); })
      .catch(function (e) { delete dicts[code]; throw e; });
    return dicts[code];
  }

  var state = { choice: readChoice(), lang: SOURCE, dict: null, ready: null };
  state.lang = resolve(state.choice);

  // 语言与本页烤的不同：第一帧前藏住 body。超时兜底保证任何情况下页面都会露出来。
  if (state.lang !== PAGE_SOURCE) {
    root.classList.add(PENDING_CLASS);
    setTimeout(function () { root.classList.remove(PENDING_CLASS); }, PENDING_TIMEOUT_MS);
  }

  function setAttrs(el, spec, dict) {
    spec.split(';').forEach(function (pair) {
      var eq = pair.indexOf('=');
      if (eq < 0) return;
      var attr = pair.slice(0, eq).trim();
      var key = pair.slice(eq + 1).trim();
      if (typeof dict[key] === 'string') el.setAttribute(attr, dict[key]);
    });
  }

  function metaContent(name) {
    var el = document.querySelector('meta[name="' + name + '"]');
    return el ? el.getAttribute('content') : null;
  }

  /** 「{key} 固定文字」模板填字典值；模板缺失或任一键缺失返回 null（保留页面原值）。 */
  function fill(tpl, dict) {
    if (typeof tpl !== 'string') return null;
    var missing = false;
    var out = tpl.replace(/\{([\w.]+)\}/g, function (_, key) {
      if (typeof dict[key] === 'string') return dict[key];
      missing = true;
      return '';
    });
    return missing ? null : out;
  }

  function applyDict(dict, code) {
    root.lang = code;
    root.dir = RTL[code] ? 'rtl' : 'ltr';
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      if (typeof dict[key] === 'string') els[i].innerHTML = dict[key];
    }
    var attrEls = document.querySelectorAll('[data-i18n-attr]');
    for (var j = 0; j < attrEls.length; j++) {
      setAttrs(attrEls[j], attrEls[j].getAttribute('data-i18n-attr'), dict);
    }
    localizeLinks(code);
    syncUrlLang(code);
    // 每页在 <meta name="fushi-title" / "fushi-description"> 里声明自己的标题 / 描述模板
    // （{key} 取字典值，如「{dl.title} | Fushi」）；没声明的页（隐私政策）标题不动。
    var title = fill(metaContent('fushi-title'), dict);
    if (title !== null) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    var descTpl = fill(metaContent('fushi-description'), dict);
    if (desc && descTpl !== null) desc.setAttribute('content', descTpl.replace(/<[^>]*>/g, ''));
    state.dict = dict;
    state.lang = code;
    syncLangMenus();
    root.classList.remove(PENDING_CLASS);
    document.dispatchEvent(new CustomEvent('fushi:i18n', { detail: { lang: code, dict: dict } }));
  }

  /** 把当前语言应用到页面。与本页烤的语言相同且从未切过 → 标记已是该语言，什么都不用换。 */
  function apply() {
    var code = resolve(state.choice);
    var source = pageSource();
    if (code === source && !state.dict) {
      state.lang = code;
      root.lang = code; root.dir = RTL[code] ? 'rtl' : 'ltr';
      syncUrlLang(code);
      syncLangMenus();
      root.classList.remove(PENDING_CLASS);
      document.dispatchEvent(new CustomEvent('fushi:i18n', { detail: { lang: code, dict: INLINE || {} } }));
      return Promise.resolve();
    }
    // 站内路由切到一个别的语言烤的页面（中文访客进 /faq）而字典还没拉过：和首次加载一样，
    // 拉到之前藏住 body，免得先闪一屏英文再换。字典已在手（Promise 缓存）时 then 在下一帧前就跑完，不用藏。
    if (code !== source && !dicts[code]) {
      root.classList.add(PENDING_CLASS);
      setTimeout(function () { root.classList.remove(PENDING_CLASS); }, PENDING_TIMEOUT_MS);
    }
    return loadDict(code).then(function (dict) { applyDict(dict, code); }, function () {
      root.classList.remove(PENDING_CLASS);
    });
  }

  function t(key, fallback) {
    var d = state.dict || INLINE;
    return d && typeof d[key] === 'string' ? d[key] : fallback;
  }

  function set(choice) {
    if (choice !== 'auto' && codes.indexOf(choice) < 0) return Promise.resolve();
    state.choice = choice;
    writeStored(choice);
    // 访客在菜单里显式换了语言：常见问题的文章各写各的语言（不在 LANG_PAGES 里），正文要换成
    // 同一篇的译文得由页壳路由过去（Layout.vue 听这个事件）。只在显式切换时发——打开一篇文章时
    // 地址就是访客要看的那篇，不能因为记住的偏好把它跳走。
    return apply().then(function () {
      state.chosen = resolve(choice);
      document.dispatchEvent(new CustomEvent('fushi:lang-choice', { detail: { lang: state.chosen } }));
    });
  }

  /** 顶栏语言菜单：按钮上显示当前生效的语言，列表里标出当前选择（auto 或语言码），「自动」项带上实际检出的语言名。 */
  function syncLangMenus() {
    var roots = document.querySelectorAll('.site-nav-lang');
    for (var i = 0; i < roots.length; i++) {
      var root_ = roots[i];
      var cur = root_.querySelector('.site-nav-lang-current');
      if (cur) cur.textContent = nameOf(resolve(state.choice));
      var items = root_.querySelectorAll('.site-nav-lang-menu button[data-lang]');
      for (var j = 0; j < items.length; j++) {
        var code = items[j].getAttribute('data-lang');
        var on = code === state.choice;
        items[j].classList.toggle('on', on);
        items[j].setAttribute('aria-selected', on ? 'true' : 'false');
        if (code === 'auto') {
          var sub = items[j].querySelector('.site-nav-lang-sub');
          if (sub) sub.textContent = nameOf(resolve('auto'));
        }
      }
    }
  }

  function closeLangMenus(except) {
    var roots = document.querySelectorAll('.site-nav-lang');
    for (var i = 0; i < roots.length; i++) {
      if (roots[i] === except) continue;
      var menu = roots[i].querySelector('.site-nav-lang-menu');
      var btn = roots[i].querySelector('.site-nav-lang-btn');
      if (menu) menu.hidden = true;
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  }

  function wireLangMenus() {
    var roots = document.querySelectorAll('.site-nav-lang');
    for (var i = 0; i < roots.length; i++) {
      (function (root_) {
        var btn = root_.querySelector('.site-nav-lang-btn');
        var menu = root_.querySelector('.site-nav-lang-menu');
        if (!btn || !menu) return;
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var open = menu.hidden;
          closeLangMenus(root_);
          menu.hidden = !open;
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        menu.addEventListener('click', function (e) {
          var item = e.target.closest('button[data-lang]');
          if (!item) return;
          e.stopPropagation();
          closeLangMenus();
          set(item.getAttribute('data-lang'));
        });
      })(roots[i]);
    }
    document.addEventListener('click', function () { closeLangMenus(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLangMenus(); });
  }

  /* --------------------------- GitHub star 数 --------------------------- */
  /*
   * 数据走同域 /api/stars（Worker 侧边缘缓存 15 分钟，一次回源服务所有访客）。
   * 让浏览器直接打 api.github.com 会按访客 IP 限流，大陆网络也常常连不上——
   * 那个地址只在同域端点不存在时兜底（本地 dev、GitHub Pages 直连这类没有 Worker 的场景）。
   *
   * 本地存的那个数只是「首帧种子」：进站先用上次的数字把徽章画出来，不闪空位，
   * 然后每次访问都照常刷一遍。它不是缓存，所以没有 TTL——限流该由服务端那 15 分钟
   * 边缘缓存负责，客户端再自作主张压一层，只会让页面上的数字锁死好几个小时
   * （上一版就是这样：localStorage 压 6 小时，用户刷新多少次都还是旧值）。
   * 一次都没成功过就什么都不显示——显示一个假的 star 数比不显示更糟。
   */
  var STAR_KEY = 'fushi-stars';
  var STAR_ENDPOINT = '/api/stars';
  var STAR_FALLBACK = 'https://api.github.com/repos/hajisensai/Fushi';
  var starCount = null;

  function readStars() {
    try {
      var v = JSON.parse(localStorage.getItem(STAR_KEY));
      if (!v || typeof v.n !== 'number' || !isFinite(v.n)) return null;
      return v;
    } catch (e) { return null; }
  }

  function writeStars(n) {
    try { localStorage.setItem(STAR_KEY, JSON.stringify({ n: n })); } catch (e) {}
  }

  /* 顶栏窄，用当前语言的紧凑写法（1234 → 1.2K / 1.2万）；卡片宽，给完整数字。 */
  function formatStars(n, mode) {
    try {
      if (mode === 'full') return new Intl.NumberFormat(state.lang).format(n);
      return new Intl.NumberFormat(state.lang, { notation: 'compact', maximumFractionDigits: 1 }).format(n);
    } catch (e) { return String(n); }
  }

  function renderStars() {
    if (starCount === null) return;
    var els = document.querySelectorAll('[data-fushi-stars]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = formatStars(starCount, els[i].getAttribute('data-fushi-stars'));
      els[i].classList.add('on');
      var host = els[i].closest && els[i].closest('[data-fushi-stars-host]');
      if (host) host.classList.add('on');
    }
  }

  /* 两个来源的字段名不同：自家端点给 stars，GitHub 原样给 stargazers_count。 */
  function starsFrom(url, init) {
    return fetch(url, init)
      .then(function (r) { if (!r.ok) throw new Error('stars ' + r.status); return r.json(); })
      .then(function (j) {
        var n = j && typeof j.stars === 'number' ? j.stars : j && j.stargazers_count;
        if (typeof n !== 'number' || !isFinite(n) || n < 0) throw new Error('stars payload');
        return Math.floor(n);
      });
  }

  function refreshStars() {
    // no-cache 不是 no-store：照样发条件请求、照样吃 Worker 那层边缘缓存，
    // 只是不认浏览器本地那份被 zone 改写成 4 小时的副本。
    return starsFrom(STAR_ENDPOINT, { cache: 'no-cache' })
      .catch(function () {
        return starsFrom(STAR_FALLBACK, { cache: 'no-cache', headers: { accept: 'application/vnd.github+json' } });
      })
      .then(function (n) { starCount = n; writeStars(n); renderStars(); }, function () {});
  }

  /* wire 是公开 API，可能被页壳再调；重复注册监听或重复回源都没有意义。 */
  var starsWired = false;
  function wireStars() {
    if (starsWired) return;
    if (!document.querySelector('[data-fushi-stars]')) return;
    starsWired = true;
    // 换语言要重排数字格式（1,234 / 1234 / 1.2万）。
    document.addEventListener('fushi:i18n', renderStars);
    var cached = readStars();
    if (cached) { starCount = cached.n; renderStars(); }
    // 每次访问都刷：服务端 15 分钟的边缘缓存已经是限流那一层，这里再压就是把数字锁死。
    refreshStars();
  }

  function wireChrome() {
    wireThemeButtons();
    wireLangMenus();
    var totop = document.querySelector('.site-totop');
    if (totop) {
      var threshold = function () { return Math.max(400, window.innerHeight * 0.8); };
      var tick = function () { totop.classList.toggle('show', window.scrollY > threshold()); };
      window.addEventListener('scroll', tick, { passive: true });
      tick();
      totop.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    syncLangMenus();
    wireStars();
  }

  var manual = !!(document.currentScript && document.currentScript.getAttribute('data-manual'));

  function onReady() {
    wireChrome();
    if (!manual) state.ready = apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();

  // 预热字典：和 HTML 解析并行拉，DOMContentLoaded 时多半已经到了。
  if (state.lang !== PAGE_SOURCE) loadDict(state.lang).catch(function () {});

  /*
   * WebMCP：把站点的两件事作为工具暴露给浏览器里的 AI agent（https://webmachinelearning.github.io/webmcp/）。
   * 浏览器没有这个 API 时整段不做任何事；注册失败也只是没有工具，不影响页面。
   * 数据都来自本站已有的公开端点：/releases/api/latest（最新版本清单）与 /llms.txt（常见问题目录）。
   */
  (function registerAgentTools() {
    var mc = document.modelContext || navigator.modelContext;
    if (!mc || typeof mc.registerTool !== 'function') return;
    var text = function (s) { return { content: [{ type: 'text', text: s }] }; };
    var tools = [{
      name: 'get_latest_fushi_release',
      description: 'Get the latest stable Fushi release: version, tag, and for each platform slot ' +
        '(android-arm64, windows, windows-portable, macos, ios, …) the download URL, file name, size and SHA-256.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () {
        return fetch('/releases/api/latest', { headers: { accept: 'application/json' } })
          .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.text();
          })
          .then(text, function (e) {
            return text('Could not load the release manifest (' + e.message +
              '). See https://github.com/hajisensai/Fushi/releases/latest');
          });
      },
    }, {
      name: 'search_fushi_faq',
      description: 'Search the Fushi FAQ (installation, dictionaries, Anki, video, manga, novels, games, sync). ' +
        'Returns matching questions with a one-line answer and the article URL; request an article URL with ' +
        '"Accept: text/markdown" for its full text.',
      inputSchema: {
        type: 'object',
        properties: { query: { type: 'string', description: 'Keywords in English, e.g. "anki connect" or "mdict"' } },
        required: ['query'],
        additionalProperties: false,
      },
      execute: function (input) {
        var words = String((input && input.query) || '').toLowerCase().split(/\s+/).filter(Boolean);
        return fetch('/llms.txt')
          .then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.text();
          })
          .then(function (txt) {
            var hits = txt.split('\n').filter(function (line) {
              if (line.indexOf('- [') !== 0) return false;
              var low = line.toLowerCase();
              return words.every(function (w) { return low.indexOf(w) !== -1; });
            });
            return text(hits.length ? hits.slice(0, 12).join('\n') : 'No FAQ article matches. Full list: https://fushi.moe/llms.txt');
          }, function (e) {
            return text('Could not load the FAQ index (' + e.message + '). See https://fushi.moe/faq');
          });
      },
    }];
    tools.forEach(function (tool) {
      try {
        var p = mc.registerTool(tool);
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (e) { /* 不支持的旧实现：忽略 */ }
    });
  })();

  window.fushiI18n = {
    LANGS: LANGS,
    SOURCE: SOURCE,
    get lang() { return state.lang; },
    get choice() { return state.choice; },
    get dict() { return state.dict; },
    /** 本文档里访客在菜单上显式选过的语言（没选过是 null）：页壳 hydrate 前切换时 fushi:lang-choice 没人听，挂载时据此补一次。 */
    get chosen() { return state.chosen || null; },
    t: t,
    set: set,
    apply: function () { state.ready = apply(); return state.ready; },
    wire: wireChrome,
    detect: detect,
  };

  window.fushiTheme = {
    get theme() { return resolveTheme(themeChoice); },
    get choice() { return themeChoice; },
    set: setTheme,
    apply: applyTheme,
  };

  window.fushiStars = {
    get count() { return starCount; },
    format: formatStars,
    render: renderStars,
    refresh: refreshStars,
  };
})();
