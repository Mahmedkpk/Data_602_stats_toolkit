/* =====================================================================
   DATA 603 · FIGURES
   Live SVG charts drawn from the lecture data (window.RGDATA).
   Each FIG[id](el) fills a <div data-fig="id">. Charts redraw on resize
   and on theme change. Chart notes ("What this chart shows", "Try this",
   "What to notice") come from RG.figs and COURSE.figs.
   ===================================================================== */
(() => {
const D = window.RGDATA;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
let RICH = s => String(s || ''), NOTES = () => ({});
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
const NS = 'http://www.w3.org/2000/svg';
const lin = (d0, d1, r0, r1) => v => r0 + (v - d0) / (d1 - d0) * (r1 - r0);
const nice = (a, b, n = 5) => { const span = b - a, step0 = span / n, mag = 10 ** Math.floor(Math.log10(step0)), st = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0); const out = []; for (let v = Math.ceil(a / st) * st; v <= b + 1e-9; v += st) out.push(+v.toFixed(10)); return out; };
const fmt = (v, d = 2) => Math.abs(v) >= 1000 ? Math.round(v).toLocaleString() : (+v.toFixed(d)).toString();
function frame(W, H, xd, yd, o = {}) {
  const m = { l: o.ml ?? 48, r: o.mr ?? 14, t: o.mt ?? (o.yl ? 30 : 12), b: o.mb ?? 38 };
  const sx = lin(xd[0], xd[1], m.l, W - m.r), sy = lin(yd[0], yd[1], H - m.b, m.t);
  const small = W < 420; let g = '';
  const xt = o.xticks || nice(xd[0], xd[1], small ? 3 : 6), yt = o.yticks || nice(yd[0], yd[1], small ? 3 : 5);
  yt.forEach(v => { g += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${sy(v)}" y2="${sy(v)}"/><text x="${m.l - 8}" y="${sy(v) + 4}" text-anchor="end">${o.yf ? o.yf(v) : fmt(v)}</text>`; });
  xt.forEach(v => { g += `<text x="${sx(v)}" y="${H - m.b + 18}" text-anchor="middle">${o.xf ? o.xf(v) : fmt(v)}</text>`; });
  g += `<line class="ax" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
  if (o.xl) g += `<text x="${(m.l + W - m.r) / 2}" y="${H - 4}" text-anchor="middle">${o.xl}</text>`;
  if (o.yl) g += `<text x="0" y="12" text-anchor="start" style="font-weight:500">${o.yl}</text>`;
  return { sx, sy, g, m };
}
const pathOf = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
const curve = (f, x0, x1, sx, sy, n = 120) => pathOf(Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [sx(x), sy(f(x))]; }));
const Phi = z => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
const qnorm = p => { const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924], b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857], c = [-7.78489400243029e-3, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878], d = [7.78469570904146e-3, 0.32246712907004, 2.445134137143, 3.75440866190742];
  const pl = 0.02425; let q, r; if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  q = p - 0.5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); };
const rng = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const gauss = r => () => { let u = 0, v = 0; while (!u) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const smooth = (pts, k = 25) => { const s = [...pts].sort((a, b) => a[0] - b[0]); return s.map((p, i) => { const w = s.slice(Math.max(0, i - k), i + k + 1); return [p[0], w.reduce((a, q) => a + q[1], 0) / w.length]; }); };
const seg = (opts, cur) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}">${l}</button>`).join('')}</div>`;
const segVal = (el, sel) => { const b = $(sel + ' .on', el); return b ? b.dataset.v : null; };
const wireSeg = (el, draw) => $$('.seg', el).forEach(sg => sg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', sg).forEach(x => x.classList.toggle('on', x === b)); draw(); }));
const logistic = z => 1 / (1 + Math.exp(-z));
const say = (el, html) => { let p = $('.say', el); if (!p) { p = document.createElement('p'); p.className = 'say'; const ro = $('.readout', el); (ro || el.lastElementChild).insertAdjacentElement('afterend', p); } p.innerHTML = html; };
const money = v => '$' + Math.round(v).toLocaleString();

const FIG = {};
const observers = new Set();
function mountFigures(root) {
  $$('[data-fig]', root).forEach(el => {
    if (el.dataset.mounted || !el.offsetParent) return;
    const f = FIG[el.dataset.fig]; if (!f) { el.innerHTML = '<p class="muted">Figure missing.</p>'; return; }
    el.dataset.mounted = 1;
    const tx = NOTES()[el.dataset.fig], wrap = tx && !el.closest('.track-card');
    try { f(el); } catch (err) { console.error(err); el.innerHTML = '<p class="muted">This figure could not draw.</p>'; }
    if (wrap) {
      $$('.figcap', el).forEach(c => c.remove());
      el.insertAdjacentHTML('afterbegin', `<div class="fig-intro"><span class="fx-h">What this chart shows</span>${RICH(tx.intro)}</div>`);
      el.insertAdjacentHTML('beforeend', `<div class="fig-explain">${tx.try ? `<div><span class="fx-h">Try this</span>${RICH(tx.try)}</div>` : ''}<div><span class="fx-h">What to notice</span>${RICH(tx.notice)}</div></div>`);
    }
  });
}
function svgIn(el, cls = '') { const box = document.createElement('div'); box.className = 'fig ' + cls; const s = document.createElementNS(NS, 'svg'); s.setAttribute('role', 'img'); box.appendChild(s); el.appendChild(box); return s; }
function onSize(s, draw) { s._fn = draw; if (!s._ro) { s._draw = () => { const W = s.clientWidth, H = s.clientHeight; if (W > 0 && H > 0) s._fn(W, H); }; s._ro = new ResizeObserver(() => s._draw()); s._ro.observe(s); observers.add(s); } s._draw(); }
function redrawAll() { observers.forEach(s => { if (!s.isConnected) observers.delete(s); else s._draw(); }); }

/* --- home minis --- */
FIG['mini-lin'] = el => { const s = svgIn(el), T = D.toddler; s.setAttribute('aria-label', 'Toddler height against age with least squares line');
  onSize(s, (W, H) => { const f = frame(W, H, [17, 30], [73, 89], { ml: 30, mb: 26, xticks: [], yticks: [] }); s.innerHTML = f.g + `<path class="ln" d="${curve(x => T.b0 + T.b1 * x, 17, 30, f.sx, f.sy, 2)}"/>` + T.pts.map(([x, y]) => `<line x1="${f.sx(x)}" x2="${f.sx(x)}" y1="${f.sy(y)}" y2="${f.sy(T.b0 + T.b1 * x)}" stroke="var(--acc)" stroke-opacity=".35"/><circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="5"/>`).join('') + `<text x="${W - 16}" y="${H - 34}" text-anchor="end">ŷ = β̂₀ + β̂₁x</text>`; }); };
FIG['mini-log'] = el => { const s = svgIn(el), Q = D.desire; s.setAttribute('aria-label', 'Desire for more children against age with logistic curve');
  onSize(s, (W, H) => { const f = frame(W, H, [22, 47], [-0.08, 1.08], { ml: 30, mb: 26, xticks: [], yticks: [0, 1] }); s.innerHTML = f.g + `<path class="ln" d="${curve(x => logistic(Q.b0 + Q.b1 * x), 22, 47, f.sx, f.sy)}"/>` + Q.pts.map(([x, y], i) => `<circle class="pt" cx="${f.sx(x + (i % 3 - 1) * 0.18)}" cy="${f.sy(y)}" r="5"/>`).join('') + `<text x="${W - 16}" y="${f.sy(0.18)}" text-anchor="end">p = P(Y = 1 | x)</text>`; }); };

/* --- toddler sums of squares --- */
FIG['toddler-ss'] = el => {
  const T = D.toddler, xs = T.pts.map(p => p[0]), ys = T.pts.map(p => p[1]), xb = xs.reduce((a, b) => a + b) / xs.length, yb = ys.reduce((a, b) => a + b) / ys.length;
  el.innerHTML = `<div class="controls">${seg([['sse', 'SSE (error)'], ['ssr', 'SSR (regression)'], ['sst', 'SST (total)']], 'sse')}<label>Your slope <input type="range" min="0" max="1.6" step="0.01" value="${T.b1}" id="ts"></label><button class="pill sm" id="tls">Reset to least squares</button></div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Toddler heights with vertical segments showing sums of squares');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="tro"></div><p class="figcap">Toddler data from L01 (12 children). The line always passes through the point of means; drag the slope and watch SSE rise above its least-squares minimum.</p>`);
  const sl = $('#ts', el);
  const draw = () => onSize(s, (W, H) => {
    const b1 = +sl.value, b0 = yb - b1 * xb, mode = segVal(el, '.seg');
    const f = frame(W, H, [17, 30], [72, 90], { xl: 'Age (months)', yl: 'Height (cm)' });
    const yh = x => b0 + b1 * x; let segs = '';
    T.pts.forEach(([x, y]) => { const a = mode === 'sse' ? [y, yh(x)] : mode === 'ssr' ? [yb, yh(x)] : [y, yb];
      segs += `<line x1="${f.sx(x)}" x2="${f.sx(x)}" y1="${f.sy(a[0])}" y2="${f.sy(a[1])}" stroke="${mode === 'sst' ? 'var(--ink2)' : 'var(--acc)'}" stroke-width="3" stroke-opacity=".55" ${mode === 'ssr' ? 'stroke-dasharray="4 3"' : ''}/>`; });
    s.innerHTML = f.g + `<line class="ln2" x1="${f.sx(17)}" x2="${f.sx(30)}" y1="${f.sy(yb)}" y2="${f.sy(yb)}"/><text x="${f.sx(29.8)}" y="${f.sy(yb) + 16}" text-anchor="end">ȳ = ${yb.toFixed(2)}</text>` + segs + `<path class="ln" d="${curve(yh, 17, 30, f.sx, f.sy, 2)}"/>` + T.pts.map(([x, y]) => `<circle class="pt" style="opacity:1" cx="${f.sx(x)}" cy="${f.sy(y)}" r="5"/>`).join('');
    const sse = T.pts.reduce((a, [x, y]) => a + (y - yh(x)) ** 2, 0), ssr = T.pts.reduce((a, [x]) => a + (yh(x) - yb) ** 2, 0);
    const pct = (sse / T.SSE - 1) * 100;
    say(el, Math.abs(b1 - T.b1) < 0.005 ? `This is the least-squares line: slope ${T.b1.toFixed(3)} cm per month. Its SSE of ${T.SSE.toFixed(2)} is the smallest any straight line through these points can achieve. ${mode === 'sse' ? 'The bars are the misses the line leaves.' : mode === 'ssr' ? 'The bars are how far the line moves away from the mean: the part age explains.' : 'The bars are each child\'s distance from the mean height: all the variation there is to explain.'}` : `Your slope of ${b1.toFixed(2)} cm per month misses by a total squared distance of ${sse.toFixed(2)}, which is ${pct.toFixed(0)}% more than the least-squares line. Any slope other than ${T.b1.toFixed(3)} does worse.`);
    $('#tro', el).innerHTML = `<span>SSE (your line) <b>${sse.toFixed(2)}</b></span><span>SSE (least squares) <b>${T.SSE.toFixed(2)}</b></span><span>SST <b>${T.SST.toFixed(2)}</b></span><span>SSR (least squares) <b>${T.SSR.toFixed(2)}</b></span><span>R² = SSR/SST <b>${T.R2.toFixed(3)}</b></span>`;
  });
  sl.addEventListener('input', draw); $('#tls', el).addEventListener('click', () => { sl.value = T.b1; draw(); }); wireSeg(el, draw); draw();
};

/* --- advertising tv vs sale --- */
FIG['ad-tv'] = el => { const P = D.ad.tvsale, n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n, b1 = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / P.reduce((a, p) => a + (p[0] - mx) ** 2, 0), b0 = my - b1 * mx;
  const s = svgIn(el); s.setAttribute('aria-label', 'Sales against TV budget');
  el.insertAdjacentHTML('beforeend', `<p class="figcap">Advertising data (200 markets). Simple fit: ŝale = ${b0.toFixed(3)} + ${b1.toFixed(4)}·tv. Notice the spread widens as TV spend grows, which comes back in Stage 10.</p>`);
  onSize(s, (W, H) => { const f = frame(W, H, [0, 300], [0, 28], { xl: 'TV budget ($1000s)', yl: 'Sales' }); s.innerHTML = f.g + P.map(([x, y]) => `<circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="3"/>`).join('') + `<path class="ln" d="${curve(x => b0 + b1 * x, 0, 300, f.sx, f.sy, 2)}"/>`; }); };

/* --- clock interaction --- */
FIG['clock-int'] = el => { const c = D.clock.coef, add = D.clock.add;
  el.innerHTML = `<div class="controls">${seg([['int', 'With interaction'], ['add', 'Additive (no interaction)']], 'int')}<label>Number of bids <input type="range" min="5" max="15" step="1" value="10" id="cb"></label></div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Predicted clock price against age for different numbers of bids');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="cro"></div><p class="figcap">Grandfather-clock data (L02), refit in full. Faint lines show 5, 10 and 15 bids. With the interaction the lines fan out; without it they stay parallel.</p>`);
  const sl = $('#cb', el);
  const draw = () => onSize(s, (W, H) => { const mode = segVal(el, '.seg'), nb = +sl.value;
    const pr = (age, b) => mode === 'int' ? c.Intercept + c.AGE * age + c.NUMBIDS * b + c['AGE:NUMBIDS'] * age * b : add.Intercept + add.AGE * age + add.NUMBIDS * b;
    const f = frame(W, H, [100, 200], [0, 2600], { xl: 'Age of clock (years)', yl: 'Predicted price ($)' });
    let g = f.g; [5, 10, 15].forEach(b => g += `<path d="${curve(a => pr(a, b), 100, 200, f.sx, f.sy, 2)}" stroke="var(--ink3)" stroke-opacity=".35" stroke-width="1.5" fill="none"/><text x="${f.sx(200) - 4}" y="${f.sy(pr(200, b)) - 6}" text-anchor="end">${b} bids</text>`);
    s.innerHTML = g + `<path class="ln" d="${curve(a => pr(a, nb), 100, 200, f.sx, f.sy, 2)}"/>`;
    const slope = mode === 'int' ? c.AGE + c['AGE:NUMBIDS'] * nb : add.AGE;
    say(el, mode === 'int' ? `For clocks with <b>${nb} bids</b>, each extra year of age adds about <b>$${slope.toFixed(2)}</b> to the predicted price. A 150-year-old clock with ${nb} bids is predicted to sell for about ${money(pr(150, nb))}; one more bid would add ${money(c.NUMBIDS + c['AGE:NUMBIDS'] * 150)} to that.` : `In the additive model each extra year adds <b>$${add.AGE.toFixed(2)}</b> whatever the number of bids, and each bid adds $${add.NUMBIDS.toFixed(2)} at any age. At ${nb} bids a 150-year-old clock is predicted at ${money(pr(150, nb))}. The lines can only move up or down, never change slope.`);
    $('#cro', el).innerHTML = `<span>Slope for age at ${nb} bids <b>${slope.toFixed(2)} $/year</b></span>${mode === 'int' ? `<span>= ${c.AGE.toFixed(4)} + ${c['AGE:NUMBIDS'].toFixed(4)} × ${nb}</span>` : '<span>Same slope at every number of bids</span>'}`; });
  sl.addEventListener('input', draw); wireSeg(el, draw); draw(); };

