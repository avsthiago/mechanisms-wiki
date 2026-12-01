#!/usr/bin/env python3
"""Write one HTML file per page for search engines and link previews:
  python3 scripts/pages.py          # index.html, about.html and brown/NNN.html for every built movement
  python3 scripts/pages.py --og     # also remake the preview pictures og/NNN.jpg (needs Pillow; slow)
Run it after adding a movement or changing its title or wording, or a translation. Needs node, to read the movement files.
Each translation in LANGS gets the same pages under its prefix (pt-br/index.html, pt-br/about.html, pt-br/brown/NNN.html for
every movement with a translation file), and every page lists the others with hreflang. It also writes the translated
movement names into i18n/<lang>/site.js (between /*titles*/ markers), which the contents page uses.

Every page is index.html with its own title, description, canonical address, preview tags and structured data,
and the page's words (name, summary, how it works, Brown's text, links) inside #app. The engine clears #app and
draws the real page, so readers never see them; a `js` class on <html> hides them until then. The host serves
brown/53.html at /brown/53. Brown's index (/brown/index) gets no file: a file there would be taken for the
folder's index page, so that address falls through to index.html and the engine sets its title.
The titles and descriptions here must match seo() in engine/engine.js."""
import html, json, pathlib, re, subprocess, sys
root = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://mechanisms.wiki"
HOME_TITLE = "mechanisms.wiki: Brown's 507 mechanical movements in 3D"
HOME_DESC = "See how machines move: every mechanism from Henry T. Brown's 1868 book, rebuilt as a working 3D model you can spin round, run and change."
# Translations: prefix -> html lang, og:locale, and the words of the pre-rendered pages not in i18n/<lang>/site.js
# The words of these pages come from each language's ui in i18n/<lang>/site.js (indexAZ, movementsN, allMovements, engravingAlt).
LANGS = {"pt-br": {"html": "pt-BR", "locale": "pt_BR"}, "de": {"html": "de", "locale": "de_DE"}, "es": {"html": "es", "locale": "es_ES"},
         "fr": {"html": "fr", "locale": "fr_FR"}, "nl": {"html": "nl", "locale": "nl_NL"}, "ru": {"html": "ru", "locale": "ru_RU"},
         "zh": {"html": "zh-CN", "locale": "zh_CN"}}
BOOK = {"@type": "Book", "name": "Five Hundred and Seven Mechanical Movements", "author": {"@type": "Person", "name": "Henry T. Brown"}, "datePublished": "1868"}

READ = r"""
const fs = require("fs"), vm = require("vm"), path = require("path"), root = process.argv[process.argv.length - 1], out = {};
const ctx = { console, Math, JSON };
ctx.window = ctx;
ctx.M507 = { define: d => { out[d.number] = { title: d.title, lede: d.lede, how: d.how, note: d.note }; } };
function run(f) { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }); }
ctx.document = { createElement: () => ({}), head: {}, body: {} };   // a movement that loads a helper first appends a script
ctx.document.body.appendChild = ctx.document.head.appendChild = s => { run(s.src.replace(/^\//, "")); if (s.onload) s.onload(); };
vm.createContext(ctx);
run("data/movements.js");
for (const m of ctx.MOVEMENTS) if (m.built && !out[m.n]) run(`movements/${String(m.n).padStart(3, "0")}/movement.js`);
// translations: the page's words and each movement's
const langs = {};
for (const l of JSON.parse(process.argv[process.argv.length - 2]).filter(l => fs.existsSync(path.join(root, "i18n", l, "site.js")))) {
  const tr = {}; ctx.I18N = null; ctx.M507.tr = (n, t) => { tr[n] = t; };
  run(`i18n/${l}/site.js`);
  const dir = path.join(root, "i18n", l, "movements");
  for (const f of (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter(f => /^\d{3}\.js$/.test(f)).sort()) run(`i18n/${l}/movements/${f}`);
  langs[l] = { site: ctx.I18N, tr };
}
process.stdout.write(JSON.stringify({ site: ctx.SITE, movements: ctx.MOVEMENTS, defs: out, langs }));
"""

def esc(t): return html.escape(t or "", quote=True)

def lead(t):
    """The first sentences of t, up to 160 characters (as lead() in engine.js)."""
    o = ""
    for x in (t or "").replace(". ", ".\n").split("\n"):
        if o and len(o + " " + x) > 160: break
        o = o + " " + x if o else x
    return o

def para(t):
    """An About paragraph: text, or a list of text and {text, href} links."""
    if isinstance(t, str): return esc(t)
    return "".join(esc(x) if isinstance(x, str) else f'<a href="{esc(x["href"])}">{esc(x["text"])}</a>' for x in t)

