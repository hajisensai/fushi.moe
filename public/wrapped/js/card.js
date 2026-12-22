/*
 * 分享卡片：1080×1920（9:16，直接发到各家「故事 / 动态」）。
 * 用 Canvas 2D 自己画，不截 DOM：页面上的预览就是这张画布本身，保存的图与看到的一模一样。
 */

import { lang, t, fmt } from './i18n.js';

const W = 1080;
const H = 1920;
const FOOTER = 96;
const C = {
  ink: '#111111', paper: '#fff4e0', white: '#fffdf8', pink: '#ff6bb5', lemon: '#ffe45c', blue: '#4d7cff',
  lime: '#b6f23b', orange: '#ff8c42', violet: '#a07bff', mint: '#4fe3c1',
};
const DISPLAY = '"Arial Black", "Archivo Black", "Helvetica Neue", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", "Yu Gothic", "Noto Sans CJK SC", sans-serif';
const SANS = '"Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans", "Microsoft YaHei", "Yu Gothic", "Noto Sans CJK SC", sans-serif';
const MONO = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** 粗黑描边 + 硬投影的块。rot 以块中心旋转（度）。 */
function block(ctx, x, y, w, h, fill, { r = 30, shadow = 12, rot = 0, line = 7 } = {}) {
  ctx.save();
  if (rot) {
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.translate(-(x + w / 2), -(y + h / 2));
  }
  if (shadow) {
    roundRect(ctx, x + shadow, y + shadow, w, h, r);
    ctx.fillStyle = C.ink;
    ctx.fill();
  }
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = line;
  ctx.strokeStyle = C.ink;
  ctx.stroke();
  ctx.restore();
}

