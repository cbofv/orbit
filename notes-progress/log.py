"""Add a line to PROGRESS.md's log and (optionally) set a subject's status.
python3 notes-progress/log.py "message" ["Biology (8461)" "status text"]"""
import sys, pathlib, re
f = pathlib.Path(__file__).with_name("PROGRESS.md")
s = f.read_text()
msg = sys.argv[1]
if len(sys.argv) > 3:
    subj, status = sys.argv[2], sys.argv[3]
    s = re.sub(r"^(\| " + re.escape(subj) + r" \|[^|]*\|)[^|]*\|", lambda m: m.group(1) + " " + status + " |", s, flags=re.M)
if "### Session 2 log" in s:
    s = s.rstrip("\n") + "\n- " + msg + "\n"
else:
    i = s.index("\n## Decisions to review")
    s = s[:i].rstrip("\n") + "\n- " + msg + "\n" + s[i:]
f.write_text(s)
