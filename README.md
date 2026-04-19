# Erez Dafni — Portfolio

A modern, single-page portfolio for **Erez Dafni**, Product Analyst.
Built with plain HTML + [Tailwind CSS](https://tailwindcss.com/) (via CDN) and a tiny vanilla-JS file. **No build step.**

Live: _coming soon — deploy via GitHub Pages_.

## Project structure

```
my-new-portfolio/
├── index.html              # Main single-page portfolio
├── projects/
│   ├── sql.html            # Earlier work — SQL snippets
│   └── tableau.html        # Earlier work — Tableau football analytics
├── assets/
│   ├── css/styles.css      # Small custom tweaks layered on Tailwind
│   ├── js/main.js          # Mobile nav, theme toggle, scroll reveal
│   ├── images/             # Profile photo + project screenshots
│   └── cv/                 # CV PDF for the "Download CV" button
├── README.md
└── .gitignore
```

## Editing the site

Just open any `.html` file in a text editor and edit the content directly. There's nothing to compile or build.

Common edits:

- **Update the headline / about text** — open `index.html` and search for the section you want (`<!-- Hero -->`, `<!-- About -->`, etc.).
- **Add a new role to the timeline** — copy one of the `<li>` blocks inside `<!-- Experience -->` and adjust.
- **Swap the profile photo** — replace `assets/images/erez.png`.
- **Update the CV** — replace `assets/cv/Erez-Dafni-CV-2026.pdf` (keep the same filename, or update the link in `index.html`).
- **Change the accent color** — edit the `accent` palette in the `tailwind.config` block at the top of each HTML file (it's a small Sky/Sky-blue palette by default).
- **Toggle dark mode default** — by default the site follows the OS theme. Users can flip it via the moon/sun button in the nav.

## Local preview

You can just double-click `index.html` to open it in your browser.

For a closer-to-production preview (so the relative paths and project pages all work cleanly), run a tiny local server:

```bash
# From the my-new-portfolio/ folder
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a new GitHub repo (e.g. `edafni/portfolio`).
2. Push this folder to it:

   ```bash
   cd my-new-portfolio
   git init
   git add -A
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/edafni/portfolio.git
   git push -u origin main
   ```

3. On GitHub, go to **Settings → Pages**, and set the source to `Deploy from a branch` → `main` / `(root)`.
4. Your site will be live at `https://edafni.github.io/portfolio/` within a minute or two.

## Tech notes

- **Tailwind CSS** is loaded from a CDN (`https://cdn.tailwindcss.com`) for zero-build simplicity. For a production-grade setup later, switching to the Tailwind CLI or a static site generator (e.g. Astro) is straightforward.
- **No external JS libraries** — just one small `main.js` (~60 lines).
- **Accessible** — semantic HTML, keyboard focus styles, skip-to-content link, alt text on images, ARIA labels on icon buttons.
- **Responsive** — works from ~360px mobile up through wide desktops.
- **Respects `prefers-reduced-motion`** — animations are disabled for users who request it.
