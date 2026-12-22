/*
 * 构建后把年度总结页烤成 17 种语言各一份：
 *   dist/wrapped/index.html（英文，默认路由）+ dist/<prefix>/wrapped/index.html（其余 16 种）。
 *
 * 源文件 public/wrapped/index.html 是简体中文页壳，VitePress 原样拷进 dist，这里当模板读一次。
 * 样式、脚本、字典只有 /wrapped/ 下那一份，各语言页都指过去（写相对路径，GitHub Pages 镜像的子路径下也对）。
 * 静态 HTML 里就是该语言的标题 / 描述 / og / hreflang，不跑 JS 的链接预览爬虫也看得到；
 * 浏览器里换语言由 public/wrapped/js/i18n.js 做。
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, PREFIX, RTL, WRAPPED_PAGE, htmlHead, localizeHref, seoHead } from '../.vitepress/theme/lang-routes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, '..', '.vitepress', 'dist');

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const once = (s, re, to, what) => {
  const n = (s.match(new RegExp(re.source, 'g')) || []).length;
  if (n !== 1) throw new Error('wrapped ' + what + ': expected exactly one match, got ' + n);
  return s.replace(re, to);
};

/**
 * @param {string} template public/wrapped/index.html 的内容
 * @param {Record<string, string>} dict public/wrapped/i18n/<code>.json
 * @param {string} code 目标语言
 * @returns {string}
 */
export function renderWrapped(template, dict, code) {
  const text = (key) => {
    if (typeof dict[key] !== 'string') throw new Error(code + ': wrapped dictionary lacks ' + key);
    return dict[key];
  };
  const title = text('meta.title');
  const description = text('hero.sub');
  let html = template;
  html = once(html, /<html lang="zh-CN">/, () => '<html lang="' + code + '" dir="' + (RTL[code] ? 'rtl' : 'ltr') + '">', 'html tag');
  html = once(html, /<title>[^<]*<\/title>/, () => '<title>' + esc(title) + '</title>\n' + htmlHead(seoHead(code, WRAPPED_PAGE, { title, description })), 'title');
  html = once(html, /<meta name="description" content="[^"]*">/, () => '<meta name="description" content="' + esc(description) + '">', 'description');
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*(?=<\/\2>)/g, (_, open, _tag, key) => open + esc(text(key)));
  html = html.replace(/<[a-z]+\b[^>]*\sdata-i18n-label="([^"]+)"[^>]*>/g, (tag, key) => (
    / aria-label="/.test(tag) ? tag.replace(/ aria-label="[^"]*"/, () => ' aria-label="' + esc(text(key)) + '"') : tag.replace(/>$/, () => ' aria-label="' + esc(text(key)) + '">')
  ));
  html = html.replace(/ href="([^"]*)" data-page="([^"]+)"/g, (_, _href, page) => ' href="' + localizeHref(page, code) + '" data-page="' + page + '"');
  if (PREFIX[code]) {
    html = html.replace(/ (href|src)="\.\.\/fushi-icon\.png"/g, ' $1="../../fushi-icon.png"')
      .replace(/ (href|src)="\.\/(wrapped\.css|js\/app\.js)"/g, ' $1="../../wrapped/$2"');
  }
  return html;
}

export function main() {
  const template = readFileSync(join(DIST, 'wrapped', 'index.html'), 'utf8');
  for (const code of LANGS) {
    const dict = JSON.parse(readFileSync(join(DIST, 'wrapped', 'i18n', code + '.json'), 'utf8'));
    const dir = join(DIST, PREFIX[code].slice(1), 'wrapped');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), renderWrapped(template, dict, code), 'utf8');
  }
  console.log('年度总结页语言路由：' + LANGS.length + ' 份');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
