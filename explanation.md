# What We Did Today — Session Notes

Hey! If you're reading this, you just cloned the repo. This file walks you
through what the project is, what changed in the last session, and what you
need to know to pick up where we left off.

---

## The Project

This is the website for **The SJYF Tribe** — St. Jude's Youth Fellowship,
Omole Estate Phase 1, Ikeja, Lagos. It's a simple, fast, static site: no
frameworks, no build tools, no npm install. Just HTML, CSS, and vanilla
JavaScript.

There are two pages:

- **`index.html`** — the main landing page (about, prophetic declaration,
  empowerment, leaders, gallery, giving, visit, contact)
- **`units.html`** — the fellowship units page (Choir, Drama, Prayer & Word,
  Evangelism, Welfare, Ushering, Media, SJYF Tigers)

---

## What We Changed Today

### 1. Reorganized the JavaScript

**Before:** `script.js` sat loose in the project root alongside the HTML files.

**After:** We created a `js/` folder and moved the script inside it.

```
Before:                          After:
youthChurch/                    youthChurch/
├── index.html                   ├── index.html
├── units.html                   ├── units.html
├── script.js          →         ├── js/
└── ...                          │   └── script.js   ← moved here
                                 └── ...
```

Both HTML files were updated to point to the new path:

```html
<!-- Was: <script src="script.js" defer></script> -->
<script src="js/script.js" defer></script>
```

This keeps the project structure clean — scripts, styles, and images each
live in their own folders.

### 2. Styled the Browser Scrollbar

**Before:** The page used the browser's default scrollbar (wide, plain gray
on Windows).

**After:** We added a custom scrollbar that matches the site's purple brand
color.

The changes live in `css/style.css`:

- **Firefox** — two properties added to the `html` rule:
  ```css
  scrollbar-width: thin;
  scrollbar-color: var(--purple) var(--tint);
  ```
  This makes the scrollbar thinner and gives the thumb the purple color
  (`#5b2a86`) with a light lavender track (`#f4f0f8`).

- **Chrome / Edge / Safari** — new `::-webkit-scrollbar` rules added right
  after the `:focus-visible` rule:
  ```css
  ::-webkit-scrollbar {
    width: 8px;      /* down from the default ~15-17px */
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: var(--tint);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--purple);
    border-radius: 999px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--green-dark);
  }
  ```

  The thumb is purple and rounded. On hover it shifts to the darker teal
  (`--green-dark`).

**Important:** The carousels and galleries still hide their scrollbars
because those use more specific selectors (`scrollbar-width: none` and
`::-webkit-scrollbar { display: none }`). The global scrollbar style only
affects the main page scrollbar.

### 3. Created a README

We added `README.md` at the project root. It covers the full project:
features, file structure, how to run locally, the design system (colors,
fonts, tokens), the image optimization script, how to update content, and
deployment options.

Read it first when you need context on how things work.

### 4. Updated Image Placeholder Text

We changed the fallback text that shows when a photo is missing or fails to
load. Both `::before` pseudo-elements in `css/pages.css` now say **"Loading..."**
instead of "Photo coming soon".

These placeholders sit behind the `<img>` tag. When an image loads, it covers
the text. When an image fails, `onerror="this.remove()"` removes the broken
`<img>`, revealing the "Loading..." text underneath.

The two places this appears:

- **`.g-item::before`** — gallery photos on the landing page
- **`.stage-slide::before`** — unit page photo carousels

The `.stage-slide.logo-slide::before` rule still hides the text for the Tigers
logo slide (`display: none`).

### 5. Added a Favicon

We set the church logo (`images/logo.jpg`) as the site favicon. Both
`index.html` and `units.html` now have these lines in their `<head>`:

```html
<link rel="icon" href="images/logo.jpg" type="image/jpeg">
<link rel="apple-touch-icon" href="images/logo.jpg">
```

- `rel="icon"` — the browser tab favicon
- `rel="apple-touch-icon"` — the icon shown when someone saves the site to
  their phone's home screen

No new image file was needed — it reuses the same logo already used in the
header navigation bar.

### 6. Created the Events Page

We built a full events page from scratch, matching a hand-drawn card sketch.
Three new files were created and the navbar was updated across all pages.

#### New files

**`events.html`** — the events page. Structure:
- Same header/footer/nav as `index.html` and `units.html`
- A page hero (purple gradient, same as `units.html`)
- An events grid of cards
- A CTA section at the bottom with a WhatsApp join link

**`css/events.css`** — all styles for the events page only. It is loaded
after `style.css` and `pages.css` so it can inherit all the design tokens.
Key classes:

| Class | What it does |
|---|---|
| `.events-grid` | Responsive grid — 1 col on mobile, 2 at 640px, 3 at 1024px |
| `.event-card` | The card wrapper — rounded, shadow, hover lift |
| `.event-img` | 16:9 image container with a "Loading..." fallback |
| `.event-badge` | Pill label in the top-left of the image (purple = Upcoming, teal = New, grey = Past) |
| `.event-body` | Card content area with a green top border |
| `.event-name` | Event heading in purple |
| `.event-para` | Description in muted grey |
| `.event-meta` | Row of date / time / location tags |
| `.event-footer` | Bottom row — countdown on the left, register button on the right |
| `.countdown-boxes` | Row of four tinted boxes (Days / Hrs / Mins / Secs) |
| `.countdown-box` | Single box with a large bold number and small label |
| `.event-card.event-past` | Applied by JS when the deadline passes — mutes colors |