def quote(text, n, titles, skip, pre=""):
    """Brown's text, with the numbers of other figures he names linked to them. Same rule as brownQuote() in engine.js."""
    out, last = [], 0
    for x in ([] if n in skip else re.finditer(r"\b(\d{1,3})\b(?!\s?(?:years|anos|Jahre|ans|años|jaar|лет|года|年))", text)):
        k = int(x.group(1))
        if k == n or k not in titles: continue
        out += [esc(text[last:x.start()]), f'<a href="{pre}/brown/{k}" title="{esc(titles[k])}">{x.group(1)}</a>']; last = x.end()
    return "".join(out) + esc(text[last:])

def plain(t): return t if isinstance(t, str) else "".join(x if isinstance(x, str) else x["text"] for x in t)

def head(title, desc, path, image, ld, alts, locale):
    url, data = SITE + path, json.dumps(ld, ensure_ascii=False).replace("</", "<\\/")
    tags = [f"<title>{esc(title)}</title>",
            f'<meta name="description" content="{esc(desc)}">',
            f'<link rel="canonical" href="{url}">',
            '<meta property="og:site_name" content="mechanisms.wiki">',
            f'<meta property="og:type" content="{"website" if path.rstrip("/").count("/") <= 1 and not path.rstrip("/").endswith("about") else "article"}">',
            f'<meta property="og:locale" content="{locale}">',
            f'<meta property="og:title" content="{esc(title.replace(" | mechanisms.wiki", ""))}">',
            f'<meta property="og:description" content="{esc(desc)}">',
            f'<meta property="og:url" content="{url}">',
            f'<meta property="og:image" content="{SITE}{image}">',
            '<meta name="twitter:card" content="summary_large_image">',
            f'<script type="application/ld+json">{data}</script>'] + [f'<link rel="alternate" hreflang="{h}" href="{u}">' for h, u in alts]
    return "\n".join(tags)

def page(tpl, title, desc, path, image, ld, body, alts=(), locale="en_GB"):
    s = re.sub(r"<!--page-->.*?<!--/page-->", lambda m: "<!--page-->\n" + head(title, desc, path, image, ld, alts, locale) + "\n<!--/page-->", tpl, flags=re.S)
    return re.sub(r"<!--body-->.*?<!--/body-->", lambda m: '<!--body--><article class="pre">\n' + body + "\n</article><!--/body-->", s, flags=re.S)

def og_image(n):
    return f"/og/{n:03d}.jpg" if (root / f"og/{n:03d}.jpg").exists() else f"/ref/{n:03d}.png" if (root / f"ref/{n:03d}.png").exists() else "/og/home.jpg"

