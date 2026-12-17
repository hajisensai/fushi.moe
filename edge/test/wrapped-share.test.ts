import { DatabaseSync } from 'node:sqlite';
import { describe, expect, it } from 'vitest';
import type { SqlLike } from '../src/download-stats';
import {
  cleanName,
  DAILY_LIMIT,
  handleWrappedShare,
  SHARE_TTL_DAYS,
  ShareLedger,
  validPayload,
  type ShareStore,
} from '../src/wrapped-share';

function sqlite(): SqlLike {
  const db = new DatabaseSync(':memory:');
  return {
    exec(query: string, ...bindings: unknown[]) {
      const statement = db.prepare(query);
      if (/^\s*select/i.test(query)) return { toArray: () => statement.all(...bindings) };
      statement.run(...bindings);
      return { toArray: () => [] };
    },
  };
}

function memoryStore(): ShareStore {
  const ledger = new ShareLedger(sqlite());
  return {
    create: async (rec, keyHash, ipHash, now) => ledger.create(rec, keyHash, ipHash, now),
    get: async (id, now) => ledger.get(id, now),
    remove: async (id, keyHash) => ledger.remove(id, keyHash),
  };
}

async function encode(obj: unknown): Promise<string> {
  const stream = new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

const HOST = 'fushi.moe';
const API = 'https://fushi.moe/api/wrapped';
const AVATAR = 'data:image/jpeg;base64,' + 'A'.repeat(100);

function req(url: string, init: RequestInit & { headers?: Record<string, string> } = {}): [Request, URL] {
  return [new Request(url, init), new URL(url)];
}

function post(body: unknown, headers: Record<string, string> = { origin: 'https://fushi.moe' }): [Request, URL] {
  return req(API, { method: 'POST', body: JSON.stringify(body), headers: { 'content-type': 'application/json', ...headers } });
}

describe('validPayload', () => {
  it('accepts the page payload format', async () => {
    expect(await validPayload(await encode({ v: 1, y: 2026, tot: [1, 2, 3] }))).toBe(true);
  });
  it('rejects wrong version, odd year, garbage', async () => {
    expect(await validPayload(await encode({ v: 2, y: 2026 }))).toBe(false);
    expect(await validPayload(await encode({ v: 1, y: 1999 }))).toBe(false);
    expect(await validPayload('not_a_payload_at_all')).toBe(false);
    expect(await validPayload(42)).toBe(false);
  });
  it('rejects a decompression bomb', async () => {
    expect(await validPayload(await encode({ v: 1, y: 2026, pad: 'x'.repeat(400_000) }))).toBe(false);
  });
});

describe('cleanName', () => {
  it('strips control/bidi chars and truncates by code point', () => {
    expect(cleanName('  しまむら‮\u0007 ')).toBe('しまむら');
    expect([...cleanName('😀'.repeat(50))].length).toBe(32);
    expect(cleanName(3)).toBe('');
  });
});

describe('handleWrappedShare', () => {
  it('creates, reads back, and deletes with the key only', async () => {
    const store = memoryStore();
    const d = await encode({ v: 1, y: 2026 });
    const created = await handleWrappedShare(...post({ d, name: '千歳', avatar: AVATAR }), { store, canonicalHost: HOST });
    expect(created.status).toBe(201);
    const { id, key } = (await created.json()) as { id: string; key: string };
    expect(id).toMatch(/^[A-Za-z0-9]{8}$/);

    const got = await handleWrappedShare(...req(`${API}/${id}`), { store, canonicalHost: HOST });
    expect(got.status).toBe(200);
    expect(await got.json()).toMatchObject({ d, name: '千歳', avatar: AVATAR });

    const wrongKey = await handleWrappedShare(
      ...req(`${API}/${id}`, { method: 'DELETE', headers: { origin: 'https://fushi.moe', 'x-wrapped-key': 'nope' } }),
      { store, canonicalHost: HOST },
    );
    expect(wrongKey.status).toBe(403);
    const del = await handleWrappedShare(
      ...req(`${API}/${id}`, { method: 'DELETE', headers: { origin: 'https://fushi.moe', 'x-wrapped-key': key } }),
      { store, canonicalHost: HOST },
    );
    expect(del.status).toBe(204);
    expect((await handleWrappedShare(...req(`${API}/${id}`), { store, canonicalHost: HOST })).status).toBe(404);
  });

  it('refuses cross-site writes, bad payloads and bad avatars', async () => {
    const store = memoryStore();
    const d = await encode({ v: 1, y: 2026 });
    expect((await handleWrappedShare(...post({ d }, {}), { store, canonicalHost: HOST })).status).toBe(403);
    expect((await handleWrappedShare(...post({ d }, { origin: 'https://evil.example' }), { store, canonicalHost: HOST })).status).toBe(403);
    expect((await handleWrappedShare(...post({ d: 'xxxxxxxxxx' }), { store, canonicalHost: HOST })).status).toBe(400);
    expect((await handleWrappedShare(...post({ d, avatar: 'javascript:alert(1)' }), { store, canonicalHost: HOST })).status).toBe(400);
    expect((await handleWrappedShare(...post({ d, avatar: 'data:image/svg+xml;base64,AAAA' }), { store, canonicalHost: HOST })).status).toBe(400);
  });

  it('rate-limits per IP per day', async () => {
    const store = memoryStore();
    const d = await encode({ v: 1, y: 2026 });
    const headers = { origin: 'https://fushi.moe', 'cf-connecting-ip': '203.0.113.9' };
    for (let i = 0; i < DAILY_LIMIT; i++) {
      expect((await handleWrappedShare(...post({ d }, headers), { store, canonicalHost: HOST })).status).toBe(201);
    }
    expect((await handleWrappedShare(...post({ d }, headers), { store, canonicalHost: HOST })).status).toBe(429);
    const other = { ...headers, 'cf-connecting-ip': '203.0.113.10' };
    expect((await handleWrappedShare(...post({ d }, other), { store, canonicalHost: HOST })).status).toBe(201);
  });

  it('expires shares after the TTL', async () => {
    const store = memoryStore();
    const d = await encode({ v: 1, y: 2026 });
    const t0 = Date.UTC(2026, 11, 17);
    const res = await handleWrappedShare(...post({ d }), { store, canonicalHost: HOST, now: () => t0 });
    const { id } = (await res.json()) as { id: string };
    const later = t0 + (SHARE_TTL_DAYS + 1) * 86_400_000;
    expect((await handleWrappedShare(...req(`${API}/${id}`), { store, canonicalHost: HOST, now: () => later })).status).toBe(404);
  });

  it('503 when the binding is missing, 404 for malformed ids', async () => {
    expect((await handleWrappedShare(...req(`${API}/abcdefgh`), { store: undefined, canonicalHost: HOST })).status).toBe(503);
    expect((await handleWrappedShare(...req(`${API}/bad.id`), { store: memoryStore(), canonicalHost: HOST })).status).toBe(404);
  });
});
