# Magnetic button

**Idea:** the button leans toward the pointer as it gets close, then springs back when the pointer leaves.
**Teaches:** `gsap.quickTo`, pointer math, elastic easing, `gsap.matchMedia`.
**Library category:** Buttons / Hover interactions

## Structure
- One link or button with `data-magnet`, and an inner `.btn-label` span.
- Styling comes from tokens only (`--color-*`, `--radius-pill`, `--space-*`).
- Tuning numbers (radius, strength, durations) live in one config object at the top of the script, not scattered in the code.

## Behavior
1. Measure the button's center. The "magnet zone" is the button plus a margin around it.
2. While the pointer is inside the zone, the button moves toward it by a fraction of the distance. The label moves a bit further than the button, which creates a small parallax.
3. When the pointer leaves, both return to 0 with an elastic ease.
4. Keyboard: focus shows the normal focus ring. Nothing moves on focus.
5. Touch and coarse pointers: effect disabled.
6. `prefers-reduced-motion`: effect disabled.

## Motion spec (starting values, tune by feel)
| Phase | Property | Duration | Ease |
| --- | --- | --- | --- |
| Follow | x, y via `quickTo` | 0.3 to 0.5s | `power3.out` |
| Label follow | x, y via `quickTo` | 0.4 to 0.6s | `power3.out` |
| Release | x, y to 0 | 0.8 to 1.2s | `elastic.out(1, 0.4)` |
- Button travel: roughly 20 to 40% of the pointer offset.
- Label travel: roughly 1.5x the button's.

## Gotchas to figure out
- Which element do you measure? If you transform the thing you measure, the numbers drift. Measure a wrapper, or cache the rect.
- The cached rect goes stale on resize and scroll. When do you refresh it?
- A fast pointer exit can skip `pointerleave`. What guarantees the release?
- Cleanup: no leaked listeners if the button is removed.

## Done when
- [ ] Three buttons on a page, each with its own state
- [ ] Smooth follow with no jitter, clean elastic release
- [ ] Disabled on touch and with reduced motion
- [ ] Config object at the top, no magic numbers in the logic
- [ ] No raw colors or sizes in CSS
- [ ] README has a one-line description and a GIF
