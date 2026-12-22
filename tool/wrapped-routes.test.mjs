import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, NAMES, PREFIX, SITE, WRAPPED_PAGE, routeFor } from '../.vitepress/theme/lang-routes.mjs';
import { LANGS as PAGE_LANGS, matchTag, parsePath, prefixOf } from '../public/wrapped/js/i18n.js';
import { renderWrapped } from './build_wrapped_routes.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const dictOf = (code) => JSON.parse(read('public/wrapped/i18n/' + code + '.json'));
const holes = (s) => [...new Set(s.match(/\{\w+\}/g) || [])].sort();

test('年度总结页的语言与前缀和站点同一张表', () => {
  assert.deepEqual(PAGE_LANGS, LANGS.map((c) => [c, NAMES[c]]));
  for (const c of LANGS) assert.equal(prefixOf(c), PREFIX[c], c);
});

test('年度总结文案：17 种语言键齐全、占位符一致', () => {
  assert.deepEqual(readdirSync(join(ROOT, 'public/wrapped/i18n')).sort(), LANGS.map((c) => c + '.json').sort());
  const en = dictOf('en');
  for (const c of LANGS) {
    const d = dictOf(c);
    assert.deepEqual(Object.keys(d).sort(), Object.keys(en).sort(), c);
    for (const k of Object.keys(en)) {
      assert.deepEqual(holes(d[k]), holes(en[k]), c + ' ' + k + ' 的占位符');
      if (!/^hero\.title[24]$/.test(k)) assert.ok(d[k].trim(), c + ' ' + k + ' 为空');
    }
  }
});

test('脚本与页面用到的文案键都在字典里', () => {
  const en = dictOf('en');
  const src = ['app', 'story', 'share', 'card'].map((f) => read('public/wrapped/js/' + f + '.js')).join('\n') + read('public/wrapped/index.html');
  const used = [...src.matchAll(/\bt\('([\w.]+[\w])'|data-i18n(?:-label)?="([^"]+)"/g)].map((m) => m[1] || m[2]);
  assert.ok(used.length > 80);
  for (const k of used) assert.ok(k in en, k);
});

test('地址解析：语言前缀、镜像子路径、index.html', () => {
  assert.deepEqual(parsePath('/wrapped/'), { base: '', code: null });
  for (const c of LANGS) assert.deepEqual(parsePath(routeFor(c, WRAPPED_PAGE)), { base: '', code: c === 'en' ? null : c });
  assert.deepEqual(parsePath('/fushi.moe/zh-cn/wrapped/index.html'), { base: '/fushi.moe', code: 'zh-CN' });
  assert.deepEqual(parsePath('/fushi.moe/wrapped'), { base: '/fushi.moe', code: null });
  assert.equal(matchTag('zh-Hant-TW'), 'zh-HK');
  assert.equal(matchTag('zh'), 'zh-CN');
  assert.equal(matchTag('pt-PT'), 'pt-BR');
  assert.equal(matchTag('sv'), null);
});

test('每种语言烤出的页：语言、canonical、hreflang、资源路径、站内链接', () => {
  const template = read('public/wrapped/index.html');
  for (const c of LANGS) {
    const d = dictOf(c);
    const html = renderWrapped(template, d, c);
    assert.ok(html.includes('<html lang="' + c + '" dir="' + (c === 'ar' ? 'rtl' : 'ltr') + '">'), c);
    assert.ok(html.includes('<link rel="canonical" href="' + SITE + PREFIX[c] + '/wrapped/">'), c);
    assert.equal((html.match(/hreflang="/g) || []).length, LANGS.length + 1, c);
    assert.equal((html.match(/property="og:title"/g) || []).length, 1, c);
    assert.ok(html.includes((c === 'en' ? './' : '../../wrapped/') + 'js/app.js'), c);
    assert.ok(html.includes('href="' + PREFIX[c] + '/download"'), c);
    assert.ok(!/data-i18n="[^"]+"[^>]*><\/(?:h2|p|summary)>/.test(html), c + ' 有没填上的文案');
  }
});
