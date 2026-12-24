"""Turn PDF notes into Markdown with images, so screen readers can follow them.

    pip install pymupdf pillow
    python tools/pdf2md.py "notes/triennale/1/Logica" -o ../notes-md

Give it PDFs or folders. Each PDF gets a folder with:
  README.md    headings, paragraphs, lists, code, tables, and images in place
  images/      pictures, diagrams, and displayed formulas as they looked
  images.tsv   one line per image. Describe an image in the last column and run
               the script again: the description becomes its alternative text.
A report at the end shows which files need a human most.
"""
import argparse, collections, hashlib, os, re, sys, unicodedata
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import pymupdf

MATH = re.compile(r"cambriamath|cmmi|cmsy|cmex|msbm|msam|newcmmath|stix.*math|latinmodernmath|lmmath", re.I)
MONO = re.compile(r"mono|courier|consol|cmtt|lmtt|menlo|cascadia|sourcecode|sfmono|dejavusansm|sftt", re.I)
BULLET = re.compile(r"^\s*[•●○▪■◦‣⁃∙·➢➔]\s*")
DASH = re.compile(r"^\s*[-–]\s+")
CODE = re.compile(r"^\s*(?://|#include|/\*|\*/|[{}]|(?:if|for|while|else|switch|return|cout|cin|int|bool|void|char|float|double|struct|class|public|private|const|using|delete)\b.*[;{})]\s*(?://.*)?$)|^[^.]*[;{}]\s*(?://.*)?$", re.I)
CODE_HINT = re.compile(r"[(){}=<>]|->|::|//|\+\+")
NUMBER = re.compile(r"^\s*(\d{1,2})[.)]\s+(?=\S)")
CONTENTS = re.compile(r"(?:\.\s?){5,}\s*\d*\s*$")
ITALIAN = re.compile(r"\b(?:che|della|sono|per|una|con|del|nel|gli|non)\b", re.I)
ENGLISH = re.compile(r"\b(?:the|and|of|that|with|for|are|this|from|not)\b", re.I)

# People's university addresses are left out; office addresses stay
PERSON = re.compile(r"(?<![\w.])(?!(?:stage|didattica|support|conseguimento|nome|wim|username)[\w.]*@)[a-z][a-z.]+@(?:[a-z.]+\.)?(?:unipd|uniroma1)\.it\b", re.I)


def clean(text):
    """Plain letters instead of mathematical italics, ligatures or private symbols."""
    out = "".join(unicodedata.normalize("NFKC", c) if "\U0001d400" <= c <= "\U0001d7ff" or "\ufb00" <= c <= "\ufb06" else c for c in text)
    return re.sub(r"[\u00ad\u200b\ufeff\ue000-\uf8ff\x00-\x08\x0b-\x1f]", "", out.replace("\u00a0", " "))


def escape(text):
    return re.sub(r"([\\`*_<>\[\]|#$])", r"\\\1", text)


def line_text(line, plain=False):
    """Text of a line, with bold and italics kept."""
    out = ""
    runs = []
    for s in line["spans"]:
        bold = bool(s["flags"] & 16) or "bold" in s["font"].lower()
        ital = bool(s["flags"] & 2) and not MATH.search(s["font"])
        t = clean(s["text"])
        if runs and runs[-1][1:] == [bold, ital]:
            runs[-1][0] += t
        else:
            runs.append([t, bold, ital])
    for t, bold, ital in runs:
        if plain or not t.strip():
            out += t
            continue
        mark = "**" * bold + "*" * ital
        lead, core, tail = re.match(r"(\s*)(.*?)(\s*)$", t, re.S).groups()
        out += lead + mark + escape(core) + mark[::-1] + tail
    return out.replace("****", "")


def share(line, pattern):
    total = sum(len(s["text"].strip()) for s in line["spans"]) or 1
    return sum(len(s["text"].strip()) for s in line["spans"] if pattern.search(s["font"])) / total


def inside(box, areas, amount=0.6):
    r = pymupdf.Rect(box)
    size = abs(r.get_area()) or 1
    return any(abs((r & pymupdf.Rect(a)).get_area()) / size > amount for a in areas)


