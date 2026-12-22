/*
 * 年度回放：一屏一个故事，点右侧前进、左侧后退，左右滑动翻页，键盘 ← → / 空格，按住暂停。
 * 每屏 7 秒自动翻，最后一屏（分享卡片）不自动走、进度条直接满格。
 *
 * 手势全部自己处理（故事框 touch-action: none）：不然横滑会被浏览器当成「返回 / 前进」
 * 手势或页面滚动抢走，手指一动还会触发 pointercancel，把「按住暂停」永远卡在暂停上。
 */

import { capital, fmt, fmtDate, monthName, t, weekdayName } from './i18n.js';
import { drawCard, heatLevels, hoursText } from './card.js';
import { openShareSheet } from './share.js';

const DURATION = 7000;
/** 横向位移超过这么多、且明显比纵向大，算一次滑动。 */
const SWIPE_PX = 48;
/** 位移不超过这么多、按下不超过这么久，算一次点按；更久是「按住暂停」，松手不翻页。 */
const TAP_PX = 12;
const TAP_MS = 450;
const TOP_BAND_PX = 70;
/**
 * 桌面宽屏：故事框改成横向舞台，每屏拆成左（标签 / 大数字 / 贴纸 / 说明）右（图表 / 列表 / 卡片）两栏。
 * 与 wrapped.css 里同名媒体查询保持一致。
 */
