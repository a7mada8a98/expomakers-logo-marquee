# EXPOMAKERS — partner marquee studies

Five landing pages, each an exact copy of the live [expomakers.group](https://expomakers.group/) home page as it is on 30 December 2026, differing only in one added section: an infinite partner marquee, in the same place on every page.

Built for Ahmed Agha to send to the company owner so a style can be chosen. Nothing here is connected to the live site.

## The five pages

| Page | Style | Source of the style |
| --- | --- | --- |
| `style-1-fade.html` | Soft fade — one row, edges masked out, greyscale logos that colour on hover | [css.dev — How to make a scrolling marquee in CSS](https://css.dev/how-to/marquee) |
| `style-2-two-rows.html` | Two rows, opposite — two thinner rows drifting against each other, no label | [21st.dev — Marquees and logo clouds: two tracks and one keyframe](https://21st.dev/blog/react-marquee-logo-cloud-components), two-row variant as in [Embla auto-scroll logo strip](https://webdevpuneet.com/ui-snippets/embla-carousel-auto-scroll-logos/) |
| `style-3-pause.html` | Dark band with a pause control — logos knocked out white on the dark green, visible Pause button | [MotionSpec — The infinite logo marquee that passes WCAG 2.2.2](https://motionspec.dev/blog/accessible-infinite-marquee) |
| `style-4-cards.html` | Equal tiles — every logo in the same bordered tile, so no logo looks bigger than another | [frontend.fyi — CSS-only logo marquee](https://www.frontend.fyi/tutorials/css-only-logo-marquee) card treatment |
| `style-5-mbl.html` | MBL sister-companies treatment, copied from mbl.com.sa with our partners in it | [mbl.com.sa](https://mbl.com.sa/) — the "SISTER COMPANIES" band at the foot of their home page |

`index.html` links all five.

## Where the marquee goes

Directly under the hero, before "One partner, one contract, from concept to handover". The hero's last line calls EXPOMAKERS "a Berlin-based alliance of international and local specialists"; the row of partners is the evidence for that sentence, in the place a reader looks for it. It interrupts nothing (hero → thin band → offer), needs no heading of its own beyond the small label, and it is the standard trust-strip position on a modern B2B home page.

Runner-up: directly above the closing call to action ("Tell us the country and the date"), where it would work as proof at the decision point — but that section already follows "Experience behind the team", so the credibility argument is made twice in a row there.

## The logos

Ten logos, in this order: MBL, ICAD, First Fix, IPARK, AM Steel, TRAMS, TXG, iFAS, Signals Control, BAUMAT.

- The nine partner logos are Ahmed's own PNGs, trimmed of empty padding and normalised to the same height.
- MBL's logo is rebuilt as MBL + "Modern Building Leaders" in the MBL blue, without the blue rectangle frame, as Ahmed asked. It is a recreation from the brand, not the official vector.
- The MBL logo sits first because MBL is the local partner of record.

## What was copied from the live site

The HTML, the four stylesheets, the JavaScript, the Urbanist webfonts, the logo files, the hero video and the section images are the live files, unedited. Two changes:

1. Internal links (`about.php`, `contact.php`, …) point at `https://expomakers.group/...` so the navigation still works from a static copy.
2. One stylesheet, `marquee.css`, is added, plus the small style label at the bottom left of each page.

Everything else is byte-for-byte the live home page markup.

## Behaviour

- Infinite and seamless: the track holds two identical copies of the row and translates by exactly half its width, so the loop point cannot show a gap or a jump.
- The row pauses on hover and on keyboard focus in every style.
- `prefers-reduced-motion` stops the movement and lays the logos out as a wrapped, centred grid.
- Style 3 has a real Pause/Play button (WCAG 2.2.2), which the other styles rely on hover for.
- Mobile: gap and logo height drop at 720px; logos stay height-normalised.
- Dark theme: the site has its own light/dark toggle; the logos invert in dark mode so they stay visible.

## Note on style 5

MBL's own band is a stepped slider with arrows, not a continuous marquee. The band here keeps MBL's visual treatment (white ground, centred light heading, short blue rule, large logos) and changes the label from "Sister Company" to "Partners", but moves continuously, because every page in this set has to loop without a seam.
