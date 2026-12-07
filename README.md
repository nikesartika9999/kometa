# KOMETA Website (static, no build)

Plain HTML/CSS/JS — **no npm, no build, no paid services**. Runs on free GitHub Pages.

## Deploy to GitHub Pages (free)
1. Create a repo on GitHub, upload all files in this folder (keep `index.html` at repo root).
2. Settings → Pages → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save.
3. Site goes live at `https://<username>.github.io/<repo>/` (1–2 minutes).

## Run locally
Open `index.html` in a browser (or `python3 -m http.server`).

## Edit content
- All content/bilingual text is in `app.js`, section **DATA**. Format: `"Indonesian|English"`.
- Projects: edit `PROJ` (currently placeholders). Add only verified data.
- Photos: put `assets/hero.jpg` (hero background). Sector card photos: add `<img>` in `sectors()` when you have licensed images.
- Colors: CSS variables at top of `style.css`. KOMETA Mart uses its own navy/orange palette.

## Forms
Demo mode only — messages are **not** delivered. To go live, connect a free form service (e.g. Formspree/Web3Forms): in `bind()` replace the demo success with a `fetch()` POST to the service URL.

## Not included (by design / to keep it lean)
Dropdown submenus, real photography, real project data, real contact details. All marked as placeholders.
