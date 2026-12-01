"""Add <script> tags to index.html for any notes/*.js file not yet loaded (just before app.js), then stamp."""
import pathlib, re, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
p = root / "index.html"; s = p.read_text()
for f in sorted((root / "notes").glob("*.js")):
    rel = "notes/" + f.name
    if f'src="{rel}' in s: continue
    m = re.search(r'<script src="app\.js[^"]*" defer></script>\n', s)
    s = s[:m.start()] + f'<script src="{rel}" defer></script>\n' + s[m.start():]
    print("added", rel)
p.write_text(s)
subprocess.run(["python3", str(root / "tools/stamp.py")], check=True)
