# Smarter Buddy - Visual direction v3 (owner approved, replaces v2)

Layout, copy, labels and states come from the PRD and docs/designs/S*.png and M*.png. This file only controls the VISUAL treatment. Never change wording or behaviour.

References (open and study all of them before styling): docs/designs/refs/
- ref-5-auth: deep green auth screens. HIGHEST PRIORITY for S1-S5 and guardian consent.
- ref-4-glass: frosted glass on a soft misty backdrop. HIGHEST PRIORITY for every signed-in screen.
- ref-1-layout: dashboard structure only (welcome banner, row of 3 coloured topic tiles, rows as separate cards, right column).
- ref-3-warm: warm cream and bronze touches, dark pill buttons.
The owner loves ref-5 and ref-4. The result must feel that polished. If anything looks flat, boxy or like default Tailwind, it is wrong.

## Tokens (src/theme/tokens.ts only; never hard-code colours elsewhere)
- forest900 #1C3326, forest800 #234132, forest700 #2E5240, forest600 #3C6B55
- authField #2A4D3C (full-bleed auth background), authInput #142A1E (inset inputs on dark)
- sage600 #526849 (primary button on light, white text)
- mintButton #9CC9BB (button on dark panels, forest900 text, about 7:1)
- mist #E9EFF2, mistWarm #F4F6F3, cream #FAF8F2, white
- bronze700 #8A5A33, bronze600 #9C6B3F (tile fills with white text, icons, progress)
- gold #C49A48 (focus ring on dark, icons only)
- ink #1C3326 (text on light), inkMuted #4E5F55 (secondary text, at least 4.5:1 on glass)
- Keep existing PRD error, success and warning colours.

## Shape, depth, type
- Cards radius 22px. Inputs radius 14px. Buttons and chips fully pill-shaped. Modals radius 24px.
- Glass card: rgba(255,255,255,0.62), backdrop-filter blur(20px) saturate(140%), 1px border rgba(255,255,255,0.7), shadow 0 10px 30px rgba(28,51,38,0.08). If backdrop-filter is unsupported, use rgba(255,255,255,0.92).
- Type: Inter variable. One hero moment per screen (greeting or a big number) at 56-72px, weight 300. Headings 24px weight 600. Body 16px. Metadata 14px. Nav labels 13px.
- Motion: 150-220ms fades and press states only. Respect prefers-reduced-motion.
- Icons: Lucide outline, 20px, stroke 1.75.

## Auth and public screens (S1-S5, guardian consent) - from ref-5
- Desktop: full-bleed authField background with darker organic shapes in forest900 and at most 5 static circles (white 6-10% opacity, aria-hidden). On top, one large white card (radius 28px, about 1100px wide, 48px margin). Left half white with a pale mist organic blob holding ONE single-colour line illustration (open book or leaf, inline SVG, no people). Right half is the forest900 form panel. The boundary between them is a large smooth curve (SVG path), not a straight line.
- Form panel: light labels, inputs on authInput with 1px rgba(255,255,255,0.12) border and white text, placeholder at least 4.5:1, mintButton primary button with forest900 text, small underlined links, gold 2px focus ring.
- Phone 360x800: authField screen, a curved white top sheet (max 28% height) with wordmark and illustration, form on the dark field below in thumb reach.

## Signed-in screens (S6 onward) and modals M1-M5 - from ref-4 and ref-1
- Backdrop: light mist gradient (mist to mistWarm) with 3 layered, softly blurred hill silhouettes in sage and forest tints, as inline SVG (no photos, no image files). Cards float over it.
- Navigation: desktop is a floating vertical glass pill on the left, icon plus a 13px label under each icon, active item is a forest900 rounded square with a white icon. Phone is a floating bottom glass pill with the same active style.
- Top bar: small glass pill with the greeting and small pill chips on the right.
- Dashboard: a large hero greeting, a forest900 "Up next" card, a row of three topic tiles (soft same-hue gradients: forest700 to forest600, bronze700 to bronze600, forest800 to forest600; white text only), list rows as separate glass rows with a trailing chevron, thin progress bars in bronze600, and a right column for goals and careers. Phone: one column.
- Modals and sheets: glass, radius 24px, forest900 text.

## Professional rules
- Illustrations are single-colour line art only. No mascots, no cartoon people, no stock photos.
- Glass only sits on the light mist backdrop. Every text colour is at least 4.5:1 on its surface.
- Light humour only in empty states and success toasts. Never in errors, consent or privacy text.