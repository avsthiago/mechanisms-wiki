#!/usr/bin/env python3
"""Write sitemap.xml: the contents page, Brown's index, About and every built movement, in English and in each translation
under i18n/, so search engines find them all.
  python3 scripts/sitemap.py
Run it after adding movements (the list comes from data/movements.js)."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://mechanisms.wiki"
src = (root / "data" / "movements.js").read_text()
nums = sorted(int(n) for n, rest in re.findall(r"\{ n: (\d+),([^\n]*)", src) if "built: true" in rest)
paths = ["/", "/brown/index", "/about"] + [f"/brown/{n}" for n in nums]
# each translation: its contents page, index and About, and every movement it has a translation file for
for l in sorted(d.name for d in (root / "i18n").iterdir() if d.is_dir()) if (root / "i18n").exists() else []:
    have = {int(f.stem) for f in (root / "i18n" / l / "movements").glob("[0-9][0-9][0-9].js")}
    paths += [f"/{l}/", f"/{l}/brown/index", f"/{l}/about"] + [f"/{l}/brown/{n}" for n in nums if n in have]
xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
xml += "".join(f"  <url><loc>{SITE}{p}</loc></url>\n" for p in paths) + "</urlset>\n"
(root / "sitemap.xml").write_text(xml)
print(f"sitemap.xml: {len(paths)} addresses")
