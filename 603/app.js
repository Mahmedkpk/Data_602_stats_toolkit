/* =====================================================================
   DATA 603 · APP
   A hash-routed reader built on the DATA 602 toolkit's layout and styles.
   Content: base.js (window.RG, the step library) + course.js (window.COURSE,
   the segments). Charts: fig.js (window.Figs). Data: data.js (window.RGDATA).

   Routes
     #/                         course home
     #/track/<linear|logistic>  workflow, which-tool table, segments by lecture
     #/learn/<seg>/<view>       explain | example | r | practice
     #/concept/<id>             one concept     #/concepts  all concepts
     #/lectures[/<L0x>]         lectures in order
     #/fixes                    corrections to the notes
     #/new                      what changed in each version
     #/search/<q>               search
   ===================================================================== */
(() => {
'use strict';
const RG = window.RG, CO = window.COURSE, F = window.Figs;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };

/* ---------- registry ---------- */
const SEG = CO.segments, TR = CO.tracks, LEC = CO.lectures;
const C = Object.assign({}, RG.concepts, CO.concepts);
const ORDER = [...TR.linear.segments, ...TR.logistic.segments];
for (const [tid, t] of Object.entries(TR)) t.segments.forEach((id, i) => { SEG[id].id = id; SEG[id].n = i + 1; SEG[id].track = tid; });
/* Old Regression Map stage ids point to the segment that now teaches them. */
const STAGE = {};
for (const id of ORDER) (SEG[id].from || []).forEach(st => { if (!STAGE[st]) STAGE[st] = id; });
for (const id of ORDER) SEG[id].parts.forEach(p => { if (p.use && !STAGE[p.use]) STAGE[p.use] = id; });
const firstLec = s => (s.lec.match(/L\d\d/) || ['L01'])[0];
const lecsOf = s => { const m = s.lec.match(/L(\d\d)(?:–L?(\d\d))?/); if (!m) return [firstLec(s)]; const a = +m[1], b = +(m[2] || m[1]); return Array.from({ length: b - a + 1 }, (_, i) => 'L' + String(a + i).padStart(2, '0')); };
const resolvePart = p => p.use ? Object.assign({}, RG.stages[p.use].branches[p.n], p, { use: undefined }) : p;
const partsOf = s => s.parts.map(resolvePart);
const exampleOf = s => s.example || (s.exampleFrom && RG.stages[s.exampleFrom].example) || null;
const viewsOf = s => [['explain', 'Explanation'], ...(exampleOf(s) ? [['example', 'Worked example']] : []), ['r', 'R script'], ['practice', 'Practice']];

/* ---------- rich text: $math$, $$display$$, [[links]] ---------- */
const tex = (t, block) => { try { if (window.katex) return katex.renderToString(t, { displayMode: block, throwOnError: false, strict: false }); } catch { } return `<code>${esc(t)}</code>`; };
const hrefOf = id => C[id] ? '#/concept/' + id : SEG[id] ? '#/learn/' + id + '/explain' : STAGE[id] ? '#/learn/' + STAGE[id] + '/explain' : TR[id] ? '#/track/' + id : null;
const titleOf = id => C[id] ? C[id].t : SEG[id] ? SEG[id].title : STAGE[id] ? SEG[STAGE[id]].title : TR[id] ? TR[id].title : id;
const linkTo = (id, text) => {
  const h = hrefOf(id); if (!h) { console.warn('603: missing link', id); return text || id; }
  if (C[id]) return `<a class="term" href="${h}" data-peek="${id}">${text || esc((RG.short && RG.short[id]) || C[id].t)}</a>`;
  if (text && /^Stage \d+$/.test(text.trim())) text = null;           // old "Stage N" labels → the segment's own title
  return `<a class="seg-link" href="${h}">${text || esc(titleOf(id))}</a>`;
};
const rich = s => {
  if (s == null) return '';
  s = String(s).replace(/\\\$/g, '\u0001');
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => tex(t.trim(), true));
  s = s.replace(/\$([^$\n]+?)\$/g, (_, t) => tex(t, false));
  s = s.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id, txt) => linkTo(id, txt));
  return s.replace(/\u0001/g, '$');
};
const plain = s => String(s || '').replace(/\$\$?([^$]+)\$\$?/g, '$1').replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id, t) => t || titleOf(id)).replace(/<[^>]+>/g, '').replace(/\\(?:frac|left|right|text|hat|bar|quad|qquad|mid|ln|sum|sqrt)/g, ' ').replace(/\\[a-zA-Z]+/g, '').replace(/[{}_^]/g, '').replace(/\s+/g, ' ').trim();
const refs = obj => { const out = new Set(); JSON.stringify(obj).replace(/\[\[([a-z0-9-]+)(\|[^\]]*)?\]\]/g, (_, id) => out.add(id)); return out; };
F.setup({ rich, notes: () => Object.assign({}, RG.figs, CO.figs) });

