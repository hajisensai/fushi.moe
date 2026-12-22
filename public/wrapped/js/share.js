/*
 * 署名（昵称 + 头像）与可选的分享链接。
 *
 * 默认什么都不上传：昵称和头像只存在本机 localStorage、只画在卡片上。app 里登录了排行榜时，
 * 载荷带着账户的公开资料（payload.js leaderboardOf），署名默认取它（头像从排行榜 /img 载入，
 * 那边带 CORS，能画进 canvas）；用户改过就记下「改的是哪个账户的」，换账户后重新取排行榜的。
 * 用户在分享面板里
 * 主动点「上传并生成链接」，才把 app 回传的那份载荷（原样的 `#d=` 值）连同署名 POST 给
 * /api/wrapped（edge/src/wrapped-share.ts），换回 id 和删除口令；口令只存在本机。
 * 链接形如 https://fushi.moe/zh-cn/wrapped/?s=<id>（分享者当前的语言）。
 */

import { lang, t, wrappedPath } from './i18n.js';

const API = '/api/wrapped';
const ME_KEY = 'fushi-wrapped-me';
const SHARES_KEY = 'fushi-wrapped-shares';
export const SHARE_TTL_DAYS = 400;
const AVATAR_PX = 160;

/**
 * @typedef {{ name: string, avatar: string, lb?: string, noAvatar?: boolean }} Identity
 *   avatar 是 data URL 或空串；lb = 这份署名对应的排行榜账户 id（没登录为空）；
 *   noAvatar = 用户自己点了移除（区别于「没取到」：没取到的下次还要再取）
 * @typedef {{ id: string, nickname: string, tag: string, avatar: string, url: string }} Leaderboard
 */

function readJson(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || '') ?? fallback; } catch { return fallback; }
}
function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* 隐私模式：只是记不住 */ }
}

/**
 * 署名：登录了排行榜时，本机记的是同一个账户改过的署名就用它，否则用排行榜资料（头像异步取）；
 * 没登录就用本机记住的，再没有就用 app 里的 Profile 名。
 * @param {string} profileName
 * @param {Leaderboard|null} [lb]
 * @returns {Promise<Identity>}
 */
export async function loadIdentity(profileName = '', lb = null) {
  const me = readJson(ME_KEY, null);
  const saved = me && typeof me === 'object' ? { name: String(me.name ?? ''), avatar: String(me.avatar ?? ''), lb: String(me.lb ?? ''), noAvatar: me.noAvatar === true } : null;
  if (lb) {
    if (!saved || saved.lb !== lb.id) return leaderboardIdentity(lb);
    if (!avatarMissing(saved, lb)) return saved;
    return { ...saved, avatar: (await leaderboardIdentity(lb)).avatar };
  }
  return saved ? { ...saved, lb: '' } : { name: profileName, avatar: '', lb: '' };
}

/** 排行榜账户有头像、用户也没主动移除，手里却没有：上次没取到。 */
const avatarMissing = (me, lb) => !me.avatar && !me.noAvatar && !!lb.avatar;

/** 排行榜资料 → 署名；头像载不到（离线 / 超时）就留空，不挡着开故事。 @returns {Promise<Identity>} */
export async function leaderboardIdentity(lb) {
  let avatar = '';
  if (lb.avatar) {
    avatar = await avatarFromUrl(lb.avatar).catch((e) => { console.warn('leaderboard avatar', e); return ''; });
  }
  return { name: lb.nickname, avatar, lb: lb.id };
}

/** @param {Identity} me */
export function saveIdentity(me) { writeJson(ME_KEY, { name: me.name, avatar: me.avatar, lb: me.lb || '', noAvatar: !!me.noAvatar }); }

function squareDataUrl(img) {
  const side = Math.min(img.naturalWidth, img.naturalHeight);
  if (!side) throw new Error('empty image');
  const c = document.createElement('canvas');
  c.width = c.height = AVATAR_PX;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fffdf8';
  ctx.fillRect(0, 0, AVATAR_PX, AVATAR_PX);
  ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, AVATAR_PX, AVATAR_PX);
  return c.toDataURL('image/jpeg', 0.85);
}

function loadImg(src) {
  return new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = src;
  });
}

/**
 * 排行榜头像（跨源，服务端带 CORS）→ 同样的 160px data URL：上传分享时也能原样带上。
 * 绕过 HTTP 缓存：图片是 immutable 一年，浏览器里可能存着服务端加 CORS 头之前的那份，用它会一直失败。
 */
