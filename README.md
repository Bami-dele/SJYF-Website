# The SJYF Tribe — St. Jude's Youth Fellowship

The official website for St. Jude's Youth Fellowship, Omole Phase 1, Ikeja, Lagos.
Built as a fast, static, mobile-first site with no build step and no dependencies —
just HTML, CSS, and vanilla JavaScript.

## Features

- **Two pages** — a landing page (`index.html`) and a fellowship units page (`units.html`)
- **Prophetic declaration** section that updates monthly with a See More / See Less toggle
- **Leaders carousel** with 20 executives and clergy
- **Filterable gallery** (Harvest, Thanksgiving, Outreach, Football, Activities)
- **Fellowship units** — 8 units (Choir, Drama, Prayer & Word, Evangelism, Welfare,
  Ushering, Media, SJYF Tigers) each with a photo carousel and WhatsApp join link
- **Giving section** with copy-to-clipboard bank account details
- **Embedded Google Map** for directions
- **Responsive** down to the smallest phones, with a mobile hamburger menu
- **Accessible** — semantic HTML, ARIA labels, focus-visible outlines,
  `prefers-reduced-motion` support
- **Scroll reveal** animations via IntersectionObserver
- **Auto-updating** copyright year

## File Structure

```
youthChurch/
├── index.html              # Landing page
├── units.html              # Fellowship units page
├── README.md
├── optimize-images.py      # Batch image compression script
├── css/
│   ├── style.css           # Design system + all shared styles
│   └── pages.css           # Units page + gallery filter styles
├── js/
│   └── script.js           # All interactivity (menu, carousels, filters, etc.)
└── images/                 # All site photos
```

## Tech Stack

- Plain HTML5, CSS3, vanilla JavaScript (no frameworks, no build tools)
- Google Fonts: **Oswald** (headings) and **Figtree** (body)
- Python + Pillow for image optimization (optional, dev only)

## Running Locally

This is a static site, so you have a few options:

1. **Just open it** — double-click `index.html` to open in your browser.
2. **Live Server (recommended)** — if you use VS Code, install the "Live Server"
   extension, right-click `index.html`, and choose "Open with Live Server."
3. **Python dev server** — run `python -m http.server 8000` in the project root,
   then visit `http://localhost:8000`.

## Design System

All colors and core tokens live in `:root` at the top of `css/style.css`.

### Colors

| Variable | Hex | Usage |
|---|---|---|
| `--ink` | `#140d1c` | Dark section backgrounds, hero overlay, footer |
| `--purple` | `#5b2a86` | Primary brand — header, headings, buttons, accents |
| `--green` | `#5cc4b0` | Card top borders, focus outlines, highlights |
| `--green-dark` | `#1c7f6d` | Lead text, eyebrow labels, hover states |
| `--mint` | `#bfeadf` | Text on dark backgrounds |
| `--tint` | `#f4f0f8` | Alternating section backgrounds |
| `--white` | `#fff` | Card backgrounds, text on dark sections |
| `--text` | `#2b2433` | Default body text |
| `--muted` | `#5d5668` | Secondary / paragraph text |

### Fonts

- `--font-display`: `"Oswald", Impact, sans-serif` — headings, brand, leader names
- `--font-body`: `"Figtree", system-ui, ...` — everything else

### Other tokens

- `--shadow`: `0 10px 30px rgba(32, 14, 48, 0.10)` — card elevation
- `--radius`: `18px` — card and section corner radius
- `--header-h`: `68px` — fixed header height (62px on screens ≤ 420px)

## Image Optimization (`optimize-images.py`)

A standalone Python script that compresses all photos in `images/` to keep the
site fast. It is **not** part of the website — you run it manually before
deploying.

### What it does

- Reads every file in `images/` and writes optimized copies to `images-optimized/`
- Shrinks photos so the longest side is at most **1000px** (1600px for the hero
  photo `crowd2.jpeg`)
- Re-encodes JPEGs at quality 78 with progressive encoding
- Fixes EXIF orientation so phone photos aren't sideways
- Copies non-image files and `logo.jpg` unchanged
- Prints a before/after size report

### Requirements

```bash
pip install Pillow
```

### Usage

```bash
python optimize-images.py
```

The `images-old/` folder contains the original uncompressed photos.

## Updating Content

### Prophetic Declaration (monthly)

Edit the `#declaration` section in `index.html`:

- Update the eyebrow text, heading, intro paragraph, and anchor scripture
- Replace the image at `images/prophetic declaration2.jpg`
- Edit the full declaration text inside `#prophetic-extra`

### Leaders

Edit the `#leaders` carousel in `index.html`. Each leader is an `<article
class="leader">` block with a `.photo` (image + initials fallback) and
`.leader-info` (name + role).

### Fellowship Units

Edit `units.html`. Each unit is a `<section class="unit-section">` with:
- A numbered heading, description, and a "Join Unit" button
- A photo carousel (`<div class="stage">`)

### WhatsApp Join Links

WhatsApp links are managed in two places:

1. **`units.html`** — each "Join Unit" button has an `href` with a default link
2. **`js/script.js`** — the `UNIT_LEADERS` object overrides those links with the
   correct leader's number or WhatsApp QR/message link

To change a unit's WhatsApp contact, edit the corresponding entry in the
`UNIT_LEADERS` object in `js/script.js`. You can use a plain number
(`2348012345678`) or a full link (`https://wa.me/qr/...`).

### Bank Details

Edit the `#give` section in `index.html` — the account number, bank name, and
account name are all in the `.bank-details` block.

### Gallery

Edit the `#gallery` section in `index.html`. Each photo is a `<figure
class="g-item" data-cat="category">` with an `<img>` and `<figcaption>`.
Categories: `harvest`, `thanksgiving`, `outreach`, `football`, `activities`.

## Deployment

Since this is a static site, deploy by uploading the project folder to any
static host:

- **GitHub Pages** — push to a repo and enable Pages in settings
- **Netlify** — drag and drop the folder or connect a repo
- **Vercel** — connect a repo and deploy as a static site
- **Any web host** — upload via FTP

No environment variables or server configuration needed.

## Contact

- **Phone / WhatsApp:** +234 706 369 7174
- **Email:** saintjudesyouth@gmail.com
- **Instagram / TikTok:** @thesjyftribe
- **Address:** 13 Ademola Ajasa, Omole Estate Phase 1, Ikeja, Lagos State
