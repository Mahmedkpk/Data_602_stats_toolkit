
/* Batch 8 registry. Content lives in templates; relationships live here. */
const NODES = {
  prob: { q: "What is the probability about?", options: [
    { label: "A single observation", short: "One observation", example: "",
      tools: ["prob-obs"], hint: "One value from the population: use σ itself." },
    { label: "A sample mean", short: "Sample mean",
      example: "Sept 1: hold times average 2.5 hours (σ = 2.5). What is the chance the mean of 100 callers is at least 3.1 hours?",
      tools: ["prob-xbar"], hint: "An average of n values: use σ/√n." },
    { label: "A sample proportion", short: "Sample proportion",
      example: "Sept 1: 30% of Albertans back a binding separation referendum. What is the chance that between 29% and 33% of 1500 sampled do?",
      tools: ["prob-phat"] },
    { label: "A sample variance or standard deviation", short: "Sample spread",
      example: "Sept 3: flight distances have σ = 702 miles. What is the chance a sample of 1000 has S between 700 and 725?",
      tools: ["prob-s2"] },
    { label: "A count of successes or events", short: "A count",
      example: "Sept 15: if 38% of Albertans support a sales tax, what is the chance that 15 or more of 30 do?",
      block: "distributions" } ] },

  plan: { q: "What are you planning?", options: [
    { label: "How large a sample to estimate a mean", short: "n for a mean",
      example: "Sept 1: how many flights to estimate the mean departure delay within 2 minutes, with probability 0.95, if σ = 54 minutes?",
      tools: ["n-mean"] },
    { label: "How large a sample to estimate a proportion", short: "n for a proportion",
      example: "Sept 1: how many Albertans to estimate support for separation within 4 points, with probability 0.95, taking p = 0.30?",
      tools: ["n-prop"] },
    { label: "How often a decision rule gets it wrong", short: "Error rates",
      example: "Sept 15: conclude support has risen above 38% if 15 or more of 30 Albertans support a sales tax. What are α and β?",
      tools: ["error-rates"] } ] },

  goal: { q: "What are you being asked to do?", options: [
    { label: "Estimate a value: how big is it?", short: "Estimate",
      example: "Sept 10: by how much do American and Delta differ in mean arrival delay?", go: "est" },
    { label: "Test a claim: is it true?", short: "Test",
      example: "Sept 22: did cloud seeding increase rainfall?", go: "test" },
    { label: "Look for a relationship between two variables", short: "Relationship",
      example: "Oct 1: is an Albertan's vote on the pension plan related to their age?", go: "rel" } ] },

  est: { q: "What do you want to estimate?", options: [
    { label: "A mean μ", short: "A mean", example: "Sept 8: what is the mean monthly Enmax bill?",
      tools: ["mean-t", "mean-boot"], section: "ci" },
    { label: "A variance σ² or standard deviation σ", short: "A spread",
      example: "Sept 8: how much does the monthly Enmax bill vary (σ)?",
      tools: ["var-chisq"], section: "ci" },
    { label: "A proportion p", short: "A proportion",
      example: "Sept 8: what proportion of Canadians want governments to regulate AI?",
      tools: ["prop-one", "prop-boot"], section: "ci" },
    { label: "A difference between two means", short: "Two means",
      example: "Sept 10: by how much do American and Delta differ in mean arrival delay?", go: "est-two" },
    { label: "A difference between two proportions", short: "Two proportions",
      example: "Sept 15: by how much do male and female students differ in marijuana use?",
      tools: ["props-z", "props-boot"], section: "ci" },
    { label: "A slope, intercept or predicted value from a fitted line", short: "From a line",
      example: "Sept 24: how much does a county's Democrat vote share rise per extra point of graduate degrees?", go: "reg-est" },
    { label: "How large a sample I need", short: "Sample size",
      example: "Sept 1: how many flights to estimate the mean departure delay within 2 minutes, with probability 0.95?", go: "size" } ] },

  "est-two": { q: "Are the values linked in pairs?", options: [
    { label: "Yes: the same subject measured twice, or matched partners", short: "Paired",
      example: "Sept 15: the same 22 cameras priced at J&R and B&H. How big is the mean price difference?",
      tools: ["paired"], section: "ci", hint: "Two value columns with matching rows." },
    { label: "No: two independent groups", short: "Independent",
      example: "Sept 10: American vs Delta arrival delays.", tools: ["means-welch", "means-boot"],
      section: "ci", hint: "One value column plus a group label." } ] },

  "reg-est": { q: "Which value?", options: [
    { label: "The slope or intercept", short: "β₀ or β₁",
      example: "Sept 24: a 95% interval for the slope of Democrat vote share on graduate degrees.",
      tools: ["reg-inference"], section: "ci" },
    { label: "A predicted value of Y at a given x", short: "A prediction",
      example: "Sept 24: what share voted Democrat in counties where 12% have a graduate degree?",
      tools: ["reg-predict"] } ] },

  size: { q: "Sample size for estimating what?", options: [
    { label: "A mean μ", short: "n for a mean",
      example: "Sept 1: how many flights to estimate the mean departure delay within 2 minutes, with probability 0.95, if σ = 54 minutes?",
      tools: ["n-mean"] },
    { label: "A proportion p", short: "n for a proportion",
      example: "Sept 1: how many Albertans to estimate support for separation within 4 points, with probability 0.95, taking p = 0.30?",
      tools: ["n-prop"] } ] },

  test: { q: "What is the claim about?", options: [
    { label: "A mean μ", short: "A mean", example: "Sept 15: do American Airlines flights leave late on average?",
      tools: ["mean-t"], section: "test" },
    { label: "A variance σ² or standard deviation σ", short: "A spread",
      example: "Sept 15: an adviser claims an investment's annual risk (SD) is 5%. Is it different?",
      tools: ["var-chisq"], section: "test" },
    { label: "A proportion p", short: "A proportion",
      example: "Sept 15: has support for a provincial sales tax risen above 38%?",
      tools: ["prop-one"], section: "test" },
    { label: "Two means", short: "Two means",
      example: "Sept 22: did cloud seeding increase rainfall?", go: "test-two" },
    { label: "Two proportions", short: "Two proportions",
      example: "Sept 22: do more 18–29 year-olds than 30–44 year-olds think political violence can be justified?",
      tools: ["props-z", "props-perm"], section: "test" },
    { label: "Several proportions against claimed values", short: "Claimed proportions",
      example: "Oct 1: does the sample match Alberta's age make-up?", tools: ["chisq-gof"] },
    { label: "Whether two categorical variables are related", short: "Two categorical",
      example: "Oct 1: is an Albertan's vote on the pension plan related to their age?",
      tools: ["chisq-indep"] },
    { label: "The slope of a regression line", short: "A slope",
      example: "Sept 24: does Democrat vote share rise by more than 2 points per point of graduate degrees?",
      tools: ["reg-inference"], section: "test" },
    { label: "How often a decision rule gets it wrong", short: "Error rates",
      example: "Sept 15: conclude support has risen above 38% if 15 or more of 30 Albertans support a sales tax. What are α and β?",
      tools: ["error-rates"] } ] },

  "test-two": { q: "Are the values linked in pairs?", options: [
    { label: "Yes: the same subject measured twice, or matched partners", short: "Paired",
      example: "Sept 15: do camera prices at J&R and B&H differ on average?",
      tools: ["paired"], section: "test", hint: "Two value columns with matching rows." },
    { label: "No: two independent groups", short: "Independent",
      example: "Sept 22: did cloud seeding increase rainfall?", tools: ["means-welch", "means-perm"],
      section: "test", hint: "One value column plus a group label." } ] },

  rel: { q: "What kind of variables?", options: [
    { label: "Two categorical variables (a table of counts)", short: "Two categorical",
      example: "Oct 1: is an Albertan's vote on the pension plan related to their age?",
      tools: ["chisq-indep"],
      hint: "Comparing a yes/no outcome across 3 or more groups? That is a table of counts: choose this." },
    { label: "Two numeric variables", short: "Two numeric",
      example: "Sept 24: is a county's Democrat vote share related to its share of graduate degrees?", go: "reg" } ] },

  reg: { q: "Which part of the regression?", options: [
    { label: "The whole analysis, start to finish", short: "Whole analysis",
      example: "Sept 24: graduate degrees and Democrat vote across 200 counties, start to finish.",
      tools: ["reg-full"],
      hint: "Every step in order, with the R for each. The options below are the same steps one at a time." },
    { label: "Describe and fit the line (r, least squares, r²)", short: "Fit",
      example: "Sept 24: how strong is the link between graduate degrees and Democrat vote?",
      tools: ["reg-fit"] },
    { label: "Check whether the model can be trusted", short: "Conditions",
      example: "Sept 24: do the counties model's residuals look Normal, with even spread?",
      tools: ["reg-conditions"] },
    { label: "Test or estimate the slope or intercept; F-test", short: "β inference",
      example: "Sept 24: is the slope more than 2? Is the model useful at all (F-test)?",
      tools: ["reg-inference"] },
    { label: "Predict Y at a given x", short: "Prediction",
      example: "Sept 24: predict Loudoun County's Democrat vote share at 22% graduate degrees.",
      tools: ["reg-predict"] } ] }
};

const GROUPS = [
  {
    "id": "prob-plan",
    "title": "Probability and planning",
    "items": [
      "prob-obs",
      "prob-xbar",
      "prob-phat",
      "prob-s2",
      "n-mean",
      "n-prop",
      "error-rates"
    ]
  },
  {
    "id": "estimate",
    "title": "Estimating a value",
    "section": "ci",
    "items": [
      "mean-t",
      "mean-boot",
      "var-chisq",
      "prop-one",
      "prop-boot",
      "paired",
      "means-welch",
      "means-boot",
      "props-z",
      "props-boot",
      "reg-inference",
      "reg-predict"
    ]
  },
  {
    "id": "test",
    "title": "Testing a claim",
    "section": "test",
    "items": [
      "mean-t",
      "var-chisq",
      "prop-one",
      "paired",
      "means-welch",
      "means-perm",
      "props-z",
      "props-perm",
      "chisq-gof",
      "chisq-indep",
      "reg-inference"
    ]
  },
  {
    "id": "relationship",
    "title": "Relationships",
    "items": [
      "chisq-indep",
      "reg-full",
      "reg-fit",
      "reg-conditions",
      "reg-inference",
      "reg-predict"
    ]
  }
];

