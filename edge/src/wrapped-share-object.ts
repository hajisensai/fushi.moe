import { DurableObject } from 'cloudflare:workers';
import type { Env } from './config';
import { ShareLedger, type CreateResult, type ShareRecord, type ShareStore } from './wrapped-share';

/**
 * 年度总结分享的唯一实例（idFromName('global')）。逻辑全在 ShareLedger，这里只把
 * ctx.storage.sql 喂给它——`cloudflare:workers` 只有 workerd 能解析，测试不 import 这个文件。
 */
export class WrappedShares extends DurableObject<Env> {
  private readonly ledger: ShareLedger;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.ledger = new ShareLedger(ctx.storage.sql);
  }

  async create(rec: ShareRecord, keyHash: string, ipHash: string, now: number): Promise<CreateResult> {
    return this.ledger.create(rec, keyHash, ipHash, now);
  }

  async get(id: string, now: number): Promise<ShareRecord | null> {
    return this.ledger.get(id, now);
  }

  async remove(id: string, keyHash: string): Promise<boolean> {
    return this.ledger.remove(id, keyHash);
  }
}

/** binding 没配（本地 dev、还没部署 migration）时 undefined，接口回 503。 */
export function shareStoreFrom(env: Env): ShareStore | undefined {
  const ns = env.WRAPPED_SHARES;
  if (!ns) return undefined;
  const stub = ns.get(ns.idFromName('global'));
  return {
    create: (rec, keyHash, ipHash, now) => stub.create(rec, keyHash, ipHash, now),
    get: (id, now) => stub.get(id, now),
    remove: (id, keyHash) => stub.remove(id, keyHash),
  };
}
