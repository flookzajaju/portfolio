# Peeraphat Lampoothong — Junior Web Developer

[Live portfolio](https://peerapat-portfolio-utcc.vercel.app/)

Bilingual portfolio for a Computer Science graduate in Bangkok. The site presents five projects, from PostgreSQL-backed APIs to sensor firmware and on-site event software.

## Preview

Open `index.html` in a browser. The site uses HTML, CSS and plain JavaScript. No package installation is required. Clipboard access depends on the browser and origin. A manual copy prompt appears if access fails.

## Project links

| Fragment | Project | Public work |
| --- | --- | --- |
| `#space-connex` | SPACE CONNEX | [Website](https://spaceconnex.io/) |
| `#smart-laundromat` | Smart Laundromat | [Web](https://github.com/flookzajaju/smart-laundromat) · [Firmware](https://github.com/flookzajaju/smart-laundromat-iot) |
| `#iconnex-thailand` | Iconnex Thailand | [Website](https://iconnexthailand.com/) |
| `#fd-expo` | FD EXPO 2026 | Event screenshots and booth photography |
| `#equipment` | Equipment borrowing | Internal tool walkthrough |

Use `#work` for the project list and `#polaroids` for the photo desk. Hash links share the home page's Open Graph preview.

## Editing

- `js/projects.js` contains project data, gallery captions, section headings and photo notes.
- `js/details.js` renders the architecture diagrams for SPACE CONNEX and Smart Laundromat.
- `js/translations.js` contains Thai and English UI text. Portrait and gallery controls are in `js/animations.js`.
- `js/main.js` renders the views. `js/navigation.js` handles routes, dialogs and copying.
- `css/main.css` contains the base styles and `css/portfolio.css` adds project and responsive layouts. The main portfolio design is in `css/studio.css`. Local Space Grotesk and Anuphan fonts include their licenses in `fonts/`.
- Edit `documents/resume.html` and print to A4 PDF without browser headers or footers. Save as `documents/Peeraphat-Lampoothong-Resume.pdf`.

## Deployment

Vercel runs `node build.mjs` and serves `dist/`. Set `SITE_URL` to the public origin for a custom domain. The default is `https://peerapat-portfolio-utcc.vercel.app/`. The build generates the canonical URL, absolute preview image URL and a sitemap for the single HTML page.

Before sharing, open the production URL in a signed-out browser and confirm the resume download, both languages and project links work. Review the project images for company or attendee information before publishing updates.
