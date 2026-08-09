---
name: RAW
description: A Russian-first kinetic formwork system where moving fabrication planes reveal concrete around one fixed amber datum.
colors:
  primary-amber: "#c78435"
  yard-ground: "#0d0e0c"
  stage-black: "#090a08"
  void: "#111210"
  void-soft: "#181917"
  formwork-face: "#2c2e2a"
  formwork-edge: "#383a35"
  mineral: "#d1d0c9"
  dust: "#98978f"
  ash: "#666761"
  steel: "#363834"
  paper: "#e7e5dd"
typography:
  kinetic-display:
    fontFamily: "Barlow Condensed, Roboto Condensed, sans-serif"
    fontSize: "clamp(45px, 6vw, 90px)"
    fontWeight: 500
    lineHeight: 0.78
    letterSpacing: "-0.025em"
  section-headline:
    fontFamily: "Barlow Condensed, Roboto Condensed, sans-serif"
    fontSize: "clamp(38px, 5vw, 76px)"
    fontWeight: 590
    lineHeight: 0.9
    letterSpacing: "-0.035em"
  closing-display:
    fontFamily: "Barlow Condensed, Roboto Condensed, sans-serif"
    fontSize: "clamp(52px, 8vw, 118px)"
    fontWeight: 560
    lineHeight: 0.84
    letterSpacing: "-0.04em"
  body-reading:
    fontFamily: "Archivo Variable, sans-serif"
    fontSize: "clamp(20px, 2.1vw, 33px)"
    fontWeight: 430
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  body-support:
    fontFamily: "Archivo Variable, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  utility:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "9px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.09em"
rounded:
  square: "0"
spacing:
  index-gap: "8px"
  copy-gap: "14px"
  mobile-edge: "18px"
  field-gap: "40px"
  page-edge: "clamp(20px, 5vw, 82px)"
  section-block: "clamp(90px, 12vw, 180px)"
components:
  yard-action:
    backgroundColor: "transparent"
    textColor: "{colors.primary-amber}"
    typography: "{typography.utility}"
    rounded: "{rounded.square}"
  yard-control:
    backgroundColor: "transparent"
    textColor: "{colors.mineral}"
    rounded: "{rounded.square}"
    size: "28px"
  yard-work:
    backgroundColor: "transparent"
    textColor: "{colors.primary-amber}"
    rounded: "{rounded.square}"
  language-control:
    backgroundColor: "transparent"
    textColor: "{colors.mineral}"
    typography: "{typography.utility}"
    rounded: "{rounded.square}"
    padding: "6px 0"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.square}"
    padding: "14px 0"
  submit-action:
    backgroundColor: "transparent"
    textColor: "{colors.primary-amber}"
    typography: "{typography.utility}"
    rounded: "{rounded.square}"
    padding: "13px 0"
  dialog:
    backgroundColor: "{colors.void}"
    textColor: "{colors.mineral}"
    rounded: "{rounded.square}"
    width: "min(1100px, calc(100vw - 48px))"
    height: "min(820px, calc(100svh - 48px))"
---

# Design System: RAW

## Overview

**Creative North Star: "Kinetic Formwork"**

RAW is a fabrication yard in motion. Blackened casting shutters, mineral faces and concrete objects move laterally under pressure, while one stationary amber datum preserves orientation. The system treats reveal as a physical act: planes clamp, drift and pull apart to expose fracture, reinforcement, light and the next action.

The approved signature expression is **Shutter Yard**—three offset horizontal lanes moving at different rates around a central light, bench and material details. Its energy remains structural rather than cinematic: motion is short, reversible and directly tied to selection or pointer position. Russian is the default reading state; Uzbek and English preserve the same hierarchy and interaction model.

**Key Characteristics:**

- Three stacked formwork lanes with different speeds, depths and crop scales.
- One fixed vertical amber datum that aligns work selection with project action.
- Russian-first condensed declarations with an explicit Cyrillic fallback.
- Real object photography and a full-stage material texture embedded directly into blackened fabrication planes.
- Square, unboxed controls and hard one-pixel or plate-thick structural edges.
- Fast reversible motion with keyboard, swipe and reduced-motion equivalents.

## Colors

The palette is a blackened fabrication yard: closely graded carbon planes, cast-mineral text and one amber inspection line.

### Primary

- **Datum Amber** (`#c78435`): the fixed project line, selected IDs, focus outline, language state and primary actions.

### Neutral

- **Yard Ground** (`#0d0e0c`): the opening environment behind all moving formwork lanes.
- **Material Bed** (`#090a08`): the base beneath the full-stage shutter-yard texture and its directional dark wash.
- **Deep Void** (`#111210`): the shared dark surface, overlay field and darkest text on mineral sections.
- **Soft Void** (`#181917`): the enquiry close and lower dark register.
- **Blackened Formwork** (`#2c2e2a`): the brighter face of a shutter plane and the principal source of near-black tonal depth.
- **Formwork Edge** (`#383a35`): plate edges and ledges that make the horizontal lanes feel fabricated rather than drawn.
- **Mineral Face** (`#d1d0c9`): primary text on dark surfaces and the large studio reading field.
- **Concrete Dust** (`#98978f`): secondary labels, captions and inactive utility information.
- **Aggregate Ash** (`#666761`): quiet controls, scrollbar details and field boundaries.
- **Reinforcement Steel** (`#363834`): one-pixel structural dividers and dialog borders.
- **Warm Paper** (`#e7e5dd`): highest-emphasis field text on dark surfaces.

