# BMS Tax — website concept (Variant B)

**Variant B** — identical structure, copy and layout to the original, with the hero and
"who we are" photography swapped for images that reflect a Black South African client base.

A static, one-page concept for **BMS Tax** (tax & accounting, Erasmusrand, Pretoria).
Built to feel like a real practice rather than a template: editorial serif headings,
a royal-blue palette, real photography, and plain-language copy.

## Run it

```bash
cd ~/BMS-Tax-v2
python3 -m http.server 8081
# open http://localhost:8081
```

No build step, no dependencies. Three files do the work: `index.html`,
`assets/css/style.css`, `assets/js/main.js`.

## Structure

| File | Purpose |
|---|---|
| `index.html` | All content: hero, at-a-glance strip, about, services, process, deadlines, FAQ, contact |
| `assets/css/style.css` | Design system: colour tokens, type scale, layout, responsive rules |
| `assets/js/main.js` | Sticky nav, mobile menu, entrance animation (with fail-safe), contact form |
| `assets/img/` | Photography (hero, boardroom, signing, office, meeting room) |
| `assets/favicon.svg` | Typographic "B" mark |

## Placeholders that must be replaced before the client sees it as final

These are deliberately obvious in the source and should come from the client:

- **Phone** `+27 11 000 0000` — top bar, FAQ, contact block, footer (4 places)
- **Email** `hello@bmstax.co.za` — top bar, contact block, footer, form handler
- **Hours** `Mon–Fri, 08:00–16:30` — top bar, about facts, contact block
- **Address** `Waterkloofrand Centre 13, 370 Bufflesdrift Rd, Erasmusrand, Pretoria, 0181` — taken from the client's letterhead (Mmankidi), replacing the earlier Illovo/Roxsure address; confirm it is BMS Tax's own
- **Service list** — six typical offerings; confirm against what BMS Tax actually sells
- **Deadlines** — the standard SARS calendar (IRP6 Aug/Feb, EMP201 on the 7th, VAT by the 25th, filing season July–November). Confirm wording with the practitioner.
- **"We reply within one business day"** — a promise; keep only if they can hold it

## Design notes

- **Palette:** ink `#0B1B2B`, royal blue `#1B4FA8`, warm paper `#F6F4EF`. Blue is the
  brand colour the agency asked for; warmth in the paper and photography keeps it from
  feeling like a default SaaS site.
- **Type:** Source Serif 4 for headings (institutional, human), Archivo for UI and body.
  Both served from Google Fonts.
- **Deliberately avoided:** gradient blobs, glass cards, emoji, invented statistics,
  fake testimonials, icon grids, "Elevate your business" copy.
- **Photography:** Pexels (free licence) stand-ins, chosen for demographic fit with the
  target market: a Black professional team in the hero, a Black practitioner working
  through files in the about section, and a Black hand signing in the services column.
  Replace with the client's own office and team photographs — that is the single biggest
  upgrade available to this site.
- **Variant difference:** only `assets/img/hero.jpg` and `assets/img/boardroom.jpg`
  (the about image) are swapped. Everything else matches the original build.

## Notes for the next round

- Add an `og:image` absolute URL and a real domain once hosting is chosen.
- Contact form currently composes a `mailto:` — swap for a form endpoint
  (Formspree, Netlify Forms, or a Worker) when hosting is decided.
- Consider a services page, an insights/articles section, and a client portal link
  once the client confirms scope.
