# Khit Like Co., Ltd. — Vanilla Web Stack

Zero-dependency static HTML5, CSS3, and Vanilla ES6+ transformation of `Source/khitlike.com` prepared for Vercel static hosting and offline/local preview.

## Directory Structure

```text
khitlike.com_vanilla/
├── assets/
│   ├── css/
│   │   ├── theme.css        # Centralized :root design tokens & gradients
│   │   └── style.css        # 5-track CSS Grid, keyframes, responsive layout & dialog styles
│   ├── images/              # Extracted KL emblem PNGs, watermark, and 11 product photos
│   └── js/
│       └── lightbox.js      # Native <dialog> product lightbox + WCAG 2.2.2 marquee toggle
├── index.html               # Semantic HTML5 single-page catalog
├── 404.html                 # Branded custom 404 error document
├── vercel.json              # cleanUrls: true, trailingSlash: false, immutable asset headers
├── DESIGN.md                # Standardized 6-section design system specification
└── README.md                # Project documentation & transformation changelog
```

## Transformation Highlights

- **Flash Elimination**: Replaced `logo.swf` and `importer&exporter.swf` with extracted lossless PNG emblem layers, semantic `<h1>`, and GPU-composited CSS `@keyframes` respecting `prefers-reduced-motion`, plus an accessible pause/play toggle on the `"Importer & Exporter"` banner.
- **Security Sanitization**: Purged injected hidden pharmaceutical SEO spam links (`ambien`, `buy xanax`) from `index.html`, along with `.git/`, `.htaccess`, `.user.ini`, `.well-known/`, FrontPage `_vti_*` metadata, and OS cache files (`Thumbs.db`, `desktop.ini`).
- **Modern Layout & Gradients**: Migrated `Table_01` and ImageReady slices (`no_01..04.jpg`, `homepage(update)_*.jpg`) to CSS Grid and exact `linear-gradient()` tokens, with responsive mobile reflow (`<= 993px`).
- **Interactive Polish**: Added clickable `tel:` / `mailto:` links, literal relative `index.html` navigation, and a zero-dependency `<dialog closedby="any">` product photo lightbox.
- **Analytics Note**: `Source/khitlike.com` contained no Statcounter or Google Analytics tracking tags; none were added.

## Local Preview

```bash
cd Transformed/khitlike.com_vanilla
python -m http.server 8080
```

Then open `http://localhost:8080/index.html` (or open `index.html` directly via `file:///`).