def text_lines(page):
    flags = pymupdf.TEXT_PRESERVE_WHITESPACE | pymupdf.TEXT_MEDIABOX_CLIP
    for n, block in enumerate(page.get_text("dict", flags=flags)["blocks"]):
        for line in block.get("lines", []):
            if any(s["text"].strip() for s in line["spans"]) and abs(line["dir"][1]) < 0.1:
                line["block"] = n
                first = next(s for s in line["spans"] if s["text"].strip())
                mark = first["text"].strip()
                # Word draws bullets as "o" in Courier or as private symbols
                line["bullet"] = mark == "o" and "courier" in first["font"].lower() or "\ue000" <= mark[0] <= "\uf8ff"
                if line["bullet"]:
                    first["text"] = "• " + mark[1:]
                yield line


def join_rows(lines):
    """Joins pieces printed on the same row, such as a heading and its number."""
    rows = []
    for l in lines:
        x0, y0, x1, y1 = l["bbox"]
        for r in reversed(rows[-6:]):
            a0, b0, a1, b1 = r["bbox"]
            overlap = min(y1, b1) - max(y0, b0)
            gap = max(x0 - a1, a0 - x1)
            if overlap > 0.5 * min(y1 - y0, b1 - b0) and -3 < gap < 45:
                space = [dict(l["spans"][0], text=" ")] if gap > 1 else []
                r["spans"] = r["spans"] + space + l["spans"] if x0 >= a0 else l["spans"] + space + r["spans"]
                r["bbox"] = (min(x0, a0), min(y0, b0), max(x1, a1), max(y1, b1))
                break
        else:
            rows.append(l)
    return rows


def is_code(line, raw):
    return share(line, MONO) > 0.6 or bool(CODE.search(raw) and CODE_HINT.search(raw) and share(line, MATH) < 0.3)

def survey(doc):
    """Body text size, heading sizes, and headers or footers that repeat."""
    sizes, edges = collections.Counter(), collections.Counter()
    for page in doc:
        h = page.rect.height
        for line in text_lines(page):
            for s in line["spans"]:
                sizes[round(s["size"], 0)] += len(s["text"].strip())
            y = line["bbox"][1]
            if y < h * 0.1 or y > h * 0.88:
                edges[re.sub(r"\d+", "0", line_text(line, True)).strip()] += 1
    body = sizes.most_common(1)[0][0] if sizes else 11
    heads = sorted((s for s, n in sizes.items() if s >= body * 1.12 and n > 3), reverse=True)
    repeated = {t for t, n in edges.items() if n > 2 and len(t) < 90}
    return body, heads, repeated


class Images:
    """Saves each picture once and remembers the descriptions people write."""

    def __init__(self, folder):
        self.folder, self.rows, self.names = folder, [], {}
        self.alt = {}
        table = folder / "images.tsv"
        if table.exists():
            for row in table.read_text(encoding="utf-8").splitlines()[1:]:
                cells = row.split("\t")
                if len(cells) > 3 and cells[3].strip():
                    self.alt[cells[0]] = cells[3].strip()

    def add(self, page, box, kind, hint=""):
        box = pymupdf.Rect(box) & page.rect
        if box.is_empty or box.width < 4 or box.height < 4:
            return ""
        pix = page.get_pixmap(clip=box, dpi=170, colorspace=pymupdf.csRGB, alpha=False)
        if pix.is_unicolor:
            return ""
        name = hashlib.sha1(pix.samples).hexdigest()[:12] + ".webp"
        if name not in self.names:
            (self.folder / "images").mkdir(exist_ok=True)
            pix.pil_image().save(self.folder / "images" / name, quality=75)
            self.names[name] = True
            self.rows.append((name, page.number + 1, kind, self.alt.get(name, "")))
        alt = self.alt.get(name)
        if not alt:
            alt = f"Formula, read automatically: {hint}" if hint else f"{kind.capitalize()} on page {page.number + 1}, not described yet"
        return f"![{escape(alt)}](images/{name})"

    def save(self):
        table = self.folder / "images.tsv"
        lines = ["file\tpage\tkind\tdescription"] + ["\t".join(map(str, r)) for r in self.rows]
        table.write_text("\n".join(lines) + "\n", encoding="utf-8")