const WIDE = matchMedia('(min-width: 1100px) and (min-aspect-ratio: 5/4)');
/** 放进右栏的「图」：按原顺序搬过去。引文那屏不拆（一句话整屏居中更好看）。 */
const VISUAL = '.book-stack, .mix, .top-list, .cal, .hours-box, .bento, .word-card, .end-card';
/** 左栏得有这些里的一样才拆栏；只剩一个小标签的（高光时刻）就整屏居中排。 */
const TEXTUAL = '.s-big, .s-mid, .s-title, .s-sub, .sticker, .duo, .end-actions';
const CAT_COLOR = {
  novel: 'var(--pink)', manga: 'var(--orange)', pdf: 'var(--violet)', video: 'var(--blue)',
  game: 'var(--lime)', music: 'var(--mint)', review: 'var(--lemon)', other: 'var(--white)',
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** data-in 元素的入场序号与倾角。 */
let seq = 0;
const inn = (rot = 0) => `data-in style="--i:${seq++};--rot:${rot}deg"`;
/** 会从 0 滚到目标值的数字。 */
const count = (value, digits = 0) => `<span data-count="${value}" data-digits="${digits}">${fmt(value, digits)}</span>`;

function durationParts(ms) {
  const totalMin = Math.round(ms / 60000);
  return { h: Math.floor(totalMin / 60), m: totalMin % 60 };
}

function durationShort(ms) {
  const { h, m } = durationParts(ms);
  return h ? `${fmt(h)}${t('unit.h')} ${m}${t('unit.m')}` : `${m}${t('unit.m')}`;
}

function buildSlides(s, mode) {
  const shared = mode === 'shared';
  const slides = [];
  const hoursTotal = s.totalMs / 3600000;

  slides.push({
    bg: 'var(--lemon)',
    html: () => `
      <span class="s-label" ${inn()}>${s.year}</span>
      <div class="s-spacer"></div>
      <div class="sticker big bg-pink" ${inn(-4)}>${esc(shared ? t('s.intro.sharedBy') : s.profileName ? t('s.intro.hey', { name: s.profileName }) : t('s.intro.heyAnon'))}</div>
      <h2 class="s-big" style="font-size:clamp(52px,9vh,88px)" ${inn()}>${esc(shared ? t('s.intro.titleShared', { name: s.profileName || t('s.intro.someone'), year: s.year }) : t('s.intro.title', { year: s.year }))}</h2>
      <p class="s-sub" ${inn()}>${esc(t('s.intro.sub', { days: fmt(s.activeDays), hours: fmt(Math.round(hoursTotal)), chars: fmt(s.chars) }))}</p>
      <div class="s-spacer"></div>
      <span class="tap-hint">${esc(t('story.tapHint'))} →</span>`,
  });

  if (s.totalMs > 0) {
    const { h, m } = durationParts(s.totalMs);
    const growth = s.growth == null ? '' : `<div class="sticker ${s.growth >= 0 ? 'bg-lime' : 'bg-white'}" ${inn(4)}>${esc(t(s.growth >= 0 ? 's.time.growth' : 's.time.shrink', { p: fmt(Math.abs(s.growth)), year: s.year - 1 }))}</div>`;
    slides.push({
      bg: 'var(--pink)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.time.label'))}</span>
        <div class="s-spacer"></div>
        <p class="s-big" ${inn()}>${count(h)}<small>${esc(t('unit.h'))}</small></p>
        <p class="s-mid" style="margin-top:10px" ${inn()}>${count(m)}<small style="font-size:.5em"> ${esc(t('unit.m'))}</small></p>
        <p class="s-sub" ${inn()}>${esc(t('s.time.movies', { n: fmt(Math.round(hoursTotal / 2)) }))}</p>
        <div style="height:18px"></div>
        ${growth}
        <div class="s-spacer"></div>`,
    });
  }

  if (s.chars > 0) {
    const books = Math.min(60, Math.max(1, Math.round(s.novels)));
    const palette = ['var(--pink)', 'var(--lemon)', 'var(--lime)', 'var(--mint)', 'var(--orange)', 'var(--violet)', 'var(--white)'];
    const stack = Array.from({ length: books }, (_, i) => `<i style="background:${palette[i % palette.length]};height:${44 + ((i * 37) % 22)}px"></i>`).join('');
    slides.push({
      bg: 'var(--blue)', fg: 'var(--white)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.chars.label'))}</span>
        <div class="s-spacer"></div>
        <p class="s-big" style="font-size:clamp(48px,8.6vh,92px)" ${inn()}>${count(s.chars)}</p>
        <div class="sticker big bg-lemon" style="margin-top:18px" ${inn(-3)}>${esc(t('s.chars.novels', { n: fmt(s.novels, s.novels < 10 ? 1 : 0) }))}</div>
        <div class="book-stack" ${inn()}>${stack}</div>
        ${s.pages ? `<p class="s-sub" ${inn()}>${esc(t('s.chars.pages', { n: fmt(s.pages) }))}</p>` : ''}
        <div class="s-spacer"></div>`,
    });
  }

  if (s.categories.some((c) => c.ms > 0)) {
    const max = Math.max(...s.categories.map((c) => c.ms));
    const rows = s.categories.filter((c) => c.ms > 0).slice(0, 6).map((c) => `
      <div class="mix-row" ${inn()}>
        <span>${esc(t('cat.' + c.cat))}</span>
        <div class="mix-bar"><b style="--w:${Math.max(3, (c.ms / max) * 100)}%;background:${CAT_COLOR[c.cat]}"></b></div>
        <span class="mix-val">${esc(durationShort(c.ms))}</span>
      </div>`).join('');
    slides.push({
      bg: 'var(--lime)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.mix.label'))}</span>
        <div class="mix">${rows}</div>
        <div class="s-spacer"></div>
        <p class="s-sub" ${inn()}>${esc(t('s.mix.you'))}</p>
        <div class="sticker big bg-pink" style="margin-top:10px;font-size:clamp(40px,7vh,64px)" ${inn(-4)}>${esc(t('arch.' + s.archetype))}</div>
        <div class="s-spacer"></div>`,
    });
  }

  if (s.top.length) {
    const rankColors = ['var(--pink)', 'var(--mint)', 'var(--orange)', 'var(--violet)', 'var(--lime)'];
    const items = s.top.map((m, i) => `
      <li class="top-item" ${inn(i % 2 ? 1 : -1)}>
        <span class="top-rank" style="background:${rankColors[i]}">${i + 1}</span>
        <div><div class="top-title" dir="auto">${esc(m.title || '—')}</div>
        <div class="top-meta">${esc(t('cat.' + m.cat))} · ${esc(durationShort(m.ms))}${m.chars ? ' · ' + fmt(m.chars) + ' ' + esc(t('unit.chars')) : ''}</div></div>
      </li>`).join('');
    slides.push({
      bg: 'var(--orange)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.top.label'))}</span>
        <p class="s-sub" ${inn()}>${esc(t('s.top.sub'))}</p>
        <ol class="top-list">${items}</ol>
        <div class="s-spacer"></div>`,
    });
  }

  {
    const levels = heatLevels(s.days);
    const months = [];
    let dayOfYear = 0;
    for (let m = 0; m < 12; m++) {
      const len = new Date(Date.UTC(s.year, m + 1, 0)).getUTCDate();
      const lead = (new Date(Date.UTC(s.year, m, 1)).getUTCDay() + 6) % 7;
      let cells = '<i class="out"></i>'.repeat(lead);
      for (let d = 0; d < len; d++) cells += `<i class="${levels[dayOfYear + d] ? 'l' + levels[dayOfYear + d] : ''}"></i>`;
      dayOfYear += len;
      months.push(`<div class="cal-month"><span>${m + 1}</span><div class="cal-grid">${cells}</div></div>`);
    }
    slides.push({
      bg: 'var(--paper)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.cal.label'))}</span>
        <div class="cal" ${inn()}>${months.join('')}</div>
        <div class="s-spacer"></div>
        <p class="s-big" style="margin-top:12px" ${inn()}>${count(s.activeDays)}<small>/ ${s.daysInYear}</small></p>
        <p class="s-sub" style="margin-top:8px" ${inn()}>${esc(t('s.cal.days', { n: fmt(s.activeDays) }))}</p>
        <div class="sticker bg-lime" style="margin-top:14px;font-size:clamp(20px,3.2vh,28px)" ${inn(-3)}>🔥 ${esc(t('s.cal.streak', { n: fmt(s.longestStreak) }))}</div>
        <div class="s-spacer"></div>`,
    });
  }

  if (s.peakHour >= 0) {
    const max = Math.max(...s.hours);
    const bars = s.hours.map((v, i) => `<i class="${i === s.peakHour ? 'peak' : ''}" style="--i:${i};--h:${max ? Math.max(2, (v / max) * 100) : 0}%"></i>`).join('');
    const wd = s.weekdays.indexOf(Math.max(...s.weekdays));
    slides.push({
      bg: 'var(--violet)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.rhythm.label'))}</span>
        <div class="hours-box" ${inn()}><div class="hours">${bars}</div><div class="hours-axis"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div></div>
        <div class="s-spacer"></div>
        <div class="sticker big bg-lemon" style="font-size:clamp(40px,7vh,64px)" ${inn(-3)}>${esc(t('persona.' + s.persona))}</div>
        <p class="s-sub" ${inn()}>${esc(t('s.rhythm.peak', { h: s.peakHour }))}</p>
        <p class="s-sub" style="margin-top:6px" ${inn()}>${esc(capital(t('s.rhythm.weekday', { d: weekdayName(wd) })))}</p>
        <div class="s-spacer"></div>`,
    });
  }

  if (s.bestDay) {
    const ls = s.longestSession;
    slides.push({
      bg: 'var(--mint)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.best.label'))}</span>
        <div class="bento">
          <div class="wide bg-white" ${inn(-1)}><h4>${esc(t('s.best.day'))}</h4><div class="s-mid">${esc(fmtDate(s.bestDay.date))}</div><p>${esc(durationShort(s.bestDay.ms))}</p></div>
          ${ls ? `<div class="wide bg-lemon" ${inn(1)}><h4>${esc(t('s.best.session'))}</h4><div class="s-mid">${esc(durationShort(ls.ms))}</div><p>${esc(ls.title || t('cat.' + ls.cat))}</p></div>` : ''}
          ${s.bestMonth >= 0 ? `<div class="wide bg-pink" ${inn(-1)}><h4>${esc(t('s.best.month'))}</h4><div class="s-mid">${esc(monthName(s.bestMonth))}</div><p>${esc(durationShort(s.months[s.bestMonth]))}</p></div>` : ''}
        </div>
        <div class="s-spacer"></div>`,
    });
  }

  if (s.speed > 0) {
    const g = s.speedGrowth;
    const line = g == null ? '' : g > 3 ? t('s.speed.growth', { p: fmt(g) }) : g < -3 ? t('s.speed.slower', { p: fmt(-g) }) : t('s.speed.flat');
    slides.push({
      bg: 'var(--lemon)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.speed.label'))}</span>
        <div class="s-spacer"></div>
        <p class="s-big" ${inn()}>${count(s.speed)}</p>
        <p class="s-mid" style="margin-top:8px;font-size:clamp(24px,4vh,36px)" ${inn()}>${esc(t('unit.cph'))}</p>
        ${line ? `<div class="sticker big ${g > 3 ? 'bg-lime' : 'bg-white'}" style="margin-top:22px" ${inn(3)}>${g > 3 ? '🚀 ' : ''}${esc(line)}</div>` : ''}
        <div class="s-spacer"></div>`,
    });
  }

  if (s.lookups > 0 || s.cards > 0) {
    const fc = s.firstCard;
    slides.push({
      bg: 'var(--pink)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.words.label'))}</span>
        <div class="duo">
          <div ${inn(-2)}><div class="s-mid">${count(s.lookups)}</div><span>${esc(t('s.words.lookups'))}</span></div>
          <div ${inn(2)}><div class="s-mid">${count(s.cards)}</div><span>${esc(t('s.words.cards'))}</span></div>
        </div>
        <div class="s-spacer"></div>
        ${fc ? `<div class="word-card" ${inn(2)}><h4 class="s-label" style="box-shadow:none">${esc(t('s.words.first'))}</h4>
          ${fc.reading && fc.reading !== fc.expr ? `<div class="ruby" style="margin-top:12px">${esc(fc.reading)}</div>` : '<div style="height:12px"></div>'}
          <div class="word">${esc(fc.expr)}</div>
          <p class="top-meta" style="margin:8px 0 0">${esc(fmtDate(fc.d))}${fc.t ? ' · ' + esc(fc.t) : ''}</p></div>` : ''}
        ${s.topMinedTitle && s.topMinedTitle.count > 1 ? `<p class="s-sub" ${inn()}>${esc(t('s.words.topTitle', { t: '\u2068' + s.topMinedTitle.title + '\u2069', n: fmt(s.topMinedTitle.count) }))}</p>` : ''}
        <div class="s-spacer"></div>`,
    });
  }

  if (s.reviews > 0) {
    slides.push({
      bg: 'var(--blue)', fg: 'var(--white)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.srs.label'))}</span>
        <div class="s-spacer"></div>
        <p class="s-big" ${inn()}>${count(s.reviews)}</p>
        <p class="s-sub" ${inn()}>${esc(t('s.srs.reviews'))}</p>
        ${s.retention != null ? `<div class="sticker big bg-lime" style="margin-top:22px" ${inn(-3)}>${esc(t('s.srs.retention'))} ${fmt(s.retention, 1)}%</div>` : ''}
        <p class="s-sub" style="margin-top:22px" ${inn()}>${esc(t('s.srs.time', { h: hoursText(s.reviewMs) }))}</p>
        <div class="s-spacer"></div>`,
    });
  }

  if (s.quote) {
    slides.push({
      bg: 'var(--ink)', fg: 'var(--lemon)',
      html: () => `
        <span class="s-label" ${inn()}>${esc(t('s.quote.label'))}</span>
        <div class="s-spacer"></div>
        <blockquote class="quote" dir="ltr" ${inn(-1)}>「${esc(s.quote.text)}」</blockquote>
        ${s.quote.t ? `<p class="quote-src" ${inn()}>— ${esc(s.quote.t)}</p>` : ''}
        <div class="s-spacer"></div>
        ${s.favSentences > 1 ? `<p class="s-sub" ${inn()}>${esc(t('s.quote.count', { n: fmt(s.favSentences) }))}</p>` : ''}`,
    });
  }

  slides.push({
    bg: 'var(--paper)', final: true,
    html: () => `
      <span class="s-label" ${inn()}>${esc(shared ? t('s.end.labelShared', { year: s.year }) : t('s.end.label', { year: s.year }))}</span>
      <div class="end-card" ${inn()}><canvas id="share-canvas" width="1080" height="1920" role="img" aria-label="Fushi Wrapped ${s.year}"></canvas></div>
      <div class="end-actions">
        <button class="btn btn-pink" type="button" data-act="save">${esc(t('s.end.save'))}</button>
        ${shared
          ? `<a class="btn btn-lemon" href="${esc(location.pathname)}">${esc(t('s.end.mine'))}</a>`
          : `<button class="btn btn-lemon" type="button" data-act="share">${esc(t('s.end.share'))}</button>`}
        <button class="btn" type="button" data-act="replay">${esc(t('s.end.replay'))}</button>
        ${shared ? '' : `<button class="btn" type="button" data-act="new">${esc(t('s.end.new'))}</button>`}
        ${s.leaderboard ? `<a class="btn btn-lb" href="${esc(s.leaderboard.url)}" target="_blank" rel="noopener">🏆 ${esc(t(shared ? 's.end.lbShared' : 's.end.lbMine'))}</a>` : ''}
      </div>`,
    after: async (el, story) => {
      const canvas = el.querySelector('#share-canvas');
      const redraw = () => drawCard(canvas, s, story.identity);
      const save = el.querySelector('[data-act="save"]');
      save.addEventListener('click', () => saveCard(canvas, s.year, save));
      el.querySelector('[data-act="replay"]').addEventListener('click', () => story.go(0));
      el.querySelector('[data-act="new"]')?.addEventListener('click', () => story.close(true));
      el.querySelector('[data-act="share"]')?.addEventListener('click', () => {
        openShareSheet(WIDE.matches ? el.querySelector('.s-text') : story.frame, {
          raw: story.raw,
          demo: story.demo,
          identity: story.identity,
          leaderboard: s.leaderboard,
          onIdentity: (me) => { story.identity = me; if (canvas.isConnected) redraw(); },
        });
      });
      await redraw();
    },
  });

  return slides;
}