/* --- credit: income x student --- */
FIG['credit-student'] = el => { const P = D.credit.pts, a = D.credit.add, b = D.credit.int;
  el.innerHTML = `<div class="controls">${seg([['add', 'Additive: parallel lines'], ['int', 'With Income × Student']], 'add')}</div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Credit balance against income, students and non-students');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="kro"></div><p class="figcap">Credit data (L03, n = 400). Filled dots: students. Hollow: non-students.</p>`);
  const draw = () => onSize(s, (W, H) => { const mode = segVal(el, '.seg');
    const f = frame(W, H, [0, 190], [0, 2100], { xl: 'Income ($1000s)', yl: 'Balance ($)' });
    const L = mode === 'add' ? [[a.Intercept, a.Income], [a.Intercept + a['C(Student)[T.Yes]'], a.Income]] : [[b.Intercept, b.Income], [b.Intercept + b['C(Student)[T.Yes]'], b.Income + b['Income:C(Student)[T.Yes]']]];
    s.innerHTML = f.g + P.map(([x, y, st]) => st ? `<circle cx="${f.sx(x)}" cy="${f.sy(y)}" r="3.4" fill="var(--acc)" opacity=".8"/>` : `<circle cx="${f.sx(x)}" cy="${f.sy(y)}" r="3" fill="none" stroke="var(--ink3)" opacity=".55"/>`).join('')
      + `<path d="${curve(x => L[0][0] + L[0][1] * x, 0, 190, f.sx, f.sy, 2)}" stroke="var(--ink2)" stroke-width="2.5" fill="none"/><path class="ln" d="${curve(x => L[1][0] + L[1][1] * x, 0, 190, f.sx, f.sy, 2)}"/>`
      + `<text x="${f.sx(186)}" y="${f.sy(L[1][0] + L[1][1] * 186) - 8}" text-anchor="end" style="fill:var(--acc)">Students</text><text x="${f.sx(186)}" y="${f.sy(L[0][0] + L[0][1] * 186) + 18}" text-anchor="end">Non-students</text>`;
    say(el, mode === 'add' ? `At any income, students are predicted to carry <b>${money(L[1][0] - L[0][0])}</b> more balance than non-students; each extra \$1,000 of income adds ${money(L[0][1])} for both groups.` : `At \$20,000 income the gap is ${money((L[1][0] + L[1][1] * 20) - (L[0][0] + L[0][1] * 20))}; at \$150,000 it shrinks to ${money((L[1][0] + L[1][1] * 150) - (L[0][0] + L[0][1] * 150))}, because students' balances rise more slowly with income (${L[1][1].toFixed(2)} vs ${L[0][1].toFixed(2)} per \$1,000).`);
    $('#kro', el).innerHTML = `<span>Non-students <b>${L[0][0].toFixed(1)} + ${L[0][1].toFixed(3)}·Income</b></span><span>Students <b>${L[1][0].toFixed(1)} + ${L[1][1].toFixed(3)}·Income</b></span>${mode === 'int' ? `<span>Interaction p-value <b>${D.credit.int_p.toFixed(3)}</b></span>` : ''}`; });
  wireSeg(el, draw); draw(); };

