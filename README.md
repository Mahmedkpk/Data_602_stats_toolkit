# DATA Toolkit: DATA 602 and DATA 603

Interactive study sites for DATA 602 (Statistical Data Analysis) and DATA 603 (Regression Analysis), University of Calgary, Fall 2026. The landing page (`index.html`) opens either course.

- **DATA 602** (`602.html`): describe your problem, and it tells you which statistical method fits and how to run it in R.
- **DATA 603** (`603.html`): linear regression (L01–L06) and logistic regression (L07–L09) as two step-by-step workflows, 23 segments in lecture order, each with an explanation, a worked example, the full R script and practice questions, plus live charts drawn from the lecture data.

Old links of the form `index.html#/...` still work: the landing page forwards them to `602.html`.

**Live site:** https://mahmedkpk.github.io/Data_602_stats_toolkit/ (once GitHub Pages is on)

## DATA 602: what it does

- **Find a method:** a question-by-question chooser ("What is the probability about?", "What are you planning?") that leads to the right tool, with a worked example for each path.
- **7 topic modules:** means, one-sample tests, proportions, chi-square and variance, regression, probability basics, and building blocks.
- **Cheat sheets:** a master method map, an R function guide, R distributions, and step-by-step regression workflows.
- Search, light and dark themes, and KaTeX-rendered formulas.

## How it's built

- Plain HTML, CSS and JavaScript with no framework. `build.py` writes three self-contained pages:
  - `602.html` from `shell.html`, `style.css`, `data.js`, `app.js` and `content/*.html`;
  - `603.html` from `603/` (`shell.html`, `style.css`, `base.js`, `course.js`, `fig.js`, `data.js`, `app.js`), layered on the 602 stylesheet so both courses share one look;
  - `index.html`, the landing page, from `hub/`.
- In `603/`, `course.js` holds the segments (the order and wording from our study sessions) and reuses steps from `base.js`. `fig.js` draws the charts from `data.js`. The header comment in `course.js` explains how to add a lecture.
- `tools/run_chunks.py` runs every R snippet for a method in one R session and writes the **real R output** back into the page, so no example output is typed by hand.

```bash
python build.py                                     # rebuild index.html, 602.html, 603.html
python tools/run_chunks.py content/b1_means.html TOOL_ID --fill   # refresh R output
```

## Note

These are my own study notes, not official course material. Examples follow the course's lecture topics.
