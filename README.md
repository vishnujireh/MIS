# Mansa International School – website

Static, multipage marketing website for Mansa International School, Muzaffarpur, Bihar (CBSE curriculum).
React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router 7 + Framer Motion + Lucide icons.

There is **no backend, database, CMS or login**. All content lives in typed data files under `src/data/`.
Forms (admission enquiry, contact) open WhatsApp (or email) with a pre-filled message.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 20.19+ or 22.12+) |
| `npm run dev` | Development server at http://localhost:5173 |
| `npm run build` | Type-check and build to `dist/` (also writes per-page HTML with SEO tags, `sitemap.xml`, `robots.txt`) |
| `npm run preview` | Serve the production build at http://localhost:4173 |
| `npm run lint` | Lint with oxlint |

## Where to edit content

| File | Content |
|---|---|
| `src/data/settings.ts` | Site URL, placeholder switch, illustrative-image switch |
| `src/data/school.ts` | Name, address, phone, email, WhatsApp number, map, affiliation, social links |
| `src/data/navigation.ts` | Header menu and footer links |
| `src/data/routes.ts` | Page titles and meta descriptions |
| `src/data/home.ts` | Homepage sections |
| `src/data/about.ts`, `leadership.ts` | About, Vision & Mission, Chairman and Principal messages |
| `src/data/academics.ts`, `campus.ts` | Academics, curriculum, facilities, sports, co-curricular |
| `src/data/admissions.ts`, `fees.ts` | Admission procedure, documents, FAQs, class options, fee table |
| `src/data/news.ts`, `gallery.ts`, `achievements.ts`, `testimonials.ts` | News, gallery, achievements, testimonials |
| `src/data/disclosure.ts` | CBSE Mandatory Public Disclosure (Appendix IX, sections A–E) |
| `src/data/illustrative.ts` | Map of AI-generated illustrative photos |

### Unverified facts and placeholders

Any fact the school has not confirmed is stored as `null` (or `verified: false` / `approved: false`).
Nothing has been invented. While `settings.showPlaceholders` is `true` the site shows dashed
"To be confirmed" labels and "will be published" notices so gaps are easy to spot.

**Before launch:** fill in the real values, then set `showPlaceholders: false`.

### WhatsApp forms

Set `whatsappNumber` in `src/data/school.ts` (digits with country code, e.g. `91XXXXXXXXXX`).
If it is `null`, the form falls back to the school email (mailto) if set, otherwise it shows a
"not configured" message. Nothing is sent to any server.

## Illustrative photos

`public/images/photos/` holds AI-generated illustrative photographs (generated in Figma) used until the
school supplies real ones. They do not show the real school, students or staff. Mapping lives in
`src/data/illustrative.ts`; replace each with a genuine photo (keep the `name-640.webp` / `name-1280.webp`
pair so responsive `srcset` keeps working), or set `settings.useIllustrativeImages = false` before launch.
The Principal's portrait is intentionally left as a placeholder so no one is misrepresented.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md).
