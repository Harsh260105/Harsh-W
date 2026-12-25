# Harsh Patel: portfolio (editorial edition)

A quiet, typographic portfolio built with React, Vite, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

The contact form uses EmailJS and needs these variables in `.env.local`:

```
VITE_APP_EMAILJS_SEVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

(`SEVICE` is spelled that way in the code.)

## Where things are

- `src/constants/index.js`: experience, projects, skills, certifications and links
- `src/components/Intro.jsx`: the signature opening. It plays once per visit on the home page; add `?intro` to the address to see it again
- `src/components/ProjectVisual.jsx`: the project diagrams
- `vercel.json`: sends every route to the app so links like `/about` open directly

The signature is set in Mrs Saint Delafield by Sudtipos (SIL Open Font License), converted to outlines. Its pen paths follow EMS Society, a single-line version of the same font.