/* ---------- markup helpers (DATA 602 classes) ---------- */
const heading = (t, sub = '') => `<h1 class="view-title" tabindex="-1">${esc(t)}</h1>${sub ? `<p class="view-sub">${sub}</p>` : ''}`;
const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb">${items.join('<span aria-hidden="true">›</span>')}</nav>`;
const a = (h, t, cls = '') => `<a href="${esc(h)}"${cls ? ` class="${cls}"` : ''}>${esc(t)}</a>`;
const learnURL = (id, v = 'explain') => `#/learn/${id}/${v}`;
const fam = tid => 'fam-' + TR[tid].fam;
const codeOf = c => !c ? '' : typeof c === 'string' ? c : c.src;
const codeHTML = c => { const src = codeOf(c); return src ? `<pre><code class="r">${esc(src.replace(/^\n/, '').replace(/\s+$/, ''))}</code></pre>` : ''; };
const box = (cls, label, body) => body ? `<div class="box ${cls}"><p class="box-label">${label}</p>${/^\s*</.test(body) ? rich(body) : `<p>${rich(body)}</p>`}</div>` : '';
const symbols = sym => sym && sym.length ? `<dl class="symbols">${sym.map(([k, v]) => `<dt>${rich(k)}</dt><dd>${rich(v)}</dd>`).join('')}</dl>` : '';
const table = t => t && t.length ? `<table><thead><tr>${t[0].map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
const figs = f => (f ? [].concat(f) : []).map(id => `<div class="figure" data-fig="${id}"></div>`).join('');
const para = s => !s ? '' : /^\s*<(p|ul|ol|table|div|h\d)\b/.test(s) ? rich(s) : `<p>${rich(s)}</p>`;
const pager = (url, label, dir) => `<a class="pager-${dir}" href="${esc(url)}"><span>${dir === 'prev' ? '← Previous' : 'Next →'}</span><strong>${esc(label)}</strong></a>`;
const dot = tid => `<i class="ch-dot ${fam(tid)}" aria-hidden="true"></i>`;

/* Small drawings for the track cards, in the DATA 602 sketch style: still until hovered,
   then a slow loop (the motion is CSS; off for anyone who prefers reduced motion). */
function sketch(tid) {
  let g = '';
  if (tid === 'linear') {
    const ys = [5.2, 7.1, 8.4, 8.0, 10.9, 12.2, 11.4, 14.6, 15.1, 17.8, 18.4, 21.0];
    g = '<path d="M40 20v105h335" fill="none" stroke="currentColor" opacity=".3"/><path class="fit" d="M55 107L355 40" stroke="currentColor" stroke-width="3.2" fill="none"/>';
    ys.forEach((y, i) => { g += `<circle class="pt" style="--d:${((i * 7) % 12 * .45).toFixed(2)}s;--dy:${i % 2 ? 3 : -3}px" cx="${(55 + i * 27.27).toFixed(1)}" cy="${(132 - y * 4.55).toFixed(1)}" r="6.5" opacity=".9"/>`; });
  } else {
    const zero = [62, 84, 103, 121, 140, 163, 188, 236], one = [176, 214, 247, 268, 291, 318, 340];
    g = '<path d="M40 20v105h335" fill="none" stroke="currentColor" opacity=".3"/><path d="M40 28h335M40 120h335" stroke="currentColor" stroke-dasharray="2 5" opacity=".25"/><path class="s-curve" d="M55 119C150 119 170 115 205 74S260 29 355 29" stroke="currentColor" stroke-width="3.2" fill="none"/>';
    zero.forEach((x, i) => { g += `<circle class="pt0" style="--d:${(i * .37).toFixed(2)}s;--dx:${i % 2 ? 2 : -2}px" cx="${x}" cy="120" r="6.5" opacity=".9"/>`; });
    one.forEach((x, i) => { g += `<circle class="pt1" style="--d:${(i * .41).toFixed(2)}s;--dx:${i % 2 ? -2 : 2}px" cx="${x}" cy="28" r="6.5" opacity=".9"/>`; });
  }
  return `<figure class="concept-sketch mini-sketch sketch-${tid}" aria-hidden="true"><svg viewBox="30 12 355 122">${g}</svg></figure>`;
}

/* ---------- pages ---------- */
function home() {
  main.className = 'course-home wide';
  const last = store.get('d603.last', null), ls = last && SEG[last.id];
  const resume = ls ? `<a class="resume ${fam(ls.track)}" href="${learnURL(last.id, last.view || 'explain')}"><span>Continue where you left off</span><strong>${esc(LEC[firstLec(ls)] ? firstLec(ls) : '')} · ${esc(ls.title)}</strong><b aria-hidden="true">→</b></a>` : '';
  const card = (tid, i) => { const t = TR[tid];
    return `<a class="chapter-card ${fam(tid)}" href="#/track/${tid}"><div class="chapter-top"><span class="chapter-number">0${i + 1}</span><span class="chapter-dates">${t.lectures.join(' · ')}</span><span class="card-arrow" aria-hidden="true">↗</span></div><div class="chapter-body"><div><h2>${esc(t.title)}</h2><p>${esc(t.question)}</p><span class="chapter-meta">${t.segments.length} segments</span></div>${sketch(tid)}</div></a>`; };
  main.innerHTML = `<div class="home-intro"><p class="eyebrow">DATA 603 · REGRESSION</p>${heading('Two models. One way of working.', 'Linear regression for a number, logistic regression for a yes or no. Each one is a workflow you can follow step by step, in the order we studied it.')}</div>${resume}
  <div class="chapter-grid">${card('linear', 0)}${card('logistic', 1)}</div>
  <div class="date-shortcuts"><span>Jump to a lecture</span><div>${Object.keys(LEC).map(l => `<a href="#/lectures/${l}">${dot(l >= 'L07' ? 'logistic' : 'linear')}${l}</a>`).join('')}</div></div>
  <section class="home-more"><h2>Around the guide</h2><div class="more-grid">
    <a href="#/concepts"><strong>All concepts</strong><span>${Object.keys(C).length} linked terms, each with its formula, R and where it's used.</span></a>
    <a href="#/fixes"><strong>Corrections to the notes</strong><span>Every slip in the lecture notes, in one place.</span></a>
    <a href="#/new"><strong>What's new</strong><span>Version ${esc(CO.version)}, updated ${esc(CO.updated)}.</span></a>
  </div></section>`;
}

function track(tid) {
  const t = TR[tid]; if (!t) return notFound();
  main.className = 'chapter-page wide ' + fam(tid);
  const byLec = {}; t.segments.forEach(id => (byLec[firstLec(SEG[id])] ||= []).push(id));
  const tree = t.lectures.filter(l => byLec[l]).map(l => `<section class="tree-lecture"><div class="tree-date">${l}</div><div class="tree-content"><h2>${a('#/lectures/' + l, LEC[l].title)}</h2><ol>${byLec[l].map(id => `<li><a href="${learnURL(id)}"><em>${String(SEG[id].n).padStart(2, '0')}</em>${esc(SEG[id].title)}</a><span class="kind">${esc(SEG[id].lec)}</span><span aria-hidden="true">→</span></li>`).join('')}</ol></div></section>`).join('');
  const flow = `<div class="flow" style="--cols:${t.flow.length}">${t.flow.map((p, i) => `<div class="flow-phase"><p class="flow-name"><b>${i + 1}</b>${esc(p.name)}</p><p class="flow-note">${esc(p.note)}</p><ol>${p.steps.map(([id, label]) => `<li><a href="${learnURL(id)}">${esc(label)}</a></li>`).join('')}</ol></div>`).join('')}</div><p class="flow-loop">${rich(t.loop)}</p>`;
  const which = `<table class="which"><thead><tr><th>The question you're asking</th><th>Tool</th><th>In R</th><th>Decide</th><th>Segment</th></tr></thead><tbody>${t.which.map(r => `<tr><td>${rich(r[0])}</td><td>${rich(r[1])}</td><td><code>${esc(r[2])}</code></td><td>${rich(r[3])}</td><td><a href="${learnURL(r[4])}">${String(SEG[r[4]].n).padStart(2, '0')} · ${esc(SEG[r[4]].title)}</a></td></tr>`).join('')}</tbody></table>`;
  main.innerHTML = crumbs([a('#/', 'Course'), esc(t.title)]) + `<div class="chapter-heading"><div><p class="eyebrow">TRACK 0${tid === 'linear' ? 1 : 2} · ${esc(t.lec)}</p>${heading(t.title, esc(t.description))}</div>${sketch(tid)}</div>
  <section class="track-section"><h2 class="section-title">Work a problem in this order</h2><p class="section-sub">The order you use on an exam question, which isn't quite the teaching order. Each step opens the segment that teaches it.</p>${flow}</section>
  <section class="track-section"><h2 class="section-title">Segments, lecture by lecture</h2><div class="lecture-tree">${tree}</div></section>
  <section class="track-section"><h2 class="section-title">Which tool answers which question?</h2><p class="section-sub">The decisions in this track on one page.</p><div class="prose wide-prose">${which}</div></section>
  <p class="chapter-end">${tid === 'linear' ? a('#/track/logistic', 'Next: logistic regression →') : a('#/track/linear', '← Back to linear regression')}</p>`;
}

