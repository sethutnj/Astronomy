# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary user is the lecturer at the Thanjavur Astronomy and Science Club (TASC), who presents astronomy to school and college students. The site runs on a projector or large screen in a classroom while the lecturer talks; students watch, discuss and answer the quizzes together as a class. Students are the audience, not the operators: they do not normally use the site on their own devices.

## Product Purpose

An interactive replacement for lecture slides. Each topic is a short deck of hands-on demonstrations (sliders, animations, a 3D solar system) that the lecturer drives live, so students see an idea change in front of them instead of reading a static slide. Success is a lesson where the class understands the idea from the demo and gets the end-of-topic quiz right.

## Positioning

Built by and for a local science club's own lectures: demos made to be operated live in front of a class, each topic closing with a class-vote quiz, and the club's identity throughout. Content runs offline from one installed app, so it does not depend on classroom Wi-Fi.

## Operating Context

- Presented from a laptop to a projector, large TV or smart board; often in fullscreen.
- Driven by keyboard and presentation clickers (arrows, Space, Page Up/Down), mouse, and touch (swipe between slides).
- Classroom Wi-Fi is unreliable; the site is opened once online and then used offline.
- Quizzes are answered by the whole class: the lecturer collects a vote, then clicks or presses the answer.

## Capabilities and Constraints

- 13 topics (Welcome through Tamil Astronomy), about 58 slides, each topic ending in a 5-question quiz (7 at Advanced level), plus a glossary of terms with pop-up definitions inside slides.
- A Basic / Advanced level switch changes explanations and quiz length. It exists today but was not confirmed as a required commitment.
- Stack: Vite, React, TypeScript, Tailwind CSS, Framer Motion, three.js (react-three-fiber), installable PWA.
- Hosting: not yet decided (config for Netlify and Vercel is prepared).
- **Required, not yet built:** the site must be available in both English and Tamil. All content (slides, quizzes, glossary, interface text) is currently English only.

## Brand Commitments

- Club name and title: "Thanjavur Astronomy and Science Club - TASC".
- The TASC logo (`public/tasc-logo.png`) and the credit "Developed by - TASC", with TASC in club orange.
- Club orange `#f47721` and the Major Mono Display typeface for the club name and credit, as on thanjavurastroscience.club.
- Shooting stars carried over from the club website.

## Evidence on Hand

- Club assets: `public/tasc-logo.png`, `branding/tasc-icon.png` (app icon source), `branding/club-bg.jpg` (club night-sky photo, currently unused).
- The club website source at `~/ReactProjects/thanjavurastroscience.club`.
- No testimonials, student results, or partner claims exist; do not invent them.

## Product Principles

1. Every page fits the screen. Nothing scrolls at page level: content scales to fit, as a slide would.
2. It must work with no internet once installed.
3. The lecturer is in control: every demo, step and quiz answer is driven by them, readable from the back of a classroom.
4. TASC's identity is present on every page.
5. English and Tamil are equal: content and layout must work in both.

## Accessibility & Inclusion

- Readable on a projector from the back of a room: large type and strong contrast.
- Respect reduced-motion settings for decorative animation.
- Tamil script must render well and fit the no-scroll layout alongside English.