async function saveCard(canvas, year, button) {
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
  if (!blob) return;
  const name = `fushi-wrapped-${year}.png`;
  const file = new File([blob], name, { type: 'image/png' });
  // 触屏设备优先系统分享面板（能直接存相册 / 发出去）；桌面直接下载。
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Fushi Wrapped ' + year }); return; } catch (e) { if (e?.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  const label = button.textContent;
  button.textContent = '✓ ' + t('s.end.saved');
  setTimeout(() => { button.textContent = label; }, 1800);
}

/** 内容按这个尺寸的故事框设计；框更大时整体等比放大（k），不让大屏上只剩一小块内容。 */
const DESIGN = { wide: [1320, 820], tall: [484, 860] };

/** 算出放大倍数写进 --k，wrapped.css 用它做 zoom。手机全屏（≤640px）不放大。 */
function fitScale(frame) {
  const [w, h] = WIDE.matches ? DESIGN.wide : DESIGN.tall;
  const k = innerWidth <= 640 ? 1 : Math.max(1, Math.min(frame.clientWidth / w, frame.clientHeight / h));
  frame.style.setProperty('--k', k.toFixed(3));
  return k;
}

/**
 * 会滚动的数字按最终值量宽，放不下就等比缩字号。配合 CSS 的 nowrap + 等宽数字：
 * 滚动中的中间值不会比最终值宽，也就不会一会儿一行、一会儿折成两行，把下面的方块顶得来回跳。
 */
