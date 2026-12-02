#!/usr/bin/env python3
"""Add questions to Krillion (games/krillion.html) from simple text files.

    python3 tools/krillion_add.py file.txt [more.txt ...]           # check only
    python3 tools/krillion_add.py --write file.txt [more.txt ...]   # check, then add

Each question in a file:

    @category|Name a volcano|mount,mt,volcano      <- category, prompt, optional words to ignore when matching
    1: Vesuvius/Mount Vesuvius; Etna; Mount Fuji/Fuji      <- rarity, then answers; "/" separates other ways to write one answer
    3: ...
    4: ...
    5: ...
    6: Hunga Tonga                                  <- exactly one "One in a Krillion" answer
    0: Thames                                       <- optional: answers that are recognised but wrong

Rarity: 1 everyone says it, 2 too clever, 3 well known, 4 rare, 5 deep cut, 6 the gem.
An answer marked "(no)" anywhere is treated as wrong (rarity 0). The same answer twice keeps its first,
most common listing (the gem always wins). A prompt that is already in the game is skipped.
"""
import hashlib, json, re, sys, unicodedata, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = ROOT / "games" / "krillion.html"
CATS = {"geo", "sci", "nature", "food", "sport", "screen", "games", "music", "words", "history", "life"}
SPECIAL = {"æ": "ae", "ø": "o", "ß": "ss", "œ": "oe", "ł": "l", "đ": "d", "ı": "i", "þ": "th", "ð": "d"}
TOK = {"st": "saint", "mt": "mount", "ft": "fort"}


def words(s):  # must match krWords() in krillion.html
    s = str(s or "").lower()
    s = re.sub(r"[æøßœłđıþð]", lambda m: SPECIAL[m.group(0)], s)
    s = unicodedata.normalize("NFD", s)
    s = re.sub(r"[̀-ͯ]", "", s)
    s = s.replace("&", " and ").replace("++", " plus plus ").replace("#", " sharp ")
    s = re.sub(r"['’‘`ʻʼ]", "", s)
    s = re.sub(r"[^a-z0-9]+", " ", s).strip()
    t = [TOK.get(w, w) for w in s.split(" ") if w]
    if len(t) > 1 and t[0] in ("the", "a", "an"):
        t = t[1:]
    return " ".join(t)


def norm(s, strip):  # must match krNorm()
    w = words(s)
    for x in strip or []:
        for ph in (x, x + "s", x + "es"):
            p = words(ph)
            if not p or w == p:
                continue
            w = re.sub(r"\s+", " ", (" " + w + " ").replace(" " + p + " ", " ").replace(" " + p + " ", " ").strip())
    return w.replace(" ", "")


def parse(path):
    out, cur = [], None
    for ln, line in enumerate(open(path, encoding="utf-8"), 1):
        line = line.rstrip("\n").strip()
        if not line:
            continue
        if line.startswith("@"):
            parts = line[1:].split("|")
            cur = {"c": parts[0].strip(), "p": parts[1].strip(), "s": [x.strip() for x in (parts[2] if len(parts) > 2 else "").split(",") if x.strip()], "rows": [], "at": f"{path}:{ln}"}
            out.append(cur)
            continue
        m = re.match(r"^([0-6]):\s*(.*)$", line)
        if not m or not cur:
            raise SystemExit(f"{path}:{ln}: can't read: {line[:60]}")
        for item in m.group(2).split(";"):
            item = item.strip()
            if not item:
                continue
            tier = int(m.group(1))
            if "(no)" in item:
                tier, item = 0, item.replace("(no)", "").strip()
            names = [n.strip() for n in item.split("/") if n.strip()]
            cur["rows"].append([tier] + names)
    return out


def build(q, problems):
    if q["c"] not in CATS:
        problems.append(f"{q['at']}: unknown category {q['c']}")
    gems = [r for r in q["rows"] if r[0] == 6]
    if len(gems) != 1:
        problems.append(f"{q['at']}: {len(gems)} gems in “{q['p']}” (needs exactly 1)")
    used, rows = set(), []
    order = sorted(q["rows"], key=lambda r: (0 if r[0] == 6 else 1 if r[0] == 0 else 2, r[0]))
    for r in order:
        names = []
        for n in r[1:]:
            k = norm(n, q["s"])
            if not k or k in used:
                continue
            used.add(k)
            names.append(n)
        if names:
            rows.append([r[0]] + names)
    rows.sort(key=lambda r: (r[0] == 0, r[0], r[1].lower()))
    real = [r for r in rows if r[0] > 0]
    if len(real) < 12:
        problems.append(f"{q['at']}: only {len(real)} answers in “{q['p']}”")
    rec = {"i": hashlib.sha1(("kr2|" + q["p"]).encode()).hexdigest()[:8], "c": q["c"], "p": q["p"], "n": len(real), "a": rows}
    if q["s"]:
        rec["s"] = q["s"]
    return rec


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    write = "--write" in sys.argv
    html = HTML.read_text(encoding="utf-8")
    m = re.search(r'(<script type="application/json" id="krDB">)(.*?)(</script>)', html, re.S)
    db = json.loads(m.group(2))
    have = {words(q["p"]) for q in db["q"]}
    problems, new = [], []
    for f in args:
        for q in parse(f):
            if words(q["p"]) in have:
                print(f"skip (already in the game): {q['p']}")
                continue
            have.add(words(q["p"]))
            new.append(build(q, problems))
    for p in problems:
        print("PROBLEM", p)
    sizes = sorted(r["n"] for r in new)
    print(f"{len(new)} new questions, {sum(sizes)} answers (smallest {sizes[0] if sizes else 0}, median {sizes[len(sizes)//2] if sizes else 0}, largest {sizes[-1] if sizes else 0})")
    if write and not problems:
        db["q"].extend(new)
        text = json.dumps(db, ensure_ascii=False, separators=(",", ":"))
        html = html[: m.start(2)] + text + html[m.end(2):]
        n = len(db["q"])
        html = re.sub(r"Everything \(game, styles, \d+ prompts\)", f"Everything (game, styles, {n} prompts)", html)
        HTML.write_text(html, encoding="utf-8")
        print(f"Written: {n} prompts in total")
    elif write:
        raise SystemExit("Not written: fix the problems first")


if __name__ == "__main__":
    main()
