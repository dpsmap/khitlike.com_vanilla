# DESIGN.md: Khit Like Co., Ltd. Design System Specification

> **Project**: Khit Like Co., Ltd. (`khitlike.com_vanilla`)  
> **Source Baseline**: `Source/khitlike.com`  
> **Standard**: Vanilla Web Stack Architecture, Zero-Dependency CSS Custom Properties, Semantic HTML5  
> **Governance**: Conforms strictly to [AGENTS.md](file:///c:/MINE/IDES/Antigravity/VanillaStackTransformation/AGENTS.md) and [agents/rules/design-system.md](file:///c:/MINE/IDES/Antigravity/VanillaStackTransformation/agents/rules/design-system.md)

---

## 1. Visual Identity & Brand Philosophy

Khit Like Co., Ltd. is a Myanmar agricultural import/export trading company (established 1989) in Latha Township, Yangon, specializing in Pulses & Beans and Myanmar White Rice. The visual identity presents a warm, sunlit commodity catalog framed by repeating brand watermark rails.

### Core Visual Tenets
- **Sunlit Commodity Warmth**: Anchored by a cream canvas (`#ffffcc`) paired with four distinct pastel vertical gradient cards in the center column (warm gold `#f6c47b`, lavender `#ecbff6`, fresh mint `#bffade`, and leafy sage `#74af6b`), distinguishing company overview, address, electronic contact, and Myanmar White Rice.
- **Deep Crimson Authority**: High-contrast deep crimson (`#880e0a`) governs all product labels, body copy, and the grounding footer bar, complemented by coral red (`#dd4a57`) for the `"Importer & Exporter"` role banner and the red geometric `KL` emblem.
- **Classic Merchant Directness**: Clean sans-serif (`Arial`, `Tahoma`, `Verdana`) paired with bold `Arial Black` corporate wordmark typography creates a straightforward, scannable single-page trade showcase.
- **Boxed Watermark Framing**: A centered `994px` catalog frame flanked by `logo-watermark.jpg` rails creates an unmistakable corporate stationery presentation on desktop viewports while gracefully reflowing on mobile screens.

---

## 2. Design Tokens (`:root` CSS Custom Properties)

The following centralized tokens are declared in `assets/css/theme.css` and govern all layout, typography, gradients, and interactive components across the site:

```css
:root {
  /* Brand & Accent Colors */
  --color-brand-crimson: #880e0a;
  --color-brand-crimson-alt: #8d090b;
  --color-brand-coral: #dd4a57;
  --color-link-blue: #0331f7;
  --color-link-blue-hover: #374df3;
  --color-text-dark: #000000;

  /* Surface & Canvas Colors */
  --color-body-bg: #ffffff;
  --color-canvas-cream: #ffffcc;
  --color-hero-bg: #ffffff;
  --color-footer-bg: #880e0a;
  --color-footer-text: #ffffff;
  --color-footer-link: #ffffcc;
  --color-footer-link-hover: #ffffff;

  /* Center Panel Vertical Gradients (sampled from source no_01..no_04.jpg) */
  --gradient-panel-export: linear-gradient(180deg, #f6c47b 0%, #fadda5 50%, #fcfad3 100%);
  --gradient-panel-address: linear-gradient(180deg, #ecbff6 0%, #f3d8eb 50%, #f9f3dd 100%);
  --gradient-panel-contact: linear-gradient(180deg, #bffade 0%, #d2f9da 50%, #f0fcd8 100%);
  --gradient-panel-rice: linear-gradient(180deg, #74af6b 0%, #9bc36d 50%, #d2df6d 100%);

  /* Typography */
  --font-family-base: Arial, Tahoma, Verdana, sans-serif;
  --font-family-display: "Arial Black", "Arial Bold", Gadget, sans-serif;
  --font-size-base: 18px;
  --font-size-hero-title: clamp(28px, 6.8vw, 45px);
  --font-size-marquee: 18px;
  --font-size-lead: clamp(19px, 3vw, 22px);
  --font-size-footer: 11px;
  --line-height-base: 25px;
  --line-height-lead: 30px;

  /* Layout Dimensions */
  --layout-max-width: 994px;
  --rail-left-width: 99px;
  --col-left-width: 164px;
  --col-center-width: 450px;
  --col-right-width: 176px;
  --rail-right-width: 93px;
  --product-thumb-size: 156px;
  --rice-thumb-width: 145px;
  --rice-thumb-height: 140px;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --gap-panel-1: 26px;
  --gap-panel-2: 24px;
  --gap-panel-3: 30px;

  /* Radii, Shadows & Transitions */
  --radius-sm: 4px;
  --radius-md: 8px;
  --shadow-card-hover: 0 6px 18px rgba(136, 14, 10, 0.16);
  --shadow-lightbox: 0 20px 50px rgba(0, 0, 0, 0.45);
  --transition-fast: 0.2s ease;
}
```

---

## 3. Color Palette & Typography Specification Tables

### 3.1 Color Palette Table

| Token Variable | Hex / Value | RGB Equivalent | Primary Role / Semantic Usage |
| :--- | :--- | :--- | :--- |
| `--color-brand-crimson` | `#880e0a` | `rgb(136, 14, 10)` | Primary text color, product captions, headings, footer background, lightbox border |
| `--color-brand-crimson-alt` | `#8d090b` | `rgb(141, 9, 11)` | Hover fill on 404 return CTA button |
| `--color-brand-coral` | `#dd4a57` | `rgb(221, 74, 87)` | `"Importer & Exporter"` scrolling banner text (extracted from `importer&exporter.swf`) |
| `--color-link-blue` | `#0331f7` | `rgb(3, 49, 247)` | Email (`mailto:`) and website hyperlinks on light surface |
| `--color-link-blue-hover` | `#374df3` | `rgb(55, 77, 243)` | Hover/focus state for standard hyperlinks |
| `--color-text-dark` | `#000000` | `rgb(0, 0, 0)` | Hero company wordmark (`"Khit Like Co., Ltd."`) |
| `--color-body-bg` | `#ffffff` | `rgb(255, 255, 255)` | Outer page backdrop and hero header background |
| `--color-canvas-cream` | `#ffffcc` | `rgb(255, 255, 204)` | Main catalog shell surface, panel gaps, lightbox background |
| `--color-footer-text` | `#ffffff` | `rgb(255, 255, 255)` | Copyright text in `#880e0a` footer |
| `--color-footer-link` | `#ffffcc` | `rgb(255, 255, 204)` | High-contrast footer `DPS` link color on crimson background |
| `--gradient-panel-export` | `#f6c47b` → `#fadda5` → `#fcfad3` | `rgb(246,196,123)` → `rgb(252,250,211)` | Company overview card vertical gradient |
| `--gradient-panel-address` | `#ecbff6` → `#f3d8eb` → `#f9f3dd` | `rgb(236,191,246)` → `rgb(249,243,221)` | Contact address card vertical gradient |
| `--gradient-panel-contact` | `#bffade` → `#d2f9da` → `#f0fcd8` | `rgb(191,250,222)` → `rgb(240,252,216)` | Email and website card vertical gradient |
| `--gradient-panel-rice` | `#74af6b` → `#9bc36d` → `#d2df6d` | `rgb(116,175,107)` → `rgb(210,223,109)` | Myanmar White Rice showcase panel vertical gradient |

### 3.2 Typography System & Typographic Scale

- **Primary Body Font**: `Arial, Tahoma, Verdana, sans-serif` (corrected from source typo `aril`).
- **Display Wordmark Font**: `"Arial Black", "Arial Bold", Gadget, sans-serif` (extracted from `logo.swf` `DefineFont2`).

| Element / Class | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Color Token |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `.hero-title` (`h1`) | `--font-family-display` | `45px` / `clamp(28px, 6.8vw, 45px)` | `900` | `1.05` | `--color-text-dark` |
| `.export-lead` | `--font-family-base` | `22px` / `clamp(19px, 3vw, 22px)` | `400` | `30px` | `--color-brand-crimson` |
| `.marquee-track` | `--font-family-base` | `18px` | `700` | `1` | `--color-brand-coral` |
| `body`, `.info-panel` | `--font-family-base` | `18px` / `16px` (`<=480px`) | `400` / `700` | `25px` / `22px` | `--color-brand-crimson` |
| `.product-label-cell`, `.rice-label` | `--font-family-base` | `18px` / `16px` (`<=480px`) | `700` | `25px` / `22px` | `--color-brand-crimson` |
| `.site-footer` | `--font-family-base` | `11px` | `700` | `1.5` | `--color-footer-text` |

---

## 4. Spacing, Border Radii & Elevation / Shadow Systems

- **Spatial System**:
  - Container max-width: `994px` centered on `#ffffff` backdrop.
  - Center column panel height: `min-height: 156px` with `12px 18px` padding; panel vertical spacers: `26px` (`--gap-panel-1`), `24px` (`--gap-panel-2`), `30px` (`--gap-panel-3`).
  - Product thumbnails: `156x156px` on desktop/tablet (`140x140px` at `<= 480px`); White Rice thumbnail: `145x140px`.
- **Border Radii**:
  - `--radius-sm` (`4px`): Marquee toggle button, 404 CTA button, lightbox preview image.
  - `--radius-md` (`8px`): Native `<dialog>` lightbox frame and 404 card container.
- **Elevation & Shadows**:
  - Resting state: Flat catalog grid matching the original 2008 print-like layout.
  - Interactive hover/focus on product thumbnails: `--shadow-card-hover` (`0 6px 18px rgba(136, 14, 10, 0.16)`) with `-2px` vertical lift.
  - Modal lightbox: `--shadow-lightbox` (`0 20px 50px rgba(0, 0, 0, 0.45)`) over `rgba(0, 0, 0, 0.65)` blurred backdrop.

---

## 5. Layout Architecture & Responsive Breakpoints

- **Desktop (`>= 994px`)**: 5-track CSS Grid (`99px | minmax(0, 1fr) | 450px | minmax(0, 1fr) | 93px`) matching the original `Table_01` proportions (`99 | 164 | 450 | 176 | 93`). Left and right `logo-watermark.jpg` rails span rows `1 / 12`. Five bean products flank the left column (`col-left`), five flank the right (`col-right`), and Myanmar White Rice sits in the bottom center cell above the `30px` crimson footer (`grid-column: 2 / 5`).
- **Tablet & Mobile (`<= 993px`)**: Decorative side watermark rails and vertical spacer gaps hide; `.catalog-shell` switches to a 2-column grid with the hero, marquee, and 3 info panels spanning full width (`1 / -1`) at the top, followed by all 10 bean products in a clean 2-column grid (`rows 6–15`), Myanmar White Rice spanning full width (`rows 16–17`), and the footer (`row 18`).
- **Small Phones (`<= 480px`)**: Base font steps down from `18px` to `16px`, grid column gap narrows to `8px`, and bean thumbnails adjust to `140x140px` so both columns fit cleanly inside `320px–375px` viewports with zero horizontal overflow.

| Breakpoint | Grid Columns | Side Rails | Hero & Info Panels | Product Grid |
| :--- | :--- | :--- | :--- | :--- |
| `>= 994px` (Desktop) | `99px 1fr 450px 1fr 93px` | Visible (`repeat-y`) | Center column (`col 3`) | 5 left + 5 right + 1 center |
| `<= 993px` (Tablet/Mobile) | `repeat(2, minmax(0, 1fr))` | Hidden | Full-width stacked at top | 2-column grid + full-width Rice |
| `<= 480px` (Small Phone) | `repeat(2, minmax(0, 1fr))` | Hidden | Fluid `clamp()` typography | `140x140px` thumbs, `8px` gap |

---

## 6. Modernization & Architectural Upgrade Changelog

1. **Flash (`.swf`) Binary Extraction & CSS Keyframe Replacement**:
   - Decoded `logo.swf` (CWS v6, 19 frames @ 12fps) and extracted its 4 lossless bitmap components (`kl-part-left.png`, `kl-part-top.png`, `kl-part-bottom.png`, `kl-part-right.png`) plus `"Khit Like Co., Ltd."` (`Arial Black`, 45px, `#000000`), replacing `<object>`/`<embed>` with semantic HTML5 and GPU-composited `@keyframes` (`transform: translate3d(...)`).
   - Decoded `importer&exporter.swf` (CWS v8, 50-frame sprite @ 12fps) and replaced it with a pure CSS `@keyframes` scrolling marquee (`#dd4a57`, `18px` Arial) equipped with a WCAG 2.2.2 pause/play toggle button and `@media (prefers-reduced-motion: no-preference)` gating.
2. **Table & ImageReady Slice Decoupling**:
   - Replaced the 11-row nested HTML `<table>` (`#Table_01`) with a semantic 5-track CSS Grid layout.
   - Replaced 1px background JPEGs (`no_01.jpg`–`no_04.jpg`) and solid `#ffffcc` spacer JPEGs (`homepage(update)_13/19/25.jpg`) with exact CSS `linear-gradient()` tokens and semantic CSS spacing.
3. **Security Sanitization & Metadata Purge**:
   - Removed hidden pharmaceutical SEO spam links (`altimetonline.com` / `voquette.com`) from `index.html`.
   - Purged `.git/`, `.htaccess`, `.user.ini`, `.well-known/`, FrontPage `_vti_cnf/` and `_vti_pvt/` directories, `Thumbs.db`, `desktop.ini`, unused PSD slices, and duplicate unreferenced bean images.
4. **Asset & Accessibility Modernization**:
   - Optimized oversized `rice 4.jpg` (`1200x1200`, 676 KB) to `assets/images/rice-4.jpg` (`800x800`, ~91 KB progressive JPEG).
   - Fixed CSS typos (`font-family: aril` → `Arial`, `text-weight: bold` → `font-weight: 700`), upgraded footer `DPS` link color to `#ffffcc` on `#880e0a` for WCAG contrast, added `tel:` links, updated website link to literal `index.html`, and added a zero-dependency accessible `<dialog closedby="any">` product lightbox (`assets/js/lightbox.js`) with Safari backdrop-click fallback.
