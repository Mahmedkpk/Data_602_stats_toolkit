/* =====================================================================
   DATA 603 · COURSE STRUCTURE (segments)
   ---------------------------------------------------------------------
   The site is organised the way we studied it: one track per model,
   one segment per idea, in lecture order. A segment is built from
   "parts" (the numbered steps on its Explanation tab).

   A part is either
     use('stage-id', n)      a step from the base library (base.js),
     {t, s, body, ...}       a step written here.

   Part fields: t title · s subtitle · body (HTML) · f formula ($$…$$)
   · sym [[symbol, meaning]] · fig chart id · code R · out printed R
   output · after (HTML after the code) · decide (rule box) · heads
   (correction to the notes) · table [[header…], [row…], …]

   Links: [[concept-id]] or [[concept-id|text]], [[segment-id|text]].
   Math: $inline$ and $$display$$. A literal dollar sign is \$.

   To add a lecture: add segments with lec:'L10', list them in
   COURSE.tracks.<track>.lectures, and add an entry to COURSE.changelog.
   ===================================================================== */
(() => {
const T = String.raw;
const use = (stage, n, extra) => Object.assign({ use: stage, n }, extra || {});

window.COURSE = {
version: '2.0.0',
updated: '2 Dec 2026',

lectures: {
  L01: { title: 'Multiple linear regression', date: 'L01', sum: T`Simple regression recap, many predictors, the testing order (global F, t, partial F), model fit and prediction.` },
  L02: { title: 'Interaction models', date: 'L02', sum: T`When one predictor's effect depends on another: the product term, its test, and the hierarchical principle.` },
  L03: { title: 'Categorical predictors and higher-order terms', date: 'L03', sum: T`Dummy variables, dummy × quantitative interactions, and polynomial terms.` },
  L04: { title: 'Model selection', date: 'L04', sum: T`Stepwise, forward, backward and best subsets; the scoring criteria; then refining with interactions and powers.` },
  L05: { title: 'Regression diagnostics', date: 'L05', sum: T`Linearity, independence, equal variance, normality, multicollinearity, outliers and influence.` },
  L06: { title: 'Transformations and Box-Cox', date: 'L06', sum: T`Fixing unequal variance and non-normal residuals by transforming Y, then rechecking.` },
  L07: { title: 'Introduction to logistic regression', date: 'L07', sum: T`Binary Y, the logistic curve, odds and log-odds, glm(), odds ratios, the Wald test, predictions, a categorical predictor.` },
  L08: { title: 'Multiple logistic regression', date: 'L08', sum: T`Factors with several levels, several predictors, the overall Wald test, the likelihood ratio test, AIC, ROC and AUC.` },
  L09: { title: 'Model building and assumptions', date: 'L09', sum: T`Interactions in logistic models, a model-building workflow, and the conditions logistic regression does and does not need.` },
},

tracks: {
  linear: {
    title: 'Linear regression', short: 'Linear', lec: 'L01–L06', fam: 'linear', visual: 'regression',
    question: 'How does a quantitative Y depend on several predictors?',
    description: 'Build a model, test it, refine it, check its assumptions, fix what fails, then predict.',
    lectures: ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'],
    segments: ['slr', 'mlr', 'test-order', 'fit-predict', 'interact', 'dummies', 'dummy-interact', 'poly', 'select', 'refine', 'resid-checks', 'collin-influence', 'boxcox'],
    /* The order you work a real problem, which differs from the teaching order. */
    flow: [
      { name: 'Build', note: 'Is there a model here?', steps: [['mlr', 'Write and fit the model'], ['test-order', 'Global F first'], ['test-order', 'Then t-tests and partial F']] },
      { name: 'Refine', note: 'Which terms belong?', steps: [['select', 'Select main effects'], ['refine', 'Add interactions, then powers'], ['dummies', 'Code categories as dummies']] },
      { name: 'Judge', note: 'Can I trust it?', steps: [['fit-predict', 'Compare R²adj and Sₑ'], ['resid-checks', 'Check the residuals'], ['collin-influence', 'VIF and influential points']] },
      { name: 'Fix', note: 'Something failed', steps: [['boxcox', 'Transform Y (Box-Cox)'], ['resid-checks', 'Recheck everything']] },
      { name: 'Use', note: 'What does it say?', steps: [['fit-predict', 'CI for the mean, PI for one case']] },
    ],
    loop: T`In practice this is a loop: a failed check sends you to a fix, and after any change you refit and run the tests and checks again.`,
    which: [
      [T`Does the model explain anything at all?`, T`[[global-f]]`, 'summary(model)', T`Small p → at least one $\beta_j \neq 0$`, 'test-order'],
      [T`Does this one predictor matter, given the others?`, T`[[t-test]]`, 'summary(model)', T`p < α → keep $X_j$`, 'test-order'],
      [T`Can I drop this group of terms together?`, T`[[partial-f]]`, 'anova(reduced, full)', T`p > α → drop them`, 'test-order'],
      [T`Which model fits better?`, T`[[r2adj]], [[rse]]`, 'summary(m)$adj.r.squared, sigma(m)', T`Higher $R^2_{adj}$, lower $S_e$`, 'fit-predict'],
      [T`Range for one new Y, or for the mean?`, T`[[pi]] vs [[ci-mean]]`, 'predict(m, new, interval = ...)', T`"predict" for one case, "confidence" for the average`, 'fit-predict'],
      [T`Does X₁'s effect depend on X₂?`, T`[[t-test]] on $X_1X_2$`, 'lm(y ~ x1 * x2)', T`p < α → keep it and both main effects`, 'interact'],
      [T`Do groups differ, or have different slopes?`, T`[[dummy]] t-tests`, 'lm(y ~ x * factor(g))', T`Test the dummy (intercept) and the product (slope)`, 'dummy-interact'],
      [T`Is the relationship curved?`, T`[[t-test]] on the top power`, 'lm(y ~ x + I(x^2))', T`Judge only the highest power`, 'poly'],
      [T`Which subset of many predictors?`, T`[[stepwise]], [[best-subsets]]`, 'ols_step_both_p(), ols_step_best_subset()', T`High $R^2_{adj}$, $C_p \approx p+1$, low AIC/BIC`, 'select'],
      [T`Is the spread of the residuals constant?`, T`[[bp-test]]`, 'bptest(model)', T`p > α → no evidence of unequal spread`, 'resid-checks'],
      [T`Are the residuals Normal?`, T`[[shapiro]]`, 'shapiro.test(residuals(model))', T`p > α → no evidence against normality`, 'resid-checks'],
      [T`Are predictors redundant?`, T`[[vif]]`, 'vif(model), imcdiag(model, method = "VIF")', T`VIF > 5 (or 10) → act`, 'collin-influence'],
      [T`Is one point steering the fit?`, T`[[cooks]], [[leverage]]`, 'cooks.distance(), hatvalues()', T`$D_i > 1$ influential; $h_i > 2p/n$ look`, 'collin-influence'],
      [T`Which power of Y fixes the spread?`, T`[[box-cox]]`, 'boxcox(model)', T`A simple λ inside the 95% interval`, 'boxcox'],
    ],
  },
  logistic: {
    title: 'Logistic regression', short: 'Logistic', lec: 'L07–L09', fam: 'logistic', visual: 'logistic',
    question: 'How does the chance of a yes/no outcome depend on predictors?',
    description: 'Model a probability, read odds ratios, test terms with Wald and LRT, compare models, classify.',
    lectures: ['L07', 'L08', 'L09'],
    segments: ['log-scales', 'log-coef', 'log-wald-one', 'log-cat', 'log-prob', 'log-multi', 'log-lrt', 'log-measures', 'log-interact', 'log-assume'],
    flow: [
      { name: 'Set up', note: 'Why a new model?', steps: [['log-scales', 'Binary Y: probability, odds, log-odds'], ['log-assume', 'Binary Y, independent rows']] },
      { name: 'Fit and read', note: 'Estimate and interpret', steps: [['log-coef', 'glm() and odds ratios'], ['log-cat', 'Factors and baselines']] },
      { name: 'Test', note: 'Which terms matter?', steps: [['log-multi', 'Overall test first'], ['log-wald-one', 'One coefficient: Wald'], ['log-lrt', 'Groups of terms: LRT']] },
      { name: 'Build and compare', note: 'Which model?', steps: [['log-interact', 'Interactions, hierarchy'], ['log-measures', 'AIC, ROC and AUC'], ['log-assume', 'VIF on main effects']] },
      { name: 'Use', note: 'Probabilities and classes', steps: [['log-prob', 'Predict p̂'], ['log-measures', 'Choose a threshold']] },
    ],
    loop: T`Same shape as linear regression: overall test, then individual terms, then compare candidate models. Only the tools change: Wald and LRT instead of F and t, AIC and AUC instead of $R^2_{adj}$.`,
    which: [
      [T`Is my response binary?`, T`[[binary-y]]`, 'table(df$y)', T`Two outcomes → glm(), not lm()`, 'log-scales'],
      [T`How do I fit the model?`, T`[[mle]] via [[glm]]`, 'glm(y ~ x, family = "binomial")', T`Coefficients are on the log-odds scale`, 'log-coef'],
      [T`How much do the odds change per unit of X?`, T`[[odds-ratio]]`, 'exp(coef(m))', T`> 1 raises the odds, < 1 lowers them`, 'log-coef'],
      [T`Range for that odds ratio?`, T`[[ci-logit]]`, 'exp(confint(m))', T`Excludes 1 → evidence of an effect`, 'log-coef'],
      [T`Does p depend on this one X?`, T`[[wald]]`, 'summary(m), wald.test(Terms = k)', T`p < α → yes, given the others`, 'log-wald-one'],
      [T`Does p depend on any X at all?`, T`[[wald-overall]]`, 'wald.test(Terms = 2:(k+1))', T`df = number of slopes tested`, 'log-multi'],
      [T`Do the extra terms improve a nested model?`, T`[[lrt]]`, 'lrtest(reduced, full)', T`p < α → keep the full model`, 'log-lrt'],
      [T`Which of two models (nested or not)?`, T`[[aic]], [[auc]]`, 'AIC(m), auc(roc(...))', T`Smaller AIC, larger AUC`, 'log-measures'],
      [T`Does X₁'s effect depend on X₂?`, T`[[wald]] or [[lrt]] on $X_1X_2$`, 'lrtest(main, main + A:B)', T`Keep both main effects if it stays`, 'log-interact'],
      [T`What's the chance for this case?`, T`[[logistic-fn]]`, 'predict(m, nd, type = "response")', T`Compare $\hat p$ with a cut-off`, 'log-prob'],
      [T`Are predictors redundant?`, T`[[vif]]`, 'imcdiag(m, method = "VIF")', T`On main effects only`, 'log-assume'],
    ],
  },
},

/* ===================================================================
   LINEAR REGRESSION
   =================================================================== */
segments: {

'slr': { track: 'linear', lec: 'L01', title: 'Simple regression recap', sub: 'SST = SSR + SSE, R² and MSE',
  q: T`How much of the variation in Y does a straight line explain, and how noisy is what's left?`,
  lead: T`L01 opens by revisiting the one-predictor model from DATA 602. Everything in multiple regression reuses three numbers from it: the total variation in $Y$ (SST), the part the line explains (SSR) and the part it leaves (SSE). Get these straight once and every later test is a ratio of them.`,
  from: [],
  parts: [
    { t: 'The model and the fitted line', s: 'Pattern plus noise',
      body: T`<p>The population model is $Y=\beta_0+\beta_1X+\varepsilon$. The mean of $Y$ at a given $X$ is $E(Y)=\beta_0+\beta_1X$: that line is the <b>pattern</b>, and $\varepsilon$ is the <b>noise</b>, the part of $Y$ that $X$ doesn't explain. Writing $E(Y)$ without $\varepsilon$ quietly assumes the errors average to zero.</p><p>[[lse|Least squares]] estimates $\hat\beta_0$ and $\hat\beta_1$, giving the fitted line $\hat Y=\hat\beta_0+\hat\beta_1X$. The hat always means "estimated from this sample".</p>` },
    { t: 'Three sums of squares', s: 'Compare a flat line with the fitted line',
      body: T`<p>Think of two ways to predict $y$. The lazy way is a flat line at $\bar y$, the mean of the observed $y$s. The better way is the fitted line. The three sums of squares compare them:</p>`,
      table: [['Sum', 'Formula', 'What it measures'],
        [T`[[sst|SST]]`, T`$\sum(y_i-\bar y)^2$`, 'Total spread around the flat line: all the variation there is'],
        [T`[[ssr|SSR]]`, T`$\sum(\hat y_i-\bar y)^2$`, 'How far the fitted line moves away from the flat line: the explained part'],
        [T`[[sse|SSE]]`, T`$\sum(y_i-\hat y_i)^2$`, 'What is still left around the fitted line: the unexplained part']],
      f: T`$$SST=SSR+SSE$$`,
      fig: 'toddler-ss',
      after: T`<p>In the chart, switch between the three views. The SST bars are the SSR bars and the SSE bars put together.</p>` },
    { t: 'R² is a share, not a correlation', s: 'Coefficient of determination',
      body: T`<p>$R^2=SSR/SST$ is the share of the total variation in $Y$ that the line explains: how much better the fitted line does than the flat line at $\bar y$. For the toddlers, $R^2=102.81/118.20=0.870$, so age explains about 87% of the variation in height.</p>`,
      heads: T`L01 calls $R^2$ the "sample correlation coefficient". It isn't: the correlation is $r$, and $R^2$ is the coefficient of determination. They are linked only with one predictor, where $R^2=r^2$.` },
    { t: 'MSE estimates σ²', s: 'Why divide by n − 2',
      body: T`<p>The [[mse|mean squared error]] $MSE=SSE/(n-2)$ estimates $\sigma^2$, the variance of $\varepsilon$: how spread out the points are around the true line. You divide by $n-2$ rather than $n$ because two parameters, $\beta_0$ and $\beta_1$, were estimated from the same data. Each estimate uses up one [[df|degree of freedom]].</p>`,
      f: T`$$MSE=\frac{SSE}{n-p-1}\qquad S_e=\sqrt{MSE}$$`,
      sym: [[T`$n$`, 'number of observations'], [T`$p$`, 'number of predictors (1 in simple regression, so $n-2$)'], [T`$S_e$`, 'residual standard error: the typical miss, in the units of Y']],
      decide: T`The subtracted number counts <b>parameters</b>, not predictors: $p$ slopes plus the intercept. With $p$ predictors, every t-test, t-interval and $S_e$ in L01 uses $n-p-1$ degrees of freedom.` },
  ],
  example: { t: 'Toddler heights (L01)', steps: [
    T`Twelve toddlers: $X$ = age in months, $Y$ = height in cm. Least squares gives $\hat Y = 60.249 + 0.848X$.`,
    T`$SST = 118.20$, $SSR = 102.81$, $SSE = 15.39$, and $102.81 + 15.39 = 118.20$.`,
    T`$R^2 = 102.81/118.20 = 0.870$: age explains about 87% of the variation in height.`,
    T`$MSE = 15.39/(12-2) = 1.54$, so $S_e = \sqrt{1.54} = 1.24$ cm: heights typically sit about 1.2 cm from the line.`],
    code: T`toddler = data.frame(age    = c(18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29),
                     height = c(76.1, 75.0, 78.1, 78.2, 78.8, 79.7, 82.1, 81.1, 81.2, 81.8, 82.8, 87.2))
m = lm(height ~ age,      # response ~ predictor
       data = toddler)
anova(m)                  # SSR (age row) and SSE (Residuals row)
summary(m)$r.squared      # R^2 = SSR / SST
sigma(m)                  # S_e = sqrt(SSE / (n - 2))` },
  practice: [
    { q: T`With $p$ predictors plus an intercept, what replaces the $n-2$ in MSE, and why?`, a: T`$n-p-1$. The subtracted number counts the parameters estimated: $p$ slopes plus the intercept. Advertising has $n = 200$, $p = 3$, so 196 df.` },
    { q: T`A fitted model has $R^2 = 0$. What is SSR, and what does the fitted line look like?`, a: T`SSR = 0, so SSE = SST: the fitted line is exactly the flat line at $\bar y$ (slope estimate 0).` },
    { q: T`For a least-squares fit with an intercept, can SSE ever be larger than SST?`, a: T`No. SST = SSR + SSE with SSR ≥ 0, so SSE ≤ SST, with equality only when SSR = 0. A near-useless predictor gets close: L03's gender model has $R^2$ almost 0 and $R^2_{adj} = -0.002$.` },
  ] },

'mlr': { track: 'linear', lec: 'L01', title: 'The multiple regression model', sub: 'Least squares, "holding others constant", CIs',
  q: T`What does each predictor do to the mean of Y, once the others are accounted for?`,
  from: ['lin-setup', 'lin-fit'],
  lead: T`One model with every predictor beats a string of simple regressions, because each coefficient then measures its predictor's effect with the others held fixed. This segment frames the problem, fits the first-order model, reads each coefficient and puts an interval on it. Nothing is tested yet.`,
  parts: [
    use('lin-setup', 0), use('lin-setup', 1), use('lin-setup', 2), use('lin-setup', 3),
    use('lin-fit', 0, { fig: null }),
    { t: 'Least squares with many predictors', s: 'The matrix form',
      body: T`<p>With several predictors the fitted line becomes a plane (or a hyperplane), and least squares picks the one that minimises SSE. The solution is written $\hat\beta=(X'X)^{-1}X'y$. The design matrix $X$ has one row per observation and one column per term; its first column is all 1s, and that column is the intercept. That's also why the intercept uses up a degree of freedom: it's a column the model has to fit.</p>`,
      heads: T`In L01's matrix display the $y$ vector should end at $y_n$, not $y_p$: there is one $y$ per observation, not per predictor.` },
    use('lin-fit', 1), use('lin-fit', 2),
    { t: 'Why a predictor can change its story', s: 'Borrowed credit',
      body: T`<p>On its own, newspaper looks useful (simple regression p ≈ 0.001). In the full model its coefficient is about 0 and its interval contains 0. The reason is that newspaper and radio budgets are <b>correlated</b>: markets that spend on radio also tend to spend on newspaper. In the simple regression, newspaper picks up radio's effect because it moves with radio. Once radio is in the model and held constant, that borrowed credit goes back to radio and nothing is left for newspaper.</p><p>So newspaper isn't weak "compared with" the others. It was standing in for radio. [[select|Model selection]] calls this lever 3 of [[three-levers|the three levers]].</p>` },
    use('lin-fit', 3),
  ],
  exampleFrom: 'lin-fit',
  practice: [
    { q: T`L01 Practice 1: the fitted model is $\widehat{Biomass}=67.76\,X_{drivingTime}$ (mg, minutes). Which are true? (a) +0.0678 g per minute; (b) driving time rises per 0.0676 g; (c) +67.76 mg per minute; (d) +67,776 mg per minute.`, a: T`(a) and (c). 67.76 mg is 0.06776 g, which rounds to 0.0678 g. (b) reverses the roles of X and Y.` },
    { q: T`Why does newspaper look useful alone but useless in the full Advertising model?`, a: T`Newspaper and radio budgets are correlated, so alone it takes credit for radio's effect. Holding radio constant removes that borrowed credit.` },
    { q: T`The condo data (L01 Practice 2) has $n = 15$ and four predictors. What df does the t critical value for the CIs use?`, a: T`$15 - 4 - 1 = 10$.` },
  ] },

'test-order': { track: 'linear', lec: 'L01', title: 'The testing order', sub: 'Global F → individual t → partial F',
  q: T`Is the model useful at all, which predictors earn their place, and can a group of them go together?`,
  from: ['lin-global', 'lin-predictors'],
  lead: T`L01 runs three tests, and each one answers a narrower question than the one before. Run them in this order: there's no point asking which predictor matters until you know that at least one does.`,
  parts: [
    { t: 'The three tests at a glance', s: 'Each narrower than the last',
      table: [['Step', 'Question', 'Hypotheses', 'Statistic', 'df'],
        [T`1. [[global-f|Global F]]`, 'Is the model useful at all?', T`$H_0:\beta_1=\dots=\beta_p=0$`, T`$F=\frac{SSR/p}{SSE/(n-p-1)}$`, T`$p,\;n-p-1$`],
        [T`2. [[t-test|Individual t]]`, T`Does $X_j$ add anything, given the others?`, T`$H_0:\beta_j=0$`, T`$t=\hat\beta_j/S_{\hat\beta_j}$`, T`$n-p-1$`],
        [T`3. [[partial-f|Partial F]]`, T`Does a subset of $q$ predictors add anything?`, T`$H_0$: those $q$ $\beta$s $=0$`, 'see below', T`$q,\;n-p-1$`]],
      body: T`<p>Why go global first? Each t-test at α = 0.05 has a 5% chance of a false positive, so with enough predictors something looks significant by luck. The global F asks the whole question in <b>one</b> test at <b>one</b> α.</p>` },
    use('lin-global', 0), use('lin-global', 1), use('lin-global', 2), use('lin-global', 3),
    use('lin-predictors', 0), use('lin-predictors', 1),
    { t: 'When t and partial F agree', s: 'F = t² for one term',
      body: T`<p>Testing newspaper both ways gives $t=-0.177$ and partial $F=0.031$, and $(-0.177)^2=0.031$. With one coefficient ($q = 1$) the two are the same test, so their p-values are identical (0.86). Partial F earns its keep when you drop <b>several</b> terms at once, or a whole multi-level factor.</p>`,
      decide: T`Partial F's denominator is the <b>full</b> model's MSE, so the denominator df is the full model's $n-p-1$. The numerator df is the number of terms dropped.`,
      heads: T`In L01 the reduced model's ANOVA table shows error df = 193. It should be 197 (200 − 2 − 1); the F calculation underneath does use 197. Also, in the simple-regression hypotheses at the top of L01, $H_A$ says "cannot" where it should say "can".` },
    use('lin-predictors', 2),
  ],
  exampleFrom: 'lin-predictors',
  practice: [
    { q: T`Why does the global F-test come before the individual t-tests?`, a: T`Multiple testing: many t-tests at α = 0.05 will flag something by chance. The global F asks "is anything useful?" in a single test at a single α. If it fails, stop.` },
    { q: T`Newspaper has $t = -0.177$ and partial $F = 0.031$. How are they related?`, a: T`$F = t^2$. With one coefficient the partial F-test and the t-test are the same test, so the p-values match.` },
    { q: T`Condo model, $n = 15$, four predictors. You test dropping floors and bedrooms together. What are the numerator and denominator df?`, a: T`Numerator $q = 2$. Denominator is the <b>full</b> model's df: $15 - 4 - 1 = 10$ (not 12).` },
    { q: T`The global F has p ≈ 0, but five of ten t-tests have p > 0.5. Contradiction?`, a: T`No. One useful X can carry the global F. Also, correlated X's can each look weak individually (they split the credit) while being clearly useful together.` },
  ] },

'fit-predict': { track: 'linear', lec: 'L01', title: 'Model fit and prediction', sub: 'R²adj, Sₑ, confidence vs prediction intervals',
  q: T`How well does the model fit, and how do I put a range on a prediction?`,
  from: ['lin-fit-quality', 'lin-predict'],
  lead: T`Two fit measures, $R^2_{adj}$ and $S_e$, rank models that have already passed their tests. Then the fitted model is used: a point prediction, plus either a confidence interval for the mean or a prediction interval for one new case.`,
  parts: [
    use('lin-fit-quality', 0), use('lin-fit-quality', 1), use('lin-fit-quality', 2),
    { t: 'R²adj and Sₑ always agree', s: 'Both built on MSE',
      body: T`<p>Both measures use $MSE=SSE/(n-p-1)$. Since SST is fixed for a dataset, a lower $S_e$ always means a higher $R^2_{adj}$, so they always rank models the same way. But $S_e$ is never $1-R^2_{adj}$: for the salary data, $1-0.744=0.256$ while $S_e=0.131$.</p>`,
      table: [['Advertising model', T`$R^2$`, T`$R^2_{adj}$`, T`$S_e$`], ['TV + radio + newspaper', '0.8972', '0.8956', '1.686'], ['TV + radio', '0.8972', '<b>0.8962</b>', '<b>1.681</b>']],
      after: T`<p>Plain $R^2$ can't tell the two apart; $R^2_{adj}$ and $S_e$ both prefer dropping newspaper, agreeing with the partial F-test.</p>` },
    use('lin-predict', 0), use('lin-predict', 1), use('lin-predict', 2),
    { t: 'What happens as n grows', s: 'The PI levels off',
      body: T`<p>The prediction's squared standard error has two pieces: $SE_{PI}^2=SE_{fit}^2+S_e^2$. More data shrinks $SE_{fit}$ (where the line is) toward 0, so the CI shrinks toward zero width. The scatter of individual cases, $\sigma$, doesn't shrink, so the PI levels off at about $\pm1.96\sigma$. For Advertising at TV = 200, radio = 20, the CI half-width is 0.28 and the PI half-width 3.33; almost all of the PI comes from $S_e$ (1.97 × 1.681 ≈ 3.31).</p>` },
  ],
  example: { t: 'Advertising: TV = 200, radio = 20 (L01)', steps: [
    T`Reduced model: $\widehat{Sale}=2.921+0.04575\,X_{tv}+0.18799\,X_{radio}$, with $S_e=1.681$ (thousands of units).`,
    T`Point prediction: $2.921+0.04575(200)+0.18799(20)=15.83$ thousand units.`,
    T`95% CI for the <b>mean</b> sales of all such markets: 15.55 to 16.11.`,
    T`95% PI for <b>one</b> such market: 12.50 to 19.16. Wider, because it adds one market's own scatter.`],
    code: T`newdata = data.frame(tv = 200,         # TV budget ($1000s)
                     radio = 20)       # radio budget ($1000s)
predict(reduced_model, newdata,
        interval = "confidence",       # CI for the mean response
        level = 0.95)
predict(reduced_model, newdata,
        interval = "predict",          # PI for one new market
        level = 0.95)` },
  practice: [
    { q: T`You add a predictor. $R^2$ goes up but $R^2_{adj}$ goes down. What does that say about the new predictor?`, a: T`It explained a little more variation (R² can't fall) but not enough to pay for the degree of freedom it used: it adds close to nothing. $S_e$ must have risen too.` },
    { q: T`Interpret $S_e = 1.681$ for the reduced Advertising model.`, a: T`For markets with given TV and radio budgets, actual sales typically land about 1.681 thousand units (≈ 1,681 units) above or below the model's prediction.` },
    { q: T`L01 Practice 5: (c) the list price for <i>a</i> condo with 1,100 sq ft, 2 floors, 2 baths; (d) what condos like that are <i>typically</i> listed for. CI or PI?`, a: T`(c) one condo → PI. (d) the typical (mean) price → CI.` },
    { q: T`If $n$ grew to a million, what would happen to the CI and the PI?`, a: T`The CI shrinks toward zero width. The PI shrinks a little and then levels off at about $\pm1.96\sigma$, because individual scatter doesn't go away.` },
  ] },

'interact': { track: 'linear', lec: 'L02', title: 'Interaction between two quantitative predictors', sub: 'A slope that depends on another variable',
  q: T`Does the effect of one predictor depend on the value of another?`,
  from: ['lin-interact'],
  lead: T`The first-order model forces parallel lines: a one-unit rise in $X_1$ always changes the mean of $Y$ by $\beta_1$, whatever $X_2$ is. An interaction term $X_1X_2$ lets that slope change with $X_2$. This segment writes the model, tests the product term, reads the changing slope and explains why the main effects stay.`,
  parts: [
    use('lin-interact', 0), use('lin-interact', 1), use('lin-interact', 2),
    { t: 'Keep the units straight', s: 'A common slip',
      body: T`<p>At radio = 20 the TV slope is $0.0191+0.0011(20)=0.0411$ thousand units, about 41 units per extra \$1,000 of TV. Keep every term on the same scale: adding 0.0191 (thousands) to 1.1 (units) mixes scales. The interaction model and the additive model agree at radio ≈ 24; below that TV does worse than the additive model's 45.75 units, above it TV does better.</p>`,
      heads: T`One line in L02 gives the TV effect "in \$s". Sales are in thousands of units, so the effect is in units.` },
    use('lin-interact', 3),
    { t: 'Write the formula correctly in R', s: '* versus :',
      table: [['Formula', 'What R fits'], [T`<code>sale ~ tv:radio</code>`, 'Only the product term, no main effects (breaks the hierarchical principle)'], [T`<code>sale ~ tv*radio</code>`, 'tv + radio + tv:radio ✓'], [T`<code>sale ~ (tv + radio)^2</code>`, 'The same as tv*radio'], [T`<code>sale ~ tv + radio</code>`, 'Additive model, no interaction']] },
  ],
  exampleFrom: 'lin-interact',
  practice: [
    { q: T`Clock model: $\widehat{Price}=320+1\,Age-93\,Bids+1.5\,Age\cdot Bids$. What is the slope of Age when Bids = 0, and is it worth interpreting?`, a: T`$1+1.5(0)=1$. Not worth interpreting: every auction had bids, so Bids = 0 is outside the data. In an interaction model $\beta_1$ alone is the slope only where the other variable is 0.` },
    { q: T`Advertising with radio = \$20k: how many extra units does an extra \$1,000 of TV bring?`, a: T`$0.0191+0.0011(20)=0.0411$ thousand ≈ 41 units, less than the additive model's 45.75.` },
    { q: T`The product term has p ≈ 0 and $X_2$'s main effect has p = 0.40. Drop $X_2$?`, a: T`No. The hierarchical principle keeps both main effects whenever their interaction stays: dropping one changes what the interaction coefficient measures.` },
    { q: T`Which formula fits both main effects plus the interaction: <code>tv:radio</code>, <code>tv*radio</code>, <code>tv + radio</code>?`, a: T`<code>tv*radio</code>. <code>:</code> gives only the product.` },
  ] },

'dummies': { track: 'linear', lec: 'L03', title: 'Dummy variables', sub: 'k levels → k − 1 dummies, one baseline',
  q: T`How does a categorical predictor enter a regression, and what do its coefficients mean?`,
  from: ['lin-categorical'],
  lead: T`A category has no units, so it can't have a slope. It enters as 0/1 dummy variables, and every dummy coefficient is a difference from the baseline level. This segment covers two levels, several levels, two categorical predictors together, and the R mechanics.`,
  parts: [
    use('lin-categorical', 0),
    { t: 'Why k − 1 and not k', s: 'The intercept column',
      body: T`<p>With an intercept, $k$ dummies would add up row by row to the column of 1s in $X$. The columns would be perfectly redundant, $X'X$ couldn't be inverted, and least squares would break down. Leaving one level out (the [[baseline]]) fixes it, and that level's mean becomes the intercept.</p>` },
    use('lin-categorical', 1),
    { t: 'Two categorical predictors together', s: 'Each coefficient against its own baseline',
      body: T`<p>Salary on rank and department (baselines: Assistant, Family Studies):</p>`,
      table: [['Coefficient', 'Correct reading'], [T`$\hat\beta_0 = 34.05$`, 'Mean salary, Assistant Prof in Family Studies'], [T`$\hat\beta_1 = 13.21$`, 'Associate − Assistant, same department'], [T`$\hat\beta_2 = 15.19$`, 'Full − <b>Assistant</b>, same department'], [T`$\hat\beta_3 = 10.50$`, 'Biology − Family Studies, same rank'], [T`$\hat\beta_4 = 13.35$`, 'Business − <b>Family Studies</b>, same rank']],
      after: T`<p>A difference between two non-baseline levels is the difference of their coefficients: Business − Biology = 13.35 − 10.50 = 2.85.</p>`,
      heads: T`L03 reads $\hat\beta_2$ as "Full vs Associate" and $\hat\beta_4$ as "Business vs Biology". Both are wrong: each coefficient compares with its own variable's baseline. The section headed "Dummy Coding with 3 Levels" actually shows two 2-level variables (gender and married); the real 3-level example is the salary data.` },
    { t: 'R mechanics that cause errors', s: 'factor(), relevel(), newdata',
      table: [['Situation', 'What happens'], [T`<code>lm(salary ~ rank)</code> with rank coded 1/2/3`, 'One slope (7.68): every step up is forced to be equal'], [T`<code>lm(salary ~ factor(rank))</code>`, 'Two dummies, each step its own size ✓'], [T`<code>relevel(factor(dept), ref = "2")</code>`, 'Makes level "2" (Biology) the baseline'], [T`<code>factor ... has new level yes</code>`, T`newdata has a value the model never saw; levels are case-sensitive ("yes" ≠ "Yes")`], [T`<code>ols_step_*</code> with <code>factor()</code> in the formula`, 'Can fail: convert the column once with df$x = factor(df$x), then leave factor() out']],
      code: T`salary.df$rank = factor(salary.df$rank)   # store rank as categories in the data
salary.df$dept = factor(salary.df$dept)
model = lm(salary ~ rank + dept,           # no factor() needed in the formula now
           data = salary.df)` },
  ],
  example: { t: 'Credit balance by gender (L03)', steps: [
    T`$\widehat{Balance}=509.80+19.73\,X_{Female}$, with Male as the baseline.`,
    T`$\hat\beta_0 = 509.80$ is the mean balance for males; $\hat\beta_0+\hat\beta_1 = 529.53$ is the female mean; $\hat\beta_1 = 19.73$ is the difference.`,
    T`$t = 0.43$, $p = 0.67$: no evidence that balance differs by gender. $F = 0.18 = t^2$ and $R^2_{adj} = -0.002$.`,
    T`This t-test on $\beta_1$ is exactly the pooled two-sample t-test from DATA 602.`] },
  practice: [
    { q: T`Using the rank + dept model, what is the predicted salary of a Full Prof in Business?`, a: T`$34.05+15.19+13.35=62.59$ (\$1000s).` },
    { q: T`Predicted salary difference between Business and Biology for professors of the same rank?`, a: T`$13.35-10.50=2.85$ (\$1000s). No single coefficient gives it; subtract the two.` },
    { q: T`You forget <code>factor()</code> and run <code>lm(salary ~ rank)</code>. How many coefficients does rank get, and what does the model wrongly assume?`, a: T`One. It treats rank as the number 1, 2, 3, forcing Assistant→Associate to equal Associate→Full.` },
  ] },

'dummy-interact': { track: 'linear', lec: 'L03', title: 'Dummy × quantitative interaction', sub: 'Different intercepts, different slopes',
  q: T`Do two groups have different lines, and is the difference in height, in slope, or both?`,
  from: [],
  lead: T`A dummy on its own shifts the intercept: parallel lines. A dummy × quantitative product also lets the slope differ: separate lines. Fitting the one interaction model gives the same two lines as fitting a separate regression to each group, plus a test of whether the slopes really differ.`,
  parts: [
    use('lin-categorical', 2),
    { t: 'Read the two lines off the output', s: 'Intercept from the dummy, slope from the product',
      table: [['Group', 'Intercept', 'Slope of Income'], ['Non-student', T`$\hat\beta_0=200.62$`, T`$\hat\beta_1=6.218$`], ['Student', T`$\hat\beta_0+\hat\beta_2=677.30$`, T`$\hat\beta_1+\hat\beta_3=4.219$`]],
      body: T`<p>The dummy's main effect ($\beta_2$) moves the <b>intercept</b> and the interaction ($\beta_3$) moves the <b>slope</b>.</p>`,
      heads: T`L03 gives the student intercept as 667.29; it is 677.30 (200.62 + 476.68). The non-student intercept is $\hat\beta_0$, not $\hat\beta_1$.` },
    { t: 'Test before you believe the picture', s: 'What the notes don\'t check',
      table: [['Model', 'Product term p-value', T`$R^2_{adj}$`], ['Additive (parallel lines)', '—', '0.2738'], ['Interaction (separate slopes)', '<b>0.249</b>', '0.2744']],
      body: T`<p>The lines look different on the plot, but the product term isn't significant: the data don't support different slopes, so the additive model is enough here. Non-parallel lines on a plot are not evidence of interaction until the t-test on $\beta_3$ says so.</p>`,
      decide: T`Test the product term. p > α → no evidence the slopes differ; keep the additive (parallel lines) model.` },
  ],
  practice: [
    { q: T`In the interaction model, what does $\hat\beta_2 = 476.68$ (the Student dummy) describe?`, a: T`The student − non-student gap in mean balance at Income = 0. With the product term in, it's only the intercept gap, not "the" student effect.` },
    { q: T`The two fitted lines on a plot cross. Does that prove an interaction?`, a: T`No. Only the t-test on the product term can say. Here p = 0.249, so there's no evidence the slopes differ.` },
  ] },

'poly': { track: 'linear', lec: 'L03', title: 'Polynomial (higher-order) models', sub: 'Curves that are still linear models',
  q: T`What if the relationship bends?`,
  from: ['lin-higher'],
  lead: T`Adding $X^2$ (and maybe $X^3$) lets the fitted line bend. The model is still "linear" because it's linear in the $\beta$s: $X^2$ is just another column. This segment fits increasing powers, tests the top one, and covers the I() wrapper that R needs.`,
  parts: [
    use('lin-higher', 0),
    { t: 'Interpreting a quadratic', s: 'Read the sign of β₂',
      table: [['Term', 'Meaning'], [T`$\hat\beta_0$`, 'Predicted Y at X = 0, only if 0 is in the data range'], [T`$\hat\beta_1$`, 'No longer a slope; no useful meaning on its own'], [T`$\hat\beta_2$`, 'Read its sign: + opens upward (concave up), − opens downward']],
      heads: T`L03 has "relating Y to 1" where it means "relating Y to X", and the figures it refers to are missing from the file.` },
    { t: 'Why R needs I()', s: '^ means crossing inside a formula',
      body: T`<p>Inside an R formula, <code>^</code> means interaction crossing, as in <code>(tv + radio)^2</code>. So <code>X^2</code> crosses X with itself, which is just X again, and <code>lm(Y ~ X + X^2)</code> fits only <code>Y ~ X</code>. <code>I()</code> tells R to treat what's inside as ordinary arithmetic.</p>`,
      code: T`lm(IGG ~ MAXOXY +          # the linear term
         I(MAXOXY^2),         # I() makes ^ mean "power"
   data = aero.df)` },
    use('lin-higher', 1),
    { t: 'Rules for powers', s: 'Hierarchy and range',
      body: T`<ul><li><b>Hierarchy again:</b> if you keep $X^3$, keep $X$ and $X^2$, whatever their p-values.</li><li><b>Judge the highest power only.</b> $X$, $X^2$ and $X^3$ are always strongly correlated, so the lower terms' p-values are unreliable; the top term's test is not affected.</li><li><b>Don't extrapolate.</b> Polynomials shoot off to ±∞ quickly outside the data.</li></ul>`,
      decide: T`To drop $X^4$, use the t-test on $\beta_4$ in the quartic model (or the partial F, which is identical for one term). $R^2_{adj}$ is a fit measure, not a formal test.` },
  ],
  example: { t: 'Aerobic fitness and IgG (L03)', steps: [
    T`$Y$ = IgG, $X$ = maximal oxygen uptake, n = 30 (the chart shows the 89-point version).`,
    T`SSE: linear 3,528,599 → quadratic 2,743,611 → cubic 2,174,373 → quartic 2,149,649. The last drop (24,724) is tiny.`,
    T`The notes pick the cubic: highest $R^2_{adj}$ (0.84), lowest $S_e$ (159.9). Going to the quartic isn't worth the degree of freedom.`] },
  practice: [
    { q: T`What does <code>lm(Y ~ X + X^2)</code> actually fit?`, a: T`<code>Y ~ X</code>. Inside a formula <code>X^2</code> is X crossed with itself, which is X. Use <code>I(X^2)</code>.` },
    { q: T`The quadratic aerobic model has $\hat\beta_2=+0.4508$. What shape is the curve?`, a: T`Concave up (opens upward).` },
    { q: T`"$Y=\beta_0+\beta_1X+\beta_2X^2$ isn't a linear model because it's a curve." Correct this.`, a: T`It is linear in the $\beta$s: each $\beta$ multiplies a column. Something like $e^{\beta_1X}$ would make it non-linear.` },
  ] },

'select': { track: 'linear', lec: 'L04', title: 'Model selection: procedures and criteria', sub: 'Stepwise, forward, backward, best subsets',
  q: T`With many candidate predictors, which subset should the model keep?`,
  from: ['lin-select'],
  lead: T`Ten candidate predictors give $2^{10}-1=1{,}023$ main-effects models, too many to compare by hand. L04 gives two kinds of search: p-value procedures that add or drop one variable at a time, and best subsets, which scores every model. Both search main effects only; interactions and powers come after.`,
  parts: [
    use('lin-select', 0),
    use('lin-select', 1),
    { t: 'Why p_remove is looser than p_enter', s: 'A buffer zone',
      body: T`<p>Stepwise uses two cutoffs: <code>p_enter</code> is the bar a new X must clear to get in; <code>p_remove</code> is how bad an X already in must get to be thrown out. Flip them (enter 0.3, remove 0.1) and a variable with p = 0.2 enters, is removed on the next re-check, re-enters, and so on forever. Keeping <code>p_remove</code> looser stops the algorithm cycling.</p>` },
    use('lin-select', 2),
    { t: 'The procedures side by side', s: 'How each one moves',
      table: [['Procedure', 'Starts with', 'Each round', 'Stops when'], ['Forward', 'No X', 'Adds the X with the smallest p', 'No remaining X has p < p_val'], ['Backward', 'All X', 'Drops the X with the largest p', 'Every remaining X has p < p_val'], ['Stepwise', 'No X', 'Adds the best, then re-checks those already in', 'Nothing enters or leaves'], ['Best subsets', 'Every combination', 'Fits them all; best model of each size', 'You choose from the table']],
      body: T`<p>Backward needs the full model to be estimable, so it needs more rows than coefficients ($n > p + 1$). With 50 candidates and 40 rows it can't start; forward and stepwise still can. Backward removes one variable per round because p-values change as neighbours leave: international responsibility sat at 0.196 in the full model, drifted to 0.201 once others were gone, and was dropped.</p>` },
    { t: 'The three levers', s: 'Why a variable\'s t-value moves',
      body: T`<p>A variable's t-value isn't a fixed property; it depends on who else is in the model. Write it out:</p>`,
      f: T`$$t_j=\frac{\hat\beta_j}{SE(\hat\beta_j)}\qquad SE(\hat\beta_j)=\frac{S_e}{\sqrt{S_{jj}\,(1-R_j^2)}}=S_e\sqrt{\frac{VIF_j}{S_{jj}}}$$`,
      sym: [[T`$S_e$`, 'the model\'s background noise'], [T`$S_{jj}=\sum(x_{ij}-\bar x_j)^2$`, T`the spread of $X_j$ itself; fixed by the data`], [T`$R_j^2$`, T`$R^2$ from predicting $X_j$ from the other X's: how much of $X_j$ they already contain`]],
      table: [['Lever', 'Moves', 'Triggered when a new Z…', T`Effect on $t_j$`], ['1. Noise', T`$S_e$`, 'explains new variation in Y', 'up'], ['2. Overlap', T`$1-R_j^2$ (VIF)`, T`is correlated with $X_j$`, 'down'], ['3. Borrowed credit', T`$\hat\beta_j$`, T`is correlated with $X_j$ and affects Y`, 'down']],
      after: T`<p>Lever 1 is why experience got <i>stronger</i> when bonus entered: $S_e$ fell from 0.161 to 0.131, experience's SE from 0.00221 to 0.00180, and its t rose from 12.6 to 15.1. Levers 2 and 3 only switch on when predictors are correlated; that's when forward and stepwise end with different models (an early winner made redundant by a later arrival). Lever 2 is exactly what [[vif|VIF]] measures in L05.</p>` },
    { t: 'The scoring criteria', s: 'Fit plus a penalty for size',
      body: T`<p>Best subsets needs a score. Each one is "how well it fits + a penalty for size"; they differ in the penalty. Between models of the <b>same size</b> every score ranks by SSE alone, so best subsets picks the lowest-SSE model per size and uses the penalised scores only to choose between sizes.</p>`,
      table: [['Score', 'Penalty', 'Better when'], [T`$R^2$`, 'None', 'Never use it to choose a size: it always rises'], [T`$R^2_{adj}$ / $S_e$`, 'Mild (degrees of freedom)', 'Higher / lower'], [T`[[cp|Mallows Cp]]`, 'Moderate', T`Close to $p+1$ (its own size), with $p$ small`], [T`[[aic|AIC]]`, '2 per parameter', 'Lower'], [T`[[bic|BIC]]`, T`$\ln n$ per parameter`, 'Lower; tends to pick smaller models']],
      f: T`$$C_p=\frac{SSE_p}{MSE_{full}}+2(p+1)-n\qquad AIC=n\ln\!\left(\tfrac{SSE}{n}\right)+2m\qquad BIC=n\ln\!\left(\tfrac{SSE}{n}\right)+m\ln n$$`,
      sym: [[T`$p$`, 'predictors in the model being scored'], [T`$m$`, T`number of $\beta$s, including the intercept`], [T`$MSE_{full}$`, 'the full model\'s MSE, its estimate of pure noise']],
      heads: T`L04's Mallows formula is mistyped as $SSE_p/SSE_k$ and switches between "close to p" and "close to k + 1". Use the version above and compare each model with its <b>own</b> $p+1$. Also, L04 writes "$R^2_{adj}=1-RSE/SST$", which is sloppy: $S_e$ is never $1-R^2_{adj}$.` },
    use('lin-select', 3),
    use('lin-select', 4),
  ],
  exampleFrom: 'lin-select',
  practice: [
    { q: T`Forward and stepwise ended with the same model on the salary data. Why did stepwise's re-check never remove anything, and when would they differ?`, a: T`Every variable already in had p between $10^{-22}$ and 0.00015, nowhere near 0.3. They differ when predictors are correlated: a later arrival makes an early winner redundant (levers 2 and 3); stepwise drops it, forward is stuck with it.` },
    { q: T`Ten useless X's, <code>p_enter = 0.1</code>. Roughly what is the chance at least one gets in on round 1?`, a: T`Each sneaks in with probability 0.1, so none do with $0.9^{10}=0.349$, and at least one does with $1-0.349\approx0.65$. Selection p-values have been "shopped for".` },
    { q: T`Model A: 5 predictors, $C_p = 14$. Model B: 6 predictors, $C_p = 6.8$. Which do you trust, and what is A's $C_p$ saying?`, a: T`B: its target is 7 and it's on target. A's target is 6; 14 is well above, so A leaves out something that matters (biased).` },
    { q: T`$R^2_{adj}$ prefers size 6 (0.9170), while AIC, BIC and $C_p$ prefer size 5 (0.9164). Which would you report?`, a: T`Size 5: most criteria agree, the $R^2_{adj}$ gap (0.0006) is noise-sized, and the sixth variable (international responsibility) hovered around p = 0.2 in every procedure.` },
    { q: T`How many models would best subsets fit with 30 candidates?`, a: T`$2^{30}-1\approx1.07$ billion. Stepwise fits at most $30+29+\dots+1=465$. With <code>(X1+…+X10)^2</code> there are 55 terms and $2^{55}$ models, which is why interactions are added by hand after selection.` },
  ] },

'refine': { track: 'linear', lec: 'L04', title: 'Refine the selected model', sub: 'Interactions first, then powers',
  q: T`Do combinations of the selected predictors, or curves, add anything?`,
  from: [],
  lead: T`Selection hands you a set of main effects. L04 then refines by hand: add every two-way interaction among the survivors, keep the ones that test well (justified by a partial F), look at ggpairs for curvature, and add powers one at a time. The hierarchy principle keeps the main effects that the kept terms are built from.`,
  parts: [
    use('lin-interact', 4),
    { t: 'Drop the weak interactions together', s: 'Partial F makes it legitimate',
      body: T`<p>Of the ten interactions among the five survivors, only Bonus × Employees (p = 0.032) and Bonus × Assets (p = 0.087, a judgement call) look useful. Dropping the other eight in one go looks like the shortcut backward elimination warned against, but a partial F-test makes it legitimate because it tests all eight <b>jointly</b>.</p>`,
      code: T`best_interact_model = lm(Monthly_Salary ~ Yrs_Exper + Yrs_Edu + Bonus_Elig + No_Emp_Super + Cor_Assets +
                            Bonus_Elig:No_Emp_Super + Bonus_Elig:Cor_Assets,   # keep only 2 interactions
                          data = exec_sal.df)
anova(best_interact_model,   # reduced model first
      allint_model)          # full model (all 10 interactions) second`,
      after: T`<p>$H_0$: all 8 dropped interaction $\beta$s are 0. $F = 0.56$, $p = 0.81$: fail to reject, so dropping them together is justified. The reverse test (first-order vs this model) gives $F = 5.29$, $p = 0.007$: the two kept interactions help as a pair. $R^2_{adj}$ rises from 0.9164 to 0.9234 and $S_e$ falls from 0.0751 to 0.0719.</p>`,
      heads: T`L04's interaction table prints p = 0.1850 (Exper × Edu) and 0.8663 (Employees × Assets); the actual values are 0.1185 and 0.8363. No decision changes.` },
    use('lin-higher', 2),
    { t: 'Add powers one at a time', s: 'Stop when the top term fails',
      table: [['Model', T`Exper² p`, T`Exper³ p`, T`$R^2_{adj}$`, T`$S_e$`], [T`+ Exper²`, '< 0.0001', '—', '<b>0.9365</b>', '<b>0.0655</b>'], [T`+ Exper² + Exper³`, '0.366', '0.806', '0.9358', '0.0658']],
      body: T`<p>The squared term earns its place; the cubic adds nothing and $R^2_{adj}$ falls. When Exper³ entered, Exper²'s p jumped from below 0.0001 to 0.366. That's lever 2 (overlap): its slope barely moved but its SE grew about 6.7 times, because Exper² and Exper³ correlate at 0.986. Judge the top power, not the lower ones.</p>`,
      heads: T`L04 says that in the final model "all the p-values for the individual coefficients are significant". They aren't: Bonus (0.44), assets (0.07) and Bonus × Assets (0.13). Bonus and assets stay by the hierarchy principle. The final $R^2_{adj}$ is 0.9365, not 0.9355.` },
    { t: 'Why the main effects stay', s: 'The reason, not just the rule',
      body: T`<p>Bonus × Employees means "the slope on employees differs for bonus-eligible and non-eligible executives": two lines with different slopes. Bonus's main effect is what lets those lines start at different heights. Drop it and you force both groups to share an intercept, an assumption made by accident rather than tested.</p>`,
      decide: T`A kept interaction or power keeps the main effects it is built from, whatever their p-values: the higher-order term needs them to keep its meaning.` },
  ],
  example: { t: 'Executive salary, final model (L04)', steps: [
    T`Selection: experience, education, bonus, employees supervised, corporate assets ($R^2_{adj}$ = 0.9164).`,
    T`Interactions: keep Bonus × Employees and Bonus × Assets (partial F for the other eight: p = 0.81).`,
    T`Powers: add Experience² (p < 0.0001); Experience³ fails (p = 0.81).`,
    T`Final: Salary ~ Exper + Exper² + Edu + Bonus + Employees + Assets + Bonus×Employees + Bonus×Assets, with $R^2_{adj}$ = 0.9365, $S_e$ = 0.0655. Next: check its assumptions ([[resid-checks|L05]]).`] },
  practice: [
    { q: T`In the two-interaction model, Bonus's main effect has p = 0.31. Why can't you drop it while keeping Bonus × Employees?`, a: T`The interaction needs its main effects to keep its meaning: without Bonus, both groups are forced to share an intercept, an untested assumption.` },
    { q: T`Exper²'s p-value jumped from < 0.0001 to 0.366 when Exper³ was added. Which lever, and why?`, a: T`Overlap (lever 2). Its slope didn't shrink (so not borrowed credit); its SE grew about 6.7× because Exper² and Exper³ correlate at 0.986.` },
  ] },

'resid-checks': { track: 'linear', lec: 'L05', title: 'Residual checks', sub: 'Linearity, independence, equal variance, normality',
  q: T`Can I trust the p-values and intervals my model prints?`,
  from: ['lin-assumptions'],
  lead: T`Every p-value and interval from <code>summary()</code> assumes the errors are independent, centred on zero with no pattern, equally spread and Normal: $e_i\overset{\text{ind}}{\sim}N(0,\sigma^2)$. The residuals $e_i=y_i-\hat y_i$ are your only evidence about the errors. Four of L05's six checks read the residuals; any pattern in them is something systematic the model missed.`,
  parts: [
    { t: 'Fitted values and residuals', s: 'The evidence',
      body: T`<p>The fitted value $\hat y_i$ is the model's prediction for row $i$; the residual $e_i=y_i-\hat y_i$ is how far it missed. Market 1 in Advertising spent 230.1 on TV and 37.8 on radio and sold 22.1; the interaction model predicted 21.69, so $e_1=+0.41$. Positive means the model guessed too low.</p><p>The residuals-vs-fitted plot puts $\hat y$ across and $e$ up. Using $\hat y$ (not one $X$) lets one plot check the whole model.</p>` },
    use('lin-assumptions', 0),
    use('lin-assumptions', 1),
    use('lin-assumptions', 2),
    { t: 'Linearity vs equal variance', s: 'Same plot, different feature',
      table: [['', 'Linearity', 'Equal variance'], ['Look at', 'The <b>centre</b> of the residual cloud', 'The <b>width</b> of the residual cloud'], ['Bad', 'A curve (U or arch)', 'A funnel'], ['What\'s wrong', 'The model\'s average for Y is wrong', 'The spread of Y changes'], ['Fix', 'X side: add X², transform X', 'Y side: log Y, Box-Cox']],
      body: T`<p>Think of a road: linearity asks whether your road follows the real road's bends; equal variance asks whether it stays the same width. A road can be straight but widen, or curve but keep its width.</p>` },
    use('lin-assumptions', 3),
    { t: 'Read every test the same way', s: 'Where the decision slips happen',
      table: [['Test', T`$H_0$`, 'Good news is'], [T`[[bp-test|Breusch-Pagan]]`, 'equal spread (homoscedasticity)', 'a large p'], [T`[[shapiro|Shapiro-Wilk]]`, 'residuals are Normal', 'a large p']],
      decide: T`The rule never changes: $p<\alpha$ → reject $H_0$; $p\ge\alpha$ → fail to reject. What changes is what $H_0$ says, so read $H_0$ first. Failing to reject means "no evidence against", never "confirmed".`,
      heads: T`L05's Breusch-Pagan $H_A$ line repeats $H_0$; it should read "heteroscedasticity is present". Its "52 × 0.9909532 = 51.5296" is left over from another dataset: for Advertising, $200\times0.1147=22.93$, $p=0.00035$. The 11-power model that passes both tests is a demonstration, not a method: it chases this data's noise.` },
  ],
  exampleFrom: 'lin-assumptions',
  practice: [
    { q: T`The residual plot is U-shaped (positive at both ends, negative in the middle). What does that say?`, a: T`The real relationship bends upward and the model draws it straight: it under-predicts at the extremes and over-predicts in the middle. Fix on the X side (add X²).` },
    { q: T`How do you find which X needs a squared term?`, a: T`ggpairs: see which Y-vs-X panel curves. More directly, plot the residuals against each X.` },
    { q: T`Breusch-Pagan gives p = 0.445 at α = 0.05. Conclusion?`, a: T`Fail to reject $H_0$: no evidence of unequal variance. (Not "reject", and not "equal variance confirmed".)` },
    { q: T`Shapiro-Wilk fails because of two rows out of 200. Delete them?`, a: T`Not just to pass. Investigate first: data error? If so, fix or remove. If genuine, keep them and report results with and without.` },
    { q: T`One row per working day, 52 days in date order. Which check matters most?`, a: T`Independence: plot residuals in date order and look for streaks (serial correlation). Linked rows make the model overconfident: SEs, p-values and intervals too small.` },
  ] },

'collin-influence': { track: 'linear', lec: 'L05', title: 'Multicollinearity and influential points', sub: 'VIF, leverage, Cook\'s distance',
  q: T`Do my predictors overlap, and is one point steering the fit?`,
  from: [],
  lead: T`The last two L05 checks are about the X's rather than the residual pattern. Multicollinearity means predictors carry the same information, which makes individual slopes unstable. Influence means one row changes the model noticeably when you remove it.`,
  parts: [
    use('lin-assumptions', 4),
    { t: 'What multicollinearity breaks, and what it doesn\'t', s: 'Slopes, not predictions',
      body: T`<p>The model can see that the overlapping pair matters, but not which one deserves the credit. Standard errors inflate, so a useful variable can look useless, and slopes can swing or even flip sign depending on what else is in the model. Predictions for data like the training data are usually still fine.</p><p>VIF never involves $Y$: it measures how the predictors overlap with each other. Transforming $Y$ leaves every VIF unchanged; transforming an $X$ changes them.</p>`,
      table: [['VIF', T`$R_j^2$`, 'Reading'], ['1', '0', 'No overlap'], ['1 to 5', 'up to 0.8', 'Moderate; usually no action'], ['above 5 (some use 10)', 'above 0.8 (0.9)', 'Serious: slopes poorly estimated']],
      decide: T`Run VIF on the <b>main-effects</b> model. $X$ and $X^2$, or $X$ and $X\times Z$, are correlated by construction; centring shows the top term's coefficient and p-value don't change, so ignore their VIFs. Fixes: drop one of the overlapping variables (L05's credit problem drops Limit) or combine them.` },
    use('lin-assumptions', 5),
    { t: 'Outlier, leverage, influence', s: 'Three different ideas',
      table: [['Term', 'Plain meaning', 'Measured by'], [T`[[outlier|Outlier]]`, 'The model badly misses its Y', 'A large residual'], [T`[[leverage|High leverage]]`, 'Unusual X values, far from the others sideways', T`$h_i$ (look if $>2p/n$; stricter $3p/n$)`], ['Influential', 'Removing it changes the fit noticeably', T`[[cooks|Cook's D]] (> 0.5 look, > 1 influential)`]],
      body: T`<p>Influence is roughly leverage combined with miss size, so judge the two cutoffs separately. In the Advertising cubic model, market 131 (TV 0.7, radio 39.6, sales 1.6) has $D = 1.16$ and residual −4.22; removing it raises $R^2_{adj}$ from 0.9907 to 0.9942.</p>`,
      heads: T`L05 describes $p$ in the leverage rule as "the number of predictors", but its code (and the standard rule) use the number of coefficients including the intercept: for the cubic model $p = 6$, $n = 200$, cutoffs 0.06 and 0.09.` },
    { t: 'The plot(model, which = ) reference', s: 'Six diagnostic plots',
      table: [['which', 'Plot', 'Used for'], ['1', 'Residuals vs fitted', 'Linearity, equal variance'], ['2', 'Normal Q-Q', 'Normality'], ['3', 'Scale-location', 'Equal variance'], ['4', 'Cook\'s distance by row', 'Influence'], ['5', 'Residuals vs leverage', 'Outliers, leverage, influence'], ['6', 'Cook\'s distance vs leverage', 'Influence']] },
  ],
  example: { t: 'Advertising cubic model (L05)', steps: [
    T`VIF on the main-effects model sale ~ tv + radio: 1.003 each (TV and radio budgets correlate at 0.05). No overlap.`,
    T`Leverage cutoffs $2p/n = 0.06$ and $3p/n = 0.09$: three rows exceed 0.09 (9, 36, 102), but none of them is influential.`,
    T`Cook's D: only row 131 passes 0.5 and 1 ($D = 1.16$). It spent almost nothing on TV and a lot on radio, and sold far less than predicted.`,
    T`Action: investigate it. If it's a data error, fix or remove it; if it's real, keep it and report the model with and without it.`] },
  practice: [
    { q: T`A predictor has VIF = 12. What is its $R_j^2$, and what does it mean?`, a: T`$R_j^2=1-1/12=0.917$: about 92% of that predictor's variation is explained by the other predictors.` },
    { q: T`You transform $Y$ to $\log Y$. Do the VIFs change? Does leverage?`, a: T`Neither: both depend only on the X's. Residuals, Cook's D, BP and Shapiro-Wilk do change.` },
    { q: T`Why can a high-leverage point have low influence?`, a: T`If it sits on the trend (small residual), it doesn't pull the line. Influence needs leverage and a large miss.` },
  ] },

'boxcox': { track: 'linear', lec: 'L06', title: 'Box-Cox and rechecking assumptions', sub: 'Transform Y, refit, check again',
  q: T`Unequal spread or non-Normal residuals: which transformation of Y fixes it?`,
  from: ['lin-remedy'],
  lead: T`Unequal variance and non-Normal residuals usually come together, and both are about how $Y$ is spread. So the fix goes on the $Y$ side. Box-Cox searches a family of powers for the one that makes the residuals look most Normal with constant spread. Then you refit and recheck everything.`,
  parts: [
    use('lin-remedy', 0),
    use('lin-remedy', 1),
    { t: 'The family, from mild to strong', s: 'Smaller λ squeezes harder',
      table: [['λ', 'Transformation', 'Effect'], ['2', T`$Y^2$`, 'Stretches large values'], ['1', T`$Y$`, 'No change'], ['0.5', T`$\sqrt Y$`, 'Mild squeeze'], ['0', T`$\ln Y$`, 'Strong squeeze of large values'], ['−0.5', T`$1/\sqrt Y$`, 'Stronger'], ['−1', T`$1/Y$`, 'Strongest']],
      body: T`<p><b>Y must be strictly positive</b>: you can't log 0 or raise it to a negative power. That's why L06 skips Box-Cox for the credit data, where many balances are 0. If $\lambda=1$ is inside the 95% interval, no transformation is needed.</p>` },
    use('lin-remedy', 2),
    { t: 'After transforming: what changes', s: 'Refit with the same predictors, then recheck',
      table: [['Quantity', 'Changes?', 'Why'], ['Coefficients', 'Yes', 'Now on the transformed scale'], ['Residuals, BP, Shapiro-Wilk', 'Yes', 'New residuals'], ['Cook\'s D', 'Yes', 'Depends on residuals'], ['<b>Leverage</b>', '<b>No</b>', 'Depends only on the X\'s'], ['<b>VIF</b>', '<b>No</b>', 'Depends only on the X\'s'], [T`$S_e$`, 'Yes, but not comparable', 'Now in transformed units']],
      body: T`<p>A transformation can fix one assumption and not another, so "has it resolved all the issues?" is a real question, and the answer can be no.</p>` },
    { t: 'Back to the original units', s: 'Brackets and 1/λ',
      f: T`$$Y^{(\lambda)}=\frac{Y^{\lambda}-1}{\lambda}\qquad\Longrightarrow\qquad Y=\left(\lambda\,\widehat{Y}^{(\lambda)}+1\right)^{1/\lambda}\quad(\lambda=0:\;Y=e^{\widehat{Y}^{(\lambda)}})$$`,
      code: T`lambda = 0.3
y_bc  = ((y^lambda - 1) / lambda)          # the bracket around (y^lambda - 1) matters
back  = (lambda * yhat_bc + 1)^(1/lambda)   # power 1/lambda, not lambda`,
      decide: T`Two slips to avoid: <code>y^0.3 - 1/0.3</code> divides only the 1; and the back-transform uses the power $1/\lambda$. Sanity-check the answer against the range of $Y$.` },
    use('lin-remedy', 3),
  ],
  exampleFrom: 'lin-remedy',
  practice: [
    { q: T`Box-Cox peaks at $\hat\lambda = 0.3$. Write the transformed response and say whether it squeezes more or less than $\sqrt Y$.`, a: T`$(Y^{0.3}-1)/0.3$. More: 0.3 < 0.5, so it squeezes harder than $\sqrt Y$ and less than $\ln Y$.` },
    { q: T`"$S_e$ dropped from 707 to 2.4 after the transformation, so the fit is far better." Right?`, a: T`No: $S_e$ is now in transformed units, so the two aren't comparable.` },
    { q: T`After a Box-Cox refit, which of Cook's D and leverage can change?`, a: T`Cook's D (it depends on residuals). Leverage can't: it depends only on the X's.` },
  ] },

/* ===================================================================
   LOGISTIC REGRESSION
   =================================================================== */

'log-scales': { track: 'logistic', lec: 'L07', title: 'Why logistic, and the three scales', sub: 'Probability, odds, log-odds',
  q: T`Y is yes/no. Why can't I use lm(), and what does the logistic model look like?`,
  from: ['log-why', 'log-model'],
  lead: T`When $Y$ is coded 0/1, a straight line predicts values below 0 and above 1, and the linear-regression conditions can't hold. What we really model is $p=P(Y=1\mid X)$, which has to stay between 0 and 1. The logistic model does that, and it can be written on three scales. Moving between them is half the skill in L07–L09.`,
  parts: [
    use('log-why', 0), use('log-why', 1),
    use('log-model', 0), use('log-model', 1), use('log-model', 2),
    { t: 'The three scales side by side', s: 'Only one of them is linear',
      table: [['Scale', 'Expression', 'Range', T`Linear in $X$?`], ['Probability', T`$p$`, '0 to 1', 'No (S-curve)'], ['Odds', T`$\frac{p}{1-p}$`, T`0 to $\infty$`, 'No (exponential)'], ['Log-odds (logit)', T`$\ln\frac{p}{1-p}$`, T`$-\infty$ to $\infty$`, 'Yes']],
      body: T`<p>Odds of 1 mean $p = 0.5$. Odds above 1 mean success is more likely than failure. R estimates on the log-odds scale, which is why <code>coef()</code> gives log-odds changes.</p>`,
      heads: T`Stallard calls $\frac{p}{1-p}$ the "odds-ratio". Strictly, that is the <b>odds</b>; an odds <b>ratio</b> compares two odds (that's what $e^{\beta_1}$ is). You can use his wording on the exam, but keep the two ideas apart.` },
    use('log-why', 2),
  ],
  practice: [
    { q: T`A case has $\hat p=0.20$. What are its odds? Another has odds 3: what is its probability? Which is more likely to succeed than not?`, a: T`$0.2/0.8=0.25$. $3/(1+3)=0.75$. The second (odds above 1).` },
    { q: T`Why model the log-odds as linear in $X$, instead of $p=\beta_0+\beta_1X$?`, a: T`$p$ must stay in (0, 1), but a line doesn't. Log-odds run over the whole real line, so a linear model there always maps back to a valid probability.` },
    { q: T`Only the sign of $\hat\beta_1$ is known, and it's positive. Does $p$ rise or fall with $X$?`, a: T`Rise. The logistic function is increasing in $\beta_0+\beta_1X$, so a positive slope means $p$ increases with $X$.` },
  ] },

'log-coef': { track: 'logistic', lec: 'L07–L08', title: 'Fit and read the coefficients', sub: 'glm(), log-odds, odds ratios, intervals',
  q: T`What does each coefficient say, on the log-odds scale and as an odds ratio?`,
  from: ['log-fit', 'log-interpret'],
  lead: T`<code>glm(..., family = "binomial")</code> fits the model by maximum likelihood and reports coefficients on the log-odds scale. Exponentiate a coefficient and it becomes an odds ratio: the factor the odds are multiplied by for a one-unit rise in $X$, holding the other predictors fixed. Intervals are built on the log-odds scale and exponentiated at both ends.`,
  parts: [
    use('log-fit', 0), use('log-fit', 1), use('log-fit', 2),
    use('log-interpret', 0), use('log-interpret', 1),
    { t: 'Reading the sign and size', s: 'Odds are multiplied, not added',
      table: [[T`$\hat\beta_j$`, T`$e^{\hat\beta_j}$`, 'Effect on the odds of Y = 1'], [T`$>0$`, T`$>1$`, 'Increase'], [T`$=0$`, T`$=1$`, 'No change'], [T`$<0$`, 'between 0 and 1', 'Decrease']],
      body: T`<p>The percentage change in the odds is $(e^{\hat\beta_j}-1)\times100\%$. The odds ratio is <b>not</b> a change in probability: on the S-curve the same OR moves $p$ a lot near 0.5 and hardly at all near 0 or 1.</p><p>For a 0/1 predictor, $e^{\hat\beta_j}$ is the odds when $X_j = 1$ divided by the odds when $X_j = 0$, others fixed.</p>` },
    { t: 'A change of c units', s: 'Multiply before you exponentiate',
      f: T`$$\text{OR}_{c\text{ units}}=e^{c\hat\beta_j}=\left(e^{\hat\beta_j}\right)^{c}$$`,
      body: T`<p>For \$100 more balance in the Default model, the odds multiply by $e^{100\times0.005499}=e^{0.5499}=1.73$, not $100\times e^{0.005499}$.</p>`,
      code: T`exp(100 * coef(m)["balance"])    # odds ratio for +$100 of balance`,
      decide: T`Brackets and exponents: $c\cdot e^{\hat\beta}$ is a different, wrong quantity. Put $c$ inside the exponent.` },
    use('log-interpret', 2),
    { t: 'Two ways to get the interval', s: 'Both valid, slightly different',
      table: [['Method', 'R', 'CI for the OR'], ['Profile likelihood', T`<code>confint(m)</code>`, T`<code>exp(confint(m))</code>`], ['Wald (the manual version in the notes)', T`estimate ± <code>qnorm(0.975)</code> × SE`, T`$e^{\hat\beta_j\pm z_{0.975}SE(\hat\beta_j)}$`]],
      body: T`<p>A CI for $\beta_j$ that contains 0 is the same thing as a CI for the odds ratio that contains 1: no evidence that $X_j$ changes the odds.</p>` },
  ],
  example: { t: 'Default on balance and income (L08)', steps: [
    T`<code>glm(default ~ balance + income, family = "binomial")</code> gives $\hat\beta_{balance}=0.005647$ and $\hat\beta_{income}=0.00002081$.`,
    T`Income: $e^{0.00002081}=1.000021$. Holding balance fixed, each extra dollar of income multiplies the odds of default by 1.000021 (+0.0021%). Per \$10,000: $e^{10000\times0.00002081}=e^{0.2081}=1.23$, a 23% rise in the odds.`,
    T`<code>confint()</code> for balance: 0.005214 to 0.006106. Exponentiated: 1.005228 to 1.006125, so each extra dollar of balance multiplies the odds by between 1.0052 and 1.0061, holding income fixed.`,
    T`Neither interval for the OR contains 1, so both predictors change the odds of default.`],
    code: T`library(ISLR)                                  # Default data
m = glm(default ~ balance + income,
        data = Default,
        family = "binomial")                    # logistic regression
coef(m)                                         # log-odds scale
exp(coef(m))                                    # odds ratios
exp(confint(m))                                 # CIs for the odds ratios` },
  practice: [
    { q: T`Default: $\hat\beta_{balance}=0.005499$ (balance alone). Write one sentence interpreting $e^{\hat\beta}$.`, a: T`Each extra dollar of balance multiplies the odds of default by $e^{0.005499}=1.0055$, a 0.55% increase in the odds.` },
    { q: T`A classmate writes "each extra hour increases the probability of completing by 64.8%" from $e^{\hat\beta}=1.648$. Two problems?`, a: T`It's the odds, not the probability; and odds are multiplied by 1.648 (+64.8% in the odds), which doesn't translate into a fixed change in probability. Also say what is held fixed.` },
    { q: T`Write the R for the odds ratio for 5 more units of $X$ from <code>coef(m)</code>.`, a: T`<code>exp(5 * coef(m)["x"])</code>, the same as <code>exp(coef(m)["x"])^5</code>.` },
  ] },

'log-wald-one': { track: 'logistic', lec: 'L07', title: 'Wald test for one coefficient', sub: 'z, χ² = z², and wald.test(Terms = )',
  q: T`Once the other predictors are in, does this X still tell us something about P(Y = 1)?`,
  from: ['log-wald'],
  lead: T`The Wald test is logistic regression's version of the t-test. It divides the estimate by its standard error. <code>summary()</code> reports it as a $z$; the notes square it into a $\chi^2$ on 1 df; <code>wald.test()</code> reports the $\chi^2$. All three give the same p-value.`,
  parts: [
    use('log-wald', 0),
    { t: 'Three places to read it', s: 'Same p-value every time',
      table: [['Source', 'What you see', 'p-value'], [T`<code>summary(m)</code>`, T`<code>z value</code>`, T`<code>Pr(>|z|)</code>`], [T`<code>wald.test(b = coef(m), Sigma = vcov(m), Terms = k)</code>`, T`<code>X2</code>, df = 1`, T`<code>P(> X2)</code>`], ['By hand from z', '—', T`<code>1 - pchisq(z^2, 1)</code> or <code>2 * pnorm(-abs(z))</code>`]] },
    { t: 'What Terms counts', s: 'Position 1 is the intercept',
      body: T`<p><code>Terms</code> refers to positions in <code>coef(m)</code>, and <b>position 1 is the intercept</b>. In <code>glm(Y ~ A + B + C)</code>, A is term 2, B is term 3 and C is term 4. <code>wald.test()</code> doesn't take variable names; getting the position wrong is the most common error with it.</p>`,
      code: T`library(aod)
wald.test(b = coef(m),        # b: the estimated coefficients
          Sigma = vcov(m),    # Sigma: their variance-covariance matrix
          Terms = 3)          # position in coef(m); 1 is the intercept` },
    use('log-wald', 1),
    { t: 'Decide and write it up', s: 'Fail to reject is not "accept"',
      table: [['p vs α', 'Decision', 'Wording'], [T`$p\le\alpha$`, T`Reject $H_0$`, T`Evidence that $p$ depends on $X_j$, given the other predictors`], [T`$p>\alpha$`, T`<b>Fail to reject</b> $H_0$`, T`<b>No evidence</b> that $p$ depends on $X_j$, given the other predictors`]],
      decide: T`Template: <i>At α = 0.05, [reject / fail to reject] $H_0$ ($\chi^2$ = __, df = 1, p = __). There is [evidence / no evidence] that the probability of [event] depends on [$X_j$], after accounting for [other predictors].</i>` },
  ],
  example: { t: 'Default on balance (L07)', steps: [
    T`$H_0:\beta_1=0$ (the probability of default does not depend on balance) vs $H_A:\beta_1\neq0$.`,
    T`<code>summary()</code>: $\hat\beta_1=0.005499$, $SE=0.000220$, $z=24.95$.`,
    T`$\chi^2_{Wald}=24.95^2=622.6$ on 1 df; $p\approx0$.`,
    T`Reject $H_0$: strong evidence that the probability of default depends on balance.`],
    code: T`m = glm(default ~ balance, data = Default, family = "binomial")
summary(m)$coefficients                          # z value and Pr(>|z|)
wald.test(b = coef(m), Sigma = vcov(m), Terms = 2)   # X2 = z^2 on 1 df
1 - pchisq(24.95^2, 1)                           # the same p-value by hand` },
  practice: [
    { q: T`In <code>glm(Y ~ REMIND + AGE + HOURS)</code>, which Terms number tests AGE?`, a: T`3. Term 1 is the intercept, REMIND is 2, AGE is 3, HOURS is 4.` },
    { q: T`A z value is 6.661. What is $\chi^2_{Wald}$, and what R line gives its p-value?`, a: T`$6.661^2=44.37$. <code>1 - pchisq(6.661^2, 1)</code>.` },
    { q: T`"Since p = 0.91, we accept $H_0$ and conclude age has no effect." Two problems?`, a: T`You never accept $H_0$: you fail to reject it (no evidence against). And the test is "given the other predictors", not an unconditional "no effect".` },
  ] },

'log-cat': { track: 'logistic', lec: 'L07–L08', title: 'Categorical predictors', sub: 'Dummies, baselines, comparing two levels',
  q: T`How does a factor enter a logistic model, and how do I compare its levels?`,
  from: ['log-categorical'],
  lead: T`Exactly as in linear regression, a factor with $k$ levels becomes $k-1$ dummies and the missing level is the baseline. The difference is the scale: each dummy coefficient is a log-odds difference from the baseline, so its exponent is an odds ratio against the baseline.`,
  parts: [
    use('log-categorical', 0), use('log-categorical', 1),
    { t: 'Several levels', s: 'k − 1 dummies, one baseline',
      body: T`<p>For a 3-level factor with levels A (baseline), B and C: $\ln\frac{p}{1-p}=\beta_0+\beta_1X_B+\beta_2X_C$.</p>`,
      table: [['Level', T`$X_B$`, T`$X_C$`, 'Log-odds'], ['A (baseline)', '0', '0', T`$\beta_0$`], ['B', '1', '0', T`$\beta_0+\beta_1$`], ['C', '0', '1', T`$\beta_0+\beta_2$`]],
      after: T`<p>R's baseline is the factor's first level (alphabetical for text unless set); the level with no row in the output is the baseline. Numeric codes (like L08's Balance 1–4) must be wrapped in <code>factor()</code>, or R fits one slope as if the codes were measurements.</p>` },
    { t: 'Comparing levels', s: 'Subtract inside the exponent',
      table: [['Comparison', 'Odds ratio'], ['B vs baseline', T`$e^{\hat\beta_1}$`], ['C vs baseline', T`$e^{\hat\beta_2}$`], ['C vs B (neither is the baseline)', T`$\dfrac{e^{\hat\beta_0+\hat\beta_2}}{e^{\hat\beta_0+\hat\beta_1}}=e^{\hat\beta_2-\hat\beta_1}$`], ['Baseline odds (others = 0)', T`$e^{\hat\beta_0}$`]],
      fig: 'credit-levels',
      code: T`b = coef(m)
exp(b["C(Balance)3"] - b["C(Balance)2"])      # level 3 vs level 2 (names as R prints them)
m2 = glm(y ~ relevel(factor(g), ref = "B"),   # or make B the baseline and read it off
         data = d, family = "binomial")` },
    { t: 'Test the factor as a whole', s: 'All its dummies together',
      body: T`<p>Each dummy's own Wald test only compares that level with the baseline. To ask whether the factor matters at all, test all its dummies together: $H_0:\beta_1=\beta_2=\dots=0$ with df = $k-1$, using <code>wald.test(..., Terms = first:last)</code> or an [[log-lrt|LRT]] with and without the factor.</p>`,
      decide: T`Dummies stay in the model or leave it <b>as a group</b>. If one level's dummy isn't significant, keep all of them.` },
  ],
  example: { t: 'German credit: credibility by account balance (L08)', steps: [
    T`$Y$ = 1 for good credit (1,000 applicants). Balance has 4 levels: 1 (> \$5000, baseline), 2 (\$3001–5000), 3 (\$1001–3000), 4 (≤ \$1000).`,
    T`$\ln\frac{\hat p}{1-\hat p}=0.0292+0.4167X_2+1.2236X_3+1.9944X_4$.`,
    T`Level 2 vs baseline: $\chi^2_{Wald}=(0.4167/0.1739)^2=5.74$, $p=0.0166$. Levels 3 and 4: $\chi^2=14.06$ and $101.4$, both $p<0.001$.`,
    T`Level 3 vs level 2 (neither is the baseline): $e^{1.2236-0.4167}=e^{0.8069}=2.24$. The odds of good credit are 2.24 times higher in the \$1001–3000 group than in the \$3001–5000 group.`,
    T`Whole factor: Wald $\chi^2=109.4$ on 3 df, $p\approx0$. Balance matters.`],
    code: T`credibility.df = read.csv("https://raw.githubusercontent.com/Statman44/Data602/refs/heads/main/creditbility.csv")
m = glm(Creditability ~ factor(Balance),       # factor(): 4 levels -> 3 dummies
        data = credibility.df, family = "binomial")
summary(m)
exp(0.8069)                                     # level 3 vs level 2
wald.test(b = coef(m), Sigma = vcov(m), Terms = 2:4)   # the factor as a whole, df = 3` },
  practice: [
    { q: T`In the credibility model, what is the odds ratio for level 4 vs level 2?`, a: T`$e^{1.9944-0.4167}=e^{1.5777}=4.84$.` },
    { q: T`Why are there three Balance rows in the output and not four?`, a: T`Four levels need $k-1=3$ dummies; the missing level (1, > \$5000) is the baseline absorbed into the intercept.` },
    { q: T`One dummy of a 4-level factor has p = 0.40 while the others are significant. Remove it?`, a: T`No. Dummies stay or go as a group; test the factor as a whole (Wald on all three, or an LRT).` },
  ] },

'log-prob': { track: 'logistic', lec: 'L07–L08', title: 'Predicted probabilities', sub: 'η̂, then p̂; brackets matter',
  q: T`What is the estimated probability for this particular case?`,
  from: ['log-predict'],
  lead: T`A prediction takes two steps: compute the linear predictor $\hat\eta$ (the log-odds) from the case's values, then convert it to a probability. R can do both with <code>predict(..., type = "response")</code>; leave out <code>type</code> and you get log-odds instead.`,
  parts: [
    { t: 'Two steps', s: 'Log-odds, then probability',
      f: T`$$\hat\eta=\hat\beta_0+\hat\beta_1x_1+\dots+\hat\beta_kx_k\qquad\hat p=\frac{e^{\hat\eta}}{1+e^{\hat\eta}}=\frac{1}{1+e^{-\hat\eta}}$$`,
      sym: [[T`$\hat\eta$`, 'the linear predictor: log-odds, any real number'], [T`$e^{\hat\eta}$`, 'the predicted odds'], [T`$\hat p$`, 'the predicted probability, always between 0 and 1']] },
    use('log-predict', 0),
    { t: 'Three ways in R', s: 'Only two of them give p̂',
      table: [['Route', 'Code', 'Returns'], ['predict, probability scale', T`<code>predict(m, newdata = nd, type = "response")</code>`, T`$\hat p$`], ['predict, default', T`<code>predict(m, newdata = nd)</code>`, T`$\hat\eta$ (log-odds), <b>not</b> a probability`], ['By hand', T`<code>exp(eta) / (1 + exp(eta))</code> or <code>plogis(eta)</code>`, T`$\hat p$`]],
      body: T`<p><code>newdata</code> must contain <b>every</b> predictor in the model, spelled exactly as in the formula; factor values must match the level labels exactly.</p>`,
      decide: T`Brackets: <code>exp(eta) / (1 + exp(eta))</code> ✓. <code>exp(eta) / 1 + exp(eta)</code> divides by 1 then adds $e^{\hat\eta}$ again: odds plus odds, not a probability.` },
    { t: 'Odds ratios do not scale probabilities', s: 'Report p̂ when asked for probabilities',
      body: T`<p>For two cases, the odds ratio between them is $e^{\hat\eta_2-\hat\eta_1}$, constant across $X$. Their <b>probabilities</b> don't scale by that ratio; how far apart they are depends on where each case sits on the S-curve.</p>` },
    use('log-predict', 1),
  ],
  example: { t: 'Default on balance and income (L08)', steps: [
    T`Customer: balance \$1,500, income \$42,000.`,
    T`$\hat\eta=-11.5405+0.005647(1500)+0.00002081(42000)=-2.196$.`,
    T`$\hat p=e^{-2.196}/(1+e^{-2.196})=0.100$: about a 10% chance of default.`,
    T`At a 0.5 cut-off the model predicts "No default"; at a cautious 0.05 cut-off it predicts "Yes".`],
    code: T`m  = glm(default ~ balance + income, data = Default, family = "binomial")
nd = data.frame(balance = 1500,       # every predictor in the model
                income  = 42000)
predict(m, newdata = nd, type = "response")   # p-hat = 0.100
eta = predict(m, newdata = nd)                # log-odds = -2.196
exp(eta) / (1 + exp(eta))                     # the same p-hat by hand` },
  practice: [
    { q: T`<code>predict(m, nd)</code> returns −1.318. What is it, and what one line turns it into a probability?`, a: T`It's $\hat\eta$, the log-odds. <code>plogis(-1.318)</code> or <code>exp(-1.318)/(1 + exp(-1.318))</code> → 0.211.` },
    { q: T`Two customers have an odds ratio of 20 between them. Is the second's probability 20 times the first's?`, a: T`No. Odds scale by 20; probabilities don't. If the first has $p = 0.21$ (odds 0.27), the second has odds 5.3 and $p = 0.84$, about 4 times as large.` },
    { q: T`$\hat p = 0.21$. Predicted class at a 0.5 cut-off? At 0.15? The cost of lowering it?`, a: T`0 at 0.5; 1 at 0.15. A lower cut-off catches more real 1s (higher sensitivity) but flags more real 0s (lower specificity).` },
  ] },

'log-multi': { track: 'logistic', lec: 'L08', title: 'Multiple logistic and the overall Wald test', sub: 'Does p depend on any of the predictors?',
  q: T`With several predictors, is anything in the model useful, and how do I test groups of terms?`,
  from: [],
  lead: T`Extending to $k$ predictors changes nothing about reading a coefficient: each $\hat\beta_j$ and $e^{\hat\beta_j}$ is read with the others held fixed. What's new is the overall test, the logistic version of the global F-test, and testing any subset of terms with one <code>wald.test()</code> call.`,
  parts: [
    { t: 'The model', s: 'Same shape, more terms',
      f: T`$$p=\frac{e^{\beta_0+\beta_1X_1+\dots+\beta_kX_k}}{1+e^{\beta_0+\beta_1X_1+\dots+\beta_kX_k}}\quad\Longleftrightarrow\quad\ln\frac{p}{1-p}=\beta_0+\beta_1X_1+\dots+\beta_kX_k$$` },
    { t: 'The overall test', s: 'The logistic global test',
      f: T`$$H_0:\beta_1=\beta_2=\dots=\beta_k=0\qquad H_A:\text{at least one }\beta_j\neq0$$`,
      body: T`<p>$H_0$ says $p$ does not depend on any of $X_1,\dots,X_k$. The intercept is <b>not</b> in $H_0$: if $\beta_0$ were also 0, then $p=0.5$ for everyone, which is a claim about the overall event rate, not about the predictors. The statistic follows $\chi^2_k$: df = the number of coefficients tested. The matrix formula is messy, so let R compute it.</p>`,
      code: T`wald.test(b = coef(m),        # the estimated coefficients
          Sigma = vcov(m),    # their variance-covariance matrix
          Terms = 2:(k+1))    # every slope; position 1 is the intercept`,
      after: T`<p>The LRT against the intercept-only model, <code>lrtest(glm(y ~ 1), m)</code>, tests the same $H_0$ with a different statistic ([[log-lrt|next segment]]).</p>` },
    { t: 'Testing a subset', s: 'Any group of positions',
      body: T`<p><code>Terms</code> can be any group, for example <code>Terms = c(2, 4)</code>. Then $H_0$ is that those particular $\beta$s are all 0, given the other predictors stay in the model, with df = the number of terms listed.</p>` },
    { t: 'The usual order of work', s: 'Same logic as linear regression',
      table: [['Step', 'Test', 'Question'], ['1', T`Overall: Wald <code>Terms = 2:(k+1)</code>, or LRT vs <code>glm(y ~ 1)</code>`, 'Is anything useful?'], ['2', T`Individual Wald (<code>summary</code> or <code>Terms = j</code>)`, 'Which predictors contribute, given the others?'], ['3', 'Subset Wald or LRT', 'Can a group be dropped together?']],
      body: T`<p>The steps can disagree. A significant overall test doesn't make every predictor significant. And correlated predictors can each look weak individually but be significant jointly, because each individual test is "given the other".</p>` },
    { t: 'Holding the others fixed can flip a sign', s: 'Students and balance in Default',
      body: T`<p>On its own, <code>student</code> has a positive coefficient (0.405): students default more often. Add <code>balance</code> and it turns negative (−0.715): <b>at the same balance</b>, students default less. Students tend to carry higher balances, so alone the student dummy borrows balance's effect. This is the logistic version of the newspaper story in [[mlr|multiple linear regression]].</p>` },
  ],
  example: { t: 'Default on balance and income (L08)', steps: [
    T`$H_0:\beta_1=\beta_2=0$ (the probability of default depends on neither balance nor income) vs $H_A$: at least one is non-zero.`,
    T`<code>wald.test(..., Terms = 2:3)</code>: $\chi^2_{Wald}=617.9$ on 2 df, $p\approx0$.`,
    T`Reject $H_0$: the probability of default depends on at least one of balance and income.`,
    T`Then the individual tests: balance $z=24.84$, income $z=4.17$ ($p=0.00003$), so both contribute given the other.`],
    code: T`m = glm(default ~ balance + income, data = Default, family = "binomial")
summary(m)
wald.test(b = coef(m), Sigma = vcov(m), Terms = 2:3)   # overall test, df = 2
1 - pchisq(617.9, 2)` },
  practice: [
    { q: T`For a model with 4 predictors, what goes in <code>Terms</code> for the overall test, and what is the df?`, a: T`<code>Terms = 2:5</code>, df = 4.` },
    { q: T`Why does the overall $H_0$ leave out $\beta_0$?`, a: T`$\beta_0 = 0$ would force $p = 0.5$ for every case: a claim about the overall rate, not about whether the predictors matter.` },
    { q: T`In <code>glm(y ~ A + B + C + D)</code>, write the call that tests B and D jointly.`, a: T`<code>wald.test(b = coef(m), Sigma = vcov(m), Terms = c(3, 5))</code>, df = 2.` },
  ] },

'log-lrt': { track: 'logistic', lec: 'L08', title: 'Deviance and the likelihood ratio test', sub: 'Nested models, G², lrtest() and anova()',
  q: T`Does the bigger model fit significantly better than the smaller one?`,
  from: ['log-judge'],
  lead: T`Deviance plays the part SSE played in linear regression: smaller is better, and adding predictors never increases it. The likelihood ratio test asks whether the drop in deviance from a reduced model to a full model is bigger than chance alone would give. It's the logistic counterpart of the partial F-test.`,
  parts: [
    { t: 'Deviance', s: 'D = −2 log L',
      body: T`<p>For a fitted model with maximised log-likelihood $\log L$, the deviance is $D=-2\log L$. <code>summary(m)</code> reports two:</p>`,
      table: [['Line in summary()', 'Model it describes', 'df'], ['Null deviance', T`Intercept only, <code>glm(y ~ 1)</code>`, T`$n-1$`], ['Residual deviance', 'Your fitted model', T`$n-$ (number of $\beta$s, including $\beta_0$)`]],
      fig: 'deviance-ladder' },
    use('log-judge', 0),
    { t: 'The test', s: 'G² is a drop in deviance',
      f: T`$$H_0:\beta_{r+1}=\dots=\beta_k=0\;(\text{reduced model adequate})\qquad G^2=D_{reduced}-D_{full}\sim\chi^2_{df}$$`,
      sym: [[T`$G^2$`, T`the likelihood ratio statistic, $-2(\log L_{reduced}-\log L_{full})$`], ['df', 'the number of extra coefficients in the full model']],
      body: T`<p>The two models must be <b>nested</b> (the reduced model is the full one with some $\beta$s set to 0) and fitted to the <b>same observations</b>.</p>` },
    { t: 'Three ways to run it', s: 'Reduced model first',
      table: [['Code', 'Statistic shown as', 'p-value shown as'], [T`<code>lrtest(reduced, full)</code>`, 'Chisq', 'Pr(>Chisq)'], [T`<code>anova(reduced, full, test = "Chisq")</code>`, 'Deviance', 'Pr(>Chi)'], ['By hand', 'dev_R − dev_F', T`<code>1 - pchisq(dev_R - dev_F, df)</code>`]],
      body: T`<p>In <code>lrtest()</code> output, <code>#Df</code> is the <b>number of estimated parameters</b> (intercept included), not a residual df; the <code>Df</code> column is the difference between the two.</p>`,
      decide: T`$p\le\alpha$ → reject $H_0$: keep the full model. $p>\alpha$ → fail to reject: no evidence the extra terms help, so keep the simpler model.` },
    { t: 'Special cases', s: 'Overall, one term, an interaction',
      body: T`<ul><li><b>Overall test:</b> reduced = <code>glm(y ~ 1)</code>; by hand $G^2$ = null deviance − residual deviance on (number of slopes) df.</li><li><b>One coefficient:</b> reduced = full minus that predictor, df = 1.</li><li><b>Interaction:</b> reduced = main effects; full = main effects + the interaction ([[log-interact|L09]]).</li></ul>` },
    { t: 'Wald or LRT?', s: 'Same H₀, different statistic',
      table: [['', 'Wald', 'LRT'], ['Models fitted', 'One', 'Two, nested'], ['Uses', T`$\hat\beta$ and its SE`, 'Change in deviance'], ['R', T`<code>summary</code>, <code>wald.test(Terms = )</code>`, T`<code>lrtest</code>, <code>anova(test = "Chisq")</code>`], ['Same number?', 'Usually close, not identical', '']],
      body: T`<p>In small samples, or when an SE is inflated, the LRT is generally considered the more reliable of the two. Neither can compare models that aren't nested; use [[log-measures|AIC]] for that.</p>` },
  ],
  example: { t: 'Default: does income add to balance? (L08)', steps: [
    T`Reduced: <code>default ~ balance</code>, deviance 1596.45. Full: <code>default ~ balance + income</code>, deviance 1578.97.`,
    T`$H_0:\beta_{income}=0$ (the probability of default depends only on balance) vs $H_A:\beta_{income}\neq0$.`,
    T`$G^2=1596.45-1578.97=17.485$ on $3-2=1$ df; $p=0.000029$.`,
    T`Reject $H_0$: adding income significantly improves the fit, so keep the model with balance and income.`],
    code: T`m1 = glm(default ~ balance, data = Default, family = "binomial")
m2 = glm(default ~ balance + income, data = Default, family = "binomial")
anova(m1, m2, test = "Chisq")      # reduced model first
library(lmtest)
lrtest(m1, m2)                     # #Df = 2 and 3 parameters
1 - pchisq(17.485, 3 - 2)` },
  practice: [
    { q: T`<code>lrtest(mR, mF)</code> shows <code>#Df</code> 3 and 5. What do those count, and what is the test's df?`, a: T`The number of estimated parameters in each model (intercept included). df = 5 − 3 = 2.` },
    { q: T`Null deviance 2920.65 and residual deviance 1596.45 for <code>default ~ balance</code>. Write the overall LRT by hand.`, a: T`$G^2=2920.65-1596.45=1324.2$ on 1 df: <code>1 - pchisq(1324.2, 1)</code> ≈ 0. Reject: the probability of default depends on balance.` },
    { q: T`Could <code>lrtest()</code> compare <code>y ~ A + B</code> with <code>y ~ C + D</code>?`, a: T`No: they aren't nested (neither is a special case of the other). Compare them with AIC (and AUC) instead.` },
  ] },

'log-measures': { track: 'logistic', lec: 'L07–L08', title: 'AIC, sensitivity, ROC and AUC', sub: 'Measures that rank models',
  q: T`Which candidate model is better, and how well does it separate the 1s from the 0s?`,
  from: [],
  lead: T`The LRT is a <b>test</b>: it gives a p-value and only works for nested models. The tools here are <b>measures</b>: they rank models but give no p-value. AIC balances fit against complexity; sensitivity, specificity, ROC and AUC describe how well the predicted probabilities separate the two groups.`,
  parts: [
    { t: 'AIC: fit with a penalty', s: 'Smaller is better',
      f: T`$$AIC=D+2k$$`,
      sym: [[T`$D$`, 'the residual deviance'], [T`$k$`, T`the number of estimated $\beta$s, <b>intercept included</b>`]],
      body: T`<p>Each extra predictor has to lower $D$ by more than 2 to pay for itself. AIC means nothing on its own; it only compares models fitted to the <b>same observations</b> with the <b>same response</b>. It doesn't need nesting, which is its advantage over the LRT. In R: <code>AIC(model)</code> or the <code>AIC:</code> line of <code>summary()</code>.</p>`,
      after: T`<p>BIC ($D+k\ln n$) isn't used in the logistic lectures. <code>BIC(model)</code> works on a glm if you need it.</p>` },
    use('log-judge', 1),
    { t: 'From probabilities to classes', s: 'The confusion table',
      body: T`<p>Choose a threshold $c$ and predict $\hat Y=1$ whenever $\hat p\ge c$, then cross the predictions with the truth:</p>`,
      table: [['', 'Truth Y = 1', 'Truth Y = 0'], [T`Predicted $\hat Y = 1$`, 'True positive (TP)', 'False positive (FP)'], [T`Predicted $\hat Y = 0$`, 'False negative (FN)', 'True negative (TN)']],
      f: T`$$\text{Sensitivity}=\frac{TP}{TP+FN}=P(\hat Y=1\mid Y=1)\qquad\text{Specificity}=\frac{TN}{TN+FP}=P(\hat Y=0\mid Y=0)$$`,
      after: T`<p>Both are calculated within a column of the table (within the truth), never within a row. Lower the threshold and sensitivity rises while specificity falls; raise it and the reverse happens.</p>`,
      fig: 'default-threshold' },
    use('log-judge', 2),
    { t: 'Reading the ROC curve', s: 'Every threshold at once',
      table: [['Curve', 'Meaning'], ['Hugs the top-left corner', 'Good discrimination: high sensitivity at a low false-positive rate'], ['Lies along the diagonal', 'No better than a coin flip'], ['One curve above another everywhere', 'That model discriminates better at every threshold']],
      body: T`<p>The curve already covers all thresholds, so changing $c$ doesn't change the ROC curve or the AUC; it only moves you to a different point on the same curve. AUC runs from 0.5 (useless) to 1 (perfect): it is the probability that a randomly chosen real 1 gets a higher $\hat p$ than a randomly chosen real 0.</p>` },
    { t: 'The R code, both routes', s: 'pROC and ROCR',
      code: T`p_hat = predict(m, type = "response")      # fitted probabilities
library(pROC)
r = roc(Default$default,                     # observed outcome
        p_hat,                               # fitted probabilities
        levels = c("No", "Yes"),             # controls first, then cases
        direction = "<")                     # controls have lower p-hat
plot(r, legacy.axes = TRUE)                  # x-axis as 1 - specificity
auc(r)
library(ROCR)                                # the L08 route
pred = prediction(p_hat, Default$default)
perf = performance(pred, measure = "tpr", x.measure = "fpr")
plot(perf); abline(0, 1)                     # diagonal = coin flip
AIC(m)`,
      after: T`<p>With a 0/1 response the levels are <code>c(0, 1)</code>. Overlay a second model with <code>plot(r2, add = TRUE, col = "red")</code>.</p>` },
    { t: 'Comparing the tools', s: 'Which says what',
      table: [['', 'LRT', 'AIC', 'AUC'], ['Measures', 'Whether extra terms significantly lower D', 'Fit traded against complexity', 'Discrimination: separating 1s from 0s'], ['Better when', T`$p\le\alpha$ (keep full)`, '<b>Smaller</b>', '<b>Larger</b>'], ['Penalises extra predictors?', 'Through df', T`Yes, $+2$ per $\beta$`, '<b>No</b>'], ['Needs nesting?', 'Yes', 'No (same data)', 'No (same data)'], ['p-value?', 'Yes', 'No', 'No']],
      decide: T`AUC calculated on the data used for fitting is optimistic: adding predictors almost never lowers it in-sample, even pure noise. A slightly higher AUC from a bigger model is not proof it predicts new cases better; a held-out test set or cross-validation answers that.` },
  ],
  example: { t: 'Default: balance alone vs balance + income (L08)', steps: [
    T`Balance alone: deviance 1596.45, $k = 2$, so AIC = $1596.45+4=1600.45$. AUC = 0.948.`,
    T`Balance + income: deviance 1578.97, $k = 3$, AIC = $1578.97+6=1584.97$. AUC = 0.949.`,
    T`AIC prefers the two-predictor model (lower by 15.5), agreeing with the LRT ($p = 0.00003$). AUC barely moves: income adds little discrimination.`,
    T`At a 0.5 cut-off, balance alone catches 100 of the 333 defaulters (sensitivity 0.30) and wrongly flags 42 of 9,667 non-defaulters (specificity 0.996). Lowering the cut-off to 0.1 raises sensitivity a lot at a small cost in specificity: try it in the chart.`],
    code: T`m1 = glm(default ~ balance, data = Default, family = "binomial")
m2 = glm(default ~ balance + income, data = Default, family = "binomial")
c(AIC(m1), AIC(m2))
auc(roc(Default$default, predict(m1, type = "response")))
auc(roc(Default$default, predict(m2, type = "response")))
table(Predicted = predict(m1, type = "response") >= 0.5,
      Actual = Default$default)` },
  practice: [
    { q: T`A model has deviance 200.78 and 5 coefficients including the intercept. What is its AIC?`, a: T`$200.78+2(5)=210.78$.` },
    { q: T`AIC prefers model R, but AUC is slightly higher for the bigger model F. Why can they disagree, and which would you pick?`, a: T`AIC penalises the extra terms; in-sample AUC never does, so it creeps up even for useless predictors. Pick R unless the LRT says F's extra terms help; a tiny AUC gain isn't evidence.` },
    { q: T`Does moving the threshold from 0.5 to 0.3 change the ROC curve or the AUC?`, a: T`No. The curve already includes every threshold; you just move to a different point on it.` },
  ] },

'log-interact': { track: 'logistic', lec: 'L09', title: 'Interactions and model building', sub: 'When one effect depends on another',
  q: T`Does the effect of one predictor on the log-odds depend on another predictor?`,
  from: [],
  lead: T`An interaction works exactly as in linear regression, but on the log-odds scale: the product term makes the slope of $X_1$ a function of $X_2$, so the odds ratio for $X_1$ changes with $X_2$. Test the product term with Wald or an LRT, keep both main effects if it stays, and follow a model-building order.`,
  parts: [
    { t: 'What the interaction does', s: 'A slope that depends on X₂',
      f: T`$$\ln\frac{p}{1-p}=\beta_0+\beta_1X_1+\beta_2X_2+\beta_3X_1X_2=\beta_0+\beta_2X_2+(\beta_1+\beta_3X_2)\,X_1$$`,
      body: T`<p>The slope of $X_1$ is no longer one number; it is $\beta_1+\beta_3X_2$. So the odds ratio for a one-unit rise in $X_1$ is $\text{OR}_{X_1}=e^{\beta_1+\beta_3X_2}$, which changes with $X_2$. If $\beta_3=0$ it collapses to the constant $e^{\beta_1}$.</p>`,
      fig: 'log-interact' },
    { t: 'With a 0/1 dummy', s: 'Two lines, different slopes',
      table: [['Group', 'Intercept (log-odds)', T`Slope of $X$`], [T`$D=0$`, T`$\beta_0$`, T`$\beta_1$`], [T`$D=1$`, T`$\beta_0+\beta_2$`, T`$\beta_1+\beta_3$`]],
      body: T`<p>Two lines on the log-odds scale with different slopes, the logistic version of non-parallel lines. Once the interaction is in, $\beta_2$ (the dummy's main effect) is the group difference <b>only when $X=0$</b>, not "the effect of $D$" in general.</p>` },
    { t: 'Write it in R', s: '* includes the main effects',
      table: [['Formula', 'Terms fitted'], [T`<code>y ~ A + B</code>`, 'Main effects only'], [T`<code>y ~ A + B + A:B</code>`, 'Main effects plus the interaction'], [T`<code>y ~ A*B</code>`, 'The same, shorthand'], [T`<code>y ~ A + A:B</code>`, 'Interaction without B\'s main effect: avoid']] },
    { t: 'Test the interaction', s: 'Wald on the A:B row, or LRT',
      f: T`$$H_0:\beta_3=0\;(\text{the effect of }X_1\text{ doesn't depend on }X_2)\qquad H_A:\beta_3\neq0$$`,
      table: [['Route', 'Where', 'Statistic'], ['Wald', T`<code>summary(full)</code>, the A:B row`, T`$z$, with $\chi^2=z^2$ on 1 df`], ['LRT', T`<code>lrtest(main_effects, with_interaction)</code>`, T`$G^2$ on 1 df`]],
      decide: T`If the interaction stays, keep both of its main effects even if their own p-values are large: their individual tests only ask about the effect at the other variable = 0.` },
    { t: 'A model-building workflow', s: 'L09\'s order',
      table: [['Step', 'Action', 'Tool'], ['1', 'Fit the main-effects model with all candidates (leave out ID columns)', T`<code>glm</code>, <code>summary</code>`], ['2', 'Overall test: is anything useful?', T`<code>lrtest(glm(y ~ 1), full)</code> or Wald`], ['3', 'Drop predictors that add nothing given the others', T`individual p-values, confirmed with <code>lrtest(reduced, full)</code>`], ['4', 'Add candidate interactions and test each', T`A:B row, or <code>lrtest</code>`], ['5', 'Compare the final candidates', T`<code>AIC</code> (smaller), <code>auc</code> (larger)`], ['6', 'Check the assumptions', T`[[log-assume|next segment]]`]] },
  ],
  example: { t: 'Default: does the income effect differ for students? (L09 data)', steps: [
    T`Main effects: <code>default ~ balance + income + student</code> (AIC 1579.5). Add <code>income:student</code> (AIC 1581.3).`,
    T`$H_0:\beta_{income:student}=0$ (the effect of income on the odds of default is the same for students and non-students).`,
    T`Wald on the product row: $z=0.52$, $p=0.61$. Fail to reject.`,
    T`No evidence that income's effect differs by student status; AIC also prefers the main-effects model. Keep the model without the interaction.`],
    code: T`mA = glm(default ~ balance + income + student, data = Default, family = "binomial")
mB = glm(default ~ balance + income * student, data = Default, family = "binomial")
summary(mB)$coefficients            # the income:studentYes row
lrtest(mA, mB)                      # same H0, LRT version
c(AIC(mA), AIC(mB))` },
  practice: [
    { q: T`In <code>glm(y ~ X + D + X:D)</code> with $\hat\beta_X=-0.092$ and $\hat\beta_{X:D}=0.087$, write the odds ratio for one more unit of X in each group.`, a: T`$D = 0$: <code>exp(-0.092)</code> ≈ 0.91. $D = 1$: <code>exp(-0.092 + 0.087)</code> ≈ 0.995. X lowers the odds in the first group and has almost no effect in the second.` },
    { q: T`The interaction is significant, but D's main effect has p = 0.10. Drop D and keep only X:D?`, a: T`No. Hierarchy: keep both main effects. D's coefficient is only the group difference at X = 0, so its p-value answers a question you probably don't care about.` },
    { q: T`An LRT for an interaction gives p = 0.94. How do you word the conclusion?`, a: T`Fail to reject $H_0$: no evidence that the effect of $X_1$ depends on $X_2$. Prefer the main-effects model. (Not "the interaction is proven to be zero".)` },
  ],
  pointers: [T`L09 Inquiries 1–4 (Default): interaction of balance with income, then with student, then AIC and AUC to compare two models. Use the steps above.`, T`L09 In Class Problem 1 (DISCRIM): build the hiring model from education, experience and gender, first without and then with interactions, checking multicollinearity between EDUC and EXP.`] },

'log-assume': { track: 'logistic', lec: 'L09', title: 'Assumptions', sub: 'What logistic regression needs, and what it doesn\'t',
  q: T`Which conditions does logistic regression need, and how do I check them?`,
  from: [],
  lead: T`Logistic regression drops most of the linear-regression conditions, but not all. Exam questions here are usually short written answers: which conditions are needed, which aren't, and how to check one.`,
  parts: [
    { t: 'Not required', s: 'The linear-regression conditions that fall away',
      table: [['Linear regression condition', 'Needed?', 'Why not'], [T`$Y$ linear in $X$`, 'No', T`$p$ follows an S-curve`], ['Normal errors', 'No', T`$Y$ is 0/1; the model is Bernoulli, not Normal`], ['Constant variance', 'No', T`For a 0/1 variable $\text{Var}(Y)=p(1-p)$, which changes with $p$ by nature; the model allows for it`], [T`Continuous $Y$`, 'No', T`$Y$ is a category coded 1 = event, 0 = non-event`]],
      body: T`<p>So no residual plots, Shapiro-Wilk or Breusch-Pagan here. A residuals-vs-fitted plot of a logistic model shows two curved bands simply because $Y$ is 0 or 1; it is not evidence of anything.</p>` },
    { t: 'Required', s: 'Three conditions',
      table: [['Condition', 'Meaning', 'How to check'], ['1. Binary response', T`$Y$ takes exactly two values, coded 1 (event) and 0`, T`Look at it: <code>table(d$y)</code>`], ['2. Independent observations', 'One row per case; no repeated measurements, matched pairs or time series', '<b>From the study design</b>, not a test'], ['3. Little multicollinearity', 'Predictors don\'t carry the same information', T`<code>ggpairs()</code> / <code>pairs()</code>, plus VIF via <code>imcdiag(model, method = "VIF")</code>`]],
      body: T`<p>Independence fails, for example, if each person is recorded at three different weeks: 600 rows from 200 people are linked, and the model becomes overconfident (SEs too small).</p>` },
    { t: 'VIF, as in L05', s: 'On the main-effects model',
      f: T`$$VIF_j=\frac{1}{1-R_j^2}$$`,
      sym: [[T`$R_j^2$`, T`$R^2$ from regressing $X_j$ on the other predictors`]],
      body: T`<p>$VIF\approx1$ means no overlap; the usual flag is $VIF\ge10$ (some use 5). Multicollinearity inflates the SEs, so individual Wald p-values get large even when the predictors matter jointly: the "not significant alone, significant together" pattern.</p>`,
      decide: T`Check VIF on the main-effects model, not the interaction model. A product term like A:B is built from A and B, so its VIF is high by construction; that's expected and not a problem.` },
    { t: 'Beyond L09', s: 'Worth one sentence, not a lead',
      body: T`<p>The notes say the $Y$–$X$ relationship doesn't need to be linear. That's true on the probability scale; strictly, the model still assumes the <b>log-odds</b> are linear in each numeric predictor. If asked "which assumptions are needed?", stick to the list: binary $Y$, independence, low multicollinearity.</p>` },
  ],
  example: { t: 'Default: balance and income (L09)', steps: [
    T`Binary response: <code>default</code> is Yes/No (333 Yes, 9,667 No). ✓`,
    T`Independence: 10,000 different customers, one row each; nothing suggests repeated measures. ✓ (a design argument)`,
    T`Multicollinearity: balance and income correlate at −0.15; <code>imcdiag()</code> gives VIF = 1.02 for each. ✓ No concern.`],
    code: T`library(GGally); library(mctest)
pairs(~ balance + income, data = Default)          # look for overlap
defaultdata = data.frame(default = as.numeric(Default$default) - 1,   # 0/1 response
                         balance = Default$balance,
                         income  = Default$income)
m = glm(default ~ balance + income, data = defaultdata, family = "binomial")
imcdiag(m, method = "VIF")                         # VIF close to 1 = no overlap` },
  practice: [
    { q: T`List the conditions logistic regression needs, with how to check each.`, a: T`Binary Y (look at the variable); independent observations (study design); little multicollinearity (pairs plot and VIF on the main effects).` },
    { q: T`A classmate sees two curved bands in a residual plot of a logistic model and says constant variance fails. Why is that the wrong check?`, a: T`Constant variance isn't an assumption here: $\text{Var}(Y)=p(1-p)$ varies by nature. The bands just reflect $Y$ being 0 or 1.` },
    { q: T`In an interaction model the VIFs for D and X:D are 8–9. Problem?`, a: T`No. A product term is correlated with its parents by construction. Check VIF on the main-effects model instead.` },
  ] },
},

/* New concepts (merged into the base glossary). */
concepts: {
  'wald-overall': { t: 'Overall Wald test', aka: 'Wald test of several coefficients', lec: 'L08', tr: 'log', plain: T`Tests $H_0:\beta_1=\dots=\beta_k=0$ in one go: the logistic counterpart of the [[global-f|global F-test]]. The statistic is $\chi^2$ with df = the number of coefficients tested.`, r: 'wald.test(b = coef(m), Sigma = vcov(m), Terms = 2:(k+1))', see: ['wald', 'lrt'] },
  'lrt': { t: 'Likelihood ratio test', aka: 'LRT, G², drop-in-deviance test', lec: 'L08', tr: 'log', plain: T`Compares two nested logistic models: $G^2=D_{reduced}-D_{full}$ on (number of extra coefficients) df. Small p → the extra terms improve the fit. The counterpart of the [[partial-f|partial F-test]].`, f: T`$$G^2=-2(\log L_{reduced}-\log L_{full})\sim\chi^2_{df}$$`, r: 'lrtest(reduced, full)\nanova(reduced, full, test = "Chisq")', see: ['deviance', 'wald'] },
  'auc': { t: 'AUC', aka: 'area under the ROC curve', lec: 'L08', tr: 'log', plain: T`The area under the [[roc|ROC curve]], from 0.5 (coin flip) to 1 (perfect). It is the probability that a randomly chosen real 1 gets a higher $\hat p$ than a randomly chosen real 0. In-sample AUC never penalises extra predictors.`, r: 'auc(roc(y, p_hat, levels = c(0, 1), direction = "<"))', see: ['roc', 'aic'] },
  'three-levers': { t: 'The three levers', aka: 'why a t-value changes', lec: 'L04', tr: 'lin', plain: T`When a new variable joins, another variable's $t=\hat\beta_j/SE(\hat\beta_j)$ can move three ways: lower noise $S_e$ (t up), overlap with it through $R_j^2$ (t down), or borrowed credit returned through $\hat\beta_j$ (t down).`, f: T`$$SE(\hat\beta_j)=\frac{S_e}{\sqrt{S_{jj}(1-R_j^2)}}$$`, see: ['vif', 'multicollinearity'] },
  'log-interaction': { t: 'Interaction (logistic)', aka: 'product term on the log-odds scale', lec: 'L09', tr: 'log', plain: T`With $\beta_3X_1X_2$ in the model, the slope of $X_1$ on the log-odds scale is $\beta_1+\beta_3X_2$, so its odds ratio $e^{\beta_1+\beta_3X_2}$ changes with $X_2$. Keep both main effects if it stays.`, see: ['interaction', 'hierarchy'] },
  'log-assumptions': { t: 'Logistic assumptions', aka: 'conditions for logistic regression', lec: 'L09', tr: 'log', plain: T`Needed: binary $Y$, independent observations, little multicollinearity. Not needed: linearity of $Y$ in $X$, Normal errors, constant variance, continuous $Y$.`, see: ['independence', 'vif'] },
  'threshold': { t: 'Classification threshold', aka: 'cut-off c', lec: 'L07', tr: 'log', plain: T`Predict $\hat Y=1$ when $\hat p\ge c$. Lowering $c$ raises [[sensitivity]] and lowers [[specificity]]. The [[roc|ROC curve]] shows every threshold at once, so changing $c$ doesn't change the curve or the AUC.`, see: ['classification'] },
},

/* Corrections to the lecture notes not already shown as inline heads-ups. */
errata: [
  ['L04', 'Stepwise step 1 code', T`<code>model_profit</code> and <code>model_resp</code> print <code>summary(model_age)</code>`, 'Print their own models, or the hand scan never sees profits or international responsibility'],
  ['L04', 'Stepwise code comment', '"remove for p-values less than 0.30"', 'Remove when the p-value is more than 0.30'],
  ['L04', 'Final model', T`$S_e = 0.0715$; corporate assets coefficient 0.0120`, T`$S_e = 0.0751$ (digits transposed); coefficient 0.00196`],
  ['L04', 'regsubsets() call', 'Lists Yrs_Exper twice, omits Yrs_Edu, has a stray ",,"', 'List all 10 predictors once'],
  ['L04', 'leaps plot and text', T`Labels rss as "RSE"; writes <code>mregsubsets()</code>`, T`RSS is SSE; the function is <code>regsubsets()</code>`],
  ['L05', 'In-class problems 4 and 5', 'Load the clerical data', 'Both use the credit data'],
  ['L03', 'Plot code', T`<code>ggplot(Credit, ...)</code>; L02's plotly chunk uses <code>clocks.df</code>`, T`The data are <code>credit.df</code> and <code>gfclock.df</code>; <code>mutate</code> and <code>%>%</code> need <code>library(dplyr)</code>`],
  ['L07', 'Balance CI reading', '"probability of default increases by 0.0051 to 0.006" per dollar', 'The CI is for the log-odds change; exponentiated, it multiplies the odds by 1.0051 to 1.0060 per dollar'],
  ['L08', 'Dummy definitions', T`$X_{bal\le1K}$ is defined with the 1001–3000 range`, 'It should be balance ≤ \$1000'],
  ['L08', 'Hypotheses for β₁', T`$H_A:\beta_1=0$`, T`$H_A:\beta_1\neq0$`],
  ['L08', 'Group comparison wording', T`"the probability of good credit is 2.241 times higher"`, T`$e^{0.8069}=2.241$ multiplies the <b>odds</b>, not the probability`],
  ['L08', 'Full model test follow-up', T`Repeats the Balance-factor hypotheses ($\beta_3$, $\beta_4$) under the Default example`, 'For Default the follow-up tests are on balance and income (z = 24.84 and 4.17)'],
],

changelog: [
  { v: '2.0.0', date: '2 Dec 2026', title: 'DATA 603 joins the DATA 602 toolkit', items: [
    T`The study guide now lives inside the DATA 602 toolkit, with the same layout, type and colours. A new landing page offers DATA 602 and DATA 603.`,
    T`Reorganised into 23 segments in lecture order, following our study sessions: 13 for linear regression (L01–L06), 10 for logistic regression (L07–L09). Each segment has an Explanation, a Worked example, the R script and Practice.`,
    T`New logistic content for L08–L09: factors with several levels, multiple logistic regression and the overall Wald test, deviance and the likelihood ratio test, AIC, sensitivity, specificity, ROC and AUC, interactions and model building, and the assumptions.`,
    T`New charts: the deviance ladder, a real threshold explorer on the Default data, odds ratios between factor levels, and a logistic interaction explorer.`,
    T`New linear material from our sessions: the testing order, the three levers, the scoring criteria in full, refining the selected model, linearity vs equal variance, and what changes after a Box-Cox transformation.`,
    T`A single corrections page lists every slip in the notes.`,
  ] },
  { v: '1.1.0', date: '21 Nov 2026', title: 'Explanations added throughout', items: [T`Every chart got "What this chart shows", "Try this" and "What to notice", with live readouts. Sub-steps rewritten with every symbol defined.`] },
  { v: '1.0.0', date: '20 Nov 2026', title: 'First build: L01 to L07', items: [T`Linear workflow (12 stages) and logistic workflow (8 stages), 71 linked concepts, 16 live charts from the lecture data.`] },
],
};

/* Chart notes for the new figures. */
window.COURSE.figs = {
  'credit-levels': { intro: T`L08's German credit data: the estimated probability of good credit in each of the four account-balance groups, from <code>glm(Creditability ~ factor(Balance))</code>. Level 1 (> \$5000) is the baseline.`, try: T`Pick two groups. The odds ratio between them is $e^{\hat\beta_j-\hat\beta_k}$.`, notice: T`The odds ratio is the same whichever way you compute it (ratio of odds, or difference of coefficients inside the exponent), but the probabilities do not scale by it.` },
  'deviance-ladder': { intro: T`Deviance for three nested models of default on the Default data: intercept only (the null deviance), balance, and balance + income.`, try: T`Click a step to see its likelihood ratio test.`, notice: T`Every added predictor lowers the deviance. The LRT asks whether the drop beats a $\chi^2$ with df = number of added coefficients: balance drops it by 1324, income by only 17.5, yet both are significant.` },
  'default-threshold': { intro: T`Real fitted probabilities from <code>glm(default ~ balance)</code> on all 10,000 customers (333 defaulted). Left: the confusion table at your threshold. Right: the ROC curve, with your threshold marked.`, try: T`Drag the threshold from 0.5 down to 0.1, then to 0.03.`, notice: T`Lowering the threshold catches more real defaulters (sensitivity up) at the cost of flagging more non-defaulters (specificity down). The ROC curve and its AUC don't move: the threshold only picks a point on it.` },
  'log-interact': { intro: T`A made-up model with a numeric $X$ and a 0/1 group $D$: $\ln\frac{p}{1-p}=-1+0.8X+0.5D+\beta_3XD$. Top: the two log-odds lines. Bottom: the same model as probabilities.`, try: T`Set $\beta_3$ to 0, then move it away from 0 in either direction.`, notice: T`With $\beta_3=0$ the log-odds lines are parallel and X's odds ratio is the same in both groups. Any other $\beta_3$ gives different slopes, so X's odds ratio depends on the group: $e^{\beta_1}$ versus $e^{\beta_1+\beta_3}$.` },
};
})();
