# Podlinker landing

Public landing for Podlinker. It explains the people → podcasts → episodes discovery model without implying that a podcast follow is a listen or recommendation. Diagrams describe real product behavior without fabricated account or episode activity. Product decisions are canonical in [`podlinker/project`](https://github.com/podlinker/project).

Shared visual assets and the approved corporate identity direction live in [`podlinker/artwork/BRAND.md`](https://github.com/podlinker/artwork/blob/main/BRAND.md); this repository's [DESIGN.md](DESIGN.md) documents landing-specific implementation.

The site is static HTML/CSS/JS in Catalan, Spanish and English. No account data, tracking or signup is collected here. The landing does not link to the staging demo.

## Edit and preview

Edit translations in `scripts/build.py`, then run:

```sh
python3 scripts/build.py
python3 -m http.server 8000
```

Open `http://localhost:8000/`. The root route chooses a previously selected language, then the browser language, then Catalan. Only the language selector saves a preference locally (`podlinker-language-choice`); browser detection and direct visits do not. The old key is ignored because it also stored inferred languages. Each `/ca/`, `/es/` and `/en/` route has its own metadata and canonical URL. For visual changes, consult the approved shared direction in `podlinker/artwork/BRAND.md` and this repository's `DESIGN.md`.

Social preview images are committed as `assets/og-*.png`; `scripts/og.html?lang=ca|es|en` is their source. Regenerate all three at 1200×630 if the headline changes.

For Codex design checks, install Impeccable in the project (or link a local installation at `.agents/skills/impeccable`), then review and approve the project hook in Codex with `/hooks`. The hook skips checkouts without the project launcher.

## Publication

The canonical public site is `https://podlinker.com/`, served from the Podlinker test host as a separate static Caddy site. The deployment uses an independent release directory and does not replace `staging.podlinker.com`. `.github/workflows/pages.yml` also publishes the same static entry points, assets, robots file and sitemap to GitHub Pages on a push to `main`; its URL is `https://podlinker.github.io/landing/`. The older Next.js template files remain in the repository for now but are not built or shipped by that workflow.

Edit `BASE` in `scripts/build.py` when moving the canonical domain. The build regenerates the localized pages, `robots.txt` and `sitemap.xml`. The root-language redirect is an external script so the site works under Caddy's `script-src 'self'` policy. Do not set a GitHub Pages `CNAME`; DNS for `podlinker.com` points to the test host.
