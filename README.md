# Jugensing Tokbi — Portfolio

A minimalist, editorial, black-and-white personal portfolio website for **Jugensing Tokbi**, web developer, SEO specialist and educator.

**Build system: Vite** (React + TypeScript + Tailwind CSS).

## Tech stack

- [Vite](https://vite.dev/) — build tool and dev server
- React 18 + TypeScript
- Tailwind CSS 3
- No UI libraries, no animation libraries — hover/scroll effects are done with CSS transitions and the native `IntersectionObserver` API

## Project structure

```
jugensing-portfolio/
├── index.html                 # HTML entry point + SEO/OG/JSON-LD meta tags
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
├── public/
│   └── images/
│       ├── portrait.jpg       # primary hero portrait
│       └── brand.jpg          # "HEY JUGEN" brand image (used in brand statement section)
└── src/
    ├── main.tsx                # React root
    ├── App.tsx                 # composes all sections
    ├── index.css                # Tailwind directives, fonts, global/custom CSS
    ├── data/
    │   └── content.ts          # all site copy/data, separated from UI
    ├── hooks/
    │   └── useReveal.ts        # scroll-reveal IntersectionObserver hook
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Services.tsx
        ├── Experience.tsx
        ├── Skills.tsx
        ├── Projects.tsx
        ├── BrandStatement.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        └── ui/
            ├── Button.tsx
            ├── Eyebrow.tsx
            └── Reveal.tsx
```

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

```bash
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deploy to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Jugensing Tokbi portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy to Vercel

1. Push the repo to GitHub (above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects the **Vite** framework preset. Confirm these settings (they're the defaults):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

No environment variables or extra config are required — the site is fully static.

### Custom domain

After deployment, add your domain under Project → Settings → Domains in Vercel, then update the DNS records it gives you.

### Updating the canonical/OG URL

`index.html` currently uses `https://jugensingtokbi.com/` as a placeholder canonical URL and Open Graph URL. Update these two values once you know the real deployed domain:

```html
<link rel="canonical" href="https://YOUR-DOMAIN/" />
<meta property="og:url" content="https://YOUR-DOMAIN/" />
```

## Notes

- `strict` mode in `tsconfig.json` is relaxed (`"strict": false`) to keep the component code lightweight for a static content site. Tighten it later if the codebase grows.
- Images are served from `public/images/` as static files (not inlined), so the browser caches them separately from the JS bundle.
- All animations respect `prefers-reduced-motion`.
