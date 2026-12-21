# Handover: finishing the editorial redesign

**Branch:** `feat/crown-editorial-redesign` (Codex's commit `12b3b96`, which sits on top of `b47d7d6`, the search fixes)
**Date:** 20 December 2026

We reviewed this redesign against the previous one, the Vercel preview of `feat/gcse-maths-diagnostic-brief`. We're keeping this direction: the marked-question hero, Taiwo writing in the first person, fees on the homepage and the calm editorial layout. Four things still need work. Fixes 1–3 matter most.

## Already done on this branch (uncommitted; keep these changes)

- **Fees say what's included.** In `src/app/page.tsx`, the `plans` and `includedInBoth` arrays now drive the "Tuition & fees" section. Each plan shows who it suits and four features, followed by an "Included in both" list.
- **The contact email is now support@crowneducation.co.uk everywhere.** This covers `src/lib/constants.ts` (`crown.email`), the privacy and terms pages and cookie preferences. Don't reintroduce hello@, because that mailbox doesn't exist.

Commit both changes before or with your work.

## Rules

- **Don't invent content.** That means no new testimonials, statistics, prices, qualifications, names or claims. Use only what's already in the repo, such as `testimonials` in `src/app/page.tsx` and the copy on `b47d7d6`. If something needs content we don't have, leave a clear `PLACEHOLDER` comment and say so in your summary.
- **Use the brand palette in `tailwind.config.ts`:** cream, mist, butter, marigold, ink, petrol and line. Taiwo's name is Taiwo Adeyemi.
- **Keep it accessible:** one `h1` per page, tap targets at least 44px, no sideways scrolling at 375px, and visible focus states.
- Check your work with `npx tsc --noEmit` and `npx next lint --dir src`, then `npm run build`.
- **Local site:** it's served by `npm run start -- --hostname 127.0.0.1 -p 3004`, which is a production build. Rebuild it to see changes, or use `next dev` on another port.

## 1. Show the reviews

At the moment `#reviews` (`src/app/page.tsx`, around line 214) shows one testimonial. The others are tucked inside a `<details>` labelled "More reviews from families". For a tuition business, other parents' words are one of the main reasons to book, so they need to be visible.

- Show every entry in the `testimonials` array without needing a click. Keep the first one as the large featured quote.
- Lay the rest out as a compact two-column grid of quotes, each with its attribution, styled to match the editorial look rather than as cards with shadows.
- Keep the "More reviews" link to `crown.facebookReviewsUrl`. It's still `"#"` (a placeholder), so hide the link while the value is `"#"`.

**Done when:** every testimonial is readable on desktop and mobile without opening anything.

## 2. Add a booking button to the desktop header

In `src/components/layout/header.tsx`, the "Book a free call" link has `mobile: true`, so only the mobile menu shows it. On desktop the header only has Tuition & fees / Workbooks / Meet Taiwo / Family login, so visitors have to scroll to find a way to book.

- Add a compact "Book a free call" button to the right of the desktop header next to Family login, linking to `/consultation`. Use the `BookingLink` look from `src/components/crown/booking-link.tsx` at a smaller size.
- Bring back the availability line, "Next places open at February half term 2027." It's in `Availability()` in `booking-link.tsx`. It can be a slim bar above the header or a short line near the button. The old version had a petrol bar linking to `/consultation` with the text "join the waiting list".

**Done when:** a booking link is visible without scrolling on every page at 1280px and at 375px.

## 3. Vary the sections and make the text easier to read

Below the hero, every section has the same shape: a hairline rule, a serif heading on the left and small grey text on the right. The page reads as one long, uniform column. The body text is also small and light grey, which is hard for some parents to read.

**Contrast and size**
- Body copy should be at least 16px (`text-base`). Secondary text should be at least 15px.
- `ink.muted` (`#465C59`) on cream is about 6.7:1, so the colour is fine. The real problem is that grey text is set at 13–14px. Fix the size first, and keep muted grey for secondary lines only, not main paragraphs.

**Rhythm**
Give two or three sections a different treatment so the page has landmarks. Suggestions:
- Put "Tuition & fees" on a full-bleed `mist` background.
- Put "Meet your teacher" or the reviews on a full-bleed `ink` (dark) band with light text.
- Let "How we start" use a short numbered sequence (call → assessment → report and recommendation → enrol) instead of paragraphs. Use the existing copy only.

Keep the hairline style for the rest; the aim is contrast, not decoration.

**Done when:** scrolling the homepage shows at least two clearly different section treatments, and no paragraph text is smaller than 15px.

## 4. Workbook covers (lower priority, partly blocked)

Only two courses have real cover images: `aqa-gcse-biology` and `edexcel-gcse-chemistry`, listed in `COURSE_IMAGES` in `src/lib/workbooks/index.ts`. The other 10 fall back to a drawn cover, which looks mostly blank next to the real ones in the catalogue (`src/components/workbooks/workbook-catalogue.tsx`).

- Make the fallback look finished. A good option is a dark top band in the same proportions as the real covers (1600 × 820 band), with the exam board, qualification and spec code from `coursePanel()`, and the subject name.
- Don't fake a photographed cover. Real covers will replace these as Crown supplies them.

**Done when:** in the catalogue, the drawn covers sit comfortably next to the two real ones.

## When you finish

Give a short summary of what changed per item, anything you left as `PLACEHOLDER`, and desktop (1280px) and mobile (375px) screenshots of the homepage.
