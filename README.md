# BAT OS — marketing site

Single-page marketing / evaluation-access site for [BAT OS](https://github.com/kadenlee1107/Bat_OS), a bare-metal Rust operating system for Apple M4 silicon.

This is the **editorial / nocturnal-mind** design — dark, serif-driven, with a Tweaks panel for live theme adjustment. Source artifacts originated from [Claude Design](https://claude.ai/design); content was reconciled against the actual OS state by a coding agent.

## Stack

- Plain HTML/CSS/JSX
- React 18 + ReactDOM via [unpkg](https://unpkg.com) CDN
- `@babel/standalone` does the JSX → JS transform in the browser — there is no build step
- Custom fonts: Instrument Serif, DM Serif Display, Cormorant Garamond, Newsreader, JetBrains Mono (all Google Fonts)

## Layout

```
index.html        — entry point; loads React + Babel + the four .jsx files
styles.css        — the entire stylesheet (~1100 lines)
app.jsx           — root component, routing, tweaks state, page transitions
brand.jsx         — shared building blocks: Cursor, Marquee, Magnetic, Reveal,
                    APPS data, BatMark SVG, LockScreen, ThumbArt
pages.jsx         — Home, Apps (Subsystems), About, Contact, CasePanel, Footer
tweaks-panel.jsx  — interactive theme controls (theme, accent, font, density,
                    thumb style, motion intensity, cursor style)
netlify.toml      — Netlify deploy config (publish = ".", security headers)
```

## Local preview

Any static-file server will do. Easiest:

```sh
cd /path/to/this/dir
python3 -m http.server 8765
# visit http://localhost:8765/
```

Or use `npx serve`, `caddy file-server`, etc.

## Deploy

Connected to [Netlify](https://netlify.com) via Git. Every push to `main` triggers a deploy; preview deploys on branch pushes. See `netlify.toml` for build config.

## Editing

- **Content / copy** lives mostly in `pages.jsx` (page text) and `brand.jsx` (`APPS` array — subsystem data).
- **Visual tokens** (fonts, accent colors, density) live in `app.jsx` (`TWEAK_DEFAULTS`, `ACCENT_OPTIONS`, `FONT_OPTIONS`).
- **Color palette** is currently the BAT OS cyan / green / amber / red set; defined as CSS vars `--signal` / `--signal-2` in `styles.css`.
- **Layouts** are in `styles.css`. The site is built around a 12-col work grid for the Apps page, a 60/1fr/auto/auto row grid for the home featured-guarantees list, and a 1280×800 aspect-ratio lock-screen mockup in the hero.
