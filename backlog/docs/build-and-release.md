---
id: doc-6
title: "Build and release"
type: guide
---

Commands and store secrets: the README ("Development", "Releasing").

## Build

| Command | Does |
| --- | --- |
| `npm install` | Sass and standard-version |
| `npm run build` | Compiles `src/restyle.css` (compressed) |
| `npm run watch` | Rebuilds on save |
| `npm run package` | Both store zips |
| `./scripts/package.sh [firefox]` | One zip in `dist/` |
| `npm run release` | Version bump, changelog, tag (standard-version) |

Load the folder unpacked (`chrome://extensions`, Developer mode). Unpacked, `dev-reload.js` reloads the extension and open Twitch tabs when the CSS or a JS file changes: with `watch` running, saving a Sass file is enough.

## Packages

- Store packages leave the live reload out and compile the sheet minified.
- Chrome: `dist/restyle-<version>.zip`.
- Firefox: `-firefox.zip`, manifest derived from `manifest.json` with the gecko add-on id and the data collection statement.

## Release

1. `npm run release`, push the tag.
2. `release.yml` on the `v*` tag builds both zips, publishes a GitHub release with fixed names (`restyle-for-twitch.zip`, `restyle-for-twitch-firefox.zip`, so `releases/latest/download/…` always points to the newest).
3. Submits to each store: Chrome Web Store API v2, `web-ext sign --channel listed` for Firefox. Firefox also gets the source, since the sheet is compiled.
4. A store whose secrets are missing is skipped. To resubmit without a new tag, run the "Release" workflow by hand and pick the store.

## Versions

`npm run release` bumps `package.json`, `package-lock.json` and `manifest.json` (`.versionrc.json`). `CHANGELOG.md` is generated from Conventional Commits: sections Features, Fixes, Performance, Documentation, Build and release; `chore`, `refactor`, `style`, `test` hidden.