function partHTML(p, i, sid) {
  return `<section class="part" id="${sid}-${i + 1}"><h2 class="part-title"><span class="part-n">${i + 1}</span><span>${rich(p.t)}${p.s ? `<small>${rich(p.s)}</small>` : ''}</span></h2>
  ${para(p.body)}${p.f ? `<div class="formula">${rich(p.f)}</div>` : ''}${symbols(p.sym)}${table(p.table)}${figs(p.fig)}${codeHTML(p.code)}${p.out ? `<pre class="out">${esc(p.out)}</pre>` : ''}${para(p.after)}${box('decide', 'Decide', p.decide)}${box('traps', 'Heads-up on the notes', p.heads)}</section>`;
}

function learn(id, view = 'explain') {
  const s = SEG[id]; if (!s) return notFound();
  const views = viewsOf(s); if (!views.some(v => v[0] === view)) view = 'explain';
  const t = TR[s.track], list = t.segments, i = list.indexOf(id), gi = ORDER.indexOf(id);
  main.className = 'reader-page wide ' + fam(s.track);
  store.set('d603.last', { id, view });
  const prev = ORDER[gi - 1], next = ORDER[gi + 1];
  const outline = `<aside class="reader-sidebar"><details class="lecture-outline" open><summary><span>${esc(t.title)} · ${list.length} segments</span></summary><nav aria-label="Segments"><ol>${list.map((sid, k) => `<li><a href="${learnURL(sid)}" ${sid === id ? 'aria-current="page"' : ''}><span class="topic-number">${k + 1}</span><span>${esc(SEG[sid].title)}<small class="outline-lec">${esc(SEG[sid].lec)}</small></span></a></li>`).join('')}</ol></nav>${a('#/track/' + s.track, '← ' + t.title + ' workflow', 'outline-back')}</details></aside>`;
  const tabs = `<nav class="reading-tabs" aria-label="Segment views">${views.map(([k, l]) => `<a href="${learnURL(id, k)}" ${k === view ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>`;
  let body = '';
  const parts = partsOf(s);
  if (view === 'explain') {
    body = `<div class="prose"><p class="seg-question">${rich(s.q)}</p><p class="lead">${rich(s.lead)}</p>
      <nav class="part-index" aria-label="Steps in this segment"><p class="box-label">In this segment</p><ol>${parts.map((p, k) => `<li><a href="#${id}-${k + 1}" data-jump>${rich(p.t)}</a></li>`).join('')}</ol></nav>
      ${parts.map((p, k) => partHTML(p, k, id)).join('')}</div>
      <a class="next-action" href="${learnURL(id, exampleOf(s) ? 'example' : 'practice')}"><span>Put the idea to work</span><strong>${exampleOf(s) ? 'Follow the worked example' : 'Try the practice questions'} <span aria-hidden="true">→</span></strong></a>`;
  } else if (view === 'example') {
    const ex = exampleOf(s);
    body = `<div class="prose"><div class="box example"><p class="box-label">Worked example · ${rich(ex.t)}</p>${ex.intro ? para(ex.intro) : ''}<ol class="steps">${ex.steps.map(x => `<li>${rich(x)}</li>`).join('')}</ol></div>${figs(ex.fig)}${ex.code ? `<h2>The R for this example</h2>${codeHTML(ex.code)}` : ''}</div>
      <a class="next-action" href="${learnURL(id, 'practice')}"><span>Check yourself</span><strong>Try the practice questions <span aria-hidden="true">→</span></strong></a>`;
  } else if (view === 'r') {
    const chunks = parts.filter(p => p.code).map(p => `# ---- ${plain(p.t)} ----\n${codeOf(p.code).replace(/^\n/, '').replace(/\s+$/, '')}`);
    const ex = exampleOf(s); if (ex && ex.code) chunks.push(`# ==== Worked example: ${plain(ex.t)} ====\n${codeOf(ex.code).replace(/^\n/, '').replace(/\s+$/, '')}`);
    body = `<p class="reading-hint">Every R chunk in this segment, in order, with each argument commented. Copy it into an R script and run it from the top.</p><div class="prose">${chunks.length ? `<pre class="complete-script"><code class="r">${esc(chunks.join('\n\n'))}</code></pre>` : '<p>This segment is about reading output, so it has no R of its own. The R lives in the segments it links to.</p>'}</div>`;
  } else {
    const pointers = [...(s.from || []).flatMap(st => RG.stages[st].practice || []), ...(s.pointers || [])];
    body = `<div class="prose"><p class="reading-hint">Answer on paper first, then open the answer.</p><ol class="practice">${(s.practice || []).map((q, k) => `<li><div class="pq">${para(q.q)}</div><details class="answer"><summary>Show answer</summary>${para(q.a)}</details></li>`).join('')}</ol>
      ${pointers.length ? `<div class="box tmpl-ptr"><p class="box-label">From the lectures · no solutions here</p><p>These lecture problems use this segment. Work them with the steps above.</p><ul>${pointers.map(p => `<li>${rich(p)}</li>`).join('')}</ul></div>` : ''}</div>`;
  }
  const terms = [...refs({ q: s.q, l: s.lead, p: parts })].filter(x => C[x]);
  main.innerHTML = crumbs([a('#/', 'Course'), a('#/track/' + s.track, t.title), a('#/lectures/' + firstLec(s), s.lec)]) + `<div class="reader-layout">${outline}<article class="reader-article"><p class="eyebrow">${esc(s.lec)} <span aria-hidden="true">/</span> SEGMENT ${i + 1} OF ${list.length}</p>${heading(s.title, esc(s.sub))}${tabs}<div id="reading-content">${body}</div>
  <nav class="reading-pagination" aria-label="Continue studying">${prev ? pager(learnURL(prev), (SEG[prev].track !== s.track ? TR[SEG[prev].track].short + ' · ' : '') + SEG[prev].title, 'prev') : pager('#/track/' + s.track, t.title + ' workflow', 'prev')}${next ? pager(learnURL(next), (SEG[next].track !== s.track ? TR[SEG[next].track].short + ' · ' : '') + SEG[next].title, 'next') : pager('#/', 'Back to the course', 'next')}</nav>
  ${terms.length ? `<details class="resources"><summary>Terms used in this segment (${terms.length})</summary><p class="term-cloud">${terms.map(x => linkTo(x, esc(C[x].t))).join('')}</p></details>` : ''}</article></div>`;
  if (matchMedia('(max-width: 800px)').matches) $('.lecture-outline').open = false;
}