/* --- aerobic polynomial --- */
FIG['aero-poly'] = el => { const A = D.aero;
  el.innerHTML = `<div class="controls">${seg([['linear', 'Linear'], ['quadratic', 'Quadratic'], ['cubic', 'Cubic']], 'linear')}</div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'IgG against maximal oxygen uptake with polynomial fits');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="aro"></div><p class="figcap">Aerobic data (L03). Each fit is shown only over the observed range of X; outside it the curve means nothing.</p>`);
  const draw = () => onSize(s, (W, H) => { const k = segVal(el, '.seg'), m = A.models[k], cf = m.coef;
    const fx = x => cf.reduce((a, b, i) => a + b * x ** i, 0);
    const f = frame(W, H, [15, 74], [600, 2400], { xl: 'Max oxygen uptake (ml/kg)', yl: 'IgG (mg)' });
    s.innerHTML = f.g + A.pts.map(([x, y]) => `<circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="4"/>`).join('') + `<path class="ln" d="${curve(fx, 19, 70.5, f.sx, f.sy)}"/>`;
    say(el, { linear: 'A straight line forces the same rise everywhere. Look at where the dots sit above and below it: the misses are systematic, not random.', quadratic: 'One bend. The positive X² coefficient (0.45) makes the curve steeper as fitness rises, matching the middle of the data better.', cubic: 'Two bends. The negative X³ coefficient lets the curve level off at the high end, which the quadratic could not do. This is the best of the three on both measures.' }[k]);
    $('#aro', el).innerHTML = Object.entries(A.models).map(([n, v]) => `<span style="${n === k ? '' : 'opacity:.55'}">${n} <b>R²adj ${v.R2adj.toFixed(3)} · Sₑ ${v.RSE}</b></span>`).join(''); });
  wireSeg(el, draw); draw(); };

/* --- exec salary criteria --- */
FIG['exec-criteria'] = el => { const E = D.exec;
  el.innerHTML = `<div class="controls">${seg([['R2adj', 'Adjusted R²'], ['Cp', 'Mallows Cp'], ['AIC', 'AIC'], ['BIC', 'BIC']], 'Cp')}<label>Model size <input type="range" min="1" max="10" value="5" id="ek"></label></div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Best-subset criteria against number of predictors');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="ero"></div><p class="figcap">Executive salary data (L04): the best model of each size, chosen by lowest SSE among all 1,023 subsets. Re-computed for this guide; AIC here is n·ln(SSE/n) + 2(p+1), so its level differs from olsrr's, but the ranking matches.</p>`);
  const sl = $('#ek', el);
  const draw = () => onSize(s, (W, H) => { const key = segVal(el, '.seg'), k = +sl.value, vals = E.map(e => e[key]);
    let lo = Math.min(...vals), hi = Math.max(...vals); if (key === 'Cp') { lo = 0; hi = 60; } const pad = (hi - lo) * .08;
    const f = frame(W, H, [0.5, 10.5], [lo - pad, hi + pad], { xl: 'Number of predictors p', yl: key === 'R2adj' ? 'Adjusted R² (higher is better)' : key + ' (lower is better)', xticks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] });
    const pts = E.map(e => [f.sx(e.k), f.sy(Math.min(e[key], hi + pad))]);
    let extra = key === 'Cp' ? `<path d="M${f.sx(0.5)},${f.sy(1.5)}L${f.sx(10.5)},${f.sy(11.5)}" class="ln2"/><text x="${f.sx(10.3)}" y="${f.sy(11.5) - 8}" text-anchor="end">Cp = p + 1</text>` : '';
    s.innerHTML = f.g + extra + `<path class="ln" d="${pathOf(pts)}"/>` + pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i + 1 === k ? 8 : 5}" fill="${i + 1 === k ? 'var(--acc)' : 'var(--card)'}" stroke="var(--acc)" stroke-width="2"/>`).join('');
    const e = E[k - 1];
    say(el, `The best ${k}-predictor model uses ${e.vars.length > 6 ? e.vars.slice(0, 6).join(', ') + ' and ' + (e.vars.length - 6) + ' more' : e.vars.join(', ')}. ${key === 'Cp' ? (e.Cp <= k + 1 ? `Its Cp (${e.Cp}) is at or below p + 1 = ${k + 1}: little bias.` : `Its Cp (${e.Cp}) is well above p + 1 = ${k + 1}: this model is missing something important.`) : key === 'R2adj' ? `It explains ${(e.R2adj * 100).toFixed(1)}% of the variation after the size penalty.` : `${key} is ${e[key]}; compare it with the neighbouring sizes, since only differences matter.`}`);
    $('#ero', el).innerHTML = `<span>p = ${k}: <b>${e.vars.join(', ')}</b></span><span>R²adj <b>${e.R2adj}</b></span><span>Cp <b>${e.Cp}</b></span><span>AIC <b>${e.AIC}</b></span><span>BIC <b>${e.BIC}</b></span>`; });
  sl.addEventListener('input', draw); wireSeg(el, draw); draw(); };

