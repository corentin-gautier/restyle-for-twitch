---
id: doc-3
title: "Pages"
type: specification
---

Paths from `src/scss/`. "Public" pages open logged out (checkable in a headless browser); the others need a session.

## Shell, every page

| Part | Files |
| --- | --- |
| Top bar | `layout/_top-bar` |
| Sidebar | `layout/_sidebar`, `layout/_sidebar-collapsed` |
| Sign-up banner (logged out), cookie banner | `layout/_signup-banner`, `layout/_cookie-banner` |
| Menus, popovers, dialogs | `components/overlays/` |
| Filter and sort menus | `components/_filter-menus` |
| Floating panels (`data-rs-floating`) | `layout/_floating-panels`, `pages/channel/components/chat/_column` |

## Directory pages

| Page | Address | Access | Files |
| --- | --- | --- | --- |
| Home | `/` | Public | `pages/_home`, `components/_shelf`, `components/cards/` |
| Following | `/directory/following` | Logged in | `pages/following/` |
| Browse | `/directory`, `/directory/gaming` | Public | `pages/browse/` |
| All live, category | `/directory/all`, `/directory/category/<slug>` (+ videos, clips) | Public | `layout/_page-column`, `pages/_category`, `components/_filter-row` |
| Event, collection | `/directory/event/<slug>`, `/directory/collection/<slug>` | Public | `pages/_event`, `pages/_collection` |
| Search | `/search?term=<q>` | Public | `pages/_search` |
| Settings | `/settings/*` | Logged in | `pages/_settings` |
| Drops | `/drops/inventory`, `/campaigns`, `/social-badge` | Logged in | `pages/drops/`, `pages/_account` |
| Wallet, Subscriptions | `/wallet`, `/subscriptions` | Logged in | `pages/_account`, `pages/_wallet`, `pages/_subscriptions` |

## Channel pages

| Page | Address | Files |
| --- | --- | --- |
| Live channel | `/<channel>` | `pages/channel/`, `pages/channel/components/chat/` |
| Offline Home tab | `/<channel>` | `pages/channel/_home-hero`, `_home-tab` |
| About, Clips, Videos, Schedule tabs | `/<channel>/about` … | `pages/channel/_tabs-content`, `_videos-tab`, `_schedule-tab`, `_panels` |
| Video (VOD) | `/videos/<id>` | `pages/video/` |
| Clip | `/<channel>/clip/<slug>` | `pages/_clip` |
| Subscribe / Gift a Sub | buttons on a channel | `pages/channel/components/_subscribe-panel` |
| Team | `/team/<name>` | `pages/_team` |

## Shared components

Cards and grids (`components/cards/`), shelves and titles (`components/_shelf`, `_titles`), tags (`components/_tags`), empty states, loading spinner, overlays (streamer card, Turbo offer, Buy Bits, Prime offers, confirmations, clip viewer), chat parts (messages, highlights, cards, community list, notices, message field).

## Not styled

- Only `www.twitch.tv` and `clips.twitch.tv` are matched. Other subdomains (`dashboard`, `m`, `help`…) are separate sites.
- `exclude_matches`: `/p/*`, `/creatorcamp/*`.
- In-app pages with their own design (`/turbo`, `/downloads`, `/privacy`, `/bits`, `/subs`, `/redeem`, `/activate`…): the app reaches them without a page load, so `content.js` sets `data-rs="off"` (`STANDALONE` list, first path segment).
- A new page of that kind goes in `STANDALONE`; one served by another site in `exclude_matches`.
