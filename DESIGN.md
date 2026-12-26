---
name: Fadhlil Naufal Mahardian Portfolio
description: A telco product person's portfolio built from the SIM card.
colors:
  marigold: "#ffb700"
  vermilion: "#ff5226"
  cobalt: "#1e35e8"
  cobalt-deep: "#1424a8"
  pink: "#ff9cc4"
  rose: "#ffc9dd"
  maroon-ink: "#33060f"
  maroon-ink-lift: "#4b1020"
  white: "#ffffff"
typography:
  poster-name:
    fontFamily: "Anybody, sans-serif"
    fontSize: "24vw"
    fontWeight: 900
    lineHeight: 0.74
    fontVariation: "'wdth' 110"
  closing:
    fontFamily: "Anybody, 'Rethink Sans', sans-serif"
    fontSize: "clamp(2.7rem, 7vw, 6rem)"
    fontWeight: 900
    lineHeight: 1.07
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Anybody, 'Rethink Sans', sans-serif"
    fontSize: "clamp(2.2rem, 5.1vw, 5rem)"
    fontWeight: 850
    lineHeight: 1.08
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  claim:
    fontFamily: "Anybody, 'Rethink Sans', sans-serif"
    fontSize: "clamp(1.9rem, 2.9vw, 3.1rem)"
    fontWeight: 850
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 105"
  row-title:
    fontFamily: "Anybody, 'Rethink Sans', sans-serif"
    fontSize: "clamp(1.55rem, 3vw, 2.9rem)"
    fontWeight: 850
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 100"
  sim-title:
    fontFamily: "Anybody, 'Rethink Sans', sans-serif"
    fontSize: "clamp(1.3rem, 1.75vw, 1.75rem)"
    fontWeight: 850
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  entry-title:
    fontFamily: "'Rethink Sans', sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "'Rethink Sans', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.55
  meta:
    fontFamily: "'Rethink Sans', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.55
rounded:
  image: "1rem"
  sim: "1.1rem"
  figure: "1.4rem"
  card: "1.6rem"
  pill: "99px"
spacing:
  gutter: "1.25rem"
  notch: "clamp(2.75rem, 7vw, 7rem)"
  gap: "clamp(1.75rem, 4.5vw, 5rem)"
  sim-gap: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.maroon-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.5rem"
    height: "3.3rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.white}"
  button-quiet:
    textColor: "{colors.maroon-ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.5rem"
    height: "3.3rem"
  button-quiet-hover:
    backgroundColor: "{colors.maroon-ink}"
    textColor: "{colors.marigold}"
  nav-pill:
    backgroundColor: "{colors.maroon-ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.3rem"
  nav-pill-current:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.maroon-ink}"
  segment-pressed:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.maroon-ink}"
    size: "2.8rem"
  sim-tile:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.maroon-ink}"
    rounded: "{rounded.sim}"
    padding: "1.3rem 1.3rem 1.4rem"
  hero-card:
    backgroundColor: "{colors.cobalt}"
    rounded: "{rounded.card}"
---

# Design System: Fadhlil Naufal Mahardian Portfolio

## Overview

**Creative North Star: "The SIM Starter Pack"**

The portfolio of a telco product person is built from the telco product itself. Every section is a full field of saturated colour, cut at one corner like a SIM and slid over the one before it. The gold contact chip marks the things that are products.

The page is loud in colour and letter width and plain in everything else. Type is either enormous or simply readable, surfaces are flat, and text stays in one dark maroon or in white. It refuses the white template page.

**Key Characteristics:**
- Full-bleed fields of marigold, cobalt, pink, maroon, vermilion and rose.
- One clipped corner, repeated from full panels down to list bullets.
- Anybody at heavy weight and wide width, Rethink Sans for reading.
- Flat surfaces; depth comes from overlap and real 3D on the hero card.
- Movement you can cause: tilt, flip, widening letters, a runnable K-Means plot.

## Colors

Printed-packaging colour at full strength, held together by one maroon ink.

