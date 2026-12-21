# Exploring the Universe · Thanjavur Astronomy and Science Club (TASC)

An interactive astronomy presentation for school and college students, built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build at http://localhost:4173
```

## Works offline

The site is an installable web app (PWA). Open it once with internet and every slide, including the 3D Solar System, is saved; a "Saved for offline use" message confirms it. After that it runs with no connection: handy for classrooms with unreliable Wi-Fi. In Chrome or Edge you can also choose **Install** in the address bar to get a desktop app.

Offline mode only runs from a production build (`npm run build`, then `npm run preview` or a deployed copy), not from `npm run dev`.

## Deploy

Ready-made config for both hosts is included (`netlify.toml`, `vercel.json`); the site uses hash URLs, so no rewrite rules are needed.

- **Netlify:** drag the `dist/` folder onto https://app.netlify.com/drop, or connect the repository.
- **Vercel:** `npx vercel` in this folder, or import the repository at https://vercel.com/new.

## Presenting

| Key | Action |
|---|---|
| → / Space / Page Down | Next slide (clickers work too) |
| ← / Page Up | Previous slide |
| F | Fullscreen |
| L | Switch Basic / Advanced |
| ? | Shortcut help |
| H / Esc | Back to all topics |
| 1–4 or A–D | Quiz: pick an answer |
| R | Quiz: reveal the answer |
| Enter | Quiz: next question |

On a phone or tablet, swipe left or right to change slides.

## Quizzes and glossary

- Every topic ends with a quick quiz (5 questions in Basic mode, 7 in Advanced). Questions live in `src/data/quizzes.ts`.
- The glossary page (`#/glossary`, linked from the home page) lists every term from `src/data/glossary.ts`.

## Adding content

- Topics and their slides are registered in `src/data/topics.ts`. A topic without `slides` shows a "coming soon" page.
- Each topic's slides live in `src/topics/<topic-id>/`.
- Use `<SlideLayout>` for consistent slides, `<Advanced>` / `<BasicOnly>` for level-specific content, and `<Term id="...">` for glossary words (definitions in `src/data/glossary.ts`).

## Branding

Logo, title, "Developed by - TASC" credit, the Major Mono Display font and the shooting stars come from the club site thanjavurastroscience.club. App icons are generated from `branding/tasc-icon.png` with `npx pwa-assets-generator`.

The club's night-sky background photo is no longer used; a copy is kept in `branding/club-bg.jpg` in case you want it back (move it to `public/` and restore the `background-image` rule on `body` in `src/index.css`).