/* --- residual pattern gallery --- */
FIG['resid-gallery'] = el => { const g = gauss(rng(7)), n = 90, xs = Array.from({ length: n }, (_, i) => i / (n - 1));
  const sets = { ok: xs.map(x => [x, g() * 0.5]), curve: xs.map(x => [x, 3.2 * (x - .5) ** 2 * 4 - 1.1 + g() * .35]), funnel: xs.map(x => [x, g() * (0.12 + 1.1 * x)]) };
  el.innerHTML = `<div class="controls">${seg([['ok', 'Healthy'], ['curve', 'Curved'], ['funnel', 'Funnel']], 'ok')}</div>`;
  const s = svgIn(el, 'short'); s.setAttribute('aria-label', 'Simulated residual plot patterns');
  const cap = { ok: 'A shapeless band around zero with even height. Nothing to fix.', curve: 'A U-shape (or arch) means the mean structure is wrong: linearity fails. Add a higher-order term or transform an X.', funnel: 'Spread grows with the fitted value: heteroscedasticity. Try transforming Y (log, square root, Box-Cox).' };
  const draw = () => onSize(s, (W, H) => { const k = segVal(el, '.seg'), P = sets[k];
    const f = frame(W, H, [0, 1], [-2.2, 2.2], { xl: 'Fitted values ŷ', yl: 'Residuals e', xticks: [], yticks: [-2, 0, 2] });
    s.innerHTML = f.g + `<line class="ln2" x1="${f.sx(0)}" x2="${f.sx(1)}" y1="${f.sy(0)}" y2="${f.sy(0)}"/>` + P.map(([x, y]) => `<circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="3.5"/>`).join('') + `<path d="${pathOf(smooth(P, 12).map(p => [f.sx(p[0]), f.sy(p[1])]))}" stroke="var(--ink2)" stroke-width="2" fill="none"/>`;
    say(el, '<b>' + { ok: 'Healthy', curve: 'Curved', funnel: 'Funnel' }[k] + '.</b> ' + cap[k]); });
  wireSeg(el, draw); draw(); };

/* --- advertising residuals: interaction vs cubic --- */
FIG['ad-resid'] = el => { const A = D.ad;
  el.innerHTML = `<div class="controls">${seg([['resid_inter', 'tv + radio + tv×radio'], ['resid_cubic', '+ tv² + tv³']], 'resid_inter')}</div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Residuals against fitted values for two advertising models');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="adro"></div><p class="figcap">Advertising data (L05). The grey line is a moving average of the residuals: a stand-in for geom_smooth().</p>`);
  const draw = () => onSize(s, (W, H) => { const k = segVal(el, '.seg'), P = A[k];
    const f = frame(W, H, [0, 30], [-7, 4], { xl: 'Fitted values ŷ', yl: 'Residuals e' });
    s.innerHTML = f.g + `<line class="ln2" x1="${f.sx(0)}" x2="${f.sx(30)}" y1="${f.sy(0)}" y2="${f.sy(0)}"/>` + P.map(([x, y]) => `<circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="3"/>`).join('') + `<path d="${pathOf(smooth(P, 14).map(p => [f.sx(p[0]), f.sy(p[1])]))}" stroke="var(--ink2)" stroke-width="2.5" fill="none"/>`;
    const m = k === 'resid_inter' ? A.inter : A.cubic; $('#adro', el).innerHTML = `<span>R²adj <b>${m.R2adj}</b></span><span>Sₑ <b>${m.RSE}</b></span>${k === 'resid_cubic' ? `<span>Breusch-Pagan <b>${A.cubic.BP}</b>, p = <b>${A.cubic.BPp}</b></span>` : '<span>Arched pattern: curvature left in tv</span>'}`; });
  wireSeg(el, draw); draw(); };

/* --- QQ plot of cubic residuals --- */
FIG['qq-cubic'] = el => { const r = D.ad.resid_cubic.map(p => p[1]).sort((a, b) => a - b), n = r.length, sd = Math.sqrt(r.reduce((a, v) => a + v * v, 0) / (n - 1));
  const s = svgIn(el); s.setAttribute('aria-label', 'Normal QQ plot of residuals');
  el.insertAdjacentHTML('beforeend', `<p class="figcap">Normal Q-Q plot of the cubic advertising model's residuals (L05). Points bend away from the line in both tails, which hints at heavier tails than Normal. The lecture's final degree-11 model straightened this out (Shapiro-Wilk p = 0.31).</p>`);
  onSize(s, (W, H) => { const q = r.map((v, i) => [qnorm((i + .5) / n), v]); const f = frame(W, H, [-3, 3], [Math.min(-2, r[0] - .2), Math.max(2, r[n - 1] + .2)], { xl: 'Theoretical quantiles', yl: 'Sample residuals' });
    s.innerHTML = f.g + `<path class="ln2" d="M${f.sx(-3)},${f.sy(-3 * sd)}L${f.sx(3)},${f.sy(3 * sd)}"/>` + q.map(([x, y]) => `<circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="3"/>`).join(''); }); };

/* --- VIF curve --- */
FIG['vif-curve'] = el => {
  el.innerHTML = `<div class="controls"><label>R² of Xⱼ on the other predictors <input type="range" min="0" max="0.96" step="0.01" value="0.5" id="vr"></label><span class="big-num" id="vv"></span></div>`;
  const s = svgIn(el, 'short'); s.setAttribute('aria-label', 'VIF as a function of R squared');
  el.insertAdjacentHTML('beforeend', `<p class="figcap">VIF = 1 / (1 − R²ⱼ). It stays near 1 until R²ⱼ passes about 0.8, then explodes. Shaded: the 5 to 10 warning zone.</p>`);
  const sl = $('#vr', el);
  const draw = () => onSize(s, (W, H) => { const r2 = +sl.value, v = 1 / (1 - r2); const f = frame(W, H, [0, 1], [0, 26], { xl: 'R²ⱼ', yl: 'VIF' });
    s.innerHTML = f.g + `<rect x="${f.m.l}" width="${W - f.m.l - f.m.r}" y="${f.sy(10)}" height="${f.sy(5) - f.sy(10)}" fill="var(--warn)" opacity=".12"/>` + `<path class="ln" d="${curve(x => Math.min(1 / (1 - x), 26), 0, 0.962, f.sx, f.sy)}"/><circle cx="${f.sx(r2)}" cy="${f.sy(Math.min(v, 26))}" r="7" fill="var(--acc)"/>`;
    $('#vv', el).textContent = 'VIF = ' + v.toFixed(2);
    say(el, `If the other predictors explain ${(r2 * 100).toFixed(0)}% of Xⱼ, the variance of its coefficient is ${v.toFixed(2)} times what it would be with unrelated predictors, so its standard error is ${Math.sqrt(v).toFixed(2)} times larger. ${v < 5 ? 'Not a concern.' : v < 10 ? 'Worth watching.' : 'Serious: the coefficient is poorly estimated.'}`); });
  sl.addEventListener('input', draw); draw(); };