/** 把字号缩到放得下 maxW。 */
function fit(ctx, text, maxW, size, family, weight = 900) {
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${family}`;
    if (ctx.measureText(text).width <= maxW) break;
    s -= 2;
  } while (s > 12);
  return s;
}

/** 按宽度断行（中日文逐字、英文按空格），最多 lines 行，溢出加省略号。 */
function wrap(ctx, text, maxW, lines) {
  const tokens = text.match(/[　-鿿＀-￯]|[^\s　-鿿＀-￯]+|\s+/g) || [];
  const out = [];
  let cur = '';
  for (const tok of tokens) {
    const next = cur + tok;
    if (ctx.measureText(next).width <= maxW || !cur) { cur = next; continue; }
    out.push(cur.trim());
    cur = tok.trimStart();
    if (out.length === lines) break;
  }
  if (out.length < lines && cur) out.push(cur.trim());
  if (out.length === lines && out.join('').length < text.replace(/\s+/g, '').length) {
    let last = out[lines - 1];
    while (last && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
    out[lines - 1] = last + '…';
  }
  return out;
}

function stat(ctx, x, y, w, h, fill, value, label, dark = false) {
  block(ctx, x, y, w, h, fill);
  ctx.fillStyle = dark ? C.white : C.ink;
  ctx.textBaseline = 'alphabetic';
  const size = fit(ctx, value, w - 64, 104, DISPLAY);
  ctx.font = `900 ${size}px ${DISPLAY}`;
  ctx.fillText(value, x + 32, y + h - 100);
  ctx.font = `700 34px ${SANS}`;
  fit(ctx, label, w - 64, 34, SANS, 700);
  ctx.fillText(label, x + 32, y + h - 36);
}

let iconPromise = null;
function loadIcon() {
  iconPromise ??= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = new URL('../../fushi-icon.png', import.meta.url).href;
  });
  return iconPromise;
}

/** 每块画布最近一次重画的序号：异步画完的顺序可能乱，只贴最新的那次。 */
const drawSeq = new WeakMap();

/** data URL → Image（失败给 null，卡片照画，只是没头像）。 */
function loadImage(src) {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function hoursText(ms) {
  const h = ms / 3600000;
  return h >= 100 ? fmt(Math.round(h)) : fmt(h, 1);
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} s payload.summarize 的结果
 * @param {{ name?: string, avatar?: string }} [who] 署名：昵称写在年份右边，头像换掉右上角的 Fushi 图标
 */
export async function drawCard(canvas, s, who = {}) {
  // 先在离屏画布上画完再一次性贴上：改昵称时连续重画，不让预览闪成半张。
  const out = canvas;
  const seq = (drawSeq.get(out) ?? 0) + 1;
  drawSeq.set(out, seq);
  canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.direction = lang() === 'ar' ? 'rtl' : 'ltr'; // 只影响混排顺序；对齐一律写死 left / right
  ctx.textAlign = 'left';
  await document.fonts?.ready;
  const [icon, avatar] = await Promise.all([loadIcon(), loadImage(who.avatar)]);
  const name = (who.name || '').trim();

  // 底：奶油色 + 点阵
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(17,17,17,0.12)';
  for (let y = 18; y < H; y += 36) for (let x = 18; x < W; x += 36) ctx.fillRect(x, y, 4, 4);

  // 抬头
  block(ctx, 60, 64, 960, 220, C.lemon, { r: 36 });
  ctx.fillStyle = C.ink;
  ctx.font = `700 34px ${MONO}`;
  ctx.fillText('FUSHI WRAPPED', 104, 128);
  ctx.font = `900 150px ${DISPLAY}`;
  ctx.fillText(String(s.year), 98, 258);
  const yearRight = 98 + ctx.measureText(String(s.year)).width;
  if (avatar) {
    block(ctx, 828, 96, 152, 152, C.white, { r: 34, shadow: 8, rot: 6 });
    ctx.save();
    ctx.translate(904, 172);
    ctx.rotate((6 * Math.PI) / 180);
    roundRect(ctx, -70, -70, 140, 140, 28);
    ctx.clip();
    ctx.drawImage(avatar, -70, -70, 140, 140);
    ctx.restore();
    ctx.save();
    ctx.translate(904, 172);
    ctx.rotate((6 * Math.PI) / 180);
    roundRect(ctx, -76, -76, 152, 152, 34);
    ctx.lineWidth = 7;
    ctx.strokeStyle = C.ink;
    ctx.stroke();
    ctx.restore();
  } else if (icon) {
    block(ctx, 840, 104, 136, 136, C.white, { r: 30, shadow: 8, rot: 6 });
    ctx.save();
    ctx.translate(908, 172);
    ctx.rotate((6 * Math.PI) / 180);
    ctx.drawImage(icon, -52, -52, 104, 104);
    ctx.restore();
  }
  if (name) {
    // 年份右边、图标左边那块：右对齐，放不下就缩字号，再放不下截断。
    const right = 810;
    const maxW = right - (yearRight + 28);
    ctx.textAlign = 'right';
    let size = fit(ctx, name, maxW, 54, SANS);
    let text = name;
    if (size <= 30) {
      size = 30;
      ctx.font = `900 ${size}px ${SANS}`;
      while (text.length > 1 && ctx.measureText(text + '…').width > maxW) text = [...text].slice(0, -1).join('');
      text += '…';
    }
    ctx.font = `900 ${size}px ${SANS}`;
    ctx.fillText(text, right, 252);
    ctx.textAlign = 'left';
  }

  // 称号贴纸
  const arch = t('arch.' + s.archetype);
  const persona = t('persona.' + s.persona);
  ctx.font = `900 84px ${DISPLAY}`;
  const archW = Math.min(900, ctx.measureText(arch).width + 90);
  block(ctx, 70, 340, archW, 140, C.pink, { r: 28, rot: -3 });
  ctx.save();
  ctx.translate(70 + archW / 2, 410);
  ctx.rotate((-3 * Math.PI) / 180);
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fit(ctx, arch, archW - 70, 84, DISPLAY);
  ctx.fillText(arch, 0, 6);
  ctx.restore();
  if (s.persona !== 'none') {
    ctx.font = `900 40px ${SANS}`;
    const pw = ctx.measureText(persona).width + 56;
    block(ctx, Math.min(1010 - pw, 70 + archW + 10), 460, pw, 76, C.mint, { r: 20, shadow: 8, rot: 4 });
    ctx.save();
    ctx.translate(Math.min(1010 - pw, 70 + archW + 10) + pw / 2, 498);
    ctx.rotate((4 * Math.PI) / 180);
    ctx.fillStyle = C.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(persona, 0, 2);
    ctx.restore();
  }

  // 数字积木
  const colW = 465;
  const rowH = 210;
  const gapY = 30;
  let y = 580;
  stat(ctx, 60, y, colW, rowH, C.blue, hoursText(s.totalMs), t('card.hours'), true);
  stat(ctx, 555, y, colW, rowH, C.lime, compact(s.chars), t('card.chars'));
  y += rowH + gapY;
  stat(ctx, 60, y, colW, rowH, C.orange, fmt(s.activeDays), t('card.days'));
  stat(ctx, 555, y, colW, rowH, C.mint, fmt(s.longestStreak), t('card.streak'));
  y += rowH + gapY;
  stat(ctx, 60, y, colW, rowH, C.violet, compact(s.lookups), t('card.lookups'));
  if (s.reviews) stat(ctx, 555, y, colW, rowH, C.lemon, compact(s.reviews), t('card.reviews'));
  else stat(ctx, 555, y, colW, rowH, C.lemon, compact(s.cards), t('card.cards'));
  y += rowH + gapY;

  // 底部两块（年度作品 + 打卡格）吃满到页脚上方，阴影也不压进页脚。
  const bottom = H - FOOTER - 24 - 12;
  const heat = heatGeometry(s, 888);
  const heatH = heat.gridH + 36 + 34 + 30; // 上内边距 + 月份行 + 下内边距
  const topH = bottom - heatH - gapY - y;

  // 年度作品
  const top = s.top[0];
  block(ctx, 60, y, 960, topH, C.white);
  ctx.fillStyle = C.ink;
  ctx.font = `700 30px ${MONO}`;
  ctx.fillText(t('card.top').toUpperCase(), 96, y + 56);
  if (top) {
    ctx.font = `900 54px ${SANS}`;
    const lines = wrap(ctx, top.title || t('cat.' + top.cat), 880, 2);
    lines.forEach((line, i) => ctx.fillText(line, 96, y + 124 + i * 64));
    ctx.font = `700 30px ${SANS}`;
    const meta = [t('cat.' + top.cat), durationText(top.ms)];
    if (top.chars) meta.push(`${fmt(top.chars)} ${t('unit.chars')}`);
    ctx.fillStyle = 'rgba(17,17,17,0.62)';
    ctx.fillText(meta.join(' · '), 96, y + topH - 36);
    ctx.fillStyle = C.ink;
  }
  y += topH + gapY;

  // 迷你打卡格
  block(ctx, 60, y, 960, heatH, C.white);
  drawHeat(ctx, s, heat, 96, y + 36);

  // 页脚
  ctx.fillStyle = C.ink;
  ctx.fillRect(0, H - FOOTER, W, FOOTER);
  ctx.fillStyle = C.lemon;
  ctx.font = `700 34px ${MONO}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('fushi.moe/wrapped', 60, H - 48);
  ctx.textAlign = 'right';
  ctx.fillStyle = C.white;
  const peak = s.peakHour >= 0 ? t('card.peak', { h: s.peakHour }) : '';
  fit(ctx, peak, 540, 34, MONO, 700);
  ctx.fillText(peak, W - 60, H - 48);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  if (drawSeq.get(out) !== seq) return; // 期间又发起了一次重画，以那次为准
  out.width = W;
  out.height = H;
  out.getContext('2d').drawImage(canvas, 0, 0);
}