def table_md(rows):
    rows = [[re.sub(r"\s+", " ", escape(clean(c or ""))).strip() for c in r] for r in rows]
    width = max(map(len, rows))
    rows = [r + [""] * (width - len(r)) for r in rows]
    head = [c or f"Column {i + 1}" for i, c in enumerate(rows[0])]
    return "\n".join(["| " + " | ".join(r) + " |" for r in [head, ["---"] * width] + rows[1:]])


def convert_page(page, body, heads, repeated, images, stats):
    """Returns (kind, text) items in reading order."""
    items, areas = [], []
    drawings = page.get_drawings()

    if len(drawings) > 3:
        for t in page.find_tables().tables:
            rows = t.extract()
            full = sum(bool((c or "").strip()) for r in rows for c in r)
            cells = sum(map(len, rows))
            if len(rows) > 1 and max(map(len, rows)) > 1 and full >= cells * 0.5:
                areas.append(t.bbox)
                items.append((t.bbox, "table", table_md(rows)))
                stats["tables"] += 1

    lines = [l for l in text_lines(page) if not inside(l["bbox"], areas)]

    shots = [pymupdf.Rect(i["bbox"]) for i in page.get_image_info()]
    shots = [r for r in shots if r.width > 12 and r.height > 12]
    if len(drawings) > 5:
        for r in page.cluster_drawings(drawings=drawings):
            words = sum(len(line_text(l, True)) for l in lines if inside(l["bbox"], [r]))
            if r.width > 60 and r.height > 45 and words < 160 and not inside(r, areas) and r.height < page.rect.height * 0.9:
                shots.append(r)
    merged = []
    for r in sorted(shots, key=lambda r: -abs(r.get_area())):
        if not inside(r, merged):
            merged.append(r)
    for r in merged:
        covered = sum(len(line_text(l, True)) for l in lines if inside(l["bbox"], [r]))
        behind = r.get_area() > page.rect.get_area() * 0.8 and covered > 200
        if behind:
            continue
        md = images.add(page, r, "image")
        if md:
            areas.append(r)
            items.append((r, "image", md))
            stats["images"] += 1

    lines = join_rows([l for l in lines if not inside(l["bbox"], areas)])
    if sum(bool(CONTENTS.search(line_text(l, True))) for l in lines) > 7:
        lines = []  # A printed table of contents: the headings replace it
    right = max((l["bbox"][2] for l in lines), default=0)
    formula = None
    for l in lines:
        raw = line_text(l, True).strip()
        y, h = l["bbox"][1], page.rect.height
        edge = y < h * 0.1 or y > h * 0.88
        if CONTENTS.search(raw) or edge and (re.sub(r"\d+", "0", raw) in repeated or re.fullmatch(r"\d+", raw)) or (y < h * 0.16 or y > h * 0.82) and re.fullmatch(r"\d+", raw):
            continue
        size = max(round(s["size"], 0) for s in l["spans"] if s["text"].strip())
        words = re.findall(r"[^\W\d_]{4,}", " ".join(s["text"] for s in l["spans"] if not MATH.search(s["font"])))
        if share(l, MATH) > 0.5 and len(words) < 2:
            box = pymupdf.Rect(l["bbox"])
            if formula and box.y0 < formula[0].y1 + 6 and box.y1 > formula[0].y0 - 6:
                formula[0] |= box
                formula[1] += " " + raw
            else:
                formula = [box, raw]
                items.append((formula, "formula", ""))
            continue
        formula = None
        after_code = items and items[-1][1] == "code" and re.search(r"[;{}]$|^(?:else|return)\b", raw)
        bold = all(s["flags"] & 16 or "bold" in s["font"].lower() for s in l["spans"] if s["text"].strip())
        if is_code(l, raw) or after_code:
            chars = l["spans"][0]
            wide = (chars["bbox"][2] - chars["bbox"][0]) / max(len(chars["text"]), 1) or 5
            items.append((l["bbox"], "code", (l["bbox"][0], wide, line_text(l, True).rstrip())))
        elif size in heads and len(raw) < 140 and re.search(r"\w", raw):
            items.append((l["bbox"], f"h{min(heads.index(size) + 1, 5)}", escape(raw)))
        elif bold and len(raw) < 100 and re.match(r"\d+(?:\.\d+)+\.?\s+\w", raw):
            items.append((l["bbox"], "h5", escape(raw)))
        else:
            items.append((l["bbox"], "text", (line_text(l).rstrip(), raw, l["bbox"][2] < right * 0.86, l["block"], l["bbox"][0])))

    done = []
    for box, kind, value in items:
        if kind == "formula":
            rect, raw = box
            raw = re.sub(r"\s+", " ", raw)
            if len(raw) < 3:
                box, kind, value = rect, "text", (escape(raw), raw, True, -1, rect.x0)
            else:
                box, kind, value = rect, "image", images.add(page, rect + (-4, -3, 4, 3), "formula", raw)
                stats["formulas"] += 1
        done.append((pymupdf.Rect(box), kind, value))
    # Same row: left to right. Otherwise top to bottom.
    done.sort(key=lambda i: (round(i[0].y0 / 3), i[0].x0))
    return done


