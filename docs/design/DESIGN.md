> **Editorial design, 30 December 2026.** Crown approved Gold `#ECB159`, Teal `#8CB9BD`, Black `#000000` and Ink `#111111`. Use [brand.ts](../../src/lib/brand.ts) for colours, ink text on teal and gold, and white text on black buttons. Keep Libre Baskerville and Outfit. Use [Crown’s supplied SVG](../../public/images/CSE_Crown_Icon_Gold.svg) for standalone crowns and [the supplied wordmark](../../public/images/crown-logo.png) in navigation. The earlier design notes below are archived.


> **Superseded (12 Dec 2026).** The live site is now built from the Stitch screen "Crown Science Education — Homepage Redesign" in project 10838789197206933301. Its tokens are `cream`, `mist`, `butter`, `marigold`, `ink`, `petrol` and `line` in `tailwind.config.ts`, with Libre Baskerville for headings and Outfit for body text. This document is kept for reference only.

# Design System: Crown Science Education — "Soft Teal & Cream"

Inspired by the Dribbble shot "Kickstart your business with a Modern UI Design" by Kanchan Srivastava (the "TALENT" learning site). We take its visual language (muted petrol teal, butter cream, amber gold, arch portrait hero, floating cards, curved arcs, checkerboard tiles, oversized watermark words) and apply it to Crown's real content. We do not copy its layout one to one.

## 1. Visual Theme & Atmosphere
Soft, airy, gently premium and very approachable. It feels like a modern learning brand that parents trust straight away: light backgrounds, rounded shapes, real faces, a calm teal and a warm gold. The page alternates white and butter-cream bands. Delicate decorative texture (fine contour-line waves, halftone dot grids, giant faded outline words) gives depth without clutter.

- **Density:** 4/10, airy and spacious
- **Variance:** 6/10. A symmetrical, centred hero, with sections below alternating between centred, split and carousel layouts
- **Motion:** 5/10, with floating cards, soft parallax on decorative lines, and carousels

