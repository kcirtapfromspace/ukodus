# Ukodus showcase review

Compared the first December 4 Ukodus preview with Rex on desktop and at phone width. These are observations about what the pages show. Conversion and download attribution would need separate measurement.

| What Rex does well | What worked in Ukodus | Where the previous preview missed |
| --- | --- | --- |
| The hero connects a desktop session and its iPhone counterpart. The same work is recognizable on both screens. | Visitors can recognize the center square from the film and work through the same deduction themselves. | The handset tilted and the paper and pencil moved into place. The board inside the handset was a still image. |
| The session picker holds its surrounding window steady. The selection moves, the filter changes, and the results update in place. | Our native hint and pencil marks have equally clear before-and-after states. | A second panel repeated the phone UI at a scale that was still small on mobile. Its header, caption, and the paragraph below described the same move. |
| Individual demonstrations appear as you scroll. The page also serves different compositions for wide and narrow viewports. | Our chapters support pause, seeking, reduced motion and a still image. | Three features shared one tab panel. Sharing a puzzle and finishing a game were absent. The desktop and mobile views used the same two-up film. |

[Superlogical’s Rex showcase](https://www.superlogical.com/rex)

## First revision

- The opening phone plays one native hint through placement. Its screen, status bar, and device outline come from the iPhone 17 simulator and its matching DeviceKit artwork.
- Six chapters are individually visible and directly linkable. The hint follows the selected cell into the native explanation. Pencil marks and undo keep the camera on the same square. The slider, sharing sheet, and finish screen each get their own shot.
- The complete portrait recording preserves all controls for anyone who wants the wider context. The feature crops give the changing control more space on a small screen.
- The iPad gallery uses the same selected board in native landscape. Toggling appearance keeps the board and keypad in place. The interactive browser deduction remains a separate exercise.

## What the first revision still missed

**The opening hint is small at phone width.** The full handset establishes what the app looks like. The first close-up makes the explanation legible, one scroll later. A useful next edit would cut from the full board to the native hint at the instant it opens, then back to the square for placement. The five supporting chapters currently begin when a visitor presses Play.

**Camera import deserves an on-device recording.** Film a printed puzzle entering the camera view, let Ukodus recognize the grid, then show the player confirming the cells before play. That would demonstrate a capability people cannot infer from a Sudoku board. The current tour covers QR sharing. Camera recognition and a handoff to a second physical device still need their own footage.

## Current product page

The opening now uses three recordings in one stationary iPhone. Choosing Hint, Notes, or Undo replaces the capture inside the same device silhouette. A narrow crop of the amber glass artwork leaves room for both the title and the handset at phone width.

The six-feature player gives each action the same viewing area. Its index shows which recording is playing and how far it has progressed. The chapter address follows manual selection. On browsers with scripting disabled, all six films can be read and played down the page.

The Photos demonstration compares the input grid with the same puzzle in Ukodus. The divider can be dragged or adjusted with the keyboard. A separate native film shows the last digit correction, validation, and the board opening. The source is a clean, saved puzzle image. A physical camera scan in uneven light and a QR handoff between devices still need their own footage.

### Opening artwork

The built-in ImageGen tool made the background plate. The [wide composition](../frontend/static/assets/ios-native/glass-studio.webp) and [phone crop](../frontend/static/assets/ios-native/glass-mobile.webp) contain the glass and light. The device and every app interaction come from native capture.

<details>
<summary>Background generation prompt</summary>

Wide landscape 3:2 fine-art product campaign background photograph, no product or lettering, strictly a background plate for an editorial Sudoku app website. Studio macro photograph of an oversized sculptural array of translucent cast-glass square tiles, three rows three columns, on a smooth rich apricot / burnt mandarin surface. The tile sculpture slips diagonally out of the frame at far right and lower right. The rightmost tiles are peach, fiery amber and dark transparent cherry; a few clear refractive edges catch a very fine icy lilac light. Optically correct glass refraction and caustics, saturated directional sunshine from top right casts elongated graphic beams, understated grain and real material imperfections, confident modern industrial-design editorial, image has depth and cinematic warmth. The left 45 percent of the frame is largely quiet, simple shaded velvety near-black plum fading into crimson glow at center; the central-right area around 65 percent width has warm uncluttered light for placing a separate existing upright device over the image. One striking composition, some tiles are very large and cropped by the right edge, deep inky shadows and warm highlights, broad planes of color. No words, numbers, symbols, text, phones, electronics, monitors, devices, hands, UI, or dummy objects. Do not add any device: this is solely a photographic glass sculpture.

</details>
