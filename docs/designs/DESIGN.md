---
name: Smarter Buddy Design System
colors:
  surface: '#f6fbf1'
  surface-dim: '#d7dcd2'
  surface-bright: '#f6fbf1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f5eb'
  surface-container: '#ebefe6'
  surface-container-high: '#e5eae0'
  surface-container-highest: '#dfe4da'
  on-surface: '#181d17'
  on-surface-variant: '#444840'
  inverse-surface: '#2d322b'
  inverse-on-surface: '#eef2e8'
  outline: '#74786f'
  outline-variant: '#c4c8bd'
  surface-tint: '#4e6446'
  primary: '#3b5033'
  on-primary: '#ffffff'
  primary-container: '#526849'
  on-primary-container: '#cde6bf'
  inverse-primary: '#b5cea8'
  secondary: '#7b5807'
  on-secondary: '#ffffff'
  secondary-container: '#fdce76'
  on-secondary-container: '#775604'
  tertiary: '#64404f'
  on-tertiary: '#ffffff'
  tertiary-container: '#7e5767'
  on-tertiary-container: '#ffd3e3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1eac3'
  primary-fixed-dim: '#b5cea8'
  on-primary-fixed: '#0d2008'
  on-primary-fixed-variant: '#374c30'
  secondary-fixed: '#ffdea6'
  secondary-fixed-dim: '#edc069'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5d4200'
  tertiary-fixed: '#ffd8e6'
  tertiary-fixed-dim: '#eab9cc'
  on-tertiary-fixed: '#2f1220'
  on-tertiary-fixed-variant: '#603c4b'
  background: '#f6fbf1'
  on-background: '#181d17'
  surface-variant: '#dfe4da'
typography:
  headline-page:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 31.2px
  headline-section:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 27px
  body-default:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-supporting:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 19.6px
  label-button:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  label-supporting:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 19.6px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-mobile: 0.75rem
  margin: 1.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

The design system establishes a welcoming, grounded, and focused digital environment tailored for South African secondary school learners in Grades 8 through 12 navigating academic studies and future career paths. It balances friendly accessibility with an academic tone, deliberately avoiding juvenile or gamified aesthetics to treat learners as capable young adults.

The visual style blends **Minimalism** with **Low-Contrast Outlines**:
- Warm, light-bathed canvas replacing sterile cool whites.
- Pure white content containers defined strictly by subtle, earthy borders rather than dropped shadows.
- Utilitarian, clear typographic hierarchy for high-density academic content, revision exercises, and tertiary pathway exploration.
- Restrained visual ornamentation: no photographic clutter, avatars, or mascots in early iterations, keeping attention firmly anchored on learning material.

## Colors

The palette is rooted in natural, academic tones that reduce visual fatigue during long study sessions.

### Core Roles
- **Primary (`#526849` - Sage Green):** The principal brand color. Applied to primary call-to-actions, active navigation tabs, wordmarks, key titles, and active indicator bars. Always paired with `#FFFFFF` text.
- **Secondary / Accent (`#C49A48` - Muted Gold):** Reserved strictly for decorative highlights, illustrative badges, and warning accents. **Strict rule:** Never place gold text on white or cream backgrounds. If gold is used as a fill container (e.g., callout chips), the text must be main text `#20251F`.
- **Page Background (`#FAF8F2` - Warm Cream):** Provides a calm, low-glare surface across all primary screen canvases.
- **Surface / Card Background (`#FFFFFF` - Pure White):** Used for elevated content surfaces, form panels, and modular learning cards.
- **Main Text (`#20251F`):** Deep charcoal-green providing accessible contrast across white and warm cream surfaces.
- **Secondary Text (`#5F665D`):** Balanced mid-tone for subheadings, captions, secondary metadata, and helper text.

### Feedback & Semantic Roles
- **Success (`#246B45`):** Feedback indicators, correct quiz selections, completed progress markers.
- **Error (`#B42318`):** Form field errors, validation messages, incorrect answer states.
- **Warning Text (`#8A5A00`):** High-contrast warning alerts; accompanied by `#C49A48` for warning icons.

### Structural & Interactive Tokens
- **Card & Divider Border (`#DADFD5`):** Structural perimeter for cards, list dividers, and modular containers.
- **Input Border (`#6F7A6B`):** Higher-contrast neutral for input outlines, ensuring crisp accessibility on white surfaces.
- **Focus Ring:** `2px solid #526849` with a `2px` offset.
- **Disabled State:** Background `#DADFD5` with text `#5F665D`.

## Typography

The design system relies entirely on **Inter** to ensure maximum legibility across varied device qualities and screen resolutions prevalent in mobile-first and desktop web learning contexts.

- **Page Heading (`headline-page`):** `24px` bold, line-height `1.3` (`31.2px`). Used for primary screen titles, major topic dashboards, and milestone headlines.
- **Section Heading (`headline-section`):** `20px` semibold, line-height `1.35` (`27px`). Marks modules, card group headers, and career stream divisions.
- **Body Text (`body-default`):** `16px` regular, line-height `1.5` (`24px`). Used for core educational content, reading passages, descriptions, and user inputs.
- **Supporting Text (`body-supporting`):** `14px` regular, line-height `1.4` (`19.6px`). Used for form hints, timestamp data, tags, and tertiary breadcrumbs.
- **Button / Interactive Text (`label-button`):** `16px` semibold, line-height `1.5` (`24px`). Ensures high legibility and tap clarity on interactive targets.