function durationText(ms) {
  const min = Math.round(ms / 60000);
  const h = Math.floor(min / 60);
  return h ? `${fmt(h)}${t('unit.h')} ${min % 60}${t('unit.m')}` : `${min}${t('unit.m')}`;
}

function compact(n) {
  if (n >= 1e6) return fmt(n / 1e6, 1) + 'M';
  if (n >= 1e5) return fmt(Math.round(n / 1e3)) + 'K';
  return fmt(n);
}

function heatGeometry(s, w) {
  const jan1 = (new Date(Date.UTC(s.year, 0, 1)).getUTCDay() + 6) % 7;
  const weeks = Math.ceil((jan1 + s.days.length) / 7);
  const gap = 4;
  const cell = (w - gap * (weeks - 1)) / weeks;
  return { jan1, gap, cell, gridH: cell * 7 + gap * 6 };
}

function drawHeat(ctx, s, g, x, y) {
  const levels = heatLevels(s.days);
  const { jan1, gap, cell } = g;
  const colors = ['#efe6d4', '#c9f27a', C.lime, '#57c23a', '#1f7a2a'];
  for (let i = 0; i < s.days.length; i++) {
    const p = i + jan1;
    const cx = x + Math.floor(p / 7) * (cell + gap);
    const cy = y + (p % 7) * (cell + gap);
    ctx.fillStyle = colors[levels[i]];
    ctx.fillRect(cx, cy, cell, cell);
  }
  // 月份刻度：每月 1 号所在的那一列
  ctx.fillStyle = 'rgba(17,17,17,0.55)';
  ctx.font = `700 22px ${MONO}`;
  ctx.textBaseline = 'top';
  for (let m = 0; m < 12; m++) {
    const doy = Math.round((Date.UTC(s.year, m, 1) - Date.UTC(s.year, 0, 1)) / 86400000);
    ctx.fillText(String(m + 1), x + Math.floor((doy + jan1) / 7) * (cell + gap), y + g.gridH + 12);
  }
  ctx.textBaseline = 'alphabetic';
}

/** 每天 → 0..4 档（按有活动日子的四分位）。 */
export function heatLevels(days) {
  const active = days.filter((d) => d > 0).sort((a, b) => a - b);
  const q = (p) => active[Math.min(active.length - 1, Math.floor(active.length * p))] ?? 0;
  const [a, b, c] = [q(0.25), q(0.5), q(0.75)];
  return days.map((d) => (d <= 0 ? 0 : d <= a ? 1 : d <= b ? 2 : d <= c ? 3 : 4));
}
