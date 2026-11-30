---
name: Event SFX
colors:
  surface: '#121317'
  surface-dim: '#121317'
  surface-bright: '#38393e'
  surface-container-lowest: '#0d0e12'
  surface-container-low: '#1a1b20'
  surface-container: '#1f1f24'
  surface-container-high: '#292a2e'
  surface-container-highest: '#343439'
  on-surface: '#e3e2e8'
  on-surface-variant: '#e9bcb6'
  inverse-surface: '#e3e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#af8782'
  outline-variant: '#5e3f3b'
  surface-tint: '#ffb4aa'
  primary: '#ffb4aa'
  on-primary: '#690003'
  primary-container: '#e50914'
  on-primary-container: '#fff7f6'
  inverse-primary: '#c0000c'
  secondary: '#ffb4aa'
  on-secondary: '#690003'
  secondary-container: '#c5020b'
  on-secondary-container: '#ffd2cc'
  tertiary: '#ffb59d'
  on-tertiary: '#5d1900'
  tertiary-container: '#ca460f'
  on-tertiary-container: '#fff8f6'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4aa'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930007'
  secondary-fixed: '#ffdad5'
  secondary-fixed-dim: '#ffb4aa'
  on-secondary-fixed: '#410001'
  on-secondary-fixed-variant: '#930005'
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#ffb59d'
  on-tertiary-fixed: '#390c00'
  on-tertiary-fixed-variant: '#832600'
  background: '#121317'
  on-background: '#e3e2e8'
  surface-variant: '#343439'
typography:
  headline-xl:
    fontFamily: Syne
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Syne
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Syne
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Syne
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Syne
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.06em
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system channels the electrifying, visceral atmosphere of premier live arena production, pyro systems, and tour-grade laser shows. Built for high-impact visual storytelling, it merges dark stage minimalism with high-octane laser crimson accents, smoked glass layers, and industrial precision.

Targeted at festival directors, touring managers, stadium production heads, and brand activation producers, the design system evokes anticipation, technical mastery, power, and prestige. 

The aesthetic is a hybrid of **Dark Stage Minimalism** and **Technical Glassmorphism**:
- Ultra-deep obsidian grounds that simulate dark arena rafters and blackout stage conditions.
- Searing, hyper-saturated laser red and molten flame accents that deliver instant visual punches.
- Frosted translucent card overlays with razor-sharp hairline borders, evoking flight cases, mixing consoles, and touring tech monitors.

## Colors

The color palette centers around an absolute dark arena palette accented by explosive pyrotechnic tones:

- **Primary (`#e50914`)**: Laser Crimson. Reserved for hero actions, primary CTA triggers, key metrics, and primary navigational states.
- **Secondary (`#ff3b30`)**: Flame Scarlet. High-energy mid-tone used for active states, interactive highlights, and focal badges.
- **Tertiary (`#ff6b35`)**: Sparks Orange. Used sparingly for status pulses, secondary badges, energetic glows, and hover infills.
- **Neutral Palette (`#0b0c10` through `#1f212d`)**: Deep space obsidian, stage carbon, and muted slate tones. Surfaces sit in tiered darkness (`#0b0c10` canvas backdrop, `#12131a` card surfaces, and `#1c1d27` elevated structural elements).
- **Text & Borders**: Optically stark pure whites (`#ffffff`) for dominant headlines, steel tones (`#9496a1`) for structural details, and muted iron (`#525462`) for subtle divider hairpins.

## Typography

The typographic system contrasts visceral, wide geometric character with tactical engineering legibility:

- **Headlines (`Syne`)**: Avant-garde, confident, and sculptural. It delivers maximum stage presence for headliners, hero titles, and high-impact category headers.
- **Body & Data (`Geist`)**: A clean, technical, high-performance monoline sans-serif designed for pristine legibility across dark backgrounds. It ensures telemetry, technical spec sheets, and touring manifests are crystal clear.
- **Labels & Badges**: Set in `Geist` with uppercase tracking (`0.06em` to `0.1em`) to mimic rack-mounted hardware and broadcast consoles.

## Layout & Spacing

The layout embraces architectural stage structures using a strict 12-column fluid grid system on desktop that collapses into a 4-column system on mobile. 

- **Grid & Margins**: Desktop layouts deploy expansive `3rem` section margins to give hero media and live rig visuals breathing room. Mobile adapts to `1.25rem` margins with `1rem` column gutters for thumb-friendly density.
- **Rhythm**: Spacing follows an 8pt base grid for component internals and section stacks. Generous `space-2xl` increments are used between visual acts or feature showcases, echoing pauses between dramatic live event cues.

## Elevation & Depth

Visual hierarchy does not rely on conventional drop shadows. Instead, it utilizes **Stage Luminescence and Optical Layering**:

- **Dark Stage Layering**: Surfaces rise in tone from `#0b0c10` (ground zero / blackout stage) to `#12131a` (recessed bay / base panel) up to `#1a1c26` (elevated flight panel).
- **Glassmorphic Smoked Overlays**: Cards feature `backdrop-filter: blur(16px)` with semi-transparent charcoal fills (`rgba(18, 19, 26, 0.75)`), punctuated by hairline outer strokes (`1px solid rgba(255, 255, 255, 0.08)`).
- **Laser Edge Glow**: Active, selected, or high-alert elements feature a directional soft glow (`box-shadow: 0 0 24px -4px rgba(229, 9, 20, 0.45)`), replicating concert haze catching beam fixtures.

## Shapes

The shape system employs **Soft Industrial Precision** (`roundedness: 1`):

- Default interactive elements, form fields, and utility buttons utilize a compact `0.25rem` (4px) corner radius, preserving a structured flight-case aesthetic.
- Glass panels and major card wrappers use `rounded-lg` (`0.5rem` / 8px) for balanced modern restraint.
- Circular or pill forms are avoided except for status blips and quick-filter chip tags to maintain a disciplined, concert-rigged hardware presence.

## Components

### Buttons
- **Primary**: Solid laser crimson (`#e50914`), white bold label text, crisp `0.25rem` radius, with subtle red photon bloom on hover (`box-shadow: 0 0 16px rgba(229, 9, 20, 0.5)`).
- **Secondary / Glass**: Translucent slate fill (`rgba(255, 255, 255, 0.04)`), `1px solid rgba(255, 255, 255, 0.15)`, transitioning to `border-color: #ff3b30` on hover.
- **Ghost / Utility**: Monospaced uppercase text, zero border, high-contrast hover state with flame red underlines.

### Chips & Badges
- Compact indicators featuring uppercase `label-sm` typography. 
- Equipped with a live dot indicator: glowing green for "Armed / Ready", pulsing orange for "Standby", and flashing crimson for "Live SFX Trigger".

### Cards & Media Panels
- Smoked glass container with `backdrop-filter: blur(20px)` and subtle hairline outline (`rgba(255, 255, 255, 0.07)`).
- Card headers feature uppercase metadata tags paired with bold `Syne` headlines. Hover states subtly lift the interior image saturation and cast an inner crimson rim light.

### Form Inputs & Controls
- Background: `#0e0f15` with an understated border (`#2a2c39`).
- Focus state: Instant transition to a laser-sharp border in `#e50914` accompanied by a minimal 2px red ambient glow ring.
- Checkboxes and radios: Angular, crisp 2px border with solid crimson fill and pure white graphic ticks when checked.

### Rig Telemetry / Spec Lists
- Technical key-value readouts styled like flight-case checklists. 
- Zebra-free dark rows with thin divider lines (`rgba(255, 255, 255, 0.05)`), featuring bold numerical values in `Geist` paired with subdued slate metric units.