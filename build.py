"""Rebuild index.html from its pieces. Run from anywhere: python build.py
Edit shell.html, style.css, data.js, app.js and content/*.html, never index.html itself."""
import glob, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
read = lambda f: open(f, encoding="utf-8").read()
s = read("shell.html")
parts = [read(f) for f in sorted(glob.glob("content/*.html"))]
s = s.replace("/*STYLE*/", read("style.css")).replace("/*DATA*/", read("data.js")).replace("/*APP*/", read("app.js"))
s = s.replace("<!--CONTENT-->", "\n".join(parts))
with open("index.html", "w", encoding="utf-8", newline="\n") as f:
    f.write(s)
print("built", len(parts), "content files,", len(s), "characters")