**`js/events.js`** — the countdown timer logic. Loaded only on `events.html`.
- Finds every `.event-card[data-deadline]` on the page
- Reads the `data-deadline` attribute (ISO format: `YYYY-MM-DDTHH:MM:SS`)
- Ticks every second and updates the four countdown boxes
- When a deadline passes: adds `.event-past` to the card, changes the badge
  to "Past", labels the countdown "Event ended", and disables the register
  button

#### How the card layout works (from the sketch)

```
┌─────────────────────────────────┐
│         IMAGE  [badge]          │  ← .event-img
├─────────────────────────────────┤
│ Event Name                      │  ← .event-name (h3)
│ Event paragraph text...         │  ← .event-para (p)
│ 📅 Date  🕙 Time  📍 Location   │  ← .event-meta
├─────────────────────────────────┤
│ [DD][HH][MM][SS]  [Register →]  │  ← .event-footer
└─────────────────────────────────┘
```

#### Adding a new event card

Copy any existing `<article class="event-card">` block in `events.html` and:
1. Set `data-deadline="YYYY-MM-DDTHH:MM:SS"` to the event date and time
2. Swap the `<img>` `src` and `alt`
3. Update the badge text and class (`event-badge-green` for New, default for Upcoming)
4. Edit the event name, paragraph, and meta items
5. Update the WhatsApp `href` on the Register button with the correct pre-filled message

#### Event meta icons

The date, time, and location row originally used emoji (📅 🕙 📍). These were
replaced with proper inline SVG icons — no external library or CDN needed.

Three icons are used, all inline in the HTML:

| Icon | Shape | Used for |
|---|---|---|
| Calendar | Calendar grid with lines | Date |
| Clock | Circle with clock hands | Time |
| Map pin | Teardrop with a dot | Location |

Each icon is:
- **14×14px**, stroke-based (no fill)
- Uses `currentColor` so it automatically inherits the `--green-dark` text color
- Marked `aria-hidden="true"` so screen readers skip the graphic and just read the text

The `.event-meta-item` CSS rule was updated in `css/events.css` to use
`display: inline-flex` and `align-items: center` with a `gap` of `0.35rem`
so the icon and text sit perfectly level:

```css
.event-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--green-dark);
  font-size: 0.85rem;
  font-weight: 600;
}

.event-meta-item svg {
  flex-shrink: 0;
  color: var(--green-dark);
}
```

When adding a new event card, copy the SVG blocks from an existing card —
do not use emoji as replacements.

#### Navbar update

"Events" and "Units" links were added to the header nav on all three pages
(`index.html`, `units.html`, `events.html`), sitting between Gallery and Give.

---

## What You Need to Do After Cloning

1. **Clone the repo** as normal.

2. **No dependencies to install.** There is no `package.json`, no `npm install`,
   no build step. The site runs as-is.

3. **To preview locally**, use the custom dev server (see below). Do NOT use
   VS Code Live Server anymore — it cannot handle clean URLs and will give you
   a 404 when you visit `/events` or `/units`.

4. **Verify the JavaScript loads.** Open the browser DevTools (F12) and check
   the Console — you should not see a 404 for `js/script.js` or `js/events.js`.
   If you do, the script paths in the HTML files may not match the folder location.

5. **Check the scrollbar** — scroll the page and confirm the scrollbar is
   thin and purple. (Chrome and Edge will show this clearly; Firefox shows a
   thinner purple scrollbar too.)

---

## Running the Site Locally

### Why not Live Server?

VS Code's Live Server is a basic file server. It does not understand the
`_redirects` file, so when you click "Events" in the nav it tries to fetch
`/events` and returns `404 Not Found`. The clean URLs only work on a server
that processes rewrites.

### Use `serve-local.js` instead

We wrote a zero-dependency Node.js dev server that mimics Cloudflare Pages
clean URL behaviour exactly. It lives at the **project root** as
`serve-local.js`.

> **Why is it in the root and not `js/`?**
> `serve-local.js` is a Node.js script, not a browser script. Node runs it
> from the terminal and needs it to sit at the same level as `index.html` so
> that file paths like `./images/...` and `./css/...` resolve correctly.
> The `js/` folder is only for scripts that the browser loads via
> `<script src="...">`.

### How to run it

1. Open a terminal in VS Code (`Ctrl + `` ` `` or Terminal → New Terminal).
2. Make sure you are in the project root (you should see `youthChurch` in the
   path).
3. Run:
   ```bash
   node serve-local.js
   ```
4. You will see:
   ```
   Local dev server running at http://localhost:5500

   Routes:
     http://localhost:5500/         → index.html
     http://localhost:5500/events   → events.html
     http://localhost:5500/units    → units.html

   Press Ctrl+C to stop.
   ```
