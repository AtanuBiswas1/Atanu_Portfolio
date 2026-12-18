# Atanu Biswas — Developer Portfolio

Personal portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**, designed with a minimalist industrial hairline-grid ("chassis") aesthetic.

## Features

- **Live Experience Calculator:** Automatically computes total career duration across all listed roles (`startDate` / `endDate`) directly in the visitor's browser so static deployments stay current every month without rebuilding.
- **Featured & Filterable Projects (`/`, `/projects`):** Displays curated projects with category filters (`All`, `Systems & AI`, `Full-Stack`, `Platform`) and both **Live** and **Code** links.
- **Static Technical Writing (`/blogs`, `/blogs/[slug]`):** Prerendered engineering notes generated from structured data.
- **Single-File Content Config:** Update your bio, links, companies, projects, skills, education, and notes in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Accessible Subtle Motion:** CSS entrance transitions, scroll-reveal cells (`IntersectionObserver`), and hover sweeps with `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Static / SSG)
- **Language:** TypeScript
- **UI & Styling:** React 19, Tailwind CSS v4, `next/font` (`Inter` + `JetBrains Mono`)
- **Icons:** `lucide-react`

## Project Structure

```text
portfolio/
├── src/
│   ├── app/
│   │   ├── blogs/
│   │   │   ├── [slug]/page.tsx   # Static article page
│   │   │   └── page.tsx          # Writing index
│   │   ├── projects/page.tsx     # Full filterable project archive
│   │   ├── globals.css           # Theme tokens, grid pattern & keyframes
│   │   ├── layout.tsx            # Root layout & Google font setup
│   │   └── page.tsx              # Home page
│   ├── components/
│   │   ├── ChassisShell.tsx      # 12-column 1px hairline-grid frame
│   │   ├── CopyEmailButton.tsx   # One-click clipboard copy button
│   │   ├── LiveExperience.tsx    # Runtime experience duration display
│   │   ├── MotionCell.tsx        # Scroll-reveal wrapper
│   │   └── ProjectsArchiveClient.tsx
│   ├── data/
│   │   └── portfolio.ts          # All portfolio content & links
│   └── lib/
│       └── experience.ts         # Multi-company date/interval math
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npx tsc --noEmit
npm run build
npm start
```

## Customizing Content (Code or `/admin` UI — Zero Database)

You can update everything in two ways:

1. **In code:** Edit [`src/data/portfolio.json`](src/data/portfolio.json) directly (and replace `public/Atanu_Biswas_Resume.pdf` if you want a custom PDF).
2. **In browser UI (`/admin`):** Open `/admin`, enter your `ADMIN_PASSWORD`, edit any section, and click **Save & Publish**:
   - **On localhost:** Saves directly to `src/data/portfolio.json`.
   - **On Vercel (zero database):** Set `ADMIN_PASSWORD`, `GITHUB_TOKEN` (fine-grained token with `Contents: Read & Write` on this repo), `GITHUB_OWNER`, `GITHUB_REPO`, and `GITHUB_BRANCH` in Vercel Environment Variables (see [`.env.example`](.env.example)). Saving commits `src/data/portfolio.json` to GitHub and triggers an automatic Vercel redeploy so every visitor sees your changes.

- **Add a new company:** Set `endDate: "YYYY-MM"` on your previous role and append a new entry with `startDate: "YYYY-MM"` and `endDate: null` to `experiences`. Total experience across all entries updates automatically.
- **Add or edit projects:** Update `projects` with `repoUrl` (Code) and optional `liveUrl` (Live).

## Deployment

Push this repository to GitHub and import it into **Vercel** (zero extra configuration required).
