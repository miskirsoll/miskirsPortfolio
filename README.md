# Miskir's Portfolio

A personal, dynamic portfolio site built with [Next.js](https://nextjs.org), [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS](https://tailwindcss.com). It showcases experience, projects, prepared documents, teaching materials, and a blog.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Project structure

```
app/                Routes (Next.js App Router)
  page.tsx          Home / About
  experience/        Work history + education
  projects/          Project showcase
  documents/          CV, certificates, reports (downloadable)
  teaching/           Courses & teaching materials
  blog/               Blog index + [slug] post pages
  contact/            Contact form
  api/contact/        Form submission endpoint

components/          Reusable UI components
data/                 Structured content as JSON (edit these to update the site)
content/blog/         Blog posts written in Markdown
lib/                  Data loaders (content.ts, posts.ts)
public/documents/     Actual downloadable files referenced from data/*.json
public/images/        Avatar and other images
```

## Updating your content

This site is data-driven — you generally don't need to touch component code to update it:

- **Profile / bio / social links** → `data/profile.json`
- **Work experience** → `data/experience.json`
- **Education** → `data/education.json`
- **Skills** → `data/skills.json`
- **Projects** → `data/projects.json`
- **Documents (CV, certificates, reports)** → `data/documents.json` + files in `public/documents/`
- **Teaching materials** → `data/teaching.json`
- **Blog posts** → add a new `.md` file to `content/blog/` with frontmatter:

  ```md
  ---
  title: "Post Title"
  date: "2026-01-01"
  excerpt: "One-sentence summary."
  tags: ["Tag1", "Tag2"]
  ---

  Post content in Markdown.
  ```

All content currently in the repo is **placeholder content** — replace it with your real information. In particular, replace the placeholder PDFs in `public/documents/` with your real CV, cover letter, certificates, and teaching materials (keep the same filenames, or update `fileUrl` in the corresponding JSON file).

### Contact form

The contact form posts to `app/api/contact/route.ts`, which currently logs submissions server-side. To actually receive emails, wire it up to a service like [Resend](https://resend.com) or [SendGrid](https://sendgrid.com) using environment variables — see the `TODO` comment in that file.

## Dark mode

Dark mode is class-based (`dark` class on `<html>`), toggled via the button in the navbar and persisted in `localStorage`, defaulting to the visitor's OS preference.

## Deployment

This app is ready to deploy on [Vercel](https://vercel.com/new): push this repo to GitHub and import it in Vercel with default settings.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build locally
- `npm run lint` — run ESLint
