# Ivan Pavlenko

Personal site of a Full Stack Developer. It presents selected work, the technical background, and ways to get in touch.

## Stack

The interface is a Next.js App Router application.

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Fonts | Syne for headings, Outfit for text |
| Motion | Motion, with reduced-motion support |
| Icons | react-icons |
| Code sample | Shiki, GitHub Dark |
| Unit tests | Vitest |
| End-to-end tests | Playwright |
| Architecture | dependency-cruiser |
| Quality | ESLint, Prettier, TypeScript |

Pages are server-rendered by default. Interactive pieces, such as the mobile menu and the scroll spy, are small client components. Static portfolio content does not depend on a database or environment variables.

## Sections

- **Home** introduces the profile and a typed `developer.ts` sample.
- **What I Do** lists the kind of work taken on.
- **Skills** groups the technology catalog.
- **Selected projects** links to six case studies: Darts, DAZN, OneRetail, Bookings CMS, AutoService CRM, and Legal Research Assistant.
- **Contact** opens Gmail with a prepared subject, plus GitHub and Telegram. **Download CV** serves `public/cv/Ivan_Pavlenko_Full_Stack.pdf`.

## Project layout

```text
src/app          routes and the root layout
src/features     home, about, skills, projects, contact
src/widgets      sidebar and page shell
src/shared       tokens, config, and reusable UI
public           portrait, project images, and the CV
```

Features stay independent. The app composes widgets through their public `index.ts` entry.

## Scripts

```bash
npm install
npm run dev          # http://localhost:3000
npm run quality      # lint, types, format, architecture, unit tests, production build
npm run test:e2e     # Playwright against the production build
```

`npm run quality:fast` stops before the production build.

## Deploy

The production build is `next build`. On Vercel, leave the framework preset as Next.js and do not add environment variables. Pushing to `main` also runs the quality workflow in GitHub Actions.
