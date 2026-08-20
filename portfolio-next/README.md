# Prapti Manoj Meher — Portfolio (Next.js)

A modern, responsive personal portfolio built with **Next.js (App Router)**,
**React**, **TypeScript**, and **Tailwind CSS**, in a clean white + green
"engineering" theme.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Build for production:

```bash
npm run build
npm start
```

## Editing content

Almost everything on the site is driven by one file:

```
data/portfolio-data.ts
```

Update the arrays/objects there to change:
- Name, tagline, email, resume path (`PROFILE`)
- Navigation labels (`NAV_LINKS`)
- Skills (`SKILLS`)
- Education timeline (`EDUCATION`)
- Internship experience (`EXPERIENCE`)
- Projects (`PROJECTS`) — add a new object to add a new project card automatically
- Certifications (`CERTIFICATIONS`)
- LinkedIn / GitHub / email links (`SOCIAL_LINKS`)

### Resume

Drop the real PDF into `public/resume/` and point `PROFILE.resumePath` at it
(default: `/resume/Prapti_Manoj_Meher_Resume.pdf`). "View Resume" opens it in
a new tab; "Download Resume" downloads it directly.

### Project screenshots

Add images to `public/images/projects/` and reference them from each
project's `screenshot` field in `portfolio-data.ts`.

### Social links

Replace the placeholder URLs in `SOCIAL_LINKS`:
- `linkedin`: swap in the real LinkedIn profile URL
- `github`: swap `REPLACE_ME` for the real GitHub username

## Project structure

```
app/
  layout.tsx        Root layout — fonts, SEO metadata
  page.tsx           Assembles all sections in order
  globals.css         Tailwind directives + small custom utilities
components/
  Navbar.tsx           Sticky nav with hamburger menu + scroll-spy
  Hero.tsx             Home section, incl. terminal-style intro animation
  About.tsx
  Skills.tsx
  Education.tsx         Timeline
  Experience.tsx          Internship cards
  Projects.tsx / ProjectCard.tsx   Project grid + reusable card
  Certifications.tsx
  Resume.tsx              View / Download buttons
  Contact.tsx
  Footer.tsx               Social links + copyright
  SectionHeading.tsx, Icon.tsx      Shared building blocks
  useScrollReveal.ts, ScrollRevealProvider.tsx   Scroll-in animation
data/portfolio-data.ts   Single source of truth for editable content
types/portfolio.ts       TypeScript interfaces for content shapes
```

## Notes

- Missing details (institution names, project links, screenshots, LinkedIn/GitHub
  URLs) are left as clearly marked placeholders rather than invented — search
  `portfolio-data.ts` for empty strings / `REPLACE_ME` to find them.
- Animations respect `prefers-reduced-motion`.
- All interactive elements are keyboard-focusable with visible focus states.
- Uses `next/font` for automatic, self-hosted Google Fonts (no layout shift).
