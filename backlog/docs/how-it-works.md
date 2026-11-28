---
id: doc-4
title: "How it works"
type: specification
---

## Files

| Path | Role |
| --- | --- |
| `manifest.json` | MV3; content script on `www.twitch.tv` and `clips.twitch.tv` at `document_start`; permission `storage` |
| `src/scss/` | Stylesheet source; `restyle.scss` lists the partials in cascade order |
| `src/restyle.css` | Compiled output, the only stylesheet loaded. Never edited, not in the repository |
| `src/content.js` | Settings and page marks on `<html>` and elements |
| `popup/` | Settings popup, plus a development-only viewer for captured markup |
| `_locales/` | Popup texts, one folder per language, same keys as `en` |
| `src/dev-reload.js` | Live reload, unpacked installs only |
| `scripts/package.sh` | Store zips |
| `scripts/check-selectors.mjs` | Selector shape check |
| `docs/` | GitHub Pages site, see [Website](/documentation/7/website) |
| `.github/workflows/release.yml` | Release on a `v*` tag |
| `promo/` | GIFs, stills, post drafts; local only, not packaged |

## Stylesheet layout

| Folder | Holds |
| --- | --- |
| `base/` | Tokens (`_tokens`), theme, keyframes |
| `tools/` | Guard mixin, shared mixins |
| `layout/` | Top bar, sidebar, page column, floating panels, banners |
| `components/` | Shared parts: cards, tabs, menus, overlays, player popups |
| `pages/` | One file per page or tab; a page's folder holds the components only it uses (chat under `pages/channel/components/`) |

Every rule is scoped under `html:not([data-rs="off"])`, so "Enable on Twitch" off switches the whole sheet off.

## content.js

The stylesheet reads attributes instead of working things out with costly selectors.

| Sets | What |
| --- | --- |
| Settings on `<html>` | Attributes and variables, e.g. `data-rs-round`, `data-rs-floating`, `data-rs-carousel`, `data-rs-stories`, `data-rs-no-extensions` |
| Page state on `<html>` | `data-rs-nav`, `data-rs-channel`, `data-rs-info`, `data-rs-following`, `data-rs-has` |
| Card grids | Kind, card count, content: `data-rs-tower`, `data-rs-count`, `data-rs-games` |
| `data-rs-hook` | Tokens on elements only a costly selector could find (`HOOKS`: a container, then selectors) |
| Channel colours | Palette derived from the inline background of `.channel-root`, adjusted for readability |

It also pauses the hidden home carousel's video, stops the hover events that start video previews, and with "Click to pause" presses the play button when a click on a live stream changed nothing.

## Development capture

Unpacked builds watch channel pages for a poll, a Shared Chat announcement and a channel promotion, save the element's outer HTML to local storage and show a notice. The popup copies or clears captures. Disabled in store packages; stays on the device.