function conceptBody(id, full) {
  const c = C[id];
  return `<p class="lead">${rich(c.plain)}</p>${c.f ? `<div class="formula">${rich(c.f)}</div>` : ''}${symbols(c.sym)}${full && c.more ? para(c.more) : ''}${full ? figs(c.fig) : ''}${c.r ? `<h2>In R</h2>${codeHTML(c.r)}` : ''}${full ? box('traps', 'Heads-up on the notes', c.note) : ''}`;
}
const usedIn = id => ORDER.filter(sid => { const s = SEG[sid]; return refs({ q: s.q, l: s.lead, p: partsOf(s), e: exampleOf(s), pr: s.practice }).has(id); });
function concept(id) {
  const c = C[id]; if (!c) return notFound();
  main.className = 'concept-page wide ' + (c.tr === 'log' ? 'fam-logistic' : 'fam-linear');
  const used = usedIn(id), related = [...refs({ p: c.plain, m: c.more, n: c.note, s: c.sym })].concat(c.see || []).filter((x, i, arr) => x !== id && C[x] && arr.indexOf(x) === i);
  const later = Object.keys(C).filter(x => x !== id && (refs(C[x]).has(id) || (C[x].see || []).includes(id)));
  main.innerHTML = crumbs([a('#/', 'Course'), a('#/concepts', 'Concepts'), esc(c.t)]) + `<div class="concept-layout"><article><p class="eyebrow">${esc(c.lec)} · ${c.tr === 'log' ? 'LOGISTIC' : c.tr === 'both' ? 'LINEAR + LOGISTIC' : 'LINEAR'}${c.aka ? ` <span aria-hidden="true">/</span> ALSO: ${esc(c.aka)}` : ''}</p>${heading(c.t)}<div class="prose">${conceptBody(id, true)}</div></article>
  <aside class="concept-aside">${used.length ? `<h2>Used in these segments</h2><ul class="quiet-list">${used.map(s => `<li>${dot(SEG[s].track)}<a href="${learnURL(s)}">${esc(SEG[s].title)}</a></li>`).join('')}</ul>` : ''}${related.length ? `<h2>Builds on</h2><p class="term-cloud">${related.map(x => linkTo(x, esc(C[x].t))).join('')}</p>` : ''}${later.length ? `<h2>Later ideas that rely on it</h2><p class="term-cloud">${later.map(x => linkTo(x, esc(C[x].t))).join('')}</p>` : ''}</aside></div>`;
}

