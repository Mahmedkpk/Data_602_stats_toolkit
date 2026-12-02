"""Build the three pages of the toolkit.

  index.html  landing page (DATA 602 / DATA 603), from hub/
  602.html    DATA 602 app, from shell.html + style.css + data.js + app.js + content/
  603.html    DATA 603 app, from 603/ (layered on style.css)

Run:  python build.py
"""
import glob, os, re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
read = lambda f: open(f, encoding="utf-8").read()
def write(name, s):
    with open(name, "w", encoding="utf-8", newline="\n") as f: f.write(s)

# DATA 602 (unchanged content; the header gains the course switch)
course603 = read("603/style.css")
s = read("shell.html")
parts = [read(f) for f in sorted(glob.glob("content/*.html"))]
s = s.replace("/*STYLE*/", read("style.css") + "\n" + course603).replace("/*DATA*/", read("data.js")).replace("/*APP*/", read("app.js"))
s = s.replace("<!--CONTENT-->", "\n".join(parts))
write("602.html", s)

# DATA 603
updated = re.search(r"updated:\s*'([^']+)'", read("603/course.js")).group(1)
s = read("603/shell.html")
for key, f in [("BASE", "603/base.js"), ("COURSE", "603/course.js"), ("FIG", "603/fig.js"), ("DATA", "603/data.js"), ("APP", "603/app.js")]:
    s = s.replace("/*%s*/" % key, read(f))
s = s.replace("/*STYLE*/", read("style.css") + "\n" + course603).replace("/*UPDATED*/", updated)
write("603.html", s)

# Landing page
s = read("hub/shell.html").replace("/*STYLE*/", read("style.css") + "\n" + course603 + "\n" + read("hub/style.css")).replace("/*UPDATED*/", updated)
write("index.html", s)
print("built index.html, 602.html, 603.html")