def convert(pdf, out):
    doc = pymupdf.open(pdf)
    out.mkdir(parents=True, exist_ok=True)
    images, stats = Images(out), collections.Counter(pages=len(doc))
    body, heads, repeated = survey(doc)
    parts, para, code = [], None, []

    def flush():
        nonlocal para
        if para:
            parts.append(re.sub(r"[ \t]{2,}", " ", para["text"]).strip())
        para = None

    def flush_code():
        if code:
            left = min(c[0] for c in code)
            rows = [" " * max(0, round((x - left) / wide)) + t for x, wide, t in code]
            parts.append("```\n" + "\n".join(rows) + "\n```")
            code.clear()

    for page in doc:
        items = convert_page(page, body, heads, repeated, images, stats)
        chars = sum(len(v[1]) for _, k, v in items if k == "text")
        stats["chars"] += chars
        stats["scanned"] += chars < 40 and any(k == "image" for _, k, _ in items)
        for _, kind, value in items:
            if kind != "code":
                flush_code()
            if kind != "text":
                flush()
            if kind == "code":
                code.append(value)
            elif kind[0] == "h":
                level = "#" * (int(kind[1]) + 1)
                if parts and parts[-1].startswith(level + " ") and parts[-1][-1] not in ".?!:" and value[:1].islower():
                    parts[-1] = parts[-1][:-1] + value if re.search(r"\w-$", parts[-1]) else parts[-1] + " " + value
                else:
                    parts.append(f"{level} {value}")
            elif kind in ("table", "image"):
                parts.append(value)
            elif kind == "text":
                text, raw, short, block, x = value
                fresh = para is None or para["short"] or para["end"] in ".:?!;"
                bullet, number = BULLET.match(raw) or (fresh and DASH.match(raw)), fresh and NUMBER.match(raw)
                if bullet:
                    flush()
                    para = {"text": "- " + re.sub(r"^\s*(\**)[•●○▪■◦‣⁃∙·➢➔–-]\s*(\**)\s*", lambda m: "" if m[1] and m[2] else m[1] + m[2], text, count=1)}
                elif number:
                    flush()
                    para = {"text": text.strip()}
                elif para is None or x < para["x"] - 9 and raw[:1].isupper() or (para["short"] and raw[:1].isupper()) or (block != para["block"] and para["end"] in ".:?!;"):
                    flush()
                    para = {"text": text.strip()}
                elif re.search(r"\w-$", para["text"]) and raw[:1].islower():
                    para["text"] = para["text"][:-1] + text.strip()
                else:
                    para["text"] += " " + text.strip()
                para.update(short=short, block=block, end=raw[-1:], x=x)
    flush()
    flush_code()
    images.save()

    parts = [p for p in parts if re.search(r"\w|!\[", p)]
    # Headings step down one level at a time, so they work as an outline
    levels = []
    for i, p in enumerate(parts):
        m = re.match(r"(#+) ", p)
        if m:
            while levels and levels[-1] >= len(m[1]):
                levels.pop()
            levels.append(len(m[1]))
            parts[i] = "#" * (len(levels) + 1) + p[len(m[1]):]
    # Keep list items together so they are read as one list
    text = ""
    for i, p in enumerate(parts):
        same = i and p.startswith("- ") and parts[i - 1].startswith("- ")
        text += ("\n" if same else "\n\n" if i else "") + p
    text = PERSON.sub("(address in the PDF)", text)
    lang = "it" if len(ITALIAN.findall(text)) > len(ENGLISH.findall(text)) else "en"
    title = pdf.stem.replace('"', "'")
    head = f'---\ntitle: "{title}"\nlang: {lang}\npages: {len(doc)}\n---\n\n# {escape(title)}\n\n'
    (out / "README.md").write_text(head + text + "\n", encoding="utf-8")
    stats["described"] = sum(bool(r[3]) for r in images.rows)
    stats["pictures"] = sum(r[2] == "image" for r in images.rows)
    return stats


