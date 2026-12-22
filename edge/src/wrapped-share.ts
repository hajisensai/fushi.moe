import type { SqlLike } from './download-stats';

/*
 * 年度总结分享链接（/api/wrapped）。
 *
 * 默认不上传：年度总结页把 app 回传的载荷放在 `#` 后面，只在浏览器里用。只有用户在最后一页
 * 主动点「上传并生成链接」才会走到这里——存一份载荷（+ 可选的昵称和头像），换回一个短 id，
 * 分享链接是 https://fushi.moe/wrapped/?s=<id>（带语言前缀的 /zh-cn/wrapped/ 等同理）。
 *
 *   POST   /api/wrapped          {d, name?, avatar?} → 201 {id, key}
 *   GET    /api/wrapped/<id>     → 200 {d, name, avatar, created}
 *   DELETE /api/wrapped/<id>     头 x-wrapped-key: <key> → 204
 *
 * key 只在创建时返回一次（页面存在 localStorage），库里只留它的 SHA-256，拿着它才能删。
 * 一份分享保存 SHARE_TTL_DAYS 天，到期后读不到、并在下一次写入时顺手清掉。
 *
 * 存在哪：单实例 SQLite Durable Object（wrapped-share-object.ts），与下载计数同一套理由——
 * 免费计划可用、首次部署由 migration 建类、不用先在账号里建库。逻辑都在 ShareLedger，
 * 好让单测在 node:sqlite 上跑。
 */

export const SHARE_TTL_DAYS = 400;
/** 每个 IP（只存哈希）每个 UTC 日最多创建几份。 */
export const DAILY_LIMIT = 30;
/** `#d=` 载荷（base64url）上限。app 实际产物几 KB。 */
export const MAX_PAYLOAD_CHARS = 24_000;
/** 解压后的 JSON 上限：防压缩炸弹。 */
export const MAX_JSON_BYTES = 256 * 1024;
/** 头像 data URL 上限（页面压成 160×160 JPEG，约 10 KB）。 */
export const MAX_AVATAR_CHARS = 48_000;
export const MAX_NAME_CHARS = 32;
export const PAYLOAD_VERSION = 1;

const DAY_MS = 86_400_000;
const ID_ALPHABET = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ID_RE = /^[A-Za-z0-9]{6,16}$/;
const AVATAR_RE = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

export interface ShareRecord {
  readonly id: string;
  readonly d: string;
  readonly name: string;
  readonly avatar: string;
  /** 毫秒时间戳。 */
  readonly created: number;
}

export type CreateResult = 'ok' | 'limited' | 'exists';

/** 生产是 Durable Object stub；测试用 node:sqlite 上的 ShareLedger。 */
export interface ShareStore {
  create(rec: ShareRecord, keyHash: string, ipHash: string, now: number): Promise<CreateResult>;
  get(id: string, now: number): Promise<ShareRecord | null>;
  remove(id: string, keyHash: string): Promise<boolean>;
}

export class ShareLedger {
  constructor(private readonly sql: SqlLike) {
    sql.exec(`CREATE TABLE IF NOT EXISTS shares (
      id TEXT PRIMARY KEY, d TEXT NOT NULL, name TEXT NOT NULL, avatar TEXT NOT NULL,
      key_hash TEXT NOT NULL, created INTEGER NOT NULL)`);
    sql.exec('CREATE INDEX IF NOT EXISTS shares_created ON shares(created)');
    sql.exec(`CREATE TABLE IF NOT EXISTS share_quota (
      ip_hash TEXT NOT NULL, day INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (ip_hash, day))`);
  }

  create(rec: ShareRecord, keyHash: string, ipHash: string, now: number): CreateResult {
    const day = Math.floor(now / DAY_MS);
    this.sql.exec('DELETE FROM shares WHERE created < ?', now - SHARE_TTL_DAYS * DAY_MS);
    this.sql.exec('DELETE FROM share_quota WHERE day < ?', day - 1);
    const used = this.sql.exec('SELECT n FROM share_quota WHERE ip_hash = ? AND day = ?', ipHash, day).toArray()[0];
    if (used && Number(used.n) >= DAILY_LIMIT) return 'limited';
    if (this.sql.exec('SELECT id FROM shares WHERE id = ?', rec.id).toArray().length) return 'exists';
    this.sql.exec(
      'INSERT INTO shares (id, d, name, avatar, key_hash, created) VALUES (?, ?, ?, ?, ?, ?)',
      rec.id, rec.d, rec.name, rec.avatar, keyHash, rec.created,
    );
    this.sql.exec(
      'INSERT INTO share_quota (ip_hash, day, n) VALUES (?, ?, 1) ON CONFLICT(ip_hash, day) DO UPDATE SET n = n + 1',
      ipHash, day,
    );
    return 'ok';
  }

  get(id: string, now: number): ShareRecord | null {
    const row = this.sql.exec('SELECT id, d, name, avatar, created FROM shares WHERE id = ?', id).toArray()[0];
    if (!row) return null;
    const created = Number(row.created);
    if (created < now - SHARE_TTL_DAYS * DAY_MS) return null;
    return { id: String(row.id), d: String(row.d), name: String(row.name), avatar: String(row.avatar), created };
  }

  remove(id: string, keyHash: string): boolean {
    const row = this.sql.exec('SELECT key_hash FROM shares WHERE id = ?', id).toArray()[0];
    if (!row || row.key_hash !== keyHash) return false;
    this.sql.exec('DELETE FROM shares WHERE id = ?', id);
    return true;
  }
}

