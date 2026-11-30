# fushi.moe — conventions for AI agents

Site layout, build and verification live in README.md; this file is only the working rules (same content as CLAUDE.md).

## FAQ (`faq/`)

- **Every article ships in all 17 site languages**: the Simplified Chinese original `faq/<slug>.md`, English `faq/<slug>.en.md`
  (`lang: en`, written from the original), Traditional Chinese `faq/<slug>.zh-HK.md` (`lang: zh-HK`, generated from the Simplified
  original by `npm run faq:zh-hk` — **never edit it by hand**), and the other 14 `faq/<slug>.<lang>.md`
  (ja / ko / de / es / fr / it / nl / pt-BR / ru / tr / vi / th / id / ar, translated from English).
  Any missing language means not done; `tool/lang-routes.test.mjs` fails on a missing file, stale zh-HK output, or a link to the wrong language route.
- Keep `order` / `date` / `draft` identical across all versions; `category` is written in each language, and one Chinese group must
  always map to the same name in a given language (copy it from an existing article of that group; a new group needs a name in all 17).
- Internal links: `/faq/<slug>` → `/faq/<slug>.<lang>`; download / immersion pages use that language's route — `/download`, `/immersion`
  for English, `/<prefix>/download` otherwise (prefixes in `PREFIX`, `.vitepress/theme/lang-routes.mjs`, e.g. `/ja`, `/pt-br`).
- App UI names (settings, buttons) are copied from the Fushi repo's string table for that language, `fushi/lib/i18n/strings_<lang>.i18n.json`.
- Workflow: write Simplified → write English → translate the other 14 from English → run `npm run faq:zh-hk` → run the unit tests.
- When a factual change lands in the Chinese original (steps, setting names, platform support), mirror it in English and the other 14 and regenerate zh-HK; pure wording polish may touch only Simplified, but zh-HK is still regenerated.
- Frontmatter fields, "the title is the question", no H1 in the body — see README "常见问题" and the template comment in `faq/free.md`.
- Describe Fushi features from the [hajisensai/Fushi](https://github.com/hajisensai/Fushi) repo: the string table
  (`fushi/lib/i18n/strings_zh-CN.i18n.json`), `docs/specs`, `docs/bugs`. Copy setting names verbatim; do not guess.
- No instructions for obtaining pirated content; nothing about network proxies.

## Scope

- Touch pages outside the FAQ (home `public/index.html`, download, immersion) only when asked.
- Do not commit or push on your own; PRs are the user's call.

## Verification

- `node --test tool/lang-routes.test.mjs` must pass. After changing the shell / sidebar / styles, run `npm run docs:build` then
  `node tool/verify-faq.mjs` (point `FUSHI_BROWSER` at Edge if local Chrome does not expose a CDP port).
