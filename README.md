# gabrielrovesti.github.io

Source of my personal site: <https://gabrielrovesti.github.io>

Plain HTML and CSS, plus a little JavaScript for the mobile menu and the notes search. GitHub Pages turns the articles from Markdown into HTML when I push. Everything else has no build step.

| Path | Contents |
| :--- | :--- |
| `index.html` | Work, projects, background |
| `it.html` | The home page in Italian. Built by `python -X utf8 tools/italian.py` from `index.html`: run it after every change there, never edit `it.html` by hand |
| `teaching.html`, `js/teaching.js` | My teaching: every lesson as a dot, the path, common questions |
| `notes.html`, `notes/` | University notes, by year and course |
| `_posts/` | Articles, one Markdown file each |
| `writing.html`, `_layouts/` | List of articles and poems, and the page templates |
| `poetries.html`, `_poems/` | My poems: one page, and one short file for each poem |
| `js/notes.js` | Library and course search, both built from the list in `notes.html`. The colour class on each course is its subject |
| `play.html`, `records.html` | Small games, and a record player |
| `css/styles.css` | All styles, for light and dark |
| `docs/` | CV in Italian and English, study plans |
| `fonts/` | Atkinson Hyperlegible, under the SIL Open Font License |

## Add an article

1. Copy `_drafts/template.md` to `_posts/` and name it `YYYY-MM-DD-short-title.md`.
2. Change the title and description, then write. Images go in `img/`.
3. Commit and push. It appears on the Writing page and in the RSS feed a few minutes later.

Files in `_drafts/` are never published on the site, but they are public in this repository. A post dated in the future stays hidden until the site is built on or after that day.

## Add a poem

[**Open a new poem**](https://github.com/gabrielrovesti/gabrielrovesti.github.io/new/main?filename=_poems/titolo.md&value=---%0Atitle%3A%20Titolo%0Adate%3A%202026-12-25%0A---%0A%0APrimo%20verso%2C%0Asecondo%20verso.%0A%0ANuova%20strofa.%0A), also from a phone. Change the file name, title and date, paste the poem and press "Commit changes". That's all: it appears on `poetries.html` a few minutes later, newest first.

- A poem dated in the future stays hidden until that day.
- Every new line is a new verse, and an empty line starts a new stanza.
- Under the date you can add `music: "Song, Artist"` and `reel: https://…`.
- A title with a colon needs quotes: `title: "Uno: due"`.

## Turn the notes into accessible Markdown

[`notes-md/`](notes-md/README.md) holds a text version of every PDF, made by `tools/pdf2md.py`, with images and formulas in place:

```
pip install pymupdf pillow
python tools/pdf2md.py notes -o notes-md
```

1. Open `report.tsv` first. It lists the files with the most pages without text, which need the most work.
2. In a file's `images.tsv`, describe each image in the last column.
3. Run the script again. Your descriptions become the images' alternative text.

Edit `images.tsv` rather than the converted text, because each run rewrites it. Check formulas and code against the PDF: they are the parts most likely to be wrong.

## Use this repo as a template

1. Name your copy `<your-username>.github.io`, then turn on GitHub Pages for the `main` branch in Settings.
2. Replace the text in `index.html`, and the name, email and menu in `notes.html` and `_layouts/default.html`.
3. Set your own title and address in `_config.yml`, and replace the site address in `index.html`, `notes.html` and `_layouts/default.html`.
4. Replace my files in `_posts/`, `notes/`, `docs/`, `img/`, `audio/` and `video/` with yours.

## Adding a project

Each project is an `<article class="card">` in `index.html`: a colour, a drawing, a name, one sentence, and the full text. Copy one and change those. `js/home.js` does the rest.

## Adding a video

Each channel in "Watch and listen" is a link in `index.html`, with its title, one sentence and length. Copy one, change those, and draw a cover. `js/watch.js` puts it on the screen.

## Adding a game or a record

A game is one line in `js/games.js`: name, year, console, colour, a sentence and a small pixel drawing. A record is one `<li>` in `records.html`, plus a groove with the same name in `js/records.js`. The playlist songs are in `js/shuffle.js`.

## After changing the styles or a script

Raise the number after `?v=` in `index.html`, `notes.html`, `play.html`, `records.html`, `poetries.html`, `teaching.html` and `_layouts/default.html`. Otherwise returning visitors may see the new page with the old styles for a few minutes.
