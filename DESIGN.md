---
name: Fadhlil Naufal Mahardian Portfolio
description: A plain product-manager portfolio where each case carries its evidence.
colors:
  paper: "#ffffff"
  ink: "#16191f"
  soft: "#535966"
  line: "#d9dde4"
  control-line: "#858d9b"
  field: "#dde3eb"
  wash: "#f3f5f8"
  maroon: "#7c1f2b"
  maroon-deep: "#5f1520"
  on-maroon: "#ffffff"
  on-maroon-soft: "#f0d3d6"
  data-blue: "#2c6a94"
  data-ochre: "#c07f12"
  data-green: "#3b7a5c"
typography:
  display:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "clamp(2.6rem, 5.2vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  case-title:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "clamp(1.55rem, 2.5vw, 2.1rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  base: "6px"
spacing:
  gap: "clamp(1.5rem, 4vw, 4rem)"
  section: "clamp(4rem, 8vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.on-maroon}"
    rounded: "{rounded.base}"
    padding: "0.6rem 1.4rem"
    height: "3.1rem"
  button-primary-hover:
    backgroundColor: "{colors.maroon-deep}"
  button-quiet:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.6rem 1.4rem"
    height: "3.1rem"
  button-quiet-hover:
    backgroundColor: "{colors.wash}"
  segment:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.base}"
    size: "2.75rem"
  segment-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  figure-panel:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.base}"
    padding: "clamp(1rem, 2vw, 1.6rem)"
---

# Design System: Fadhlil Naufal Mahardian Portfolio

## Overview

**Creative North Star: "The Straight Case File"**

The site takes the familiar shape of a product-manager portfolio, by the user's choice, and earns attention through what each case holds: a release track, a runnable K-Means plot, a training curve, real app screens. The page stays white and quiet so the evidence is the most detailed thing on it.

One maroon, taken from the blazer in the portrait, marks what can be acted on and what is Fadhlil's own thread through the work. Everything else is ink, cool grey and hairlines.

**Key Characteristics:**
- White page, cool grey-blue fields, one maroon.
- One variable sans at every level.
- Hairline rows instead of cards.
- Flat surfaces with 6px corners.
- Evidence figures drawn in the site's own colors and type.

## Colors

A cool neutral page with a single warm, dark accent.

### Primary
- **Blazer Maroon** (#7c1f2b): primary button, links, release track, list dashes, selection, the full-width contact close and the lead data series.
- **Pressed Maroon** (#5f1520): primary button hover only.

### Neutral
- **Paper** (#ffffff): page, header bar and unselected segment buttons.
- **Ink** (#16191f): text, and the fill of any selected toggle.
- **Soft Slate** (#535966): dates, roles, descriptions, captions and resting navigation.
- **Hairline** (#d9dde4): row dividers, header edge, image borders.
- **Control Line** (#858d9b): border of quiet and segment buttons.
- **Portrait Field** (#dde3eb): the ground behind the portrait.
- **Wash** (#f3f5f8): figure panels, the experience section and quiet hover fills.
- **Blush** (#f0d3d6): secondary text and button border on maroon.

### Data
- **Survey Blue** (#2c6a94), **Ochre** (#c07f12), **Field Green** (#3b7a5c): series two, three and four, after maroon. Blue is also the focus ring.

### Named Rules
**The One Blazer Rule.** Maroon is the only brand accent. Blue, ochre and green belong to data; blue alone also serves focus.

**The Ink Selects Rule.** A selected toggle fills with ink, never maroon, so state and action stay distinct.

## Typography

**Display and Body Font:** Schibsted Grotesk (fallback sans-serif), self-hosted as one variable file, weights 400 to 900. Hierarchy comes from size, weight and tightening tracking.

### Hierarchy
- **Display** (700, clamp(2.6rem, 5.2vw, 4.5rem), 1.02): the hero claim. The contact heading runs just under it (from 2.4rem, line-height 1.04).
- **Headline** (700, clamp(2rem, 3.6vw, 3rem), 1.1): section headings.
- **Case title** (650, clamp(1.55rem, 2.5vw, 2.1rem), 1.15): each case study.
- **Title** (650, 1.2rem, 1.3): jobs, builds and fact groups.
- **Lead** (400, clamp(1.1rem, 1.5vw, 1.3rem), 1.5): the hero introduction, up to 36rem wide.
- **Body** (400, 1.0625rem, 1.6): prose, up to 42rem wide.
- **Caption** (400, 0.95rem, 1.45): figure captions, status and technology names.

Buttons and links use weight 600 in sentence case.

## Layout

Content sits in a centered container of min(100% - 2.5rem, 76rem). Two-column grids share one fluid gap (clamp(1.5rem, 4vw, 4rem)) and stay slightly uneven: 1.2fr/1fr in the hero, 1fr/1.15fr in split cases, 1fr/1.5fr for builds, 1fr/2.6fr for jobs. Split cases may swap sides.

Major sections breathe at clamp(4rem, 8vw, 7rem). Headings sit close to their dates (0.6rem) and text follows at 1.4rem. The header is sticky.

At 860px grids become one column and the release track turns vertical. At 640px navigation moves to its own row and chart text enlarges; it enlarges again at 360px.

## Elevation & Depth

There are no shadows. Depth comes from tone: paper, then wash, then the portrait field, with a full maroon band to close. Hairlines separate rows and the sticky header.

## Shapes

Buttons, panels and images share one 6px corner. Full-width bands are square, and circles appear only as data marks and release stages. Lines are 1px for structure and 2px for the maroon track and list dashes.

## Components

### Buttons
Plain and solid.
- **Primary:** maroon fill, white semibold text, 3.1rem tall, 0.6rem by 1.4rem padding. Hover darkens to pressed maroon; active moves down 1px; disabled drops to 55% opacity.
- **Quiet:** transparent with a control-line border and ink text. Hover takes an ink border and wash fill.
- **Small:** 2.75rem tall for controls inside figures.
- **Focus:** 3px blue outline with 3px offset, white on maroon.

### Segments and language switch
Toggle buttons at least 2.75rem square. Segment buttons stand apart; the language pair joins inside one hairline box. Selection is ink fill with white text.

### Navigation
Soft slate links on the white sticky bar, moving to ink on wash when hovered.

### Hairline rows
Products, jobs and builds are lists of rows, each closed by a 1px hairline. The name or date takes the narrow column and soft slate detail takes the wide one.

### Figure panel
A borderless wash panel holding one chart, its controls and a caption stating the data source. Series are labelled directly in their own color, at weight 650.

### Release track
Six stages joined by a 2px maroon line with 1rem hollow markers. Only the last marker is filled.

### Motion
Color changes take 0.2s. The K-Means run recolors points over 0.45s and moves centers over 0.65s with cubic-bezier(0.16, 1, 0.3, 1). Reduced motion removes every transition and shows the result at once.

## Do's and Don'ts

### Do:
- **Do** give a case real evidence: a chart from logged data, a working method or actual app screens.
- **Do** label synthetic data as synthetic beside the figure.
- **Do** write every visible string, alt text and chart label in English and Indonesian.
- **Do** keep every button at least 2.75rem tall.
- **Do** use hairline rows for lists of comparable items.

### Don't:
- **Don't** use stock thumbnails or device mockups as if they were project screenshots.
- **Don't** show skills as percentages or bars.
- **Don't** add shadows; separate surfaces with wash, field or a hairline.
- **Don't** use ochre or green outside data.
- **Don't** set ochre (#c07f12) as text; it reaches only about 3:1 on wash.