const TOOLS = {
  "means-welch": {
    "title": "Welch t-test and CI for μ₁ − μ₂",
    "short": "Welch t",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [
      "means-boot",
      "means-perm"
    ],
    "conditions": "Two independent random samples, and each group's QQ plot looks roughly straight. If both samples are large (25 or more each), the Normality check can be relaxed.",
    "lectures": [
      "Sept 10",
      "Sept 22"
    ],
    "source": "notes",
    "batch": 1,
    "keywords": [
      "two sample",
      "two-sample",
      "independent",
      "welch",
      "satterthwaite",
      "difference in means",
      "mu1 - mu2",
      "t.test",
      "var.equal",
      "favstats",
      "qt",
      "pt",
      "t interval",
      "compare means",
      "group",
      "American vs Delta arrival delays, JFK to LAX",
      "Democrat vs Republican counties: median earnings"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-counties",
        "text": "Sept 22, counties example: after P = 0.1124 the notes conclude that the two means are equal, and then that the Democrat mean is higher. Neither follows. Write: we fail to reject H₀; these data do not provide sufficient evidence that the Democrat mean is higher.",
        "lecture": "Sept 22"
      },
      {
        "tab": "workflow",
        "at": "ex-airline",
        "text": "Sept 10, df by hand: the second term in the denominator is printed as 1/(22 − 1). Delta's sample size is 31, so it is 1/(31 − 1). The printed answer, 41.533, is correct.",
        "lecture": "Sept 10"
      },
      {
        "tab": "workflow",
        "at": "ex-airline",
        "text": "Sept 10, CI by hand: x̄ for American is written 1.53157; the value is 1.5357. The printed interval, −20.66 to 26.70, is correct.",
        "lecture": "Sept 10"
      },
      {
        "tab": "workflow",
        "at": "r-hand",
        "text": "Sept 10: the text says the t multiplier comes from pt(1 − α/2, df). It comes from qt(1 − α/2, df), which is what the notes' own code runs: qt(0.975, 41).",
        "lecture": "Sept 10"
      },
      {
        "tab": "theory",
        "at": "duality",
        "text": "Sept 22 introduction: the notes say that if a CI captures 0, we can conclude μ₁ − μ₂ = 0. A CI that contains 0 only shows that 0 is a plausible value; it does not show the difference is 0.",
        "lecture": "Sept 22"
      }
    ],
    "builtOn": [
      "t-dist",
      "clt",
      "ci-meaning",
      "test-logic"
    ],
    "use": "Estimate or test a difference between two independent means."
  },
  "means-boot": {
    "title": "Bootstrap CI for μ₁ − μ₂",
    "short": "Bootstrap μ₁ − μ₂",
    "family": "inference",
    "kind": "simulation",
    "alternatives": [
      "means-welch"
    ],
    "conditions": "Two independent random samples, each a fair picture of its population. No Normality needed, but very small samples still give unreliable intervals.",
    "lectures": [
      "Sept 10",
      "Sept 22"
    ],
    "source": "notes",
    "batch": 1,
    "keywords": [
      "bootstrap",
      "resample",
      "percentile",
      "two sample",
      "difference in means",
      "qdata",
      "sample replace",
      "simulation",
      "mu1 - mu2",
      "independent",
      "do"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "r-notes-boot",
        "text": "Sept 22, cloud seeding: the text says rows 1–26 of the data are SEEDED. They are UNSEEDED; rows 27–52 are SEEDED. The notes' bootstrap code is correct: it takes rows 27:52 as seeded.",
        "lecture": "Sept 22"
      },
      {
        "tab": "workflow",
        "at": "r-plot",
        "text": "Sept 22: the bootstrap histogram is titled \"Mean (Unseeded) − Mean (Seeded)\", but the statistic computed is seeded minus unseeded.",
        "lecture": "Sept 22"
      }
    ],
    "builtOn": [
      "simulation",
      "ci-meaning"
    ],
    "use": "Estimate a difference between independent means by resampling each group."
  },
  "means-perm": {
    "title": "Permutation test for μ₁ − μ₂",
    "short": "Permutation μ₁ − μ₂",
    "family": "inference",
    "kind": "simulation",
    "alternatives": [
      "means-welch"
    ],
    "conditions": "Two independent groups, or a randomised experiment. No Normality check is needed. Strictly, the shuffle tests whether both groups come from the same distribution, which is stronger than equal means: with unequal spreads and unequal group sizes, the P-value for a difference in means can be off.",
    "lectures": [
      "Sept 22"
    ],
    "source": "notes",
    "batch": 1,
    "keywords": [
      "permutation",
      "shuffle",
      "randomisation",
      "randomization",
      "two sample",
      "difference in means",
      "empirical p-value",
      "N + 1",
      "4999",
      "simulation",
      "hypothesis test",
      "independent",
      "Cloud seeding"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "r-loop",
        "text": "Sept 22, cloud seeding: the text says rows 1–26 are SEEDED; they are UNSEEDED. The permutation loop is unaffected, because the labels are reassigned at random, but it matters whenever you pick a group by row number.",
        "lecture": "Sept 22"
      }
    ],
    "builtOn": [
      "simulation",
      "p-value"
    ],
    "use": "Test a difference between independent means by shuffling group membership."
  },
  "mean-t": {
    "title": "CI for μ (z if σ known, t if not) and t-test",
    "short": "t for μ",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [
      "mean-boot"
    ],
    "conditions": "One random sample. When n is small (the notes draw the line at 25) the data must look Normal on a QQ plot; with a large sample the CLT covers it. σ is unknown in every course example, so the method is t.",
    "lectures": [
      "Sept 8 IntroCI",
      "Sept 15"
    ],
    "source": "notes",
    "batch": 2,
    "keywords": [
      "one sample",
      "t-test",
      "t interval",
      "z interval",
      "sigma known",
      "t.test",
      "qt",
      "pt",
      "xpt",
      "mu",
      "mean",
      "Enmax bills: mean",
      "American Airlines departure delays"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-enmax",
        "text": "Sept 8, Example 1(b) restates the interval as 52.6645 to 285.0741. The lower bound is 252.6645.",
        "lecture": "Sept 8"
      },
      {
        "tab": "workflow",
        "at": "ex-aa",
        "text": "Sept 15, American Airlines example: the text says df = n − 1 = 50 − 1 = 49. The sample has n = 100, so df = 99, which is what the code and output use.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Sept 8: right after the derivation the notes say the interval is for samples of n ≥ 25, then say the Normal condition matters when n ≤ 25. Read it as: small samples need Normal-looking data; large samples lean on the CLT.",
        "lecture": "Sept 8"
      },
      {
        "tab": "workflow",
        "at": "r-mult",
        "text": "Sept 8, Example 1: the text says \"we use the pt function\" for the t multiplier, and writes t with 16 − 1 df. The code correctly uses qt(0.975, 15 − 1).",
        "lecture": "Sept 8"
      },
      {
        "tab": "workflow",
        "at": "ex-enmax",
        "text": "Sept 8, Enmax interval: the printed lower bound 52.6645 is missing its leading 2. The correct lower bound is 252.6645 dollars.",
        "lecture": "Sept 8"
      }
    ],
    "builtOn": [
      "t-dist",
      "ci-meaning",
      "test-logic",
      "p-value"
    ],
    "use": "Estimate or test one population mean using one numeric sample."
  },
  "mean-boot": {
    "title": "Bootstrap percentile CI for μ",
    "short": "Bootstrap μ",
    "family": "inference",
    "kind": "simulation",
    "alternatives": [
      "mean-t"
    ],
    "conditions": "One random sample that is a fair picture of the population. No Normality needed.",
    "lectures": [
      "Sept 8 Bootstrap",
      "Module III"
    ],
    "source": "notes",
    "batch": 2,
    "keywords": [
      "bootstrap",
      "one sample",
      "percentile",
      "qdata",
      "resample",
      "bootstrap-t",
      "mu",
      "do",
      "Student debt of 20 recent graduates"
    ],
    "flags": [],
    "builtOn": [
      "simulation",
      "ci-meaning"
    ],
    "use": "Estimate one mean by resampling the observed values."
  },
  "paired": {
    "title": "Matched pairs: t on the differences",
    "short": "Matched pairs",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "Each pair is one subject measured twice, or two matched units, and the pairs are a random sample. The differences look roughly Normal on a QQ plot, or there are many pairs.",
    "lectures": [
      "Sept 15"
    ],
    "source": "notes",
    "batch": 2,
    "keywords": [
      "paired",
      "matched pairs",
      "differences",
      "before after",
      "mu d",
      "dbar",
      "t.test",
      "dependent",
      "cameras",
      "Camera prices at J&R and B&H"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-cameras",
        "text": "Sept 15, cameras: after P = 0.4952 the notes say the data are \"strong evidence to support the null hypothesis\" and conclude there is no difference in mean price. A large P-value is no evidence against H₀; it is not evidence for it. Write: we fail to reject H₀: μ_d = 0; these data do not provide evidence of a difference in mean price.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "r-boot",
        "text": "Sept 15, cameras bootstrap: the text gives the interval as −5.308 to 10.505, but the output printed just above it is −4.866 to 10.257. The text is from an earlier run. Also, quantile() has no data argument; data = Cameras is ignored.",
        "lecture": "Sept 15"
      }
    ],
    "builtOn": [
      "t-dist",
      "test-logic"
    ],
    "use": "Compare linked observations by analysing their within-pair differences."
  },
  "var-chisq": {
    "title": "CI and test for σ² or σ (χ²)",
    "short": "χ² CI for σ²",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "One random sample from a population that can be modelled by the Normal distribution. The χ² result depends on that Normality; a large sample does not relax it.",
    "lectures": [
      "Sept 8 IntroCI",
      "Sept 3"
    ],
    "source": "notes",
    "batch": 2,
    "keywords": [
      "variance",
      "standard deviation",
      "sigma",
      "chi-square",
      "chi square",
      "qchisq",
      "pchisq",
      "n - 1",
      "risk",
      "Enmax bills: spread (σ)"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-enmax-var",
        "text": "Sept 8, Enmax: \"The sample variance is computed to be S = 29.262\". 29.262 is the standard deviation S; the variance is S² = 856.27.",
        "lecture": "Sept 8"
      }
    ],
    "builtOn": [
      "chisq-dist",
      "ci-meaning",
      "test-logic"
    ],
    "use": "Estimate spread, or test a claimed spread, for a Normal population."
  },
  "prop-one": {
    "title": "CI for p (plus-four) and exact binomial test",
    "short": "Plus-four, binomial",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [
      "prop-boot"
    ],
    "conditions": "One random sample of n independent yes/no outcomes. The exact binomial test has no size condition; the plus-four interval relies on the Normal approximation.",
    "lectures": [
      "Sept 8 IntroCI",
      "Sept 15"
    ],
    "source": "notes",
    "batch": 3,
    "keywords": [
      "one proportion",
      "agresti-coull",
      "plus four",
      "plus-four",
      "plus4",
      "binomial test",
      "pbinom",
      "dbinom",
      "binom.test",
      "prop.test",
      "binom.confint",
      "p",
      "wilson",
      "Canadians who want AI regulated",
      "Provincial sales tax: P-value for 14 of 30",
      "Is the die weighted against a six?"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-die",
        "text": "Sept 15, die example: after P = 0.2000 the notes say \"one can conclude from these data that p = 1/6\". Failing to reject does not establish H₀. Write: we fail to reject H₀; these data do not provide sufficient evidence that the die is weighted against a six. The notes also say \"200 tosses\"; there were 100.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "ex-pst",
        "text": "Sept 15, PST example: the P-value sum is written with (0.40)^x (0.60)^(30 − x). Under H₀ it is (0.38)^x (0.62)^(30 − x); the R code uses 0.38 and gives 0.2133. With 0.40 the sum would be 0.2855.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "r-ai",
        "text": "Sept 8, AI example: the text says \"(1 − α)/2 = 0.975\". The multiplier's probability is 1 − α/2 = 0.975.",
        "lecture": "Sept 8"
      },
      {
        "tab": "workflow",
        "at": "r-binom",
        "src": "sheet",
        "text": "DATA602_R_Function_Guide: binom.test(x, n, method = \"Plus4\"). The argument is ci.method. With method = \"Plus4\" R silently returns the Score interval instead (checked: 0.0711 to 0.2120 for 13 of 100, not 0.0767 to 0.2118).",
        "lecture": "Sept 8 IntroCI"
      },
      {
        "tab": "theory",
        "at": "wilson",
        "text": "Sept 8: the long LB/UB formula is labelled Agresti-Coull. It is the Wilson (score) interval, which is what prop.test(x, n, correct = FALSE)$conf returns. Agresti-Coull is the simpler plus-four form underneath it. The UB line also has typos (1 − p̂ in place of p̂, and z subscripts).",
        "lecture": "Sept 8"
      }
    ],
    "builtOn": [
      "phat",
      "ci-meaning",
      "test-logic",
      "distributions"
    ],
    "use": "Estimate a yes/no proportion or test it against a claimed value."
  },
  "prop-boot": {
    "title": "Bootstrap CI for p",
    "short": "Bootstrap p",
    "family": "inference",
    "kind": "simulation",
    "alternatives": [
      "prop-one"
    ],
    "conditions": "One random sample of yes/no outcomes, coded 0/1.",
    "lectures": [
      "Sept 8 Bootstrap",
      "Sept 15",
      "Module III"
    ],
    "source": "notes",
    "batch": 3,
    "keywords": [
      "bootstrap",
      "proportion",
      "0/1",
      "percentile",
      "qdata",
      "p",
      "resample",
      "shuffle",
      "Marijuana use among 109 first-year students"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-mari",
        "text": "Sept 8, marijuana example: binom.test(23, 109)$conf is labelled the \"Wald\" interval. With mosaic loaded it is the Score (Wilson) interval, 0.1387 to 0.2996 (R prints method \"Score\").",
        "lecture": "Sept 8"
      },
      {
        "tab": "workflow",
        "at": "r-die",
        "text": "Sept 15, die bootstrap: sample(c(0,1), 100, c(84/100, 13/100), replace = TRUE). The two probabilities should be 87/100 and 13/100 (100 − 13 = 87). R rescales 84 and 13 to 0.866 and 0.134, so the resamples aim at 13.4% sixes, not 13%. The comment's 155/200 and 45/200 are from an older example.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "r-pst",
        "text": "Sept 15, PST bootstrap: shuffle(c(rep(0, 30 − 16), rep(1, 14))) builds 28 values (14 zeros, 14 ones), not the 30 observed (16 zeros, 14 ones). It should be rep(0, 30 − 14). Separately, the \"P-value\" of 0.70 from this bootstrap is not a P-value: a bootstrap does not assume H₀, as the notes go on to say.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "ex-mari",
        "text": "Sept 8, marijuana example: the notes print p̂ = 0.2278, but 23 of 109 is 0.2110.",
        "lecture": "Sept 8"
      },
      {
        "tab": "workflow",
        "at": "ex-mari",
        "text": "Sept 8, marijuana bootstrap: the printed R lower bound is 0.1466, while the prose says 0.1376. These describe different bootstrap results; the reproduced run on this page states its seed.",
        "lecture": "Sept 8"
      }
    ],
    "builtOn": [
      "simulation",
      "phat"
    ],
    "use": "Estimate a yes/no proportion by resampling the observations."
  },
  "props-z": {
    "title": "CI (plus-1/plus-2) and pooled z-test for p₁ − p₂",
    "short": "Two-proportion z",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [
      "props-boot",
      "props-perm"
    ],
    "conditions": "Two independent random samples of yes/no outcomes. Both the test and the interval rely on the Normal approximation, so each group needs a fair number of yes and no answers.",
    "lectures": [
      "Sept 15 P1 vs P2",
      "Sept 22",
      "Oct 1"
    ],
    "source": "notes",
    "batch": 3,
    "keywords": [
      "two proportions",
      "p1 - p2",
      "pooled",
      "z-test",
      "prop.test",
      "plus one plus two",
      "plus1 plus2",
      "chi-square 2x2",
      "difference in proportions",
      "z obs",
      "Political violence: ages 18–29 vs 30–44"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "hyp",
        "text": "Sept 22: the third pair of hypotheses for p₁ − p₂ (Hₐ: p₁ ≠ p₂) is labelled \"a right-tailed test\". It is two-tailed.",
        "lecture": "Sept 22"
      },
      {
        "tab": "workflow",
        "at": "ex-violence",
        "text": "Sept 22, political violence: the decision paragraph says \"there is a 0.00094 probability\". The P-value is 0.000094 (9.44 × 10⁻⁵), as computed just above it.",
        "lecture": "Sept 22"
      }
    ],
    "builtOn": [
      "phat",
      "ci-meaning",
      "test-logic"
    ],
    "use": "Estimate or test a difference between two independent proportions."
  },
  "props-boot": {
    "title": "Bootstrap CI for p₁ − p₂",
    "short": "Bootstrap p₁ − p₂",
    "family": "inference",
    "kind": "simulation",
    "alternatives": [
      "props-z"
    ],
    "conditions": "Two independent random samples of yes/no outcomes, coded 0/1.",
    "lectures": [
      "Sept 15 P1 vs P2"
    ],
    "source": "notes",
    "batch": 3,
    "keywords": [
      "bootstrap",
      "two proportions",
      "p1 - p2",
      "percentile",
      "difference in proportions",
      "qdata",
      "Marijuana use: male vs female students"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-mf",
        "text": "Sept 15 P1 vs P2: the interval printed is 0.0681 to 0.3977, but the sentence after it says \"at least 5.36% to at most 39.46%\". Those numbers are from a different run; quote the interval you computed.",
        "lecture": "Sept 15"
      }
    ],
    "builtOn": [
      "simulation"
    ],
    "use": "Estimate a difference between two proportions by resampling each group."
  },
  "props-perm": {
    "title": "Permutation test for p₁ − p₂",
    "short": "Permutation p₁ − p₂",
    "family": "inference",
    "kind": "simulation",
    "alternatives": [
      "props-z"
    ],
    "conditions": "Two independent groups of yes/no outcomes, or a randomised experiment. The same machinery as the permutation test for means, run on 0/1 data.",
    "lectures": [
      "Assignment 3 practice",
      "Sept 22 method"
    ],
    "source": "sessions",
    "batch": 3,
    "keywords": [
      "permutation",
      "two proportions",
      "p1 - p2",
      "shuffle",
      "0/1",
      "empirical p-value"
    ],
    "flags": [],
    "builtOn": [
      "simulation",
      "p-value"
    ],
    "use": "Test two proportions by shuffling group labels on 0/1 responses."
  },
  "chisq-gof": {
    "title": "χ² goodness of fit (many proportions)",
    "short": "χ² goodness of fit",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "One random sample counted into k categories, and every expected count at least 5. The notes never state the expected-count condition; it is the standard rule.",
    "lectures": [
      "Oct 1"
    ],
    "source": "notes",
    "batch": 4,
    "keywords": [
      "chi-square",
      "chi square",
      "goodness of fit",
      "many proportions",
      "expected counts",
      "pchisq",
      "k - 1",
      "categorical",
      "chisq.test p =",
      "Does the survey match Alberta's age make-up?"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "hyp",
        "text": "Oct 1: Hₐ is written \"H₀ is False (NOT p₁ ≠ 0.35, p₂ ≠ 0.30, p₃ ≠ 0.35)\". Hₐ means at least one of the proportions differs from its claimed value; it does not need all three to differ.",
        "lecture": "Oct 1"
      },
      {
        "tab": "workflow",
        "at": "ex-alberta",
        "text": "Oct 1, Alberta ages: the list of expected counts labels the third one O₃. It is E₃ = 312.55. (The P-value line also writes 19.66873 for 19.66837.)",
        "lecture": "Oct 1"
      },
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Oct 1: the expected-count condition is never stated. Every Eᵢ should be at least 5; if not, merge neighbouring categories.",
        "lecture": "Oct 1"
      }
    ],
    "builtOn": [
      "chisq-stat",
      "test-logic"
    ],
    "use": "Compare observed category counts with claimed proportions."
  },
  "chisq-indep": {
    "title": "χ² test of independence",
    "short": "χ² independence",
    "family": "inference",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "A random sample classified by two categorical variables (a table of counts), with every expected count at least 5. For a 2×2 table that fails this, use Fisher's exact test.",
    "lectures": [
      "Oct 1"
    ],
    "source": "notes",
    "batch": 4,
    "keywords": [
      "chi-square",
      "chi square",
      "independence",
      "contingency table",
      "table of counts",
      "cross-tab",
      "chisq.test",
      "xchisq.test",
      "(r - 1)(c - 1)",
      "categorical",
      "fisher",
      "tally",
      "tabyl",
      "Parent and child seat-belt use",
      "Political violence by age, as a 2×2 table"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Oct 1: the expected-count condition (every Eᵢⱼ ≥ 5) is never stated. When it fails, use Fisher's exact test for a 2×2 table, or merge categories in a bigger table.",
        "lecture": "Oct 1"
      },
      {
        "tab": "workflow",
        "at": "ex-seatbelt",
        "text": "Oct 1, seat belts: the plot of the null distribution is titled \"Chi-square Distribution with 2 degrees of freedom\". The test has df = (2 − 1)(2 − 1) = 1, and the code plots dchisq(·, 1).",
        "lecture": "Oct 1"
      },
      {
        "tab": "workflow",
        "at": "ex-violence",
        "text": "Oct 1, political violence 2×2: the bullet list says χ² = 2.8113 and P = P(χ²₁ ≥ 8.2113) = 0.004163. The xchisq.test output gives χ² = 13.939 and P = 0.0001889, which is what agrees with Z² = 3.7335² and 2P(Z ≥ 3.7335). The fourth term's denominator is also printed 287.11 with 257.11 in the numerator; E = 287.11.",
        "lecture": "Oct 1"
      }
    ],
    "builtOn": [
      "chisq-stat",
      "test-logic"
    ],
    "use": "Test whether two categorical variables are associated."
  },
  "reg-fit": {
    "title": "Correlation r, least squares line, r²",
    "short": "r and least squares",
    "family": "regression",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "Two numeric variables measured on the same units, and a scatterplot whose pattern looks straight rather than curved.",
    "lectures": [
      "Sept 24 RegressionOne"
    ],
    "source": "notes",
    "batch": 5,
    "keywords": [
      "regression",
      "correlation",
      "cor",
      "least squares",
      "lm",
      "r squared",
      "rsquared",
      "slope",
      "intercept",
      "scatterplot",
      "coef",
      "predict",
      "sst",
      "sse",
      "ssr",
      "aov",
      "Counties: graduate degrees and Democrat vote",
      "Loudoun County: predicted Democrat vote"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "r-lm",
        "text": "Sept 24 RegressionOne: the lm() comment refers to \"the SAT_2010 data frame\", and a later sentence talks about predicting a state's average SAT Math score from expenditure. Both are leftovers; the data are the 200 counties.",
        "lecture": "Sept 24"
      }
    ],
    "builtOn": [
      "least-squares"
    ],
    "use": "Describe two numeric variables and fit their least squares line."
  },
  "reg-conditions": {
    "title": "Conditions, Sₑ, residual and QQ diagnostics",
    "short": "Residual checks",
    "family": "regression",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "A fitted least squares line. At each X the residuals should be roughly Normal (QQ plot of standardised residuals) with the same spread (residual plot).",
    "lectures": [
      "Sept 24 RegressionOne"
    ],
    "source": "notes",
    "batch": 5,
    "keywords": [
      "regression",
      "residuals",
      "residual plot",
      "qq plot",
      "se",
      "standard error of the regression",
      "sigma",
      "conditions",
      "diagnostics",
      "rstandard",
      "hatvalues",
      "leverage",
      "homoscedasticity"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Sept 24 RegressionOne, condition 1: \"the response variable is Normally distributed with a mean μ\". The mean changes with X: at each X, Y is Normal around β₀ + β₁X.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "r-resid",
        "text": "Sept 24 RegressionOne, residual plot: the x-axis is labelled \"Predicted % of Democratic Vote in a County\", but it shows X, the graduate-degree percentage. The plot also uses position = \"jitter\", which nudges points at random; leave it off for diagnostics.",
        "lecture": "Sept 24"
      }
    ],
    "builtOn": [
      "least-squares"
    ],
    "use": "Check the residuals and assess whether regression inference is reliable."
  },
  "reg-inference": {
    "title": "CIs and t-tests for β₀, β₁; F-test",
    "short": "Slope t, F-test",
    "family": "regression",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "The two model conditions hold: a roughly straight QQ plot of standardised residuals and an even band in the residual plot.",
    "lectures": [
      "Sept 24 RegressionTwo"
    ],
    "source": "notes",
    "batch": 5,
    "keywords": [
      "regression",
      "slope",
      "beta",
      "confint",
      "summary lm",
      "coef summary",
      "f-test",
      "anova",
      "aov",
      "pf",
      "pt",
      "t-test slope",
      "intercept",
      "Counties: CI and test for the intercept",
      "Counties: CI for the slope",
      "Counties: does the slope exceed 2?",
      "Counties: F-test of the model"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-slope",
        "text": "Sept 24 RegressionTwo: S for β̂₁ is printed as 0.2502897 ≈ 0.2053. It rounds to 0.2503. The hand CI is then given as 1.5574 to 2.5446; the arithmetic gives 1.5565 to 2.5437, matching confint().",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-test2",
        "text": "Sept 24 RegressionTwo, H₀: β₁ ≤ 2: after P = 0.4208 the notes conclude the increase is \"equal to 2%\". Failing to reject does not establish H₀: there is no evidence the slope exceeds 2. The notes' description of Hₐ also repeats H₀'s \"at most 2 units\"; Hₐ means more than 2.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "r-confint",
        "text": "Sept 24 RegressionTwo: confint(model, conf.level = 0.95). confint's argument is level; conf.level is silently ignored, and it only looks right because 95% is the default. confint(model, conf.level = 0.90) still prints a 95% interval (checked).",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "r-ptest",
        "text": "Sept 24 RegressionTwo: 2*(1 − pt(11.888, 198)) prints 0, because 1 − pt() loses tiny tail areas to rounding. 2*pt(11.888, 198, lower.tail = FALSE) gives 6.0 × 10⁻²⁵. The remark below it also writes P(T > 111.888) for 11.888.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-slope",
        "text": "Sept 24, Regression Two: the observations are counties, although the notes call them states.",
        "lecture": "Sept 24"
      }
    ],
    "builtOn": [
      "least-squares",
      "t-dist",
      "test-logic"
    ],
    "use": "Estimate or test a slope or intercept and read the overall F-test."
  },
  "reg-predict": {
    "title": "CI for mean response vs prediction interval",
    "short": "CI vs PI",
    "family": "regression",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "The model conditions hold and the new x lies inside the range of the observed X values.",
    "lectures": [
      "Sept 24 RegressionTwo"
    ],
    "source": "notes",
    "batch": 5,
    "keywords": [
      "regression",
      "predict",
      "prediction interval",
      "confidence interval mean response",
      "interval",
      "newdata",
      "mu y given x",
      "extrapolation",
      "Counties with 12% graduate degrees: mean vs single prediction"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Sept 24 RegressionTwo: the notes say you need to reject both H₀: β₀ = 0 and H₀: β₁ = 0 before predicting. Only the slope test matters for using the line; a zero intercept is no obstacle.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-predict",
        "text": "Sept 24 RegressionTwo calls the interval for a single county's Y a \"confidence interval\". Its standard name is a prediction interval; R calls it interval = \"prediction\". The notes also say \"states\" where the units are counties.",
        "lecture": "Sept 24"
      },
      {
        "tab": "theory",
        "at": "formulas",
        "text": "Sept 24 RegressionTwo writes the multiplier as t with subscript α/2. For 95% it is t₀.₉₇₅, n − 2, that is qt(1 − α/2, n − 2).",
        "lecture": "Sept 24"
      }
    ],
    "builtOn": [
      "least-squares",
      "t-dist",
      "ci-meaning"
    ],
    "use": "Distinguish an interval for the mean response from one for a new observation."
  },
  "prob-obs": {
    "title": "Probability or percentile for one observation",
    "short": "One X: use σ",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "The population model is known, for example Normal with given μ and σ. Use σ itself, not σ/√n.",
    "lectures": [
      "Sept 1",
      "Module II"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "probability",
      "percentile",
      "pnorm",
      "qnorm",
      "pexp",
      "single observation",
      "z score",
      "sigma",
      "one value"
    ],
    "flags": [],
    "builtOn": [
      "population-sample",
      "distributions"
    ],
    "use": "Find a probability or percentile for one value from a known population."
  },
  "prob-xbar": {
    "title": "Probability or percentile for a sample mean (CLT)",
    "short": "X̄: use σ/√n",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "μ and σ known. The population is Normal, or n is large enough for the CLT (the notes use n ≥ 25).",
    "lectures": [
      "Sept 1",
      "Module III"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "clt",
      "central limit theorem",
      "sample mean",
      "sigma/sqrt(n)",
      "standard error",
      "pnorm",
      "qnorm",
      "xbar",
      "Mean hold time of 100 callers"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-wait",
        "text": "Sept 1, waiting time (a): the first line of the working writes (2.25 − μ)/σ on both sides. The upper limit is (2.6 − μ)/σ, as the next line shows.",
        "lecture": "Sept 1"
      }
    ],
    "builtOn": [
      "clt"
    ],
    "use": "Find a probability or percentile for the average of n observations."
  },
  "prob-phat": {
    "title": "Probability for a sample proportion",
    "short": "p̂: use √(p(1 − p)/n)",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "p known, and np ≥ 10 and n(1 − p) ≥ 10 so the Normal approximation holds.",
    "lectures": [
      "Sept 1",
      "Module III"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "sample proportion",
      "phat",
      "normal approximation",
      "pnorm",
      "qnorm",
      "sqrt(p(1-p)/n)",
      "np >= 10",
      "Albertans backing a separation referendum, n = 1500"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "The notes disagree on the size rule: Sept 1 and Sept 8 use np ≥ 10 and n(1 − p) ≥ 10; Sept 3 says np ≥ 15 and n(1 − p) ≥ 10. This page uses the Sept 1 rule.",
        "lecture": "Sept 1"
      },
      {
        "tab": "workflow",
        "at": "ex-alberta",
        "text": "Sept 1, Alberta example (a): the underbrace says pnorm(2.539); the value used is pnorm(2.5359). The answer 0.7954 is right.",
        "lecture": "Sept 1"
      }
    ],
    "builtOn": [
      "phat"
    ],
    "use": "Find the chance that a sample proportion falls in a given range."
  },
  "prob-s2": {
    "title": "Probability for S² or S (χ²)",
    "short": "S² via χ²",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "σ known and the population can be modelled by the Normal distribution.",
    "lectures": [
      "Sept 3"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "sample variance",
      "chi-square",
      "pchisq",
      "qchisq",
      "(n-1)s^2/sigma^2",
      "standard deviation",
      "s2",
      "xpchisq",
      "Flight distances: chance S lands between 700 and 725",
      "Flight distances: chance S tops 716.40"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-flights",
        "text": "Sept 3, Example 1: the working ends at 0.4742035, and the R code gives 0.4742, but the next line states P(700 ≤ S ≤ 725) = 0.4879. The answer is 0.4742. The underbraces also quote pchisq(1062.9356, 999) and 990.8935, which are not the values used (1065.534 and 993.3158).",
        "lecture": "Sept 3"
      },
      {
        "tab": "workflow",
        "at": "ex-flights",
        "text": "Sept 3, Example 2: the answer is printed \"1765289\"; it is 0.1765289. The underbrace again shows a different value (1037.8679) from the one used (1040.405).",
        "lecture": "Sept 3"
      }
    ],
    "builtOn": [
      "chisq-dist"
    ],
    "use": "Find a probability about sample variance or SD from a Normal population."
  },
  "n-mean": {
    "title": "Sample size for estimating a mean",
    "short": "n for a mean",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "A target margin of error E, a probability (confidence level), and a value for σ.",
    "lectures": [
      "Sept 1"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "sample size",
      "margin of error",
      "how large",
      "n",
      "mean",
      "ceiling",
      "error",
      "sigma",
      "Flights needed to pin down the mean departure delay"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-flights",
        "text": "Sept 1, flights: the working ends \"2801 ≥ n\". The requirement is n ≥ 2801 (round 2800.5 up).",
        "lecture": "Sept 1"
      },
      {
        "tab": "theory",
        "at": "formula",
        "text": "Sept 1: the first general formula is written n ≥ z² × σ / Error². σ must be squared: n ≥ z²σ²/E², as the worked line after it uses.",
        "lecture": "Sept 1"
      }
    ],
    "builtOn": [
      "clt",
      "ci-meaning"
    ],
    "use": "Choose n to estimate a mean within a target margin of error."
  },
  "n-prop": {
    "title": "Sample size for estimating a proportion",
    "short": "n for a proportion",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "A target margin of error E and a probability (confidence level). Use a prior estimate of p, or p = 0.5 when there is none.",
    "lectures": [
      "Sept 1"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "sample size",
      "margin of error",
      "proportion",
      "p = 0.5",
      "how large",
      "ceiling",
      "Albertans needed to estimate support for separation"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-alberta",
        "text": "Sept 1, Alberta (p = 0.30, E = 0.04): the working gets 504.21 and writes \"505 ≥ n\", then the text says sample at least n = 504 and later compares 601 with 504. Round up: n ≥ 505.",
        "lecture": "Sept 1"
      }
    ],
    "builtOn": [
      "phat",
      "ci-meaning"
    ],
    "use": "Choose n to estimate a proportion within a target margin of error."
  },
  "error-rates": {
    "title": "Type I and II error rates of a decision rule",
    "short": "α and β",
    "family": "basics",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "A decision rule stated as a count (reject H₀ if X ≥ k), and X binomial both under the null p and under a specific alternative p.",
    "lectures": [
      "Sept 15"
    ],
    "source": "notes",
    "batch": 6,
    "keywords": [
      "type i",
      "type ii",
      "alpha",
      "beta",
      "error rates",
      "decision rule",
      "rejection region",
      "pbinom",
      "dbinom",
      "power",
      "Provincial sales tax: error rates of 'reject if 15 or more of 30'"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "ex-pst",
        "text": "Sept 15, PST example: the rule is first written \"greater than or equal to 16\" and then \"X ≥ 15\". Parts (b) and (c) use X ≥ 15; part (d) switches to X ≥ 16.",
        "lecture": "Sept 15"
      },
      {
        "tab": "workflow",
        "at": "ex-pst",
        "text": "Sept 15, PST example (c): the true support is given as \"45%, or p = 0.40\", but every calculation uses p = 0.42. Read the true value as 0.42.",
        "lecture": "Sept 15"
      }
    ],
    "builtOn": [
      "test-logic",
      "errors-power",
      "distributions"
    ],
    "use": "Find α, β and power for a stated decision rule."
  },
  "reg-full": {
    "title": "The whole regression analysis, start to finish",
    "short": "Whole regression analysis",
    "family": "regression",
    "kind": "conventional",
    "alternatives": [],
    "conditions": "A fitted least squares line. At each X the residuals should be roughly Normal (QQ plot of standardised residuals) with the same spread (residual plot).",
    "lectures": [
      "Sept 24"
    ],
    "source": "notes",
    "batch": 8,
    "keywords": [
      "regression",
      "counties",
      "whole analysis",
      "lm",
      "predict",
      "graduate degrees",
      "Democrat vote"
    ],
    "flags": [
      {
        "tab": "workflow",
        "at": "r-lm",
        "text": "Sept 24 RegressionOne: the lm() comment refers to \"the SAT_2010 data frame\", and a later sentence talks about predicting a state's average SAT Math score from expenditure. Both are leftovers; the data are the 200 counties.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Sept 24 RegressionOne, condition 1: \"the response variable is Normally distributed with a mean μ\". The mean changes with X: at each X, Y is Normal around β₀ + β₁X.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "r-resid",
        "text": "Sept 24 RegressionOne, residual plot: the x-axis is labelled \"Predicted % of Democratic Vote in a County\", but it shows X, the graduate-degree percentage. The plot also uses position = \"jitter\", which nudges points at random; leave it off for diagnostics.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-slope",
        "text": "Sept 24 RegressionTwo: S for β̂₁ is printed as 0.2502897 ≈ 0.2053. It rounds to 0.2503. The hand CI is then given as 1.5574 to 2.5446; the arithmetic gives 1.5565 to 2.5437, matching confint().",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-test2",
        "text": "Sept 24 RegressionTwo, H₀: β₁ ≤ 2: after P = 0.4208 the notes conclude the increase is \"equal to 2%\". Failing to reject does not establish H₀: there is no evidence the slope exceeds 2. The notes' description of Hₐ also repeats H₀'s \"at most 2 units\"; Hₐ means more than 2.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "r-confint",
        "text": "Sept 24 RegressionTwo: confint(model, conf.level = 0.95). confint's argument is level; conf.level is silently ignored, and it only looks right because 95% is the default. confint(model, conf.level = 0.90) still prints a 95% interval (checked).",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-slope",
        "text": "Sept 24, Regression Two: the observations are counties, although the notes call them states.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "conditions",
        "text": "Sept 24 RegressionTwo: the notes say you need to reject both H₀: β₀ = 0 and H₀: β₁ = 0 before predicting. Only the slope test matters for using the line; a zero intercept is no obstacle.",
        "lecture": "Sept 24"
      },
      {
        "tab": "workflow",
        "at": "ex-predict",
        "text": "Sept 24 RegressionTwo calls the interval for a single county's Y a \"confidence interval\". Its standard name is a prediction interval; R calls it interval = \"prediction\". The notes also say \"states\" where the units are counties.",
        "lecture": "Sept 24"
      }
    ],
    "builtOn": [
      "least-squares",
      "t-dist",
      "test-logic",
      "ci-meaning"
    ],
    "use": "Run the full regression workflow, from the data to a written conclusion."
  }
};

