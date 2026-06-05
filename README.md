# Safe 'N' Save — Portfolio 2.0

Khulna Division's largest supermarket chain. A premium portfolio website built with pure HTML, CSS, and vanilla JS.

## Project Structure

```
safe-n-save-portfolio-2.0/
│
├── index.html              # Entry point / Home page (EN)
│
├── assets/
│   ├── css/
│   │   ├── theme.css       # Design system (colours, typography, layout, nav, footer)
│   │   └── components.css  # Section & component styles
│   ├── js/
│   │   └── app.js          # Shared JS: nav/footer injection, reveal, counters, lang toggle
│   └── images/             # All image assets
│
├── pages/
│   ├── en/                 # English pages
│   │   ├── story.html
│   │   ├── family.html
│   │   ├── offerings.html
│   │   ├── visit.html
│   │   ├── journal.html
│   │   └── journal/        # Journal articles (EN)
│   │       ├── journal-1.html
│   │       ├── journal-2.html
│   │       ├── journal-3.html
│   │       ├── journal-4.html
│   │       ├── journal-5.html
│   │       └── journal-6.html
│   └── bn/                 # Bangla (বাংলা) pages
│       ├── index-bn.html
│       ├── story-bn.html
│       ├── family-bn.html
│       ├── offerings-bn.html
│       ├── visit-bn.html
│       ├── journal-bn.html
│       └── journal/        # Journal articles (BN)
│           └── journal-1-bn.html … journal-6-bn.html
│
├── uploads/                # Uploaded media assets
├── archive/                # Legacy v1 files (for reference)
└── README.md
```

## Running Locally

```bash
python3 -m http.server 8081
```

Then open [http://localhost:8081](http://localhost:8081)

> **Note:** The site uses root-relative paths (`/assets/…`, `/pages/…`) so it must be served via a local server — opening HTML files directly in the browser will not work.

## Design

- **Dark glassmorphism** aesthetic — warm near-black background, cream & red-gold palette
- **Montserrat** typeface throughout
- Animated floating logo, drifting orbs, scroll-reveal, animated counters
- Bilingual EN ↔ বাংলা language toggle
- Fully responsive (mobile menu, fluid type)
