**English** · [Português (Brasil)](README.pt-BR.md)

<h1 align="center">mechanisms.wiki</h1>

<p align="center">
  <b>See how machines move.</b><br>
  All 507 movements from Henry T. Brown's <i>Five Hundred and Seven Mechanical Movements</i> (1868), rebuilt in the browser.
</p>

<p align="center">
  <img src="docs/img/banner.webp" alt="Twelve of the models: blocks and tackle, sun and planet gears, a locomotive link motion, a Geneva stop, a lever escapement, an oscillating engine, a mangle wheel, a quick return crank, an overshot water-wheel, a lift pump, a windmill and an epicyclic train." width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/movements-507-orange.svg" alt="507 movements">
  <img src="https://img.shields.io/badge/build-none-brightgreen.svg" alt="No build step">
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/contributions-welcome-4FA58A.svg" alt="Contributions welcome"></a>
</p>

---

## What it is

In 1868 Henry T. Brown published 507 small engravings of the mechanisms that made the industrial world move:
gears, cranks, cams, ratchets, escapements, pumps, engines. Each came with a few lines of text. They are
beautiful, but a drawing cannot show motion.

mechanisms.wiki turns every one of them into a live model:

- **It really moves.** Motion comes from the kinematics (gear ratios, linkage geometry, cam profiles), not from keyframes.
- **You can look inside.** Spin it round, zoom in, pick out a part to see what it does, open or close the casing.
- **One control that teaches.** Each model has a slider or a choice that shows the idea: change the bend, add pulleys, raise the pressure.
- **Plain words.** Every page explains what you see and why, written for a curious 12-year-old. Brown's original text sits beside it.
- **Honest.** Where a support, a size or a tooth count had to be invented, the page says so.

## Run it

There is no build step and no server code. The pages have real addresses (`/brown/53`), so the server must
answer any path that is not a file with `index.html`. The included one does:

```sh
git clone https://github.com/avsthiago/mechanisms-wiki.git
cd mechanisms-wiki
python3 scripts/serve.py
```

Then open <http://localhost:8000>. Opening `index.html` straight from the folder shows a blank page, because
the page loads its files from the site root (`/engine/...`). Use the server. Each page also has its own file (`brown/53.html`, written by `scripts/pages.py`) so search engines and link previews get its title, description and text without running the page. The live site runs on Cloudflare Workers: `wrangler.jsonc` serves the folder as static files, and `.assetsignore` keeps everything that is not the site (docs, scripts) out of the upload.

| Address | Page |
|---|---|
| `/` | Contents: search, families, a card for every movement |
| `/brown/53` | One movement (here No. 53) |
| `/brown/index` | Brown's own index, A to Z |
| `/about` | About |

## How it is organised

```
index.html              the one page; routed by the address path
engine/engine.js        page shell, controls, camera, render loop
engine/parts.js         shared geometry: gears, racks, cams, pulleys, belts, springs...
engine/engine.css       all styling
movements/NNN/          one movement.js per movement; _template/ is a working start
data/movements.js       titles, families and Brown's text for every movement
data/index.js           Brown's index
brown/NNN.html          one page per movement for search engines, written by scripts/pages.py
og/NNN.jpg              link preview pictures, written by scripts/pages.py --og
ref/NNN.png             Brown's engravings, cleaned from a scan of the book
thumbs/NNN.webp         card pictures for the contents page
scripts/                screenshot check, card pictures, engraving cutter
vendor/                 three.js r128 and OrbitControls
```

A movement is a single call:

```js
M507.define({
  number: 24,
  title: "Spur gears",
  parts: [ /* 3 to 6 parts, each with a colour and a note */ ],
  controls: [ /* the one control that teaches */ ],
  build: function (c) { /* make the meshes once */ },
  step: function (c, dt, S) { /* move them by dt seconds */ }
});
```

The full contract, the modelling rules and the writing style are in [`CLAUDE.md`](CLAUDE.md).

## Contributing

Corrections are the most useful help: a model that moves wrongly, a part that floats, a sentence a student
would not understand, or a gap between the model and Brown's engraving. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). This covers the code, the models and the written explanations.
Brown's own text and engravings are public domain and stay so.

## Credits

- Text and engravings: Henry T. Brown, *Five Hundred and Seven Mechanical Movements*, 1868. Public domain.
- 3D rendering: [three.js](https://threejs.org) r128 (MIT, see `vendor/THREE-LICENSE`).
- Typeface: [Atkinson Hyperlegible](https://brailleinstitute.org/freefont), Braille Institute.
