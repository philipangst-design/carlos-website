"""Erzeugt die Website aus der deutschen Vorlage carlos-build/master-de.html.
Ausgabe: carlos-site/index.html (Spanisch, Startseite) und carlos-site/en.html (Englisch).
Eine deutsche Version wird nicht mehr veröffentlicht (Wunsch von Philip, 22.11.2026).
Aufruf: python3 carlos-build/build.py  (aus dem Projektordner)"""
from pathlib import Path
import re, sys
HERE = Path(__file__).resolve().parent
SITE = HERE.parent / "carlos-site"
if not SITE.exists():  # im Repo liegt die Website im Wurzelordner
    SITE = HERE.parent.parent
sys.path.insert(0, str(HERE))
from translations import T

src = (HERE / "master-de.html").read_text(encoding="utf-8")
for idx, name in [(2, "index.html"), (1, "en.html")]:
    s, missing = src, []
    for row in T:
        if row[0] not in s:
            missing.append(row[0][:70])
        s = s.replace(row[0], row[idx])
    # Deutsch entfernen, Spanisch liegt unter index.html
    s = re.sub(r'\s*<li><a href="index.html" hreflang="de"[^\n]*</li>', "", s)
    s = re.sub(r'\s*<link rel="alternate" hreflang="de" href="index.html">', "", s)
    s = s.replace('href="es.html"', 'href="index.html"')
    (SITE / name).write_text(s, encoding="utf-8")
    print(name, "fehlende Textstellen:", missing or "keine")
