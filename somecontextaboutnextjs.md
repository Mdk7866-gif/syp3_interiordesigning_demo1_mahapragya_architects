# Website Project Context

Paste this brief at the start of a website project.

## Common project types

My website projects often serve:

- Interior and kitchen designers
- Home builders
- Wedding venues
- Clinics
- Photographers

Use the specific business type I give you to guide the site’s content, page structure, visual direction, and calls to action. Treat this list as background context; follow the requirements and references for each individual project.

## Default stack and structure

- Use **Next.js**, **TypeScript**, **Tailwind CSS**, and the **App Router**.
- Keep the project’s source in a **`src/`** directory.
- Put routes and route-level code in **`src/app/`**.
- Put reusable UI in **`src/components/`**. For larger sites, group related components in sensible subfolders.
- Most sites should be **frontend-first** and should not have a separate backend unless the requirements call for one. Use Next.js backend features only when they provide a clear need, such as secure server-side logic, data persistence, or API integrations.
- Follow current Next.js conventions and sound TypeScript and React practices. Keep the codebase clear, maintainable, and organized; avoid unnecessary dependencies and overengineering.

## Performance

- Treat fast loading and responsiveness as core requirements. Make practical choices that reduce page weight, JavaScript, network requests, and rendering delays.
- Prefer static rendering or pre-rendering for pages that do not need request-time data. Use server rendering or client-side fetching only when the page’s behavior or data requires it.
- Keep components server-rendered by default; add client components only for interactive features that need browser state or event handlers. Avoid shipping large libraries or duplicate code to the browser.
- Optimize images for their actual display size. Use WebP for raster images in `public/`, compress and resize oversized source images, and use `next/image` where appropriate so images can be sized, loaded, and delivered efficiently. Set dimensions or aspect ratios to reduce layout shifts, and lazy-load below-the-fold images when suitable.
- Load fonts and other assets efficiently. Avoid unnecessary animations, blocking work, and third-party scripts.
- Consider caching and static asset delivery when appropriate. Do not claim a latency target can be guaranteed without measuring the deployed site under the relevant hosting and network conditions.

## Routing

- Choose routes based on the site’s content and user flows. Use **dynamic routes** for repeating pages whose content varies by a value, such as a slug or ID (for example, product, article, or profile pages).
- Keep route segments and URL patterns clear and predictable. Use static routes for fixed pages and avoid adding dynamic routing where it does not serve the site.

## Images and public assets

- Store website images in the Next.js **`public/`** directory, organized into clearly named subfolders by site area or purpose (for example, `public/images/products/` or `public/images/team/`). Avoid a disorganized collection of files at the root.
- Use **WebP** for raster images stored and served from `public/`. If a source raster image is in another format, convert it to WebP before using it. Preserve the original image content and use sensible quality and dimensions.
- Give image files descriptive, consistent names that make their contents easy to identify. Keep image references aligned with the folder structure.
- Use Next.js image handling appropriately, including `next/image` when suitable. Do not treat icons, logos, or other assets that should remain vector files as photographs to convert; preserve their appropriate formats.

## Starting the work

There are two possible starting points:

1. **I provide an existing project folder.** Inspect its files and configuration first, then build on the existing project. Preserve useful structure and dependencies; do not recreate or overwrite the project setup without a clear need.
2. **I ask you to set up a project.** Check the current setup instructions on the official Next.js website (nextjs.org) and follow those instructions. Do not rely on remembered or outdated setup commands. Use the official create-next-app flow and configure TypeScript, Tailwind CSS, App Router, and the `src/` directory.

If I ask you to create a website in a new project, set up the project and build the requested site in it.

## Quality and SEO

Build the website I describe with a polished, responsive interface and a maintainable implementation. Match any supplied design references and requirements. Add SEO metadata and related SEO work when I request it; I may ask for SEO as a separate step after the site is built.

## GitHub (only when I ask)

If I explicitly ask you to create and push a GitHub repository:

- Use the repository name and description I provide. If I provide neither, choose clear, relevant ones.
- Create the repository as **private** and keep it private unless I explicitly ask to make it public.
- Initialize or use Git in the project folder, connect it to the repository, commit the work, and push it.
- Follow the GitHub CLI or other available authenticated workflow, and report the repository and push result.

Do not create a GitHub repository, commit, or push unless I ask you to.