/** 宽屏时把一屏拆成两栏（窄屏不动：手机上原本的上下顺序就是设计）。 */
function splitWide(slideEl) {
  slideEl.classList.remove('split');
  if (!WIDE.matches) return;
  const kids = [...slideEl.children];
  const visuals = kids.filter((el) => el.matches(VISUAL));
  if (!visuals.length || !kids.some((el) => !el.matches(VISUAL) && el.matches(TEXTUAL))) return;
  const text = document.createElement('div');
  const art = document.createElement('div');
  text.className = 's-col s-text';
  art.className = 's-col s-art';
  for (const el of kids) (el.matches(VISUAL) ? art : el.classList.contains('tap-hint') ? null : text)?.append(el);
  slideEl.prepend(text, art);
  slideEl.classList.add('split');
}

function fitBig(root) {
  for (const el of root.querySelectorAll('.s-big, .s-mid')) {
    if (!el.querySelector('[data-count]')) continue;
    el.dataset.fs ??= el.style.fontSize; // 幻灯片自带的 clamp 字号
    el.style.fontSize = el.dataset.fs;
    const avail = el.clientWidth;
    const need = el.scrollWidth;
    if (need <= avail) continue;
    const size = parseFloat(getComputedStyle(el).fontSize);
    el.style.fontSize = Math.floor((size * avail) / need) + 'px';
  }
  // 贴纸按内容定宽：长单词（德语的称号之类）折不了行，超出那一栏就缩字号。
  for (const el of root.querySelectorAll('.sticker.big')) {
    el.dataset.fs ??= el.style.fontSize;
    el.style.fontSize = el.dataset.fs;
    const box = getComputedStyle(el.parentElement);
    const avail = el.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight) - 10;
    if (el.offsetWidth > avail) el.style.fontSize = Math.floor((parseFloat(getComputedStyle(el).fontSize) * (avail - 42)) / (el.offsetWidth - 42)) + 'px';
  }
  // 「查词 / 制卡」并排的两个数字用同一个字号，不然一大一小。
  for (const duo of root.querySelectorAll('.duo')) {
    const nums = [...duo.querySelectorAll('.s-mid')];
    const min = Math.min(...nums.map((el) => parseFloat(getComputedStyle(el).fontSize)));
    for (const el of nums) el.style.fontSize = min + 'px';
  }
}

