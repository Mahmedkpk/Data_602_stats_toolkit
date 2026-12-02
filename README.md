# DATA 602 Stats Toolkit

An interactive study site for DATA 602 (Statistical Data Analysis, University of Calgary, Fall 2026). Describe your problem, and it tells you which statistical method fits and how to run it in R.

**Live site:** https://mahmedkpk.github.io/Data_602_stats_toolkit/ (once GitHub Pages is on)

## What it does

- **Find a method:** a question-by-question chooser ("What is the probability about?", "What are you planning?") that leads to the right tool, with a worked example for each path.
- **7 topic modules:** means, one-sample tests, proportions, chi-square and variance, regression, probability basics, and building blocks.
- **Cheat sheets:** a master method map, an R function guide, R distributions, and step-by-step regression workflows.
- Search, light and dark themes, and KaTeX-rendered formulas.

## How it's built

- Plain HTML, CSS and JavaScript with no framework. `build.py` assembles `shell.html`, `style.css`, `data.js`, `app.js` and `content/*.html` into a single `index.html`.
- `tools/run_chunks.py` runs every R snippet for a method in one R session and writes the **real R output** back into the page, so no example output is typed by hand.

```bash
python build.py                                     # rebuild index.html
python tools/run_chunks.py content/b1_means.html TOOL_ID --fill   # refresh R output
```

## Note

These are my own study notes, not official course material. Examples follow the course's lecture topics.
