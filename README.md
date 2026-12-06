# Mahapragya Architects demo

## Live website

[https://syp3interiordesigningdemo1mahapragy.vercel.app](https://syp3interiordesigningdemo1mahapragy.vercel.app)

Context file for this website. Read this at the start of a new chat before changing the site.

This is a frontend-only demo for an interior design studio. It is not the studio’s finished marketing site. Project photographs are stand-in images. Copy on Services and About is dummy copy.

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
| `/projects` | `src/app/projects/page.tsx` | Project grid. One card per entry in `projects` |
| `/projects/[slug]` | `src/app/projects/[slug]/page.tsx` | Project title, short note, and every photo. Unknown slugs call `notFound()`. On phones each photo keeps its own shape. From `md` up, photos sit in an even two-column 4:3 grid |
| `/services` | `src/app/services/page.tsx` | Dummy services |
| `/about` | `src/app/about/page.tsx` | Dummy studio story and visit details |
| Not found | `src/app/not-found.tsx` | Missing pages |

`generateStaticParams` in the project page lists every slug. The page awaits `params` inside `<Suspense>` because Cache Components is enabled. Do not call `new Date()` or other unstable values during render.

## Shared chrome

- `src/app/layout.tsx` wraps every page with the header, footer, and WhatsApp button.
- `src/components/site-header.tsx` is a client component. Desktop shows Projects, Services, and About. Below `md`, those links sit behind a hamburger. The menu closes when the route changes.
- `src/components/logo.tsx` is the SVG monogram used in the header and footer. `tone="light"` is for the dark footer.
- `src/components/site-footer.tsx` is a dark band (`#241e1a`) so it does not blend into the page. It includes address, hours, phone, email, brand social icons, and a map. This project uses `site-header.tsx` and `site-footer.tsx`, not `Navbar.tsx` and `Footer.tsx`.
- Social marks live in `src/components/social_media_icon/` (`instagram.tsx`, `facebook.tsx`, `linkedin.tsx`). `src/components/studio-socials.tsx` imports them. The footer shows icons only. About shows each icon with its handle.
- `src/components/whatsapp-button.tsx` is a fixed green button. On small screens it is the icon only. From `sm` up it also shows “Chat on WhatsApp”. The chat opens with a pre-filled message for the current page: the open project, services, the studio visit, or the project list.
- `src/app/favicon.ico` is the same monogram, dark square with a cream M.
- `src/app/globals.css` holds the warm page colors: background `#f4f0ea`, ink `#1c1916`, accent `#6e4b34`. Fonts are Outfit and Cormorant Garamond, loaded in the root layout.

## Studio details

Kept in `src/data/studio.ts` so the footer, About, Services, and WhatsApp button stay in sync.

- Address: 402, Iris Business Centre, Senapati Bapat Road, Shivajinagar, Pune, Maharashtra 411016
- Hours: Monday – Saturday, 11:00 AM – 6:00 PM
- Phone and WhatsApp: +91 85112 74216 (`https://wa.me/918511274216`)
- Email: studio@mahapragyaarchitects.in
- Instagram: @mahapragya.architects
- Facebook: facebook.com/mahapragyaarchitects
- LinkedIn: linkedin.com/company/mahapragya-architects
- A Google Map of the Pune address is on the footer and the About page.
- Founder on the About page: Arvind Kulkarni, a fictional demo biography. His portrait is `public/founder-arvind-kulkarni.webp`, a generated image, not a photograph of a real person.

## Projects

All project content lives in `src/data/projects.ts`. Add a new project there. The list page and the dynamic route pick it up. Each project has `slug`, `name`, `category`, `size`, `summary`, `description`, and `images`. An empty `size` is hidden on the card.

| Slug | Name | Photos folder |
| --- | --- | --- |
| `a-restrained-retreat` | A Restrained Retreat | `public/a-restrained-retreat/` |
| `silver-lining-mansion` | Silver Lining Mansion | `public/silver-lining-mansion/` |
| `hi-tech` | Hi-Tech | `public/hi-tech/` |
| `abhishek-agarwal` | Residence 171 | `public/abhishek-agarwal/` |
| `manor-house` | Manor House | `public/manor-house/` |
| `casa-opulence` | Casa Opulence | `public/casa-opulence/` |
| `parkview` | Parkview | `public/parkview/` |

Images are WebP. Each record stores `src`, `alt`, `width`, and `height`. `src/components/photo.tsx` still uses `next/image`. It reserves that box before the file arrives, shows a spinner until the image loads, and lazy-loads every photo except the first ones on screen. It does not send photos through Vercel’s optimizer. See **Images and Vercel**. Project cards stay 4:3. Detail photos keep their own shape on phones and crop to an even 4:3 grid from `md`. The first image is the card cover. On the detail page it is the first photo, not a wider hero.

These photographs were saved from Designer's Circle portfolio pages for the demo only. Do not describe them as Mahapragya Architects’ own completed work.

`public/` also still has the unused Create Next App files `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, and `window.svg`.

## Folder map

```text
src/app/                 routes, root layout, global CSS, favicon
src/app/projects/        list and [slug] detail
src/components/          header, footer, logo, photo frame, WhatsApp button, social link list
src/components/photo.tsx reserves image space, shows a loading spinner, and lazy-loads off-screen photos
src/components/social_media_icon/  Instagram, Facebook, and LinkedIn SVG marks
src/data/projects.ts     project list and image metadata
src/data/studio.ts       address, hours, phone, email, WhatsApp link, social URLs, map
public/<project-slug>/   WebP photographs for that project
public/founder-arvind-kulkarni.webp  Generated portrait used on the About page
somecontextaboutnextjs.md  general preferences for this user’s Next.js sites. Read it with this README. This README wins when they disagree about this project.
```

## Images and Vercel

`next.config.ts` sets `images.unoptimized: true`. Photos are already WebP in `public/`, and the browser loads those files directly. `next/image` is still used for layout, sizing, and lazy loading. It must not request `/_next/image`.

This is on purpose. The free Vercel plan’s image-optimization quota was used up, and deployed photos stopped loading. The owner cannot pay for Vercel image optimization yet. Leaving optimization off may use more bandwidth because phones download the full WebP, and that is accepted for this demo.

All 142 WebP files in `public/` were re-encoded to about 25% of their previous file sizes (roughly 75% smaller) to reduce download size. They keep their dimensions, but the very low encoder quality settings can visibly reduce image quality. The original files were replaced; no original backups are kept in this repository.

Do not remove `images.unoptimized` or turn optimization back on during ordinary work.

Turn it back on only when the owner says they can pay, or says something like “I have money now, optimize the images.” Then set `images.unoptimized` to `false` or delete that `images` block, keep `next/image`, redeploy, and update this section. Do not do that step until they ask.

## When continuing

- Keep the site mobile-first. Most visitors are on phones.
- Match the current type, warm paper pages, and dark footer.
- Prefer editing `projects.ts` and `studio.ts` over hard-coding new copy in pages.
- Add SEO only when asked.