## Layout & Spacing

A disciplined **4px baseline spacing unit** governs all structural elements and visual whitespace.

### Grid & Breakpoints
- **Mobile (`< 768px`):** Single-column fluid view. Screen margin is strictly fixed at `16px` (`margin-mobile` / `1rem`) to maximize readable area on handheld devices.
- **Tablet (`768px – 1024px`):** 8-column layout with `16px` gutters and `24px` outer canvas margins.
- **Desktop (`> 1024px`):** 12-column layout capped at a maximum content width of `1120px` to maintain optimal line lengths for reading text and structured side navigation panels.

### Structural Spacing Rhythm
- **Micro Spacing (`4px` / `space-xs`):** Gap between icon and adjacent label, input helper text margins.
- **Compact Spacing (`8px` / `space-sm`):** Stacked form labels and inputs, chip element gaps.
- **Medium Spacing (`12px` / `space-md`):** Spacing inside compact lists, card header-to-body margins.
- **Default Content Spacing (`16px` / `space-lg`):** Internal card padding on mobile, standard component gaps, default column gutters.
- **Section Spacing (`24px` / `space-xl`):** Desktop card padding, vertical separation between major layout modules and card decks.

## Elevation & Depth

This design system avoids drop shadows completely (`box-shadow: none`). Visual hierarchy, elevation, and boundary recognition are achieved strictly through **tonal separation** and **crisp 1px borders**:

- **Ground Layer:** The `#FAF8F2` warm cream canvas serves as the base backdrop.
- **Surface Elevation (Cards & Panels):** Interactive and stationary surfaces sit on `#FFFFFF` and are bounded by a clean `1px solid #DADFD5` border.
- **Active / Selected State Depth:** Active states do not lift off the page with shadow; instead, they shift borders to `#526849` or apply subtle primary/accent indicator strokes.
- **Input Clarity:** Text fields and selectors utilize a stronger `1px solid #6F7A6B` border, ensuring visible affordance against the `#FFFFFF` card or `#FAF8F2` background.

## Shapes

The design system uses moderate, approachable corner radii that soften educational tools without feeling informal or toy-like.

- **Cards & Modal Containers:** `12px` radius. Bounded by `#DADFD5` borders.
- **Buttons, Inputs & Dropdowns:** `10px` radius. Consistent across interactive controls to establish visual cohesion.
- **Chips & Badges:** `6px` radius for small metadata items, or `9999px` (pill) for status-only tags.

## Components

### Buttons
- **Touch Target:** Minimum height of `44px` on all buttons and touch targets.
- **Corner Radius:** `10px`.
- **Typography:** `16px` semibold (`label-button`).
- **Primary Button:** Background `#526849`, text `#FFFFFF`, border `none`. Hover/active state: darkened sage `#45583E`.
- **Secondary Button:** Background `#FFFFFF`, text `#526849`, border `1px solid #526849`.
- **Tertiary / Ghost Button:** Transparent background, text `#526849`, padding horizontal `12px`.
- **Disabled Button:** Background `#DADFD5`, text `#5F665D`, border `none`, cursor `not-allowed`.
- **Focus State:** `2px solid #526849` with `2px` offset.

### Cards
- **Background:** `#FFFFFF`.
- **Border:** `1px solid #DADFD5`.
- **Radius:** `12px`.
- **Padding:** `16px` on mobile; `24px` on tablet and desktop.
- **Shadow:** None.

### Form Inputs & Text Fields
- **Height:** Minimum `44px`.
- **Radius:** `10px`.
- **Background:** `#FFFFFF`.
- **Border:** `1px solid #6F7A6B`.
- **Typography:** `16px` regular (`body-default`), text color `#20251F`.
- **Placeholder Text:** `#5F665D`.
- **Focus State:** Border changes to `#526849` with `2px solid #526849` outline offset by `2px`.
- **Error State:** Border changes to `#B42318`, helper text rendered in `#B42318` (`14px`).

### Checkboxes & Radio Buttons
- **Dimensions:** `20px x 20px` target box with `44px` minimum outer tap area.
- **Border:** `1.5px solid #6F7A6B`.
- **Checked State:** Background `#526849`, border `#526849`, white inner tick or dot.
- **Radius:** Checkboxes `4px`; radio buttons `50%`.

### Chips & Tags
- **Filter Chip:** Height `32px`, radius `6px`, background `#FFFFFF`, border `1px solid #DADFD5`, text `#20251F`. When selected: background `#526849`, text `#FFFFFF`, border `#526849`.
- **Accent Badge:** Height `24px`, background `#C49A48` at 15% opacity or solid with `#20251F` text. Gold text on white is never permitted.

### Lists & Dividers
- **Dividers:** `1px solid #DADFD5`, continuous or inset by card padding.
- **List Items:** Vertical padding `12px` or `16px`. Active items receive a `3px` solid `#526849` left edge accent or a faint highlight.

### Icons
- **Style:** Lucide outline style, stroke width `1.75px` to `2px`.
- **Color:** `#526849` for interactive and branded icons; `#5F665D` for neutral and supporting metadata icons; `#C49A48` for warning indicators.
- **Rule:** Visual imagery in early releases remains strictly iconographic—no avatars, photographic fills, or mascots.