def write_index(out):
    """One page that links to every converted file."""
    lines = ["# Notes as text", "", "Made automatically from the PDFs with `tools/pdf2md.py`. Images have no descriptions yet, and formulas and code can contain mistakes: the PDF is always the reference.", ""]
    folder = None
    for f in sorted(out.rglob("README.md")):
        path = f.parent.relative_to(out)
        if path == Path("."):
            continue
        if path.parent != folder:
            folder = path.parent
            lines += ["", f"## {' / '.join(folder.parts) or 'Files'}", ""]
        lines.append(f"- [{escape(path.name)}](<{path.as_posix()}/README.md>)")
    (out / "README.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def job(pdf, out):
    try:
        return pdf, convert(pdf, out), ""
    except Exception as error:
        return pdf, None, f"{type(error).__name__}: {error}"


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("inputs", nargs="+", type=Path, help="PDF files or folders")
    ap.add_argument("-o", "--out", type=Path, required=True, help="output folder")
    ap.add_argument("-j", "--jobs", type=int, default=max(1, (os.cpu_count() or 2) // 2))
    args = ap.parse_args()
    jobs = []
    for i in args.inputs:
        if not i.exists():
            sys.exit(f"Not found: {i}")
        for pdf in sorted(i.rglob("*.pdf")) if i.is_dir() else [i]:
            jobs.append((pdf, args.out / (pdf.relative_to(i).with_suffix("") if i.is_dir() else pdf.stem)))
    if not jobs:
        sys.exit("No PDFs found.")
    rows, failed = [], []
    with ProcessPoolExecutor(min(args.jobs, len(jobs))) as pool:
        for n, f in enumerate(as_completed([pool.submit(job, *j) for j in jobs]), 1):
            pdf, stats, error = f.result()
            print(f"[{n}/{len(jobs)}] {pdf.name}" + (f"  FAILED: {error}" if error else ""), flush=True)
            failed.append(pdf) if error else rows.append((pdf, stats))
    report = ["file\tpages\tpages without text\tpictures\tdescribed\tformulas\ttables\tcharacters per page"]
    for pdf, s in sorted(rows, key=lambda r: -r[1]["scanned"] / r[1]["pages"]):
        report.append("\t".join(map(str, (pdf.stem, s["pages"], s["scanned"], s["pictures"], s["described"], s["formulas"], s["tables"], s["chars"] // s["pages"]))))
    (args.out / "report.tsv").write_text("\n".join(report) + "\n", encoding="utf-8")
    write_index(args.out)
    print(f"\n{len(rows)} converted, {len(failed)} failed. See {args.out / 'report.tsv'}")
    sys.exit(bool(failed))


if __name__ == "__main__":
    main()
