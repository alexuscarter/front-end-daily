# Page transition wipe

**Idea:** a panel sweeps across the screen, the page changes underneath, then the panel sweeps away.
**Teaches:** timelines, `onComplete`, intercepting navigation, `sessionStorage`, the `pageshow` event.
**Library category:** Page transitions

## Build it in two stages
**Stage A (do this first): multi-page static HTML.**
1. On an internal link click: stop the navigation, play the **cover** animation, then go to the URL when it finishes.
2. On the new page: the panel must already cover the screen before first paint (no flash), then play the **reveal** animation.
3. Pass the "we came from a transition" flag between pages with `sessionStorage`, and use a class on `<html>` set early in `<head>`.

**Stage B (stretch): single-page swap.** Fetch the next page, swap `<main>`, update history and title. Only attempt this after A works.

## Motion spec (starting values)
| Phase | What | Duration | Ease |
| --- | --- | --- | --- |
| Cover | panel moves in (`yPercent` or `clip-path`) | 0.6s | `power3.inOut` |
| Label | page name fades up inside the panel | 0.3s | `power3.out` |
| Reveal | panel moves out | 0.7s, small delay | `power3.inOut` |
| Page intro | headline and content rise, stagger 0.05 | 0.5s | `power3.out` |

## Rules for which clicks to intercept
Only same-origin links. Ignore:
- modified clicks (cmd, ctrl, shift)
- `target="_blank"` and `download`
- same-page hash links
- links to the current URL

If JS fails, links must still work normally.

## Accessibility
- The panel is `aria-hidden` and doesn't take focus.
- After arriving, focus lands sensibly (main heading or skip link target).
- `prefers-reduced-motion`: navigate immediately, optional quick fade.

## Gotchas to figure out
- **Back button:** browsers can restore a page from cache with the panel stuck on screen. Look up `pageshow` and `event.persisted`.
- Flash of content before the panel covers the new page.
- Double clicks on a link while the cover is playing.
- Where does the timeline get created so it can be reused?

## Done when
- [ ] 3 pages linked together, transition works in both directions
- [ ] No flash on arrival, back button works
- [ ] Modified clicks and external links behave normally
- [ ] Reduced-motion fallback
- [ ] Works with JS disabled (plain navigation)