### Primary
- **Marigold** (#ffb700): the page and hero field, the builds panel, the current nav item, the closing headline on cobalt.
- **Cobalt** (#1e35e8): the hero SIM card, the Telkomsel and contact panels, the primary button's hover, and the overscroll colour behind the page.

### Secondary
- **Vermilion** (#ff5226): the giant hero name, the inWarkop panel, one SIM tile.
- **Pink** (#ff9cc4): the CloudMAX panel, the hero card's band, pressed controls, headlines on maroon.

### Tertiary
- **Rose** (#ffc9dd): the experience panel and body text on maroon.
- **Deep Cobalt** (#1424a8): the unfilled release rail on cobalt.

### Neutral
- **Maroon Ink** (#33060f): text on every light field, buttons, floating controls, rules, the thesis panel and the back of the card.
- **Lifted Maroon** (#4b1020): hover inside maroon controls.
- **White** (#ffffff): text on cobalt and on maroon controls, and one SIM tile. Never a page field.

Charts sit on maroon and draw data in marigold, vermilion, white, pink and a periwinkle (#8d9bff) used only as the fourth cluster; grid and idle marks are muted maroon-pinks (#6d2a3b, #9c5a6d).

### Named Rules
**The Drenched Field Rule.** Each section owns one full-bleed colour, and neighbouring sections never share it.

**The One Ink Rule.** Text is Maroon Ink on marigold, pink, rose and vermilion. White is for cobalt and maroon only; on vermilion it reaches just 3.2:1.

## Typography

**Display Font:** Anybody, variable in weight and width (with Rethink Sans, sans-serif)
**Body Font:** Rethink Sans (with sans-serif)

Both are self-hosted variable fonts. Width is the expressive axis: Anybody runs from 50 to 150, and changes in width carry emphasis and motion.

### Hierarchy
- **Poster name** (900, 24vw, 0.74): the hero name only. Decorative, hidden from assistive technology, and scaled to span the viewport.
- **Closing** (900, up to 6rem, 1.07): the contact headline.
- **Headline** (850, up to 5rem, 1.08): panel titles; capped at 4.2rem in two-column panels.
- **Claim** (850, up to 3.1rem, 1.02): the h1.
- **Row title** (850, up to 2.9rem, 1.05): project rows. **SIM title** (850, up to 1.75rem, 1.02): product tiles.
- **Entry title** (800, 1.35rem, 1.2): jobs and facts, in Rethink Sans.
- **Body** (500, 1.0625rem, 1.55): running text, at most 38rem wide.
- **Meta** (700, 1.0625rem): role and dates in sentence case, below the headline.

### Named Rules
**The Width Is The Voice Rule.** Emphasise with Anybody's width axis before adding another weight, size or face.

## Layout

Content sits in a centred column up to 82rem wide with 1.25rem gutters. Panels are at least one viewport tall, pull up over the previous one by the notch, and stick so the next slides over them. A panel taller than the viewport sticks only after its last line is visible.

The hero is three columns: claim at lower left, card in the centre, intro and actions at lower right, with the name behind. Panels use a split header (1.25fr 1fr) over full-width evidence, or a text and figure pair (1fr 1.25fr). SIM tiles run four across in unequal widths.

At 1000px pairs collapse to one column and tiles go two across. At 640px everything is single column, the release rail turns vertical, and the nav pill moves to the bottom of the screen above the safe area. At 360px nav and chart text adjust again.

## Elevation & Depth

There are no shadows. Depth comes from panels overlapping, from colour against colour, and from true 3D on the hero card (1400px perspective, with chip at 24px, portrait at 46px and band at 80px).

### Named Rules
**The No Shadow Rule.** Separate layers by overlap, colour or the SIM cut, never by a drop shadow.

## Shapes

The signature is a rectangle with its top-right corner cut at 45 degrees. The cut is the fluid notch on panels and the wide screenshot, 4.5rem on the K-Means figure and 3.2rem on tiles; list bullets are tiny SIMs. On the back of the hero card the cut moves to the left, as it would on a real card. The other corners of contained pieces are rounded (1.1rem to 1.6rem); full panels are square.

Interactive controls are full pills or circles. Lists are separated by 2px maroon rules.

### Named Rules
**The One Cut Corner Rule.** Cut one corner, always top-right as seen from the front. Do not cut others or use it on controls.

## Components

### Buttons
Solid, rounded and heavy, set in Anybody 800.
- **Primary:** Maroon Ink fill, white text, 3.3rem tall. Turns Cobalt on hover.
- **Quiet:** transparent with a 2px maroon border. Fills with maroon and marigold text on hover.
- **On maroon:** marigold fill with maroon text, 2.8rem tall. Turns white on hover.
- **States:** press scales to 0.97; focus is a 3px outline in the current text colour, offset 4px.

### Navigation
A floating Maroon Ink pill, centred at the top on wide screens and at the bottom on phones. Hovered and current items fill marigold. The EN/ID switch is a matching pill at top right whose pressed option fills pink.

### SIM Tile
A coloured card with the cut corner, the gold chip at top, and title and text at the bottom. Rises 0.6rem on hover. Used for shipped products.

### Hero SIM Card (signature)
A cobalt card tilted by 7 degrees, with a cut-out portrait and a slanted pink band breaking past its edges. It follows the pointer and flips over 1s to a maroon back with contact details. A visible button does the flip, and the hidden side is inert.

### Release Rail
Six stages on a Deep Cobalt line that fills with marigold when it comes into view.

### Segment Controls
Circular 2.8rem buttons with a pink border; the pressed one fills pink.

### Project Row
A ruled row of title, description and tools. Linked rows invert to maroon with marigold text on hover, and the title widens from 100 to 125.

### Motion
Movement uses one ease-out curve (cubic-bezier(.16,1,.3,1)); colour changes take 0.25s to 0.3s. Reduced motion removes transitions, tilt, the entry flip and stepped clustering.

## Do's and Don'ts

### Do:
- **Do** give each new section its own full-bleed field and the notch cut (clamp(2.75rem, 7vw, 7rem)).
- **Do** keep text Maroon Ink (#33060f) on light fields and white on cobalt.
- **Do** reserve the gold chip for the hero card and shipped telco products.
- **Do** keep touch targets at least 2.8rem and pair every pointer effect with a plain control or a still state.
- **Do** allow for Indonesian copy in every layout; it often runs longer than English.

### Don't:
- **Don't** use white (#ffffff) as a page or section field.
- **Don't** add drop shadows, gradients or translucent panels.
- **Don't** set white text on Vermilion (#ff5226), or small text in marigold on cobalt (4.4:1).
- **Don't** use vermilion on marigold for anything that must be read; at 1.9:1 it is for the decorative name only.
- **Don't** introduce a third typeface.

## Image provenance

- `portrait-cut.webp`: the owner's own photo from the previous site, background removed.
- `inwarkop.webp`: documentation board from the `C241-PR542` repository.
- `og.png`: screenshot of this site's hero.
