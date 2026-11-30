"""Tick spec points in SPEC_CHECKLIST.md: python3 notes-progress/tick.py "Biology" 4.1. [4.2.1 …]
Ticks every unticked line in that subject's section whose spec code starts with one of the prefixes."""
import sys, pathlib, re
f = pathlib.Path(__file__).with_name("SPEC_CHECKLIST.md")
subject, prefixes = sys.argv[1], sys.argv[2:]
out, inside, n = [], False, 0
for line in f.read_text().split("\n"):
    if line.startswith("## "): inside = line[3:].startswith(subject)
    m = re.match(r"- \[ \] (\S+)", line)
    if inside and m and any(m.group(1).startswith(p) for p in prefixes):
        line = line.replace("- [ ]", "- [x]", 1); n += 1
    out.append(line)
f.write_text("\n".join(out)); print(f"Ticked {n}")
