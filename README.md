# Portfolio — Angel Guajardo

A personal portfolio website built with [Next.js](https://nextjs.org), TypeScript, and Tailwind CSS.

## Running the site

```bash
npm install   # first time only
npm run dev   # start the dev server at http://localhost:3000
```

To create a production build:

```bash
npm run build
npm start
```

## How to update the site (no complicated code required)

### 1. Your personal info — `src/data/site.ts`

Name, professional title, hero description, email, GitHub, and LinkedIn all live in
one file: [`src/data/site.ts`](src/data/site.ts). The `TODO` comments mark the
placeholder links you still need to replace (LinkedIn, and verify GitHub).

### 2. Your projects — `src/data/projects.ts`

Every project card and detail page is generated from
[`src/data/projects.ts`](src/data/projects.ts). Each project is one object where you can edit:

- `title`, `tagline` (card description), `technologies`
- `liveUrl` and `githubUrl` (placeholders are marked with `TODO`)
- `image` and `imageAlt`
- `details` — the longer content for the `/projects/<slug>` page:
  overview, problem, role, process, features, and challenges/solutions

Add a new project by copying an existing object; delete one by removing its object.
The third project ("Realtime Blog Platform") is a pre-filled example you can replace.

### 3. Your screenshots — `public/projects/`

Project images live in the `public/projects/` folder. To replace one:

1. Take a screenshot of your project (about **1280×800 / 16:10** looks best, but any size works — images are cropped to fit, never stretched).
2. Drop it into `public/projects/` **with the same filename** as the placeholder
   (e.g. `artist-website.png`) — done, no code changes needed.
3. Or use a new filename and update that project's `image` path in `src/data/projects.ts`.

### 4. The About section — `src/components/About.tsx`

The placeholder bio text is in [`src/components/About.tsx`](src/components/About.tsx),
marked with a `TODO` comment.

## Project structure

```
src/
  data/
    site.ts               ← your name, title, and contact links
    projects.ts           ← all project content (cards + detail pages)
  components/             ← reusable UI (Navbar, Hero, ProjectCard, ...)
  app/
    page.tsx              ← homepage
    projects/[slug]/      ← project detail pages, generated from projects.ts
public/
  projects/               ← project screenshots
```
