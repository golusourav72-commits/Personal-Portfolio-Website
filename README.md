# Personal Portfolio Website

A black-and-white, editorial-style personal portfolio built with **Next.js** and **Framer Motion**. It showcases my projects with a live demo frame, my AWS Student Builder Group Leader role, open-source work and community leadership.

🔗 **Live site:** https://sourav-portfolio-ruddy-nine.vercel.app
🔗 **LinkedIn:** [souravhptu](https://linkedin.com/in/souravhptu)
🔗 **GitHub:** [@golusourav72-commits](https://github.com/golusourav72-commits)

## About

I'm a second-year B.Tech Computer Science & Engineering student at Himachal Pradesh Technical University (HPTU), Hamirpur (2025–2029), aiming for SDE roles at top product companies. This portfolio highlights my full-stack projects, my role as an AWS Student Builder Group Leader (SBGL), my open-source journey (ECSoC 2026 and the road to GSoC 2027), and community work such as founding CoreDevs India and serving as GfG Campus Mantri.

## Features

- **Live project demo** — Signal Check shown inside a browser-style frame, with a "Try it live" button that loads the real deployed app
- **Dedicated AWS SBGL section** with role and certification highlights
- **Open-source roadmap** — ECSoC 2026 → GSoC 2027 → SDE internship
- Word-by-word headline reveals, scroll animations, cursor spotlight and a tech-stack marquee
- Numbered project list with hover-to-expand details
- Active-section highlighting in the navigation bar
- Fully responsive, with reduced-motion support
- All content in one file (`lib/data.js`) for easy updates

## Built With

- [Next.js](https://nextjs.org/) (App Router, static export)
- [React](https://react.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- Plain CSS — no UI framework
- Fonts: Archivo, Instrument Serif, Inter, JetBrains Mono

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Run Locally

```bash
git clone https://github.com/golusourav72-commits/Personal-Portfolio-Website.git
cd Personal-Portfolio-Website
npm install
npm run dev
```

Then open `http://localhost:3000`.

### Build

```bash
npm run build
```

This creates a static export in the `out/` folder.

## Customising

All text and links live in `lib/data.js`:

- `profile` — name, email, social links, resume path
- `featured` and `projects` — project details and demo links
- `aws`, `openSource`, `roles` — leadership and community sections
- `education` and `certifications`

To add your resume, place `resume.pdf` inside the `public/` folder.

## Folder Structure

```
├── app/
│   ├── layout.jsx       # fonts and page metadata
│   ├── page.jsx         # all sections of the page
│   └── globals.css      # styles
├── components/
│   ├── Motion.jsx       # reveal, headline, marquee, cursor and counter effects
│   ├── Nav.jsx          # floating navigation bar
│   └── Showcase.jsx     # browser frame with live project demo
├── lib/
│   └── data.js          # all portfolio content
├── public/              # static files (resume.pdf)
├── next.config.mjs
└── package.json
```

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub
2. Import it at [vercel.com](https://vercel.com) with **Add New → Project**
3. Keep the default settings and click **Deploy**

Every push to `main` redeploys automatically.

### GitHub Pages

1. Build with the repo path as the base path:
   ```bash
   BASE_PATH=/Personal-Portfolio-Website npm run build
   ```
   On Windows PowerShell, run `$env:BASE_PATH="/Personal-Portfolio-Website"` first, then `npm run build`.
2. Add an empty `.nojekyll` file inside `out/`
3. Publish the contents of `out/` to a `gh-pages` branch and set it as the Pages source

## Contact

- GitHub: [@golusourav72-commits](https://github.com/golusourav72-commits)
- LinkedIn: [souravhptu](https://linkedin.com/in/souravhptu)

## License

This project is open for reference. Feel free to fork it for inspiration, but please don't copy content directly.