## 1a. Logo
The real logo file is at `public/images/crown-logo.png` (1660×1000, transparent PNG). Always use that file. Never redraw or regenerate it.
- "CROWN" in a heavy geometric black sans (#1E1E1F), with a hand-drawn gold crown and three dots sitting on the "O"
- "SCIENCE" in dusty teal #8DBBC0 and "EDUCATION" in gold #EEB45B, hand-lettered brush capitals with grey offset shadows
- Header: about 44px tall. Footer: about 64px. Keep clear space equal to the crown's height on all sides, and only place it on white or cream backgrounds.

## 2. Color Palette & Roles
- **Logo Teal** (#8DBBC0) — taken from the logo: soft fills, the hero arch, highlight bands. Never use it for text, because it fails contrast
- **Logo Gold** (#EEB45B) — taken from the logo: replaces Amber Gold for stars, badges and gold accents
- **Petrol Teal** (#4A8B8E) — primary brand colour: pill buttons, round icon badges, the CTA panel, active tabs and carousel arrows
- **Deep Teal** (#2F6669) — button hover, headline accents, footer text
- **Mist Teal** (#DCEBEA) — the arch behind the hero portrait, the highlight band behind headline words, image backgrounds
- **Butter Cream** (#FDF3E1) — alternating section bands and checkerboard tiles
- **Pale Cream** (#FFF9EF) — lighter tile and card variant
- **Amber Gold** (#F2B33D) — small round arrow badges on cards, star ratings, line-icon accents, the newsletter/waitlist button, one highlighted word per heading ("Skills" style)
- **Pure White** (#FFFFFF) — page base and floating cards
- **Ink** (#1F2A2E) — headings
- **Soft Slate** (#6B7478) — body text
- **Hairline** (#E7E2D8) — card borders and dividers
- **Watermark** (#1F2A2E at 5%) — giant outline or faded background words

## 3. Typography
- **Display (hero only):** `Josefin Sans`, weight 300, in small-caps style: capitals at two sizes, wide and elegant, about 64–72px. A Mist Teal highlight band sits behind the last two words.
- **Headings (H2/H3):** `Nunito Sans`, weight 700, about 32–40px, centred for most sections, with one word in Amber Gold where it helps ("Science *and* Maths, done *properly*").
- **Body:** `Nunito Sans`, weight 400, 15–16px, line-height 1.7, Soft Slate. Key phrases sometimes get a light Mist Teal highlight with an underline, like links in prose.
- **Watermark words:** `Josefin Sans`, 300, 140–180px, uppercase, outline or 5% opacity, sitting behind content (e.g. "SCIENCE · MATHS", "PROGRESS").

## 4. Components
- **Pill buttons:** Petrol Teal fill, white text, fully rounded, 44px tall. The secondary version is white with a teal outline. The waitlist button is Amber Gold with Ink text.
- **Round icon badges:** 28–40px circles. A teal circle with a white arrow sits on image-card bottoms and overlaps the image edge. An amber circle with a white chevron sits on the top-right corner of floating cards. Outline circle arrows appear on tiles.
- **Arch portrait:** A portrait photo cut out and set inside a tall Mist Teal arch (semicircle top), centred in the hero.
- **Floating cards:** White, 8px radius, soft shadow (0 12px 30px rgba(31,42,46,0.08)), small heading, two lines of text, small teal pill button, amber badge on the corner. Two of these flank the hero arch at mid-height.
- **Review badge:** A small pale-amber floating pill in the hero's top right, with three overlapping avatar circles, "Parent reviews" and a gold star.
- **Arc diagram:** Three nodes placed on a soft curved line, each with a small amber line icon, a bold label and two to three lines of text. A teal pill button sits in the centre of the arc.
- **Photo carousel cards:** White cards, 12px radius, photo on top with a teal arrow badge overlapping the bottom edge, title, small grey tag pill and short text. The heading block sits to the left, with cards scrolling to the right.
- **Checkerboard tiles:** A 2×2 grid of square tiles alternating Butter Cream and Pale Cream/white, each with a small icon, bold number or label, short text and an outline circle arrow in the corner. Halftone dot texture sits behind the grid.
- **Tabs:** A text tab row with an underline on the active tab. Below it, a circular photo on the left, with a title, paragraph and three outlined mini cards to the right. The mini cards have teal corner-bracket accents.
- **Testimonial cards:** White, rounded, with a large faded quote mark, gold stars on the right, text, and a small avatar with name and role. Round previous/next buttons sit centred above the cards.
- **CTA banner:** A wide rounded block. On the left, a photo with a big rounded corner flows into a Petrol Teal panel on the right with a white heading, a line of text and a white pill button.
- **Footer:** White with faint contour waves. It has logo and blurb, link columns, socials, and a white card with a waitlist email input and an amber button.

## 5. Layout
- Max width 1200px, generous vertical rhythm (96–120px between sections).
- The page alternates white and Butter Cream bands. Fine grey contour-line waves drift across section edges as decoration.
- Mobile: hero floating cards stack under the arch, carousels swipe, the checkerboard becomes a single column, the arc becomes a vertical list, and touch targets are at least 44px.

## 6. Motion
- Hero floating cards bob gently (translateY ±6px, 6s loop).
- Sections fade up on scroll. Carousels slide with easing. Buttons darken and lift 1px on hover.
- Transform and opacity only. Respect prefers-reduced-motion.

## 7. Avoid
- Purple, neon, gradient text, emojis
- Dense dark sections (the only dark-ish block is the teal CTA panel)
- Invented statistics or ratings. Only use real Crown facts
- AI copy clichés ("Elevate", "Unlock", "Seamless")

## 8. Real Content
- Brand: Crown Science Education. Founder: Taiwo Adeyemi, Director of Learning. Qualified secondary teacher, 12+ years in UK schools, former Head of Department, NPQML and NPQSL, Enhanced DBS checked, a mum of GCSE boys. "Every child deserves to be taught as if they were my own."
- Offer: diagnostic-led GCSE and IGCSE Science and Maths, Science from Year 7. Live online across the UK. One-to-one or small groups (max 5).
- Process: free 25-minute consultation → diagnostic assessment from £150, hand-marked by a qualified teacher → written report and results consultation → enrol and begin. Places are confirmed after the diagnostic and are limited.
- Programmes: Momentum, small group, £250/month, 3 × 45 min weekly, max 5. Progress Accelerator, one-to-one, £495/month, 3 × 45 min weekly. Independent support: personalised plan and Crown booklets.
- Included: written report after every lesson, half-termly progress reports, termly reviews, student portal, parent support Monday to Saturday.
- Exam boards: AQA GCSE Triple and Combined Science; Pearson Edexcel IGCSE Science; Pearson Edexcel and OCR GCSE Maths; Pearson Edexcel IGCSE Maths.
- Reviews: "I improved from a grade 4 to a grade 7 in physics." (GCSE student, Birmingham). "My daughter went from dreading chemistry to genuinely enjoying it." (Parent of Year 9 pupil, Manchester). "The portal makes everything simple." (Parent of Year 10 pupil, London). "Her tutoring is structured but kind." (GCSE student, Hertfordshire).
- Availability: next places open February half term 2027.
