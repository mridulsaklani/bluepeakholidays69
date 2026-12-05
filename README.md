# Kunzum Voyages — Tour & Travel Website

A 16-route React + Tailwind website for a tour & travel company. Everything is
placeholder content, kept in plain data files so you can swap it for the real
thing without touching layout code.

---

## Running it

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node 18 or newer.

---

## Tech

React 19 · TypeScript · Vite · Tailwind CSS 3 · React Router · lucide-react

---

## Pages

| Route | File | What's on it |
|---|---|---|
| `/` | `pages/Home.tsx` | Hero carousel, intro, stats, destinations mosaic, featured packages, why-us, offers, testimonial, CTA |
| `/about` | `pages/About.tsx` | Story, timeline, values, team |
| `/packages` | `pages/Packages.tsx` | All packages, category filter + sorting |
| `/packages/:slug` | `pages/PackageDetail.tsx` | Gallery strip, highlights, itinerary accordion, inclusions, sticky booking card |
| `/destinations` | `pages/Destinations.tsx` | Alternating destination rows |
| `/destinations/:slug` | `pages/DestinationDetail.tsx` | Long-form guide, facts sidebar, highlights, related packages |
| `/offers` | `pages/Offers.tsx` | Offer grid + expandable terms |
| `/gallery` | `pages/Gallery.tsx` | Filterable masonry + lightbox |
| `/journal` | `pages/Journal.tsx` | Featured post + article grid, category filter |
| `/journal/:slug` | `pages/JournalPost.tsx` | Article layout with related posts |
| `/faq` | `pages/Faq.tsx` | Grouped accordions with sticky jump nav |
| `/booking` | `pages/Booking.tsx` | 3-step enquiry form with progress + summary |
| `/contact` | `pages/Contact.tsx` | Quick-contact strip, form, details, map |
| `/privacy` · `/terms` | `pages/Legal.tsx` | Both legal pages share one component |
| anything else | `pages/NotFound.tsx` | 404 |

---

## Editing content

No component edits needed. Everything lives in these files:

**`src/lib/siteConfig.ts`** — brand name, tagline, **email**, phone, WhatsApp
number, office address, hours, social links, map embed. Change once, updates
navbar, footer, contact, booking and the WhatsApp buttons.

**`src/data/packages.ts`** — the 12 tour packages. Copy an entry to add a new
tour. The `slug` becomes the URL. To add a **category**, add it to the
`Category` type and the `categories` array — filters and footer links pick it
up automatically.

**`src/data/destinations.ts`** — the 6 destination guides (intro, body copy,
best time, getting there, highlights).

**`src/data/content.ts`** — three things in one file: `offers` (special offers
+ terms), `posts` (journal articles), `faqs` (grouped Q&A).

**`src/data/gallery.ts`** — 20 gallery images with categories and captions.

**`src/data/testimonials.ts`** — homepage customer quotes.

---

## Replacing the placeholder photos

Images come from `photo()` in `src/lib/img.ts`, which returns a Picsum
placeholder. The keyword in each call (e.g. `photo("kashmir,dallake", ...)`)
documents what the real photo should be — it does **not** filter the
placeholder, so what you see now is generic stock, not travel-specific.

**This design leans hard on photography.** With real Himalaya, Kerala and
Rajasthan images in place it will look substantially richer than it does with
placeholders.

Option A — local files (recommended):
```ts
import kashmirCover from "../assets/kashmir-dal-lake.jpg";
cover: kashmirCover,
```

Option B — hosted URLs:
```ts
cover: "https://yourcdn.com/kashmir-dal-lake.jpg",
```

Nothing else changes — components just read whatever string is in the data file.

---

## Wiring up the contact & booking forms

Both forms currently **fall back to a pre-filled `mailto:`** addressed to your
email. That works immediately but depends on the visitor having a mail client.

To deliver enquiries straight to your inbox (no backend, free):

1. Go to **https://web3forms.com**
2. Enter your email and click the button — they email you an access key (no signup)
3. Paste it into `src/lib/siteConfig.ts`:

```ts
web3FormsAccessKey: "paste-your-key-here",
```

Both forms detect the key and start sending real emails, with success and error
states already handled. To use Formspree, Getform or your own FastAPI endpoint
instead, the submit handlers are single `fetch` calls in `pages/Contact.tsx` and
`pages/Booking.tsx`.

---

## Deploying

Static `dist/` folder — works on any static host.

- Build command: `npm run build`
- Publish directory: `dist`

**Important:** client-side routing needs a rewrite rule so direct visits to
`/packages/manali-adventure-trail` don't 404. Included already:

- `public/_redirects` — Netlify / Cloudflare Pages
- `vercel.json` — Vercel

Apache (`.htaccess` in web root):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

Nginx:
```nginx
location / { try_files $uri $uri/ /index.html; }
```

---

## Design system

Defined in `tailwind.config.js` and `src/index.css`:

- **Colours** — `pine` (deep green, primary/dark surfaces), `brass` (gold
  accent, CTAs and ornaments), `ivory` (page backgrounds), `bark` (body text)
- **Type** — Cormorant Garamond for display, Jost for body/UI. Headings run at
  weight 400–500; the elegance comes from size and letterspacing, not bold.
- **Reusable classes** — `.btn-primary`, `.btn-dark`, `.btn-outline`,
  `.btn-outline-light`, `.eyebrow`, `.ornament`, `.field`, `.field-label`,
  `.card-hover` / `.card-img`, `.container-page`, `.veil-bottom`, `.veil-full`
- **Conventions** — near-square corners (2–3px), no drop shadows except
  `shadow-lift` on hover, uppercase letterspaced labels, a brass diamond
  ornament under section headings, and images that zoom slowly inside
  `.card-hover` parents.

Key interaction patterns:
- Navbar sits **transparent over the hero** and turns solid on scroll (every
  page opens with a dark image hero, so this works site-wide)
- Hero carousel auto-rotates every 6.5s, pauses on hover
- Sticky bottom action bar on mobile (Call / WhatsApp / Book); floating
  WhatsApp bubble on desktop
- `prefers-reduced-motion` is respected globally

---

## Checklist before going live

- [ ] Replace contact details in `src/lib/siteConfig.ts`
- [ ] Add the Web3Forms key so both forms deliver real emails
- [ ] Replace the 12 packages with your real tours and pricing
- [ ] Replace placeholder photos with your own photography
- [ ] Replace destination guides, offers, journal posts and FAQs
- [ ] Replace team names/photos in `pages/About.tsx`
- [ ] Replace testimonials with real customer quotes
- [ ] **Have a lawyer review `/privacy` and `/terms`** — the current text is
      placeholder and is not legal advice
- [ ] Update social media links
- [ ] Remove the "Placeholder content" line in `components/Footer.tsx`
- [ ] Update title and meta description in `index.html`
# bluepeakholidays69