def make_og(nums):
    """1200 x 630 picture for link previews: Brown's engraving on the left, the model on the right, on white."""
    from PIL import Image
    (root / "og").mkdir(exist_ok=True)
    def fit(im, w, h):
        im.thumbnail((w, h), Image.LANCZOS); return im
    def flat(im):
        bg = Image.new("RGB", im.size, "white"); bg.paste(im, mask=im.convert("RGBA").split()[3]); return bg
    b = Image.open(root / "docs/img/banner.webp").convert("RGBA")
    c = Image.new("RGB", (1200, 630), "white"); b = fit(flat(b), 1160, 590); c.paste(b, ((1200 - b.width) // 2, (630 - b.height) // 2))
    c.save(root / "og/home.jpg", quality=82)
    from PIL import ImageDraw, ImageFont
    big, small = ImageFont.truetype(str(root / "vendor/fonts/atkinson-700.woff2"), 64), ImageFont.truetype(str(root / "vendor/fonts/atkinson-400.woff2"), 30)
    # WhatsApp and others crop the picture to a square from its middle, so the model fills the middle square (x 285..915)
    # and Brown's engraving and the number sit in the side strips, seen only in the wide preview.
    for n in nums:
        c = Image.new("RGB", (1200, 630), "white"); d = ImageDraw.Draw(c)
        ref, th = root / f"ref/{n:03d}.png", root / f"thumbs/{n:03d}.webp"
        if th.exists():
            t = Image.open(th).convert("RGBA"); t = t.crop(t.split()[3].getbbox() or (0, 0, t.width, t.height))
            k = min(580 / t.width, 580 / t.height); t = t.resize((max(1, round(t.width * k)), max(1, round(t.height * k))), Image.LANCZOS)
            c.paste(t, (600 - t.width // 2, 315 - t.height // 2), t)
        if ref.exists():
            r = fit(flat(Image.open(ref)), 255, 450); c.paste(r, (20 + (255 - r.width) // 2, 315 - r.height // 2))
        d.text((1055, 290), f"No. {n}", font=big, fill="#222222", anchor="ms")
        d.text((1055, 345), "mechanisms.wiki", font=small, fill="#777777", anchor="ms")
        c.save(root / f"og/{n:03d}.jpg", quality=80)
    print(f"og/: {len(nums) + 1} pictures")

def alts(bare, have):
    """hreflang links for the page at `bare` (its address without a language prefix): English, x-default, and each language in `have`."""
    out = [("en", SITE + bare), ("x-default", SITE + bare)]
    return out + [(LANGS[l]["html"], SITE + "/" + l + (bare if bare != "/" else "/")) for l in have]

def tpl_for(tpl, l):
    """The page template in a translation: its html lang, and its words loaded before the engine."""
    t = tpl.replace('<html lang="en">', f'<html lang="{LANGS[l]["html"]}">', 1)
    return t.replace('<script src="/engine/engine.js"></script>', f'<script src="/i18n/{l}/site.js"></script>\n<script src="/engine/engine.js"></script>', 1)

def write_titles(l, titles):
    """The translated movement names, into i18n/<lang>/site.js between its /*titles*/ markers."""
    f = root / "i18n" / l / "site.js"; s = f.read_text()
    block = "/*titles*/\nwindow.I18N.titles = " + json.dumps({str(k): v for k, v in sorted(titles.items())}, ensure_ascii=False, indent=0).replace("\n", "") + ";\n/*/titles*/"
    f.write_text(re.sub(r"/\*titles\*/.*?/\*/titles\*/", lambda m: block, s, flags=re.S))

def main():
    d = json.loads(subprocess.run(["node", "-e", READ, json.dumps(list(LANGS)), str(root)], check=True, capture_output=True, text=True).stdout)
    site, mov, defs, langs = d["site"], d["movements"], d["defs"], d["langs"]
    built = [m for m in mov if m.get("built") and str(m["n"]) in defs]
    if "--og" in sys.argv: make_og([m["n"] for m in built])
    tpl0 = (root / "index.html").read_text()
    tpl0 = re.sub(r'<script src="/i18n/[^"]+"></script>\n', "", tpl0)
    skip = set(site.get("noRefs") or [])
    # English, then each translation. W: the words of the pages; T(n): a movement's words; has(n): whether it is translated
    runs = [("", None)] + [(l, langs[l]) for l in LANGS if l in langs]
    for l, L in runs:
        pre, ui = ("/" + l if l else ""), ((L or {}).get("site") or {}).get("ui", {})
        tr = (L or {}).get("tr", {})
        def T(n, tr=tr):
            df, t = dict(defs[str(n)]), tr.get(str(n)) or {}
            for k in ("title", "lede", "how", "note", "text"): 
                if t.get(k): df[k] = t[k]
            return df
        has = (lambda n: True) if not l else (lambda n, tr=tr: str(n) in tr)
        trans = [m for m in built if has(m["n"])]
        loc = (lambda n, tr=tr: [x for x in LANGS if x in langs and str(n) in langs[x]["tr"]]) 
        W = dict(home_title=ui.get("homeTitle", HOME_TITLE), home_desc=ui.get("homeDesc", HOME_DESC), h1=ui.get("homeH1", "See how machines move"),
                 indexAZ=ui.get("indexAZ", "Brown's index, A to Z"), about=ui.get("aboutTitle", "About"),
                 movements=ui.get("movementsN", "The {n} movements"), no=ui.get("no", "No. "), mv=ui.get("mvTitle", "{title}: how it works in 3D"),
                 how=ui.get("how", "How it works"), words=ui.get("brownWordsTr", "In Brown's words"), prev=ui.get("prev", "Previous"), next=ui.get("next", "Next"),
                 all=ui.get("allMovements", "All movements"), engraving=ui.get("engravingAlt", "Brown's engraving of No. {n}, {title}"),
                 inLanguage=LANGS.get(l, {}).get("html", "en"), locale=LANGS.get(l, {}).get("locale", "en_GB"))
        tpl = tpl_for(tpl0, l) if l else tpl0
        out = root / l if l else root
        (out / "brown").mkdir(parents=True, exist_ok=True)
        home = SITE + pre + "/"
        website = {"@context": "https://schema.org", "@type": "WebSite", "name": "mechanisms.wiki", "url": home, "description": W["home_desc"], "inLanguage": W["inLanguage"]}
        ln = lambda m: f'<li><a href="{pre}/brown/{m["n"]}">{esc(W["no"])}{m["n"]}: {esc(T(m["n"])["title"])}</a></li>'
        body = (f'<h1>{esc(W["h1"])}</h1>\n<p>{esc(W["home_desc"])}</p>\n<p><a href="{pre}/brown/index">{esc(W["indexAZ"])}</a> · <a href="{pre}/about">{esc(W["about"])}</a></p>\n'
                f'<h2>{esc(W["movements"].format(n=len(trans)))}</h2>\n<ul>\n' + "\n".join(ln(m) for m in trans) + "\n</ul>")
        (out / "index.html").write_text(page(tpl, W["home_title"], W["home_desc"], pre + "/", "/og/home.jpg", website, body, alts("/", [x for x in LANGS if x in langs]), W["locale"]))
        about = ((L or {}).get("site") or {}).get("about") or site.get("about") or [""]
        (out / "about.html").write_text(page(tpl, W["about"] + " | mechanisms.wiki", lead(plain(about[0])), pre + "/about", "/og/home.jpg",
            {"@context": "https://schema.org", "@type": "AboutPage", "name": W["about"] + " mechanisms.wiki", "url": SITE + pre + "/about", "isPartOf": website, "inLanguage": W["inLanguage"]},
            f'<h1>{esc(W["about"])}</h1>\n' + "\n".join(f"<p>{para(t)}</p>" for t in about) + f'\n<p><a href="{pre}/">{esc(W["all"])}</a></p>', alts("/about", [x for x in LANGS if x in langs]), W["locale"]))
        keep = set()
        titles = {m["n"]: (T(m["n"])["title"] if str(m["n"]) in defs and has(m["n"]) else m.get("title", "")) for m in mov}
        for i, m in enumerate(trans):
            n, df = m["n"], T(m["n"])
            title, desc, path, img = W["mv"].format(title=df["title"]) + " | mechanisms.wiki", lead(df.get("lede")), f"{pre}/brown/{n}", og_image(n)
            ld = [{"@context": "https://schema.org", "@type": "LearningResource", "name": df["title"], "description": df.get("lede") or "",
                   "url": SITE + path, "image": SITE + img, "learningResourceType": "Interactive 3D model", "inLanguage": W["inLanguage"],
                   "isBasedOn": BOOK, "isPartOf": {"@type": "WebSite", "name": "mechanisms.wiki", "url": home}},
                  {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
                      {"@type": "ListItem", "position": 1, "name": "mechanisms.wiki", "item": home},
                      {"@type": "ListItem", "position": 2, "name": df["title"], "item": SITE + path}]}]
            prev, nxt = trans[i - 1], trans[(i + 1) % len(trans)]
            b = [f'<p><a href="{pre}/">mechanisms.wiki</a></p>', f'<h1>{esc(W["no"])}{n}: {esc(df["title"])}</h1>', f'<p>{esc(df.get("lede"))}</p>']
            if (root / f"ref/{n:03d}.png").exists():
                b.append(f'<img src="/ref/{n:03d}.png" alt="{esc(W["engraving"].format(n=n, title=df["title"]))}" loading="lazy">')
            if df.get("how"): b += [f"<h2>{esc(W['how'])}</h2>"] + [f"<p>{esc(t)}</p>" for t in df["how"]]
            text = df.get("text") if l else m.get("text")
            if text: b += [f"<h2>{esc(W['words'])}</h2>", f"<blockquote>{quote(text, n, titles, skip, pre)}</blockquote>"]
            if df.get("note"): b.append(f"<p>{esc(df['note'])}</p>")
            b.append(f'<p><a href="{pre}/brown/{prev["n"]}">{esc(W["prev"])}: {esc(T(prev["n"])["title"])}</a> · <a href="{pre}/brown/{nxt["n"]}">{esc(W["next"])}: {esc(T(nxt["n"])["title"])}</a></p>')
            f = out / f"brown/{n}.html"; keep.add(f.name)
            f.write_text(page(tpl, title, desc, path, img, ld, "\n".join(b), alts(f"/brown/{n}", loc(n)), W["locale"]))
        for f in (out / "brown").glob("*.html"):
            if f.name not in keep: f.unlink()   # a movement that is no longer built, or no longer translated
        if l: write_titles(l, {m["n"]: T(m["n"])["title"] for m in trans})
        print(f"pages{' (' + l + ')' if l else ''}: index.html, about.html and {len(trans)} in {l + '/' if l else ''}brown/")

main()