function concepts(params) {
  main.className = 'wide';
  const q = params.get('q') || '', tr = params.get('tr') || 'all';
  main.innerHTML = `<p class="eyebrow">DATA 603 · GLOSSARY</p>${heading('All concepts', `${Object.keys(C).length} terms. Click one for a quick look; open it for the full page.`)}<div class="concept-tools"><label class="sr-only" for="cq">Filter concepts</label><input id="cq" type="search" placeholder="Filter, e.g. odds" value="${esc(q)}"><div class="view-switch" role="group">${[['all', 'All'], ['lin', 'Linear'], ['log', 'Logistic']].map(([k, l]) => `<a href="#/concepts?tr=${k}" ${k === tr ? 'aria-current="page"' : ''} data-tr="${k}">${l}</a>`).join('')}</div></div><div id="concept-list"></div>`;
  const fill = () => { const qq = $('#cq').value.toLowerCase();
    const items = Object.entries(C).filter(([id, c]) => (tr === 'all' || c.tr === tr || c.tr === 'both') && (c.t + ' ' + (c.aka || '') + ' ' + plain(c.plain)).toLowerCase().includes(qq)).sort((x, y) => x[1].lec.localeCompare(y[1].lec) || x[1].t.localeCompare(y[1].t));
    $('#concept-list').innerHTML = items.length ? `<ul class="concept-index">${items.map(([id, c]) => `<li class="${c.tr === 'log' ? 'fam-logistic' : 'fam-linear'}"><a href="#/concept/${id}" data-peek="${id}"><strong>${esc(c.t)}</strong><span>${esc(c.lec)} · ${esc(plain(c.plain).slice(0, 140))}${plain(c.plain).length > 140 ? '…' : ''}</span></a></li>`).join('')}</ul>` : '<p>Nothing matches.</p>'; };
  $('#cq').addEventListener('input', fill); fill();
}

