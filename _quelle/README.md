# Projekt-Übergabe: Website Carlos Pedro Briceño

Diese Datei enthält den gesamten Kontext, damit ein neuer Assistent (z. B. Claude Desktop) nahtlos weiterarbeiten kann.

## Auftrag

- **Auftraggeber:** Philip Angst (Geschäftsinhaber, Caracas). Kommuniziert auf Deutsch.
- **Kunde/Person:** Carlos Pedro Briceño (voller Name: Carlos Pedro Briceño Schutte), professioneller BASE-Jumper, Wingsuit-Pilot, Skydiving-Instructor und Fitness-Coach aus Caracas, Venezuela.
- **Ziel:** Persönliche Homepage mit Erfolgen, Coaching-Angeboten, YouTube, Tools (Amazon-Affiliate), Partnern und direktem WhatsApp-Kontakt.
- **Sprachen:** Deutsch (index.html), Englisch (en.html), Spanisch (es.html) mit Sprachumschalter oben rechts.
- **Logo und echte Fotos:** liefert Philip noch nach. Aktuelle Bilder sind KI-generierte Platzhalter und zeigen NICHT Carlos.

## Dateistruktur

```
carlos-site/              ← die eigentliche Website (statisch, kein Build-Tool nötig)
  index.html              ← DEUTSCHE Masterversion – nur hier Struktur ändern
  en.html, es.html        ← werden aus index.html generiert (nicht direkt bearbeiten)
  style.css               ← gesamtes Design
  app.js                  ← Logik: WhatsApp-Links, Menü, Tools-Fenster, Videos, Zähler, i18n-Texte
  content.js              ← EINFACH ZU BEARBEITEN: WhatsApp-Nummer, Amazon-Produkte, Partner
  assets/*.jpg            ← Bilder (Platzhalter)
carlos-build/
  build.py                ← erzeugt en.html + es.html aus index.html
  translations.py         ← Liste (Deutsch, Englisch, Spanisch) aller Textstellen
FLOWS.md                  ← Testliste: was nach jeder Änderung funktionieren muss
Fragenkatalog_Carlos_Pedro_Briceno.md ← 41 Fragen an Carlos (Spanisch)
```

## Arbeitsweise bei Änderungen

1. **Texte/Struktur:** Nur `carlos-site/index.html` (Deutsch) ändern.
2. **Jede neue oder geänderte deutsche Textstelle** als Tripel in `carlos-build/translations.py` eintragen: `('deutscher Originaltext', 'English', 'Español')`. Der deutsche Text muss exakt (inkl. HTML-Tags) in index.html vorkommen.
3. `python3 carlos-build/build.py` ausführen → schreibt en.html und es.html neu und meldet fehlende Textstellen. Ziel: „fehlende Textstellen: keine“.
4. Texte in JavaScript (WhatsApp-Nachricht des Formulars, „Link folgt“, Kategorie-Labels) stehen im `I18N`-Objekt oben in `app.js`.
5. Produkttexte in `content.js` sind Objekte `{ de, en, es }`.
6. Danach alle Abläufe aus `FLOWS.md` in allen drei Sprachen testen, Desktop (1366px) und Handy (375px).

Ohne Python: en.html und es.html von Hand anpassen – dieselbe Änderung in allen drei Dateien.

## Design-System

- **Stil:** dunkler „Nachthimmel“ + Fallschirm-Orange, cineastisch, großformatige Bilder.
- **Farben (CSS-Variablen in style.css):** `--ink #0e1114` (dunkel), `--paper #f3efe8` (hell), `--accent #ff6a1a` (Orange), `--accent-ink #b84300` (Orange auf hellem Grund), WhatsApp-Grün `#25d366`.
- **Schriften (Fontshare):** Cabinet Grotesk (Überschriften), Satoshi (Fließtext).
- **Spacing:** 4px-System (`--space-1` … `--space-32`), fluide Schriftgrößen (`--text-xs` … `--text-hero`).
- Mobile Navigation (Burger „Menü“) ab ≤1100px.

## Seitenaufbau

