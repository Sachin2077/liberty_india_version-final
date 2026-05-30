---
description: Sync an "About India" section page to its Figma node and the heritage design benchmark
argument-hint: <page> (e.g. culture) — then paste that section's Figma node URL
---

# /section-sync — bring a section to the heritage benchmark

`app/heritage/page.tsx` is the **design benchmark**. Every other About India
topic page must end up **equal to or better than heritage** in alignment and
typography. This command remembers the fixes made to heritage and applies the
same or similar corrections to one section at a time.

**In-scope pages only:** `wildlife`, `culture`, `spiritual`, `nature`,
`architecture`, `wellness`. (Service pages are out of scope.)

## Inputs

- `$ARGUMENTS` = the page slug (e.g. `culture`).
- The user pastes that section's **Figma node URL** (e.g.
  `…/Liberty-India-Website---V1?node-id=1-32121`). The Figma node is the
  source of truth; the checklist below fills whatever Figma is silent on.
  If no Figma link is given, ask for it before editing.

## Heritage Benchmark Checklist

1. **Overlay text cards**
   - Left-aligned by default: `left-4 md:left-8 lg:left-12` (not `right-*`)
     unless this section's Figma says otherwise.
   - Intro / image-collage card overlaps **from the top**:
     `top-6 sm:top-8 md:top-12 lg:top-16`. Not `-bottom-*` hanging off the
     bottom; not vertically centered `top-1/2 -translate-y-1/2`.
   - Image-banner cards: controlled bottom offset (heritage flush look =
     `bottom-[8px] md:bottom-0`); per-section Figma wins.
   - Widths via Tailwind, never inline styles: `w-[85%] md:w-[42%]`
     (replace `style={{ width: '40%' }}` / `'42%'` / `'60%'`).
   - Card chrome: `bg-white px-6 py-6 md:px-9 md:py-8 shadow-md text-left z-10`.
2. **Card text color** → `text-[#424242]` (replace `text-gray-600/700/800`).
3. **Intro / overview paragraph** → serif:
   `text-lg md:text-xl lg:text-[22px] text-[#424242] leading-loose` +
   `style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}`.
4. **Connector / statement line** ("Liberty India's <topic> journeys
   connect you with") → **bold serif**:
   `text-xl md:text-2xl lg:text-3xl font-bold text-[#424242]` +
   `style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}`.
5. **ImageTextOverlay** → pass `variant="heritage"`. The shared component
   (`app/components/ImageTextOverlay.tsx`) already maps that to `#424242`
   text, bold titles, and the key fix: image becomes
   `w-full h-[414px] object-cover` so wide-banner SVG exports (~2.7:1) fill
   the container instead of being zoom-cropped into the hardcoded
   `width={1600} height={900}` 16:9 box. Do **not** change the default
   variant (keeps out-of-scope pages safe).
6. **Image paths** → CDN `ik.imagekit.io/libertyindia/about-india/<topic>/…`
   (replace any relative `/images/about-india/<topic>/…`).
7. **Section backgrounds**: `#FDF8E8` feature band +
   `ItineraryCards bgColor="#FDF39F4D"` — verify/keep consistent.
8. **Fix per-section content bugs** found while in the file (wrong heading
   copy, misnamed component fns, broken asset paths).
9. Preserve section-unique, intentional content (e.g. culture festival
   card subtitles) — sync style, don't delete features.

## Workflow

1. Read `app/<page>/page.tsx` and `app/heritage/page.tsx` (benchmark).
2. Fetch the Figma node via `get_design_context` then `get_screenshot`.
   If the connector errors, fall back to `get_screenshot` →
   `curl -o` the asset URL → Read the PNG.
3. Produce a concrete diff list = (Figma) ∪ (Checklist gaps). Show it.
4. Apply edits. **Never** touch `app/components/Footer.tsx` contact form
   (P0-frozen) or shared components beyond the existing `ImageTextOverlay`
   heritage branch.
5. `npm run build` — must be green 30/30. Smoke the route.
6. Report the diff + build result. Add a newest-on-top **Session Log**
   entry to `CLAUDE.md` (Done / Files / Next). **Pause for the user's OK
   before the next section.**

## Guardrails

- Frontend / UI only. **Never `git push`** (hard rule; local commits only
  on explicit user confirmation).
- Tokens: `--font-playfair` = Big Caslon CC (headings/serif),
  `--font-merriweather` = Segoe UI (body), `#424242` text on light,
  `#FDF8E8` band, `#FDF39F4D` ItineraryCards bg, `#E07B39` brand orange.
- Match existing spacing/patterns; introduce **zero new lint errors**.
