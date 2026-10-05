#!/usr/bin/env python3
"""Run a tool's Workflow script chunks in R, in order, in one session.

usage: run_chunks.py CONTENT_FILE TOOL_ID [--fill]

A script chunk is <pre data-script[="label"]><code class="r">...</code></pre> inside
<template data-tool="TOOL_ID" data-tab="workflow">.  All chunks run top to bottom
in ONE R session (exactly what the R tab's "complete script" will be).
Without --fill: prints each chunk's code and its output.
With --fill: for each chunk, the first <pre class="out" data-out> that follows it
(before the next script chunk) is replaced with the real output.
Exit code 1 if R reports an error.
"""
import re, sys, html, subprocess, tempfile, os
path, tool = sys.argv[1], sys.argv[2]
fill = '--fill' in sys.argv
s = open(path, encoding='utf-8').read()
m = re.search(r'(<template data-tool="%s" data-tab="workflow">)(.*?)(</template>)' % re.escape(tool), s, re.S)
if not m: sys.exit('no workflow template for ' + tool)
body = m.group(2)
CH = re.compile(r'<pre data-script(?:="[^"]*")?>\s*<code class="r">(.*?)</code>\s*</pre>', re.S)
chunks = [(c.start(), c.end(), html.unescape(c.group(1))) for c in CH.finditer(body)]
if not chunks: sys.exit('no data-script chunks in ' + tool)
SEP = '@@@CHUNK@@@'
r = ['.libPaths(c("/root/Rlib", .libPaths()))', 'options(width = 80)',
     'suppressPackageStartupMessages({library(mosaic); library(dplyr); library(ggplot2)})']
for i, (_, _, code) in enumerate(chunks):
    r.append('cat("%s%d\\n")' % (SEP, i))
    r.append(code)
script = '\n'.join(r) + '\n'
with tempfile.NamedTemporaryFile('w', suffix='.R', delete=False) as f:
    f.write(script); fn = f.name
# echo=FALSE: only printed values, as in a notebook's output block
p = subprocess.run(['Rscript', '-e', 'source("%s", echo = FALSE, print.eval = TRUE, max.deparse.length = Inf)' % fn],
                   capture_output=True, text=True, cwd=tempfile.gettempdir())
out = p.stdout
parts = {}
for blk in re.split(r'(?m)^' + SEP, out)[1:]:
    idx, _, rest = blk.partition('\n')
    parts[int(idx)] = rest.rstrip('\n')
err = p.returncode != 0
if not fill or err:
    for i, (_, _, code) in enumerate(chunks):
        print('----- chunk %d -----' % i); print(code.strip()); print('>>> output:'); print(parts.get(i, '(none)'))
    if p.stderr.strip():
        print('===== stderr =====\n' + p.stderr[-4000:])
    sys.exit(1 if err else 0)
# fill mode
OUT = re.compile(r'<pre class="out" data-out>.*?</pre>', re.S)
newbody, last = [], 0
for i, (a, b, _) in enumerate(chunks):
    nxt = chunks[i + 1][0] if i + 1 < len(chunks) else len(body)
    seg = body[b:nxt]
    mo = OUT.search(seg)
    newbody.append(body[last:b])
    if mo:
        txt = parts.get(i, '')
        seg = seg[:mo.start()] + '<pre class="out" data-out>' + html.escape(txt, quote=False) + '</pre>' + seg[mo.end():]
    newbody.append(seg)
    last = nxt
newbody.append(body[last:])
s = s[:m.start(2)] + ''.join(newbody) + s[m.end(2):]
open(path, 'w', encoding='utf-8').write(s)
print('filled', tool, len(chunks), 'chunks')
if p.stderr.strip(): print('stderr (warnings):\n' + p.stderr[-2000:])
