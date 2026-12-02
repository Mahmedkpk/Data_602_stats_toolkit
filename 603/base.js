/* =====================================================================
   REGRESSION MAP · CONTENT
   ---------------------------------------------------------------------
   Everything the site shows lives here. To add a lecture:
     1. Add it to RG.lectures (id, track, title, sum, stages, concepts).
     2. Add or extend stages in RG.stages and list new ones in a track's
        phases (RG.tracks.<track>.phases[].stages).
     3. Add new terms to RG.concepts. Link anywhere with [[id]] or
        [[id|custom text]]. Math: $inline$ and $$display$$. A literal
        dollar sign is written \$.
     4. Bump RG.version / RG.updated and add an entry to RG.changelog.
   Backlinks ("Used in", "Later ideas that rely on this") are computed
   automatically from the [[links]].
   ===================================================================== */
const T = String.raw;
window.RG = {
version: '1.1.0',
updated: '21 Nov 2026',

changelog: [
  { v: '1.1.0', date: '21 Nov 2026', title: 'Explanations added throughout', items: [
    T`Every chart now opens with "What this chart shows" (what each axis, line and dot is) and closes with "Try this" and "What to notice" (what the pattern means and why it matters).`,
    T`Live plain-English readouts under 13 charts. They update as you move a slider, e.g. "For clocks with 10 bids, each extra year of age adds about \$13.86 to the predicted price".`,
    T`Rewrote the sub-steps in all 20 stages: each now explains the idea and the reason for the step before giving the formula, with every symbol defined.`,
    T`Each stage shows which stage comes before it and which comes next, just under its summary.`,
    T`Fixes: the aerobic chart now shows all 89 points (some sat off the left edge); the Q-Q plot text now names observation 131 as the outlier; link wording ("additive model", "transformation", "outlier") now reads naturally inside sentences; search now registers typing straight after pressing /.`,
  ]},
  { v: '1.0.0', date: '20 Nov 2026', title: 'First build: L01 to L07', items: [
    T`Linear regression workflow: 12 stages in 4 phases, built from L01 to L06.`,
    T`Logistic regression workflow: 8 stages in 4 phases, built from L07, with a placeholder for later lectures.`,
    T`71 linked concepts, each with plain words, formula and symbols, R code, and automatic "used in" backlinks.`,
    T`Live figures drawn from the lecture datasets (toddler, advertising, clock, credit, aerobic, executive salary, desire, Default).`,
    T`"Heads-up" notes wherever the lecture notes contain a slip, with the corrected reading.`,
  ]},
],


/* Link text used when a concept is linked bare, as [[id]], inside a sentence. */
short: { 'response': 'response', 't-test': 't-test', 'p-value': 'p-value', 'r2adj': 'adjusted R²', 'rse': 'Sₑ', 'stepwise': 'stepwise', 'forward': 'forward', 'backward': 'backward', 'alpha': 'α', 'baseline': 'baseline', 'multicollinearity': 'multicollinearity', 'higher-order': 'higher-order', 'leverage': 'leverage', 'odds': 'odds', 'odds-ratio': 'odds ratio', 'glm': 'glm()', 'deviance': 'deviance', 'cp': 'Mallows Cp', 'aic': 'AIC', 'bic': 'BIC', 'dummy': 'dummy variable', 'linearity': 'linearity', 'vif': 'VIF', 'residual': 'residual', 'normality': 'normality', 'homoscedasticity': 'equal variance', 'sensitivity': 'sensitivity', 'specificity': 'specificity', 'mle': 'maximum likelihood', 'binary-y': 'binary response', 'global-f': 'global F-test', 'partial-f': 'partial F-test', 'bp-test': 'Breusch-Pagan test', 'shapiro': 'Shapiro-Wilk test', 'cooks': "Cook's distance", 'box-cox': 'Box-Cox', 'pi': 'prediction interval', 'ci-mean': 'CI for the mean', 'ci-logit': 'odds-ratio interval', 'wald': 'Wald test', 'roc': 'ROC curve / AUC', 'logistic-fn': 'logistic function', 'best-subsets': 'all-possible-regressions', 'why-not-linear': 'why not linear regression?', 'r2': 'R²', 'interaction': 'interaction', 'hierarchy': 'hierarchical principle', 'additive': 'additive model', 'outlier': 'outlier', 'transformation': 'transformation' },

/* ------------------------------------------------------------------ */
lectures: [
  { id: 'L01', track: 'linear', title: 'Multiple linear regression: fitting, testing, fit, prediction',
    sum: T`Reviews simple regression and the sums of squares, then extends to many predictors: least squares, interpreting coefficients, the global F-test, t-tests, partial F, $R^2_{adj}$, $S_e$, and confidence vs prediction intervals.`,
    stages: ['lin-setup', 'lin-fit', 'lin-global', 'lin-predictors', 'lin-fit-quality', 'lin-predict'],
    concepts: ['response', 'pop-model', 'est-model', 'lse', 'residual', 'sst', 'sse', 'ssr', 'r2', 'r2adj', 'mse', 'rse', 'df', 'p-value', 'alpha', 'anova-table', 'global-f', 't-test', 'partial-f', 'ci-beta', 'ci-mean', 'pi'] },
  { id: 'L02', track: 'linear', title: 'Interaction models',
    sum: T`When the effect of one predictor depends on the level of another: the cross-product term, how to test it, how to read slopes that change, and the hierarchical principle.`,
    stages: ['lin-interact'], concepts: ['additive', 'interaction', 'hierarchy'] },
  { id: 'L03', track: 'linear', title: 'Categorical predictors and higher-order terms',
    sum: T`Dummy coding (k levels become k − 1 dummies), baseline levels, interactions between a dummy and a quantitative X (different slopes), and quadratic or cubic terms for curved relationships.`,
    stages: ['lin-categorical', 'lin-higher'], concepts: ['dummy', 'baseline', 'factor', 'higher-order'] },
  { id: 'L04', track: 'linear', title: 'Model selection procedures',
    sum: T`Stepwise, forward and backward selection; all-possible-regressions judged by $R^2_{adj}$, Mallows $C_p$, AIC and BIC; then re-checking interactions and higher-order terms on the selected model.`,
    stages: ['lin-select', 'lin-interact', 'lin-higher'], concepts: ['max-model', 'stepwise', 'forward', 'backward', 'best-subsets', 'cp', 'aic', 'bic'] },
  { id: 'L05', track: 'linear', title: 'Regression diagnostics',
    sum: T`The six checks: linearity, independence, equal variance (Breusch-Pagan), normality (Q-Q, Shapiro-Wilk), multicollinearity (VIF) and outliers (leverage, Cook's distance).`,
    stages: ['lin-assumptions'], concepts: ['linearity', 'residual-plot', 'independence', 'homoscedasticity', 'scale-location', 'bp-test', 'normality', 'qq-plot', 'shapiro', 'multicollinearity', 'vif', 'outlier', 'leverage', 'cooks'] },
  { id: 'L06', track: 'linear', title: 'Fixing heteroscedasticity and non-normality',
    sum: T`Transformations of Y, the Box-Cox family and how R picks $\lambda$, inverse response plots, and when a transformation is not possible.`,
    stages: ['lin-remedy'], concepts: ['transformation', 'box-cox', 'inv-resp', 'wls'] },
  { id: 'L07', track: 'logistic', title: 'Introduction to logistic regression',
    sum: T`Why a binary response breaks linear regression; the logistic function, odds and log-odds; fitting with glm by maximum likelihood; odds ratios and their intervals; the Wald test; deviance, AIC and ROC; predicting probabilities; a categorical predictor.`,
    stages: ['log-why', 'log-model', 'log-fit', 'log-interpret', 'log-wald', 'log-judge', 'log-predict', 'log-categorical'],
    concepts: ['binary-y', 'why-not-linear', 'logistic-fn', 'odds', 'logit', 'mle', 'glm', 'odds-ratio', 'ci-logit', 'wald', 'deviance', 'classification', 'sensitivity', 'specificity', 'roc', 'log-dummy'] },
],

/* ------------------------------------------------------------------ */
tracks: {
  linear: { id: 'linear', title: 'Linear regression', lec: 'L01–L06',
    tagline: 'Quantitative Y. Build a model, refine it, test its assumptions, then use it to predict.',
    intro: T`Twelve stages, in the order you'd actually work a problem. The lectures teach them in a slightly different order (selection in L04 comes after interactions in L02), so each stage lists its source lecture.`,
    phases: [
      { name: 'Build', note: 'Is there a model here?', stages: ['lin-setup', 'lin-fit', 'lin-global', 'lin-predictors'] },
      { name: 'Refine', note: 'Which terms belong?', stages: ['lin-select', 'lin-interact', 'lin-categorical', 'lin-higher'] },
      { name: 'Judge', note: 'Can I trust it?', stages: ['lin-fit-quality', 'lin-assumptions', 'lin-remedy'] },
      { name: 'Use', note: 'What does it say?', stages: ['lin-predict'] },
    ],
    loop: T`The line is a loop in practice: a failed check in [[lin-assumptions|Stage 10]] sends you to [[lin-remedy|Stage 11]], and after any change you refit and go back through the tests from [[lin-global|Stage 3]].`,
    which: [
      [T`Does the model explain anything at all?`, T`[[global-f]]`, 'summary(model)', T`Reject $H_0$ (small p) → at least one $\beta_j \neq 0$`, 'lin-global'],
      [T`Does this one predictor matter, given the others?`, T`[[t-test]]`, 'summary(model)$coef', T`p < α → keep $X_j$`, 'lin-predictors'],
      [T`Can I drop this group of terms together?`, T`[[partial-f]]`, 'anova(reduced, full)', T`p > α → drop them`, 'lin-predictors'],
      [T`Which subset of many predictors?`, T`[[stepwise]], [[best-subsets]]`, 'ols_step_both_p(), regsubsets()', T`Best $R^2_{adj}$, small $C_p \approx p+1$, low AIC/BIC`, 'lin-select'],
      [T`Does X₁'s effect depend on X₂?`, T`[[t-test]] on $X_1X_2$`, 'lm(y ~ x1*x2)', T`p < α → keep interaction and both main effects`, 'lin-interact'],
      [T`Is the relationship curved?`, T`[[t-test]] on $X^2$`, 'lm(y ~ x + I(x^2))', T`p < α and better $R^2_{adj}$, $S_e$`, 'lin-higher'],
      [T`Which candidate model fits better?`, T`[[r2adj]], [[rse]]`, 'summary(m)$adj.r.squared, sigma(m)', T`Higher $R^2_{adj}$, lower $S_e$`, 'lin-fit-quality'],
      [T`Is the spread of residuals constant?`, T`[[bp-test]]`, 'lmtest::bptest(model)', T`p > α → homoscedasticity OK`, 'lin-assumptions'],
      [T`Are residuals Normal?`, T`[[shapiro]]`, 'shapiro.test(residuals(model))', T`p > α → normality OK`, 'lin-assumptions'],
      [T`Are predictors redundant?`, T`[[vif]]`, 'car::vif(model)', T`VIF > 5–10 → act`, 'lin-assumptions'],
      [T`Is one point steering the fit?`, T`[[cooks]], [[leverage]]`, 'cooks.distance(), hatvalues()', T`$D_i > 0.5$ look, $> 1$ influential; $h_i > 2p/n$`, 'lin-assumptions'],
      [T`Which power of Y fixes the variance?`, T`[[box-cox]]`, 'MASS::boxcox(model)', T`Pick a simple λ inside the 95% interval`, 'lin-remedy'],
      [T`Range for one new Y, or for the mean?`, T`[[pi]] vs [[ci-mean]]`, 'predict(m, new, interval = ...)', T`"prediction" for one case, "confidence" for the average`, 'lin-predict'],
    ] },
  logistic: { id: 'logistic', title: 'Logistic regression', lec: 'L07 onward',
    tagline: 'Binary Y. Model a probability, read odds ratios, test terms, then classify.',
    intro: T`Eight stages from L07. Later lectures will slot new stages in (and extend these), and the changelog will say where.`,
    phases: [
      { name: 'Set up', note: 'Why a new model?', stages: ['log-why', 'log-model'] },
      { name: 'Fit', note: 'Estimate and read', stages: ['log-fit', 'log-interpret'] },
      { name: 'Test & judge', note: 'Does it work?', stages: ['log-wald', 'log-judge'] },
      { name: 'Use', note: 'Probabilities and classes', stages: ['log-predict', 'log-categorical'], future: { t: 'Next lectures', p: 'Multiple logistic regression and more model assessment will be added here as the course reaches them.' } },
    ],
    loop: T`L07 frames assessment as three checks in a row: are the coefficients significant ([[log-wald|Stage 5]]), does the model fit ([[log-judge|Stage 6]]), and can it tell the two groups apart (ROC, also Stage 6)?`,
    which: [
      [T`Is my response binary?`, T`[[binary-y]]`, 'table(df$y)', T`Two outcomes → logistic, not lm()`, 'log-why'],
      [T`How do I estimate the model?`, T`[[mle]] via [[glm]]`, 'glm(y ~ x, family = "binomial")', T`Read $\hat\beta$ on the log-odds scale`, 'log-fit'],
      [T`How much do the odds change per unit of X?`, T`[[odds-ratio]]`, 'exp(coef(m))', T`> 1 raises odds, < 1 lowers them`, 'log-interpret'],
      [T`Range for that odds ratio?`, T`[[ci-logit]]`, 'exp(confint(m))', T`Interval excludes 1 → significant`, 'log-interpret'],
      [T`Does P(Y = 1) depend on X?`, T`[[wald]]`, 'aod::wald.test(b, Sigma, Terms)', T`p < α → yes`, 'log-wald'],
      [T`Does adding X improve the fit?`, T`[[deviance]], [[aic]]`, 'summary(m)', T`Big drop from null to residual deviance; lower AIC`, 'log-judge'],
      [T`How well does it separate 0s from 1s?`, T`[[roc]]`, 'pROC::roc()', T`AUC closer to 1`, 'log-judge'],
      [T`What's the chance for this person?`, T`[[logistic-fn]]`, 'predict(m, new, type = "response")', T`Compare $\hat p$ to a [[classification|cut-off]]`, 'log-predict'],
    ] },
},

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------
   Chart explanations. intro: what is plotted. try: what to move.
   notice: what it shows and why it matters. Rendered around each chart.
   ------------------------------------------------------------------ */
figs: {
  'toddler-ss': {
    intro: T`Twelve toddlers from L01: age in months across, height in cm up. The solid line is a fitted regression line. The dashed line is the mean height $\bar y$, which is what you'd predict for every child if you ignored age. The vertical bars are the distances that get squared and added up.`,
    try: T`Switch between SSE, SSR and SST to see which distances each sum adds up. Then drag "Your slope" away from the least-squares value and watch SSE grow. Press Reset to go back.`,
    notice: T`SSE bars run from each point to the line: what the model misses. SSR bars run from the line to the mean: what the model explains. SST bars run from each point to the mean: the total variation before any model. For the least-squares line, SST = SSR + SSE exactly (118.20 = 102.81 + 15.39), and $R^2$ = 102.81 / 118.20 = 0.870, so age explains 87% of the variation in height. No other slope gets SSE below 15.39; that is what "least squares" means.` },
  'ad-tv': {
    intro: T`Each dot is one of the 200 markets: TV budget (\$1000s) across, sales (thousands of units) up. The line is a simple regression of sales on TV alone.`,
    try: T`Look at how far the dots sit from the line on the left of the chart compared with the right.`,
    notice: T`Sales clearly rise with TV budget, so a straight line is a reasonable start. But the dots fan out as TV spending grows: big-budget markets vary far more than small-budget ones. That's unequal variance (heteroscedasticity), which [[lin-assumptions|Stage 10]] tests for. And this line ignores radio and newspaper, which is why [[lin-fit|Stage 2]] puts all three in one model.` },
  'clock-int': {
    intro: T`Each line is the model's <b>predicted auction price</b> plotted against the clock's <b>age</b>, with the <b>number of bids held fixed</b> at one value. So each line answers: "for clocks that receive this many bids, how does predicted price change as the clock gets older?" The faint lines are 5, 10 and 15 bids; the bright line follows the slider. The model is L02's grandfather-clock data refitted in full: $\widehat{\text{Price}} = 320.46 + 0.878\,\text{Age} - 93.26\,\text{Bids} + 1.298\,\text{Age}\times\text{Bids}$. (L02 rounds these to 320, 1, −93 and 1.50 for its worked example.)`,
    try: T`Drag "Number of bids" and watch how steep the bright line gets. Then switch to "Additive" to remove the Age × Bids term and compare.`,
    notice: T`<p>With the interaction, the slope for age is $0.878 + 1.298\times\text{Bids}$. Each extra bid makes every year of age worth about \$1.30 more, so the lines fan out: an old clock gains far more from a bidding war than a younger one. That fanning is what "interaction" looks like.</p><p>The same rearrangement works the other way: the effect of one extra bid is $-93.26 + 1.298\times\text{Age}$. For a 150-year-old clock that's about +\$101 per bid; for a 110-year-old clock, about +\$49. Neither variable has one fixed effect.</p><p>In the additive model every line has the same slope (\$12.74 per year) and bids only shift the line up by \$85.95 each, so the lines are parallel. The interaction's t-test ($p<0.0001$) says the fanning is real, so the additive model is the wrong one here.</p>` },
  'credit-student': {
    intro: T`400 credit card holders: income (\$1000s) across, average monthly balance (\$) up. Filled dots are students, hollow dots are not. The two lines are the fitted model's prediction for each group.`,
    try: T`Switch between the additive model and the model with an Income × Student interaction, and watch the gap between the lines.`,
    notice: T`<p>In the additive model the student dummy only moves the intercept: students sit a constant \$382.67 higher at every income, and both lines have slope 5.98. The lines are parallel by construction.</p><p>With the interaction, each group gets its own slope: 6.22 for non-students, 4.22 for students, so the gap narrows as income rises. Whether that difference in slopes is real is the t-test on the interaction coefficient: $p = 0.25$, so these data don't show it. You'd keep the simpler parallel model.</p>` },
  'aero-poly': {
    intro: T`Fitness (maximal oxygen uptake, ml/kg) across, immunoglobulin IgG (mg) up. The line is one fitted model at a time: straight, quadratic or cubic.`,
    try: T`Step from Linear to Quadratic to Cubic. Compare how each follows the dots, and read the $R^2_{adj}$ and $S_e$ under the chart.`,
    notice: T`The straight line sits above most of the dots between about 34 and 50 ml/kg and below them at both ends: a sign the relationship bends. The quadratic follows the bend and $R^2_{adj}$ jumps from 0.746 to 0.800. The cubic adds a second bend so the curve can level off at the high end, reaching 0.840 with $S_e$ down from 201 to 160 mg. Each extra power is kept only because its own t-test is significant and the fit improves. Outside the range of the data the curves mean nothing.` },
  'exec-criteria': {
    intro: T`For each model size $p$ (1 to 10 predictors), the best model of that size was found by trying every combination of the executive-salary predictors. The chart plots one selection criterion for that best model at each size.`,
    try: T`Switch criteria with the buttons. Drag "Model size" to see which predictors are in the best model of that size, with all four criteria listed below.`,
    notice: T`Every criterion improves steeply up to $p = 5$ and then levels off or gets worse. $C_p$ first drops below the dashed $C_p = p+1$ line at $p = 5$ (3.6), the sign of a model with little bias. AIC is lowest at 5, and so is BIC, which charges more per predictor. $R^2_{adj}$ creeps to its maximum at $p = 6$ (0.9170 against 0.9164), a gain too small to justify another predictor. So the criteria agree on five predictors: experience, education, bonus eligibility, employees supervised and corporate assets, the same five the stepwise procedures chose.` },
  'resid-gallery': {
    intro: T`Three made-up residual plots showing the patterns you'll meet. Fitted values $\hat y$ across, residuals $e = y - \hat y$ up. The grey line is a running average of the residuals.`,
    try: T`Click through Healthy, Curved and Funnel.`,
    notice: T`<b>Healthy</b>: points scatter evenly above and below zero at every fitted value, and the running average stays flat on zero. <b>Curved</b>: residuals are positive at both ends and negative in the middle, so the model is wrong in a predictable way; the true relationship bends and a straight line can't follow it. <b>Funnel</b>: the average is fine, but the spread grows from left to right, so the single $S_e$ the model reports is too big for small $\hat y$ and too small for large $\hat y$.` },
  'ad-resid': {
    intro: T`Real residuals from two Advertising models, plotted against their fitted values. Left button: sales ~ tv + radio + tv × radio (the L02 model). Right button: the same plus $\text{tv}^2$ and $\text{tv}^3$.`,
    try: T`Toggle between the two models and watch the grey running average.`,
    notice: T`The interaction model's residuals are mostly negative at low fitted values, positive in the middle and dip again at the top: an arch, meaning curvature in TV is still missing. Adding $\text{tv}^2$ and $\text{tv}^3$ flattens the running average and shrinks the residuals ($S_e$ falls from 0.94 to 0.50). The spread still isn't even, though: the lone point far below (observation 131) and the wider scatter at low fitted values are why Breusch-Pagan rejects equal variance ($p = 0.00035$).` },
  'qq-cubic': {
    intro: T`Each dot is one residual from the cubic Advertising model. Across: where that residual would sit if the residuals were perfectly Normal (its theoretical quantile). Up: the actual residual, in sorted order. The dashed line is where the dots would fall if they were exactly Normal with the model's spread.`,
    try: T`Compare the middle of the cloud with the two ends.`,
    notice: T`Most dots sit on or near the line, so the bulk of the residuals look Normal. The obvious problem is the single dot far below at the left: a residual of −4.2, about eight standard deviations out. That's observation 131, the same point Cook's distance flags as influential. One point like that is enough to fail a Shapiro-Wilk test, which is why you check outliers before reaching for a transformation.` },
  'vif-curve': {
    intro: T`A predictor's VIF depends on one number, $R^2_j$: how well the other predictors can predict it. This chart shows VIF = $1/(1-R^2_j)$ across the whole range.`,
    try: T`Drag $R^2_j$ from 0 towards 1 and watch VIF.`,
    notice: T`At $R^2_j = 0.5$ (half of $X_j$ is shared with the others) VIF is only 2: the coefficient's variance doubles and its standard error grows by $\sqrt 2 \approx 1.41$. VIF reaches 5 at $R^2_j = 0.8$ and 10 at $0.9$, then shoots up. That's why moderate correlation between predictors is tolerable but near-duplicates, like credit limit and credit rating, are not.` },
  'boxcox': {
    intro: T`Simulated data where Y grows with X and the scatter grows with it: a funnel. The chart shows Y after the Box-Cox transformation for the λ you pick. The dashed line is a straight-line fit to the transformed points.`,
    try: T`Start at λ = 1 (no change), then step down through ½, ⅓ and ¼ to 0, and on to the negative values. Watch the spread ratio under the chart.`,
    notice: T`At λ = 1 the points fan out and the right half is about 2.5 times as spread as the left. As λ falls, large values are pulled in more than small ones and the funnel closes. At λ = 0 (log Y) the spread is even (ratio about 1), because these data were built so that log Y has constant scatter. Go below 0 and you over-correct: the funnel opens the other way. Box-Cox finds the λ that does this best, by maximum likelihood.` },
  'lin-vs-log': {
    intro: T`24 women from the Fiji Fertility Survey (L07): age across; up is 1 if she reports her husband wants more children, 0 if not. The dashed line is ordinary least squares; the curve is logistic regression.`,
    try: T`Show each model on its own, then both together.`,
    notice: T`Both models say older women are less likely to answer "more". But the straight line falls at a constant rate forever: it crosses 0 at about age 41 and "predicts" negative probabilities after that (the shaded band). The logistic curve flattens as it approaches 0 and 1, so every prediction is a valid probability. It drops fastest around age 32, where the 0s and 1s overlap, and is nearly flat where everyone gives the same answer.` },
  'logit-play': {
    intro: T`The logistic curve $p = e^{\beta_0+\beta_1x}/(1+e^{\beta_0+\beta_1x})$ for a generic predictor $x$. The dot marks where $p = 0.5$.`,
    try: T`Drag $\beta_1$ through 0 into negative values. Then move $\beta_0$ and see what changes and what doesn't.`,
    notice: T`$\beta_1$ controls direction and steepness: positive rises, negative falls, near 0 almost flat, and a larger size means a sharper switch from 0 to 1. $\beta_0$ slides the curve sideways without changing its shape; the 50% point sits at $x = -\beta_0/\beta_1$. Whatever values you set, the curve stays strictly between 0 and 1.` },
  'p-odds': {
    intro: T`One event described on three scales at once: probability, odds and log-odds. The dot on each line is the same event.`,
    try: T`Drag p from low to high and watch how the dot moves on each scale.`,
    notice: T`Probability runs from 0 to 1, odds from 0 to infinity, log-odds over all numbers. $p = 0.5$ is odds 1 and log-odds 0, the midpoint of everything. Odds stretch the top end enormously: $p = 0.9$ is odds 9, $p = 0.99$ is odds 99. Log-odds make the scale symmetric: $p = 0.2$ and $p = 0.8$ have log-odds −1.39 and +1.39. That symmetry and unlimited range are why the model is written as a straight line on the log-odds scale.` },
  'default-calc': {
    intro: T`The estimated probability that a customer defaults, as a function of their credit card balance, from L07's model fitted to 10,000 customers. The shaded region is where the model predicts "Yes" at the chosen cut-off.`,
    try: T`Drag the balance and read the probability, odds and predicted class. Then switch the cut-off from 0.5 to 0.1.`,
    notice: T`Below about \$1,000 the probability is close to zero; it climbs steeply between about \$1,500 and \$2,500. Going from \$1,000 to \$2,000 takes $\hat p$ from 0.006 to 0.586, about 100 times higher, because each extra \$1,000 multiplies the odds by $e^{0.0055\times1000}\approx 245$. That's the S-curve at work: the same odds ratio produces a tiny change in probability at the bottom and a big one in the middle. Lowering the cut-off from 0.5 to 0.1 moves the "Yes" boundary from about \$1,937 down to about \$1,537, flagging more customers.` },
  'roc': {
    intro: T`Left: how the model's scores are spread for people who really are 0 (grey) and really are 1 (colour). Everyone to the right of the vertical cut-off line is predicted 1. Right: the ROC curve, sensitivity against false positive rate for every possible cut-off. The dot is the cut-off you chose. The scores are simulated.`,
    try: T`Slide the cut-off left and right and follow the dot. Then change how well the model separates the groups.`,
    notice: T`Moving the cut-off right makes the model stricter: fewer false alarms (specificity up) but more real 1s missed (sensitivity down), so the dot slides down the curve. The curve itself depends only on how far apart the two groups' scores are. With no separation it's the diagonal and AUC = 0.5: the model is guessing. As separation grows the curve bows towards the top-left and AUC heads to 1. AUC has a plain reading: the chance that a randomly picked real 1 gets a higher score than a randomly picked real 0.` },
},


stages: {

/* ======================= LINEAR ======================= */
'lin-setup': { title: 'Frame the problem', lec: ['L01', 'L03'], tools: ['read.csv()', 'ggplot()', 'ggpairs()'],
  q: T`What am I predicting, from what, and what kind of variable is each one?`,
  breath: T`Before any code, name the [[response]] $Y$ and the candidate predictors $X_1,\dots,X_p$, decide which predictors are numbers and which are categories, and look at the data. Then write down the [[pop-model|population model]] you're about to estimate. Everything later (which tests you run, how you read the output) depends on getting these choices right, and this stage also sets the [[max-model|largest model]] you'll consider.`,
  branches: [
    { t: 'Name Y and the Xs', s: 'Response versus predictors',
      body: T`<p>The [[response]] $Y$ is the quantity you want to explain or predict: sales, salary, a toddler's height. The predictors $X_1, X_2, \dots, X_p$ are the things you think help explain it: TV budget, years of experience, age. Regression asks how the <i>average</i> value of $Y$ changes as the predictors change.</p><p>In linear regression $Y$ must be a quantity measured on a scale. If $Y$ can only take two values (yes/no, default/no default), the straight-line model breaks down and you need the [[logistic|logistic line]] instead.</p>` },
    { t: 'Classify each predictor', s: 'Quantitative or categorical?',
      body: T`<p>A quantitative predictor (income, age, budget) goes into the model as it is, and its coefficient is "change in $Y$ per one-unit change in $X$". A categorical predictor (gender, student status, department) has no units, so it can't have a slope. It enters as one or more [[dummy|dummy variables]]: 0/1 switches that say which group an observation belongs to. A variable with $k$ levels needs $k-1$ dummies, and the level without a dummy becomes the [[baseline]] that the others are compared with.</p><p>Watch for categories stored as numbers. If department is coded 1, 2, 3, R will treat it as a measurement and fit a single slope, as if Business were "twice as much department" as Family Studies. Wrapping it in [[factor|factor()]] tells R it's a category. [[lin-categorical|Dummy variables]] covers this in full.</p>`,
      heads: T`L04's executive-salary data stores bonus eligibility, board membership and international responsibility as 0/1. A 0/1 variable fits the same whether or not you wrap it in factor(); a variable with 3+ coded levels does not.` },
    { t: 'Plot before you fit', s: 'Scatterplots and pairs plots',
      body: T`<p>A scatterplot of $Y$ against each predictor tells you four things before any model exists: the direction (up or down), the strength (tight or loose), the shape (straight or curved) and anything unusual (outliers, a spread that grows). Each of these returns later as a formal check, so it pays to see them early.</p><p>With several predictors, <code>GGally::ggpairs()</code> draws every pair at once. Look along the row for $Y$ to see each predictor's relationship with the response, and at the predictor-vs-predictor panels for pairs that move together, an early warning of [[multicollinearity]].</p>`,
      fig: 'ad-tv',
      code: T`library(ggplot2)
ggplot(Advertising,              # data frame
       aes(x = tv,               # predictor on the x-axis
           y = sale)) +          # response on the y-axis
  geom_point() +
  geom_smooth(method = "lm",     # add the least-squares line
              se = FALSE)        # hide the confidence band

library(GGally)
ggpairs(Advertising[, c("tv", "radio", "newspaper", "sale")],
        lower = list(continuous = "smooth_loess"))  # curved smoother in lower panels` },
    { t: 'Write the model you will fit', s: 'The first-order (additive) model',
      body: T`<p>The starting model puts every quantitative predictor in once, to the first power, with no products. This is called a <b>first-order model</b>. It assumes each predictor has its own straight-line effect, and that the effects simply add up.</p>`,
      f: T`$$Y=\beta_0+\beta_1X_1+\beta_2X_2+\cdots+\beta_pX_p+\varepsilon$$`,
      sym: [[T`$Y$`, 'the response'], [T`$X_1,\dots,X_p$`, T`the $p$ predictors`], [T`$\beta_0$`, 'intercept: the mean of Y when every X is 0'], [T`$\beta_j$`, T`change in the mean of $Y$ for a one-unit rise in $X_j$, with the other predictors held fixed`], [T`$\varepsilon$`, T`random error: the part of $Y$ the predictors don't explain, averaging 0`]],
      after: T`<p>The $\beta$s are unknown population values; [[lin-fit|the next step]] estimates them from your sample. This model is also your starting [[max-model|maximum model]]. [[lin-interact|Interactions]] and [[lin-higher|curved terms]] are added later, once you know which main effects matter.</p>` },
  ],
  example: { t: 'Advertising (L01)', steps: [
    T`$Y$ = sales (thousands of units) in 200 markets. Predictors: TV, radio and newspaper budgets (\$1000s), all quantitative.`,
    T`Separate scatterplots give correlations with sales of 0.78 (TV), 0.58 (radio) and 0.23 (newspaper), and simple fits for each.`,
    T`Rather than three separate simple regressions, write one model with all three: $\text{Sales}=\beta_0+\beta_1X_{tv}+\beta_2X_{radio}+\beta_3X_{news}+\varepsilon$. That model is fit in [[lin-fit|Stage 2]].`] },
  check: [
    { q: T`A dataset records department as 1 = Family Studies, 2 = Biology, 3 = Business. What goes wrong if you write <code>lm(salary ~ dept)</code>?`, a: T`R treats dept as a number, so it fits one slope: Business is forced to differ from Biology by exactly as much as Biology differs from Family Studies. Use <code>factor(dept)</code> to get two dummies with Family Studies as the baseline.` },
    { q: T`Why fit one model with all three advertising budgets instead of three simple regressions?`, a: T`Each simple regression ignores the other media, so its slope absorbs effects that belong to correlated budgets. The multiple model estimates each medium's effect holding the others constant.` },
  ],
  practice: [T`L01 Practice 2 (condominiums): identify Y and the four predictors, then go to [[lin-fit|Stage 2]].`, T`L01 Practice 6 (canola yield): the notes' six steps follow Stages 3, 4, 9 and 12 of this line.`] },

'lin-fit': { title: 'Fit the first-order model', lec: ['L01'], tools: ['lm()', 'coef()', 'confint()'],
  q: T`What does each predictor do to the mean of Y, holding the others fixed?`,
  breath: T`R estimates the coefficients by [[lse|least squares]]: the $\hat\beta$s that make the [[sse|sum of squared residuals]] as small as possible. Each $\hat\beta_j$ is read "for a one-unit rise in $X_j$, holding every other predictor constant". Add a [[ci-beta|confidence interval]] to say how precise each one is. You don't test anything yet: this stage is about getting the estimates and reading them correctly.`,
  branches: [
    { t: 'Fit with lm()', s: 'Least squares does the work',
      body: T`<p>Every candidate line (or plane, with more predictors) makes some prediction $\hat y_i$ for each observation, and misses the real $y_i$ by a [[residual]] $e_i = y_i-\hat y_i$. Least squares squares every miss, adds them up into [[sse|SSE]], and picks the coefficients that make that total as small as possible. Squaring treats misses above and below the line equally and punishes big misses more than small ones.</p><p>The chart below lets you see this with L01's toddler data: try to beat the least-squares line by hand. With many predictors the same idea is solved by matrix algebra, $\hat\beta=(X'X)^{-1}X'y$, which <code>lm()</code> does for you.</p>`,
      fig: 'toddler-ss',
      code: T`model <- lm(sale ~ tv + radio + newspaper,  # response ~ predictors
            data = Advertising)               # where the columns live
coef(model)                                   # the estimated betas` },
    { t: 'Write the estimated equation', s: 'Hats mean "estimated"',
      body: T`<p>Replace each unknown $\beta$ with its estimate $\hat\beta$ from the output to get the [[est-model|estimated model]]. The hat on $\hat Y$ says this is a prediction from the sample, not the true population mean. For Advertising:</p>`,
      f: T`$$\widehat{\text{Sales}}=2.939+0.0458X_{tv}+0.1885X_{radio}-0.0010X_{news}$$`,
      sym: [[T`$\widehat{\text{Sales}}$`, 'predicted sales, thousands of units'], [T`$X_{tv}, X_{radio}, X_{news}$`, T`advertising budgets, \$1000s`]] },
    { t: 'Interpret each coefficient', s: '"Holding the others constant"',
      body: T`<p>A coefficient compares two markets that are identical on every other predictor and differ by one unit on this one. $\hat\beta_{tv}=0.0458$: take two markets with the same radio and newspaper budgets, give one an extra \$1,000 of TV, and its predicted sales are 0.0458 thousand, about 46 units, higher. $\hat\beta_{news}=-0.001$: an extra \$1,000 of newspaper goes with about 1 fewer unit, which is essentially nothing.</p><p>The "holding others constant" part matters. In a simple regression on newspaper alone, the slope is +0.055, because markets that spend on newspaper also tend to spend on radio, and newspaper takes the credit. Once radio is in the model, that borrowed effect disappears.</p><p>$\hat\beta_0$ is the predicted $Y$ when every $X$ is 0. It only means something if 0 is inside the range of the data; often it's just where the plane crosses the axis.</p>`,
      decide: T`Write every interpretation with three parts: the unit change in $X_j$, the change in mean $Y$ with its units, and "holding the other predictors constant".` },
    { t: 'Put an interval on each slope', s: 'confint()',
      body: T`<p>A different sample of 200 markets would give slightly different $\hat\beta$s. The standard error $S_{\hat\beta_j}$ measures how much $\hat\beta_j$ would typically vary from sample to sample, and the [[ci-beta|confidence interval]] turns it into a range of plausible values for the true $\beta_j$. Because the error variance is estimated, the multiplier comes from a $t$ distribution on $n-p-1$ [[df|degrees of freedom]].</p>`,
      f: T`$$\hat\beta_j \pm t_{\alpha/2,\,n-p-1}\;S_{\hat\beta_j}$$`,
      sym: [[T`$\hat\beta_j$`, 'the estimate'], [T`$S_{\hat\beta_j}$`, 'its standard error (the "Std. Error" column in summary())'], [T`$t_{\alpha/2,\,n-p-1}$`, T`$t$ critical value; for 95% with 196 df it's 1.97`], [T`$n$, $p$`, 'number of observations, number of predictors']],
      code: T`confint(model)                 # 95% interval for every coefficient
confint(model, level = 0.99)   # level = confidence level`,
      decide: T`An interval that contains 0 (newspaper: −0.0126 to 0.0105) means you can't rule out "no effect". [[lin-predictors|Stage 4]] tests this formally.` },
  ],
  example: { t: 'Advertising, full model (L01)', steps: [
    T`<code>lm(sale ~ tv + radio + newspaper)</code> gives $\hat\beta_0=2.9389$, $\hat\beta_{tv}=0.0458$, $\hat\beta_{radio}=0.1885$, $\hat\beta_{news}=-0.0010$.`,
    T`95% CI for TV: 0.0430 to 0.0485, so between 43 and 49 extra units per \$1,000, holding radio and newspaper fixed.`,
    T`Newspaper's interval straddles 0. Before dropping anything, check the whole model is useful: [[lin-global|Stage 3]].`] },
  check: [
    { q: T`In the reduced Advertising model, $\hat\beta_{radio}=0.188$. Write the interpretation in one sentence.`, a: T`Holding TV spending fixed, each extra \$1,000 of radio advertising goes with about 0.188 thousand, so roughly 188, more units sold on average.` },
    { q: T`Why does $\hat\beta_{news}$ change sign between the simple regression (+0.055) and the multiple regression (−0.001)?`, a: T`Newspaper budgets are correlated with radio budgets. Alone, newspaper takes credit for radio's effect; once radio is held fixed, newspaper adds almost nothing.` },
  ],
  practice: [T`L01 Practice 2(a, b): fit the four-predictor condo model and build 95% intervals for each slope.`] },

'lin-global': { title: 'Is the model useful at all?', lec: ['L01'], tools: ['summary()', 'anova()'],
  q: T`Does at least one predictor explain some of the variation in Y?`,
  breath: T`The [[global-f|global (overall) F-test]] compares your model with the dumbest possible model: predict every $Y$ by the overall mean $\bar y$ and ignore the predictors. If your model doesn't beat that by more than chance would, no predictor helps and you stop. If it does, go on to ask which ones help in [[lin-predictors|Stage 4]]. Doing this test first protects you from hunting through individual p-values in a model that explains nothing.`,
  branches: [
    { t: 'State the hypotheses', s: 'All slopes zero vs not',
      body: T`<p>The null hypothesis says that none of the predictors is linearly related to $Y$: every slope is zero, so the best prediction is just the mean. The alternative says at least one slope is not zero. It doesn't say which one, or how many.</p>`,
      f: T`$$H_0:\beta_1=\beta_2=\cdots=\beta_p=0\qquad H_A:\text{at least one }\beta_j\neq0$$`,
      sym: [[T`$\beta_1,\dots,\beta_p$`, 'the slopes of all p predictors (the intercept is not tested)']] },
    { t: 'Build the F statistic', s: 'Explained variation per df ÷ unexplained per df',
      body: T`<p>The total variation in $Y$, [[sst|SST]], splits into a part the model explains, [[ssr|SSR]], and a part it leaves over, [[sse|SSE]]. If the predictors were useless, SSR would be small, just what you'd get by chance. To compare fairly, each part is divided by its [[df|degrees of freedom]] to give a mean square (an average per piece of information). F is the ratio: explained variation per predictor, divided by unexplained variation per leftover degree of freedom. Large F means the model explains far more than chance would.</p>`,
      f: T`$$F_{obs}=\frac{MSR}{MSE}=\frac{SSR/p}{SSE/(n-p-1)}\;\sim\;F_{p,\;n-p-1}$$`,
      sym: [[T`$SSR$, $SSE$`, 'explained and unexplained sums of squares'], [T`$MSR=SSR/p$`, 'mean square for regression'], [T`$MSE=SSE/(n-p-1)$`, T`[[mse|mean squared error]], the estimate of the error variance $\sigma^2$`], [T`$n$`, 'number of observations'], [T`$p$`, 'number of predictors'], [T`$F_{p,\,n-p-1}$`, 'the F distribution F follows when H₀ is true, with p and n − p − 1 degrees of freedom']] },
    { t: 'Read it from R', s: 'Last line of summary()',
      body: T`<p>You rarely compute F by hand. The bottom line of <code>summary(model)</code> reports F, its two degrees of freedom and the [[p-value]]: the chance of an F this large if every slope were really zero. <code>anova()</code> or <code>aov()</code> show the [[anova-table|ANOVA table]] the F comes from.</p>`,
      code: T`summary(model)          # "F-statistic: 570.3 on 3 and 196 DF, p-value: < 2.2e-16"
null_model <- lm(sale ~ 1, data = Advertising)   # intercept only: SSE = SST
anova(null_model, model)                         # same F, as a model comparison
1 - pf(570.3, 3, 196)                            # p-value by hand: pf(F, df1, df2)`,
      heads: T`<code>aov(model)</code> prints sequential sums of squares (one row per term, in the order entered). Add the rows for the predictors to get SSR before computing F by hand.` },
    { t: 'Decide', s: 'Continue or stop',
      body: T`<p>Compare the p-value with your significance level [[alpha|α]] (usually 0.05). A rejection is a green light, not a finish line: it tells you the model is worth refining, and the next stage finds out which predictors are doing the work.</p>`,
      decide: T`p < α: reject $H_0$; the model explains a real share of the variation, so continue. p ≥ α: no predictor (in this form) helps; rethink the predictors before going further.` },
  ],
  example: { t: 'Advertising (L01)', steps: [
    T`SSR = 3314.618 + 1545.617 + 0.089 = 4860.32 on 3 df; SSE = 556.82 on 200 − 4 = 196 df.`,
    T`$F_{obs}=\dfrac{4860.32/3}{556.82/196}\approx 570.3$ with $P(F_{3,196}\ge570.3)\approx0$.`,
    T`Reject $H_0$: at least one of TV, radio, newspaper is linearly related to sales.`] },
  check: [
    { q: T`The global F-test rejects $H_0$. Does that mean every predictor is useful?`, a: T`No. It means at least one slope is non-zero. Newspaper is in a model with F = 570 and still turns out useless once the [[lin-predictors|individual t-tests]] are run.` },
    { q: T`With $n=200$ and $p=3$, what are the F degrees of freedom?`, a: T`Numerator $p=3$, denominator $n-p-1=196$.` },
  ],
  practice: [T`L01 Practice 3(a, b): build the condo ANOVA table and test linear appropriateness.`, T`L01 Practice 6, Step 1 (canola).`] },

'lin-predictors': { title: 'Which predictors earn their place?', lec: ['L01'], tools: ['summary()$coef', 'anova(red, full)', 'pt()'],
  q: T`Given the others are in the model, does this predictor (or this group) add anything?`,
  breath: T`The global test said "something works". Now you find out what. Use an individual [[t-test]] for one coefficient at a time, and a [[partial-f|partial F-test]] to drop several at once by comparing a reduced model with the full one. Both ask the same kind of question: does this term add information <i>on top of</i> what the other predictors already provide?`,
  branches: [
    { t: 'Individual t-test', s: 'One coefficient, others in the model',
      body: T`<p>Divide the estimate by its standard error. That gives how many standard errors $\hat\beta_j$ sits from zero. An estimate 33 standard errors from zero (TV) can't plausibly be a fluke; one 0.18 standard errors away (newspaper) easily could be.</p>`,
      f: T`$$H_0:\beta_j=0\quad\text{vs}\quad H_A:\beta_j\neq0,\qquad T_{obs}=\frac{\hat\beta_j-0}{S_{\hat\beta_j}}\sim t_{n-p-1}$$`,
      sym: [[T`$\hat\beta_j$`, T`estimate for predictor $j$`], [T`$S_{\hat\beta_j}$`, 'its standard error'], [T`$t_{n-p-1}$`, 'the t distribution with n − p − 1 degrees of freedom']],
      after: T`<p>R prints $T_{obs}$ ("t value") and the two-sided [[p-value]] ("Pr(>|t|)") for every term. "Two-sided" because $\hat\beta_j$ could be far from 0 in either direction.</p>`,
      code: T`summary(model)$coef          # estimate, std error, t value, p-value
2 * pt(-0.1767, df = 196)    # two-sided p by hand: 2 * P(T <= -|t|)` },
    { t: 'Partial F-test', s: 'Drop a subset of q terms at once',
      body: T`<p>Sometimes you want to drop a group of terms together, for example several weak predictors, or all the dummies of one categorical variable. Fit two models: the <b>full</b> model with every term, and a <b>reduced</b> model without the $q$ terms in question. Removing terms can only make [[sse|SSE]] go up. The question is whether it goes up by more than chance would explain. If SSE barely changes, those terms weren't doing any work.</p>`,
      f: T`$$F_{obs}=\frac{(SSE_{red}-SSE_{full})/(df_{red}-df_{full})}{SSE_{full}/df_{full}}\sim F_{q,\;n-p-1}$$`,
      sym: [[T`$SSE_{red}$, $SSE_{full}$`, 'residual sums of squares of the reduced and full models'], [T`$df_{red}-df_{full}$`, T`$q$, the number of coefficients set to 0`], [T`$df_{full}$`, T`residual df of the full model, $n-p-1$`]],
      code: T`reduced <- lm(sale ~ tv + radio, data = Advertising)
anova(reduced,   # the smaller model first
      model)     # then the full model: prints F and Pr(>F)`,
      after: T`<p>When $q = 1$ the partial F equals the square of that term's t, and gives the same p-value: $(-0.1767)^2 = 0.031$.</p>` },
    { t: 'Decide and refit', s: 'Drop, refit, re-read',
      body: T`<p>Remove the terms that fail and fit the model again. Then re-read the output from the top: once a correlated predictor leaves, the survivors' coefficients and p-values can change. Don't drop several individually non-significant terms in one go based on their separate t-tests, because each t-test assumed the others stay in. Either drop one at a time, or test the group with a partial F.</p><p>When the survivors all pass, compare candidate models with [[r2adj]] and [[rse]] in [[lin-fit-quality|Stage 9]].</p>`,
      decide: T`p > α: the data are consistent with $\beta_j = 0$ given the others, so drop it. p ≤ α: keep it. With many predictors, switch to the automated procedures in [[lin-select|Stage 5]].` },
  ],
  example: { t: 'Can newspaper go? (L01)', steps: [
    T`t-test: $T_{obs}=-0.001037/0.005810=-0.177$, $p=0.86$.`,
    T`Partial F: $SSE_{red}=556.914$, $SSE_{full}=556.825$, so $F_{obs}=\dfrac{(556.914-556.825)/1}{556.825/196}=0.031$, $p=0.86$.`,
    T`Both say drop newspaper. Final: $\widehat{\text{Sales}}=2.9211+0.04575X_{tv}+0.18799X_{radio}$.`] },
  check: [
    { q: T`Why not drop every predictor whose individual t-test fails, all at once?`, a: T`Each t-test assumes all the others stay in. Correlated predictors can each look useless while jointly mattering. Test the group with a partial F, or drop one at a time and refit.` },
  ],
  practice: [T`L01 Practice 3(c) and 4 (condos): spot the irrelevant predictors, then confirm with a partial F.`, T`L01 Practice 6, Steps 2–3 (canola).`, T`L02 In-class 1(a) (arsenic wells).`] },

'lin-select': { title: 'Search many predictors systematically', lec: ['L04'], tools: ['ols_step_both_p()', 'ols_step_backward_p()', 'ols_step_forward_p()', 'ols_step_best_subset()', 'regsubsets()'],
  q: T`With many candidate predictors, which subset should I start refining from?`,
  breath: T`With 3 predictors you can test them by hand. With 10 there are 1,023 possible subsets, and the order you drop things in changes the answer. So start from the [[max-model|maximum model]] and let an algorithm do the add/drop work: [[stepwise]], [[forward]] or [[backward]] selection on p-values, or [[best-subsets|all-possible regressions]] scored by [[r2adj]], [[cp|Mallows Cp]], [[aic|AIC]] and [[bic|BIC]]. Treat the result as a shortlist to refine, not a final verdict.`,
  branches: [
    { t: 'Specify the maximum model', s: 'Everything you are willing to consider',
      body: T`<p>Fit the first-order model with every candidate main effect. All the procedures below search inside this model, so anything you leave out here can never be chosen. Interactions and powers come afterwards (Stages 6 and 8), once you know which main effects matter.</p>`,
      code: T`library(olsrr)
full_model <- lm(Monthly_Salary ~ Yrs_Exper + Yrs_Edu + Bonus_Elig + No_Emp_Super +
                   Cor_Assets + Mem_Board + Age + Co_Profits + ITL_Respon + Co_Total_Sales,
                 data = exec_sal.df)` },
    { t: 'Stepwise (both directions)', s: 'Add the best, re-check the rest',
      body: T`<p>Step 1 tries every one-predictor model and keeps the predictor with the smallest p-value, if that p-value is below <code>p_enter</code>. Step 2 tries adding each remaining predictor to it, keeps the best one, and then <b>looks back</b>: if a predictor already in the model now has a p-value above <code>p_remove</code> (because the new one overlaps with it), it's removed. This continues until no predictor can enter and none needs to leave.</p><p><code>p_enter</code> is usually set lower than <code>p_remove</code> (0.1 vs 0.3), so it's harder to get in than to stay in. That stops a variable flipping in and out.</p>`,
      code: T`step_mod <- ols_step_both_p(full_model,
                            p_enter  = 0.1,   # enter if p < 0.1
                            p_remove = 0.3,   # remove if p > 0.3
                            details  = TRUE)  # print every step
summary(step_mod$model)                       # the selected model` },
    { t: 'Forward and backward', s: 'One-way versions',
      body: T`<p>[[forward|Forward selection]] works like stepwise but never looks back: once in, a predictor stays, even if a later addition makes it redundant. [[backward|Backward elimination]] runs the other way: start with everything, remove the predictor with the largest p-value, refit, and repeat until every remaining p-value is below <code>p_val</code>. Backward sees all predictors together from the start, which helps when some only matter jointly; forward is cheaper when there are many more candidates than useful ones.</p>`,
      code: T`back_model <- ols_step_backward_p(full_model,
                                  p_val = 0.2,      # remove while p > 0.2
                                  details = TRUE)
fwd_model  <- ols_step_forward_p(full_model,
                                 p_val = 0.2)       # enter while p < 0.2` },
    { t: 'All possible regressions', s: 'Score every subset',
      body: T`<p>Instead of a path of p-values, fit every subset, keep the best model of each size, and compare those finalists on criteria that reward fit but charge for each extra parameter. Plain [[r2]] can't do this job because it always rises when you add a predictor, so it would always pick the biggest model.</p><p>Look for where [[r2adj]] stops improving, where [[cp|Cp]] first drops to about $p+1$, and where [[aic]] and [[bic]] are lowest. If they disagree, prefer the smaller model unless the bigger one is clearly better.</p>`,
      fig: 'exec-criteria',
      code: T`best <- ols_step_best_subset(full_model)   # adjr, cp, aic per size
best$metrics

library(leaps)
fit <- regsubsets(Monthly_Salary ~ ., data = exec_sal.df[, -1],  # drop the id column
                  nv = 10)                                        # nv = max model size
s <- summary(fit)
cbind(s$rsq, s$adjr2, s$cp, s$bic)                                # one row per size` },
    { t: 'Be cautious with the result', s: 'Many tests, one answer',
      body: T`<p>A selection procedure runs dozens of t-tests. At $\alpha = 0.05$ each one has a 5% chance of keeping a useless predictor by luck (a Type I error, see [[alpha]]), and those chances add up. Different procedures or cut-offs can also disagree. So use the result as a well-chosen starting point: check it makes subject-matter sense, then add interactions and curvature, then run the diagnostics.</p>`,
      decide: T`Stepwise is fast and gives one answer but can miss the best model. Best subsets shows near-ties side by side but gets expensive as $p$ grows ($2^p$ models).` },
  ],
  example: { t: 'Executive salary (L04)', steps: [
    T`Stepwise (p_enter 0.1, p_remove 0.3), backward (p_val 0.2) and forward (p_val 0.2) all land on the same five predictors: experience, bonus eligibility, employees supervised, education, corporate assets.`,
    T`$\hat Y = 9.9619 + 0.0273X_{exper} + 0.2247X_{bonus} + 0.00052X_{emp} + 0.0291X_{edu} + 0.0120X_{assets}$, with $R^2_{adj}=0.9164$, $S_e = 0.0715$.`,
    T`Best subsets agrees: at $p=5$, $C_p=3.6$ (below $p+1=6$) and AIC is lowest; $p=6$ gains only 0.0006 in $R^2_{adj}$.`,
    T`Next: check [[lin-interact|interactions]] among the five and a [[lin-higher|squared experience term]].`] },
  check: [
    { q: T`What's the one difference between stepwise and forward selection?`, a: T`Stepwise re-checks predictors already in the model after each addition and can remove them; forward never removes anything once it's in.` },
    { q: T`Why can't plain $R^2$ pick the model size?`, a: T`It never decreases when you add a predictor, so it always picks the biggest model. $R^2_{adj}$, $C_p$, AIC and BIC all charge a price per parameter.` },
  ],
  practice: [T`L04 In-class 1–4 (credit balance): stepwise, backward, forward, then regsubsets.`, T`L04 In-class 6 (clerical hours): stepwise with p_enter = p_remove = 0.05, then all-possible-regressions.`] },

'lin-interact': { title: 'Add interaction terms', lec: ['L02', 'L04'], tools: ['lm(y ~ x1*x2)', '(…)^2', 'anova()'],
  q: T`Does the effect of one predictor depend on the level of another?`,
  breath: T`An [[additive]] gives each predictor one fixed slope, whatever the others are doing. Often that's unrealistic: an extra production line adds little if no workers are there to run it. When the slope of $X_1$ changes with $X_2$ (a synergy effect), add the product $X_1X_2$ as an extra term. Test it with a [[t-test]], and follow the [[hierarchy|hierarchical principle]]: keep both main effects whenever the interaction stays.`,
  branches: [
    { t: 'Write the interaction model', s: 'A slope that depends on another variable',
      body: T`<p>Add one new term, the product of the two predictors, with its own coefficient $\beta_3$. The trick to understanding it is to rearrange: collect everything multiplied by $X_1$.</p>`,
      f: T`$$Y=\beta_0+\beta_1X_1+\beta_2X_2+\beta_3X_1X_2+\varepsilon=\beta_0+(\beta_1+\beta_3X_2)X_1+\beta_2X_2+\varepsilon$$`,
      sym: [[T`$X_1X_2$`, 'the interaction term: the two predictors multiplied together, row by row'], [T`$\beta_3$`, T`how much the slope of $X_1$ changes for each one-unit rise in $X_2$`], [T`$\beta_1+\beta_3X_2$`, T`the slope of $X_1$ at a given value of $X_2$`], [T`$\beta_1$`, T`the slope of $X_1$ only when $X_2=0$`]],
      after: T`<p>So the slope of $X_1$ is no longer a single number: it's $\beta_1+\beta_3X_2$, and it changes as $X_2$ changes. If you draw $Y$ against $X_1$ for a few fixed values of $X_2$, you get lines with different slopes instead of parallel lines. If $\beta_3=0$ the extra term vanishes and you're back to the additive model. That's exactly what the test in step B checks.</p>`,
      fig: 'clock-int' },
    { t: 'Fit and test the interaction', s: 't-test on β₃',
      body: T`<p>Fit the model with the product term and read its t-test like any other coefficient. The null hypothesis "$\beta_3 = 0$" means the effect of each predictor does not depend on the other.</p>`,
      f: T`$$H_0:\beta_3=0\ \text{(no interaction)}\qquad H_A:\beta_3\neq0$$`,
      after: T`<p>In R, <code>x1*x2</code> is shorthand for "both main effects plus their product", and <code>x1:x2</code> is the product alone.</p>`,
      code: T`inter <- lm(sale ~ tv + radio + tv:radio,   # explicit main effects + product
            data = Advertising)
# same model, shorter:  lm(sale ~ tv * radio, data = Advertising)
# all two-way terms:    lm(y ~ (x1 + x2 + x3)^2, data = df)
summary(inter)$coef` },
    { t: 'Interpret a changing slope', s: 'Plug in the other variable',
      body: T`<p>Advertising: $\widehat{\text{Sales}}=6.750+0.0191X_{tv}+0.0289X_{radio}+0.0011X_{tv}X_{radio}$. Rearranged, the slope for TV is $0.0191+0.0011X_{radio}$ thousand units per \$1,000. With no radio spend, another \$1,000 of TV adds about 19 units. With \$20,000 of radio ($X_{radio}=20$), it adds about $19+1.1(20)=41$ units. The more radio, the more each TV dollar is worth, and by the same rearrangement the more TV, the more each radio dollar is worth.</p>`,
      decide: T`Never interpret $\beta_1$ alone once $X_1X_2$ is in the model: it's only the slope at $X_2=0$. State the slope as a function of the other variable, or evaluate it at a few sensible values.` },
    { t: 'Keep the main effects', s: 'The hierarchical principle',
      body: T`<p>Sometimes the interaction is significant but one of its main effects isn't. Keep the main effect anyway. Two reasons: the product $X_1X_2$ is strongly correlated with $X_1$ and $X_2$, so their individual p-values are unreliable when it's present; and removing $X_1$ forces the slope of $X_1$ to be exactly zero when $X_2 = 0$, which is an assumption you usually have no reason to make.</p>` },
    { t: 'Screen all two-way interactions', s: 'After selection (L04)',
      body: T`<p>Once selection has given you a set of main effects, put in every two-way interaction with <code>(…)^2</code>, keep those that are significant, and refit. Then check the trimmed model against the all-interactions model with a [[partial-f|partial F]]: a large p-value confirms the interactions you dropped weren't needed as a group.</p>`,
      code: T`all2 <- lm(Monthly_Salary ~ (Yrs_Exper + Yrs_Edu + Bonus_Elig + No_Emp_Super + Cor_Assets)^2,
           data = exec_sal.df)
keep <- lm(Monthly_Salary ~ Yrs_Exper + Yrs_Edu + Bonus_Elig + No_Emp_Super + Cor_Assets +
             Bonus_Elig:No_Emp_Super + Bonus_Elig:Cor_Assets, data = exec_sal.df)
anova(keep, all2)   # large p: the dropped interactions weren't needed` },
  ],
  example: { t: 'Advertising: TV × radio (L02)', steps: [
    T`$T_{obs}=0.001086/0.0000524=20.73$, $p\approx0$: the interaction stays.`,
    T`$R^2_{adj}$ rises from 0.896 (additive) to 0.967, and $S_e$ falls from 1.68 to 0.94.`,
    T`In marketing terms this is synergy: radio spending makes TV spending more effective, and vice versa.`] },
  check: [
    { q: T`Factory model: $\hat Y=1.2+3.4X_{lines}+0.22X_{workers}+1.4X_{lines}X_{workers}$. What does one extra production line add with 10 workers?`, a: T`$3.4+1.4(10)=17.4$ units. The more workers, the more each line adds.` },
    { q: T`An interaction has p = 0.001 but $X_1$ alone has p = 0.4. Drop $X_1$?`, a: T`No. The hierarchical principle says keep both main effects whenever their interaction stays.` },
  ],
  practice: [T`L02 In-class 1(d–g) (arsenic wells): longitude × depth, then latitude × depth.`, T`L02 In-class 2 (sales districts): best additive vs best interaction model.`, T`L04 In-class 1(c, d) and 5 (credit).`] },

'lin-categorical': { title: 'Bring in categorical predictors', lec: ['L03'], tools: ['factor()', 'ifelse()', 'relevel()'],
  q: T`How do categories enter a regression, and how do I read their coefficients?`,
  breath: T`A category has no units, so it can't have a slope. Instead, a category with $k$ levels becomes $k-1$ [[dummy|0/1 dummy variables]], and the left-out level is the [[baseline]]. Each dummy's coefficient is then a difference in mean $Y$ between that level and the baseline. Cross a dummy with a quantitative $X$ and each group also gets its own slope.`,
  branches: [
    { t: 'Two levels: one dummy', s: 'Male / female, student / not',
      body: T`<p>Make one variable that is 1 for one level and 0 for the other. Plug each value into the model and it splits into two group means: when the dummy is 0 you get $\beta_0$, when it's 1 you get $\beta_0+\beta_1$. So $\beta_0$ is the baseline group's mean and $\beta_1$ is how much the other group's mean differs from it.</p>`,
      f: T`$$\text{Balance}_i=\beta_0+\beta_1X_{female,i}+\varepsilon_i=\begin{cases}\beta_0+\beta_1 & \text{female}\\ \beta_0 & \text{male (baseline)}\end{cases}$$`,
      sym: [[T`$X_{female,i}$`, T`1 if person $i$ is female, 0 if male`], [T`$\beta_0$`, 'mean balance for males (the baseline)'], [T`$\beta_1$`, 'female mean minus male mean']],
      after: T`<p>Credit data: $\hat\beta_0=509.80$, so males average \$509.80; $\hat\beta_1=19.73$, so females average \$19.73 more, \$529.53. The t-test on $\beta_1$ asks whether that difference is real: $p=0.67$, so it isn't distinguishable from zero.</p>`,
      code: T`credit.df$gen_type <- ifelse(credit.df$Gender == " Male", 0, 1)  # note the leading space in the data
lm(Balance ~ gen_type, data = credit.df)
# or let R build the dummy:
lm(Balance ~ Gender, data = credit.df)       # text column -> factor automatically` },
    { t: 'Three or more levels', s: 'k − 1 dummies, one baseline',
      body: T`<p>Rank has three levels (Assistant, Associate, Full). Make two dummies, one for Associate and one for Full. An Assistant professor has both dummies at 0, so Assistant is the baseline. You never make a dummy for the baseline: it would be fully predictable from the other two, and R couldn't estimate it.</p>`,
      f: T`$$\widehat{\text{Salary}}=42.0+10.571X_{Assoc}+14.875X_{Full}$$`,
      sym: [[T`$X_{Assoc}$`, '1 if Associate professor, else 0'], [T`$X_{Full}$`, '1 if Full professor, else 0'], [T`$42.0$`, T`mean salary for Assistant professors (\$1000s)`], [T`$10.571$, $14.875$`, 'how much higher Associate and Full means are than Assistant']],
      after: T`<p>Reading off the group means: Assistant 42.0, Associate 52.571, Full 56.875 (\$1000s). With rank and department in the same model, each dummy is a difference from the baseline level of its <i>own</i> variable, holding the other variable fixed.</p>`,
      code: T`lm(salary ~ factor(rank),          # factor() stops R treating 1,2,3 as numbers
   data = salary.df)
lm(salary ~ factor(rank) + factor(dept), data = salary.df)
# change the baseline:
salary.df$rank <- relevel(factor(salary.df$rank), ref = "3")`,
      heads: T`L03 describes $\hat\beta_2=15.19$ as "Full vs Associate" and $\hat\beta_4=13.35$ as "Business vs Biology". Both are differences from the baseline: Full vs <b>Assistant</b>, and Business vs <b>Family Studies</b>.` },
    { t: 'Dummy × quantitative interaction', s: 'Different slopes per group',
      body: T`<p>Put a dummy in with a quantitative predictor and the dummy only moves the intercept: two parallel lines, same slope, one shifted up. That forces income to have the same effect on balance for students and non-students. Add the product $X_{Income}\times X_{Student}$ and the students' line can also have its own slope.</p>`,
      f: T`$$\widehat{\text{Balance}}=\begin{cases}(200.62+476.68)+(6.218-1.999)\,\text{Income}=677.30+4.219\,\text{Income} & \text{student}\\ 200.62+6.218\,\text{Income} & \text{non-student}\end{cases}$$`,
      sym: [[T`$200.62$, $6.218$`, 'intercept and slope for non-students (the baseline)'], [T`$476.68$`, 'how much higher the students\' intercept is'], [T`$-1.999$`, 'how much flatter the students\' slope is (the interaction coefficient)']],
      fig: 'credit-student',
      code: T`lm(Balance ~ Income * factor(Student),   # main effects + Income:Student
   data = credit.df)`,
      heads: T`The notes write the student intercept as 667.29 in one place; it's 200.62 + 476.68 = 677.30. Note too that this interaction's p-value is 0.25, so with these data the parallel-lines model is adequate; the example is there to show the mechanics.` },
  ],
  check: [
    { q: T`A colour variable has 5 levels. How many dummies, and what does the intercept represent?`, a: T`Four dummies. The intercept is the mean Y for the baseline colour (with any quantitative predictors at 0).` },
    { q: T`Why are the student and non-student lines parallel in the additive model?`, a: T`The dummy only adds $\beta_2$ to the intercept; both groups share the income slope $\beta_1$. Parallel lines are an assumption of that model.` },
  ],
  practice: [T`L03 Practice 1 (credit by marital status).`, T`L03 Practice 2 (salary by department).`, T`L03 Practice 3 (best credit model).`] },

'lin-higher': { title: 'Add higher-order terms', lec: ['L03', 'L04'], tools: ['I(x^2)', 'poly(x, k, raw = TRUE)'],
  q: T`Is the relationship curved, and how many powers does it need?`,
  breath: T`A straight line can't follow a relationship that rises then levels off. If a scatterplot or a [[residual-plot|residual plot]] bends, add $X^2$ (and maybe $X^3$) as extra predictors. These are still "linear" models, because the $\beta$s enter as plain multipliers; it's the predictor that's curved. Test the highest power with a [[t-test]], compare fits with [[r2adj]] and [[rse]], and never read the curve outside the range of the data.`,
  branches: [
    { t: 'The quadratic model', s: 'One bend',
      body: T`<p>Adding $X^2$ lets the fitted line bend once, into part of a U or an upside-down U. The sign of the $X^2$ coefficient tells you which way.</p>`,
      f: T`$$Y=\beta_0+\beta_1X+\beta_2X^2+\varepsilon$$`,
      sym: [[T`$\beta_2$`, T`curvature: positive opens upward (U), negative opens downward (∩)`], [T`$\beta_1$`, T`no longer "the slope": the slope now changes along the curve ($\beta_1+2\beta_2X$), so $\beta_1$ alone is rarely meaningful`], [T`$\beta_0$`, T`predicted $Y$ at $X=0$, meaningful only if 0 is within the data`]],
      after: T`<p>Read a quadratic by its shape and by predictions at sensible X values, not by its individual coefficients.</p>` },
    { t: 'Fit increasing powers and compare', s: 'Linear → quadratic → cubic',
      fig: 'aero-poly',
      body: T`<p>Fit the straight line, then add $X^2$, then $X^3$, and stop when the newest power stops paying for itself. In the aerobic data, SSE falls from 3,528,599 (linear) to 2,743,611 (quadratic) to 2,174,373 (cubic). The cubic has the best $R^2_{adj}$ (0.84) and the lowest $S_e$; a quartic term reduces SSE only slightly more.</p>`,
      code: T`aero_quad  <- lm(IGG ~ MAXOXY + I(MAXOXY^2), data = aero.df)  # I() = "do this arithmetic"
aero_cubic <- lm(IGG ~ MAXOXY + I(MAXOXY^2) + I(MAXOXY^3), data = aero.df)
# shorthand for many powers:
lm(IGG ~ poly(MAXOXY, 3, raw = TRUE), data = aero.df)  # raw = TRUE keeps ordinary powers`,
      decide: T`Keep adding powers only while the new top term is significant and $R^2_{adj}$ / $S_e$ improve. Keep all lower powers under the [[hierarchy|hierarchical principle]].` },
    { t: 'Spot curvature on a selected model', s: 'ggpairs, then test (L04)',
      body: T`<p>After selection, look at <code>ggpairs()</code> with loess smoothers (a smoother is a flexible curve that follows the data's local average). If the smoother for one predictor bends clearly, try its square. For executive salary, adding $X_{exper}^2$ raised $R^2_{adj}$ from 0.9164 to 0.9355, with every term significant.</p>` },
  ],
  check: [
    { q: T`$\hat Y = 1270 - 18.1X + 0.45X^2$. Concave up or down?`, a: T`Up: $\hat\beta_2=0.45>0$.` },
    { q: T`Why wrap powers in <code>I()</code>?`, a: T`Inside a formula, <code>^</code> means "crossing" (as in <code>(a+b)^2</code>). <code>I(x^2)</code> tells R to square the number instead.` },
  ],
  practice: [T`L03 Practice 4 (product quality vs pressure).`, T`L04 In-class 5, step 3 (credit, higher-order terms).`] },

'lin-fit-quality': { title: 'Compare fit: R²adj and Sₑ', lec: ['L01', 'L04'], tools: ['summary()$adj.r.squared', 'sigma()'],
  q: T`Of the models that pass the tests, which fits best without wasting parameters?`,
  breath: T`The tests tell you whether terms belong. These two numbers tell you how good the resulting model is, and let you compare candidates. [[r2]] says what share of the variation the model explains but always rises with more terms. [[r2adj|Adjusted R²]] charges for each parameter, and the [[rse|residual standard error]] $S_e$ gives a typical prediction error in Y's own units. Prefer higher $R^2_{adj}$ and lower $S_e$.`,
  branches: [
    { t: 'R² and adjusted R²', s: 'Share of variation explained',
      body: T`<p>[[r2|$R^2$]] is the explained part of the variation divided by the total: 0.90 means the model accounts for 90% of the variation in $Y$. Its weakness is that adding any predictor, even pure noise, can't make SSE go up, so $R^2$ can't go down. Comparing models of different sizes with $R^2$ always favours the bigger one.</p><p>[[r2adj|Adjusted $R^2$]] fixes this by dividing SSE and SST by their degrees of freedom. Each new predictor costs one degree of freedom, so $R^2_{adj}$ only rises if the predictor lowers SSE by more than that cost.</p>`,
      f: T`$$R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST}\qquad R^2_{adj}=1-\frac{SSE/(n-p-1)}{SST/(n-1)}$$`,
      sym: [[T`$SSR$, $SSE$, $SST$`, 'explained, unexplained and total sums of squares'], [T`$n-p-1$`, 'residual degrees of freedom'], [T`$n-1$`, 'total degrees of freedom']],
      after: T`<p>$R^2_{adj}$ can fall when you add a weak term, and it can even be negative for a useless model (credit vs gender: −0.002).</p>` },
    { t: 'Residual standard error', s: 'Typical miss, in Y\'s units',
      body: T`<p>$S_e$ is roughly the size of a typical residual. It's in the same units as $Y$, which makes it easy to judge: in the reduced Advertising model $S_e=1.68$, so predictions typically miss actual sales by about 1,680 units. Smaller is better.</p>`,
      f: T`$$S_e=\sqrt{MSE}=\sqrt{\frac{SSE}{n-p-1}}$$`,
      sym: [[T`$MSE$`, T`[[mse|mean squared error]]: SSE per residual degree of freedom, the estimate of the error variance $\sigma^2$`]],
      code: T`summary(model)$r.squared       # R^2
summary(model)$adj.r.squared   # adjusted R^2
sigma(model)                   # S_e (residual standard error)` },
    { t: 'Compare candidates in a table', s: 'Line the models up',
      body: T`<p>Put each model that survived its tests in one row. Here plain $R^2$ is identical for the first two (newspaper added nothing), while $R^2_{adj}$ and $S_e$ both prefer the smaller model, and the interaction model is clearly best.</p><table class="t"><thead><tr><th>Advertising model</th><th class="n">R²</th><th class="n">R²adj</th><th class="n">Sₑ</th></tr></thead><tbody><tr><td>tv + radio + newspaper</td><td class="n">0.8972</td><td class="n">0.8956</td><td class="n">1.686</td></tr><tr><td>tv + radio</td><td class="n">0.8972</td><td class="n">0.8962</td><td class="n">1.681</td></tr><tr><td>tv × radio</td><td class="n">0.9678</td><td class="n">0.9673</td><td class="n">0.944</td></tr></tbody></table>`,
      decide: T`Use $R^2_{adj}$ and $S_e$ to choose between models that already passed the tests. For many-predictor searches, the [[cp]], [[aic]] and [[bic]] criteria from [[lin-select|model selection]] do the same job.` },
  ],
  check: [
    { q: T`Adding a predictor raised $R^2$ from 0.8972 to 0.8972 and lowered $R^2_{adj}$. What happened?`, a: T`The predictor reduced SSE by almost nothing, but cost a degree of freedom, so the per-df error got worse. It should go.` },
  ],
  practice: [T`L01 Practice 5(a, b) (condos), L01 Practice 6 Step 4 (canola).`] },

'lin-assumptions': { title: 'Check the assumptions', lec: ['L05'], tools: ['plot(model, which = 1:5)', 'bptest()', 'shapiro.test()', 'vif()', 'cooks.distance()'],
  q: T`Are the conditions behind the tests and intervals actually met?`,
  breath: T`Every p-value and interval so far assumed four things about the errors $\varepsilon$: the model's form is right (linearity), they're independent, they have the same spread everywhere (equal variance), and they're Normal. Two more checks look at the predictors and at individual points. You can't see the errors directly, so you check the residuals, which are their estimates. If a check fails, go to [[lin-remedy|Stage 11]] (or back to [[lin-higher|Stage 8]] for curvature), refit, and check again.`,
  branches: [
    { t: 'Linearity', s: 'Residuals vs fitted values',
      body: T`<p>If the model's form is right, whatever it misses should be pure noise, so the residuals should show no pattern. Plot residuals $e_i$ against fitted values $\hat y_i$ (with many predictors, $\hat y$ summarises them all in one axis). A shapeless band around zero is good. An arch or U means the model is systematically too high in some places and too low in others: the true [[linearity|relationship]] bends and your model doesn't.</p><p>The first chart shows the three patterns you'll meet, on made-up data. The second shows real residuals from two Advertising models.</p>`,
      fig: ['resid-gallery', 'ad-resid'],
      code: T`ggplot(model, aes(x = .fitted, y = .resid)) +   # model columns: fitted, residual
  geom_point() +
  geom_smooth() +                                # trend line through the residuals
  geom_hline(yintercept = 0, linetype = "dashed")
plot(model, which = 1)                           # base R version`,
      decide: T`Pattern → add [[higher-order]] terms or transform an X ($\log X$, $\sqrt X$, $X^2$), then re-check.` },
    { t: 'Independence', s: 'No pattern over time, space or group',
      body: T`<p>Each error should carry no information about the next. This fails most often when data are collected over time (today's error resembles yesterday's), across space (neighbouring wells resemble each other) or in clusters (students in the same class). Plot residuals in the order the data were collected, or by location or group, and look for runs or trends. There's no test for this in L05; it's mostly a matter of how the data were gathered. Advertising's 200 markets are separate, so independence is reasonable by design.</p>` },
    { t: 'Equal variance', s: 'Scale-location plot + Breusch-Pagan',
      body: T`<p>The model reports one $S_e$ for all predictions, which only makes sense if the spread of the errors is the same everywhere ([[homoscedasticity]]). If the residuals fan out as $\hat y$ grows, predictions at the high end are much less precise than $S_e$ claims, and the standard errors behind every test are off.</p><p>Two views help. The [[scale-location|scale-location plot]] shows the size of each residual against $\hat y$; a rising trend line means spreading. The [[bp-test|Breusch-Pagan test]] makes it formal: it regresses the squared residuals on the predictors and asks whether the predictors can predict how big the errors are. If they can, the variance isn't constant.</p>`,
      f: T`$$H_0:\text{constant variance}\qquad \chi^2_{BP}=n\,R^2_{aux}\sim\chi^2_{k}$$`,
      sym: [[T`$n$`, 'number of observations'], [T`$R^2_{aux}$`, T`$R^2$ from regressing $e_i^2$ on the model's predictors`], [T`$k$`, 'number of predictor terms in that regression'], [T`$\chi^2_k$`, 'chi-squared distribution with k degrees of freedom']],
      code: T`plot(model, which = 3)      # scale-location: sqrt(|std. residuals|) vs fitted
library(lmtest)
bptest(model)               # studentized Breusch-Pagan: n * R^2 of e^2 on the Xs`,
      heads: T`L05 writes $H_A$ the same as $H_0$; $H_A$ is "variance is <b>not</b> constant". The second bptest result quoted (52 × 0.99) belongs to a different dataset with n = 52; for the cubic advertising model, $\chi^2_{BP}=200\times0.1147=22.93$ on 5 df, $p=0.00035$.` },
    { t: 'Normality', s: 'Histogram, Q-Q plot, Shapiro-Wilk',
      body: T`<p>The t and F tests assume the errors follow a Normal distribution. A histogram of residuals should look roughly bell-shaped, but small samples make histograms hard to judge, so a [[qq-plot|Q-Q plot]] is better: it lines each residual up against where it would be if the residuals were perfectly Normal. On the line means Normal; a curved bow means skew; dots peeling away at both ends mean heavier tails (more extreme residuals) than Normal. The [[shapiro|Shapiro-Wilk test]] puts a p-value on it, with $H_0$: the residuals are Normal.</p>`,
      fig: 'qq-cubic',
      code: T`ggplot(df, aes(sample = residuals(model))) +
  stat_qq() + stat_qq_line()       # points vs the Normal reference line
shapiro.test(residuals(model))     # small p -> not Normal` },
    { t: 'Multicollinearity', s: 'Variance inflation factors',
      body: T`<p>When two predictors carry overlapping information (credit limit and credit rating move almost in lockstep), the model can't tell which one deserves the credit. Fit it on a slightly different sample and the credit can swing from one to the other, so their coefficients become unstable and their standard errors balloon. That makes p-values unreliable, even though predictions can still be fine.</p><p>[[vif|VIF]] measures this for each predictor: regress $X_j$ on all the other predictors and see how well they predict it.</p>`,
      f: T`$$VIF_j=\frac{1}{1-R^2_j}$$`,
      sym: [[T`$R^2_j$`, T`$R^2$ from regressing $X_j$ on all the other predictors: how much of $X_j$ is already explained by them`], [T`$VIF_j$`, T`the factor by which the variance of $\hat\beta_j$ is inflated compared with uncorrelated predictors`]],
      fig: 'vif-curve',
      code: T`library(car)
vif(lm(sale ~ tv + radio, data = Advertising))      # 1.003 each: no problem
library(mctest)
imcdiag(model, method = "VIF")                     # same, with a verdict column`,
      decide: T`VIF ≈ 1 none; 1–5 moderate; above 5 (or 10) serious. Fix by dropping one of the pair or combining them (e.g. average of standardised Limit and Rating). Check main effects only: $X$ with $X^2$, or with $X_1X_2$, is always correlated and can be ignored.` },
    { t: 'Outliers and influence', s: 'Leverage, Cook\'s distance',
      body: T`<p>Three different ideas. An [[outlier]] has a $Y$ value far from the pattern: a big residual. A high-[[leverage]] point has unusual $X$ values: it sits far out along the horizontal axis, where it can act like a lever on the fitted line. A point is <b>influential</b> if removing it changes the fit noticeably; that usually takes both a big residual and high leverage. [[cooks|Cook's distance]] measures influence directly: how much all the fitted values move when that one point is left out.</p>`,
      code: T`plot(model, which = 4)                 # Cook's distance per observation
plot(model, which = 5)                 # residuals vs leverage, with Cook's contours
Advertising[cooks.distance(model) > 0.5, ]   # rows worth a look
lev <- hatvalues(model)
p <- length(coef(model)); n <- nrow(Advertising)
lev[lev > 2 * p / n]                   # high-leverage cases`,
      decide: T`Investigate, don't auto-delete. Remove a point only if it's an error (typo, broken measurement); otherwise report results with and without it.` },
  ],
  example: { t: 'Advertising, interaction model (L05)', steps: [
    T`Residuals vs fitted for <code>tv × radio</code> show an arch: curvature left in TV (see the second chart in step A).`,
    T`Adding $X_{tv}^2$ and $X_{tv}^3$ flattens it; $R^2_{adj}=0.9907$, $S_e=0.503$.`,
    T`Breusch-Pagan on the cubic model: $\chi^2=22.93$, $p=0.00035$, so variance is still not constant. A degree-11 polynomial in TV passes BP ($p=0.31$) and Shapiro-Wilk ($p=0.31$), though so many powers are hard to justify.`,
    T`Observation 131 has a large Cook's distance and deserves a look.`] },
  check: [
    { q: T`A residual plot shows no curve, but the band widens to the right. Which assumption fails, and which test confirms it?`, a: T`Equal variance (heteroscedasticity). Breusch-Pagan: <code>bptest(model)</code>.` },
    { q: T`VIF for $X$ and $X^2$ is 40. Problem?`, a: T`No. Powers and products of a variable are naturally correlated with it; centring changes VIF but not the fit or the top term's p-value.` },
  ],
  practice: [T`L05 In-class 1–3, 6 (clerical hours, model Y ~ X2 + I(X2^2) + X4 + X5).`, T`L05 In-class 4–5 (credit VIF).`, T`L05 In-class 7 (executive salary).`] },

'lin-remedy': { title: 'Fix what failed: transformations', lec: ['L06'], tools: ['log()', 'sqrt()', 'MASS::boxcox()', 'car::invResPlot()'],
  q: T`Which transformation of Y stabilises the variance (and usually fixes normality too)?`,
  breath: T`Unequal variance and non-Normal residuals usually come together, and usually from the same cause: large values of $Y$ vary much more than small ones. Re-expressing $Y$ on a scale that squeezes big values more than small ones (log, square root) evens out the spread. [[box-cox|Box-Cox]] searches a whole family of such powers $Y^\lambda$ and lets the data pick $\lambda$; an [[inv-resp|inverse response plot]] gives a second opinion. Refit on the transformed $Y$, then re-run the [[lin-assumptions|checks]].`,
  branches: [
    { t: 'Try a simple transformation', s: 'log Y, √Y',
      body: T`<p>Taking $\log Y$ turns multiplication into addition: values of 10, 100 and 1,000 become 2.3, 4.6 and 6.9, evenly spaced. So if the spread of $Y$ grows in proportion to its size, the log makes the spread constant. $\sqrt Y$ is a milder squeeze (often used for counts, sometimes as $\sqrt{Y+1/6}$). Both need $Y>0$ (or $\ge 0$ for the root).</p>` },
    { t: 'Let Box-Cox choose λ', s: 'MASS::boxcox()',
      body: T`<p>Rather than guess, Box-Cox tries a range of powers. Each $\lambda$ defines one transformation of $Y$; for each, R fits the model and computes how likely the data are under it (the log-likelihood). The $\lambda$ with the highest likelihood is $\hat\lambda$, and the plot also draws a 95% confidence interval around it.</p>`,
      f: T`$$Y^{(\lambda)}=\begin{cases}\dfrac{Y^\lambda-1}{\lambda} & \lambda\neq0\\[4pt] \ln Y & \lambda=0\end{cases}$$`,
      sym: [[T`$\lambda$`, 'the power, chosen from the data'], [T`$Y^{(\lambda)}$`, 'the transformed response the model is refit on'], [T`$(Y^\lambda-1)/\lambda$`, 'a rescaled power: it behaves like Y^λ but joins up smoothly with ln Y as λ approaches 0']],
      after: T`<p>Common values and what they mean:</p><table class="t"><thead><tr><th class="n">λ</th><th>Equivalent to</th></tr></thead><tbody><tr><td class="n">2</td><td>$Y^2$</td></tr><tr><td class="n">1</td><td>no change</td></tr><tr><td class="n">0.5</td><td>$\sqrt Y$</td></tr><tr><td class="n">0</td><td>$\ln Y$</td></tr><tr><td class="n">−0.5</td><td>$1/\sqrt Y$</td></tr><tr><td class="n">−1</td><td>$1/Y$</td></tr></tbody></table>`,
      fig: 'boxcox',
      code: T`library(MASS)
bc <- boxcox(model,                          # an lm fit with Y > 0
             lambda = seq(-2, 2, 0.01))      # grid of lambdas to try
best_lambda <- bc$x[which.max(bc$y)]          # lambda with the highest log-likelihood
best_lambda
bc_model <- lm(((nassets^0.2 - 1) / 0.2) ~ stfees, data = University)  # refit on Y^(lambda)`,
      decide: T`Round $\hat\lambda$ to a simple value inside the 95% interval on the plot (0.19 → 0.2; 0.30 → 1/3), refit, then re-run Breusch-Pagan and Shapiro-Wilk.`,
      heads: T`L06 writes the $\lambda=0$ case as "1" in one formula; it is $\ln Y$, as the table above says.` },
    { t: 'Inverse response plot', s: 'A second opinion on λ',
      body: T`<p>Plot the fitted values $\hat y$ against the observed $y$. If $Y$ needs transforming, this plot curves. <code>car::invResPlot()</code> tries fitting $\hat y$ against $y^\lambda$ for several $\lambda$ and reports the one that straightens it best, along with the standard choices $-1$, $0$ and $1$. It usually lands close to Box-Cox; if both point to the same simple value, use it.</p>`,
      code: T`library(car)
invResPlot(model)     # prints lambda and RSS for -1, 0, 1 and the optimum` },
    { t: 'When you can\'t transform', s: 'Other remedies',
      body: T`<p>Box-Cox needs $Y>0$, so data with many zeros (credit card balances) can't use it. L05–L06 name [[wls|weighted least squares]] as an alternative when you know how the variance changes: each point is weighted by how precise it is, so noisy points count less. Beyond that, other estimation methods exist but aren't covered here.</p>` },
  ],
  example: { t: 'University net assets (L06)', steps: [
    T`$\text{nassets} \sim \text{stfees}$: Breusch-Pagan $\chi^2=9.82$, $p=0.0017$; Shapiro-Wilk rejects normality.`,
    T`Box-Cox gives $\hat\lambda=0.19\approx0.2$. Refit on $(Y^{0.2}-1)/0.2$.`,
    T`Now BP $p=0.68$ and Shapiro-Wilk $p=0.06$: both assumptions are acceptable. The log model fixes variance (BP $p=0.40$) but not normality (SW $p=0.0004$).`] },
  check: [
    { q: T`Box-Cox returns $\hat\lambda=0.47$. What would you fit?`, a: T`$\lambda=0.5$, i.e. $\sqrt Y$ (or $(Y^{0.5}-1)/0.5$), provided 0.5 is inside the 95% interval. Then re-check the assumptions.` },
    { q: T`After transforming Y, what changes about interpretation?`, a: T`Coefficients and predictions are now on the transformed scale. To report a prediction in Y's units you must back-transform it.` },
  ],
  practice: [T`L06 In-class 1 (cleaning crews): residual analysis, BP, inverse plot, Box-Cox, refit, predict for 14 crews.`] },

'lin-predict': { title: 'Interpret and predict', lec: ['L01'], tools: ['predict()', 'interval = "prediction"', 'interval = "confidence"'],
  q: T`What does the final model predict, and how sure is it?`,
  breath: T`Plug new X values into the fitted model to get a point prediction $\hat y$. Then decide what you need a range for. For <b>one new case</b> (this market, this condo) use a [[pi|prediction interval]]; for the <b>average of all cases like it</b> use a [[ci-mean|confidence interval for the mean]]. The first is always wider. And only predict inside the range of X values the model was built on.`,
  branches: [
    { t: 'One new case: prediction interval', s: 'Where will this single Y land?',
      body: T`<p>Put the new X values in a one-row data frame with exactly the same column names as the original data, and ask <code>predict()</code> for a prediction interval. The interval accounts for two sources of uncertainty: where the true regression line is, and how far a single observation scatters around it.</p>`,
      code: T`final <- lm(sale ~ tv + radio, data = Advertising)
newdata <- data.frame(tv = 200,          # one row, same column names as the data
                      radio = 20)
predict(final, newdata,
        interval = "prediction",         # range for a single new market
        level = 0.95)`,
      after: T`<p>Fit 15.83; 95% PI 12.50 to 19.16 (thousand units). Reading: a single market that spends \$200,000 on TV and \$20,000 on radio will, with 95% confidence, sell between about 12,500 and 19,200 units.</p>` },
    { t: 'The average case: confidence interval', s: 'Where is the mean Y?',
      body: T`<p>Same call, different interval type. Now the question is about the average sales of <i>all</i> markets with these budgets, which only carries uncertainty about where the regression line sits.</p>`,
      code: T`predict(final, newdata,
        interval = "confidence",         # range for the mean response
        level = 0.95)`,
      after: T`<p>95% CI 15.55 to 16.11: the <i>average</i> sales of all markets with these budgets lies in this range. Notice it's centred on the same 15.83, but far narrower.</p>`,
      decide: T`"This condo / this crop / this person" → prediction interval. "Typically / on average, condos like this" → confidence interval.`,
      heads: T`L01 prints the PI with the CI's numbers (15.55 to 16.11). The correct PI is 12.50 to 19.16, matching the notes' own sentence about 12,504 to 19,160 units.` },
    { t: 'Why the PI is wider', s: 'Two kinds of uncertainty',
      body: T`<p>A CI for the mean only has to cover the uncertainty in the fitted line, and that shrinks as you collect more data. A single new observation also scatters around the true line by its own error $\varepsilon$, with variance $\sigma^2$ (estimated by [[mse|MSE]]). No amount of data removes that scatter, so even with a huge sample the PI stays roughly $\pm 2S_e$ wide, while the CI keeps narrowing.</p>` },
  ],
  check: [
    { q: T`"Typically, condos with 950 sq ft, 2 floors and 2 baths list for…" Which interval?`, a: T`Confidence interval for the mean (L01 Practice 5d).` },
  ],
  practice: [T`L01 Practice 5(c, d) (condos), Practice 6 Steps 5–6 (canola).`, T`L02 In-class 1(e, f) (arsenic: mean vs single well).`, T`L04 In-class 2(c) and 5 (credit).`] },

/* ======================= LOGISTIC ======================= */
'log-why': { title: 'Recognise a binary response', lec: ['L07'], tools: ['table()', 'ggplot()'],
  q: T`Why can't I just use lm() when Y is 0 or 1?`,
  breath: T`When the outcome is one of two classes (default or not, hired or not) the useful question stops being "what is Y?" and becomes "how likely is Y = 1 for someone with these X values?". So the target becomes a probability, $P(Y=1\mid X)$. A straight line is the wrong shape for that: it breaks every [[lin-assumptions|linear-regression assumption]] and predicts "probabilities" below 0 and above 1. See [[why-not-linear]].`,
  branches: [
    { t: 'Code the response as 0/1', s: 'Pick which outcome is "1"',
      body: T`<p>Choose the outcome you're interested in as $Y=1$ (call it a "success", even when it's bad news like a default) and the other as $Y=0$. Coding it this way has a useful side effect: the average of a 0/1 variable is the proportion of 1s. So the mean of $Y$ for people with given X values is exactly the probability that $Y = 1$ for them: $E(Y)=P(Y=1)=p$. That's what the model will estimate.</p>` },
    { t: 'See the problem', s: 'Straight line vs S-curve',
      body: T`<p>Fit <code>lm()</code> to a 0/1 response and three things go wrong. The residuals can only take two values at each X, so they can't be Normal. Their spread depends on $p$ (largest at $p = 0.5$), so the variance isn't constant. And the straight line keeps going, so it predicts values below 0 and above 1, which can't be probabilities. The chart shows this with L07's desire data.</p>`, fig: 'lin-vs-log',
      code: T`ggplot(desire.df, aes(x = age, y = desire)) +
  geom_point() +
  geom_smooth(method = "glm",                          # logistic fit
              method.args = list(family = "binomial"),
              se = FALSE)` },
    { t: 'Know the four jobs of logistic regression', s: 'Model, estimate, predict, classify',
      body: T`<p>L07 lists four things the method does, and they follow the stages of this line.</p><ol><li><b>Model</b> the probability of the event as a function of X ([[log-model|the logistic model]]).</li><li><b>Estimate</b> that probability for an observation ([[log-fit|fitting]] and [[log-predict|prediction]]).</li><li><b>Predict</b> the effect of the predictors on the outcome ([[log-interpret|odds ratios]] and [[log-wald|the Wald test]]).</li><li><b>Classify</b> observations by comparing $\hat p$ with a cut-off ([[log-predict|classification]]).</li></ol>` },
  ],
  check: [
    { q: T`The desire line is $\hat y = 2.40 - 0.0585\,\text{age}$. What does it "predict" at age 45?`, a: T`$2.40-0.0585(45)=-0.23$: a negative probability, which is impossible.` },
  ] },

'log-model': { title: 'Write the logistic model', lec: ['L07'], tools: ['exp()', 'log()'],
  q: T`What function keeps predictions between 0 and 1, and what scale is it linear on?`,
  breath: T`The [[logistic-fn|logistic function]] turns any number into a probability. Turn that probability into [[odds]], take the log, and you get the [[logit|log-odds]], which is a plain straight-line function of X. That's the whole idea: the model is a straight line on the log-odds scale and an S-curve on the probability scale. The three forms below are the same model written three ways.`,
  branches: [
    { t: 'Probability form', s: 'An S-curve that stays in [0, 1]',
      body: T`<p>Start with the familiar linear part, $\beta_0+\beta_1x$, which can be any number. The logistic function squeezes it into the range 0 to 1: very negative values give probabilities near 0, very positive values give probabilities near 1, and 0 gives exactly 0.5.</p>`,
      f: T`$$p=P(Y=1\mid x)=\frac{e^{\beta_0+\beta_1x}}{1+e^{\beta_0+\beta_1x}}$$`,
      sym: [[T`$p$`, T`probability that $Y=1$ for someone with predictor value $x$`], [T`$e$`, 'the exponential constant, about 2.718'], [T`$\beta_0$`, 'intercept: shifts the curve left or right'], [T`$\beta_1$`, 'slope on the log-odds scale: sets direction and steepness']],
      fig: 'logit-play',
      after: T`<p>$\beta_1>0$: probability rises with x; $\beta_1<0$: it falls. Because the fraction always has a bigger denominator than numerator, the curve never touches 0 or 1.</p>` },
    { t: 'Odds form', s: 'Success compared with failure',
      body: T`<p>[[odds|Odds]] compare the chance of success with the chance of failure. A probability of 0.2 is odds of 0.2/0.8 = 0.25: one success for every four failures. A probability of 0.9 is odds of 9: nine successes per failure. Odds run from 0 to infinity. Dividing the probability form by $1-p$ cancels the denominator and leaves a plain exponential.</p>`,
      f: T`$$\frac{p}{1-p}=e^{\beta_0+\beta_1x}\qquad 0<\frac{p}{1-p}<\infty$$`,
      sym: [[T`$p/(1-p)$`, 'the odds that Y = 1'], [T`$1-p$`, 'the probability that Y = 0']],
      fig: 'p-odds',
      heads: T`L07 calls $p/(1-p)$ the "odds ratio". It's the <b>odds</b>. An odds ratio compares two odds; $e^{\beta_1}$ is one (see [[odds-ratio]]). The notes also write $P(Y=1\mid X)=9$ where they mean 0.9.` },
    { t: 'Log-odds (logit) form', s: 'The straight line hiding inside',
      body: T`<p>Take the natural log of both sides of the odds form and the exponential disappears. What's left is a straight line in $x$. This is the form R estimates, and the form the coefficients are reported on: a one-unit rise in $x$ adds $\beta_1$ to the log-odds.</p>`,
      f: T`$$\ln\!\left(\frac{p}{1-p}\right)=\beta_0+\beta_1x$$`,
      sym: [[T`$\ln(p/(1-p))$`, 'the logit, or log-odds: ranges over all numbers, negative when p < 0.5, positive when p > 0.5']],
      after: T`<p>To get back to a probability, reverse the steps: exponentiate to get odds, then $p=\text{odds}/(1+\text{odds})$.</p>` },
  ],
  check: [
    { q: T`The Chiefs' Super Bowl probability is 1/17. What are the odds?`, a: T`$(1/17)/(16/17)=1/16=0.0625$.` },
    { q: T`If the log-odds is 0, what is p?`, a: T`Odds $=e^0=1$, so $p=0.5$.` },
  ] },

'log-fit': { title: 'Fit with glm()', lec: ['L07'], tools: ['glm(family = "binomial")', 'coef()', 'summary()'],
  q: T`How does R estimate the β's when there's no least-squares formula?`,
  breath: T`There's no SSE to minimise, because each $Y$ is just 0 or 1. Instead logistic regression is fit by [[mle|maximum likelihood]]: for any candidate $\beta_0, \beta_1$, the model gives each person a probability; the likelihood is how probable the actual 0s and 1s are under those probabilities. R searches for the $\hat\beta$s that make it as high as possible. In R that's [[glm]] with <code>family = "binomial"</code>.`,
  branches: [
    { t: 'Fit', s: 'glm() instead of lm()',
      body: T`<p>The call looks like <code>lm()</code> with one extra argument. <code>family = "binomial"</code> tells R the response is 0/1 and to use the logit link. The coefficients come out on the log-odds scale.</p>`,
      code: T`mylogit <- glm(default ~ balance,      # binary response ~ predictor
               data = Default,         # ISLR::Default
               family = "binomial")    # logistic regression
coef(mylogit)                          # beta0-hat, beta1-hat (log-odds scale)`,
      after: T`<p>Default data (10,000 customers): $\hat\beta_0=-10.6513$, $\hat\beta_1=0.005499$.</p>` },
    { t: 'Write the estimated model both ways', s: 'Log-odds and probability',
      body: T`<p>Write the fitted line on the log-odds scale, then the same model as a probability. The log-odds form is what you interpret; the probability form is what you use to predict.</p>`,
      f: T`$$\ln\!\left(\frac{\hat p}{1-\hat p}\right)=-10.6513+0.005499\,\text{balance}\qquad \hat p=\frac{e^{-10.6513+0.005499\,\text{balance}}}{1+e^{-10.6513+0.005499\,\text{balance}}}$$`,
      sym: [[T`$\hat p$`, 'estimated probability of default'], [T`balance`, 'monthly credit card balance in dollars']],
      after: T`<p>At a balance of \$0 the log-odds are −10.65: odds of about 1 in 42,000. Each extra dollar adds 0.0055 to the log-odds.</p>` },
    { t: 'Read summary(): z values, deviance, AIC', s: 'Different labels, same layout',
      body: T`<p>The coefficient table looks like <code>lm()</code>'s, with two differences. The test statistic column is a <b>z value</b>, because the [[wald|Wald test]] uses a Normal distribution rather than $t$. And instead of $R^2$ and an F-test at the bottom, R prints the null and residual [[deviance]] and the [[aic|AIC]], used in [[log-judge|Stage 6]].</p>` },
  ],
  example: { t: 'Desire for more children (L07 data)', steps: [
    T`<code>glm(desire ~ age, family = "binomial", data = desire.df)</code> gives $\hat\beta_0=11.29$ and $\hat\beta_1=-0.349$ (SE 0.124).`,
    T`Negative slope: older women are less likely to report wanting more children.`,
    T`Deviance falls from 33.27 (null) to 19.09 (with age).`] },
  practice: [T`L07 In-class 1(b, c) (Pennsylvania fatalities: alcohol vs age).`, T`L07 In-class 2(b, d) (hiring vs experience).`] },

'log-interpret': { title: 'Interpret: log-odds and odds ratios', lec: ['L07'], tools: ['exp(coef())', 'confint()', 'exp(confint())'],
  q: T`What does a one-unit increase in X do to the odds of Y = 1?`,
  breath: T`$\hat\beta_1$ is the change in log-odds per unit of X, which nobody thinks in. Exponentiate it and you get the [[odds-ratio|odds ratio]] $e^{\hat\beta_1}$: the factor by which the odds are multiplied for each one-unit rise in X. That's the standard way to report a logistic coefficient. It does <b>not</b> give a fixed change in probability; that depends on where you sit on the S-curve.`,
  branches: [
    { t: 'On the log-odds scale', s: 'What the raw coefficient says',
      body: T`<p>Read $\hat\beta_1$ exactly like a linear slope, but on the log-odds scale: each extra \$1 of balance adds 0.0055 to the log-odds of default. Positive means the odds (and so the probability) go up with X; negative means they go down. The sign is easy to read; the size isn't, which is why you exponentiate.</p>` },
    { t: 'As an odds ratio', s: 'Exponentiate the coefficient',
      body: T`<p>Adding $\beta_1$ to the log-odds is the same as multiplying the odds by $e^{\beta_1}$. So compare the odds at $x+1$ with the odds at $x$ and everything else cancels:</p>`,
      f: T`$$\frac{\text{odds}(x+1)}{\text{odds}(x)}=e^{\beta_1}$$`,
      sym: [[T`odds$(x)$`, T`the odds that $Y=1$ at predictor value $x$`], [T`$e^{\beta_1}$`, 'the odds ratio: above 1 the odds grow, below 1 they shrink, exactly 1 means no effect']],
      after: T`<p>$e^{0.005499}=1.0055$: each extra dollar multiplies the odds of default by 1.0055, a 0.55% rise. A dollar is a tiny unit, so it's clearer to scale up: for \$100 the odds ratio is $e^{100\times0.005499}=e^{0.5499}=1.73$, so the odds rise by 73% for every extra \$100 of balance.</p>`,
      code: T`exp(coef(mylogit))            # odds ratios
exp(0.005499 * 100)           # odds ratio for a $100 increase` },
    { t: 'Put an interval on it', s: 'Exponentiate the bounds',
      body: T`<p>Build the interval for $\beta_1$ on the log-odds scale, where it's symmetric, then exponentiate both ends to get an interval for the odds ratio. <code>confint()</code> on a glm uses the profile-likelihood method; the Wald form below is a simpler approximation and is close for large samples.</p>`,
      f: T`$$e^{\hat\beta_1\pm z_{\alpha/2}\,S_{\hat\beta_1}}$$`,
      sym: [[T`$S_{\hat\beta_1}$`, T`standard error of $\hat\beta_1$`], [T`$z_{\alpha/2}$`, 'Normal critical value, 1.96 for 95%']],
      code: T`exp(confint(mylogit))                           # profile-likelihood CI for odds ratios
sc <- summary(mylogit)$coef
exp(sc[, 1] + c(-1, 1) * qnorm(0.975) * sc[, 2])   # Wald CI, row by row`,
      decide: T`An odds-ratio interval that excludes 1 means X is significant at that level. Above 1: higher X raises the odds; below 1: lowers them.`,
      heads: T`L07 says the 95% interval $(1.0051, 1.0060)$ means "the probability of default increases by 0.0051 to 0.006 per \$1". It means the <b>odds</b> are multiplied by 1.0051 to 1.0060 (a 0.51% to 0.60% rise). The change in probability isn't constant: it's tiny at low balances and largest near $p=0.5$.` },
  ],
  check: [
    { q: T`$\hat\beta_1=-0.349$ for age (desire data). Interpret $e^{\hat\beta_1}$.`, a: T`$e^{-0.349}=0.705$: each extra year multiplies the odds of wanting more children by 0.705, about a 29.5% drop in odds.` },
  ],
  practice: [T`L07 In-class 1(d, e) (fatalities), 2(c, f) (hiring).`] },

'log-wald': { title: 'Test significance: the Wald test', lec: ['L07'], tools: ['summary()', 'aod::wald.test()', 'pchisq()'],
  q: T`Does the probability that Y = 1 actually depend on X?`,
  breath: T`The [[wald|Wald test]] plays the role the [[t-test]] played in linear regression. If $\beta_1=0$, the log-odds don't change with X, so neither does the probability. The test asks how many standard errors $\hat\beta_1$ sits from 0. Squared, that number follows a $\chi^2_1$ distribution when $\beta_1$ really is 0.`,
  branches: [
    { t: 'Hypotheses and statistic', s: 'Estimate ÷ standard error, squared',
      body: T`<p>Divide the estimate by its standard error, exactly as in a t-test, then square it.</p>`,
      f: T`$$H_0:\beta_1=0\qquad \chi^2_{Wald}=\left(\frac{\hat\beta_1}{S_{\hat\beta_1}}\right)^2\sim\chi^2_1$$`,
      sym: [[T`$H_0:\beta_1=0$`, 'the probability of Y = 1 does not depend on X'], [T`$S_{\hat\beta_1}$`, T`standard error of $\hat\beta_1$`], [T`$\chi^2_1$`, 'chi-squared distribution with 1 degree of freedom']],
      after: T`<p>R's summary shows the unsquared version, $z=\hat\beta_1/S_{\hat\beta_1}$, compared with a Normal distribution. Squaring a standard Normal gives a $\chi^2_1$, so both give the same p-value.</p>` },
    { t: 'Run it in R', s: 'summary() or aod::wald.test()',
      body: T`<p>For one coefficient, the p-value in <code>summary()</code> is already the Wald test. <code>wald.test()</code> from the <code>aod</code> package does the same and can also test several coefficients together.</p>`,
      code: T`library(aod)
wald.test(b = coef(mylogit),      # estimated coefficients
          Sigma = vcov(mylogit),  # their variance-covariance matrix
          Terms = 2)              # which coefficient(s): 2 = balance
1 - pchisq(622.7, df = 1)          # p-value by hand`,
      after: T`<p>Default: $z=0.005499/0.0002204=24.95$; $\chi^2=24.95^2=622.7$; $p\approx0$. The probability of default clearly depends on balance.</p>`,
      decide: T`p < α: P(Y = 1) depends on X. With <code>Terms = 2:3</code> the same function tests several coefficients jointly.`,
      heads: T`L07 states these hypotheses in terms of "age". The predictor in this model is <b>balance</b>.` },
  ],
  check: [
    { q: T`Desire data: $\hat\beta_1=-0.349$, SE 0.124. Compute the Wald $\chi^2$.`, a: T`$(-0.349/0.124)^2\approx 7.9$ on 1 df, $p\approx0.005$: age matters.` },
  ],
  practice: [T`L07 In-class 2(e) (hiring vs experience, by hand), 3(d) (hiring vs gender).`] },

'log-judge': { title: 'Judge the fit: deviance, AIC, ROC', lec: ['L07'], tools: ['summary()', 'AIC()', 'pROC::roc()'],
  q: T`How good is this model, and can it tell the two groups apart?`,
  breath: T`There's no true $R^2$ for a 0/1 response, so logistic regression uses different yardsticks. [[deviance|Deviance]] measures how far the model is from a perfect fit (lower is better). [[aic|AIC]] compares related models. And the [[roc|ROC curve and AUC]] measure discrimination: how well the predicted probabilities separate the real 1s from the real 0s.`,
  branches: [
    { t: 'Null vs residual deviance', s: 'How much do the predictors help?',
      body: T`<p>Deviance is −2 times the log-likelihood (compared with a perfect model), so it plays roughly the role SSE played: smaller means the model fits the 0s and 1s better. R reports two. The <b>null deviance</b> is for a model with only an intercept, which predicts the same probability for everyone. The <b>residual deviance</b> is for your model. The drop between them is how much your predictors improve on knowing nothing.</p><table class="t"><thead><tr><th>Model</th><th class="n">Null dev. (df)</th><th class="n">Residual dev. (df)</th><th class="n">Drop</th></tr></thead><tbody><tr><td>Default ~ balance</td><td class="n">2920.6 (9999)</td><td class="n">1596.5 (9998)</td><td class="n">1324.1</td></tr><tr><td>desire ~ age</td><td class="n">33.27 (23)</td><td class="n">19.09 (22)</td><td class="n">14.18</td></tr></tbody></table><p>Adding balance cost one degree of freedom and cut deviance by 1,324: a large improvement.</p>` },
    { t: 'AIC for comparing models', s: 'Deviance plus a penalty',
      body: T`<p>AIC = deviance + 2 × (number of parameters). The penalty stops you favouring bigger models just because extra terms always lower deviance a little. The number means nothing on its own; it's only for comparing related models fitted to the same data, where the smaller AIC wins.</p>` },
    { t: 'ROC curve and AUC', s: 'Discrimination',
      body: T`<p>A model gives every person a probability. To classify, pick a cut-off: above it, predict 1. Then two rates describe how well it did. [[sensitivity|Sensitivity]] is the share of real 1s the model catches. [[specificity|Specificity]] is the share of real 0s it correctly leaves alone. Raising the cut-off trades one for the other.</p><p>The ROC curve draws that trade-off for every possible cut-off at once: sensitivity up the side, false positive rate (1 − specificity) along the bottom. AUC, the area under it, summarises the whole curve in one number.</p>`, fig: 'roc',
      decide: T`The further the curve bows to the top-left (AUC towards 1), the better the model separates groups. AUC = 0.5 is no better than a coin flip.` },
  ] },

'log-predict': { title: 'Predict probabilities and classify', lec: ['L07'], tools: ['predict(type = "response")', 'plogis()'],
  q: T`What's the probability for this X, and which class do I assign?`,
  breath: T`Plug x into the fitted [[logistic-fn|logistic function]] to get $\hat p$, the estimated probability that $Y=1$. To turn that into a yes/no decision, compare it with a [[classification|cut-off]]: 0.5 by default, lower if missing a real "1" is costly.`,
  branches: [
    { t: 'Compute p̂', s: 'From balance to probability',
      body: T`<p>Work out the log-odds from the fitted line, then convert to a probability. <code>predict()</code> does both if you set <code>type = "response"</code>; without it you get the log-odds. <code>plogis()</code> is R's built-in logistic function.</p>`, fig: 'default-calc',
      code: T`predict(mylogit,
        newdata = data.frame(balance = c(1000, 2000)),
        type = "response")     # "response" = probability; default is log-odds
# by hand:
plogis(-10.651330614 + 0.005498917 * 1000)   # plogis(z) = e^z / (1 + e^z)`,
      after: T`<p>Balance \$1,000: log-odds −5.15, $\hat p=0.0058$. Balance \$2,000: log-odds 0.35, $\hat p=0.586$.</p>` },
    { t: 'Choose a cut-off', s: '0.5 is a default, not a rule',
      body: T`<p>With a 0.5 cut-off you predict "Yes" whenever default is more likely than not. But the two kinds of mistake rarely cost the same. A bank that loses a lot on each default might flag anyone above 0.1: it catches more real defaulters (higher sensitivity) at the cost of flagging more customers who would have paid (lower specificity). The right cut-off depends on those costs, not on the model.</p>` },
  ],
  practice: [T`L07 In-class 2(h, i) (hiring with 1, 7 and 8 years' experience).`] },

'log-categorical': { title: 'Categorical predictors in logistic models', lec: ['L07'], tools: ['xtabs()', 'glm(y ~ factor(x))'],
  q: T`How do I read a dummy variable on the odds scale?`,
  breath: T`A [[dummy]] enters a logistic model exactly as in linear regression. The difference is in the reading: its coefficient is a difference in log-odds between the group and the [[baseline]], so its exponent is an [[log-dummy|odds ratio between the two groups]].`,
  branches: [
    { t: 'Cross-tabulate first', s: 'See the raw rates',
      body: T`<p>Before modelling, count the outcomes in each group. The default rate in each group is what the model will reproduce.</p>`,
      code: T`xtabs(~ default + student,   # counts by default and student status
      data = Default)`,
      after: T`<p>Students default 127 out of 2,944 times (4.31%); non-students 206 out of 7,056 (2.92%).</p>` },
    { t: 'Fit and translate', s: 'Intercept = baseline, slope = group difference',
      body: T`<p>Non-students are the baseline ($X_{student}=0$), so the intercept is their log-odds of default. The coefficient on the dummy is how much higher students' log-odds are.</p>`,
      code: T`mylogit_2 <- glm(default ~ student, data = Default, family = "binomial")
exp(coef(mylogit_2))          # odds ratio, student vs non-student
exp(confint(mylogit_2))`,
      f: T`$$\ln\!\left(\frac{\hat p}{1-\hat p}\right)=-3.5041+0.4049\,X_{student}$$`,
      sym: [[T`$X_{student}$`, '1 for a student, 0 otherwise'], [T`$-3.5041$`, 'log-odds of default for non-students'], [T`$0.4049$`, 'difference in log-odds, students minus non-students']],
      after: T`<p>Students: $\hat p=0.0431$ (odds 0.0451). Non-students: $\hat p=0.0292$ (odds 0.0301). These match the cross-tab, as they should with one dummy. Odds ratio $e^{0.4049}=1.499$, 95% CI 1.19 to 1.88: students have about 1.5 times the odds of defaulting.</p>`,
      heads: T`L07 calls 0.0431 "the odds" of a student defaulting; it's the <b>probability</b>. Likewise "students are 1.499 times more likely" should be "students have 1.499 times the <b>odds</b>"; the probability ratio is 0.0431/0.0292 = 1.48. Close here because both probabilities are small.` },
  ],
  practice: [T`L07 In-class 3 (hiring vs gender).`] },
},


/* ------------------------------------------------------------------ */
concepts: {
/* --- L01 foundations --- */
'response': { t: 'Response and predictors', aka: 'dependent / independent, explained / explanatory', lec: 'L01', tr: 'both',
  plain: T`The response $Y$ is what you want to explain or predict. Predictors $X_1,\dots,X_p$ are the inputs you think explain it. Linear regression needs a quantitative $Y$; a two-outcome $Y$ calls for [[binary-y|logistic regression]].` },
'pop-model': { t: 'Population regression model', lec: 'L01', tr: 'lin',
  plain: T`The true, unknown relationship you're trying to estimate: a straight-line (or plane) mean plus random error. Its mean part $E(Y)$ is the deterministic piece; the error averages zero.`,
  f: T`$$Y=\beta_0+\beta_1X_1+\cdots+\beta_pX_p+\varepsilon,\qquad E(Y)=\beta_0+\beta_1X_1+\cdots+\beta_pX_p$$`,
  sym: [[T`$\beta_0$`, 'intercept'], [T`$\beta_j$`, T`change in $E(Y)$ per unit of $X_j$, others fixed`], [T`$\varepsilon$`, T`error: variation not explained by the Xs, mean 0, variance $\sigma^2$`]] },
'est-model': { t: 'Estimated (fitted) model', lec: 'L01', tr: 'lin',
  plain: T`The [[pop-model|population model]] with each unknown $\beta$ replaced by its estimate from your sample. Hats mark estimates: $\hat\beta_j$, $\hat Y$.`,
  f: T`$$\hat Y=\hat\beta_0+\hat\beta_1X_1+\cdots+\hat\beta_pX_p$$` },
'lse': { t: 'Least squares estimation', aka: 'LSE, OLS', lec: 'L01', tr: 'lin',
  plain: T`Choose the coefficients that make the [[sse|sum of squared residuals]] as small as possible. With several predictors the solution comes from matrix algebra; with two predictors the fitted surface is a plane.`,
  f: T`$$\hat\beta=(X'X)^{-1}X'y$$`, sym: [[T`$X$`, 'n × (p+1) matrix: a column of 1s, then one column per predictor'], [T`$y$`, 'column of observed responses']],
  r: T`model <- lm(y ~ x1 + x2, data = df)
coef(model)`, fig: 'toddler-ss' },
'residual': { t: 'Residual', lec: 'L01', tr: 'lin',
  plain: T`Observed minus predicted: how far each point sits from the fitted model. Residuals are the raw material for [[sse|SSE]] and for every [[lin-assumptions|diagnostic check]].`,
  f: T`$$e_i=y_i-\hat y_i$$`, r: T`residuals(model)        # or model$residuals
fitted(model)           # the y-hats` },
'sst': { t: 'SST: total sum of squares', lec: 'L01', tr: 'lin',
  plain: T`Total variation of $Y$ around its mean, before any model. It splits exactly into the part the model explains ([[ssr|SSR]]) and the part it doesn't ([[sse|SSE]]).`,
  f: T`$$SST=\sum_{i=1}^n(y_i-\bar y)^2=SSR+SSE$$` },
'sse': { t: 'SSE: error sum of squares', aka: 'residual sum of squares, RSS', lec: 'L01', tr: 'lin',
  plain: T`The variation the model leaves unexplained: the sum of squared [[residual|residuals]]. Least squares makes this as small as possible.`,
  f: T`$$SSE=\sum_{i=1}^n(y_i-\hat y_i)^2$$` },
'ssr': { t: 'SSR: regression sum of squares', lec: 'L01', tr: 'lin',
  plain: T`The variation the model explains: how far the fitted values sit from the overall mean $\bar y$.`,
  f: T`$$SSR=\sum_{i=1}^n(\hat y_i-\bar y)^2$$` },
'r2': { t: 'R²: coefficient of determination', lec: 'L01', tr: 'lin',
  plain: T`The share of the total variation in $Y$ explained by the model. $R^2=0.89$ means 89% of the variation in Y is explained by its linear dependence on the predictors. It never falls when you add predictors, which is why [[r2adj]] exists.`,
  f: T`$$R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST}$$`, sym: [[T`[[sst|SST]], [[ssr|SSR]], [[sse|SSE]]`, 'total, explained and unexplained sums of squares']],
  r: T`summary(model)$r.squared`,
  note: T`L01 labels $R^2$ the "sample correlation coefficient". The correlation coefficient is $r$; in simple regression $R^2=r^2$, and in multiple regression $R^2$ is the squared correlation between $y$ and $\hat y$.` },
'r2adj': { t: 'Adjusted R²', lec: 'L01', tr: 'lin',
  plain: T`$R^2$ with a penalty for every parameter. It rises only if a new term reduces error by more than the degree of freedom it costs, so it can pick between models of different sizes. It can be negative for a useless model.`,
  f: T`$$R^2_{adj}=1-\frac{SSE/(n-p-1)}{SST/(n-1)}$$`, sym: [[T`$n$`, 'observations'], [T`$p$`, 'predictors (not counting the intercept)']],
  r: T`summary(model)$adj.r.squared`,
  note: T`L04 rewrites this as $1-RSE/SST$, which isn't right: use $1-\dfrac{MSE}{SST/(n-1)}$, where $MSE=S_e^2$.` },
'mse': { t: 'MSE: mean squared error', aka: 'MSE_adj, S²ₑ, variance of the regression', lec: 'L01', tr: 'lin',
  plain: T`[[sse|SSE]] divided by its [[df|degrees of freedom]]. It estimates $\sigma^2$, the variance of the errors around the regression surface. Dividing by $n-p-1$ (not $n$) makes it unbiased: one df is used up for each estimated coefficient.`,
  f: T`$$MSE=\frac{SSE}{n-p-1}\qquad(\text{simple regression: }SSE/(n-2))$$` },
'rse': { t: 'Sₑ: residual standard error', aka: 'RSE, RMSE, s', lec: 'L01', tr: 'lin',
  plain: T`The square root of [[mse|MSE]]: a typical distance between observed and predicted Y, in Y's own units. Lower means a tighter fit.`,
  f: T`$$S_e=\sqrt{\frac{SSE}{n-p-1}}=\sqrt{MSE}$$`, r: T`sigma(model)      # also "Residual standard error" in summary()` },
'df': { t: 'Degrees of freedom', lec: 'L01', tr: 'lin',
  plain: T`How many independent pieces of information are left after estimating the model. Residual df $=n-p-1$ (one lost per slope plus one for the intercept). The regression has $p$ df. These set the shape of the $t$ and $F$ distributions used in tests.` },
'p-value': { t: 'P-value', lec: 'L01', tr: 'both',
  plain: T`The probability of a test statistic at least as extreme as the one you observed, if the null hypothesis were true. Small p-values are evidence against $H_0$; reject when $p<\alpha$ (see [[alpha]]).` },
'alpha': { t: 'Significance level and errors', aka: 'α, Type I / Type II', lec: 'L01', tr: 'both',
  plain: T`$\alpha$ is the chance of a Type I error: rejecting $H_0$ when it's true. A Type II error is failing to reject a false $H_0$. Running many tests (as [[stepwise|stepwise selection]] does) inflates the overall chance of a Type I error.` },
'anova-table': { t: 'ANOVA table', lec: 'L01', tr: 'lin',
  plain: T`The bookkeeping behind the [[global-f|F-test]]: each source of variation with its sum of squares, df, and mean square (SS ÷ df).`,
  more: T`<table class="t"><thead><tr><th>Source</th><th>SS</th><th>df</th><th>Mean square</th><th>F</th></tr></thead><tbody><tr><td>Regression</td><td>SSR</td><td>$p$</td><td>MSR = SSR/p</td><td>MSR/MSE</td></tr><tr><td>Error</td><td>SSE</td><td>$n-p-1$</td><td>MSE</td><td></td></tr><tr><td>Total</td><td>SST</td><td>$n-1$</td><td></td><td></td></tr></tbody></table>`,
  r: T`aov(model)          # sequential SS, one row per term
anova(model)        # same, with F and p for each row` },
'global-f': { t: 'Global F-test', aka: 'overall F-test, test of linear appropriateness', lec: 'L01', tr: 'lin',
  plain: T`Tests whether the model explains anything at all: are all slopes zero? Reject and at least one predictor is useful.`,
  f: T`$$H_0:\beta_1=\cdots=\beta_p=0;\qquad F_{obs}=\frac{SSR/p}{SSE/(n-p-1)}\sim F_{p,\,n-p-1}$$`,
  r: T`summary(model)          # bottom line: F-statistic, df, p-value
1 - pf(F_obs, p, n - p - 1)`, see: ['anova-table'] },
't-test': { t: 'Individual coefficient t-test', lec: 'L01', tr: 'lin',
  plain: T`Tests one coefficient while every other predictor stays in the model. A small p-value says that predictor adds information beyond the others.`,
  f: T`$$H_0:\beta_j=0;\qquad T_{obs}=\frac{\hat\beta_j}{S_{\hat\beta_j}}\sim t_{n-p-1}$$`,
  sym: [[T`$S_{\hat\beta_j}$`, 'standard error of the estimate']],
  r: T`summary(model)$coef               # "t value" and "Pr(>|t|)"
2 * pt(-abs(t_obs), df = n - p - 1)  # two-sided p by hand`, see: ['partial-f'] },
'partial-f': { t: 'Partial F-test', aka: 'nested model test', lec: 'L01', tr: 'lin',
  plain: T`Tests whether a group of $q$ terms can be dropped together, by comparing [[sse|SSE]] for the reduced and full models. For a single term, it equals the [[t-test|t]] squared.`,
  f: T`$$F_{obs}=\frac{(SSE_{red}-SSE_{full})/q}{SSE_{full}/(n-p-1)}\sim F_{q,\,n-p-1}$$`,
  r: T`anova(reduced_model, full_model)` },
'ci-beta': { t: 'Confidence interval for a coefficient', lec: 'L01', tr: 'lin',
  plain: T`A range of plausible values for one $\beta_j$. If it contains 0, the data can't rule out "no effect" at that confidence level.`,
  f: T`$$\hat\beta_j\pm t_{\alpha/2,\,n-p-1}\,S_{\hat\beta_j}$$`,
  r: T`confint(model)              # 95%
confint(model, level = 0.99)` },
'ci-mean': { t: 'Confidence interval for the mean response', lec: 'L01', tr: 'lin',
  plain: T`A range for the <b>average</b> Y of all cases with given X values. Narrower than a [[pi|prediction interval]] because it carries only the uncertainty in the fitted line.`,
  r: T`predict(model, newdata, interval = "confidence", level = 0.95)` },
'pi': { t: 'Prediction interval', lec: 'L01', tr: 'lin',
  plain: T`A range for <b>one new</b> Y at given X values. Wider than the [[ci-mean|confidence interval for the mean]], because it adds the scatter of individual points ($\sigma^2$, estimated by [[mse|MSE]]).`,
  r: T`predict(model, newdata, interval = "prediction", level = 0.95)` },

/* --- L02 --- */
'additive': { t: 'Additive (main-effects) model', lec: 'L02', tr: 'lin',
  plain: T`A model where each predictor has one fixed slope, whatever the other predictors are doing. A one-unit rise in $X_1$ always changes $Y$ by $\beta_1$. Relax this with an [[interaction]].` },
'interaction': { t: 'Interaction term', aka: 'synergy effect, cross-product', lec: 'L02', tr: 'lin',
  plain: T`A product term $X_1X_2$ that lets the effect of $X_1$ depend on $X_2$. In the model below, $X_1$'s slope is $\beta_1+\beta_3X_2$. Graphically: non-parallel lines.`,
  f: T`$$Y=\beta_0+\beta_1X_1+\beta_2X_2+\beta_3X_1X_2+\varepsilon$$`,
  r: T`lm(y ~ x1 * x2, data = df)          # x1 + x2 + x1:x2
lm(y ~ (x1 + x2 + x3)^2, data = df)  # all two-way interactions`, fig: 'clock-int', see: ['hierarchy', 'additive'] },
'hierarchy': { t: 'Hierarchical principle', lec: 'L02', tr: 'lin',
  plain: T`If an [[interaction]] (or a power like $X^2$) stays in the model, keep the lower-order terms it's built from, even if their own p-values are large. The product is correlated with its parts, and leaving them out changes its meaning.` },

/* --- L03 --- */
'dummy': { t: 'Dummy variable', aka: 'indicator, dummy coding', lec: 'L03', tr: 'both',
  plain: T`A 0/1 variable that lets a category enter a regression. A categorical predictor with $k$ levels needs $k-1$ dummies; the left-out level is the [[baseline]]. The 0/1 numbers are labels, not amounts.`,
  f: T`$$X_{female}=\begin{cases}1 & \text{female}\\0 & \text{male}\end{cases}$$`,
  r: T`df$x <- ifelse(df$Gender == "Female", 1, 0)   # by hand
lm(y ~ factor(group), data = df)                # R builds k - 1 dummies`, see: ['factor', 'log-dummy'] },
'baseline': { t: 'Baseline (reference) level', lec: 'L03', tr: 'both',
  plain: T`The category left out of the [[dummy|dummy]] coding. The intercept is the baseline's mean (with quantitative Xs at 0), and each dummy coefficient is that level's difference from the baseline. R uses the first level (alphabetical, or lowest code) unless you change it.`,
  r: T`df$g <- relevel(factor(df$g), ref = "Business")   # choose the baseline` },
'factor': { t: 'factor() in R', lec: 'L03', tr: 'both',
  plain: T`Tells R a column is categorical, so <code>lm()</code> builds [[dummy|dummies]] instead of fitting one slope. Essential when categories are stored as numbers (rank 1, 2, 3); text columns are treated as factors automatically.`,
  r: T`lm(salary ~ factor(rank), data = salary.df)` },
'higher-order': { t: 'Higher-order (polynomial) terms', aka: 'quadratic, second-order, cubic', lec: 'L03', tr: 'lin',
  plain: T`Powers of a predictor ($X^2$, $X^3$) that let the fitted relationship curve. It's still a linear model, because it's linear in the $\beta$s. The sign of the $X^2$ coefficient gives the bend: positive opens upward. Never interpret outside the data's range.`,
  f: T`$$Y=\beta_0+\beta_1X+\beta_2X^2+\varepsilon$$`,
  r: T`lm(y ~ x + I(x^2), data = df)
lm(y ~ poly(x, 3, raw = TRUE), data = df)`, fig: 'aero-poly', see: ['hierarchy'] },

/* --- L04 --- */
'max-model': { t: 'Maximum model', lec: 'L04', tr: 'lin',
  plain: T`The largest model you're willing to consider: every candidate predictor. All selection procedures work inside it.` },
'stepwise': { t: 'Stepwise selection', lec: 'L04', tr: 'lin',
  plain: T`Add the most significant remaining predictor (if $p<$ p_enter), then re-check the ones already in and remove any with $p>$ p_remove. Repeat until nothing changes. Fast, but runs many tests (see [[alpha]]) and may miss the best subset.`,
  r: T`ols_step_both_p(full_model, p_enter = 0.1, p_remove = 0.3, details = TRUE)`, see: ['forward', 'backward', 'best-subsets'] },
'forward': { t: 'Forward selection', lec: 'L04', tr: 'lin',
  plain: T`Like [[stepwise]], but nothing is ever removed once it enters.`,
  r: T`ols_step_forward_p(full_model, p_val = 0.2)` },
'backward': { t: 'Backward elimination', lec: 'L04', tr: 'lin',
  plain: T`Start from the [[max-model|full model]]; repeatedly remove the predictor with the smallest $|t|$ (largest p-value) until every remaining p-value is below the cut-off.`,
  r: T`ols_step_backward_p(full_model, p_val = 0.2, details = TRUE)` },
'best-subsets': { t: 'All-possible-regressions', aka: 'best subsets', lec: 'L04', tr: 'lin',
  plain: T`Fit every subset of predictors ($2^p$ models), keep the best of each size, and compare them with [[r2adj]], [[cp]], [[aic]] and [[bic]]. Guaranteed best under the chosen criterion, but slow for large $p$.`,
  r: T`ols_step_best_subset(full_model)$metrics
summary(leaps::regsubsets(y ~ ., data = df, nv = 10))`, fig: 'exec-criteria' },
'cp': { t: 'Mallows Cp', lec: 'L04', tr: 'lin',
  plain: T`Balances fit against size, using the full model's [[mse|MSE]] as the yardstick. A model with little bias has $C_p$ close to its number of parameters $p+1$; prefer small models with $C_p\le p+1$. Needs $n$ much larger than the number of predictors.`,
  f: T`$$C_p=\frac{SSE_p}{MSE_{full}}-\big(n-2(p+1)\big)$$`,
  sym: [[T`$SSE_p$`, T`SSE of the subset model with $p$ predictors`], [T`$MSE_{full}$`, 'MSE of the model with all predictors']],
  note: T`L04 prints $C_p=SSE_p/SSE_k+2p-n$, which mixes an SSE where an MSE belongs and counts parameters inconsistently ("$C_p=p$" in one line, "near $k+1$" in another). The form above is standard and is what olsrr and leaps compute.` },
'aic': { t: 'AIC: Akaike information criterion', lec: 'L04', tr: 'both',
  plain: T`Estimates the information lost by a model, with a penalty of 2 per parameter. Only differences matter: among related models, lower is better. In logistic regression it's [[deviance]] + 2 × parameters.`,
  f: T`$$AIC=n\ln\!\left(\frac{SSE}{n}\right)+2(p+1)\;=\;-2\ln\hat L+2(p+1)\ \text{(up to a constant)}$$`,
  r: T`AIC(model)`, see: ['bic'] },
'bic': { t: 'BIC: Bayesian information criterion', lec: 'L04', tr: 'lin',
  plain: T`Like [[aic|AIC]] but the penalty per parameter is $\ln n$, which is larger than 2 once $n\ge8$. So BIC tends to choose smaller models. Lower is better.`,
  f: T`$$BIC=n\ln\!\left(\frac{SSE}{n}\right)+(p+1)\ln n$$`, r: T`BIC(model)` },

/* --- L05 --- */
'linearity': { t: 'Linearity assumption', lec: 'L05', tr: 'lin',
  plain: T`The model's form is right: the mean of Y really is the linear combination you wrote. Checked with a [[residual-plot|residual plot]]; fixed with [[higher-order]] terms or transformations of X.` },
'residual-plot': { t: 'Residual plot', aka: 'residuals vs fitted', lec: 'L05', tr: 'lin',
  plain: T`Residuals on the vertical axis, fitted values on the horizontal. Healthy: a shapeless band around 0. A curve means [[linearity]] fails; a funnel means [[homoscedasticity|unequal variance]].`,
  r: T`plot(model, which = 1)`, fig: 'resid-gallery' },
'independence': { t: 'Independence of errors', lec: 'L05', tr: 'lin',
  plain: T`One error tells you nothing about the next. Commonly violated by time series (serial correlation), spatial data and clustered data. Check by plotting residuals against time, location or group.` },
'homoscedasticity': { t: 'Equal variance', aka: 'homoscedasticity (vs heteroscedasticity)', lec: 'L05', tr: 'lin',
  plain: T`The errors have the same spread at every combination of X values. When the spread changes systematically (often growing with $\hat y$) you have heteroscedasticity. Check with the [[scale-location|scale-location plot]] and the [[bp-test|Breusch-Pagan test]]; fix with a [[transformation]] of Y.`,
  f: T`$$\operatorname{Var}(\varepsilon_i)=\sigma^2\ \text{for all } i$$` },
'scale-location': { t: 'Scale-location plot', aka: 'spread-location', lec: 'L05', tr: 'lin',
  plain: T`$\sqrt{|\text{standardised residuals}|}$ against fitted values. A flat smoother with evenly spread points means constant variance; a rising smoother means spread grows with $\hat y$.`,
  r: T`plot(model, which = 3)` },
'bp-test': { t: 'Breusch-Pagan test', lec: 'L05', tr: 'lin',
  plain: T`A formal test of [[homoscedasticity|equal variance]]. Regress the squared residuals on the predictors; if they can be predicted, the variance isn't constant.`,
  f: T`$$H_0:\text{constant variance};\qquad \chi^2_{BP}=n\,R^2_{aux}\sim\chi^2_k$$`,
  sym: [[T`$R^2_{aux}$`, T`$R^2$ of $e_i^2$ regressed on the model's terms`], [T`$k$`, 'number of terms in that regression (excluding intercept)']],
  r: T`library(lmtest)
bptest(model)            # small p -> heteroscedasticity` },
'normality': { t: 'Normality of errors', lec: 'L05', tr: 'lin',
  plain: T`The errors follow a Normal distribution with mean 0. Checked with a histogram, a [[qq-plot|Q-Q plot]] and the [[shapiro|Shapiro-Wilk test]].` },
'qq-plot': { t: 'Normal Q-Q plot', lec: 'L05', tr: 'lin',
  plain: T`Sorted residuals against the quantiles a Normal distribution would give. Points on the line: Normal. A bow: skewness. An S-shape: tails heavier or lighter than Normal (kurtosis).`,
  r: T`plot(model, which = 2)
ggplot(df, aes(sample = residuals(model))) + stat_qq() + stat_qq_line()`, fig: 'qq-cubic' },
'shapiro': { t: 'Shapiro-Wilk test', lec: 'L05', tr: 'lin',
  plain: T`A formal test of [[normality]]. $H_0$: the residuals come from a Normal distribution. Small p-value: reject normality.`,
  r: T`shapiro.test(residuals(model))` },
'multicollinearity': { t: 'Multicollinearity', lec: 'L05', tr: 'lin',
  plain: T`Two or more predictors carry overlapping information because they're correlated (credit limit and credit rating). Coefficients swing wildly between models and their p-values become unreliable. Measured with [[vif]]. Fix by dropping one or combining them.` },
'vif': { t: 'VIF: variance inflation factor', lec: 'L05', tr: 'lin',
  plain: T`How much a coefficient's variance is inflated by correlation with the other predictors. 1 = none, 1–5 moderate, above 5–10 serious. Ignore it for powers and interactions of the same variable.`,
  f: T`$$VIF_j=\frac{1}{1-R^2_j}$$`, sym: [[T`$R^2_j$`, T`$R^2$ from regressing $X_j$ on all other predictors`]],
  r: T`car::vif(model)
mctest::imcdiag(model, method = "VIF")`, fig: 'vif-curve' },
'outlier': { t: 'Outlier', lec: 'L05', tr: 'lin',
  plain: T`An observation far from the pattern of the rest. Causes include recording errors, measurement problems or a failed experiment. Not every outlier matters: check [[leverage]] and [[cooks|influence]] before acting.` },
'leverage': { t: 'Leverage', aka: 'hat value', lec: 'L05', tr: 'lin',
  plain: T`How unusual an observation's X values are. High-leverage points can pull the fitted line towards them. Rule of thumb: investigate $h_i>2p/n$ (or $3p/n$), where $p$ counts all coefficients including the intercept.`,
  r: T`lev <- hatvalues(model)
lev[lev > 2 * length(coef(model)) / nrow(df)]` },
'cooks': { t: "Cook's distance", lec: 'L05', tr: 'lin',
  plain: T`How much all fitted values move when one observation is deleted: a mix of its [[residual]] and its [[leverage]]. Look at $D_i>0.5$; treat $D_i>1$ as influential (some use $4/n$).`,
  f: T`$$D_i=\frac{\sum_{j}(\hat y_j-\hat y_{j(i)})^2}{p\,MSE}$$`, sym: [[T`$\hat y_{j(i)}$`, T`fitted value for case $j$ with case $i$ left out`], [T`$p$`, 'number of parameters']],
  r: T`cooks.distance(model)
plot(model, which = 4)   # Cook's distance
plot(model, which = 5)   # residuals vs leverage` },

/* --- L06 --- */
'transformation': { t: 'Transforming Y (or X)', lec: 'L06', tr: 'lin',
  plain: T`Re-expressing a variable. A concave transform of Y ($\log Y$, $\sqrt Y$) shrinks large values most, which tames growing variance and right skew. Transforming an X can straighten a curved relationship. Results are then on the transformed scale.` },
'box-cox': { t: 'Box-Cox transformation', lec: 'L06', tr: 'lin',
  plain: T`A family of power transforms of Y indexed by $\lambda$; R chooses $\lambda$ by maximum likelihood. Round to a simple value inside the 95% interval. Needs Y (and, as stated in L06, the predictors) to be strictly positive.`,
  f: T`$$Y^{(\lambda)}=\begin{cases}(Y^\lambda-1)/\lambda & \lambda\neq0\\ \ln Y & \lambda=0\end{cases}$$`,
  r: T`bc <- MASS::boxcox(model, lambda = seq(-2, 2, 0.01))
bc$x[which.max(bc$y)]      # best lambda`, fig: 'boxcox' },
'inv-resp': { t: 'Inverse response plot', lec: 'L06', tr: 'lin',
  plain: T`Fitted values plotted against observed Y. Fitting $\hat y$ against powers $y^\lambda$ suggests a transformation; <code>car::invResPlot()</code> does this and reports the best $\lambda$ along with $-1$, $0$ and $1$.`,
  r: T`car::invResPlot(model)` },
'wls': { t: 'Weighted least squares', lec: 'L05', tr: 'lin',
  plain: T`Least squares where each observation gets a weight, typically $1/\sigma_i^2$, so noisier points count less. Useful when you know how the variance changes. Named as a remedy in L05–L06; not worked through.`,
  r: T`lm(y ~ x, data = df, weights = w)` },

/* --- L07 logistic --- */
'binary-y': { t: 'Binary response', lec: 'L07', tr: 'log',
  plain: T`A response with two outcomes coded $Y=1$ (the event of interest) and $Y=0$. The mean of Y is then a probability: $E(Y)=P(Y=1)=p$. Predicting which outcome occurs is called classification.` },
'why-not-linear': { t: 'Why not linear regression?', lec: 'L07', tr: 'log',
  plain: T`With a 0/1 response, the linear model's assumptions ([[normality]], [[homoscedasticity|equal variance]]) can't hold, and the fitted line predicts values below 0 and above 1, which can't be probabilities.`, fig: 'lin-vs-log' },
'logistic-fn': { t: 'Logistic function', aka: 'sigmoid, S-curve', lec: 'L07', tr: 'log',
  plain: T`Maps any number to a probability between 0 and 1, tracing an S-shape. Increasing when $\beta_1>0$, decreasing when $\beta_1<0$; never touches 0 or 1.`,
  f: T`$$p=\frac{e^{\beta_0+\beta_1x}}{1+e^{\beta_0+\beta_1x}}$$`, r: T`plogis(b0 + b1 * x)    # same as exp(z) / (1 + exp(z))`, fig: 'logit-play' },
'odds': { t: 'Odds', lec: 'L07', tr: 'log',
  plain: T`Probability of success divided by probability of failure. Ranges from 0 to $\infty$; 1 means even. $p=0.2$ gives odds 0.25 (1 success per 4 failures); $p=0.9$ gives odds 9.`,
  f: T`$$\text{odds}=\frac{p}{1-p}\qquad p=\frac{\text{odds}}{1+\text{odds}}$$`, fig: 'p-odds',
  note: T`L07 calls $p/(1-p)$ the "odds ratio". It's the odds. An [[odds-ratio]] is a ratio of two odds.` },
'logit': { t: 'Logit (log-odds)', lec: 'L07', tr: 'log',
  plain: T`The natural log of the [[odds]]. It runs over the whole number line, and the logistic model makes it a straight-line function of x. Coefficients are estimated on this scale.`,
  f: T`$$\ln\!\left(\frac{p}{1-p}\right)=\beta_0+\beta_1x$$`, r: T`qlogis(p)      # log(p / (1 - p))` },
'mle': { t: 'Maximum likelihood estimation', lec: 'L07', tr: 'log',
  plain: T`Choose the parameter values that make the observed data most probable. For logistic regression there's no closed formula like least squares, so software iterates to the answer.` },
'glm': { t: 'glm() with family = "binomial"', lec: 'L07', tr: 'log',
  plain: T`R's function for generalised linear models. With <code>family = "binomial"</code> it fits logistic regression by [[mle|maximum likelihood]]. Coefficients come out on the [[logit|log-odds]] scale; tests are z (Wald) tests.`,
  r: T`m <- glm(y ~ x,               # 0/1 (or two-level factor) response
         data = df,
         family = "binomial")
summary(m)` },
'odds-ratio': { t: 'Odds ratio', aka: 'e^β', lec: 'L07', tr: 'log',
  plain: T`$e^{\beta_1}$: the factor by which the [[odds]] of $Y=1$ are multiplied for each one-unit increase in x. Above 1 raises the odds, below 1 lowers them, exactly 1 means no effect. It is not a change in probability.`,
  f: T`$$\frac{\text{odds}(x+1)}{\text{odds}(x)}=e^{\beta_1}\qquad\text{for a }c\text{-unit change: }e^{c\beta_1}$$`,
  r: T`exp(coef(m))
exp(confint(m))`, see: ['ci-logit'],
  note: T`L07 reads $e^{(0.0051,\,0.0059)}$ as "probability of default increases by 0.0051 to 0.006". It's the odds that are multiplied by 1.0051 to 1.0060 per \$1.` },
'ci-logit': { t: 'Confidence interval for an odds ratio', lec: 'L07', tr: 'log',
  plain: T`Find an interval for $\beta_1$ on the log-odds scale, then exponentiate both ends. If it excludes 1, the predictor is significant at that level.`,
  f: T`$$e^{\hat\beta_1\pm z_{\alpha/2}\,S_{\hat\beta_1}}$$`,
  r: T`exp(confint(m))     # profile likelihood (what confint() does for glm)
sc <- summary(m)$coef
exp(sc[2, 1] + c(-1, 1) * qnorm(0.975) * sc[2, 2])   # Wald version` },
'wald': { t: 'Wald test', lec: 'L07', tr: 'log',
  plain: T`Tests a logistic coefficient by comparing it with its standard error. The logistic counterpart of the [[t-test]]: summary() shows $z$; squared it's $\chi^2_1$.`,
  f: T`$$H_0:\beta_j=0;\qquad \chi^2_{Wald}=\left(\frac{\hat\beta_j}{S_{\hat\beta_j}}\right)^2\sim\chi^2_1$$`,
  r: T`aod::wald.test(b = coef(m), Sigma = vcov(m), Terms = 2)` },
'deviance': { t: 'Deviance', lec: 'L07', tr: 'log',
  plain: T`$-2$ times the maximised log-likelihood (relative to a perfect model). Lower is better. The null deviance uses only an intercept; the residual deviance uses your predictors. The drop is how much the predictors improve the fit.`,
  more: T`<p>Beyond L07: that drop is the likelihood-ratio statistic, approximately $\chi^2$ with df equal to the number of added terms.</p>` },
'classification': { t: 'Classification cut-off', aka: 'threshold', lec: 'L07', tr: 'log',
  plain: T`The probability above which you predict $Y=1$. The default is 0.5; a lower cut-off (0.1) catches more true 1s ([[sensitivity]] up) but mislabels more 0s ([[specificity]] down).` },
'sensitivity': { t: 'Sensitivity', aka: 'true positive rate', lec: 'L07', tr: 'log',
  plain: T`Of the observations that really are 1, the share the model predicts as 1.`,
  f: T`$$\text{sensitivity}=P(\hat Y=1\mid Y=1)=\frac{TP}{TP+FN}$$` },
'specificity': { t: 'Specificity', aka: 'true negative rate', lec: 'L07', tr: 'log',
  plain: T`Of the observations that really are 0, the share the model predicts as 0. $1-\text{specificity}$ is the false positive rate.`,
  f: T`$$\text{specificity}=P(\hat Y=0\mid Y=0)=\frac{TN}{TN+FP}$$` },
'roc': { t: 'ROC curve and AUC', lec: 'L07', tr: 'log',
  plain: T`Plots [[sensitivity]] against $1-$[[specificity]] as the cut-off moves. A curve near the top-left corner separates the classes well; the diagonal is guessing. AUC (area under the curve) sums it up: 0.5 is chance, 1 is perfect.`, fig: 'roc' },
'log-dummy': { t: 'Dummy predictor in logistic regression', lec: 'L07', tr: 'log',
  plain: T`A 0/1 predictor's $e^{\beta_1}$ is the odds of $Y=1$ in the "1" group divided by the odds in the [[baseline]] group. Students vs non-students: 1.499.`,
  note: T`L07 says "students are 1.499 times more likely to default". That's 1.499 times the odds; the probability ratio is 1.48.` },
},
};
