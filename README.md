# Metamorphosis Center Education — metamorphosiscenteredu.gr

Static storefront for the Metamorphosis Center Education platform. All booking, payment and e-book delivery runs through **Prebook** (deep links), so the site itself has no checkout, no database and no user accounts.

- **Stack:** Astro 7 (static output) · Tailwind CSS 4 (`@theme` tokens) · vanilla TypeScript · lucide icons inlined at build time
- **Source of truth for copy and tokens:** `docs/phase-3-copy-deck.md`, `docs/phase-3-design-system.md`

## Run it

Requires Node 20+ (built and tested on Node 24).

```powershell
npm install
```

```powershell
npm run dev
```

Opens on http://localhost:4321.

```powershell
npm run build
```

Writes the static site to `dist/` (22 pages).

```powershell
npm run preview
```

Serves `dist/` locally to check the production build.

## Where things live

| What | File |
|---|---|
| Phone, email, Prebook base URL, parent-site links, social, `showPending` flag | `src/lib/site.ts` |
| Programs (own pages + external LMS courses), dates, Prebook service IDs | `src/data/programs.ts` |
| E-books / library, Prebook product IDs, typographic covers | `src/data/library.ts` |
| Educators (bios, specialties, featured flag, Greek accusative/genitive forms) | `src/data/educators.ts` |
| Pillars (titles, menu lines, catalog links) | `src/data/pillars.ts` |
| Home and booking FAQ | `src/data/faq.ts` |
| Design tokens and component classes | `src/styles/global.css` |
| Header/menu, accordions, reveal, sticky CTA, forms | `src/scripts/site.ts` |

### Adding a program

1. Create the service in Prebook and note its ID (the `?service=` number in the Prebook link).
2. Add an entry to `src/data/programs.ts`: `slug`, `pillar`, `educator`, `serviceId`, `start`/`end` dates (ISO), `price`, `mode`, and the page content (outcomes, modules, FAQ).
3. Build. The program page, catalog card, calendar row, mega-menu "next program" and the educator's program list all update from that one entry.

Past programs hide themselves: build-time filtering plus a client-side check on `data-end`, so a site that has not been rebuilt still won't show an expired date.

### Coaching & personal-growth services (imported from Prebook)

44 of the center's Prebook services get their own page here: coaching, personal-growth cycles, parent guidance, burnout, career guidance and school partnerships. Pure therapy services (psychotherapy, hypnotherapy, trauma, addiction, MMPI-2) stay on metamorphosiscenter.gr on purpose. Each educator page links to Prebook for those.

They come from Prebook itself, so title, price, length, format, description and image always match what people book:

```powershell
npm run import:prebook
```

This rewrites `src/data/prebook-services.json` and `public/images/services/`. Run it, then `npm run build`, whenever the client changes these services on Prebook.

To add or remove a service, edit the `SELECTION` list at the top of `scripts/import-prebook.mjs` (Prebook service id → pillars). A service that is archived or deleted on Prebook is skipped automatically. The images are the client's own Prebook illustrations.

### Adding an e-book

Add it to `src/data/library.ts` with its Prebook `productId`. Covers are drawn in CSS from the `cover` field, so no image is needed.

### Icons

Icons come from `lucide-static` and are compiled into `src/lib/icons.ts`. To add one, add its name to `scripts/build-icons.mjs`, then:

```powershell
npm run icons
```

## Hosting

The site is hosted on **GitHub Pages**: https://filiposdk-design.github.io/metamorphosiscenteredu/

Every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`, about one minute). Check progress under the repo's **Actions** tab.

The site currently lives under the sub-path `/metamorphosiscenteredu`. The workflow sets `SITE_BASE`, and `astro.config.mjs` prefixes every internal link and image at build time. Locally, `npm run dev` and `npm run build` still serve from `/`.

**Connecting metamorphosiscenteredu.gr later:**

1. In the repo: Settings → Pages → Custom domain → `metamorphosiscenteredu.gr`, then tick *Enforce HTTPS* once it's offered.
2. At the domain registrar: four `A` records for the apex pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus a `CNAME` record for `www` pointing to `filiposdk-design.github.io`.
3. In `deploy.yml`: delete the `SITE_BASE` line and set `SITE_URL: https://metamorphosiscenteredu.gr`.

### Forms (not working on GitHub Pages yet)