function animateCounts(root) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const el of root.querySelectorAll('[data-count]')) {
    const target = +el.dataset.count;
    const digits = +el.dataset.digits || 0;
    if (reduce || !target) { el.textContent = fmt(target, digits); continue; }
    const start = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(digits ? target * e : Math.round(target * e), digits);
      if (p < 1 && el.isConnected) requestAnimationFrame(tick);
    };
    el.textContent = fmt(0);
    requestAnimationFrame(tick);
  }
}

/** 按钮、输入框、分享面板上的手势不归翻页管。 */
function isControl(target) {
  return !!target?.closest?.('button, a, input, label, select, textarea, .share-sheet');
}

export class Story {
  constructor({ onClose }) {
    this.layer = document.getElementById('story');
    this.frame = document.getElementById('story-frame');
    this.slideEl = document.getElementById('story-slide');
    this.progress = document.getElementById('story-progress');
    this.pauseBtn = document.getElementById('story-pause');
    this.onClose = onClose;
    this.index = 0;
    this.paused = false;
    this.held = false;
    this.elapsed = 0;
    this.last = 0;
    this.raf = 0;
    this.ptr = null;
    this.scale = 1;
    /** 打开故事时带进来：app 原始载荷（上传用）、是否示例、署名。 */
    this.raw = null;
    this.demo = false;
    this.identity = { name: '', avatar: '' };

    document.getElementById('story-prev').addEventListener('click', () => this.go(this.index - 1));
    document.getElementById('story-next').addEventListener('click', () => this.go(this.index + 1));
    document.getElementById('story-close').addEventListener('click', () => this.close(false));
    this.pauseBtn.addEventListener('click', () => this.setPaused(!this.paused));
    // 点按 / 滑动 / 按住暂停，都在故事框上统一判（见文件头）。
    this.frame.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || !e.isPrimary || isControl(e.target)) return;
      this.ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
      this.held = true;
    });
    const end = (e, cancelled) => {
      const p = this.ptr;
      if (!p || p.id !== e.pointerId) return;
      this.ptr = null;
      this.held = false;
      if (cancelled) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
        this.go(this.index + (dx < 0 ? 1 : -1));
        return;
      }
      const r = this.frame.getBoundingClientRect();
      // 顶部那条（进度条 + 品牌 + 按钮）不算翻页区，免得点偏了误翻。
      if (Math.hypot(dx, dy) <= TAP_PX && performance.now() - p.t <= TAP_MS && !this.slides?.[this.index]?.final && p.y - r.top > TOP_BAND_PX * this.scale) {
        this.go(this.index + (e.clientX - r.left < r.width * 0.32 ? -1 : 1));
      }
    };
    this.frame.addEventListener('pointerup', (e) => end(e, false));
    this.frame.addEventListener('pointercancel', (e) => end(e, true));
    this.onKey = (e) => {
      if (this.layer.hidden || isControl(e.target)) return;
      if (e.key === 'ArrowRight' || (e.key === ' ' && e.target === document.body)) { e.preventDefault(); this.go(this.index + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(this.index - 1); }
      else if (e.key === 'Escape') this.close(false);
    };
    document.addEventListener('keydown', this.onKey);
    window.addEventListener('resize', () => { if (this.layer.hidden) return; this.scale = fitScale(this.frame); fitBig(this.slideEl); });
    // 跨过宽屏断点（拖窗口、转屏）就按新布局重排当前这屏；分享面板里没存的输入会随之关掉。
    WIDE.addEventListener('change', () => {
      if (this.layer.hidden) return;
      const elapsed = this.elapsed;
      this.go(this.index);
      this.elapsed = elapsed;
    });
    document.addEventListener('visibilitychange', () => { this.last = performance.now(); });
  }

  /**
   * @param {object} summary payload.summarize 的结果
   * @param {{ demo?: boolean, mode?: 'own'|'shared', raw?: string|null, identity?: {name:string,avatar:string} }} opts
   */
  open(summary, { demo = false, mode = 'own', raw = null, identity = { name: '', avatar: '' } } = {}) {
    this.demo = demo;
    this.raw = raw;
    this.identity = identity;
    this.summary = summary;
    this.mode = mode;
    this.slides = buildSlides(summary, mode);
    document.getElementById('story-year').textContent = summary.year;
    document.getElementById('story-demo').hidden = !demo;
    this.progress.innerHTML = this.slides.map(() => '<span><b></b></span>').join('');
    this.layer.hidden = false;
    this.scale = fitScale(this.frame);
    document.body.classList.add('story-open');
    this.setPaused(false);
    this.go(0);
    cancelAnimationFrame(this.raf);
    this.last = performance.now();
    const loop = (now) => {
      this.raf = requestAnimationFrame(loop);
      const dt = now - this.last;
      this.last = now;
      const slide = this.slides[this.index];
      if (slide.final || this.paused || this.held || document.hidden) return;
      this.elapsed += dt;
      const bar = this.progress.children[this.index]?.firstChild;
      if (bar) bar.style.width = Math.min(100, (this.elapsed / DURATION) * 100) + '%';
      if (this.elapsed >= DURATION) this.go(this.index + 1);
    };
    this.raf = requestAnimationFrame(loop);
    this.frame.focus?.();
  }

  /** 换了语言：按新文案重建各屏，停在原来那一屏；分享面板开着就重新打开。 */
  relabel() {
    if (this.layer.hidden) return;
    const elapsed = this.elapsed;
    const sheetOpen = !!this.frame.querySelector('.share-sheet');
    this.slides = buildSlides(this.summary, this.mode);
    this.setPaused(this.paused);
    this.go(this.index);
    this.elapsed = elapsed;
    if (sheetOpen) this.slideEl.querySelector('[data-act="share"]')?.click();
  }

  setPaused(p) {
    this.paused = p;
    this.pauseBtn.textContent = p ? '▶' : '❚❚';
    this.pauseBtn.setAttribute('aria-label', t(p ? 'story.play' : 'story.pause'));
  }

  go(i) {
    if (!this.slides || i < 0 || i >= this.slides.length) return;
    this.index = i;
    this.elapsed = 0;
    const slide = this.slides[i];
    this.frame.querySelector('.share-sheet')?.remove();
    // 最后一屏不自动走，它那一格直接满格——不然永远停在空格上，像是卡住了。
    [...this.progress.children].forEach((span, k) => {
      const full = k < i || (k === i && !!slide.final);
      span.classList.toggle('done', full);
      span.firstChild.style.width = full ? '100%' : '0';
    });
    this.frame.style.setProperty('--bg', slide.bg);
    this.frame.style.setProperty('--fg', slide.fg || 'var(--ink)');
    this.frame.classList.toggle('final', !!slide.final);
    seq = 0;
    this.slideEl.classList.remove('go');
    this.slideEl.innerHTML = slide.html();
    splitWide(this.slideEl);
    void this.slideEl.offsetWidth; // 重启入场动画
    this.slideEl.classList.add('go');
    fitBig(this.slideEl);
    animateCounts(this.slideEl);
    document.getElementById('story-prev').disabled = i === 0;
    document.getElementById('story-next').disabled = i === this.slides.length - 1;
    slide.after?.(this.slideEl, this);
  }

  close(pickNew) {
    cancelAnimationFrame(this.raf);
    this.frame.querySelector('.share-sheet')?.remove();
    this.layer.hidden = true;
    document.body.classList.remove('story-open');
    this.slideEl.innerHTML = '';
    this.onClose?.(pickNew);
  }
}