/* --- Box-Cox λ --- */
FIG['boxcox'] = el => { const g = gauss(rng(11)), P = Array.from({ length: 80 }, (_, i) => { const x = i / 79 * 10; return [x, Math.exp(1 + 0.25 * x + g() * 0.35)]; });
  const lams = [-1, -0.5, 0, 0.25, 0.3333, 0.5, 1, 2];
  el.innerHTML = `<div class="controls">${seg(lams.map(l => [String(l), l === 0.3333 ? '⅓' : l === 0.25 ? '¼' : String(l)]), '1')}</div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Simulated data transformed by Box-Cox power');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="bcr"></div><p class="figcap">Simulated: Y grows exponentially in X with multiplicative noise, so the true fix is λ = 0 (log). λ = 1 leaves Y as it is. Each panel rescales the vertical axis to the transformed values.</p>`);
  const bc = (y, l) => l === 0 ? Math.log(y) : (y ** l - 1) / l;
  const draw = () => onSize(s, (W, H) => { const l = +segVal(el, '.seg'), Q = P.map(([x, y]) => [x, bc(y, l)]), ys = Q.map(q => q[1]);
    const lo = Math.min(...ys), hi = Math.max(...ys), pd = (hi - lo) * .06;
    // spread ratio: sd of residuals from a straight fit, right half vs left half
    const n = Q.length, mx = Q.reduce((a, q) => a + q[0], 0) / n, my = ys.reduce((a, b) => a + b) / n, b1 = Q.reduce((a, q) => a + (q[0] - mx) * (q[1] - my), 0) / Q.reduce((a, q) => a + (q[0] - mx) ** 2, 0), b0 = my - b1 * mx;
    const res = Q.map(q => q[1] - (b0 + b1 * q[0])), sd = a => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length), ratio = sd(res.slice(n / 2)) / sd(res.slice(0, n / 2));
    const f = frame(W, H, [0, 10], [lo - pd, hi + pd], { xl: 'X', yl: l === 1 ? 'Y (untransformed)' : `Y′ with λ = ${l === 0.3333 ? '1/3' : l}`, yticks: [] });
    s.innerHTML = f.g + Q.map(([x, y]) => `<circle class="pt" cx="${f.sx(x)}" cy="${f.sy(y)}" r="3.5"/>`).join('') + `<path class="ln2" d="${curve(x => b0 + b1 * x, 0, 10, f.sx, f.sy, 2)}"/>`;
    say(el, l === 1 ? 'No transformation: the right half of the data is about 2.5 times as spread out as the left. This is the funnel Breusch-Pagan would reject.' : l === 0 ? 'λ = 0 is the log. Large values are compressed exactly enough that the spread is even across X: the right choice for these data.' : l > 0 ? `λ = ${l === 0.3333 ? '1/3' : l} pulls large values in, but not as hard as the log. The funnel narrows without fully closing.` : `λ = ${l} squeezes large values so hard that the pattern flips: now the left side is more spread out.`);
    $('#bcr', el).innerHTML = `<span>Spread ratio, right half ÷ left half <b>${ratio.toFixed(2)}</b></span><span>${Math.abs(ratio - 1) < 0.25 ? 'Close to 1: variance looks stable' : ratio > 1 ? 'Funnel still opening' : 'Over-corrected: funnel reversed'}</span>`; });
  wireSeg(el, draw); draw(); };

/* --- linear vs logistic on desire --- */
FIG['lin-vs-log'] = el => { const Q = D.desire;
  el.innerHTML = `<div class="controls">${seg([['both', 'Both'], ['lin', 'Straight line (lm)'], ['log', 'Logistic (glm)']], 'both')}</div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Desire for more children versus age with linear and logistic fits');
  el.insertAdjacentHTML('beforeend', `<p class="figcap">Fiji fertility "desire" data (L07, n = 24; Y = 1 means wants more children). The straight line drops below 0 after age ${(Q.lin[0] / -Q.lin[1]).toFixed(1)}; the logistic curve never leaves [0, 1]. Points are nudged sideways so ties are visible.</p>`);
  const draw = () => onSize(s, (W, H) => { const k = segVal(el, '.seg'); const f = frame(W, H, [22, 47], [-0.35, 1.15], { xl: 'Age (years)', yl: 'Y, or predicted P(Y = 1)', yticks: [0, 0.5, 1] });
    let g = f.g + `<rect x="${f.m.l}" y="${f.sy(0)}" width="${W - f.m.l - f.m.r}" height="${f.sy(-0.35) - f.sy(0)}" fill="var(--warn)" opacity=".10"/><text x="${f.m.l + 8}" y="${f.sy(-0.25)}">impossible probabilities</text>`;
    if (k !== 'log') g += `<path d="${curve(x => Q.lin[0] + Q.lin[1] * x, 22, 47, f.sx, f.sy, 2)}" stroke="var(--ink2)" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>`;
    if (k !== 'lin') g += `<path class="ln" d="${curve(x => logistic(Q.b0 + Q.b1 * x), 22, 47, f.sx, f.sy)}"/>`;
    s.innerHTML = g + Q.pts.map(([x, y], i) => `<circle class="pt" style="opacity:.9" cx="${f.sx(x + ((i * 7) % 5 - 2) * 0.12)}" cy="${f.sy(y)}" r="4.5"/>`).join(''); });
  wireSeg(el, draw); draw(); };

/* --- logistic curve playground --- */
FIG['logit-play'] = el => {
  el.innerHTML = `<div class="controls"><label>β₀ <input type="range" id="lb0" min="-4" max="4" step="0.1" value="0.5"></label><label>β₁ <input type="range" id="lb1" min="-3" max="3" step="0.1" value="1"></label></div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Logistic curve with adjustable coefficients');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="lpr"></div><p class="figcap">The L07 Figure 3 curves: β₀ = 0.5 with β₁ = 1 rises, β₁ = −1 falls. β₁ sets direction and steepness; β₀ slides the curve sideways. The 50% point sits at x = −β₀/β₁.</p>`);
  const a = $('#lb0', el), b = $('#lb1', el);
  const draw = () => onSize(s, (W, H) => { const b0 = +a.value, b1 = +b.value; const f = frame(W, H, [-5, 5], [0, 1], { xl: 'x', yl: 'P(Y = 1 | x)', yticks: [0, 0.5, 1] });
    const mid = b1 ? -b0 / b1 : null;
    s.innerHTML = f.g + `<line class="ln2" x1="${f.sx(-5)}" x2="${f.sx(5)}" y1="${f.sy(.5)}" y2="${f.sy(.5)}"/>` + `<path class="ln" d="${curve(x => logistic(b0 + b1 * x), -5, 5, f.sx, f.sy)}"/>` + (mid !== null && Math.abs(mid) <= 5 ? `<circle cx="${f.sx(mid)}" cy="${f.sy(.5)}" r="6" fill="var(--acc)"/>` : '');
    say(el, `With β₀ = ${b0.toFixed(1)} and β₁ = ${b1.toFixed(1)}, the probability goes from ${logistic(b0 - 5 * b1).toFixed(3)} at x = −5 to ${logistic(b0 + 5 * b1).toFixed(3)} at x = 5. ${b1 ? `It crosses 50% at x = ${(-b0 / b1).toFixed(2)}, and each one-unit step in x multiplies the odds by ${Math.exp(b1).toFixed(2)}.` : 'With β₁ = 0, x has no effect at all: the probability is the same everywhere.'}`);
    $('#lpr', el).innerHTML = `<span>Direction <b>${b1 > 0 ? 'increasing' : b1 < 0 ? 'decreasing' : 'flat'}</b></span><span>50% point <b>${mid === null ? 'none' : 'x = ' + mid.toFixed(2)}</b></span><span>Odds multiply per +1 in x by e^β₁ = <b>${Math.exp(b1).toFixed(3)}</b></span>`; });
  a.addEventListener('input', draw); b.addEventListener('input', draw); draw(); };

