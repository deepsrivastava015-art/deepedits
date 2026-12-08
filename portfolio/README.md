# Deep Srivastava — Cinematic Video Editor Portfolio

A premium, cinematic, fully-static personal portfolio built with **HTML, CSS, and Vanilla JavaScript** — zero frameworks, zero build steps. Ready to deploy to Netlify in one drag-and-drop.

## ✨ Features

- **Cinematic dark mode** (default) with smooth, **persistent Light/Dark toggle** (localStorage)
- Split **Hero** with framed profile, REC timecode tape, and an intriguing cinematic quote
- **About** section with skills chips
- **Portfolio with switchable tabs** (no reload):
  - Shorts (6 vertical 9:16)
  - Long-form (4 horizontal 16:9)
  - Motion Graphics (4 horizontal 16:9)
- Hover effects, play-button overlays, and **YouTube lightbox modal** (Esc / click-outside to close)
- **Netlify-ready contact form** (`data-netlify="true"`, hidden form-name input, honeypot)
- Form validation (name + valid email required)
- Smooth scroll, scroll-reveal animations
- Fully responsive (desktop-first, optimized down to mobile)
- SEO meta tags (title, description, OG, Twitter)
- Semantic HTML, accessible labels, keyboard support

## 🚀 Deploy to Netlify

1. Drag-and-drop this folder onto https://app.netlify.com/drop
2. Or connect via Git — Netlify auto-detects the static site (`netlify.toml` included)
3. Form submissions appear in **Netlify → Forms → contact**

## 🛠️ File Structure

```
portfolio/
├── index.html      # Markup + SEO meta + Netlify form attrs
├── style.css       # Cinematic theme tokens, layouts, animations
├── script.js       # Theme toggle, tabs, lightbox, form validation, reveals
├── netlify.toml    # Static publish config + security headers
└── README.md
```

## 🔧 Customize

- **Profile image**: replace the `<img>` `src` in the hero (`index.html` → `.hero-image`)
- **YouTube videos**: update each `<article class="video-card" data-id="...">` with real YouTube IDs (the thumbnail auto-pulls from `i.ytimg.com/vi/<ID>/hqdefault.jpg`)
- **Social links**: replace the `#` `href`s in the footer
- **Contact email**: update the `mailto:` link near the form
- **Colors**: tweak the `--accent` token in `:root` of `style.css`

## 🎨 Design Notes

- Fonts: **Bebas Neue** (impact name) + **Playfair Display** (cinematic italic) + **Inter** (UI)
- Accent: cinematic gold (`#E8B04B` dark / `#B8862A` light)
- Subtle film grain overlay + REC timecode tape for the editor's-room feel
