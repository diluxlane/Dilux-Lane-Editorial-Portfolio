# Dilux Lane — Editorial Portfolio (REF-043)

An authorized editorial personal portfolio adaptation for Dilux Lane, preserving the original cinematic design, native animations, responsive architecture and interactive experience.

## Source and credit

- Original design and source: [gireeshkumarreddy/REDDY](https://github.com/gireeshkumarreddy/REDDY), pinned at commit `4bd0aed55773cf5a82ea99e39c8672132452917d` (`main`). Original live reference: https://gireeshuiux.vercel.app
- Presented by Zyberlane. Inspired by Gireesh Kumar Reddy. Reused with the creator's permission; the original history and authorship are preserved in this repository's git history.
- Independent personal portfolio, not a commercial product. The site credits Zyberlane as the presenter and names the original creator once as inspiration; no link to the original source appears on the site.

## Approved adaptation scope

- Identity: Gireesh/REDDY → Dilux Lane (hero `DILUX`, wordmark `d.`, favicon `D`), descriptor "AI-Native Builder & Explorer", biography adjusted (AI-native builder and explorer from Sri Lanka). Original tagline "Thoughtful design. Lasting impact." retained.
- Portrait: the single approved replacement is `assets/portrait.webp` (owner's own published photo, 1536x1024, EXIF stripped). It is shown at its true 3:2 aspect, never cropped or stretched: the hero uses `object-fit: contain`, and the small contact avatar keeps the whole frame inside its circle. The original portrait remains only in git history.
- Contact: owner-approved public channels only — `dilux@zyberlane.com`, Instagram [@dilux.ln](https://www.instagram.com/dilux.ln/), WhatsApp draft to the owner's number. Original creator's email, phone, calendar and social destinations removed.
- Booking (frontend-only demonstration): the enquiry dialog keeps the original layout and validation, then opens a ready-to-send WhatsApp or email draft in the visitor's own apps. Nothing is sent, stored, persisted or booked by this site. The original FormSubmit serverless endpoint (`api/book-call.js`) was removed from the deployable tree; it remains in git history for reference. The local preview answers `/api/book-call` with a side-effect-free `BOOKING_DEMO_ONLY` response.
- Everything else — hierarchy, spacing, tokens, typography (Manrope / DM Sans), motion (requestAnimationFrame intro, IntersectionObserver reveals, reading progress, sticky nav, reduced-motion), rounded UI and routes — is preserved from the pinned source.

## Setup, build and test

```sh
npm ci        # Node.js 22.x, installs libphonenumber-js 1.13.13
npm test      # validation and enquiry-draft unit tests
npm run build # copies frontend assets into public/
npm run dev   # build + local preview server
```

## Deployment (Vercel)

Framework **Other/null** · install `npm ci` · build `node scripts/build.js` · output `public`. No serverless functions, no environment variables, no backend credentials. Deployed from `main`; production alias `dilux-lane-editorial-portfolio-zyberlane.vercel.app` (deploy pending: the account's daily deployment cap).

## Footer, credits and privacy

The footer ends the page with "Presented by Zyberlane" (link to zyberlane.com, new tab, rel noopener) and a small circular "i" (aria-label "Credits, terms and copyright") that opens one card holding credits, terms, copyright and privacy.

No analytics, no tracking, no form transmission, no localStorage of field values, no cookies. The country selector and number formatting use [libphonenumber-js](https://github.com/catamphetamine/libphonenumber-js) served locally (licence shipped in `public/assets/`). Sri Lanka (+94) is selected initially.

## Known limitations

- Booking is a demonstration: no meeting is reserved until the owner confirms from his own apps.
- The LinkedIn hero link stays visibly disabled until an approved public profile URL is configured in `site-config.js`.
- The replacement portrait was supplied by the owner on Dec 9 and matches the original's exact 1536×1024 dimensions, orange-lit treatment and right-of-center framing.