### Named Rules

**The Fixed Datum Rule.** Amber stays stationary while the yard moves; use it for orientation, selection and project action, never as broad decoration.

**The Black-on-Black Rule.** Separate lanes through slight value changes, plate edges and real image contrast rather than unrelated hues.

**The Material Lead Rule.** Interface color supports the concrete, steel, plants and internal illumination in the photographs and never competes with them.

## Typography

**Display Font:** Barlow Condensed, with Roboto Condensed immediately following it for Cyrillic glyphs and sans-serif as the final fallback.  
**Body Font:** Archivo Variable, with sans-serif fallback.  
**Label/Mono Font:** IBM Plex Mono, with monospace fallback.

**Character:** The kinetic display is narrow, blunt and compressed enough to sit on a moving shutter without becoming a poster layer. Archivo keeps the studio narrative hospitable and readable, while IBM Plex Mono behaves like fabrication notation. Russian defines the default line lengths and silhouette; the other languages adapt to that structure.

### Hierarchy

- **Kinetic Display** (500, `clamp(45px, 6vw, 90px)`, 0.78): the Russian-first opening declaration, uppercase and held to approximately nine characters per line.
- **Section Headline** (590, `clamp(38px, 5vw, 76px)`, 0.9): studio declarations and material statements.
- **Closing Display** (560, `clamp(52px, 8vw, 118px)`, 0.84): the enquiry close; Russian uses the implemented tighter range (`clamp(52px, 6.4vw, 82px)`) to preserve its line shape.
- **Reading Body** (430, `clamp(20px, 2.1vw, 33px)`, 1.18): the large studio narrative, held to roughly 34 characters per line.
- **Supporting Body** (400, 13–17px, 1.45–1.5): lane statements, introductions and dialog notes.
- **Utility Label** (400–500, 8–11px, 0.07–0.1em, uppercase): navigation, specimen IDs, controls, the vertical datum and field labels.

### Named Rules

**The Russian-First Measure Rule.** Resolve Russian line breaks and width first; Uzbek and English may reflow without changing the hierarchy or replacing the condensed voice.

**The Three Registers Rule.** Barlow Condensed declares, Archivo explains and IBM Plex Mono operates; do not swap their jobs.

**The Condensed Cyrillic Rule.** Keep Roboto Condensed immediately after Barlow Condensed so Cyrillic inherits the intended narrow silhouette.

## Layout

The opening is a full-height fabrication stage with a real material texture under three absolute horizontal lanes extending beyond the viewport. A dark directional wash preserves copy contrast without flattening that source image. On desktop, the lanes occupy approximately 39%, 38% and 19% of the stage, with heavy horizontal edges establishing stacked depth. Copy anchors at 10vw, work crops interrupt the planes at different scales, controls sit near the lower center and the project action occupies the lower right.

A two-pixel amber datum remains fixed at 70% of the desktop width while every lane moves around it. The lanes deliberately exceed the viewport (`114vw` from `-7vw`) so their lateral travel never exposes an empty edge. The opening object may use a transparent cutout and localized cast shadow; supporting works use hard photographic crops with no card chrome.

Below the yard, the system returns to a stable editorial grid: a sticky heading and reading column on mineral, a full-width material image, then a two-column enquiry that collapses to one column. Page edges use `clamp(20px, 5vw, 82px)` and major editorial columns use an 8vw gap.

At 840px and below, the stage becomes a fixed 920px sequence. Lanes widen to 140vw and begin at -20vw; their vertical shares become 43%, 35% and 20%. The datum shifts to 76%, copy moves to 18vw, controls and action pin 18px from opposite edges, and thumbnail navigation is removed while arrow, keyboard and swipe navigation remain.

**The Stationary Axis Rule.** Preserve one fixed datum across motion; never let every layer drift at once without an orientation anchor.

**The Overrun Rule.** Moving planes extend beyond the viewport so kinetic travel reads as continuous formwork, not a carousel exposing its container.

**The Stable Landing Rule.** After the kinetic opening, return to calm editorial grids so visitors can read, inspect process and complete an enquiry without continued spatial disruption.

## Elevation & Depth

Depth comes from parallax-like lane speed, shutter overlap, plate-thick borders, dark tonal changes and real raking light in the photographs. The interface has no generic card elevation. The only cast shadow belongs to the transparent concrete light; the fixed datum uses a controlled amber glow, and the detail dialog uses a dense backdrop rather than a floating panel shadow.

### Shadow Vocabulary

