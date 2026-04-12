// ── Chapter data — FCML textbook (Rogers & Girolami) ─────────────────────────
const CH_COLORS = ['#00e5cc','#a99cf5','#f0a030','#e05c70','#40c070','#4ab4f0'];

const chapters = {
  1: {
    title: "Linear Modelling: A Least Squares Approach",
    tag:   "CH · 01",
    desc:  "Defining the linear model, least squares solution, vector/matrix notation, non-linear responses, generalisation, over-fitting, and regularised least squares.",
    sections: [
      { label: "1.1 Linear Modelling", sub: [
          "1.1.1 Defining the model",
          "1.1.2 Modelling assumptions",
          "1.1.3 Defining a good model",
          "1.1.4 The least squares solution",
          "1.1.5 Worked example",
          "1.1.6 Least squares fit — Olympic data",
      ]},
      { label: "1.2 Making Predictions", sub: [
          "1.2.1 A second Olympic dataset",
      ]},
      { label: "1.3 Vector / Matrix Notation", sub: [
          "1.3.1 Example",
          "1.3.2 Numerical example",
          "1.3.3 Making predictions",
      ]},
      { label: "1.4 – 1.6", sub: [
          "1.4 Non-linear response",
          "1.5 Generalisation & over-fitting",
          "1.5.1 Validation data",
          "1.5.2 Cross-validation",
          "1.5.3 K-fold scaling",
          "1.6 Regularised least squares",
      ]},
    ],
    programs: [
      { section: "1.1.4 The least squares solution",
        title:   "Least squares — closed form",
        lang:    "python",
        code:    '<span class="kw">import</span> numpy <span class="kw">as</span> np\n\n<span class="fn">def</span> fit_ls(Phi, t):\n    <span class="cm"># w* = (ΦᵀΦ)⁻¹Φᵀt</span>\n    <span class="kw">return</span> np.linalg.<span class="fn">solve</span>(Phi.T @ Phi, Phi.T @ t)' },
      { section: "1.5.2 Cross-validation",
        title:   "K-fold cross-validation",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.model_selection <span class="kw">import</span> KFold\n<span class="kw">import</span> numpy <span class="kw">as</span> np\n\nkf = <span class="fn">KFold</span>(n_splits=<span class="num">5</span>, shuffle=<span class="num">True</span>, random_state=<span class="num">42</span>)\nerrs = []\n<span class="kw">for</span> tr, val <span class="kw">in</span> kf.<span class="fn">split</span>(X):\n    w = <span class="fn">fit_ls</span>(Phi[tr], t[tr])\n    errs.<span class="fn">append</span>(np.<span class="fn">mean</span>((t[val] - Phi[val] @ w)**<span class="num">2</span>))' },
      { section: "1.6 Regularised least squares",
        title:   "Ridge regression",
        lang:    "python",
        code:    '<span class="fn">def</span> ridge(Phi, t, lam=<span class="num">1e-3</span>):\n    D = Phi.shape[<span class="num">1</span>]\n    <span class="cm"># w* = (ΦᵀΦ + λI)⁻¹Φᵀt</span>\n    <span class="kw">return</span> np.linalg.<span class="fn">solve</span>(\n        Phi.T @ Phi + lam * np.<span class="fn">eye</span>(D), Phi.T @ t\n    )' },
    ]
  },

  2: {
    title: "Linear Modelling: A Maximum Likelihood Approach",
    tag:   "CH · 02",
    desc:  "Probabilistic foundations, random variables, popular distributions, likelihood, bias-variance trade-off, and variability in predictions.",
    sections: [
      { label: "2.1 – 2.2 Foundations", sub: [
          "2.1 Errors as noise",
          "2.1.1 Thinking generatively",
          "2.2.1 Random variables",
          "2.2.2 Probability and distributions",
          "2.2.3 Adding probabilities",
          "2.2.4 Conditional probabilities",
          "2.2.5 Joint probabilities",
          "2.2.6 Marginalisation",
          "2.2.7 Bayes' rule",
          "2.2.8 Expectations",
      ]},
      { label: "2.3 Discrete Distributions", sub: [
          "2.3.1 Bernoulli distribution",
          "2.3.2 Binomial distribution",
          "2.3.3 Multinomial distribution",
      ]},
      { label: "2.4 – 2.5 Continuous Densities", sub: [
          "2.4 Continuous random variables",
          "2.5.1 Uniform density",
          "2.5.2 Beta density",
          "2.5.3 Gaussian density",
          "2.5.4 Multivariate Gaussian",
      ]},
      { label: "2.6 – 2.9 Likelihood & MLE", sub: [
          "2.6 Summary",
          "2.7 Thinking generatively continued",
          "2.8 Likelihood",
          "2.8.1 Dataset likelihood",
          "2.8.2 Maximum likelihood",
          "2.8.3 MLE characteristics",
          "2.8.4 MLE favours complex models",
          "2.9 Bias-variance trade-off",
      ]},
      { label: "2.10 – 2.11 Variability", sub: [
          "2.10 Effect of noise on parameters",
          "2.10.1 Uncertainty in estimates",
          "2.10.2 Comparison with empirical values",
          "2.10.3 Variability — Olympic data",
          "2.11 Variability in predictions",
          "2.11.1 Predictive variability — example",
          "2.11.2 Expected values of estimators",
      ]},
    ],
    programs: [
      { section: "2.2.1 Random variables",
        title:   "Random Sampling with a Gaussian",
        lang:    "interactive",
        file:    "content/ch2/random_sampling_gaussian.html" },
      { section: "2.5.4 Multivariate Gaussian",
        title:   "Gaussian Explorer",
        lang:    "interactive",
        file:    "content/ch2/gaussian_explorer_adaptive.html" },
      { section: "2.8.2 Maximum likelihood",
        title:   "MLE — Gaussian noise model",
        lang:    "python",
        code:    '<span class="cm"># MLE: w* = (ΦᵀΦ)⁻¹Φᵀt</span>\nw_mle = np.linalg.<span class="fn">solve</span>(Phi.T @ Phi, Phi.T @ t)\n\n<span class="cm"># MLE for σ²</span>\nresid = t - Phi @ w_mle\nsig2  = (resid @ resid) / <span class="fn">len</span>(t)  <span class="cm"># 1/N·||t-Φw*||²</span>' },
      { section: "2.3.1 Bernoulli distribution",
        title:   "Bernoulli log-likelihood",
        lang:    "python",
        code:    '<span class="fn">def</span> bern_loglik(mu, y):\n    <span class="cm"># Σ y·log μ + (1-y)·log(1-μ)</span>\n    <span class="kw">return</span> np.<span class="fn">sum</span>(y * np.<span class="fn">log</span>(mu) + (<span class="num">1</span>-y) * np.<span class="fn">log</span>(<span class="num">1</span>-mu))' },
      { section: "2.9 Bias-variance trade-off",
        title:   "Bias-variance decomposition",
        lang:    "python",
        code:    '<span class="cm"># E[(t - ŷ)²] = Bias² + Variance + Noise</span>\nbias2    = (mean_pred - true_fn)**<span class="num">2</span>\nvariance = np.<span class="fn">var</span>(preds, axis=<span class="num">0</span>)\nnoise    = sig2 * np.<span class="fn">ones_like</span>(bias2)' },
    ]
  },

  3: {
    title: "The Bayesian Approach to Machine Learning",
    tag:   "CH · 03",
    desc:  "Coin game, exact posterior, three scenarios, marginal likelihoods, hyperparameters, graphical models, and Bayesian treatment of Olympic data.",
    sections: [
      { label: "3.1 – 3.3 The Coin Game", sub: [
          "3.1 A coin game",
          "3.1.1 Counting heads",
          "3.1.2 The Bayesian way",
          "3.2 The exact posterior",
          "3.3.1 No prior knowledge",
          "3.3.2 The fair coin scenario",
          "3.3.3 A biased coin",
          "3.3.4 Three scenarios — summary",
          "3.3.5 Adding more data",
      ]},
      { label: "3.4 – 3.6 Model Comparison", sub: [
          "3.4 Marginal likelihoods",
          "3.4.1 Model comparison",
          "3.5 Hyperparameters",
          "3.6 Graphical models",
      ]},
      { label: "3.8 Bayesian Olympic Model", sub: [
          "3.8.1 The model",
          "3.8.2 The likelihood",
          "3.8.3 The prior",
          "3.8.4 The posterior",
          "3.8.5 First-order polynomial",
          "3.8.6 Making predictions",
          "3.9 Marginal likelihood — model order selection",
      ]},
    ],
    programs: [
      { section: "3.1.1 Counting heads",
        title:   "Binomial Distribution Explorer",
        file:    "content/ch3/binomial_explorer.html" },
      { section: "3.1.2 The Bayesian way",
        title:   "Beta-Binomial posterior update",
        lang:    "python",
        code:    '<span class="kw">from</span> scipy.stats <span class="kw">import</span> beta\n<span class="kw">import</span> numpy <span class="kw">as</span> np\n\nalpha0, beta0 = <span class="num">1</span>, <span class="num">1</span>  <span class="cm"># uniform prior</span>\nheads, tails  = <span class="num">7</span>, <span class="num">3</span>\n\nalpha_n = alpha0 + heads\nbeta_n  = beta0  + tails\n<span class="cm"># Posterior: Beta(α₀+H, β₀+T)</span>\nposterior = <span class="fn">beta</span>(alpha_n, beta_n)' },
      { section: "3.8.4 The posterior",
        title:   "Bayesian linear regression posterior",
        lang:    "python",
        code:    '<span class="cm"># Prior: w ~ N(0, α⁻¹I)  Likelihood: t ~ N(Φw, β⁻¹I)</span>\nS_inv = alpha * np.<span class="fn">eye</span>(D) + beta_n * Phi.T @ Phi\nS     = np.linalg.<span class="fn">inv</span>(S_inv)\nm     = beta_n * S @ Phi.T @ t  <span class="cm"># posterior mean</span>' },
    ]
  },

  4: {
    title: "Bayesian Inference",
    tag:   "CH · 04",
    desc:  "Non-conjugate models, binary responses, MAP solution, Laplace approximation, and sampling techniques including Metropolis-Hastings.",
    sections: [
      { label: "4.1 – 4.3 Non-conjugate Models", sub: [
          "4.1 Non-conjugate models",
          "4.2 Binary responses",
          "4.2.1 A model for binary responses",
          "4.3 MAP solution",
      ]},
      { label: "4.4 Laplace Approximation", sub: [
          "4.4 The Laplace approximation",
          "4.4.1 Example — gamma density",
          "4.4.2 Laplace for binary response model",
      ]},
      { label: "4.5 Sampling Techniques", sub: [
          "4.5.1 Playing darts",
          "4.5.2 Metropolis-Hastings algorithm",
          "4.5.3 The art of sampling",
      ]},
    ],
    programs: [
      { section: "4.5.2 Metropolis-Hastings algorithm",
        title:   "Metropolis-Hastings sampler",
        lang:    "python",
        code:    '<span class="fn">def</span> mh_sampler(log_target, x0, n=<span class="num">5000</span>, sigma=<span class="num">0.5</span>):\n    x, samples = x0, [x0]\n    <span class="kw">for</span> _ <span class="kw">in</span> <span class="fn">range</span>(n):\n        x_prop = x + np.random.<span class="fn">normal</span>(<span class="num">0</span>, sigma, x.shape)\n        log_r  = <span class="fn">log_target</span>(x_prop) - <span class="fn">log_target</span>(x)\n        <span class="kw">if</span> np.<span class="fn">log</span>(np.random.<span class="fn">rand</span>()) < log_r:\n            x = x_prop\n        samples.<span class="fn">append</span>(x)\n    <span class="kw">return</span> np.<span class="fn">array</span>(samples)' },
      { section: "4.3 MAP solution",
        title:   "MAP estimate — logistic regression",
        lang:    "python",
        code:    '<span class="fn">from</span> scipy.optimize <span class="kw">import</span> minimize\n<span class="kw">import</span> numpy <span class="kw">as</span> np\n\n<span class="fn">def</span> neg_log_posterior(w, Phi, t, alpha=<span class="num">1.0</span>):\n    mu  = <span class="num">1</span> / (<span class="num">1</span> + np.<span class="fn">exp</span>(-Phi @ w))\n    ll  = np.<span class="fn">sum</span>(t*np.<span class="fn">log</span>(mu+<span class="num">1e-12</span>) + (<span class="num">1</span>-t)*np.<span class="fn">log</span>(<span class="num">1</span>-mu+<span class="num">1e-12</span>))\n    <span class="kw">return</span> -(ll - <span class="num">0.5</span>*alpha*(w@w))' },
    ]
  },

  5: {
    title: "Classification",
    tag:   "CH · 05",
    desc:  "Probabilistic and non-probabilistic classifiers, Bayes classifier, logistic regression, KNN, SVMs, and classification performance metrics.",
    sections: [
      { label: "5.1 – 5.2 Probabilistic Classifiers", sub: [
          "5.1 The general problem",
          "5.2.1 The Bayes classifier",
          "5.2.1.3 Gaussian class-conditionals",
          "5.2.1.5 Naive-Bayes assumption",
          "5.2.1.6 Classifying text",
          "5.2.2 Logistic regression",
          "5.2.2.2 Non-linear decision functions",
          "5.2.2.3 Gaussian process",
      ]},
      { label: "5.3 Non-probabilistic Classifiers", sub: [
          "5.3.1 K-nearest neighbours",
          "5.3.1.1 Choosing K",
          "5.3.2 Support vector machines",
          "5.3.2.1 The margin",
          "5.3.2.2 Maximising the margin",
          "5.3.2.4 Support vectors",
          "5.3.2.5 Soft margins",
          "5.3.2.6 Kernels",
      ]},
      { label: "5.4 Performance Metrics", sub: [
          "5.4.1 Accuracy — 0/1 loss",
          "5.4.2 Sensitivity and specificity",
          "5.4.3 Area under ROC curve",
          "5.4.4 Confusion matrices",
          "5.5 Discriminative vs generative",
      ]},
    ],
    programs: [
      { section: "5.2.2 Logistic regression",
        title:   "Logistic regression — sklearn",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.linear_model <span class="kw">import</span> LogisticRegression\n\nclf = <span class="fn">LogisticRegression</span>(C=<span class="num">1.0</span>, max_iter=<span class="num">500</span>)\nclf.<span class="fn">fit</span>(X_tr, y_tr)\nprobs = clf.<span class="fn">predict_proba</span>(X_val)[:, <span class="num">1</span>]' },
      { section: "5.3.2 Support vector machines",
        title:   "SVM — RBF kernel",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.svm <span class="kw">import</span> SVC\n\nclf = <span class="fn">SVC</span>(C=<span class="num">1.0</span>, kernel=<span class="str">\'rbf\'</span>, gamma=<span class="str">\'scale\'</span>, probability=<span class="kw">True</span>)\nclf.<span class="fn">fit</span>(X_tr, y_tr)\nacc = clf.<span class="fn">score</span>(X_val, y_val)' },
      { section: "5.4.3 Area under ROC curve",
        title:   "ROC curve + AUC",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.metrics <span class="kw">import</span> roc_curve, auc\n\nfpr, tpr, _ = <span class="fn">roc_curve</span>(y_val, probs)\nroc_auc     = <span class="fn">auc</span>(fpr, tpr)\n<span class="cm"># plot: plt.plot(fpr, tpr, label=f\'AUC={roc_auc:.3f}\')</span>' },
      { section: "5.3.1 K-nearest neighbours",
        title:   "KNN classifier",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.neighbors <span class="kw">import</span> KNeighborsClassifier\n\nclf = <span class="fn">KNeighborsClassifier</span>(n_neighbors=<span class="num">5</span>)\nclf.<span class="fn">fit</span>(X_tr, y_tr)\nacc = clf.<span class="fn">score</span>(X_val, y_val)' },
    ]
  },

  6: {
    title: "Clustering",
    tag:   "CH · 06",
    desc:  "K-means clustering, mixture models, EM algorithm, MAP estimates with EM, and Bayesian mixture models.",
    sections: [
      { label: "6.1 – 6.2 K-Means", sub: [
          "6.1 The general problem",
          "6.2 K-means clustering",
          "6.2.1 Choosing number of clusters",
          "6.2.2 Where K-means fails",
          "6.2.3 Kernelised K-means",
      ]},
      { label: "6.3 Mixture Models", sub: [
          "6.3.1 A generative process",
          "6.3.2 Mixture model likelihood",
          "6.3.3 The EM algorithm",
          "6.3.3.1 Updating πk",
          "6.3.3.2 Updating μk",
          "6.3.3.3 Updating Σk",
          "6.3.3.4 Updating qnk",
          "6.3.3.5 Some intuition",
          "6.3.4 Example",
          "6.3.5 EM finds local optima",
          "6.3.6 Choosing number of components",
          "6.3.7 Other mixture components",
          "6.3.8 MAP estimates with EM",
          "6.3.9 Bayesian mixture models",
      ]},
    ],
    programs: [
      { section: "6.2 K-means clustering",
        title:   "K-means — sklearn",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.cluster <span class="kw">import</span> KMeans\n\nkm = <span class="fn">KMeans</span>(n_clusters=<span class="num">3</span>, random_state=<span class="num">42</span>, n_init=<span class="str">\'auto\'</span>)\nkm.<span class="fn">fit</span>(X)\nlabels  = km.labels_\ncenters = km.cluster_centers_' },
      { section: "6.3.3 The EM algorithm",
        title:   "Gaussian Mixture Model — EM",
        lang:    "python",
        code:    '<span class="fn">from</span> sklearn.mixture <span class="kw">import</span> GaussianMixture\n\ngmm = <span class="fn">GaussianMixture</span>(n_components=<span class="num">3</span>, covariance_type=<span class="str">\'full\'</span>,\n                       random_state=<span class="num">42</span>)\ngmm.<span class="fn">fit</span>(X)\nresponsibilities = gmm.<span class="fn">predict_proba</span>(X)  <span class="cm"># qnk</span>' },
      { section: "6.2.1 Choosing number of clusters",
        title:   "Elbow method — inertia",
        lang:    "python",
        code:    'inertias = []\n<span class="kw">for</span> k <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="num">11</span>):\n    km = <span class="fn">KMeans</span>(n_clusters=k, n_init=<span class="str">\'auto\'</span>).<span class="fn">fit</span>(X)\n    inertias.<span class="fn">append</span>(km.inertia_)\n<span class="cm"># plot inertias vs k to find the elbow</span>' },
    ]
  }
};

// ── Content routing map ───────────────────────────────────────────────────────
// Auto-populated from chapters[n].programs where entry has a .file property.
// You can also manually add:  pages[ch][tab]['section title'] = 'path/to/file.html'
const pages = {
  1:{ overview:{}, notes:{}, derivations:{}, problems:{}, programs:{} },
  2:{ overview:{}, notes:{}, derivations:{}, problems:{}, programs:{} },
  3:{ overview:{}, notes:{}, derivations:{}, problems:{}, programs:{} },
  4:{ overview:{}, notes:{}, derivations:{}, problems:{}, programs:{} },
  5:{ overview:{}, notes:{}, derivations:{}, problems:{}, programs:{} },
  6:{ overview:{}, notes:{}, derivations:{}, problems:{}, programs:{} },
};

// Programs with .file are launched via the programs tab list — no auto-wire needed.

// ── State ─────────────────────────────────────────────────────────────────────
let currentCh  = null;
let currentTab = 'overview';
let currentSub = null;
const TABS = ['overview','notes','derivations','problems','programs'];

// ── Navigation ────────────────────────────────────────────────────────────────
function openChapter(n) {
  currentCh = n; currentSub = null;
  const ch  = chapters[n], col = CH_COLORS[n - 1];
  document.getElementById('ch-list').style.display = 'none';
  const sl = document.getElementById('sub-list');
  sl.style.display = 'block';
  let html = `<button class="back-btn" style="border-color:${col}44;color:${col}" onclick="goBack()">&#8592; back</button>`;
  ch.sections.forEach(sec => {
    html += `<div class="sub-section-label">${sec.label}</div>`;
    sec.sub.forEach(s => {
      // tag sections that have a linked program
      const hasFile = ch.programs.some(p => p.file && p.section === s);
      const badge   = hasFile
        ? `<span style="margin-left:auto;font-size:9px;font-family:'IBM Plex Mono',monospace;color:#f0a030;background:#f0a03018;border:1px solid #f0a03044;border-radius:3px;padding:1px 5px;flex-shrink:0">PRG</span>`
        : '';
      html += `<button class="sub-item" data-col="${col}" onclick="loadSub('${s.replace(/'/g,"\\'")}',this)" style="display:flex;align-items:center;justify-content:space-between;gap:6px"><span style="flex:1;text-align:left">${s}</span>${badge}</button>`;
    });
  });
  sl.innerHTML = html;
  sl.querySelectorAll('.sub-item').forEach(el => {
    const c = el.dataset.col;
    el.addEventListener('mouseenter', function() { if (!this.classList.contains('active-sub')) this.style.borderLeftColor = c; });
    el.addEventListener('mouseleave', function() { if (!this.classList.contains('active-sub')) this.style.borderLeftColor = '#1e2530'; });
  });
  setBreadcrumb(n, ch.title, null, col);
  loadContent(ch, null, col);
}

function goBack() {
  currentCh = null; currentSub = null;
  document.getElementById('ch-list').style.display = 'block';
  document.getElementById('sub-list').style.display = 'none';
  document.getElementById('breadcrumb').innerHTML =
    `<span>root</span><span class="sep">/</span><span class="active">select a chapter</span>`;
  showInline(`<div class="welcome-state"><div class="big-ch">CH</div><p>← select a chapter to begin</p></div>`);
}

function loadSub(name, el) {
  currentSub = name;
  const col = CH_COLORS[currentCh - 1];
  document.querySelectorAll('.sub-item').forEach(b => {
    b.classList.remove('active-sub');
    b.style.borderLeftColor = '#1e2530';
    b.style.color = ''; b.style.background = '';
  });
  el.classList.add('active-sub');
  el.style.borderLeftColor = col; el.style.color = col; el.style.background = col + '11';
  setBreadcrumb(currentCh, chapters[currentCh].title, name, col);
  loadContent(chapters[currentCh], name, col);
}

function switchTab(tab) {
  currentTab = tab;
  TABS.forEach(t => document.getElementById('tab-' + t).classList.toggle('active-tab', t === tab));
  if (tab === 'programs') { renderAllPrograms(); return; }
  if (currentCh) {
    loadContent(chapters[currentCh], currentSub, CH_COLORS[currentCh - 1]);
  } else {
    showInline(`<div class="welcome-state"><div class="big-ch">CH</div><p>← select a chapter to begin</p></div>`);
  }
}

function setBreadcrumb(n, title, sub, col) {
  document.getElementById('breadcrumb').innerHTML =
    `<span>root</span><span class="sep">/</span>` +
    `<span style="color:${col}88">ch${n}</span><span class="sep">/</span>` +
    `<span class="active" style="color:${col}">${sub || title}</span>`;
}

// ── Content loading ───────────────────────────────────────────────────────────
function loadContent(ch, sub, col) {
  // Programs tab always renders the global list
  if (currentTab === 'programs') { renderAllPrograms(); return; }
  const tabMap  = pages[currentCh]?.[currentTab] || {};
  const pageKey = sub || '_default';
  const path    = tabMap[pageKey] || tabMap['_default'] || null;
  if (path) { loadIframe(path); } else { renderInline(ch, sub, col); }
}

function loadIframe(path) {
  const frame   = document.getElementById('sub-frame');
  const content = document.getElementById('inline-content');
  frame.style.display   = 'block';
  content.style.display = 'none';
  frame.src = path;
}

function showInline(html) {
  const frame   = document.getElementById('sub-frame');
  const content = document.getElementById('inline-content');
  frame.style.display   = 'none';
  content.style.display = 'block';
  content.innerHTML = html;
}

// ── Global programs list — all chapters, all programs ────────────────────────
function renderAllPrograms() {
  const pAccent = `display:inline-block;width:3px;height:14px;background:#f0a030;border-radius:2px;margin-right:8px;vertical-align:middle`;
  let html = `
    <div class="panel-hero">
      <span class="ch-tag prog" style="color:#f0a030;background:#f0a03011;border-color:#f0a03044">ALL CHAPTERS · PROGRAMS</span>
      <h2>Program Library</h2>
      <p>Every tagged program across all six chapters. Click a section name to jump there, or launch interactive tools directly.</p>
    </div>`;

  Object.entries(chapters).forEach(([n, ch]) => {
    const col = CH_COLORS[n - 1];
    html += `
      <div style="margin-bottom:28px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid #1e2530">
          <span style="font-family:'IBM Plex Mono',monospace;font-size:20px;color:${col};background:${col}11;border:1px solid ${col}44;padding:5px 20px;border-radius:5px;letter-spacing:0.06em">${ch.tag}</span>
          <span style="font-size:20px;font-weight:600;color:#c9d1d9">${ch.title}</span>
        </div>
        ${ch.programs.map(p => {
          if (p.file) {
            return `
              <div class="section-block" style="margin-bottom:10px">
                <div class="prog-header">
                  <h3><span style="${pAccent}"></span>${p.title}</h3>
                  <span class="run-badge">interactive</span>
                </div>
                <p style="font-size:11px;color:#4a5568;margin-bottom:10px;font-family:'IBM Plex Mono',monospace">
                  <span style="color:${col}88">ch${n}</span> · ${p.section}
                </p>
                <button onclick="loadIframe('${p.file}')"
                  style="background:#f0a03018;border:1px solid #f0a03044;border-radius:4px;
                         padding:6px 16px;font-size:12px;font-family:'IBM Plex Mono',monospace;
                         color:#f0a030;cursor:pointer">&#9654; Launch explorer</button>
              </div>`;
          } else {
            return `
              <div class="section-block" style="margin-bottom:10px">
                <div class="prog-header">
                  <h3><span style="${pAccent}"></span>${p.title}</h3>
                  <span class="run-badge">${p.lang}</span>
                </div>
                <p style="font-size:11px;color:#4a5568;margin-bottom:8px;font-family:'IBM Plex Mono',monospace">
                  <span style="color:${col}88">ch${n}</span> · ${p.section}
                </p>
                <div class="code-block">${p.code}</div>
              </div>`;
          }
        }).join('')}
      </div>`;
  });

  showInline(html);
}

// ── Inline stub renderer ──────────────────────────────────────────────────────
function renderInline(ch, sub, col) {
  col = col || '#00e5cc';
  const label    = sub || ch.title;
  const tagStyle = `color:${col};background:${col}11;border-color:${col}44`;
  const accent   = `display:inline-block;width:3px;height:14px;background:${col};border-radius:2px;margin-right:8px;vertical-align:middle`;
  const pAccent  = `display:inline-block;width:3px;height:14px;background:#f0a030;border-radius:2px;margin-right:8px;vertical-align:middle`;
  let html = '';

  if (currentTab === 'overview') {
    // find programs tagged to this section
    const tagged = ch.programs.filter(p => p.section === sub);
    const prgLink = tagged.length
      ? `<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">${tagged.map(p =>
          `<button onclick="switchTab('programs')"
            style="background:#f0a03018;border:1px solid #f0a03044;border-radius:4px;padding:5px 12px;
                   font-size:11px;font-family:'IBM Plex Mono',monospace;color:#f0a030;cursor:pointer">
            &#9654; ${p.title}</button>`).join('')}</div>`
      : '';

    html = `
      <div class="panel-hero">
        <span class="ch-tag" style="${tagStyle}">${ch.tag} · OVERVIEW</span>
        <h2>${sub || ch.title}</h2>
        <p>${sub ? 'Section <strong style="color:#c9d1d9">' + sub + '</strong> — add content in the pages map or drop a sub-page HTML into content/.' : ch.desc}</p>
        ${prgLink}
      </div>
      <div class="card-grid">
        <div class="info-card"><h4>Sections</h4><p class="val">${ch.sections.reduce((a,s)=>a+s.sub.length,0)}</p></div>
        <div class="info-card"><h4>Programs</h4><p class="val" style="color:#f0a030">${ch.programs.length}</p></div>
        <div class="info-card"><h4>Chapter</h4><p class="val" style="color:${col}">${currentCh}</p></div>
      </div>
      <div class="section-block"><h3><span style="${accent}"></span>Key Concepts</h3><p>Stub — wire up a content file or add notes here.</p></div>
      <div class="section-block"><h3><span style="${accent}"></span>Main Results</h3><p>Stub — theorems and equations for <em>${label}</em>.</p></div>`;

  } else if (currentTab === 'notes') {
    html = `
      <div class="panel-hero">
        <span class="ch-tag" style="${tagStyle}">${ch.tag} · NOTES</span>
        <h2>${sub || ch.title}</h2><p>Lecture notes and annotations.</p>
      </div>
      <div class="section-block"><h3><span style="${accent}"></span>Notation & Conventions</h3>
        <div class="code-block"><span class="kw">p</span>(t_n | x_n, w, σ²) = <span class="fn">N</span>(w⊤x_n, σ²)\nΦ ∈ ℝ^{N×D},  w ∈ ℝ^D,  t ∈ ℝ^N</div>
      </div>`;

  } else if (currentTab === 'derivations') {
    html = `
      <div class="panel-hero">
        <span class="ch-tag" style="${tagStyle}">${ch.tag} · DERIVATIONS</span>
        <h2>${sub || ch.title}</h2><p>Step-by-step derivations.</p>
      </div>
      <div class="section-block"><h3><span style="${accent}"></span>Stub</h3>
        <div class="code-block"><span class="kw">∂L/∂w</span> = <span class="fn">−2Φ⊤</span>(t − Φw) + 2λw\n→ w* = (Φ⊤Φ + λI)^{−1}Φ⊤t</div>
      </div>`;

  } else if (currentTab === 'problems') {
    html = `
      <div class="panel-hero">
        <span class="ch-tag" style="${tagStyle}">${ch.tag} · PROBLEMS</span>
        <h2>${sub || ch.title}</h2><p>Practice problems for ${label}.</p>
      </div>
      <div class="section-block"><h3><span style="${accent}"></span>Problem stub</h3><p>Add problems here or link a content file.</p></div>`;

  } else if (currentTab === 'programs') {
    // Show all programs for this chapter, or filtered to section if one is active
    const progs = sub
      ? ch.programs.filter(p => p.section === sub)
      : ch.programs;

    if (progs.length === 0) {
      html = `
        <div class="panel-hero">
          <span class="ch-tag prog">${ch.tag} · PROGRAMS</span>
          <h2>${sub || ch.title}</h2>
          <p style="color:#4a5568">No programs tagged to this section yet.</p>
        </div>`;
    } else {
      let blocks = progs.map(p => {
        if (p.file) {
          // linked program — show a launch card instead of inline code
          return `
            <div class="section-block" style="margin-bottom:16px">
              <div class="prog-header">
                <h3><span style="${pAccent}"></span>${p.title}</h3>
                <span class="run-badge">interactive</span>
              </div>
              <p style="font-size:13px;color:#6b7280;margin-bottom:10px">Tagged to: <span style="color:#c9d1d9">${p.section}</span></p>
              <button onclick="loadIframe('${p.file}')"
                style="background:#f0a03018;border:1px solid #f0a03044;border-radius:4px;
                       padding:7px 18px;font-size:12px;font-family:'IBM Plex Mono',monospace;
                       color:#f0a030;cursor:pointer">&#9654; Launch explorer</button>
            </div>`;
        } else {
          return `
            <div class="section-block" style="margin-bottom:16px">
              <div class="prog-header">
                <h3><span style="${pAccent}"></span>${p.title}</h3>
                <span class="run-badge">${p.lang}</span>
              </div>
              <p style="font-size:12px;color:#4a5568;margin-bottom:8px;font-family:'IBM Plex Mono',monospace">↳ ${p.section}</p>
              <div class="code-block">${p.code}</div>
            </div>`;
        }
      }).join('');

      html = `
        <div class="panel-hero">
          <span class="ch-tag prog">${ch.tag} · PROGRAMS</span>
          <h2>${sub ? sub : ch.title}</h2>
          <p>${sub ? 'Programs tagged to this section.' : 'All programs for this chapter. Click a section in the sidebar to filter.'}</p>
        </div>${blocks}`;
    }
  }

  showInline(html);
}
