/*
 * app 回传的年度载荷：解码 + 展开成故事 / 卡片要的摘要。
 *
 * 流程：页面按钮打开 fushi://wrapped?year=&return=<本页>，Fushi 在本机汇总那一年，
 * 再用浏览器打开 <本页>#d=<载荷>。载荷 = JSON → raw deflate → base64url，
 * 由 Fushi 仓库 packages/fushi_engine/lib/stats/year_wrapped.dart 生成（字段说明在那里）。
 * # 后面的内容浏览器不会发给服务器，这里读完立刻从地址栏抹掉。
 */

export const PAYLOAD_VERSION = 1;
const NOVEL_CHARS = 120000; // 一本轻小说大约的字数
const MIN = 60000;
const DAY = 86400000;

export class PayloadError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const n = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
const str = (v) => (typeof v === 'string' ? v : '');
const arr = (v) => (Array.isArray(v) ? v : []);

function b64urlBytes(text) {
  const b64 = text.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** `#d=…` 片段值 → 载荷对象。 */
export async function decodePayload(text) {
  let json;
  try {
    const stream = new Blob([b64urlBytes(text)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    json = JSON.parse(await new Response(stream).text());
  } catch {
    throw new PayloadError('broken');
  }
  if (!json || typeof json !== 'object') throw new PayloadError('broken');
  if (json.v !== PAYLOAD_VERSION) throw new PayloadError(n(json.v) > PAYLOAD_VERSION ? 'newer' : 'older');
  return json;
}

function pad(x) { return String(x).padStart(2, '0'); }
function utcDateKey(ms) {
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** 只认 https 绝对地址（拿去做 href / img src，不让 javascript: 之类混进来）。 */
function httpsUrl(v) {
  try { const u = new URL(str(v)); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; }
}

/**
 * `lb` = app 里登录的排行榜账户 [id, 昵称, 编号, 头像地址, 主页地址]；没登录时缺席 → null。
 * @returns {{ id: string, nickname: string, tag: string, avatar: string, url: string } | null}
 */
export function leaderboardOf(p) {
  const lb = arr(p.lb);
  const id = str(lb[0]);
  const nickname = str(lb[1]).trim().slice(0, 32);
  const url = httpsUrl(lb[4]);
  if (!id || !nickname || !url) return null;
  return { id, nickname, tag: `${nickname}#${String(Math.trunc(n(lb[2]))).padStart(4, '0')}`, avatar: httpsUrl(lb[3]), url };
}

/** 载荷里有学习数据的年份（新 → 旧，字符串）。 */
export function yearsOf(p) {
  const years = arr(p.years).map(String);
  const y = String(p.y);
  return years.includes(y) ? years : [y, ...years].sort().reverse();
}

/** 载荷 → 故事 / 卡片用的摘要（时间一律毫秒）。 */
export function summarize(p) {
  const year = n(p.y);
  const [totalMs, chars, pages] = arr(p.tot).map(n);
  const days = arr(p.d).map((m) => n(m) * MIN);
  const active = arr(p.d).map((m) => n(m) > 0);
  const hours = Array.from({ length: 24 }, (_, i) => n(arr(p.h)[i]) * MIN);
  const months = new Array(12).fill(0);
  const weekdays = new Array(7).fill(0);
  const jan1 = Date.UTC(year, 0, 1);
  for (let i = 0; i < days.length; i++) {
    const d = new Date(jan1 + i * DAY);
    months[d.getUTCMonth()] += days[i];
    weekdays[(d.getUTCDay() + 6) % 7] += days[i]; // 周一 = 0
  }

  let longestStreak = 0;
  let streakEnd = -1;
  let run = 0;
  for (let i = 0; i < active.length; i++) {
    run = active[i] ? run + 1 : 0;
    if (run > longestStreak) { longestStreak = run; streakEnd = i; }
  }
  let bestDay = -1;
  for (let i = 0; i < days.length; i++) if (days[i] > 0 && (bestDay < 0 || days[i] > days[bestDay])) bestDay = i;
  const dateOf = (i) => utcDateKey(jan1 + i * DAY);

  const categories = arr(p.c).map((c) => ({ cat: str(c[0]), ms: n(c[1]), chars: n(c[2]) }));
  const top = arr(p.top).map((w) => ({ cat: str(w[0]), title: str(w[1]), ms: n(w[2]), chars: n(w[3]) }));
  const ls = arr(p.ls);
  const [h1c, h1ms, h2c, h2ms] = arr(p.sp).map(n);
  const novelMs = h1ms + h2ms;
  const speed = novelMs >= 3600000 ? Math.round((h1c + h2c) / (novelMs / 3600000)) : 0;
  const half = (c, ms) => (ms >= 2 * 3600000 ? c / (ms / 3600000) : 0);
  const s1 = half(h1c, h1ms);
  const s2 = half(h2c, h2ms);
  const [reviews, reviewMs, correct, rated] = arr(p.rv).map(n);
  const prevMs = n(p.prev);
  const peakHour = hours.some((h) => h > 0) ? hours.indexOf(Math.max(...hours)) : -1;
  const bestMonth = months.some((m) => m > 0) ? months.indexOf(Math.max(...months)) : -1;
  const q = arr(p.q);
  const fc = arr(p.fc);
  const tm = arr(p.tm);
  const name = str(p.name);
  const leaderboard = leaderboardOf(p);
  const profileName = name && !/^(default|默认|預設|デフォルト)$/i.test(name) ? name : '';

  return {
    year,
    // 登录了排行榜就用排行榜昵称打招呼（官网分享出去的也是这个名字）。
    profileName: leaderboard ? leaderboard.nickname : profileName,
    leaderboard,
    totalMs: n(totalMs), chars: n(chars), pages: n(pages),
    activeDays: active.filter(Boolean).length, daysInYear: days.length,
    lookups: n(p.lk), cards: n(p.cd), favWords: n(p.fw), favSentences: n(p.fs),
    quote: q.length ? { text: str(q[0]), t: str(q[1]) } : null,
    firstCard: fc.length ? { expr: str(fc[0]), reading: str(fc[1]), d: str(fc[2]), t: str(fc[3]) } : null,
    topMinedTitle: tm.length ? { title: str(tm[0]), count: n(tm[1]) } : null,
    categories, top, days, hours, months, weekdays,
    peakHour, bestMonth, persona: personaOf(peakHour), archetype: archetypeOf(categories, n(totalMs)),
    longestStreak, streakEndDate: streakEnd >= 0 ? dateOf(streakEnd) : null,
    bestDay: bestDay >= 0 ? { date: dateOf(bestDay), ms: days[bestDay] } : null,
    longestSession: ls.length ? { cat: str(ls[0]), title: str(ls[1]), ms: n(ls[2]), date: str(ls[3]) } : null,
    speed, speedGrowth: s1 && s2 ? Math.round((s2 / s1 - 1) * 100) : null,
    reviews, reviewMs, retention: rated >= 50 ? Math.round((correct / rated) * 1000) / 10 : null,
    hasSrs: reviews > 0,
    prevMs, growth: prevMs >= 3600000 ? Math.round((n(totalMs) / prevMs - 1) * 100) : null,
    novels: n(chars) / NOVEL_CHARS,
  };
}

export function personaOf(hour) {
  if (hour < 0) return 'none';
  if (hour >= 5 && hour <= 8) return 'early';
  if (hour >= 9 && hour <= 11) return 'morning';
  if (hour >= 12 && hour <= 17) return 'afternoon';
  if (hour >= 18 && hour <= 21) return 'evening';
  if (hour >= 22 || hour <= 1) return 'night';
  return 'midnight';
}

export function archetypeOf(categories, totalMs) {
  if (!totalMs || !categories.length) return 'newcomer';
  const lead = categories[0];
  if (lead.ms / totalMs < 0.5) return 'allrounder';
  return { novel: 'bookworm', manga: 'manga', pdf: 'bookworm', video: 'watcher', game: 'gamer', music: 'listener', review: 'reviewer' }[lead.cat] || 'allrounder';
}