/* --- probability / odds / log-odds --- */
FIG['p-odds'] = el => {
  el.innerHTML = `<div class="controls"><label>Probability p <input type="range" id="pp" min="0.01" max="0.99" step="0.01" value="0.2"></label></div>`;
  const s = svgIn(el, 'short'); s.setAttribute('aria-label', 'Three scales: probability, odds and log-odds');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="por"></div><p class="figcap">One event, three scales. Probability lives in (0, 1), odds in (0, ∞), log-odds on the whole line. The logistic model is linear only on the bottom scale.</p>`);
  const sl = $('#pp', el);
  const draw = () => onSize(s, (W, H) => { const p = +sl.value, o = p / (1 - p), lo = Math.log(o), l = 110, r = W - 24, rowY = [H * .2, H * .5, H * .8];
    const rows = [['Probability p', 0, 1, p, [0, .5, 1]], ['Odds p/(1−p)', 0, 10, Math.min(o, 10), [0, 1, 5, 10]], ['Log-odds ln(odds)', -5, 5, lo, [-4, -2, 0, 2, 4]]];
    s.innerHTML = rows.map(([lab, a, b, v, ticks], i) => { const sx = lin(a, b, l, r), y = rowY[i];
      return `<text x="0" y="${y + 4}" style="font-weight:500;fill:var(--ink2)">${W < 420 ? lab.split(' ')[0] : lab}</text><line class="ax" x1="${l}" x2="${r}" y1="${y}" y2="${y}"/>` + ticks.map(t => `<line class="ax" x1="${sx(t)}" x2="${sx(t)}" y1="${y - 4}" y2="${y + 4}"/><text x="${sx(t)}" y="${y + 20}" text-anchor="middle">${t}</text>`).join('') + `<circle cx="${sx(Math.max(a, Math.min(b, v)))}" cy="${y}" r="8" fill="var(--acc)"/>`; }).join('');
    const fr = o >= 1 ? `${o.toFixed(1)} successes for every failure` : `one success for every ${(1 / o).toFixed(1)} failures`;
    say(el, `A probability of ${p.toFixed(2)} means odds of ${o.toFixed(2)}: ${fr}. On the log-odds scale that is ${lo.toFixed(2)}, ${lo > 0 ? 'positive because success is more likely than not' : lo < 0 ? 'negative because failure is more likely than success' : 'zero because both are equally likely'}.`);
    $('#por', el).innerHTML = `<span>p <b>${p.toFixed(2)}</b></span><span>odds <b>${o.toFixed(3)}</b>${o > 10 ? ' (off the scale)' : ''}</span><span>log-odds <b>${lo.toFixed(3)}</b></span><span>${o > 1 ? 'Success more likely than failure' : o < 1 ? 'Failure more likely than success' : 'Even'}</span>`; });
  sl.addEventListener('input', draw); draw(); };

/* --- default calculator --- */
FIG['default-calc'] = el => { const b0 = -10.651330614, b1 = 0.005498917;
  el.innerHTML = `<div class="controls"><label>Credit card balance ($) <input type="range" id="db" min="0" max="2700" step="10" value="1000"></label>${seg([['0.5', 'Cut-off 0.5'], ['0.1', 'Cut-off 0.1 (cautious)']], '0.5')}</div>`;
  const s = svgIn(el); s.setAttribute('aria-label', 'Estimated probability of default against balance');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="dro"></div><p class="figcap">ISLR Default data (L07): log-odds = −10.6513 + 0.005499 × balance. Drag the balance; the cut-off decides the predicted class.</p>`);
  const sl = $('#db', el);
  const draw = () => onSize(s, (W, H) => { const x = +sl.value, cut = +segVal(el, '.seg'), z = b0 + b1 * x, p = logistic(z), xc = (Math.log(cut / (1 - cut)) - b0) / b1;
    const f = frame(W, H, [0, 2700], [0, 1], { xl: 'Balance ($)', yl: 'P(default = Yes | balance)', yticks: [0, cut, 1] });
    s.innerHTML = f.g + `<rect x="${f.sx(xc)}" y="${f.m.t}" width="${f.sx(2700) - f.sx(xc)}" height="${H - f.m.b - f.m.t}" fill="var(--acc)" opacity=".07"/><line class="ln2" x1="${f.sx(0)}" x2="${f.sx(2700)}" y1="${f.sy(cut)}" y2="${f.sy(cut)}"/><text x="${f.sx(xc) + (f.sx(xc) > W - 170 ? -6 : 6)}" y="${f.m.t + 14}" text-anchor="${f.sx(xc) > W - 170 ? 'end' : 'start'}">predict "Yes" from $${Math.round(xc)}</text>` + `<path class="ln" d="${curve(v => logistic(b0 + b1 * v), 0, 2700, f.sx, f.sy)}"/><line x1="${f.sx(x)}" x2="${f.sx(x)}" y1="${f.sy(0)}" y2="${f.sy(p)}" stroke="var(--acc)" stroke-dasharray="3 3"/><circle cx="${f.sx(x)}" cy="${f.sy(p)}" r="7" fill="var(--acc)"/>`;
    const od = Math.exp(z);
    say(el, `A customer with a <b>${money(x)}</b> balance has an estimated <b>${(p * 100).toFixed(p < 0.01 ? 2 : 1)}%</b> chance of defaulting: odds of ${od >= 1 ? od.toFixed(2) + ' to 1 in favour' : 'about 1 in ' + Math.round(1 / od + 1).toLocaleString()}. At a cut-off of ${cut} the model predicts <b>${p > cut ? 'Yes, will default' : 'No default'}</b>.`);
    $('#dro', el).innerHTML = `<span>log-odds <b>${z.toFixed(3)}</b></span><span>odds <b>${Math.exp(z).toFixed(4)}</b></span><span>p̂ <b>${p.toFixed(4)}</b></span><span>Predicted class <b>${p > cut ? 'Yes (default)' : 'No'}</b></span>`; });
  sl.addEventListener('input', draw); wireSeg(el, draw); draw(); };

/* --- ROC --- */
FIG['roc'] = el => {
  el.innerHTML = `<div class="controls"><label>How well the model separates the groups <input type="range" id="rd" min="0" max="3" step="0.05" value="1.5"></label><label>Cut-off <input type="range" id="rt" min="-2.5" max="4.5" step="0.05" value="0.8"></label></div>`;
  const wrap = document.createElement('div'); wrap.className = 'grid-2'; el.appendChild(wrap);
  const a = document.createElement('div'), b = document.createElement('div'); wrap.append(a, b);
  const s1 = svgIn(a, 'short'), s2 = svgIn(b, 'short'); s1.setAttribute('aria-label', 'Score distributions of the two groups'); s2.setAttribute('aria-label', 'ROC curve');
  el.insertAdjacentHTML('beforeend', `<div class="readout" id="rro"></div><p class="figcap">Simulated scores: true negatives (grey) and true positives (colour) each follow a Normal curve. Moving the cut-off trades sensitivity against specificity and traces the ROC curve. Better separation pushes the curve to the top-left and AUC towards 1.</p>`);
  const d = $('#rd', el), t = $('#rt', el), dn = x => Math.exp(-x * x / 2) / 2.5066;
  const draw = () => { const sep = +d.value, cut = +t.value, sens = 1 - Phi(cut - sep), fpr = 1 - Phi(cut), auc = Phi(sep / Math.SQRT2);
    onSize(s1, (W, H) => { const f = frame(W, H, [-3, 6], [0, .45], { xl: 'Model score', yl: 'Density', yticks: [], ml: 20 });
      s1.innerHTML = f.g + `<path d="${curve(dn, -3, 6, f.sx, f.sy)}" stroke="var(--ink3)" stroke-width="2" fill="none"/><path d="${curve(x => dn(x - sep), -3, 6, f.sx, f.sy)}" class="ln"/><line x1="${f.sx(cut)}" x2="${f.sx(cut)}" y1="${f.m.t}" y2="${H - f.m.b}" stroke="var(--ink)" stroke-width="1.5"/><text x="${f.sx(cut) + 6}" y="${f.m.t + 12}">predict 1 →</text>`; });
    onSize(s2, (W, H) => { const f = frame(W, H, [0, 1], [0, 1], { xl: 'False positive rate (1 − specificity)', yl: 'Sensitivity', xticks: [0, .5, 1], yticks: [0, .5, 1] });
      const pts = []; for (let c = 6; c >= -3; c -= 0.05) pts.push([f.sx(1 - Phi(c)), f.sy(1 - Phi(c - sep))]);
      s2.innerHTML = f.g + `<path class="ln2" d="M${f.sx(0)},${f.sy(0)}L${f.sx(1)},${f.sy(1)}"/><path class="ln" d="${pathOf(pts)}"/><circle cx="${f.sx(fpr)}" cy="${f.sy(sens)}" r="7" fill="var(--acc)"/>`; });
    say(el, `At this cut-off the model catches <b>${(sens * 100).toFixed(0)}%</b> of the real 1s and correctly leaves alone <b>${((1 - fpr) * 100).toFixed(0)}%</b> of the real 0s. Over all cut-offs, AUC = ${auc.toFixed(2)}: a random real 1 outscores a random real 0 ${(auc * 100).toFixed(0)}% of the time${auc < 0.55 ? ', no better than guessing' : ''}.`);
    $('#rro', el).innerHTML = `<span>Sensitivity <b>${sens.toFixed(2)}</b></span><span>Specificity <b>${(1 - fpr).toFixed(2)}</b></span><span>AUC <b>${auc.toFixed(3)}</b></span>`; };
  d.addEventListener('input', draw); t.addEventListener('input', draw); draw(); };


