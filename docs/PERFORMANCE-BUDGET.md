# Portfolio performance budget

The portfolio must feel instant on a mid-range phone on Indian mobile data.
This budget keeps new sections honest: if a change breaks the budget, the
change gets lighter, not the budget bigger.

## Budget

- First meaningful content visible without waiting for heavy media.
- Images sized for the slot they fill; no full-resolution photo in a card.
- Videos load on intent (poster first, play on tap) unless the section is
  explicitly a film section.
- No new library for something a few lines of plain code can do.
- Fonts limited to the families already in use; new weights need a reason.

## Checks before publishing a change

1. Open the page on a real phone, not only a desktop browser resized.
2. Throttle the connection once and confirm text arrives before decoration.
3. Scroll the full page and watch for layout jumps as media loads.
4. Confirm every image has a useful alt text and a sensible aspect ratio.
5. Re-check that links, the sitemap and social preview tags still match the
   page after the change.

## When something is slow

Measure first, then fix the heaviest item: usually an oversized image, an
autoplaying video, or a script that blocks first paint. Record what was
changed in the commit message so the next slowdown is easier to trace.