- **Central Cast** (`drop-shadow(25px 24px 18px rgba(0,0,0,.6))`): grounds the transparent light inside the first shutter lane.
- **Datum Glow** (`0 0 18px rgba(197,124,49,.3)`): keeps the fixed two-pixel project line visible across changing lane values.
- **Datum Pulse** (`0 0 30px rgba(197,124,49,.52)`): brief selection confirmation, paired with the rotating datum marker.
- **Dialog Backdrop** (`rgba(4,5,4,.88)`): isolates work detail without turning the dialog into a lifted card.

### Named Rules

**The Structural Depth Rule.** Build depth from overlap, relative motion, plate edges and photography; shadows only reinforce a physical object or fixed light source.

## Shapes

The system is square, cut and plate-like. Controls, inputs, images and dialogs use zero radius. Formwork lanes are defined by one-pixel seams and heavier 4–10px horizontal edges; the datum is a two-pixel vertical line capped by a rotated 12px square marker.

Photography alternates between hard rectangular crops and a single transparent cutout. The crop is a shutter opening; the cutout is a released cast. Neither receives a decorative rounded container.

**The Struck Edge Rule.** Corners stay square and boundaries read as shutter seams, ledges or cut faces; pills, rounded cards and soft capsules do not belong.

## Components

Components feel mounted to a working fabrication stage: direct, square and subordinate to the moving planes and objects.

### Buttons

- **Shape:** unboxed and square (0 radius), using text plus authored one-stroke arrows.
- **Yard Action:** 10px amber mono text and a 28px arrow, anchored at the lower right beside the fixed datum.
- **Yard Controls:** transparent 28px square previous/next targets with 22px arrows around the active specimen number.
- **Submit Action:** transparent amber label and arrow on a one-pixel amber lower rule.
- **Hover / Focus:** eligible text or image brightness increases on hover; `:focus-visible` uses a one-pixel amber outline offset by 5px.

### Cards / Containers

- **Corner Style:** square (0 radius).
- **Background:** the three shutter lanes use distinct near-black faces and fabricated top/bottom edges.
- **Shadow Strategy:** no container shadow; only the released central object and datum receive localized light effects.
- **Border:** seams range from one-pixel rules to 4–10px plate edges; these communicate depth, not decoration.
- **Internal Padding:** work images have none and are positioned directly within their lane.

### Inputs / Fields

- **Style:** transparent, square fields with a one-pixel ash lower rule, 22px Archivo input text and 9px uppercase mono labels.
- **Focus:** the lower rule shifts to Datum Amber; keyboard focus retains the shared outline.
- **Error:** the lower rule and 10px mono support text use the implemented light amber (`#e1a75f`) beneath the affected field.

### Navigation

The desktop header is a three-part grid with RAW at left, section links centered and the language control at right. Russian is active by default and persisted after the visitor changes it. Utility type is uppercase, 11px and lightly tracked; active language and hover states use amber. Below 840px, center navigation disappears while brand and all three language options remain.

### Shutter Yard

The yard is a keyboard-focusable stage with three independently transformed lanes. Selection changes the shared drift in 54px steps and remaps the selected, next and previous works into the three visible image slots; pointer position adds up to 34px of reversible desktop drift. Lane multipliers are -1, 1.35 and -0.65, creating foreground/background opposition around the stationary datum. A swipe over 44px, arrow keys, arrow buttons or indexed thumbnails changes selection and pulses the datum. Initial entry parts the lanes by 3vw, 4vw and 2vw in opposing directions.

When reduced motion is requested, pointer drift is not registered and all transitions collapse to the shared reduced-motion duration. Below the yard, studio, image and enquiry content reveal with short vertical travel; these reveals also collapse under reduced motion.

### Work Detail Dialog

The modal is a square, steel-bordered near-black field with image and caption in a 68/32 split. The close control is a 40px outlined square. On narrow screens, media stacks above the caption and the dialog becomes vertically scrollable.

## Do's and Don'ts

### Do:

- **Do** keep the amber datum fixed while shutter lanes move around it.
- **Do** derive motion from selection, pointer position, swipe or entry state and keep every transition reversible.
- **Do** preserve Russian as the default and the Barlow Condensed → Roboto Condensed Cyrillic fallback.
- **Do** use the real yard texture, object photography, hard crops, plate edges and near-black value shifts to make the stage feel physical.
- **Do** retain arrow-key, button and swipe paths alongside pointer-responsive motion.
- **Do** settle into stable editorial grids after the kinetic opening.
- **Do** collapse nonessential drift and reveals when reduced motion is requested.

### Don't:

- **Don't** turn Shutter Yard into a conventional carousel with a visible track or centered card stack.
- **Don't** move the amber datum with the lanes or repeat amber across large surfaces.
- **Don't** use slow cinematic curtains, perpetual animation or motion detached from visitor input.
- **Don't** add rounded cards, pill controls, soft dashboard shadows or glass effects.
- **Don't** use IBM Plex Mono for narrative paragraphs or Archivo for condensed declarations.
- **Don't** remove Russian-first line-length testing when adding or revising copy.
- **Don't** let the fabrication metaphor overpower the actual objects or the route to a project enquiry.