5. Open `http://localhost:5500` in your browser.
6. Press **Ctrl+C** in the terminal to stop the server when you are done.

### What the server handles

| URL you visit | File served | Notes |
|---|---|---|
| `localhost:5500/` | `index.html` | Home page |
| `localhost:5500/events` | `events.html` | Clean URL ✅ |
| `localhost:5500/units` | `units.html` | Clean URL ✅ |
| `localhost:5500/events.html` | redirects → `/events` | Strips .html |
| `localhost:5500/units.html` | redirects → `/units` | Strips .html |
| All CSS, JS, images | served normally | No changes needed |

### Node.js requirement

`serve-local.js` uses only Node.js built-in modules (`http`, `fs`, `path`) —
no `npm install` needed. You just need Node.js installed. Check with:
```bash
node --version
```
If you get a version number (e.g. `v22.13.1`) you are good. If not, download
Node from [nodejs.org](https://nodejs.org).

---

## Project Structure (Current)

```
youthChurch/
├── index.html              # Landing page
├── units.html              # Fellowship units page
├── events.html             # Events page (created today)
├── serve-local.js          # Local dev server — run with: node serve-local.js
├── _redirects              # Cloudflare Pages clean URL rules
├── README.md               # Full project documentation
├── explanation.md          # This file
├── optimize-images.py      # Batch image compression (run manually, not part of site)
├── css/
│   ├── style.css           # Design system + shared styles
│   ├── pages.css           # Units page + gallery filter styles
│   └── events.css          # Events page styles (created today)
├── js/
│   ├── script.js           # All shared interactivity (menu, carousels, etc.)
│   └── events.js           # Event countdown timers (created today)
└── images/                 # All site photos
```

> `serve-local.js` lives at the root — not in `js/` — because it is a Node.js
> terminal script, not a browser script. Node must run it from the same level
> as the HTML files so paths resolve correctly.

---

## Key Things to Know as a Junior Dev

### The CSS is organized with numbered sections

`css/style.css` has comment banners like `/* 1. COLOURS, FONTS AND SPACING */`,
`/* 4. BUTTONS */`, etc. Follow that numbering pattern if you add new
sections. `css/pages.css` handles page-specific styles (units page, gallery
filters, carousels) and is less rigidly numbered.

### Colors come from CSS variables

Never hardcode a hex color if a variable already exists. All colors live in
the `:root` block at the top of `style.css`. See the README for the full
table. The main ones:

- `--purple` (`#5b2a86`) — primary brand, headings, header, buttons
- `--green` (`#5cc4b0`) — accents, borders, highlights
- `--green-dark` (`#1c7f6d`) — lead text, hover states
- `--ink` (`#140d1c`) — dark backgrounds
- `--tint` (`#f4f0f8`) — light section backgrounds
- `--mint` (`#bfeadf`) — text on dark backgrounds

### The JavaScript is one file with clear sections

`js/script.js` is split into commented sections: mobile menu, scroll reveal
animations, carousels, gallery filters, unit navigation highlighting,
WhatsApp join links, prophetic declaration toggle, and the auto-updating
footer year. Each section has a `// -----` comment header. Read the file top
to bottom and you'll understand the whole site's behavior.

### WhatsApp links are configured in two places

Each "Join Unit" button in `units.html` has a default `href`, but the actual
links are overridden by the `UNIT_LEADERS` object in `js/script.js`. If a unit's
WhatsApp contact changes, edit it there — not in the HTML.

### The Python file is a dev tool, not part of the site

`optimize-images.py` compresses photos in `images/` and outputs to
`images-optimized/`. It needs `Pillow` (`pip install Pillow`). You only run it
manually before deploying. The `images-old/` folder has the original
uncompressed photos.

### Mobile-first responsive design

The CSS uses mobile-first patterns. Base styles target small screens, then
`@media (min-width: ...)` rules scale up. There are also a few
`@media (max-width: ...)` rules for very small phones (under 420px and 380px).

### Clean URLs and Cloudflare Pages

The site uses clean URLs (`/events`, `/units`, `/register/mowap`, `/register/success`) without `.html` extensions.

- **Cloudflare Pages native clean URLs**: Cloudflare Pages natively maps extensionless URLs to their `.html` files (`events.html` → `/events`, `units.html` → `/units`, and `register/mowap.html` → `/register/mowap`) and automatically redirects requests ending in `.html` to the clean URL.
  > **Note**: Do not add `200` rewrite rules in `_redirects` for HTML files on Cloudflare Pages, as doing so conflicts with Cloudflare's automatic extension stripping and causes an infinite `ERR_TOO_MANY_REDIRECTS` loop. `_redirects` is only used for legacy URL 301 redirects.
- **`serve-local.js`** — replicates this clean URL behavior locally so routes match production during development.

Always run `node serve-local.js` when developing locally.

---

## Questions?

Start with the `README.md` for the big picture. If something in the code
isn't clear, read the relevant file — the CSS and JS are both heavily
commented. The prophetic declaration and gallery are the sections most likely
to need regular content updates.