/* ================= New in v2.0.0 ================= */

/* --- L08 credibility: p-hat per Balance level and odds ratios between levels --- */
FIG['credit-levels'] = el => { const C = D.credibility, eta = C.b.map(b => C.b0 + b), P = eta.map(logistic);
  const opt = C.labels.map((l, i) => `<option value="${i}">Level ${l}</option>`).join('');
  el.innerHTML = `<div class="controls"><label>Compare <select id="cla">${opt}</select></label><label>with <select id="clb">${opt}</select></label></div>`;
  $('#cla', el).value = 2; $('#clb', el).value = 1;
  const s = svgIn(el); s.setAttribute('aria-label', 'Estimated probability of good credit in each balance level');
  el.insertAdjacentHTML('beforeend', '<div class="readout" id="clro"></div>');
  const draw = () => { const a = +$('#cla', el).value, b = +$('#clb', el).value;
    onSize(s, (W, H) => { const f = frame(W, H, [0, 4], [0, 1], { xl: 'Balance level', yl: 'P̂(good credit)', xticks: [], yticks: [0, .25, .5, .75, 1] });
      const bw = (f.sx(1) - f.sx(0)) * .56;
      s.innerHTML = f.g + P.map((p, i) => { const x = f.sx(i + .5), on = i === a || i === b;
        return `<rect x="${x - bw / 2}" y="${f.sy(p)}" width="${bw}" height="${f.sy(0) - f.sy(p)}" rx="4" fill="var(--acc)" fill-opacity="${on ? .85 : .25}"/><text x="${x}" y="${f.sy(p) - 7}" text-anchor="middle" style="font-weight:600">${p.toFixed(3)}</text><text x="${x}" y="${H - f.m.b + 18}" text-anchor="middle">${i + 1}${i === 0 ? ' (base)' : ''}</text>`; }).join(''); });
    const oa = P[a] / (1 - P[a]), ob = P[b] / (1 - P[b]), or = Math.exp(C.b[a] - C.b[b]);
    $('#clro', el).innerHTML = `<span>Odds, level ${a + 1} <b>${oa.toFixed(3)}</b></span><span>Odds, level ${b + 1} <b>${ob.toFixed(3)}</b></span><span>Odds ratio <b>${or.toFixed(3)}</b></span><span>Ratio of probabilities <b>${(P[a] / P[b]).toFixed(3)}</b></span>`;
    say(el, a === b ? 'Pick two different levels to compare.' : `$e^{${C.b[a].toFixed(4)} - ${C.b[b].toFixed(4)}} = ${or.toFixed(3)}$`.replace(/\$([^$]+)\$/g, (_, t) => RICH('$' + t + '$')) + `: the odds of good credit in level ${a + 1} are <b>${or.toFixed(2)} times</b> the odds in level ${b + 1}. The probabilities, ${P[a].toFixed(3)} and ${P[b].toFixed(3)}, differ by a factor of only ${(P[a] / P[b]).toFixed(2)}, so an odds ratio is not a probability ratio.`); };
  $$('select', el).forEach(x => x.addEventListener('change', draw)); draw(); };

/* --- Deviance ladder: null -> balance -> balance + income, with LRT and AIC --- */
FIG['deviance-ladder'] = el => { const M = D.deviance.models;
  el.innerHTML = `<div class="controls">${seg([['01', 'Null → balance'], ['12', 'Balance → + income'], ['02', 'Null → both']], '12')}</div>`;
  const s = svgIn(el, 'short'); s.setAttribute('aria-label', 'Residual deviance of three nested logistic models');
  el.insertAdjacentHTML('beforeend', '<div class="readout" id="dlro"></div>');
  const pchi = (x, df) => df === 1 ? 2 * (1 - Phi(Math.sqrt(x))) : Math.exp(-x / 2);
  const draw = () => { const k = segVal(el, '.seg'), i = +k[0], j = +k[1], G = M[i][1] - M[j][1], df = M[i][2] - M[j][2], p = pchi(G, df);
    onSize(s, (W, H) => { const ml = Math.min(150, W * .34), f = frame(W, H, [0, 3200], [0, 3], { ml, mb: 34, xl: 'Residual deviance (−2 log-likelihood)', yticks: [], xticks: W < 420 ? [0, 1500, 3000] : [0, 500, 1000, 1500, 2000, 2500, 3000] });
      const bh = (f.sy(0) - f.sy(1)) * .52;
      s.innerHTML = f.g + M.map((m, r) => { const y = f.sy(2.5 - r), on = r === i || r === j;
        return `<rect x="${f.sx(0)}" y="${y - bh / 2}" width="${f.sx(m[1]) - f.sx(0)}" height="${bh}" rx="4" fill="var(--acc)" fill-opacity="${on ? .8 : .22}"/><text x="${ml - 8}" y="${y + 4}" text-anchor="end">${m[0]}</text><text x="${f.sx(m[1]) + 6}" y="${y + 4}" style="font-weight:600">${m[1].toFixed(2)}</text>`; }).join('')
        + `<line x1="${f.sx(M[j][1])}" x2="${f.sx(M[i][1])}" y1="${f.sy(2.5 - j) - bh / 2 - 6}" y2="${f.sy(2.5 - j) - bh / 2 - 6}" stroke="var(--ink)" stroke-width="2"/><text x="${(f.sx(M[j][1]) + f.sx(M[i][1])) / 2}" y="${f.sy(2.5 - j) - bh / 2 - 11}" text-anchor="middle">G² = ${G.toFixed(2)}</text>`; });
    $('#dlro', el).innerHTML = `<span>G² <b>${G.toFixed(2)}</b></span><span>df <b>${df}</b></span><span>p-value <b>${p < 1e-15 ? '< 2.2e-16' : p.toExponential(1)}</b></span><span>AIC <b>${M[i][3].toFixed(2)} → ${M[j][3].toFixed(2)}</b></span>`;
    say(el, `Going from <b>${M[i][0]}</b> to <b>${M[j][0]}</b> adds ${df} coefficient${df > 1 ? 's' : ''} and lowers the deviance by ${G.toFixed(2)}. Compared with a $\chi^2$ on ${df} df that is ${p < 0.001 ? 'far in the tail' : 'unusual'}, so reject $H_0$: the added term${df > 1 ? 's improve' : ' improves'} the fit. AIC falls too (${M[i][3].toFixed(2)} → ${M[j][3].toFixed(2)}), so both tools prefer the bigger model.`.replace(/\$([^$]+)\$/g, (_, t) => RICH('$' + t + '$'))); };
  wireSeg(el, draw); draw(); };