function lectures(id) {
  main.className = 'wide';
  main.innerHTML = `<p class="eyebrow">DATA 603 · LECTURES</p>${heading('Lecture by lecture', 'Where each lecture lands in the two tracks.')}<div class="chronology">${Object.entries(LEC).map(([l, x]) => { const tid = l >= 'L07' ? 'logistic' : 'linear', segs = ORDER.filter(s => lecsOf(SEG[s]).includes(l));
    return `<section class="lecture-block ${fam(tid)}" id="lec-${l}"><div class="date-badge">${dot(tid)}${l}</div><div><span class="eyebrow">${esc(TR[tid].title)}</span><h2>${esc(x.title)}</h2><p>${rich(x.sum)}</p><ol class="lecture-segs">${segs.map(s => `<li><a href="${learnURL(s)}">${esc(SEG[s].title)}</a></li>`).join('')}</ol></div></section>`; }).join('')}</div>`;
  if (id) scrollTarget = '#lec-' + id;
}

function fixes() {
  main.className = 'wide';
  const inline = ORDER.flatMap(sid => partsOf(SEG[sid]).filter(p => p.heads).map(p => ({ sid, t: p.t, h: p.heads })));
  main.innerHTML = `<p class="eyebrow">DATA 603 · CORRECTIONS</p>${heading('Corrections to the notes', 'Slips in the lecture notes and code, so they don\'t cost marks. Each heads-up also appears in its segment.')}
  <div class="prose wide-prose"><h2>Errors in the notes</h2><table><thead><tr><th>Lecture</th><th>Where</th><th>The notes say</th><th>It should be</th></tr></thead><tbody>${CO.errata.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${rich(r[2])}</td><td>${rich(r[3])}</td></tr>`).join('')}</tbody></table>
  <h2>Heads-ups inside the segments</h2>${inline.map(x => `<div class="box traps"><p class="box-label">${dot(SEG[x.sid].track)}${esc(SEG[x.sid].lec)} · <a href="${learnURL(x.sid)}">${esc(SEG[x.sid].title)}</a> · ${rich(x.t)}</p><p>${rich(x.h)}</p></div>`).join('')}</div>`;
}

function whatsNew() {
  main.className = 'wide';
  main.innerHTML = `<p class="eyebrow">VERSION ${esc(CO.version)} · ${esc(CO.updated)}</p>${heading("What's new", 'Each update folds the newest lecture into the right segments, then logs it here.')}<div class="chronology">${CO.changelog.map(v => `<section class="lecture-block"><div class="date-badge">v${esc(v.v)}<small>${esc(v.date)}</small></div><div><h2>${esc(v.title)}</h2><ul>${v.items.map(x => `<li>${rich(x)}</li>`).join('')}</ul></div></section>`).join('')}</div>`;
}

function search(q) {
  main.className = 'wide'; $('#q').value = q;
  main.innerHTML = heading(q ? `Results for “${q}”` : 'Search');
  if (!q.trim()) { main.insertAdjacentHTML('beforeend', '<p>Search segments, concepts, lectures and R functions.</p>'); return; }
  const words = q.toLowerCase().split(/\s+/).filter(Boolean), hit = txt => { const t = txt.toLowerCase(); return words.every(w => t.includes(w)); };
  const segs = ORDER.filter(id => { const s = SEG[id]; return hit([s.title, s.sub, s.lec, plain(s.q), plain(s.lead), ...partsOf(s).map(p => plain(p.t) + ' ' + plain(p.body) + ' ' + codeOf(p.code))].join(' ')); });
  const cons = Object.keys(C).filter(id => hit([C[id].t, C[id].aka || '', plain(C[id].plain), codeOf(C[id].r)].join(' ')));
  const lecs = Object.keys(LEC).filter(l => hit(l + ' ' + LEC[l].title + ' ' + plain(LEC[l].sum)));
  const group = (title, items) => items.length ? `<section class="search-group"><h2>${title}</h2><ul class="quiet-list">${items.slice(0, 8).map(x => `<li>${x}</li>`).join('')}</ul>${items.length > 8 ? `<details class="resources"><summary>Show ${items.length - 8} more</summary><ul class="quiet-list">${items.slice(8).map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''}</section>` : '';
  const out = group('Segments', segs.map(id => `${dot(SEG[id].track)}<a href="${learnURL(id)}">${esc(SEG[id].title)}</a><p>${esc(SEG[id].lec)} · ${esc(SEG[id].sub)}</p>`)) + group('Concepts', cons.map(id => `<a href="#/concept/${id}">${esc(C[id].t)}</a><p>${esc(plain(C[id].plain).slice(0, 150))}</p>`)) + group('Lectures', lecs.map(l => `<a href="#/lectures/${l}">${l} · ${esc(LEC[l].title)}</a>`));
  main.insertAdjacentHTML('beforeend', out || '<p>No matches. Try “odds ratio”, “Box-Cox”, “lrtest” or a lecture like L08.</p>');
}

