# Dhruvrajsingh Rathore — Portfolio

React + Vite portfolio website.

## Run it
```bash
npm install
npm run dev      # open http://localhost:5173
```

## Edit your details
Everything (name, roles, skills, experience, projects, links, email) lives in **`src/data.js`**.
- Replace the placeholder email, LinkedIn and Instagram, then set `showSampleNote: false`.
- Paste your Canva / Figma links into the matching projects (`link: ''` shows "Link coming soon").
- Put `resume.pdf` in a `public/` folder and set `resume: '/resume.pdf'` to show a Download CV button.

## Deploy (free) on Vercel
1. Push this folder to GitHub (e.g. `Tech-DSRathore/portfolio`).
2. On vercel.com → New Project → import the repo → Framework: Vite → Deploy.

## Files
- `src/App.jsx` — all sections (Nav, Hero, About, Skills, Experience, Projects, Contact, Footer)
- `src/HeroArt.jsx` — hero illustration (SVG)
- `src/index.css` — all styling
- `src/data.js` — your content
