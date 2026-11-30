# Themes

Three saved design systems, built from the reference shots. Every theme sets the
same variable names, so switching is one line.

| Theme | File | Feel | Font |
| --- | --- | --- | --- |
| D. Sage bento | `tokens.sage.css` | Calm, premium, rounded | Inter Tight |
| E. Mono and lime | `tokens.lime.css` | Clean SaaS, one signal color | Hanken Grotesk |
| F. Color blocks | `tokens.blocks.css` | Loud, flat, big numerals | Instrument Sans |

## How to use one

```html
<link rel="stylesheet" href="themes/tokens.base.css">
<link rel="stylesheet" href="themes/tokens.sage.css"> <!-- or .lime / .blocks -->
```

Sage is the default (`:root`). To use another theme, link its file and set
`<html data-theme="lime">` or `<html data-theme="blocks">`. Load all three files
and change `data-theme` in JS to switch live.

## Google Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Hanken+Grotesk:wght@400;500&family=Instrument+Sans:wght@400;500&display=swap">
```

## Palettes

| Token | Sage | Lime | Blocks |
| --- | --- | --- | --- |
| canvas | #ECEBE6 | #E9EBEE | #151515 |
| surface | #FFFFFF | #FFFFFF | #E8ECFA |
| ink | #10281C | #0B0B0B | #FFFFFF |
| ink-muted | #5B6B60 | #6B7078 | #A8A8A8 |
| accent | #D6E6C4 | #D4F000 | #2F5BEA |
| accent-2 | | #9DB4F8 | #FF5A2B |
| accent-3 | | | #FFE02E |

## Shared rules

- Cards are 20 to 28px radius, chips and buttons are pills.
- Big numbers at weight 500 with tight tracking.
- No shadows. Depth comes from flat color tiles.
- One primary button per view.
- Focus ring: 2px solid `--color-focus`, 2px offset.
