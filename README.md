# Mahapragya Architects demo

## Live website

[https://syp3interiordesigningdemo1mahapragy.vercel.app](https://syp3interiordesigningdemo1mahapragy.vercel.app)

Context file for this website. Read this at the start of a new chat before changing the site.

This is a frontend-only website for an interior design studio. Public pages present Mahapragya Architects as a working Pune practice. Do not add “AI-generated”, “fictional”, “demo”, or “sample” disclaimers to page copy, metadata, alt text, or dialogs.

For agents only: the seven galleries, the founder portrait, and the ten testimonial portraits are generated images, not photographs of completed commissions or real people. Some images still carry a small Grok watermark. Do not mention that on the site.

## Stack

- Next.js 16.4.6, React 19, TypeScript, Tailwind CSS 4
- App Router, source in `src/`
- `cacheComponents` and `partialPrefetching` are already on in `next.config.ts`. Do not turn them off without a reason.
- Image optimization is intentionally off. See **Images and Vercel** below. Do not turn it back on unless asked.
- No separate backend. Do not add a database, auth, or API unless asked.
- Do not commit or push unless asked. The private GitHub repo is `Mdk7866-gif/syp3_interiordesigning_demo1_mahapragya_architects`.

## Run

```bash
npm run dev
```

Open http://localhost:3000. `/` redirects to `/projects`.

## Deployed website

Production: https://syp3interiordesigningdemo1mahapragy.vercel.app

To find the current deployment URL later, run `vercel ls` from this project directory or open this project's **Deployments** page in the Vercel dashboard. The local `.vercel/project.json` links the project but does not contain its deployment URL.

## Routes

| URL | File | What it is |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Redirects to `/projects` |
| `/projects` | `src/app/projects/page.tsx` | Project grid with one card per entry in `projects` and plain-language project summaries |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Project title, short note, and every photo. Unknown slugs call `notFound()`. On phones each photo keeps its own shape. From `md` up, photos sit in an even two-column 4:3 grid |
| `/services` | `src/app/services/page.tsx` | Interior design, space planning, turnkey execution, and renovation. No contact paragraph in the page content; contact details remain in the shared layout |
| `/testimonial` | `src/app/testimonial/page.tsx` | Ten portrait cards with a name, Pune neighbourhood, and centred play icon. The icon opens a “Video not available” dialog because no clips are attached. No written quotes. The footer hides Visit and the map |
| `/about` | `src/app/about/page.tsx` | Founder profile, areas of experience, education, and the studio’s approach to renovation. No visit block or map in the page content |
| Not found | `src/app/not-found.tsx` | Missing pages |

`generateStaticParams` in the project page lists every slug. The page awaits `params` inside `<Suspense>` because Cache Components is enabled. Do not call `new Date()` or other unstable values during render.

## Shared chrome

- `src/app/layout.tsx` wraps every page with the header, footer, and floating contact icons.
- `src/components/site-header.tsx` is a client component. Desktop shows Projects, Services, Testimonials, and About. Below `md`, those links sit behind a hamburger. The menu closes when the route changes.
- `src/components/logo.tsx` is the SVG monogram used in the header and footer. `tone="light"` is for the dark footer.
- `src/components/site-footer.tsx` is a client component and a dark band (`#241e1a`) so it does not blend into the page. On every route except `/testimonial` it includes address, hours, phone, email, brand social icons, and a map. On `/testimonial` the Visit column and map are hidden; phone, email, and social icons stay. Footer details stack on phones and use flex columns on desktop. `src/components/studio-map.tsx` renders a full-width static WebP preview of Senapati Bapat Road, Pune, drawn from OpenStreetMap data with visible attribution. The optimised asset is `public/images/maps/senapati-bapat-road-pune.webp`. The preview links to Google Maps; there is no iframe or third-party map request before clicking. This project uses `site-header.tsx` and `site-footer.tsx`, not `Navbar.tsx` and `Footer.tsx`.
- Social marks live in `src/components/social_media_icon/` (`instagram.tsx`, `facebook.tsx`, `linkedin.tsx`). `src/components/studio-socials.tsx` imports them. The footer shows icons only. About does not list social handles.
- `src/components/FloatingContact.tsx` uses the mehendi demo’s icon-only layout: [Interior Design magazine on Instagram](https://www.instagram.com/interiordesignmag) at bottom left, WhatsApp and Call at bottom right. `src/components/whatsapp-button.tsx` still picks a pre-filled chat message based on the current page.
- `src/app/favicon.ico` is the same monogram, dark square with a cream M.
- `src/app/globals.css` holds the warm page colors: background `#f4f0ea`, ink `#1c1916`, accent `#6e4b34`. Fonts are Outfit and Cormorant Garamond, loaded in the root layout.

## Studio details

Kept in `src/data/studio.ts` so the footer, map link, and floating contact buttons stay in sync.

- Address: 402, Iris Business Centre, Senapati Bapat Road, Shivajinagar, Pune, Maharashtra 411016
- Hours: Monday – Saturday, 11:00 AM – 6:00 PM
- Phone and WhatsApp: +91 85112 74216 (`https://wa.me/918511274216`)
- Email: studio@mahapragyaarchitects.in
- Instagram: @mahapragya.architects
- Facebook: facebook.com/mahapragyaarchitects
- LinkedIn: linkedin.com/company/mahapragya-architects
- The footer links to the Pune location in Google Maps except on `/testimonial`. The About page content has no map or Visit section.
- The About page profiles Arvind Kulkarni, founder and studio lead, with his areas of practice and a short explanation of the studio’s renovation process. The portrait is `public/founder-arvind-kulkarni.webp`. The Education section notes that he completed interior design studies at CEPT in Ahmedabad in 1998. A formal degree title and years of experience have not been supplied.

## Projects

All project content lives in `src/data/projects.ts`. Add a new project there. The list page and the dynamic route pick it up. Each project has `slug`, `name`, `category`, `size`, `summary`, `description`, and `images`. An empty `size` is hidden on the card.

| Slug | Name | Photos folder |
| --- | --- | --- |
| `a-restrained-retreat` | Stillwood Apartment | `public/a-restrained-retreat/` |
| `courtyard-house` | Courtyard House | `public/courtyard-house/` |
| `monsoon-workshop` | Monsoon Workshop | `public/monsoon-workshop/` |
| `indigo-flat` | Indigo Flat | `public/indigo-flat/` |
| `brick-and-bloom` | Brick & Bloom | `public/brick-and-bloom/` |
| `afterglow-penthouse` | Afterglow Penthouse | `public/afterglow-penthouse/` |
| `canopy-library` | Canopy Library | `public/canopy-library/` |

Images are WebP. Each record stores `src`, `alt`, `width`, and `height`. `src/components/photo.tsx` still uses `next/image`. It reserves that box before the file arrives, shows a spinner until the image loads, and lazy-loads every photo except the first ones on screen. It does not send photos through Vercel’s optimizer. See **Images and Vercel**. Project cards stay 4:3. Detail photos keep their own shape on phones and crop to an even 4:3 grid from `md`. The first image is the card cover. On the detail page it is the first photo, not a wider hero.

The seven galleries contain 30 compressed 1152×864 WebPs. Stillwood Apartment has six views and preserves its original URL; the six other projects use four views each. Categories on the cards are Apartment, Villa, Workplace, Row house, Penthouse, and Community space — not “concept”. The previously scraped portfolio images were removed from `public/` and are no longer referenced. Do not put a disclaimer under a project or on the projects list.

`public/` also still has the unused Create Next App files `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, and `window.svg`.

## Folder map

```text
src/app/                 routes, root layout, global CSS, favicon
src/app/projects/        list and [slug] detail
src/components/          header, footer, logo, photo frame, WhatsApp button, social link list
src/components/photo.tsx reserves image space, shows a loading spinner, and lazy-loads off-screen photos
src/components/social_media_icon/  Instagram, Facebook, and LinkedIn SVG marks
src/data/projects.ts     project list and image metadata
src/components/testimonial-gallery.tsx  portrait cards, play icons, and preview dialog
src/data/testimonials.ts  testimonial names, neighbourhoods, and image filenames
src/data/studio.ts       address, hours, phone, email, WhatsApp link, social URLs, map
public/<project-slug>/   WebP photographs for that project
public/images/testimonials/  square WebP portraits; no video files. Cards must not say the portraits are generated
public/founder-arvind-kulkarni.webp  Portrait used on the About page
somecontextaboutnextjs.md  general preferences for this user’s Next.js sites. Read it with this README. This README wins when they disagree about this project.
```

## Images and Vercel

`next.config.ts` sets `images.unoptimized: true`. Photos are already WebP in `public/`, and the browser loads those files directly. `next/image` is still used for layout, sizing, and lazy loading. It must not request `/_next/image`.

This is on purpose. The free Vercel plan’s image-optimization quota was used up, and deployed photos stopped loading. The owner cannot pay for Vercel image optimization yet. Leaving optimization off may use more bandwidth because phones download the full WebP, and that is accepted for this demo.

The generated project images are encoded as compressed WebP before they are added to `public/`. Keep new assets in the matching project folder, use descriptive filenames and alt text, and verify the dimensions in `src/data/projects.ts` against the encoded files.

Do not remove `images.unoptimized` or turn optimization back on during ordinary work.

Turn it back on only when the owner says they can pay, or says something like “I have money now, optimize the images.” Then set `images.unoptimized` to `false` or delete that `images` block, keep `next/image`, redeploy, and update this section. Do not do that step until they ask.

## When continuing

- Keep the site mobile-first. Most visitors are on phones.
- Match the current type, warm paper pages, and dark footer.
- Prefer editing `projects.ts` and `studio.ts` over hard-coding new copy in pages.
- Keep visitor-facing copy sounding like a working studio. Do not restore AI, fictional, demo, or sample labels.
- Add SEO only when asked.