export async function avatarFromUrl(url) {
  const res = await fetch(url, { mode: 'cors', credentials: 'omit', cache: 'reload', signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return avatarFromFile(await res.blob());
}

/** 选中的图片 → 居中裁成正方形、缩到 160px 的 JPEG data URL（约 10 KB）。 */
export async function avatarFromFile(file) {
  const url = URL.createObjectURL(file);
  try {
    return squareDataUrl(await loadImg(url));
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function shareUrl(id) {
  return location.origin + wrappedPath(lang()) + '?s=' + encodeURIComponent(id);
}

/** 同一份载荷 + 同一个署名，只记一条：换署名后可以「更新链接」。 */
function sharesMap() { const m = readJson(SHARES_KEY, {}); return m && typeof m === 'object' ? m : {}; }

async function digest(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const identityTag = (me) => digest(me.name + '\u0000' + me.avatar);

/** @returns {Promise<{id:string,key:string,stale:boolean}|null>} 本机上传过的这份载荷的分享 */
export async function savedShare(raw, me) {
  const entry = sharesMap()[await digest(raw)];
  if (!entry || typeof entry.id !== 'string') return null;
  return { id: entry.id, key: entry.key, stale: entry.who !== (await identityTag(me)) };
}

export class ShareError extends Error {
  constructor(code) { super(code); this.code = code; }
}

/** 上传；本机已有这份载荷的旧分享（署名改过）就先删掉旧的。 */
export async function uploadShare(raw, me) {
  const old = await savedShare(raw, me);
  if (old) await deleteShare(raw, old).catch(() => {});
  let res;
  try {
    res = await fetch(API, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ d: raw, name: me.name, avatar: me.avatar }),
    });
  } catch {
    throw new ShareError('network');
  }
  if (res.status === 429) throw new ShareError('limited');
  if (!res.ok) throw new ShareError('failed');
  const { id, key } = await res.json();
  const map = sharesMap();
  map[await digest(raw)] = { id, key, who: await identityTag(me) };
  writeJson(SHARES_KEY, map);
  return { id, key, stale: false };
}

export async function deleteShare(raw, share) {
  const res = await fetch(`${API}/${encodeURIComponent(share.id)}`, { method: 'DELETE', headers: { 'x-wrapped-key': share.key } });
  // 403 = 口令不对或已经删掉了；本机记录一样作废。
  if (!res.ok && res.status !== 403 && res.status !== 404) throw new ShareError('failed');
  const map = sharesMap();
  delete map[await digest(raw)];
  writeJson(SHARES_KEY, map);
}

/** @returns {Promise<{d:string,name:string,avatar:string}>} */
export async function fetchShare(id) {
  let res;
  try { res = await fetch(`${API}/${encodeURIComponent(id)}`); } catch { throw new ShareError('shareLoad'); }
  if (res.status === 404) throw new ShareError('shareGone');
  if (!res.ok) throw new ShareError('shareLoad');
  return res.json();
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * 弹出分享面板。
 * @param {HTMLElement} frame 放面板的容器：窄屏是整个故事框，宽屏是最后一屏的左栏
 * @param {{ raw: string|null, demo: boolean, identity: Identity, leaderboard?: Leaderboard|null, onIdentity: (me: Identity) => void }} opts
 */
export function openShareSheet(frame, opts) {
  frame.querySelector('.share-sheet')?.remove();
  const me = { ...opts.identity };
  const lb = opts.leaderboard || null;
  if (lb) me.lb = lb.id;
  const sheet = document.createElement('div');
  sheet.className = 'share-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-label', t('share.title'));
  sheet.innerHTML = `
    <div class="sheet-card">
      <div class="sheet-head"><h3>${esc(t('share.title'))}</h3><button class="story-icon" type="button" data-act="close" aria-label="${esc(t('share.close'))}">✕</button></div>
      <div class="who">
        <label class="who-avatar" title="${esc(t('share.avatarPick'))}">
          <input type="file" accept="image/*" hidden>
          <span class="who-img"></span>
        </label>
        <div class="who-fields">
          <input class="who-name" type="text" maxlength="32" autocomplete="nickname" placeholder="${esc(t('share.namePh'))}" aria-label="${esc(t('share.name'))}">
          <div class="who-row">
            <button class="mini" type="button" data-act="pick">${esc(t('share.avatarPick'))}</button>
            <button class="mini" type="button" data-act="clear">${esc(t('share.avatarClear'))}</button>
          </div>
        </div>
      </div>
      ${lb ? `<div class="lb-row">
        <span class="lb-badge" aria-hidden="true">🏆</span>
        <span class="lb-text"><small>${esc(t('share.lbBound'))}</small><b>${esc(lb.tag)}</b></span>
        <a class="mini" href="${esc(lb.url)}" target="_blank" rel="noopener">${esc(t('share.lbProfile'))}</a>
      </div>` : ''}
      <p class="sheet-note avatar-fail" role="status" hidden>${esc(t('share.avatarFail'))}</p>
      <p class="sheet-note">${esc(t(lb ? 'share.lbNote' : 'share.localNote'))}</p>
      ${lb ? `<button class="linkish lb-reset" type="button" data-act="lb-reset">${esc(t('share.lbUse'))}</button>` : ''}
      <div class="sheet-link"></div>
    </div>`;
  frame.append(sheet);

  const file = sheet.querySelector('input[type=file]');
  const nameEl = sheet.querySelector('.who-name');
  const imgEl = sheet.querySelector('.who-img');
  const linkEl = sheet.querySelector('.sheet-link');
  const clearBtn = sheet.querySelector('[data-act="clear"]');
  nameEl.value = me.name;

  const paintAvatar = () => {
    imgEl.style.backgroundImage = me.avatar ? `url("${me.avatar}")` : '';
    imgEl.textContent = me.avatar ? '' : '+';
    clearBtn.hidden = !me.avatar;
    sheet.querySelector('.avatar-fail').hidden = !(lb && avatarMissing(me, lb));
  };
  const changed = () => {
    saveIdentity(me);
    opts.onIdentity({ ...me });
    renderLink();
  };

  let busy = false;
  async function renderLink(message = '') {
    if (opts.demo || !opts.raw) {
      linkEl.innerHTML = `<p class="sheet-note">${esc(t('share.demo'))}</p>`;
      return;
    }
    const saved = await savedShare(opts.raw, me);
    if (!saved) {
      linkEl.innerHTML = `
        <p class="sheet-note sheet-warn">${esc(t('share.uploadNote', { days: SHARE_TTL_DAYS }))}</p>
        <button class="btn btn-pink sheet-btn" type="button" data-act="upload" ${busy ? 'disabled' : ''}>${esc(busy ? t('share.uploading') : t('share.upload'))}</button>
        ${message ? `<p class="sheet-msg">${esc(message)}</p>` : ''}`;
      return;
    }
    const url = shareUrl(saved.id);
    linkEl.innerHTML = `
      <div class="link-box"><input type="text" readonly value="${esc(url)}" aria-label="URL"></div>
      <div class="sheet-actions">
        <button class="btn btn-pink" type="button" data-act="copy">${esc(t('share.copy'))}</button>
        ${navigator.share ? `<button class="btn" type="button" data-act="native">${esc(t('share.native'))}</button>` : ''}
      </div>
      ${saved.stale ? `<button class="btn btn-lemon sheet-btn" type="button" data-act="upload" ${busy ? 'disabled' : ''}>${esc(busy ? t('share.uploading') : t('share.reupload'))}</button>` : ''}
      <button class="linkish" type="button" data-act="delete">${esc(t('share.delete'))}</button>
      ${message ? `<p class="sheet-msg">${esc(message)}</p>` : ''}`;
  }

  sheet.addEventListener('click', async (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) {
      if (e.target === sheet) sheet.remove(); // 点遮罩关闭
      return;
    }
    if (act === 'close') sheet.remove();
    else if (act === 'pick') file.click();
    else if (act === 'clear') { me.avatar = ''; me.noAvatar = true; paintAvatar(); changed(); }
    else if (act === 'lb-reset') {
      const button = e.target.closest('button');
      button.disabled = true;
      const fresh = await leaderboardIdentity(lb);
      button.disabled = false;
      me.name = fresh.name;
      me.avatar = fresh.avatar;
      me.noAvatar = false;
      nameEl.value = me.name;
      paintAvatar();
      changed();
    }
    else if (act === 'upload') {
      if (busy) return;
      busy = true;
      await renderLink();
      let msg = '';
      try { await uploadShare(opts.raw, me); } catch (err) { msg = t(err?.code === 'limited' ? 'share.errLimit' : 'share.err'); }
      busy = false;
      await renderLink(msg);
    } else if (act === 'copy') {
      const input = linkEl.querySelector('input');
      try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand?.('copy'); }
      e.target.textContent = '✓ ' + t('share.copied');
    } else if (act === 'native') {
      const url = linkEl.querySelector('input').value;
      try { await navigator.share({ url, title: 'Fushi Wrapped' }); } catch { /* 取消 */ }
    } else if (act === 'delete') {
      const saved = await savedShare(opts.raw, me);
      let msg = t('share.deleted');
      if (saved) { try { await deleteShare(opts.raw, saved); } catch { msg = t('share.err'); } }
      await renderLink(msg);
    }
  });
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    file.value = '';
    if (!f) return;
    try { me.avatar = await avatarFromFile(f); me.noAvatar = false; } catch { return; }
    paintAvatar();
    changed();
  });
  let nameTimer = 0;
  nameEl.addEventListener('input', () => {
    me.name = nameEl.value.trim();
    clearTimeout(nameTimer);
    nameTimer = setTimeout(changed, 250);
  });
  paintAvatar();
  renderLink();
  return sheet;
}
