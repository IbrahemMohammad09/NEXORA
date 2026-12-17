# NEXORA

A multi-page website for a digital systems and software brand. NEXORA has a dark, responsive design with an animated particle background, and pages for services, about, contact and legal information.

## Features
- Pages: Home, Services, individual service pages, About Us, Contact Us, Privacy Policy, Terms of Service and a 404 page.
- Home page sections: hero, solutions, why choose us, process, tech and industries, FAQ and a call to action.
- Responsive navbar with a mobile menu and active-link highlighting.
- Contact form that opens the visitor's email app with the message prefilled (no backend needed).
- Scroll-reveal animations, accordion FAQ, back-to-top button and per-page browser titles.
- Animated particle and glow background using tsparticles.

## Tech stack
- React 19 and Vite 6
- React Router (`HashRouter`, so it works on GitHub Pages)
- Tailwind CSS 4
- tsparticles and OGL
- Lucide React icons

## Getting started
```bash
git clone https://github.com/IbrahemMohammad09/NEXORA.git
cd NEXORA
npm install
npm run dev
```

Vite prints the local development URL in the terminal (it ends in `/NEXORA/`).

## Available scripts
- `npm run dev` — start the development server.
- `npm run build` — create a production build in `dist/`.
- `npm run preview` — preview the production build.
- `npm run lint` — run ESLint.

## Routes
| URL | Page |
| --- | --- |
| `/#/` | Home |
| `/#/services` | Services |
| `/#/services/:slug` | Service detail |
| `/#/about` | About Us |
| `/#/contact` | Contact Us |
| `/#/privacy` | Privacy Policy |
| `/#/terms` | Terms of Service |

## Project structure
- `src/App.jsx` — router, background and page layout.
- `src/pages/` — one file per page.
- `src/sections/` — large page sections (hero, solutions, highlights).
- `src/component/` — shared components (navbar, footer, buttons, FAQ, reveal animation).
- `src/data/` — editable content: `solutions.js` (services), `content.js` (features, process, tech, FAQ), `links.js` (navigation), `legal.js` (legal text).
- `src/hooks/` — shared hooks.
- `public/` — static assets.

## Customising content
- Add or edit a service in `src/data/solutions.js`. The cards, menu, services page and detail pages update automatically.
- Replace the placeholder email, phone and address in `src/pages/Contact.jsx`.
- Replace the placeholder statistics in `src/pages/About.jsx`.
- Review and complete the starter legal text in `src/data/legal.js` before publishing. It is not legal advice.

## Deployment
A GitHub Pages workflow is in `.github/workflows/deploy.yml`. The site uses `base: '/NEXORA/'` in `vite.config.js`, so change that if the repository name changes. Check the repository's Pages settings before deploying.

## License
No license is specified. Contact the repository owner before reuse or redistribution.
