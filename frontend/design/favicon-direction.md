# Logo: Hard no

The logo is the rubber stamp Karen uses on every letter, reduced to one word: **NO** inside a ruled box, tilted like a stamp that was pressed in a hurry. It uses the same vermilion ink as the "SORRY, NOT HIRED" stamp at the bottom of each letter, so the logo and the app's best moment are the same object.

## Construction

- **Letters:** Archivo at width 75 and weight 900, converted to outlines. The SVGs need no web font.
- **Small sizes** (favicon, site header): one 5.5-unit border, letters 21 units tall, tilted 7°. This is the version that stays readable at 16px.
- **Large sizes** (home-screen icon, social card): a heavy outer rule and a thin inner rule, letters 14 units tall, tilted 9°, matching the letter stamp. The home-screen icon adds the same rough-ink texture as the letter stamp and sits on letter paper (`#fbf8f1`).
- **Ink:** `#c4352a` on paper, `#d6402f` for the transparent favicon so it holds on light and dark tab bars, and `#e2513f` (`--brand`) on the green desk.

## Files

| Use | File |
|---|---|
| Browser tab | `../public/favicon.svg`, `../public/favicon.ico` (16, 32, 48) |
| Home screen | `../public/apple-touch-icon.png` (180) |
| Site header | `BrandMark` in `../src/components/SiteChrome.tsx` (the small version, cropped to the stamp) |
| Social card | `../public/og-image.png` |
| Master, large version | `logo-options/hard-no.svg` |

## Decision

**Hard no** replaced the earlier raised-brow speech bubble on an orange tile. The bubble read as a generic chat-app icon, and its orange did not belong to the navy and vermilion of Acme's stationery.

The comparison sheet is `logo-options.png`. The two directions that were not chosen are also in `logo-options/`:

1. **Stamped letter** (`stamped-letter.svg`): a sheet of letterhead with the stamp across it. Clear, but it reads like a stock document icon.
2. **no.** (`no-monogram.svg`): a lowercase monogram in the wordmark's typeface on a navy square. Minimal, but it needs a tile to work as a favicon.

The retired speech-bubble candidates are kept in `favicon-options/` and `favicon-options.png` for reference.