/* --- Default data: real confusion table and ROC at a chosen threshold --- */
FIG['default-threshold'] = el => { const R = D.defaultRoc, n1 = R.n1, n0 = R.n0;
  el.innerHTML = `<div class="controls">${seg([['bal', 'balance'], ['balinc', 'balance + income']], 'bal')}<label>Threshold <input type="range" id="dtt" min="0.01" max="0.99" step="0.01" value="0.5"></label><b id="dtv" class="mono">0.50</b></div>`;
  const wrap = document.createElement('div'); wrap.className = 'grid-2'; el.appendChild(wrap);
  const a = document.createElement('div'), b = document.createElement('div'); wrap.append(a, b);
  const s2 = svgIn(b, 'short'); s2.setAttribute('aria-label', 'ROC curve for the Default model with the chosen threshold marked');
  el.insertAdjacentHTML('beforeend', '<div class="readout" id="dtro"></div>');
  const sl = $('#dtt', el);
  const draw = () => { const k = segVal(el, '.seg'), M = R[k], t = +sl.value, row = M.thr.find(r => Math.abs(r[0] - t) < 1e-6) || M.thr[0];
    const TP = row[1], FP = row[2], FN = n1 - TP, TN = n0 - FP, sens = TP / n1, spec = TN / n0, acc = (TP + TN) / (n1 + n0);
    $('#dtv', el).textContent = t.toFixed(2);
    a.innerHTML = `<table class="confusion"><thead><tr><th></th><th>Actually defaulted</th><th>Actually did not</th></tr></thead><tbody><tr><th>Predict default<br><small>p̂ ≥ ${t.toFixed(2)}</small></th><td class="hit">${TP}<small>true positives</small></td><td class="miss">${FP}<small>false positives</small></td></tr><tr><th>Predict no default</th><td class="miss">${FN}<small>false negatives</small></td><td class="hit">${TN.toLocaleString()}<small>true negatives</small></td></tr><tr class="tot"><th>Total</th><td>${n1}</td><td>${n0.toLocaleString()}</td></tr></tbody></table>`;
    onSize(s2, (W, H) => { const f = frame(W, H, [0, 1], [0, 1], { xl: '1 − specificity', yl: 'Sensitivity', xticks: [0, .5, 1], yticks: [0, .5, 1] });
      const pts = [[0, 0], ...M.roc, [1, 1]].map(([x, y]) => [f.sx(x), f.sy(y)]);
      s2.innerHTML = f.g + `<path class="ln2" d="M${f.sx(0)},${f.sy(0)}L${f.sx(1)},${f.sy(1)}"/><path class="ln" d="${pathOf(pts)}"/><circle cx="${f.sx(1 - spec)}" cy="${f.sy(sens)}" r="7" fill="var(--acc)"/><text x="${f.sx(.98)}" y="${f.sy(.08)}" text-anchor="end">AUC = ${R.auc[k]}</text>`; });
    $('#dtro', el).innerHTML = `<span>Sensitivity <b>${sens.toFixed(3)}</b></span><span>Specificity <b>${spec.toFixed(3)}</b></span><span>Accuracy <b>${acc.toFixed(3)}</b></span><span>AUC <b>${R.auc[k]}</b></span>`;
    say(el, `At ${t.toFixed(2)} the model flags ${TP + FP} customers. It catches <b>${TP} of the ${n1}</b> real defaulters (sensitivity ${(sens * 100).toFixed(1)}%) and wrongly flags <b>${FP}</b> of the ${n0.toLocaleString()} who paid (specificity ${(spec * 100).toFixed(1)}%).${t >= .5 && sens < .4 ? ' Accuracy looks high only because so few customers default: a model that never predicts default would score ' + (n0 / (n0 + n1)).toFixed(3) + '.' : ''}`); };
  sl.addEventListener('input', draw); wireSeg(el, draw); draw(); };

/* --- Interaction in a logistic model (toy coefficients) --- */
FIG['log-interact'] = el => { const b0 = -1, b1 = .8, b2 = .5;
  el.innerHTML = `<div class="controls"><label>β₃ (the X·D coefficient) <input type="range" id="lib" min="-1" max="1" step="0.05" value="0.6"></label><b id="libv" class="mono">0.60</b><button class="pill sm" type="button" id="li0">Set β₃ = 0</button></div>`;
  const wrap = document.createElement('div'); wrap.className = 'grid-2'; el.appendChild(wrap);
  const a = document.createElement('div'), b = document.createElement('div'); wrap.append(a, b);
  const s1 = svgIn(a, 'short'), s2 = svgIn(b, 'short'); s1.setAttribute('aria-label', 'Log-odds lines for the two groups'); s2.setAttribute('aria-label', 'Probability curves for the two groups');
  el.insertAdjacentHTML('beforeend', '<div class="readout" id="liro"></div>');
  const sl = $('#lib', el);
  const draw = () => { const b3 = +sl.value, g0 = x => b0 + b1 * x, g1 = x => b0 + b2 + (b1 + b3) * x;
    $('#libv', el).textContent = b3.toFixed(2);
    const lab = (f, fn, y, txt, cls) => `<text x="${f.sx(3.9)}" y="${f.sy(fn(3.9)) + y}" text-anchor="end" class="${cls}">${txt}</text>`;
    onSize(s1, (W, H) => { const f = frame(W, H, [-4, 4], [-8, 8], { xl: 'X', yl: 'Log-odds', yticks: [-8, -4, 0, 4, 8] });
      s1.innerHTML = f.g + `<path d="${curve(g0, -4, 4, f.sx, f.sy, 2)}" stroke="var(--ink-3)" stroke-width="2.5" fill="none"/><path class="ln" d="${curve(g1, -4, 4, f.sx, f.sy, 2)}"/>` + `<text x="${f.m.l + 6}" y="${f.m.t + 14}">grey: D = 0 · colour: D = 1</text>`; });
    onSize(s2, (W, H) => { const f = frame(W, H, [-4, 4], [0, 1], { xl: 'X', yl: 'P(Y = 1)', yticks: [0, .5, 1] });
      s2.innerHTML = f.g + `<path d="${curve(x => logistic(g0(x)), -4, 4, f.sx, f.sy)}" stroke="var(--ink-3)" stroke-width="2.5" fill="none"/><path class="ln" d="${curve(x => logistic(g1(x)), -4, 4, f.sx, f.sy)}"/>`; });
    const or0 = Math.exp(b1), or1 = Math.exp(b1 + b3);
    $('#liro', el).innerHTML = `<span>OR for X, D = 0 <b>${or0.toFixed(2)}</b></span><span>OR for X, D = 1 <b>${or1.toFixed(2)}</b></span><span>Ratio of the two <b>e^β₃ = ${Math.exp(b3).toFixed(2)}</b></span>`;
    say(el, Math.abs(b3) < 1e-9 ? 'No interaction: the log-odds lines are parallel, and a one-unit rise in X multiplies the odds by ' + or0.toFixed(2) + ' in both groups.' : `With β₃ = ${b3.toFixed(2)}, a one-unit rise in X multiplies the odds by ${or0.toFixed(2)} when D = 0 but by ${or1.toFixed(2)} when D = 1. The effect of X depends on the group, which is what an interaction means. Its test is the Wald (or LRT) test of $H_0: \\beta_3 = 0$.`.replace(/\$([^$]+)\$/g, (_, t) => RICH('$' + t + '$'))); };
  sl.addEventListener('input', draw); $('#li0', el).addEventListener('click', () => { sl.value = 0; draw(); }); draw(); };

window.Figs = { FIG, mount: mountFigures, redrawAll, setup(o) { RICH = o.rich; NOTES = o.notes; } };
})();
