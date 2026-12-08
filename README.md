<div align="center">

# Tamagno Roy, the portfolio

A personal site told like a Marvel movie: an opening title sequence, an origin story,
six Infinity Stones, mission files, heroes flying past, and a post-credits scene.

**[Live site](https://myportfolio-swrt.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/tamo2005/) · [GitHub](https://github.com/tamo2005)

![Preview](frontend/public/og-image.jpg)

</div>

## What's on the page

| Scene | Section | What happens |
|---|---|---|
| Opening titles | Intro | About seven seconds: a film reel of words and photos flickers past and speeds up, the camera pulls back, the name appears with certificates playing inside the letters, then it lights up and flies into the page heading. Plays once per visit; "Skip intro", Enter, Space or Escape skips it. |
| Hero | `#top` | Name, one-line pitch, résumé, and a "Book a call" link. Iron Man flies past once the page is ready. |
| The briefing | `#brief` | The 30-second version for recruiters: role wanted, current job, education, stack, DSA language, AI tools, location. The redaction bars wipe away as it scrolls in. |
| Origin story | `#about` | A comic page: cut-out photo on a sunburst, hero file (school, board results, college, CGPA), powers, weakness, a joke power grid, current mission. |
| Infinity Stones | `#skills` | Skills sorted into six stones. Collect all six and a Snap button appears. The snap charges the gems, shakes the screen, drains the colour and dusts half the skills, then Iron Man snaps them back. |
| My J.A.R.V.I.S. | `#ai` | How AI fits into the work: a typed console exchange, and cards on Claude Code, AI inside products, automation, and the rule for reviewing AI output. |
| Mission files | `#projects` | Personal projects that tilt with the mouse; "Read the brief" opens the full write-up. Below them, field missions: internship work described without client names or links. Spider-Man hangs in the corner; poke him. |
| The phases | `#experience` | Timeline from school to now, filled in as you scroll. Cap's shield ricochets through on the first visit. |
| The receipts | `#awards` | Awards, plus all 13 certificates with filters and a full-size viewer. Thor flies through. |
| The lab | `#github` | Latest public repos, pulled live from the GitHub API. Spider-Man swings by. |
| Avengers, assemble | `#contact` | Contact links and a message form. |
| Post-credits | after the footer | Worth the scroll. |

Across the whole page:

- **Cursor:** Mjölnir. It's a plain CSS cursor image, so the operating system draws it and it never lags behind the mouse. It strikes with lightning over anything clickable.
- **Clicks:** each click on a desktop throws a small lightning bolt.
- **Navigation:** menu links open a sling-ring portal where you clicked and step through it to the section.
- **Theme music:** an original heroic score (brass, strings, timpani), synthesised live in the browser with the Web Audio API, so there's no audio file and nothing licensed. Browsers only allow sound after you interact, so it starts on your first click, tap or key press. The speaker button in the bottom-left corner mutes it, and the choice is remembered. It pauses in background tabs and cuts out for the snap.

<details>
<summary>Easter eggs (spoilers)</summary>

- Type any of these anywhere on the page: `hulk`, `thor`, `stark`, `spidey`, `cap`, `groot`, `loki`, `strange`, `jarvis`, `thanos`.
- Switch to another tab and look at the tab title.
- Use the back-to-top button for the first time.
- Open the browser console.
- Visit a page that doesn't exist.

</details>

## Tech stack

| Area | Choice |
|---|---|
| Framework | React 19, built with Vite 8 |
| Styling | Tailwind CSS 4, with the colour palette locked to the site's own tokens |
| Animation | Motion (`motion/react`), plus a little canvas for the snap. Hero drawings are hand-made inline SVG. |
| Scrolling | Lenis smooth scroll, off for people who prefer reduced motion |
| Fonts | Anton (titles), Archivo (body), Bangers (comic sound effects), self-hosted via Fontsource |
| Contact form | EmailJS, with an email-app fallback |
| Hosting | Vercel, with Speed Insights |

No backend. Everything is static apart from the GitHub API call and the form.

## Run it locally

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in frontend/dist
npm run preview   # serve the production build
npm run lint
```

To watch the intro again, clear session storage or press "Replay the intro" at the very bottom of the page.

## Project structure

```
frontend/
├── index.html              Page shell: title, meta tags, share image
├── public/
│   ├── 404.html            "I am Groot." page
│   ├── favicon.svg
│   ├── og-image.jpg        Link preview image (1200×630)
│   ├── cursors/            Mjölnir cursor, normal and striking (SVG source + 1x/2x PNG)
│   ├── img/                Photo, cut-out photo and certificate images (WebP)
│   └── assets/             Résumé and certificate PDFs
└── src/
    ├── main.jsx            Entry: fonts, global CSS, console greeting
    ├── App.jsx             Intro gate and the order of the scenes
    ├── config/site.js      Name, email, links, résumé path, section ids
    ├── content/            All the words on the site (edit these, not the components)
    ├── sections/           One file per scene, in page order
    ├── components/
    │   ├── intro/          The opening title sequence
    │   ├── heroes/         Hero SVG art, fly-bys and portals, click lightning, Spider-Man cameo
    │   ├── layout/         Navbar, footer, scroll bar, back-to-top, music button, easter eggs
    │   └── ui/             Shared pieces: comic bubbles, gems, modal, toasts, icons
    ├── hooks/              GitHub data, active section, secret words, media queries
    ├── lib/                Smooth scroll, contact form, snap effect, cameo events, theme music, formatting
    ├── context/            Toast context
    └── styles/
        ├── index.css       Design tokens, base styles, buttons, type
        ├── comic.css       Panels, halftone dots, bubbles, captions, stamps
        └── effects.css     Grain, shine, ticker, stones, snap, intro reel, fly-bys, portal, cursor lightning
```

## Editing content

All text lives in `frontend/src/content/` and `frontend/src/config/site.js`. The components only lay it out.

| To change | Edit |
|---|---|
| Email, LinkedIn, GitHub, résumé file, booking link | `config/site.js` |
| Hero lines, recruiter briefing, origin story, ticker, intro reel frames | `content/profile.js` |
| Skills and stone jokes | `content/stones.js` |
| The AI section | `content/ai.js` |
| Projects, and internship work (`fieldMissions`) | `content/projects.js` |
| Experience timeline | `content/phases.js` |
| Awards and certificates | `content/receipts.js` |
| Secret words, snap lines, Spider-Man's lines and the post-credits scene | `content/jokes.js` |

**Adding a certificate:** put `<id>.webp` and `<id>-thumb.webp` in `public/img/certs/`, put the PDF in `public/assets/`, then add an entry to `certificates` in `content/receipts.js`.

**Replacing the photo:** `public/img/tamagno.webp` is the full photo (used in the intro reel) and `public/img/tamagno-cutout.webp` is the same photo with a transparent background (used in the origin story). Keep both portrait-shaped.

**Replacing the résumé:** overwrite `public/assets/Tamagno_Roy.pdf`, or point `resumeUrl` in `config/site.js` at the new file.

## Contact form

The form sends through [EmailJS](https://www.emailjs.com/) when keys are set. Without keys it opens the visitor's email app with the message filled in, so it never pretends to send.

1. Copy `frontend/.env.example` to `frontend/.env` and fill in the three keys.
2. In your EmailJS template, use `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{message}}` and `{{to_name}}`.
3. On Vercel, add the same three variables under **Project Settings → Environment Variables**, then redeploy.

## Design tokens

Only these colours exist in the Tailwind theme, so off-palette classes like `bg-blue-500` don't build.

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#000000` | Background, text on white |
| `paper` | `#FFFFFF` | Comic pages, text on black |
| `red` | `#EC1D24` | Primary red |
| `red-deep` | `#A10C12` | Small red text on white |
| `red-text` | `#FF4A50` | Red text on black |
| `caption` | `#FFD23F` | Caption boxes, focus ring |
| `arc` | `#5AD8FF` | Tech HUD screens: the GitHub lab and My J.A.R.V.I.S. |
| `hulk` | `#5FB93B` | Hulk mode only |

Stone colours (Space, Mind, Reality, Power, Time, Soul) are set per stone in `content/stones.js`.

## Accessibility and motion

- With "reduce motion" turned on, the intro, smooth scrolling, fly-bys, portals, click lightning and looping animations are switched off.
- Skip link, visible yellow focus ring, labelled form fields, and dialogs that trap focus and close with Escape.
- Every decorative effect is hidden from screen readers. The ticker has a plain-text version.
- Music never plays before the visitor interacts, can be muted at any time from a labelled button, and stays muted on later visits once muted.

## Deploying

The site deploys on Vercel with **Root Directory** set to `frontend`. `frontend/vercel.json` holds the build settings and the cache headers.

## Disclaimer

This is a fan-made personal portfolio. It is not affiliated with or endorsed by Marvel or Disney. All Marvel names and references belong to their owners. No studio logos, artwork or music are used; the hero drawings and every other graphic on the site are original.
