/*
 * 「先看看示例」用的假载荷：形状与 Fushi 回传的一致（payload.js），走同一个 summarize。
 * 作品名用公有领域的近代文学，视频名是虚构的。固定种子，每次一样。
 */

import { PAYLOAD_VERSION } from './payload.js';

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

const MEDIA = [
  { cat: 'novel', t: '吾輩は猫である', w: 9, cph: 15000 },
  { cat: 'novel', t: '銀河鉄道の夜', w: 6, cph: 17000 },
  { cat: 'novel', t: 'こころ', w: 7, cph: 16000 },
  { cat: 'manga', t: '放課後ラジオ部 1', w: 3, cph: 9000 },
  { cat: 'video', t: '星降る町の喫茶店 第1期', w: 8, cph: 4200 },
  { cat: 'video', t: 'ことのはスケッチ', w: 4, cph: 4000 },
  { cat: 'novel', t: '羅生門・鼻', w: 2, cph: 15500 },
];

const MIN = 60000;

export function demoPayload(year) {
  const r = rng(2026);
  const start = Date.UTC(year, 0, 1);
  const dayCount = (Date.UTC(year + 1, 0, 1) - start) / 86400000;
  const total = MEDIA.reduce((a, m) => a + m.w, 0);
  const d = new Array(dayCount).fill(0);
  const h = new Array(24).fill(0);
  const cats = {};
  const works = new Map();
  const sp = [0, 0, 0, 0];
  let totalMs = 0;
  let chars = 0;
  let pages = 0;
  let longest = null;
  const studyDays = [];
  for (let i = 0; i < dayCount; i++) {
    const ramp = 0.45 + (i / dayCount) * 0.55; // 越学越多
    if (r() > 0.86 * ramp + 0.08) continue;
    studyDays.push(i);
    const sessions = 1 + Math.floor(r() * 3);
    for (let s = 0; s < sessions; s++) {
      let pick = r() * total;
      const m = MEDIA.find((x) => (pick -= x.w) < 0) || MEDIA[0];
      const hour = r() < 0.6 ? 21 + Math.floor(r() * 3) : 7 + Math.floor(r() * 12);
      const ms = Math.round((10 + r() * 70) * MIN * ramp);
      const c = Math.round((ms / 3600000) * m.cph * (0.8 + (i / dayCount) * 0.5));
      totalMs += ms;
      chars += c;
      if (m.cat === 'manga') pages += Math.round(ms / 90000);
      d[i] += ms;
      h[hour % 24] += ms;
      const cat = cats[m.cat] || (cats[m.cat] = [0, 0]);
      cat[0] += ms;
      cat[1] += c;
      const w = works.get(m.t) || works.set(m.t, { cat: m.cat, ms: 0, c: 0 }).get(m.t);
      w.ms += ms;
      w.c += c;
      if (m.cat === 'novel') {
        const half = i < 181 ? 0 : 2;
        sp[half] += c;
        sp[half + 1] += ms;
      }
      if (!longest || ms > longest[2]) longest = [m.cat, m.t, ms, new Date(start + i * 86400000).toISOString().slice(0, 10)];
    }
  }
  // 复习：只在学过的日子早上刷
  let reviews = 0;
  let reviewMs = 0;
  let correct = 0;
  for (let k = 0; k < 9000; k++) {
    const i = studyDays[Math.floor(r() * studyDays.length)];
    const ms = 4000 + Math.floor(r() * 6000);
    reviews++;
    reviewMs += ms;
    if (r() >= 0.12) correct++;
    d[i] += ms;
    h[7 + Math.floor(r() * 3)] += ms;
  }
  totalMs += reviewMs;
  cats.review = [reviewMs, 0];

  const toMin = (ms) => Math.ceil(ms / MIN);
  return {
    v: PAYLOAD_VERSION,
    y: year,
    years: [year, year - 1],
    name: '',
    tot: [totalMs, chars, pages],
    prev: Math.round(totalMs * 0.62),
    d: d.map(toMin),
    h: h.map(toMin),
    c: Object.entries(cats).map(([k, v]) => [k, ...v]).sort((a, b) => b[1] - a[1]),
    top: [...works.entries()].sort((a, b) => b[1].ms - a[1].ms).slice(0, 5).map(([t, w]) => [w.cat, t, w.ms, w.c]),
    ls: longest,
    sp,
    lk: 6180,
    cd: 1342,
    fw: 87,
    fs: 24,
    q: ['ほんとうのさいわいは一体何だろう。', '銀河鉄道の夜'],
    fc: ['木漏れ日', 'こもれび', `${year}-01-10`, '吾輩は猫である'],
    tm: ['吾輩は猫である', 38],
    rv: [reviews, reviewMs, correct, reviews],
  };
}
