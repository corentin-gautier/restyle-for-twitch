---
id: doc-2
title: "What it changes"
type: specification
---

A stylesheet over twitch.tv. It does not add features or change how Twitch works. Unofficial, not affiliated with Twitch.

## Areas

| Area | Change |
| --- | --- |
| Sidebar | Smaller rows, small-caps headers, viewer counts right-aligned; no hover cards, no "For You" header; stories hidden by default |
| Top bar | More room, pill search field, dimmed icons |
| Home, Following, Browse | No autoplaying carousel by default; large shelf titles, rounded thumbnails, streamer name first; tags as accent chips; hover dims the other cards; no animated previews on video cards |
| Channel | Rounded inset player, centred column for stream info and panels |
| Team | No full-page photo or white sheet; header panel, player with info under it, members on the right |
| Chat | Muted messages, full contrast on hover, top fade, no leaderboard; popups share one framed style |
| Menus, dialogs | Flat surfaces with a border, dimmed backdrop |
| Themes | Eight colour pairs, or the channel's colours |

Creator Dashboard (`dashboard.twitch.tv`) is untouched.

## Settings (popup)

Apply at once, no reload.

| Setting | Default |
| --- | --- |
| Enable on Twitch | On |
| Spacing: compact, airy, very airy | |
| Corners: square, soft, round | Soft |
| Floating panels | |
| Themes (8 pairs), Accent colour, Background colour | Background follows Twitch's theme after reset |
| Plain chat (no badges, usernames in text colour) | |
| Channel colours (accent and tinted background from the channel, kept readable; grey or no colour → user settings) | |
| Home carousel | Off (hidden, video paused) |
| Stories | Off |
| Player extensions | On |
| Click to pause (live stream) | Off |

## Languages

Popup follows the browser: English, French, Spanish, Portuguese (BR, PT), German, Italian, Dutch, Polish, Turkish, Russian, Japanese, Korean, Chinese (simplified, traditional). Others get English. Texts in `_locales/`.

## Privacy

Runs only on `twitch.tv`. Collects and sends nothing. One permission: `storage`, for the settings.

## Known limits

- Twitch's markup has few stable hooks and changes without notice: an update can break part of the restyle.
- Some rules match English labels (`aria-label`): details may be missing in other languages.
- Not covered yet: see the To decide tasks on this board. The chat settings popover overhangs the chat's left edge (positioned by Twitch's script; left as is).

## Browsers

Chrome 120+ (and Chromium browsers of that generation), Firefox 140+.
