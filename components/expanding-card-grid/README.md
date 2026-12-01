# Expanding card grid (Flip)

**Idea:** click a card and it grows into a large detail view in place. The other cards fade away. Close it and it shrinks back to its exact spot.
**Teaches:** GSAP Flip (`getState`, `from`), focus management, `inert`.
**Library category:** Sections and layouts / Gallery

## Structure
- A grid of cards, each a `<button>` (or a card containing one) with `aria-expanded`.
- Open state is a class (`.is-open`) that changes the card's layout in CSS, for example spanning the whole grid or moving to a fixed overlay area.
- A close button inside the open card.

## The Flip recipe (in order)
1. **Capture** the state of the clicked card and the others: `Flip.getState(...)`.
2. **Change the DOM or class** so the final layout exists for real.
3. **Animate** from the captured state: `Flip.from(state, { ... })`.
4. Other cards fade out in parallel, then the detail content fades up with a short stagger.
5. Closing is the same recipe backwards.

## Motion spec (starting values)
| Phase | Duration | Ease |
| --- | --- | --- |
| Card expand (Flip) | 0.6 to 0.8s | `power3.inOut` |
| Other cards fade | 0.3s | `power2.out` |
| Detail content in | 0.4s, stagger 0.05 | `power3.out` |
| Close | slightly faster than open | `power3.inOut` |

## Accessibility
- On open: set `aria-expanded="true"`, move focus to the close button or the detail heading.
- Escape closes. Focus returns to the card that opened it.
- The rest of the page is `inert` while open. Page scroll is locked.
- `prefers-reduced-motion`: skip Flip, toggle state with a quick fade.

## Gotchas to figure out
- `getState` must run **before** the class change. Why?
- Text and images squash during the scale. Look at Flip's options for handling that, and at `object-fit` on the images.
- Rapid double clicks: what happens to a tween that's still running?
- Stacking: what needs `z-index` while the card is in flight?
- Resize while a card is open.

## Done when
- [ ] Six or more cards, any can open
- [ ] Open and close both animate to and from the exact original position
- [ ] Escape, focus return and `inert` all work
- [ ] No jump or flash at the end of either animation
- [ ] Works at 375 and 1280
- [ ] Reduced-motion fallback