GitHub Pages only serves static files, so the three forms below have nowhere to send their data. They were built for Netlify Forms. On Pages, submitting one shows the «Κάτι πήγε στραβά» error. Before launch, either connect a form service (for example Formspree: change each form's `action` to its endpoint) or host on Netlify, where they work as-is:

| Form name | Page | Notes |
|---|---|---|
| `newsletter` | every page (footer band) | email + consent |
| `epikoinonia` | /epikoinonia/ | contact form |
| `aitisi-ekpaidefti` | /gine-ekpaideftis/ | educator application with CV upload (PDF, ≤ 5 MB, checked in the browser) |

Each form has a honeypot field (`bot-field`) and is sent by `initForms` in `src/scripts/site.ts`, which posts to the form's `action` URL. Send notifications to hi@metamorphosiscenter.gr.

## Launch checklist

### 1. Client data still to confirm

Every unconfirmed value shows a dashed **"προς επιβεβαίωση"** badge on the site while `showPending: true`.

**Already confirmed from Prebook and metamorphosiscenter.gr (checked 5 Dec 2026), now live on the site:**

- Format: all four own programs are **online, live**, and the link and schedule are sent before the start
- Price: **«Τιμή κατόπιν επικοινωνίας»** for all four programs (as on Prebook). Prebook accepts payment for them only in person or by subscription, not by card, so the site no longer promises card payment for programs
- Group sizes: under 15 (Φαινομενολογία, Φαινομενολογική Ψυχολογία), under 10 (55+), up to 7 (Μεταγνωσιακές Πρακτικές)
- Μεταγνωσιακές Πρακτικές is a **15-hour group program of weekly 2-hour meetings**, not a 2-hour workshop
- Cancellation: up to **24 hours before** the session (Prebook)
- Certificate: only «βεβαίωση παρακολούθησης», with no accreditation or credits mentioned anywhere
- Contact hours: **Mon–Fri 10:00–21:00**. Address: **Δρίζη 7, Κοζάνη** (both in `src/lib/site.ts`)

**Still open. Ask the client:**

- [ ] **Total hours** of the 55+ and Φαινομενολογία programs: Prebook says 20 hours, but its own schedule lists three 8-hour weekends (24)
- [ ] **Exact start date** of Φαινομενολογική Ψυχολογία (Prebook: only «Νοέμβριος 2027»)
- [ ] **Start date** of Μεταγνωσιακές Πρακτικές (not on Prebook)
- [ ] **Format of the 55+ follow-up** (online meetings? email?)
- [ ] **Phone number**: the site shows the landline 2461 303 044 (parent site), while Prebook asks people to call **695 306 4601** for program registration. Which one should the education site show?
- [ ] **Testimonials**: written permission from the two Google reviewers, plus 3–5 testimonials from past participants
- [ ] **Founder note** text approved by Vivian Magalia
- [ ] **Educator bios** approved by each educator (all seven have `bioPending: true`)
- [ ] **Γονέας με Επίγνωση** is not on Prebook yet: once it is, change its link in `src/data/library.ts` to a `productId`

### 2. Switch off the pending markers

In `src/lib/site.ts` set:

```ts
showPending: false,
```

Any value still missing is then hidden instead of showing a badge. Search for `<Pending` and `pending` in `src/` to find leftovers.

### 3. Replace the placeholder photos

**Already real** (taken from the center's own Prebook page): all seven educator portraits (`public/images/educators/`, also used for the founder note), the images of the 55+, Φαινομενολογία and Φαινομενολογική Ψυχολογία programs (`public/images/programs/`), the ΕΜ(Π)ΑΘΑ cover and the Κρατώ τον Νου μου Ενεργό overview image (`public/images/library/`). If any of these changes on Prebook, re-export it here as WebP.

**Still placeholders:** neither Prebook nor metamorphosiscenter.gr has real photos of the space or of a workshop in progress, and the workshop (Μεταγνωσιακές Πρακτικές) only has a clip-art logo on Prebook. `public/images/placeholder/` holds images extracted from the client PDF; they look AI-generated and are placeholders only. Replace them with real photos from the center, keeping the same file names (or update the paths in `src/data/pillars.ts`, `src/data/programs.ts` and `src/pages/index.astro`):

| File | Used for | Suggested size |
|---|---|---|
| `hero-workshop.webp` | home hero, /filosofia/ | 1600 × 1000 or larger, landscape |
| `hero-online.webp` | home hero (second image), external online-course cards | 1200 × 800 |
| `pillar-*.webp` (6) | pillar cards, the workshop page, external course cards | 1200 × 800 |

What to ask the client for: 3–5 real photos of a group session or seminar at the center in Kozani (with participants' consent), one of the room itself, and a proper image for the workshop.

Export as WebP, quality ~80.

### 4. Final checks on the live domain

- [ ] Every "Κράτησε θέση" / "Απόκτησέ το" button opens the right Prebook service or product
- [ ] A test submission of each form arrives in Netlify → Forms and by email
- [ ] The CV upload accepts a PDF and rejects a file over 5 MB
- [ ] Legal links (Όροι, Πολιτική Απορρήτου) open the parent site's pages
- [ ] Phone link dials 2461 303 044 on a phone
- [ ] Check on a real iPhone and Android: sticky booking bar, mobile menu, filters

## Later phase (not in this build)

A learning platform for My Courses, My Library, certificates, subscriptions and educator self-service. Until then, "Σύνδεση" links to the Prebook client login.
