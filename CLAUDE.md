# hurrlipurr.de — Kontext für Claude

## Projekt

Statische Webseite für Oliver Heck unter `https://www.hurrlipurr.de`. Gebaut mit **Zola 0.22.1** (Arch Linux, via pacman).

## Tech-Stack

- **Generator**: Zola 0.22.1
- **Templates**: Tera (`.html` in `templates/`)
- **CSS**: SCSS via `sass/style.scss` (Zola kompiliert nativ, kein Node nötig)
- **JavaScript**: `static/nav.js` (Hamburger-Menü + Lightbox mit Prev/Next)
- **Deployment**: `bash deploy.sh` → SFTP via lftp zu Strato
- **Passwort**: liegt in `.env` (nicht im Repo)

## Struktur

```
content/
  _index.md              — Bio-Text der Frontseite
  musik/_index.md        — Musik-Sektion
  brettspiel/_index.md   — Brettspiel-Sektion
  fotos/_index.md        — Fotos-Sektion
  fotos/<slug>/index.md  — Einzelner Fotos-Beitrag (co-located mit Bildern)

templates/
  base.html              — Layout, Nav, Footer, Lightbox-Overlay
  index.html             — Frontseite (Hero + letzte 3 Beiträge)
  section.html           — Generische Sektionsseite (Musik, Brettspiel), Teaser-Layout
  fotos.html             — Fotos-Übersicht (mit Teaser + Weiterlesen)
  fotos-page.html        — Einzelner Fotos-Beitrag
  page.html              — Generische Einzelseite
  macros.html            — datum-Makro (deutsche Monatsnamen)
  shortcodes/img.html    — Einzelbild (float=true, wide=true)
  shortcodes/img2.html   — Zwei Bilder nebeneinander (Grid)
```

## Inhalte schreiben

Gilt für alle Sektionen gleich. Verzeichnis mit `index.md` anlegen, Bilder daneben legen.

```toml
+++
title = "Titel"
date = YYYY-MM-DD
template = "fotos-page.html"

[extra]
kategorie = "Sketch"   # optional, nur Fotos-Posts; default = "Fotos"
+++

Teaser-Inhalt (Text oder Bilder) ...

<!-- more -->

Weiterer Inhalt nach dem Teaser (optional).
```

- Alles vor `<!-- more -->` erscheint als Teaser auf Übersicht und Frontseite
- „Weiterlesen →" erscheint nur wenn nach `<!-- more -->` tatsächlich Inhalt folgt
- Das `description`-Feld hat keinen Effekt — weglassen

### Shortcodes

| Shortcode | Ergebnis |
|-----------|----------|
| `{{ img(src="f.jpg") }}` | Einzelbild, volle Contentbreite |
| `{{ img(src="f.jpg", caption="Text") }}` | Mit Bildunterschrift |
| `{{ img(src="f.jpg", float=true) }}` | Bild rechts floaten |
| `{{ img(src="f.jpg", wide=true) }}` | Bild bricht aus Content-Spalte aus (bis 53rem) |
| `{{ img2(src1="a.jpg", src2="b.jpg") }}` | Zwei Bilder nebeneinander |
| `{{ img2(src1="a.jpg", src2="b.jpg", caption1="A", caption2="B") }}` | Mit Bildunterschriften |

`img2` kann auch im Teaser (vor `<!-- more -->`) verwendet werden.

## Wichtige CSS-Klassen

| Klasse | Verwendung |
|--------|-----------|
| `.post-previews` | Container für Beitrags-Teaser (alle Sektionen) |
| `.post-preview` | Einzelner Teaser-Artikel |
| `.post-preview-header` | Titel + Kategorie + Datum im Teaser |
| `.post-preview-content` | Teaser-Inhalt (einzelne Bilder max 50% Breite) |
| `.fotos-content` | Content-Bereich in Fotos-Beiträgen (max-width: 46rem) |
| `.post-content` | Content-Bereich in anderen Beiträgen (max-width: 38rem) |
| `figure.photo` | Einzelbild |
| `figure.photo--float` | Float-Bild rechts |
| `figure.photo--wide` | Bild bricht aus Content-Spalte aus |
| `.photo-pair` | Zwei Bilder nebeneinander (Shortcode img2) |
| `.lightbox` | Lightbox-Overlay (max 1000px, Rahmen in $bg) |
| `.lightbox-prev` / `.lightbox-next` | Prev/Next-Navigation in Lightbox |

## Design-Variablen (SCSS)

```scss
$bg:     #f5f2ee;   // Hintergrund
$text:   #1a1a1a;   // Text
$accent: #7a5c4a;   // Akzentfarbe (Links, Hover)
$nav-h:  3.5rem;    // Nav-Höhe
```

## Deployment

```bash
bash deploy.sh
```

Baut die Site (`zola build`) und spiegelt `public/` per SFTP auf Strato.

## Wichtige Regeln

- **Niemals Content-Dateien überschreiben ohne vorher zu lesen.** Der Nutzer schreibt eigene Texte in Markdown-Dateien — diese sind wertvoll und dürfen nicht verloren gehen.
- Keine `highlight_code`-Option in `[markdown]` — existiert in Zola 0.22.1 nicht.
- Deutsche Datumsformatierung über das `datum`-Makro in `macros.html` (Zola hat keine Locale-Unterstützung).
- `description`-Feld im Frontmatter hat keinen Effekt — nicht hinzufügen.
- Zola hängt intern `<span id="continue-reading"></span>` an `page.content` — „Weiterlesen"-Logik per Split auf diesen Span implementiert, nicht per Längenvergleich.