const BLOCKS = {
  "population-sample": {
    "id": "population-sample",
    "title": "Population and sample: parameters, statistics, and why a statistic is random",
    "short": "Population and sample",
    "lectures": [
      "Sept 1"
    ],
    "summary": "Parameters describe the population and are unknown; statistics come from a random sample, estimate them, and vary from sample to sample.",
    "source": "notes",
    "batch": 8,
    "flags": []
  },
  "clt": {
    "id": "clt",
    "title": "The sample mean and the Central Limit Theorem",
    "short": "Sample mean and CLT",
    "lectures": [
      "Sept 1"
    ],
    "summary": "Why the sample mean is centred on μ, has SD σ/√n, and is close to Normal for large n.",
    "source": "notes",
    "batch": 8,
    "flags": [],
    "keywords": [
      "sampling distribution",
      "clt",
      "central limit theorem",
      "standard error",
      "unbiased",
      "expected value"
    ]
  },
  "phat": {
    "id": "phat",
    "title": "The sample proportion",
    "short": "Sample proportion",
    "lectures": [
      "Sept 1"
    ],
    "summary": "The sample proportion as a mean of 0s and 1s: centre p, SD √(p(1−p)/n), Normal when np and n(1−p) are at least 10.",
    "source": "notes",
    "batch": 8,
    "flags": []
  },
  "chisq-dist": {
    "id": "chisq-dist",
    "title": "S² and the χ² distribution",
    "short": "S² and χ²",
    "lectures": [
      "Sept 3"
    ],
    "summary": "Why (n−1)S²/σ² follows a χ² with n − 1 df for Normal data, and why S runs low while S² does not.",
    "source": "notes",
    "batch": 8,
    "flags": []
  },
  "t-dist": {
    "id": "t-dist",
    "title": "Replacing σ with S: the t distribution",
    "short": "The t distribution",
    "lectures": [
      "Sept 8"
    ],
    "summary": "Why putting S in place of σ turns Z into a t with n − 1 df, and where else the t appears.",
    "source": "notes",
    "batch": 8,
    "flags": []
  },
  "simulation": {
    "id": "simulation",
    "title": "Bootstrap and permutation: a sampling distribution built from the data",
    "short": "Bootstrap and permutation",
    "lectures": [
      "Sept 8",
      "Sept 10",
      "Sept 22"
    ],
    "summary": "How resampling and shuffling build a sampling or null distribution from the data, and what each can and cannot tell you.",
    "source": "notes",
    "batch": 8,
    "flags": []
  },
  "ci-meaning": {
    "id": "ci-meaning",
    "title": "Confidence intervals: the pivot and what 95% means",
    "short": "Confidence intervals",
    "lectures": [
      "Sept 8"
    ],
    "summary": "What 95% confidence means, how a pivot becomes an interval, and what changes the width.",
    "source": "notes",
    "batch": 8,
    "flags": [
      {
        "at": "sim",
        "text": "Sept 8, the 1000-interval simulation: samples are n = 40, but the text later says n = 50. It reports 962 of 1000 intervals capturing μ, then says about 95% (95.0%) of the 100 plotted do. Different runs and a leftover \"4%\" line; the point stands: about 95% capture.",
        "lecture": "Sept 8"
      }
    ],
    "keywords": [
      "confidence interval",
      "confidence level",
      "95%",
      "interpretation",
      "capture"
    ]
  },
  "test-logic": {
    "id": "test-logic",
    "title": "Hypothesis-test logic",
    "short": "Test logic",
    "lectures": [
      "Sept 15"
    ],
    "summary": "Setting up H₀ and Hₐ from the wording, the six steps of a test, and how to word the verdict.",
    "source": "notes",
    "batch": 8,
    "flags": [],
    "keywords": [
      "hypothesis",
      "null",
      "alternative",
      "reject",
      "fail to reject",
      "tails",
      "one-sided",
      "two-sided",
      "simple",
      "composite"
    ]
  },
  "p-value": {
    "id": "p-value",
    "title": "The P-value",
    "short": "The P-value",
    "lectures": [
      "Sept 15",
      "Sept 22"
    ],
    "summary": "What a P-value is, how to turn it into a calculation for each Hₐ, and what it is not.",
    "source": "notes",
    "batch": 8,
    "flags": [],
    "keywords": [
      "p-value",
      "at least as extreme",
      "if h0 were true",
      "significance",
      "alpha"
    ]
  },
  "errors-power": {
    "id": "errors-power",
    "title": "Type I and II errors and power",
    "short": "Errors and power",
    "lectures": [
      "Sept 15"
    ],
    "summary": "The two ways a test decision can be wrong, α, β and power, and the trade-off between them.",
    "source": "notes",
    "batch": 8,
    "flags": [],
    "keywords": [
      "type i",
      "type ii",
      "alpha",
      "beta",
      "power",
      "trade-off"
    ]
  },
  "chisq-stat": {
    "id": "chisq-stat",
    "title": "The χ² statistic for counts and tables",
    "short": "χ² for counts",
    "lectures": [
      "Oct 1"
    ],
    "summary": "Observed against expected counts: why the sum is χ², where its df come from, and why only the right tail counts.",
    "source": "notes",
    "batch": 8,
    "flags": []
  },
  "least-squares": {
    "id": "least-squares",
    "title": "Least squares, residuals and the F distribution",
    "short": "Least squares and F",
    "lectures": [
      "Sept 24"
    ],
    "summary": "How the least squares line is found, how SST splits into SSE and SSR, why Sₑ divides by n − 2, and the F-test.",
    "source": "notes",
    "batch": 8,
    "flags": [
      {
        "at": "ls",
        "text": "Sept 24 RegressionOne: the derivation's first line drops the minus sign (it is −2Σ(…)); harmless once set to zero. The text also mixes in A, a, B, b from an older version: read β₀, β̂₀, β₁, β̂₁.",
        "lecture": "Sept 24"
      },
      {
        "at": "sst",
        "text": "Sept 24 RegressionOne: the notes write S_Y = SST/(n − 1). That is S_Y², the variance.",
        "lecture": "Sept 24"
      },
      {
        "at": "err-res",
        "text": "Sept 24 RegressionOne uses eᵢ for both the true error (from the unknown line) and the residual (from the fitted line). The conditions are about errors; residuals are the evidence used to check them.",
        "lecture": "Sept 24"
      },
      {
        "at": "f",
        "text": "Sept 24 RegressionTwo: the plot is described as three χ² distributions with 2 and 5, 2 and 15, and 4 and 15 df. They are F distributions. The hypotheses there are also written with β and A + BX; read β₁ and β₀ + β₁X.",
        "lecture": "Sept 24"
      }
    ]
  },
  "distributions": {
    "id": "distributions",
    "title": "Distribution reference",
    "short": "Distribution reference",
    "lectures": [],
    "summary": "The d, p, q and r functions for every distribution in the course, how they connect, and the common R slips.",
    "source": "notes",
    "batch": 8,
    "flags": [],
    "keywords": [
      "pnorm",
      "qnorm",
      "pt",
      "qt",
      "pchisq",
      "qchisq",
      "pbinom",
      "dbinom",
      "pf",
      "ppois",
      "pexp",
      "dhyper",
      "dnbinom",
      "distribution",
      "off by one"
    ]
  }
};