export function randomToken(length: number, random: (n: number) => Uint8Array = defaultRandom): string {
  const bytes = random(length);
  let out = '';
  for (let i = 0; i < length; i++) out += ID_ALPHABET[bytes[i]! % ID_ALPHABET.length];
  return out;
}

function defaultRandom(n: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(n));
}

export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function b64urlBytes(text: string): Uint8Array {
  const b64 = text.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** 载荷必须是年度总结页能读的那种：base64url(deflate-raw(JSON))，v 对得上、年份像样。 */
export async function validPayload(d: unknown): Promise<boolean> {
  if (typeof d !== 'string' || d.length > MAX_PAYLOAD_CHARS || !/^[A-Za-z0-9_-]{8,}$/.test(d)) return false;
  try {
    const stream = new Blob([b64urlBytes(d)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    const reader = stream.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_JSON_BYTES) {
        await reader.cancel();
        return false;
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let at = 0;
    for (const c of chunks) {
      bytes.set(c, at);
      at += c.byteLength;
    }
    const json: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!json || typeof json !== 'object') return false;
    const { v, y } = json as { v?: unknown; y?: unknown };
    return v === PAYLOAD_VERSION && Number.isInteger(y) && (y as number) >= 2000 && (y as number) <= 2100;
  } catch {
    return false;
  }
}

/** 昵称：去控制字符、首尾空白，按字符（不是 UTF-16 单元）截断。 */
export function cleanName(name: unknown): string {
  if (typeof name !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return [...name.replace(/[\u0000-\u001f\u007f​-‏‪-‮⁦-⁩]/g, '').trim()]
    .slice(0, MAX_NAME_CHARS)
    .join('');
}

export function validAvatar(avatar: unknown): avatar is string {
  return typeof avatar === 'string' && avatar.length <= MAX_AVATAR_CHARS && AVATAR_RE.test(avatar);
}

export interface WrappedShareDeps {
  readonly store: ShareStore | undefined;
  readonly canonicalHost: string;
  readonly now?: () => number;
  readonly random?: (n: number) => Uint8Array;
}

function json(payload: unknown, status: number, cache = 'no-store'): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cache,
      'x-content-type-options': 'nosniff',
    },
  });
}

const error = (code: string, status: number): Response => json({ error: code }, status);

export const WRAPPED_API = '/api/wrapped';

/** 写操作只认本站页面发起的请求（浏览器跨站 POST / DELETE 必带 Origin）。 */
function sameOrigin(request: Request, canonicalHost: string): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    const u = new URL(origin);
    return u.protocol === 'https:' && u.hostname === canonicalHost;
  } catch {
    return false;
  }
}

export async function handleWrappedShare(request: Request, url: URL, deps: WrappedShareDeps): Promise<Response> {
  const { store, canonicalHost } = deps;
  const now = (deps.now ?? Date.now)();
  if (!store) return error('unavailable', 503);
  const rest = url.pathname.slice(WRAPPED_API.length);

  if (rest === '' || rest === '/') {
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST' } });
    if (!sameOrigin(request, canonicalHost)) return error('origin', 403);
    const length = Number(request.headers.get('content-length') ?? '0');
    if (length > MAX_PAYLOAD_CHARS + MAX_AVATAR_CHARS + 4096) return error('too_large', 413);
    let body: { d?: unknown; name?: unknown; avatar?: unknown };
    try {
      const text = await request.text();
      if (text.length > MAX_PAYLOAD_CHARS + MAX_AVATAR_CHARS + 4096) return error('too_large', 413);
      body = JSON.parse(text) as typeof body;
    } catch {
      return error('bad_json', 400);
    }
    if (!body || typeof body !== 'object') return error('bad_json', 400);
    if (!(await validPayload(body.d))) return error('bad_payload', 400);
    const avatar = body.avatar == null || body.avatar === '' ? '' : body.avatar;
    if (avatar !== '' && !validAvatar(avatar)) return error('bad_avatar', 400);
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const ipHash = (await sha256Hex('wrapped-quota:' + ip)).slice(0, 32);
    const key = randomToken(24, deps.random);
    const keyHash = await sha256Hex(key);
    for (let attempt = 0; attempt < 3; attempt++) {
      const rec: ShareRecord = { id: randomToken(8, deps.random), d: body.d as string, name: cleanName(body.name), avatar: avatar as string, created: now };
      const result = await store.create(rec, keyHash, ipHash, now);
      if (result === 'limited') return error('rate_limited', 429);
      if (result === 'ok') return json({ id: rec.id, key }, 201);
    }
    return error('busy', 503);
  }

  const id = rest.slice(1);
  if (!ID_RE.test(id)) return error('not_found', 404);

  if (request.method === 'GET' || request.method === 'HEAD') {
    const rec = await store.get(id, now);
    if (!rec) return error('not_found', 404);
    // 允许删除后短时间内还被边缘 / 浏览器缓存读到：5 分钟。
    return json({ d: rec.d, name: rec.name, avatar: rec.avatar, created: rec.created }, 200, 'public, max-age=300');
  }

  if (request.method === 'DELETE') {
    if (!sameOrigin(request, canonicalHost)) return error('origin', 403);
    const key = request.headers.get('x-wrapped-key') ?? '';
    if (!key || key.length > 64) return error('forbidden', 403);
    const ok = await store.remove(id, await sha256Hex(key));
    return ok ? new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } }) : error('forbidden', 403);
  }

  return new Response(null, { status: 405, headers: { allow: 'GET, HEAD, DELETE' } });
}
