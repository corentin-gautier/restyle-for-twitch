---
id: doc-7
title: "Website"
type: guide
---

The project site, `docs/index.html`, published by GitHub Pages at `https://corentingautier.dev/restyle-for-twitch/`. One hand-written page, no build: edit the file and push.

## Styling

- Built on the shared design system of corentingautier.dev: the page links `https://corentingautier.dev/design-system/ds.css`, then its own `<style>`, and loads `lines.js` for the line drawings (the signs before the feature titles, the rules between sections). The system's rules and components are documented in the portfolio repository (`backlog/docs/design-system.md`).
- Dark only (`color-scheme: dark`, `theme-color #111110`), system fonts, no other dependency.
- Layout: the system's 12-column `[grid]` (utilities are attributes: `[grid]`, `[section]`, `[tag]`, `[muted]`…), a `.sec-head` per section, secondary content on the column 7 axis (`.rows` for the features and the FAQ, `.split` for the settings and the install steps), section titles in the serif (`.section-title`), keywords as `.chips`.
- The inline `<style>` holds only what is specific to this site: the hero, the before/after slider (`.compare`), the Ko-fi band (`.support`), the feature index, the settings table, the install steps and the note. Use the system's tokens (`--fg`, `--muted`, `--line`, `--accent`, `--t-*`), never raw colours.

## Before/after slider

`[data-compare]`: a range input laid over two screenshots sets `--pos`, which clips the "before" image; the page buttons swap the pair (`<page>-before.webp`, `<page>-after.webp`, 1700 × 956).

## Checking locally

The design system is served from corentingautier.dev; to test against a local copy, route `https://corentingautier.dev/design-system/*` to the portfolio's `design-system/` folder (Playwright `page.route`).
