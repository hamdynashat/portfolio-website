# Hamdy Nashat · Flutter Developer Portfolio

Ultra-modern, interactive single-page portfolio for **Hamdy Nashat** (Flutter Developer & Software Engineer, Giza, Egypt). Built as dependency-light static HTML5/CSS/JS for instant GitHub Pages deployment.

## Stack

- **Semantic HTML5** · single page, SEO + Open Graph meta
- **Modern CSS3** · custom design tokens, glassmorphism, aurora gradients, dot-grid atmosphere, dark/light themes
- **Vanilla JavaScript (ES6+)** · zero frameworks, zero build step
- **Font Awesome 6.5** + Google Fonts (Bricolage Grotesque, Schibsted Grotesk, JetBrains Mono)

## Sections

1. **Hero & Identity** · status badge (DEPI Round 5), typed role rotator, elevator pitch, CTAs (`Explore Projects` / `Download CV` / `Contact Me`), social rail, glass portrait card with floating tech chips
2. **Core Metrics** · animated counters: 3.5/4.0 GPA · +230 DEPI hours · 5+ projects · AppOut Top-10 finalist
3. **Technical Skills Matrix** · 6 interactive category cards with skill badges + language meters
4. **Projects Showcase** · filter tabs (*All / Mobile Apps / Research & Systems*): FocusFlow, CSL, Pixelify, FlexiFair, Tasabee7, Siyar Al-Sahaba
5. **Verified Credentials** · 8 certificates with lightbox preview modal (PDF viewer / image) + direct download
6. **Experience Timeline** · DEPI Round 5 (current), Digitera, DEPI Round 3
7. **Extracurricular** · AppOut Hackathon, Ibda'a Festival, GDG Cairo DevFest
8. **Contact & Footer** · one-click copy-email card, WhatsApp/call cards, CV download strip, back-to-top button

## Structure

```
portfolio-website/
├── index.html              # Single-page markup
├── styles.css              # Design system (dark/light tokens)
├── script.js               # Interactions (no dependencies)
└── assets/
    ├── cv/Hamdy_Nashat_CV.pdf      # Resume (all CTAs point here)
    ├── certs/                      # 8 verified certificate files
    └── img/profile.jpg             # Profile photo (local)
```

## Features

- Dark/light theme toggle with `localStorage` persistence (respects OS preference on first visit)
- Scroll-spy navigation + mobile glass dropdown menu
- IntersectionObserver reveal animations and count-up metrics
- Project category filtering with enter animations
- Certificate lightbox modal (Esc / backdrop close, focus management)
- Copy-to-clipboard email card with toast feedback (secure-context aware)
- Scroll progress bar, cursor spotlight on cards, background parallax
- Fully responsive, mobile-first; honors `prefers-reduced-motion`

## Local Development

Open `index.html` directly, or serve:

```
python -m http.server 8000
```

## Deployment (GitHub Pages)

Push to a repo branch and enable **Settings → Pages → Deploy from branch**. No build step required.

## Contact

- Email: hamdynashat125@gmail.com
- Phone/WhatsApp: +20 101 065 4317
- LinkedIn: [linkedin.com/in/hamdynashat](https://linkedin.com/in/hamdynashat)
- GitHub: [github.com/hamdynashat](https://github.com/hamdynashat)