1. **Hero:** Name, Kurztext, Buttons „Coaching anfragen“ (WhatsApp) + „Erfolge ansehen“, Kennzahlen (13.000+ Sprünge, 1 Guinness-Rekord, 2 Weltpremieren, 25+ Jahre).
2. **Über mich:** Biografie, Zitat „Life’s short – live large.“, Hobbys (Kitesurfen, Surfen, Klettern, Fitness).
3. **Erfolge:** Guinness-Rekord, zwei Weltpremieren, WM-Ergebnisse, weitere Ergebnisse, ikonische Sprünge.
4. **Coaching:** Online 1:1, persönliches 1:1, Gruppen & Seminare – jeweils WhatsApp-Button mit vorausgefülltem Text.
5. **YouTube:** 3 Videos (laden erst bei Klick, youtube-nocookie), Button zum Kanal.
6. **Tools:** Zwei Kacheln „Supplements“ und „Trainingsgeräte“. Produkte erscheinen ERST nach Klick in einem Fenster (Wunsch von Philip). Direktlinks: `…#supplements` und `…#training`. Menüpunkt „Tools“ scrollt nur zum Abschnitt.
7. **Partner:** Logo-Raster aus `content.js`, Button „Partner werden“.
8. **Kontakt:** Formular (Thema + Name) → öffnet WhatsApp mit Nachricht; Social Links.
9. **Footer:** Impressum/Datenschutz (Platzhalter, Links noch „#“).
10. Schwebender WhatsApp-Button unten rechts.

## Recherchierte Fakten mit Quellen

| Fakt | Quelle |
|---|---|
| Über 13.000 Sprünge, seit 1999 aktiv | https://meridiano.net/otros-deportes/deportes-extremos/carlos-pedro-briceno-el-hombre-que-vuela-por-venezuela-quiero-saltar-desde-el-pico-bolivar-entrevista--20239211400 |
| Guinness-Weltrekord: größte Wingsuit-Formation bei Nacht, 19 Piloten, Bengasi (Libyen), 21.04.2026 | https://www.uspa.org/jumpers-set-guinness-world-record-at-skydive-benghazi , https://www.skydivemag.com/new/wingsuit-night-guinness-world-record |
| Weltpremiere 1: erster BASE-Sprung in den venezolanischen Anden (3.900 m) und erster Wingsuit-Flug über den Pico Bolívar, mit Vincent Cotte (Furia Team), Jan. 2025 | https://www.laiguana.tv/articulos/1321393-salto-base-hombres-alados-merida |
| Weltpremiere 2: Wingsuit-Flug durch die „Gran Grieta“ des Kukenán/Matawi-Tepuis, Jan. 2024, Doku „La vida es bella“ | https://www.ciudadccs.info/publicacion/14391-paracaidista-venezolano-carlos-pedro-briceno-vuela-entre-tepuy-kukenan |
| Erste XRW-Fassrolle (2016) | https://www.skydivemag.com/new/2017-12-18-catching-up-with-carlos-pedro-briceo/ |
| Erster Fallschirmsprung 19.06.1999, San Juan de los Morros | https://www.yumping.com/noticias-aventura/entrevista-a-carlos-pedro-briceno-saltador-base--c1095 |
| BWL-Studium in Australien, vorher Kostenkontrolleur Ölindustrie | https://skillsetmag.com/article/base-jumping-wingsuit-pilot-carlos-pedro/ |
| Ergebnisse (Copa GoPro 2011, Copa Oakley 2012, ProBASE World Cup 2011 3., WWL 2018, Red Bull Aces 2015 15.), USPA-Ratings | https://seyffardt.de/11-winged-men-women-dont-need-to-be-angels-interview-with-carlos-pedro-briceno/ |
| Wingsuit-Flug über El Ávila, 28.11.2021 | https://www.lapatilla.com/2021/12/05/venezolano-carlos-briceno-sobrevuela-el-avila/ |
| Film „Base“ (2017) | https://www.whatsafterthemovie.com/movies/base-2017 |
| YouTube @carlospedroBASE (~21K Abonnenten, Serie „BASE Tripping“) | https://www.youtube.com/@carlospedroBASE |
| Instagram @carlospedrobase | https://instagram.com/carlospedrobase |

**Vom Auftraggeber angegeben, online nicht belegt:** WM 15. Platz Wingsuit und 3. Platz Target Landing. Die beiden Weltpremieren sind recherchiert, aber noch nicht von Carlos bestätigt. Beides steht im Fragenkatalog.

## Offene Punkte (To-do)

- [ ] **WhatsApp-Nummer** in `content.js` → `window.WHATSAPP_NUMBER = "58412…"` (nur Ziffern, mit Ländervorwahl). Bis dahin öffnet WhatsApp ohne Empfänger. Stand 20.11.2026: Philip hat noch keine Nummer.
- [ ] **Amazon-Links** in `content.js` → Feld `url` je Produkt. Philip liefert „später“. Leer = „Link folgt“.
- [x] **Amazon-Shop** (05.12.2026): Banner verlinkt https://www.amazon.com/shop/carlospedrobase. Musik-Sektion mit SoundCloud (carlospedro-1) und Spotify.
- [x] **Logo** eingesetzt (22.11.2026): Header `assets/logo-jet-white.svg`, Hero + Favicon `assets/logo-monogram.svg`, Footer `assets/logo-jet-black.svg`, Vollversion `assets/logo-cb.svg`.
- [ ] **Echte Fotos** statt KI-Bilder (assets/), Bildnachweis für Fotografen.
- [ ] **Partner** (Logos, Links) – aktuell nur Furia Team + 3 Platzhalter.
- [ ] **Impressum/Datenschutz** mit echten Angaben.
- [ ] Antworten aus dem Fragenkatalog einarbeiten (Preise, Coaching-Details, Testimonials, Videos).
- [ ] Domain und Hosting klären (statische Seite: läuft auf Netlify, Vercel, GitHub Pages oder jedem Webspace – einfach den Ordner `carlos-site` hochladen).

## Lokal ansehen

Im Ordner `carlos-site` ausführen: `python3 -m http.server 8000` und dann http://localhost:8000 öffnen. Oder `index.html` direkt im Browser öffnen.
