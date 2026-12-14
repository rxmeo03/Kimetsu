# KIMETSU — The World of Demon Slayers

A cinematic, responsive character showcase built with HTML, CSS, and vanilla JavaScript. The current profiles feature Tanjiro Kamado, Nezuko Kamado, Zenitsu Agatsuma, and Inosuke Hashibira.

## Run locally

Open `index.html` in a modern browser. No build step or dependencies are required.

## Project structure

- `index.html` — homepage and character profile content
- `css/style.css` — responsive visual design, character themes, and motion preferences
- `js/script.js` — repeatable scroll reveals, parallax movement, profile effects, and local portrait loading
- `images/` — reserved for locally licensed character artwork
- `IMAGE_LICENSES.md` — image-source and reuse-permission review

## Character artwork

The four profile stages have labeled artwork placeholders with reserved local paths:

- `images/tanjiro.png`
- `images/nezuko.png`
- `images/zenitsu.png`
- `images/inosuke.png`

No character artwork is currently included. Add properly licensed files at the reserved paths above; the script loads them automatically, using the character-specific alt text and `object-fit: contain` styling. If a file is missing or fails to load, its labeled placeholder remains visible and announces that the local image is unavailable.

The official character pages were reviewed as references, but their artwork has not been downloaded or reused:

- [Demon Slayer anime character page](https://demonslayer-anime.com/eda/character/)
- [SEGA Hinokami Chronicles character page](https://asia.sega.com/kimetsu_hinokami/en/character/)

The existing Unsplash landscape files remain in `images/` but are no longer referenced by the page. This is an unofficial fan-made visual concept and is not affiliated with or endorsed by the rights holders.