function notFound() { main.className = 'wide'; main.innerHTML = heading('Page not found') + '<p>That link does not match a page in this guide.</p>' + a('#/', 'Go to the DATA 603 home'); }

/* ---------- peek dialog for concepts ---------- */
function peek(id) {
  if (!C[id]) return; let d = $('#concept-dialog');
  if (!d) { d = document.createElement('dialog'); d.id = 'concept-dialog'; d.className = 'concept-dialog'; document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  d.setAttribute('aria-labelledby', 'peek-title');
  d.innerHTML = `<div class="dialog-top"><span class="eyebrow">A CLOSER LOOK · ${esc(C[id].lec)}</span><button class="close-dialog" aria-label="Close">Close <span aria-hidden="true">×</span></button></div><h2 id="peek-title">${esc(C[id].t)}</h2><div class="prose">${conceptBody(id, false)}<p><a class="open-full" href="#/concept/${id}">Open the full page: formula, chart, where it's used →</a></p></div>`;
  enhance(d); $('.close-dialog', d).addEventListener('click', () => d.close());
  $$('a', d).forEach(x => x.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; if (x.dataset.peek) { e.preventDefault(); peek(x.dataset.peek); } else d.close(); }));
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
document.addEventListener('click', e => {
  const p = e.target.closest('a[data-peek]');
  if (p && !p.closest('#concept-dialog') && !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) { e.preventDefault(); peek(p.dataset.peek); return; }
  const j = e.target.closest('a[data-jump]');
  if (j) { e.preventDefault(); const t = document.getElementById(j.getAttribute('href').slice(1)); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
});

/* ---------- enhance: R highlighting, copy buttons, scrollable tables, charts ---------- */
function enhance(root) {
  const token = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|(\b(?:for|in|if|else|function|while|return|library|TRUE|FALSE|NULL|Inf|NA)\b)|([A-Za-z.][\w.]*(?=\())/g;
  $$('pre > code.r', root).forEach(code => { if (code.dataset.hl) return; const text = code.textContent; let out = '', at = 0; for (const m of text.matchAll(token)) { out += esc(text.slice(at, m.index)) + `<span class="${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : m[4] ? 'k' : 'f'}">${esc(m[0])}</span>`; at = m.index + m[0].length; } code.innerHTML = out + esc(text.slice(at)); code.dataset.hl = '1'; });
  $$('pre', root).forEach(pre => { if (pre.parentElement.classList.contains('code')) return; const wrap = document.createElement('div'); wrap.className = 'code' + (pre.classList.contains('out') ? ' out-wrap' : ''); pre.before(wrap); wrap.append(pre); const b = document.createElement('button'); b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy'; b.setAttribute('aria-label', pre.classList.contains('complete-script') ? 'Copy complete R script' : pre.classList.contains('out') ? 'Copy output' : 'Copy code');
    b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; } catch { const f = document.createElement('textarea'); f.value = pre.textContent; document.body.append(f); f.select(); b.textContent = document.execCommand('copy') ? 'Copied' : 'Select and copy'; f.remove(); } setTimeout(() => b.textContent = 'Copy', 1800); }); wrap.append(b); });
  $$('table', root).forEach(t => { if (t.closest('.table-scroll') || t.closest('.figure')) return; const w = document.createElement('div'); w.className = 'table-scroll'; w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Scrollable table'); t.before(w); w.append(t); });
  $$('[data-bare]', root).forEach(el => el.classList.add('bare'));
  F.mount(root);
  $$('[data-bare] .fig-intro, [data-bare] .fig-explain', root).forEach(x => x.remove());
}

/* ---------- router ---------- */
let scrollTarget = null;
function route() {
  const raw = location.hash.slice(1).replace(/^\//, ''), [path, ...qs] = raw.split('?');
  let parts; try { parts = path.split('/').filter(Boolean).map(decodeURIComponent); } catch { return notFound(); }
  const [head, ...rest] = parts, params = new URLSearchParams(qs.join('?'));
  $('#concept-dialog')?.close(); scrollTarget = null; main.className = '';
  if (!head) home(); else if (head === 'track') track(rest[0]); else if (head === 'learn') learn(rest[0], rest[1]); else if (head === 'concept') concept(rest[0]); else if (head === 'concepts') concepts(params); else if (head === 'lectures') lectures(rest[0]); else if (head === 'fixes') fixes(); else if (head === 'new') whatsNew(); else if (head === 'search') search(rest.join('/')); else notFound();
  const navKey = !head ? 'course' : head === 'track' ? rest[0] : head === 'learn' && SEG[rest[0]] ? SEG[rest[0]].track : head === 'concept' || head === 'concepts' ? 'concepts' : '';
  $$('[data-nav]').forEach(x => { if (x.dataset.nav === navKey) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  document.body.classList.toggle('home-route', !head);
  enhance(main);
  document.title = ($('h1', main)?.textContent || 'Study') + ' · DATA 603 Toolkit';
  requestAnimationFrame(() => { if (scrollTarget) { const t = $(scrollTarget, main); if (t) { t.scrollIntoView({ block: 'start' }); return; } } window.scrollTo(0, 0); $('h1', main)?.focus({ preventScroll: true }); });
}

/* ---------- chrome: theme, search, progress, back to top ---------- */
function theme() { const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; $('#theme-toggle').textContent = dark ? '☀' : '☾'; $('#theme-toggle').setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`); return dark; }
$('#theme-toggle').addEventListener('click', () => { const next = theme() ? 'light' : 'dark'; document.documentElement.dataset.theme = next; try { localStorage.setItem('d602.theme', next); } catch { } theme(); F.redrawAll(); });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { theme(); F.redrawAll(); });
$('#search-form').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/search/' + enc($('#q').value.trim()); });
$('.skip-link').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('hashchange', route);
const bar = document.createElement('div'); bar.className = 'read-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
const top = document.createElement('button'); top.type = 'button'; top.className = 'to-top'; top.setAttribute('aria-label', 'Back to top'); top.textContent = '↑'; document.body.append(top);
top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
let ticking = false; const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; const h = document.documentElement.scrollHeight - innerHeight, long = h > innerHeight * .8; bar.style.transform = `scaleX(${long ? Math.min(1, scrollY / h) : 0})`; bar.className = 'read-progress ' + main.className; top.classList.toggle('show', long && scrollY > innerHeight * 1.2); }); };
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); addEventListener('hashchange', () => setTimeout(onScroll, 50));
document.addEventListener('keydown', e => { if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input,textarea,select,[contenteditable="true"]')) { e.preventDefault(); $('#q').focus(); $('#q').select(); } else if (e.key === 'Escape' && document.activeElement === $('#q')) $('#q').blur(); });
$('#built-count').textContent = `${ORDER.length} segments · ${Object.keys(C).length} concepts`;
/* KaTeX loads with defer, so the first render waits for it. */
const start = () => { theme(); route(); };
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