const LECTURES = [
  {
    "id": "sept-1",
    "date": "Sept 1",
    "title": "Populations, samples and the CLT",
    "parts": [
      {
        "label": "Sept 1",
        "file": "Sept_1.Rmd",
        "notes": "Sept_1.nb.html"
      }
    ],
    "topics": [
      {
        "label": "Populations, variables and parameters (μ, p, σ)",
        "part": 0,
        "block": "population-sample"
      },
      {
        "label": "Picturing a population: histograms, density scale, mean vs median",
        "part": 0,
        "block": "population-sample"
      },
      {
        "label": "Samples: non-probability vs simple random sampling",
        "part": 0,
        "block": "population-sample"
      },
      {
        "label": "Statistics (x̄, median, S², S) as estimates; favstats()",
        "part": 0,
        "block": "population-sample"
      },
      {
        "label": "A statistic is random: E(X̄) = μ and SD σ/√n",
        "part": 0,
        "block": "clt"
      },
      {
        "label": "The Central Limit Theorem, shown by simulation",
        "part": 0,
        "block": "clt"
      },
      {
        "label": "Probabilities and percentiles for a sample mean",
        "part": 0,
        "method": "prob-xbar"
      },
      {
        "label": "How large a sample to estimate a mean",
        "part": 0,
        "method": "n-mean"
      },
      {
        "label": "The sample proportion: mean p, SD √(p(1−p)/n), when it is Normal",
        "part": 0,
        "block": "phat"
      },
      {
        "label": "Probabilities and percentiles for a sample proportion",
        "part": 0,
        "method": "prob-phat"
      },
      {
        "label": "How large a sample to estimate a proportion; p = 0.5 when unknown",
        "part": 0,
        "method": "n-prop"
      }
    ],
    "examples": [
      {
        "name": "Calgary census: one-person households and income",
        "part": 0,
        "block": "population-sample"
      },
      {
        "name": "NYC flights 2023: departure delays",
        "part": 0,
        "block": "population-sample"
      },
      {
        "name": "January and September flights",
        "part": 0,
        "block": "population-sample"
      },
      {
        "name": "A random sample of 1000 flights",
        "part": 0,
        "block": "population-sample"
      },
      {
        "name": "Airline hold times: the CLT by simulation",
        "part": 0,
        "block": "clt"
      },
      {
        "name": "Mean hold time of 100 callers",
        "part": 0,
        "method": "prob-xbar",
        "anchor": "ex-wait",
        "tab": "workflow"
      },
      {
        "name": "Flights needed to pin down the mean departure delay",
        "part": 0,
        "method": "n-mean",
        "anchor": "ex-flights",
        "tab": "workflow"
      },
      {
        "name": "Albertans backing a separation referendum, n = 1500",
        "part": 0,
        "method": "prob-phat",
        "anchor": "ex-alberta",
        "tab": "workflow"
      },
      {
        "name": "Albertans needed to estimate support for separation",
        "part": 0,
        "method": "n-prop",
        "anchor": "ex-alberta",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_1.Rmd"
    ],
    "notes": [
      {
        "id": "sept-1-0",
        "title": "Sept 1 · class notes",
        "file": "sources/class-notes/Sept_1.nb.html",
        "local": true
      }
    ]
  },
  {
    "id": "sept-3",
    "date": "Sept 3",
    "title": "The sample variance and χ²",
    "parts": [
      {
        "label": "Sept 3",
        "file": "Sept_3_DistributionSampleVariance.Rmd",
        "notes": "Sept_3_DistributionSampleVariance.nb.html"
      }
    ],
    "topics": [
      {
        "label": "The spread of S across repeated samples, by simulation",
        "part": 0,
        "block": "chisq-dist"
      },
      {
        "label": "From S to S²: how the shape changes",
        "part": 0,
        "block": "chisq-dist"
      },
      {
        "label": "(n − 1)S²/σ² follows χ² with n − 1 df",
        "part": 0,
        "block": "chisq-dist"
      },
      {
        "label": "Probabilities for S or S² with pchisq()",
        "part": 0,
        "method": "prob-s2"
      }
    ],
    "examples": [
      {
        "name": "Flight distances: S from samples of 5 and 15",
        "part": 0,
        "block": "chisq-dist"
      },
      {
        "name": "Flight distances: chance S lands between 700 and 725",
        "part": 0,
        "method": "prob-s2",
        "anchor": "ex-flights",
        "tab": "workflow"
      },
      {
        "name": "Flight distances: chance S tops 716.40",
        "part": 0,
        "method": "prob-s2",
        "anchor": "ex-flights",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_3_DistributionSampleVariance.Rmd"
    ],
    "notes": [
      {
        "id": "sept-3-0",
        "title": "Sept 3 · class notes",
        "file": "sources/class-notes/Sept_3_DistributionSampleVariance.nb.html",
        "local": true
      }
    ]
  },
  {
    "id": "sept-8",
    "date": "Sept 8",
    "title": "Confidence intervals and the bootstrap",
    "parts": [
      {
        "label": "Intro to CIs",
        "file": "Sept_8-IntroCIEstimation.Rmd",
        "notes": "Sept_8_IntroCIEstimation.nb.html"
      },
      {
        "label": "Bootstrap CIs",
        "file": "Sept_8_BootstrapCIs.Rmd",
        "notes": "Sept_8_BootstrapCIs.nb.html"
      }
    ],
    "topics": [
      {
        "label": "Unbiased statistics as point estimates",
        "part": 0,
        "block": "population-sample"
      },
      {
        "label": "Student's t: what changes when S replaces σ",
        "part": 0,
        "block": "t-dist"
      },
      {
        "label": "What a 95% confidence interval promises",
        "part": 0,
        "block": "ci-meaning"
      },
      {
        "label": "The t interval for μ, by hand and with t.test()",
        "part": 0,
        "method": "mean-t",
        "section": "ci"
      },
      {
        "label": "Using an interval to judge a claimed value of μ",
        "part": 0,
        "method": "mean-t",
        "section": "ci"
      },
      {
        "label": "Checking Normal data with a QQ plot",
        "part": 0,
        "method": "mean-t",
        "section": "ci"
      },
      {
        "label": "CI for p: the plus-four (Agresti-Coull) interval",
        "part": 0,
        "method": "prop-one",
        "section": "ci"
      },
      {
        "label": "CI for σ² and σ from the χ² pivot",
        "part": 0,
        "method": "var-chisq",
        "section": "ci"
      },
      {
        "label": "The bootstrap idea: resample the sample with replacement",
        "part": 1,
        "block": "simulation"
      },
      {
        "label": "Bootstrap distribution of x̄",
        "part": 1,
        "method": "mean-boot"
      },
      {
        "label": "Bootstrap percentile CI for μ",
        "part": 1,
        "method": "mean-boot"
      },
      {
        "label": "Why not x̄ ± 1.96·SD of the bootstrap",
        "part": 1,
        "method": "mean-boot"
      },
      {
        "label": "Bootstrap CI for p",
        "part": 1,
        "method": "prop-boot"
      }
    ],
    "examples": [
      {
        "name": "Weekly exercise of 40 classmates: 1000 simulated intervals",
        "part": 0,
        "block": "ci-meaning"
      },
      {
        "name": "Enmax bills: mean",
        "part": 0,
        "method": "mean-t",
        "section": "ci",
        "anchor": "ex-enmax",
        "tab": "workflow"
      },
      {
        "name": "Canadians who want AI regulated",
        "part": 0,
        "method": "prop-one",
        "section": "ci",
        "anchor": "r-ai",
        "tab": "workflow"
      },
      {
        "name": "Enmax bills: spread (σ)",
        "part": 0,
        "method": "var-chisq",
        "section": "ci",
        "anchor": "ex-enmax-var",
        "tab": "workflow"
      },
      {
        "name": "Student debt of 20 recent graduates",
        "part": 1,
        "method": "mean-boot"
      },
      {
        "name": "Marijuana use among 109 first-year students",
        "part": 1,
        "method": "prop-boot",
        "anchor": "ex-mari",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_8-IntroCIEstimation.Rmd",
      "Sept_8_BootstrapCIs.Rmd"
    ],
    "notes": [
      {
        "id": "sept-8-0",
        "title": "Intro to CIs · class notes",
        "file": "sources/class-notes/Sept_8_IntroCIEstimation.nb.html",
        "local": true
      },
      {
        "id": "sept-8-1",
        "title": "Bootstrap CIs · class notes",
        "file": "sources/class-notes/Sept_8_BootstrapCIs.nb.html",
        "local": true
      }
    ]
  },
  {
    "id": "sept-10",
    "date": "Sept 10",
    "title": "Two means: bootstrap, then Welch",
    "parts": [
      {
        "label": "Sept 10",
        "file": "Sept_10_Two_Means_Boot_then_Conven.Rmd",
        "notes": "Sept_10_Two_Means_Boot_then_Conven.nb.html"
      }
    ],
    "topics": [
      {
        "label": "x̄₁ − x̄₂ as an estimate of μ₁ − μ₂",
        "part": 0,
        "method": "means-boot"
      },
      {
        "label": "Bootstrap distribution of x̄₁ − x̄₂ and its percentile CI",
        "part": 0,
        "method": "means-boot"
      },
      {
        "label": "The Welch t interval for μ₁ − μ₂",
        "part": 0,
        "method": "means-welch",
        "section": "ci"
      }
    ],
    "examples": [
      {
        "name": "American vs Delta arrival delays, JFK to LAX",
        "part": 0,
        "method": "means-welch",
        "section": "ci",
        "anchor": "ex-airline",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_10_Two_Means_Boot_then_Conven.Rmd"
    ],
    "notes": [
      {
        "id": "sept-10-0",
        "title": "Sept 10 · class notes",
        "file": "sources/class-notes/Sept_10_Two_Means_Boot_then_Conven.nb.html",
        "local": true
      }
    ]
  },
  {
    "id": "sept-15",
    "date": "Sept 15",
    "title": "Testing one parameter; two proportions",
    "parts": [
      {
        "label": "Single-parameter tests",
        "file": "Sept_15_SingleParameterHypothesisTesting.Rmd",
        "notes": "Sept_15_SingleParameterHypothesisTesting.nb.html"
      },
      {
        "label": "p₁ vs p₂",
        "file": "Sept_15_P1_versus_P2.Rmd",
        "notes": "Sept_15_P1_versus_P2.nb.html"
      }
    ],
    "topics": [
      {
        "label": "Null and alternative hypotheses; simple vs composite",
        "part": 0,
        "block": "test-logic"
      },
      {
        "label": "Type I and Type II errors",
        "part": 0,
        "block": "errors-power"
      },
      {
        "label": "α and β for a decision rule, and how moving the cut-off trades them",
        "part": 0,
        "method": "error-rates"
      },
      {
        "label": "The test statistic and the P-value",
        "part": 0,
        "block": "p-value"
      },
      {
        "label": "Six steps of a hypothesis test",
        "part": 0,
        "block": "test-logic"
      },
      {
        "label": "Exact binomial test for p: right, left and two tails",
        "part": 0,
        "method": "prop-one",
        "section": "test"
      },
      {
        "label": "Bootstrap distribution of p̂",
        "part": 0,
        "method": "prop-boot"
      },
      {
        "label": "The plus-four CI for p beside the test",
        "part": 0,
        "method": "prop-one",
        "section": "ci"
      },
      {
        "label": "The one-sample t-test for μ",
        "part": 0,
        "method": "mean-t",
        "section": "test"
      },
      {
        "label": "One-sided vs two-sided in t.test()",
        "part": 0,
        "method": "mean-t",
        "section": "test"
      },
      {
        "label": "Matched pairs: a t-test on the differences",
        "part": 0,
        "method": "paired",
        "section": "test"
      },
      {
        "label": "Are the differences Normal? QQ plot and a bootstrap of d̄",
        "part": 0,
        "method": "paired"
      },
      {
        "label": "Bootstrap distribution of p̂₁ − p̂₂ and its percentile CI",
        "part": 1,
        "method": "props-boot"
      },
      {
        "label": "The plus-1/plus-2 CI for p₁ − p₂",
        "part": 1,
        "method": "props-z",
        "section": "ci"
      }
    ],
    "examples": [
      {
        "name": "Writing hypotheses: Calgary home prices, cancer survival, Liberal support",
        "part": 0,
        "block": "test-logic"
      },
      {
        "name": "Provincial sales tax: error rates of 'reject if 15 or more of 30'",
        "part": 0,
        "method": "error-rates",
        "anchor": "ex-pst",
        "tab": "workflow"
      },
      {
        "name": "Provincial sales tax: P-value for 14 of 30",
        "part": 0,
        "method": "prop-one",
        "section": "test",
        "anchor": "ex-pst",
        "tab": "workflow"
      },
      {
        "name": "Is the die weighted against a six?",
        "part": 0,
        "method": "prop-one",
        "section": "test",
        "anchor": "ex-die",
        "tab": "workflow"
      },
      {
        "name": "American Airlines departure delays",
        "part": 0,
        "method": "mean-t",
        "section": "test",
        "anchor": "ex-aa",
        "tab": "workflow"
      },
      {
        "name": "Camera prices at J&R and B&H",
        "part": 0,
        "method": "paired",
        "section": "test",
        "anchor": "ex-cameras",
        "tab": "workflow"
      },
      {
        "name": "Marijuana use: male vs female students",
        "part": 1,
        "method": "props-boot",
        "anchor": "ex-mf",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_15_SingleParameterHypothesisTesting.Rmd",
      "Sept_15_P1_versus_P2.Rmd"
    ],
    "notes": [
      {
        "id": "sept-15-0",
        "title": "Single-parameter tests · class notes",
        "file": "sources/class-notes/Sept_15_SingleParameterHypothesisTesting.nb.html",
        "local": true
      },
      {
        "id": "sept-15-1",
        "title": "p₁ vs p₂ · class notes",
        "file": "sources/class-notes/Sept_15_P1_versus_P2.nb.html",
        "local": true
      },
      {
        "id": "sept-15-study",
        "title": "Sept 15 · annotated study copy",
        "file": "sources/ClassNotes_Sept15_SingleParameterHypothesisTesting.html",
        "local": true
      }
    ]
  },
  {
    "id": "sept-22",
    "date": "Sept 22",
    "title": "Two-sample hypothesis tests",
    "parts": [
      {
        "label": "Sept 22",
        "file": "Sept_22_TwoSampleHypothesisTesting_Fall2026.Rmd",
        "notes": "Sept_22_TwoSampleHypothesisTesting_Fall2026.nb.html"
      }
    ],
    "topics": [
      {
        "label": "Comparing two groups: from intervals to tests",
        "part": 0,
        "block": "test-logic"
      },
      {
        "label": "The permutation test for μ₁ − μ₂",
        "part": 0,
        "method": "means-perm"
      },
      {
        "label": "Bootstrap and t intervals on the same data",
        "part": 0,
        "method": "means-boot"
      },
      {
        "label": "The two-tailed permutation P-value",
        "part": 0,
        "method": "means-perm"
      },
      {
        "label": "The Welch t-test and when it needs Normal data",
        "part": 0,
        "method": "means-welch",
        "section": "test"
      },
      {
        "label": "The pooled z-test for p₁ − p₂",
        "part": 0,
        "method": "props-z",
        "section": "test"
      },
      {
        "label": "Z from prop.test(), and the matching plus-1/plus-2 CI",
        "part": 0,
        "method": "props-z",
        "section": "test"
      }
    ],
    "examples": [
      {
        "name": "Cloud seeding",
        "part": 0,
        "method": "means-perm"
      },
      {
        "name": "Democrat vs Republican counties: median earnings",
        "part": 0,
        "method": "means-welch",
        "section": "test",
        "anchor": "ex-counties",
        "tab": "workflow"
      },
      {
        "name": "Political violence: ages 18–29 vs 30–44",
        "part": 0,
        "method": "props-z",
        "section": "test",
        "anchor": "ex-violence",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_22_TwoSampleHypothesisTesting_Fall2026.Rmd"
    ],
    "notes": [
      {
        "id": "sept-22-0",
        "title": "Sept 22 · class notes",
        "file": "sources/class-notes/Sept_22_TwoSampleHypothesisTesting_Fall2026.nb.html",
        "local": true
      },
      {
        "id": "sept-22-study",
        "title": "Sept 22 · annotated study copy",
        "file": "sources/ClassNotes_Sept22_TwoSampleHypothesisTesting.html",
        "local": true
      }
    ]
  },
  {
    "id": "sept-24",
    "date": "Sept 24",
    "title": "Simple linear regression",
    "parts": [
      {
        "label": "Regression One",
        "file": "Sept_24_RegressionOneF2026.Rmd",
        "notes": "Sept_24_RegressionOneF2026.nb.html"
      },
      {
        "label": "Regression Two",
        "file": "Sept_24_RegressionTwoF2026.Rmd",
        "notes": "Sept_24_RegressionTwoF2026.nb.html"
      }
    ],
    "topics": [
      {
        "label": "Bivariate data: is there a relationship, how strong, can it predict?",
        "part": 0,
        "method": "reg-fit"
      },
      {
        "label": "The correlation coefficient r",
        "part": 0,
        "method": "reg-fit"
      },
      {
        "label": "Deterministic vs probabilistic model; least squares",
        "part": 0,
        "block": "least-squares"
      },
      {
        "label": "Fitting the line with lm() and predicting a value",
        "part": 0,
        "method": "reg-fit"
      },
      {
        "label": "The two conditions: Normal residuals, constant spread",
        "part": 0,
        "method": "reg-conditions"
      },
      {
        "label": "SST = SSE + SSR and the estimate Sₑ of σ",
        "part": 0,
        "block": "least-squares"
      },
      {
        "label": "Residual and QQ plots to check the conditions",
        "part": 0,
        "method": "reg-conditions"
      },
      {
        "label": "r²: share of the variation explained",
        "part": 0,
        "method": "reg-fit"
      },
      {
        "label": "Standard errors of β̂₀ and β̂₁",
        "part": 1,
        "method": "reg-inference"
      },
      {
        "label": "CI for the intercept β₀",
        "part": 1,
        "method": "reg-inference",
        "section": "ci"
      },
      {
        "label": "t-test for the intercept β₀",
        "part": 1,
        "method": "reg-inference",
        "section": "test"
      },
      {
        "label": "CI for the slope β₁",
        "part": 1,
        "method": "reg-inference",
        "section": "ci"
      },
      {
        "label": "t-test for the slope β₁, including one-sided against a set value",
        "part": 1,
        "method": "reg-inference",
        "section": "test"
      },
      {
        "label": "The F distribution",
        "part": 1,
        "block": "least-squares"
      },
      {
        "label": "The F-test of the model and the ANOVA table",
        "part": 1,
        "method": "reg-inference",
        "section": "test"
      },
      {
        "label": "CI for the mean response at a given x",
        "part": 1,
        "method": "reg-predict"
      },
      {
        "label": "Prediction interval for one new response",
        "part": 1,
        "method": "reg-predict"
      }
    ],
    "examples": [
      {
        "name": "Counties: graduate degrees and Democrat vote",
        "part": 0,
        "method": "reg-fit"
      },
      {
        "name": "Loudoun County: predicted Democrat vote",
        "part": 0,
        "method": "reg-fit"
      },
      {
        "name": "Counties: CI and test for the intercept",
        "part": 1,
        "method": "reg-inference",
        "section": "ci"
      },
      {
        "name": "Counties: CI for the slope",
        "part": 1,
        "method": "reg-inference",
        "section": "ci",
        "anchor": "ex-slope",
        "tab": "workflow"
      },
      {
        "name": "Counties: does the slope exceed 2?",
        "part": 1,
        "method": "reg-inference",
        "section": "test",
        "anchor": "ex-test2",
        "tab": "workflow"
      },
      {
        "name": "Counties: F-test of the model",
        "part": 1,
        "method": "reg-inference",
        "section": "test"
      },
      {
        "name": "Counties with 12% graduate degrees: mean vs single prediction",
        "part": 1,
        "method": "reg-predict",
        "anchor": "ex-predict",
        "tab": "workflow"
      }
    ],
    "files": [
      "Sept_24_RegressionOneF2026.Rmd",
      "Sept_24_RegressionTwoF2026.Rmd"
    ],
    "notes": [
      {
        "id": "sept-24-0",
        "title": "Regression One · class notes",
        "file": "sources/class-notes/Sept_24_RegressionOneF2026.nb.html",
        "local": true
      },
      {
        "id": "sept-24-1",
        "title": "Regression Two · class notes",
        "file": "sources/class-notes/Sept_24_RegressionTwoF2026.nb.html",
        "local": true
      },
      {
        "id": "sept-24-study-1",
        "title": "Regression 1 · private annotated study sheet",
        "file": "sources/DATA 602 · Regression I study notes.html",
        "local": true
      },
      {
        "id": "sept-24-study-2",
        "title": "Regression 2 · private annotated study sheet",
        "file": "sources/DATA 602 · Regression II study notes.html",
        "local": true
      }
    ]
  },
  {
    "id": "oct-1",
    "date": "Oct 1",
    "title": "χ² tests for categorical data",
    "parts": [
      {
        "label": "Oct 1",
        "file": "Oct_01_Bivariate_Categorical_Data_Fall26.Rmd",
        "notes": "Oct_01_Bivariate_Categorical_Data_Fall26.nb.html"
      }
    ],
    "topics": [
      {
        "label": "Bivariate categorical data and contingency tables",
        "part": 0,
        "block": "chisq-stat"
      },
      {
        "label": "χ² test of independence: expected counts, statistic, df",
        "part": 0,
        "method": "chisq-indep"
      },
      {
        "label": "Running it with chisq.test() and xchisq.test()",
        "part": 0,
        "method": "chisq-indep"
      },
      {
        "label": "A 2×2 table and the two-proportion z-test give the same answer",
        "part": 0,
        "method": "chisq-indep"
      },
      {
        "label": "χ² test of many proportions (goodness of fit)",
        "part": 0,
        "method": "chisq-gof"
      }
    ],
    "examples": [
      {
        "name": "Parent and child seat-belt use",
        "part": 0,
        "method": "chisq-indep",
        "anchor": "ex-seatbelt",
        "tab": "workflow"
      },
      {
        "name": "Political violence by age, as a 2×2 table",
        "part": 0,
        "method": "chisq-indep",
        "anchor": "ex-violence",
        "tab": "workflow"
      },
      {
        "name": "Does the survey match Alberta's age make-up?",
        "part": 0,
        "method": "chisq-gof",
        "anchor": "ex-alberta",
        "tab": "workflow"
      }
    ],
    "files": [
      "Oct_01_Bivariate_Categorical_Data_Fall26.Rmd"
    ],
    "notes": [
      {
        "id": "oct-1-0",
        "title": "Oct 1 · class notes",
        "file": "sources/class-notes/Oct_01_Bivariate_Categorical_Data_Fall26.nb.html",
        "local": true
      }
    ]
  }
];

const SHEETS = [
  {
    "id": "master-map",
    "title": "Master method map",
    "file": "sheets/master-map.html",
    "group": "Whole-course references",
    "lectures": [
      "Sept 1",
      "Sept 3",
      "Sept 8",
      "Sept 10"
    ],
    "covers": {
      "methods": [
        "prob-xbar",
        "prob-phat",
        "prob-s2",
        "mean-t",
        "mean-boot",
        "prop-one",
        "prop-boot",
        "var-chisq",
        "means-welch",
        "means-boot"
      ],
      "blocks": [
        "clt",
        "phat",
        "chisq-dist",
        "t-dist",
        "distributions"
      ]
    },
    "description": "The original Sept 1–10 map from the question to probability or interval estimation.",
    "local": false
  },
  {
    "id": "method-cards",
    "title": "Sampling distributions and inference cards",
    "file": "sheets/method-cards.html",
    "group": "Probability and distributions",
    "lectures": [
      "Sept 1",
      "Sept 3",
      "Sept 8",
      "Sept 10"
    ],
    "covers": {
      "methods": [
        "prob-xbar",
        "prob-phat",
        "prob-s2",
        "mean-t",
        "mean-boot",
        "prop-one",
        "prop-boot",
        "var-chisq",
        "means-welch",
        "means-boot"
      ],
      "blocks": [
        "clt",
        "phat",
        "chisq-dist",
        "t-dist",
        "ci-meaning",
        "simulation"
      ]
    },
    "description": "Formulas, conditions and R for sampling distributions and conventional or bootstrap intervals.",
    "local": false
  },
  {
    "id": "r-distributions",
    "title": "R distributions reference",
    "file": "sheets/r-distributions.html",
    "group": "Probability and distributions",
    "lectures": [
      "Sept 1",
      "Sept 3",
      "Modules I–III"
    ],
    "covers": {
      "methods": [
        "prob-obs",
        "prob-xbar",
        "prob-phat",
        "prob-s2"
      ],
      "blocks": [
        "distributions",
        "clt",
        "phat",
        "chisq-dist"
      ]
    },
    "description": "Distribution families, d/p/q/r functions, tails and parameter conventions.",
    "local": false
  },
  {
    "id": "sept3-chisq",
    "title": "The sample variance and χ²",
    "file": "sheets/sept3-chisq.html",
    "group": "Probability and distributions",
    "lectures": [
      "Sept 3"
    ],
    "covers": {
      "methods": [
        "prob-s2",
        "var-chisq"
      ],
      "blocks": [
        "chisq-dist"
      ]
    },
    "description": "The χ² transformation, degrees of freedom, S versus S² and a worked probability.",
    "local": false
  },
  {
    "id": "ht1-deep",
    "title": "Testing foundations · deep sheet",
    "file": "sheets/ht1-deep.html",
    "group": "One-sample and testing basics",
    "lectures": [
      "Sept 15"
    ],
    "covers": {
      "methods": [
        "mean-t",
        "prop-one",
        "var-chisq",
        "error-rates"
      ],
      "blocks": [
        "test-logic",
        "p-value",
        "errors-power",
        "ci-meaning"
      ]
    },
    "description": "One-sample decisions, tails, α and β, P-values, conclusions and R.",
    "local": false
  },
  {
    "id": "ht1-card",
    "title": "Testing foundations · quick card",
    "file": "sheets/ht1-card.html",
    "group": "One-sample and testing basics",
    "lectures": [
      "Sept 15"
    ],
    "covers": {
      "methods": [
        "mean-t",
        "prop-one",
        "var-chisq",
        "error-rates"
      ],
      "blocks": [
        "test-logic",
        "p-value",
        "errors-power",
        "ci-meaning"
      ]
    },
    "description": "One-sample decisions, tails, α and β, P-values, conclusions and R.",
    "local": false
  },
  {
    "id": "reg-workflow-r",
    "title": "Regression workflow with R",
    "file": "sheets/reg-workflow-r.html",
    "group": "Regression",
    "lectures": [
      "Sept 24"
    ],
    "covers": {
      "methods": [
        "reg-full",
        "reg-fit",
        "reg-conditions",
        "reg-inference",
        "reg-predict"
      ],
      "blocks": [
        "least-squares",
        "t-dist",
        "ci-meaning",
        "test-logic"
      ]
    },
    "description": "The whole counties analysis with the R alongside every stage.",
    "local": false
  },
  {
    "id": "reg-workflow",
    "title": "Regression workflow",
    "file": "sheets/reg-workflow.html",
    "group": "Regression",
    "lectures": [
      "Sept 24"
    ],
    "covers": {
      "methods": [
        "reg-full",
        "reg-fit",
        "reg-conditions",
        "reg-inference",
        "reg-predict"
      ],
      "blocks": [
        "least-squares",
        "t-dist",
        "ci-meaning",
        "test-logic"
      ]
    },
    "description": "A compact guide from scatterplot through diagnostics, inference and prediction.",
    "local": false
  },
  {
    "id": "reg-notes-1",
    "title": "Regression I: fitting and checking a line",
    "file": "sheets/reg-notes-1.html",
    "group": "Regression",
    "lectures": [
      "Sept 24"
    ],
    "covers": {
      "methods": [
        "reg-fit",
        "reg-conditions"
      ],
      "blocks": [
        "least-squares"
      ]
    },
    "description": "Original guide: a synthetic packing-time example, least squares, residuals, R² and diagnostics. New — check me.",
    "local": false
  },
  {
    "id": "reg-notes-2",
    "title": "Regression II: inference and prediction",
    "file": "sheets/reg-notes-2.html",
    "group": "Regression",
    "lectures": [
      "Sept 24"
    ],
    "covers": {
      "methods": [
        "reg-inference",
        "reg-predict"
      ],
      "blocks": [
        "least-squares",
        "t-dist",
        "ci-meaning",
        "test-logic"
      ]
    },
    "description": "Original guide: packing-time coefficient intervals, t and F tests, mean-response and prediction intervals. New — check me.",
    "local": false
  },
  {
    "id": "practice-midterm",
    "title": "Practice midterm",
    "file": "sheets/practice-midterm.html",
    "group": "Whole-course references",
    "lectures": [
      "Sept 1",
      "Sept 3",
      "Sept 8",
      "Sept 10",
      "Sept 15"
    ],
    "covers": {
      "methods": [
        "prob-obs",
        "prob-xbar",
        "prob-s2",
        "mean-t",
        "mean-boot",
        "means-welch",
        "means-boot",
        "paired",
        "prop-one",
        "error-rates",
        "props-z",
        "props-boot"
      ],
      "blocks": [
        "clt",
        "chisq-dist",
        "t-dist",
        "simulation",
        "ci-meaning",
        "test-logic",
        "errors-power",
        "distributions"
      ]
    },
    "description": "Nine original practice questions covering pre-midterm methods (answer key not published).",
    "local": false
  },
  {
    "id": "r-function-guide",
    "title": "R function guide",
    "file": "sheets/r-function-guide.html",
    "group": "Whole-course references",
    "lectures": [
      "Sept 1",
      "Sept 3",
      "Sept 8",
      "Sept 10",
      "Sept 15"
    ],
    "covers": {
      "methods": [
        "prob-obs",
        "prob-xbar",
        "prob-s2",
        "mean-t",
        "mean-boot",
        "means-welch",
        "means-boot",
        "paired",
        "prop-one",
        "props-z",
        "props-boot",
        "error-rates"
      ],
      "blocks": [
        "distributions",
        "clt",
        "chisq-dist",
        "t-dist",
        "simulation",
        "test-logic"
      ]
    },
    "description": "The pre-midterm R reference organised by question wording; includes plotting and common slips.",
    "local": false
  }
];

/* Reading paths organise the existing, verified content. Dates remain the source of context.
   A chapter shows its own dates in full. `also` lists other chapters an item belongs to: those
   chapters show the item under its lecture date too (e.g. the Sept 15 intervals in Estimation). */
const CHAPTERS = [
  {id:'basics', title:'Basics', question:'How do samples tell us about a population?', description:'Populations, samples and the distributions behind the methods.', dates:['sept-1','sept-3'], visual:'sample', family:'basics'},
  {id:'estimation', title:'Estimation', question:'What is a plausible range for the answer?', description:'Confidence intervals, the bootstrap and comparing two means.', dates:['sept-8','sept-10'], visual:'interval', family:'inference'},
  {id:'testing', title:'Hypothesis testing', question:'How strong is the evidence for a claim?', description:'P-values, decision errors and comparisons between groups.', dates:['sept-15','sept-22','oct-1'], visual:'test', family:'inference'},
  {id:'regression', title:'Regression', question:'How are two numerical variables related?', description:'Fit a line, check it, then make inferences and predictions.', dates:['sept-24'], visual:'regression', family:'regression'}
];
const READING = {
  'sept-1': [
    {title:'Population → sample', block:'population-sample', visual:'sample'},
    {title:'One value from a population', method:'prob-obs'},
    {title:'Sample means & the CLT', block:'clt', method:'prob-xbar', visual:'clt'},
    {title:'Sample proportions', block:'phat', method:'prob-phat'},
    {title:'Sample size for a mean', method:'n-mean', also:['estimation']},
    {title:'Sample size for a proportion', method:'n-prop', also:['estimation']},
    {title:'Distribution reference', block:'distributions'}
  ],
  'sept-3': [
    {title:'Sample spread & chi-square', block:'chisq-dist', method:'prob-s2'}
  ],
  'sept-8': [
    {title:'What does 95% confidence mean?', block:'ci-meaning', visual:'interval'},
    {title:'Estimate a mean', block:'t-dist', method:'mean-t', section:'ci'},
    {title:'Estimate a proportion', block:'phat', method:'prop-one', section:'ci'},
    {title:'Estimate the spread', block:'chisq-dist', method:'var-chisq', section:'ci'},
    {title:'Bootstrap a mean', block:'simulation', method:'mean-boot'},
    {title:'Bootstrap a proportion', method:'prop-boot'}
  ],
  'sept-10': [
    {title:'Two means: bootstrap', block:'simulation', method:'means-boot'},
    {title:'Two means: Welch interval', method:'means-welch', section:'ci'}
  ],
  'sept-15': [
    {title:'The logic of a test', block:'test-logic'},
    {title:'Understand a P-value', block:'p-value', visual:'test'},
    {title:'Errors & power', block:'errors-power', method:'error-rates'},
    {title:'Test one proportion', method:'prop-one', section:'test'},
    {title:'Test one mean', method:'mean-t', section:'test'},
    {title:'Compare matched pairs', method:'paired', section:'test'},
    {title:'Two proportions: bootstrap interval', method:'props-boot', also:['estimation']},
    {title:'Two proportions: adjusted interval', method:'props-z', section:'ci', also:['estimation']}
  ],
  'sept-22': [
    {title:'Two means: permutation test', block:'simulation', method:'means-perm'},
    {title:'Two means: Welch test', method:'means-welch', section:'test'},
    {title:'Two proportions: pooled test', method:'props-z', section:'test'},
    {title:'Two proportions: permutation test', method:'props-perm'},
    {title:'Two means: bootstrap interval (cloud seeding)', method:'means-boot', also:['estimation']}
  ],
  'sept-24': [
    {title:'The whole regression analysis', method:'reg-full', visual:'regression'},
    {title:'Fit & interpret the line', block:'least-squares', method:'reg-fit', visual:'regression'},
    {title:'Check the two conditions', method:'reg-conditions'},
    {title:'Intervals for the coefficients', method:'reg-inference', section:'ci'},
    {title:'Test the slope & model', method:'reg-inference', section:'test'},
    {title:'Predict a mean or one new value', method:'reg-predict'}
  ],
  'oct-1': [
    {title:'Expected counts & chi-square', block:'chisq-stat'},
    {title:'Are two categories related?', method:'chisq-indep'},
    {title:'Does a distribution fit?', method:'chisq-gof'}
  ]
};
const METHOD_NAMES = {
  'prob-obs':'Probability for one observation','prob-xbar':'Probability for a sample mean',
  'prob-phat':'Probability for a sample proportion','prob-s2':'Probability for sample spread',
  'n-mean':'Sample size for a mean','n-prop':'Sample size for a proportion','error-rates':'Error rates & power',
  'mean-t':'One mean: t method','mean-boot':'One mean: bootstrap','var-chisq':'Variance & standard deviation',
  'prop-one':'One proportion','prop-boot':'One proportion: bootstrap','paired':'Matched pairs',
  'means-welch':'Two means: Welch','means-boot':'Two means: bootstrap','means-perm':'Two means: permutation',
  'props-z':'Two proportions: z method','props-boot':'Two proportions: bootstrap','props-perm':'Two proportions: permutation',
  'chisq-gof':'Goodness of fit','chisq-indep':'Independence of two categories',
  'reg-full':'Regression, start to finish','reg-fit':'Fit & interpret a line','reg-conditions':'Check a regression model',
  'reg-inference':'Regression coefficients & model tests','reg-predict':'Regression predictions'
};

