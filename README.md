# Peeraphat Lampoothong · Junior Web Developer

[Open my portfolio](https://peerapat-portfolio-utcc.vercel.app/) · [ดูผลงาน](https://peerapat-portfolio-utcc.vercel.app/#work)

I built this Thai and English portfolio with HTML, CSS and JavaScript. Switch languages on any project page, open a screenshot to see the full image or copy the project link to share it.

[![Portfolio homepage](previews/desktop.jpg)](https://peerapat-portfolio-utcc.vercel.app/)

## Projects

I built four of these projects independently. For SPACE CONNEX, I worked on the backend and database as part of a team.

| Project | What I built | Links |
| --- | --- | --- |
| [SPACE CONNEX](https://peerapat-portfolio-utcc.vercel.app/#space-connex) | Backend APIs and PostgreSQL data models | [Website](https://spaceconnex.io/) |
| [Smart Laundromat](https://peerapat-portfolio-utcc.vercel.app/#smart-laundromat) | Washer monitoring, a dashboard and LINE alerts | [Demo](https://youtu.be/4h29mNe-mtY) · [API](https://github.com/flookzajaju/smart-laundromat) · [Firmware](https://github.com/flookzajaju/smart-laundromat-iot) |
| [Iconnex Thailand](https://peerapat-portfolio-utcc.vercel.app/#iconnex-thailand) | WordPress news theme, article summaries and search filters | [Website](https://iconnexthailand.com/) |
| [FD EXPO 2026](https://peerapat-portfolio-utcc.vercel.app/#fd-expo) | LINE registration and a prize wheel | [Event photos](https://peerapat-portfolio-utcc.vercel.app/#polaroids) |
| [Equipment checkout](https://peerapat-portfolio-utcc.vercel.app/#equipment) | Internal booking and checkout workflow | [Screenshots](https://peerapat-portfolio-utcc.vercel.app/#equipment) |

## Run locally

Open `index.html` in a browser. No package installation is required. If the clipboard is unavailable, the site shows a manual copy prompt.

## Editing

- `js/projects.js` contains project data, gallery captions, section headings and photo notes.
- `js/details.js` renders the architecture diagrams for SPACE CONNEX and Smart Laundromat.
- `js/translations.js` contains Thai and English UI text. Portrait and gallery controls are in `js/animations.js`.
- `js/main.js` renders the views. `js/navigation.js` handles routes, dialogs and copying.
- `css/main.css` contains the base styles and `css/portfolio.css` adds project and responsive layouts. The main portfolio design is in `css/studio.css`. Local Space Grotesk and Anuphan fonts include their licenses in `fonts/`.
- Edit `documents/resume.html` and print to A4 PDF without browser headers or footers. Save as `documents/Peeraphat-Lampoothong-Resume.pdf`.

## Deployment

Vercel runs `node build.mjs` and serves `dist/`. Set `SITE_URL` to the public origin for a custom domain. The default is `https://peerapat-portfolio-utcc.vercel.app/`. The build generates the canonical URL, absolute preview image URL and a sitemap for the single HTML page.
