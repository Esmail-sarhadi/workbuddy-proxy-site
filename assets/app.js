(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- i18n ---------------- */
  const EN = {
    skip: "Skip to content",
    navAria: "Main navigation",
    navSim: "Simulator",
    navPool: "Account pool",
    navShim: "Architecture",
    navStart: "Quick start",
    heroEyebrow: "workbuddy-proxy 1.0.17 · Free-first edition · MIT license",
    heroTitle: 'Zero-credit <span class="grad-text">first.</span><br />Credits, last resort.',
    heroLead: "When the model you asked for ran out of quota, its paid twin used to jump ahead of every other free model in the plan — silently burning your credits. This edition puts free models back in front, spreads load evenly across your accounts, and brings Claude Code onto the same pool.",
    ctaGithub: "View on GitHub",
    ctaSim: "Try the live simulator",
    m1Label: "Credit balance",
    m1Sub: "from 3390.13 — untouched",
    m2Label: "Model order",
    m2Sub: "zero-credit before paid twin",
    m3Label: "Automated tests",
    m3Sub: "Linux and Windows in CI",
    ledgerLabel: "Pool credit ledger",
    zeroSpent: "0 credits spent",
    simTitle: "See why your credits were burning",
    simDesc: 'Send a request for <code class="mono" dir="ltr">deepseek-v4.1-flash</code>. Drain free allowances and watch where this build routes versus version 1.0.17.',
    modeFork: "This build (prefer)",
    modeFree: "Strict free mode",
    modeUpstream: "Version 1.0.17 (original)",
    simSend: "Send request",
    simDrainFirst: "Drain first model",
    simDrainAll: "Drain all free",
    simReset: "Reset",
    chainLabel: 'fallbackChain("deepseek-v4.1-flash") — scanned left to right:',
    slBalance: "Pool credits",
    slFree: "Free answers",
    slPaid: "Paid answers",
    poolTitle: "A new account works from the very next request",
    poolDesc: "The primary account used to swallow nearly all traffic while freshly added accounts waited behind everyone (a real ledger: 2,572 requests on one account vs. 81 on the others combined). Now the least-recently-used account in each health tier goes first.",
    poolOld: "Before: primary-first",
    poolNew: "Now: LRU spread",
    poolRun200: "+200 requests",
    poolReset: "Reset",
    legActive: "In rotation",
    legPrimary: "Primary account",
    poolTotalLabel: "Total requests:",
    pCard1T: "lastUsedAt stamped on slot acquire",
    pCard1B: "The timestamp is written the moment the account lock is taken, so concurrent requests fan out across accounts instead of piling onto one.",
    pCard2T: "Chain held to the served catalog",
    pCard2B: "chainFor drops model ids that your plan does not actually serve, saving a wasted round trip and a pointless 429.",
    pCard3T: "Pool-wide daily check-in in-process",
    pCard3B: "A Claim daily credits button and POST /checkin/claim-all claim the daily bonus of every pooled account inside the process that owns the store.",
    archTitle: "Claude Code runs on zero-credit models too",
    archDesc: 'WorkBuddy rejects Anthropic clients with HTTP 403 code 11128 over the x-anthropic-billing-header. A tiny shim on port 3021 solves that and picks a free model that still has capacity.',
    nodeClientSub: "Anthropic Messages API",
    nodeShimSub: "Strips blocked header + picks a zero-credit model with room",
    nodeProxySub: "LRU rotation across accounts · free-first chain",
    nodeUpSub: "10 OAuth accounts · zero-credit usage",
    shimReason: "Why this pick? It costs zero credits and at least one account still has room for it. Only when no free model can answer does the shim fall through to a paid preference.",
    f1T: "Proxy-crash fix in compaction",
    f1B: "One failing compaction worker used to orphan its siblings' promises — an unhandled rejection that kills Node 15+ and takes down the whole proxy. Each worker promise now keeps a handler.",
    f2T: "Tests isolated from your live pool",
    f2B: "Upstream tests overwrote the real store.json and logged the pool out. npm test now runs every test file against a throwaway HOME directory.",
    f3T: "Read-only diagnostic tools",
    f3B: "Four new tools to inspect zero-credit models, audit credit spend, claim daily bonuses and start the stack in one command — none of them mutate state.",
    f4T: "Self-contained and dependency-free",
    f4B: "Model routing, the account pool, the shim and the entire test suite live in one MIT-licensed repository — zero runtime packages and no middleman services.",
    proofTitle: "Measured, not promised",
    proofDesc: "A live request was sent through the shim and the pool ledger was read straight from the server's own meter before and after.",
    qsTitle: "Three minutes to your first request",
    qsDesc: "You only need Node.js. There isn't a single runtime dependency to install.",
    copyBtn: "Copy",
    q1: "Does this block paid models permanently?",
    a1: 'No. Under the default <code class="mono" dir="ltr">prefer</code> policy a paid model is only tried once every zero-credit model is out of allowance. Flip on <code class="mono" dir="ltr">free</code> mode in the panel and not a single credit can be spent.',
    q2: "Where does the core logic live?",
    a2: 'The policy changes fit into six files under <code class="mono" dir="ltr">src/</code>. Architecture notes and file-by-file rationale are in <code class="mono" dir="ltr">FORK-NOTES.md</code>.',
    q3: "Any known limitations?",
    a3: 'Proxy logs are not persisted to disk, and <code class="mono" dir="ltr">/v1/messages/count_tokens</code> is not implemented. Both are documented openly in the fork notes.',
    q4: "What license is it? Is it free?",
    a4: "Yes — MIT licensed. Run it on your own machine, modify it and share it freely.",
    finalTitle: "Your free models have been waiting.",
    finalSub: "Full source, test suite, Anthropic shim and bilingual documentation — all on GitHub.",
    footLeft: "workbuddy-proxy · Free-First edition — built by Esmail Sarhadi · MIT license"
  };

  const I18N = { fa: {}, en: EN };
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    I18N.fa[el.dataset.i18n] = el.innerHTML;
  });

  let lang = localStorage.getItem("wbp-site-lang") || "fa";
  const FA = () => lang === "fa";

  /* ---------------- Hero terminal ---------------- */
  const TERM_LINES = [
    () => `<div class="t-cmd">$ curl http://127.0.0.1:3020/v1/chat/completions \\</div>`,
    () => `<div class="t-dim">  -H "Authorization: Bearer wbp-••••" -d '{"model":"deepseek-v4.1-flash"}'</div>`,
    () => `<div>&nbsp;</div>`,
    () => `<div><span class="t-k">→ chain</span>   [deepseek-v4.1-flash, hy4.1-flash, hy4flash-free, ...]</div>`,
    () => `<div><span class="t-k">→ skip</span>    <span class="t-dim">deepseek-v4.1-flash (429 · quota 6004) → next free model</span></div>`,
    () => `<div><span class="t-k">→ account</span> acct-07 <span class="t-dim">(least-recently-used · 9 others ready)</span></div>`,
    () => `<div><span class="t-ok">← 200 OK</span>  <span class="t-ok">hy4.1-flash</span> · 3.6 s · 48 tokens</div>`,
    () => `<div><span class="t-warn">  credits</span>  3390.13 → <span class="t-ok">3390.13</span>  <span class="t-ok">(0 spent)</span></div>`,
  ];

  const heroTerm = document.getElementById("heroTerm");
  let termTimer = null;
  function renderTermStatic() {
    heroTerm.innerHTML = TERM_LINES.map((f) => f()).join("");
  }
  function playTerminal() {
    if (reduceMotion) { renderTermStatic(); return; }
    clearTimeout(termTimer);
    heroTerm.innerHTML = "";
    let i = 0;
    const step = () => {
      if (document.hidden) { termTimer = setTimeout(step, 800); return; }
      if (i < TERM_LINES.length) {
        heroTerm.insertAdjacentHTML("beforeend", TERM_LINES[i]());
        i += 1;
        termTimer = setTimeout(step, i === 2 ? 120 : 360);
      } else {
        termTimer = setTimeout(playTerminal, 6500);
      }
    };
    step();
  }
  playTerminal();

  // Duplicate ticker content for a seamless loop
  const ticker = document.getElementById("tickerTrack");
  ticker.innerHTML += ticker.innerHTML;

  /* ---------------- Chain simulator ---------------- */
  const MODELS = {
    "deepseek-v4.1-flash": { free: true, kind: "promo · 0 cr" },
    "hy4.1-flash": { free: true, kind: "promo · 0 cr" },
    "hy4flash-free": { free: true, kind: "built-in · 0 cr" },
    "deepseek-v4.1-flash-sg": { free: false, kind: "paid twin" },
  };
  const INITIAL_QUOTA = {
    "deepseek-v4.1-flash": 62,
    "hy4.1-flash": 88,
    "hy4flash-free": 76,
    "deepseek-v4.1-flash-sg": 100,
  };
  const INITIAL_BALANCE = 3390.13;
  const SIM_DEBIT = 12.5;

  const sim = {
    mode: "fork",
    quota: { ...INITIAL_QUOTA },
    balance: INITIAL_BALANCE,
    freeCount: 0,
    paidCount: 0,
    serving: null, // model id or "reject"
    busy: false,
    status: { type: "", fa: null, en: null },
  };

  const UI_STR = {
    quotaUnit: () => (FA() ? "سهمیه" : "quota"),
    ready: () => (FA() ? "آماده" : "ready"),
    bypassed: () => (FA() ? "عبور اجباری" : "skipped"),
    outOfQuota: () => (FA() ? "سهمیه تمام" : "out of quota"),
    payPerUse: () => (FA() ? "کسر اعتبار" : "bills credits"),
    initStatus: {
      type: "",
      fa: "آماده‌ی تست: درخواست را بفرست، یا با «خالی کردن سهمیه» ببین وقتی مدل اول تمام شود زنجیره کجا می‌رود.",
      en: "Ready: send a request, or drain a free model's quota to watch where the chain routes when your first pick is full.",
    },
  };

  function getChain() {
    if (sim.mode === "upstream") {
      return ["deepseek-v4.1-flash", "deepseek-v4.1-flash-sg", "hy4.1-flash", "hy4flash-free"];
    }
    if (sim.mode === "free") {
      return ["deepseek-v4.1-flash", "hy4.1-flash", "hy4flash-free"];
    }
    return ["deepseek-v4.1-flash", "hy4.1-flash", "hy4flash-free", "deepseek-v4.1-flash-sg"];
  }

  function setStatus(type, fa, en, meta = "") {
    sim.status = { type, fa, en, meta };
    const el = document.getElementById("simStatus");
    el.className = "sim-status" + (type ? " " + type : "");
    el.innerHTML = `<div>${FA() ? fa : en}</div>` + (meta ? `<div class="st-meta ltr">${meta}</div>` : "");
  }

  function renderChain() {
    const track = document.getElementById("chainTrack");
    const chain = getChain();
    const paidIdx = chain.findIndex((id) => !MODELS[id].free);
    const paidServingIdx = sim.serving && !MODELS[sim.serving] ? -1 : chain.indexOf(sim.serving);

    track.innerHTML = chain.map((id, idx) => {
      const m = MODELS[id];
      const q = sim.quota[id];
      const out = m.free && q <= 0;
      let cls = "m-card" + (m.free ? "" : " is-paid") + (out ? " is-out" : "");
      if (sim.serving === id) cls += m.free ? " is-serving" : " is-paid-hit";

      let topBadge;
      if (!m.free) topBadge = `<span class="badge badge-paid">${FA() ? "پولی" : "paid"}</span>`;
      else if (out) topBadge = `<span class="badge badge-out">${UI_STR.outOfQuota()}</span>`;
      else topBadge = `<span class="badge badge-free">0 cr</span>`;

      let tag = "";
      if (m.free && !out && paidServingIdx !== -1 && idx > paidServingIdx && sim.mode === "upstream") {
        tag = `<span class="m-tag badge badge-skip">${UI_STR.bypassed()}</span>`;
      }

      const footRight = m.free
        ? `<span>${q}% ${UI_STR.quotaUnit()}</span>`
        : `<span style="color:var(--amber)">${UI_STR.payPerUse()}</span>`;

      return `<article class="${cls}" data-model="${id}">
        ${tag}
        <div class="m-top"><span class="m-kind">${m.kind}</span>${topBadge}</div>
        <code class="m-id">${id}</code>
        <div class="m-meter"><div class="m-fill" style="width:${q}%"></div></div>
        <div class="m-foot"><span>#${idx + 1}</span>${footRight}</div>
      </article>`;
    }).join("");

    document.getElementById("slBalance").textContent = sim.balance.toFixed(2);
    document.getElementById("slBalance").className = "sl-val " + (sim.balance < INITIAL_BALANCE ? "amber-text" : "accent-text");
    document.getElementById("slBalanceBox").classList.toggle("spent", sim.balance < INITIAL_BALANCE);
    document.getElementById("slFreeCount").textContent = String(sim.freeCount);
    document.getElementById("slPaidCount").textContent = String(sim.paidCount);
    void paidIdx;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  async function sendRequest() {
    if (sim.busy) return;
    sim.busy = true;
    const btn = document.getElementById("simSend");
    btn.disabled = true;
    sim.serving = null;
    renderChain();

    const chain = getChain();
    const cards = Array.from(document.querySelectorAll(".m-card"));
    for (const c of cards) {
      c.classList.add("is-scan");
      await sleep(95);
      c.classList.remove("is-scan");
    }

    const winner = chain.find((id) => sim.quota[id] > 0) || null;
    if (!winner) {
      sim.serving = "reject";
      renderChain();
      setStatus("bad",
        "هیچ مدل رایگانی سهمیه ندارد و حالت free اجازه‌ی کسر اعتبار را نمی‌دهد. درخواست متوقف شد و هیچ اعتباری خرج نشد.",
        "No free model has allowance and strict free mode forbids charging credits. Request stopped cleanly — 0 credits spent.",
        `status: rejected (free-only policy) · cost: 0 cr · balance: ${sim.balance.toFixed(2)}`);
      sim.busy = false; btn.disabled = false;
      return;
    }

    const isFree = MODELS[winner].free;
    sim.serving = winner;
    sim.quota[winner] = Math.max(0, sim.quota[winner] - (isFree ? 11 : 0));
    if (isFree) sim.freeCount += 1; else sim.paidCount += 1;
    if (!isFree) sim.balance = Math.max(0, sim.balance - SIM_DEBIT);
    renderChain();

    const bal = sim.balance.toFixed(2);
    if (isFree) {
      if (winner !== "deepseek-v4.1-flash" && sim.mode !== "upstream") {
        setStatus("",
          `مدل اول سهمیه‌اش خالی بود، پس زنجیره سراغ این مدلِ صفر-اعتبار رفت و حتی یک واحد اعتبار خرج نشد.`,
          `Model #1 was out of quota, so the chain fell through to this zero-credit sibling — not a single credit spent.`,
          `answered: ${winner} · cost: 0 cr · balance: ${bal}`);
      } else {
        setStatus("",
          `درخواست با مدل رایگانِ اول پاسخ داده شد و اعتبار استخر دست‌نخورده ماند.`,
          `Answered by the requested zero-credit model. Pool credit balance untouched.`,
          `answered: ${winner} · cost: 0 cr · balance: ${bal}`);
      }
    } else if (sim.mode === "upstream" && (sim.quota["hy4.1-flash"] > 0 || sim.quota["hy4flash-free"] > 0)) {
      setStatus("warn",
        `همین باگ بود! مدل اول خالی شد و نسخه‌ی ۱.۰.۱۷ مستقیم به جایگزین پولی رفت، درحالی‌که هنوز دو مدل رایگان دیگر سهمیه داشتند. اعتبار سوخت.`,
        `That's the bug: model #1 ran out and v1.0.17 jumped straight to the paid twin while two zero-credit models still had allowance. Credits burned.`,
        `answered: ${winner} (paid) · spent: ${SIM_DEBIT.toFixed(2)} cr · balance: ${bal}`);
    } else {
      setStatus("warn",
        `همه‌ی مدل‌های صفر-اعتبار سهمیه‌شان تمام شده بود؛ فقط در آخرین لحظه جایگزین پولی وارد کار شد و اعتبار خرج شد.`,
        `Every zero-credit model was out of allowance — only now, as the last resort, did the paid twin step in and spend credits.`,
        `answered: ${winner} (paid fallback) · spent: ${SIM_DEBIT.toFixed(2)} cr · balance: ${bal}`);
    }

    sim.busy = false;
    btn.disabled = false;
  }

  function clearServing() {
    sim.serving = null;
  }

  document.getElementById("simSend").addEventListener("click", sendRequest);
  document.getElementById("simDrainFirst").addEventListener("click", async () => {
    if (sim.busy) return;
    clearServing();
    sim.quota["deepseek-v4.1-flash"] = 0;
    renderChain();
    await sendRequest();
  });
  document.getElementById("simDrainAll").addEventListener("click", async () => {
    if (sim.busy) return;
    clearServing();
    Object.keys(MODELS).forEach((id) => { if (MODELS[id].free) sim.quota[id] = 0; });
    renderChain();
    await sendRequest();
  });
  document.getElementById("simReset").addEventListener("click", () => {
    if (sim.busy) return;
    sim.quota = { ...INITIAL_QUOTA };
    sim.balance = INITIAL_BALANCE;
    sim.freeCount = 0;
    sim.paidCount = 0;
    sim.serving = null;
    renderChain();
    const s = UI_STR.initStatus;
    setStatus(s.type, s.fa, s.en);
  });

  document.querySelectorAll("#modeGroup .seg").forEach((b) => {
    b.addEventListener("click", () => {
      if (sim.busy) return;
      document.querySelectorAll("#modeGroup .seg").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      sim.mode = b.dataset.mode;
      sim.serving = null;
      renderChain();
      const s = UI_STR.initStatus;
      setStatus(s.type, s.fa, s.en);
    });
  });

  renderChain();
  setStatus(UI_STR.initStatus.type, UI_STR.initStatus.fa, UI_STR.initStatus.en);

  /* ---------------- Pool LRU visualizer ---------------- */
  const ACCTS = 10;
  const pool = {
    mode: "lru",
    counts: Array(ACCTS).fill(0),
    lastUsed: Array.from({ length: ACCTS }, (_, i) => i), // A10 is newest (largest initial stamp)
    clock: ACCTS + 1,
    ranOnce: false,
    timer: null,
  };

  function poolStep(n) {
    for (let k = 0; k < n; k += 1) {
      let idx;
      if (pool.mode === "primary") {
        idx = Math.random() < 0.9 ? 0 : 1 + Math.floor(Math.random() * (ACCTS - 1));
      } else {
        let best = 0;
        for (let j = 1; j < ACCTS; j += 1) if (pool.lastUsed[j] < pool.lastUsed[best]) best = j;
        idx = best;
        pool.lastUsed[idx] = pool.clock++;
      }
      pool.counts[idx] += 1;
    }
  }

  function renderPool() {
    const bars = document.getElementById("poolBars");
    const max = Math.max(10, ...pool.counts);
    bars.innerHTML = pool.counts.map((c, i) => {
      const pct = (c / max) * 78;
      const isPrimary = pool.mode === "primary" && i === 0;
      const newPill = "";
      return `<div class="bar-col" style="--h:${pct.toFixed(1)}%">
        <span class="bar-val ${isPrimary ? "primary" : ""}">${c}</span>
        <div class="bar ${isPrimary ? "primary" : ""}" title="Account ${i + 1}: ${c}"></div>
        ${newPill}
      </div>`;
    }).join("");

    let labels = document.getElementById("poolLabels");
    if (!labels) {
      labels = document.createElement("div");
      labels.id = "poolLabels";
      labels.className = "bars-labels ltr";
      bars.insertAdjacentElement("afterend", labels);
    }
    labels.innerHTML = pool.counts.map((_, i) => `<span class="${i === ACCTS - 1 ? "lbl-new" : ""}">${i === ACCTS - 1 ? "A10 ★" : "A" + String(i + 1).padStart(2, "0")}</span>`).join("");
    document.getElementById("poolTotal").textContent = String(pool.counts.reduce((a, b) => a + b, 0));
  }

  function animatePool(n) {
    clearInterval(pool.timer);
    if (reduceMotion) { poolStep(n); renderPool(); return; }
    const chunks = 6;
    let done = 0;
    pool.timer = setInterval(() => {
      const take = Math.min(Math.ceil(n / chunks), n - done);
      poolStep(take);
      done += take;
      renderPool();
      if (done >= n) clearInterval(pool.timer);
    }, 110);
  }

  document.querySelectorAll("#poolModeGroup .seg").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#poolModeGroup .seg").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      pool.mode = b.dataset.poolMode;
      pool.counts = Array(ACCTS).fill(0);
      pool.lastUsed = Array.from({ length: ACCTS }, (_, i) => i);
      pool.clock = ACCTS + 1;
      animatePool(240);
    });
  });
  document.getElementById("poolRun200").addEventListener("click", () => animatePool(200));
  document.getElementById("poolReset").addEventListener("click", () => {
    clearInterval(pool.timer);
    pool.counts = Array(ACCTS).fill(0);
    renderPool();
  });
  renderPool();

  /* ---------------- Code snippets ---------------- */
  const SNIPPETS = [
`# Clone & start the proxy (port 3020) — zero npm dependencies
git clone https://github.com/Esmail-sarhadi/workbuddy-proxy.git
cd workbuddy-proxy
npm start

# Sign in accounts in the panel, then print the proxy key
npm run key

# Second terminal: Anthropic shim for Claude Code (port 3021)
npm run shim`,
`# 1) Fill the proxy key in the example settings file
cp anthropic-shim/claude-workbuddy.settings.example.json \\
   anthropic-shim/claude-workbuddy.settings.json

# Inside that file set ANTHROPIC_AUTH_TOKEN and ANTHROPIC_API_KEY
# to the key shown by "npm run key" (base URL is already :3021).

# 2) Launch Claude Code pointed at the shim
export CLAUDE_CODE_SETTINGS="$PWD/anthropic-shim/claude-workbuddy.settings.json"
claude`,
`# Claim the daily check-in bonus across the whole pool
npm run checkin

# Read-only diagnostics (models, credit spend, one-command kit)
node tools/free-models.mjs
node tools/cost-audit.mjs
npm run kit

# Run the full suite — isolated from your real accounts
npm test`,
  ];

  function highlightCode(src) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return src.split("\n").map((line) => {
      const t = line.trimStart();
      if (t.startsWith("#")) return `<span class="c-com">${esc(line)}</span>`;
      let out = esc(line);
      out = out.replace(/^(\s*)(git|npm|node|cd|claude|export|cp)\b/gm, '$1<span class="c-cmd">$2</span>');
      out = out.replace(/(&quot;[^&]*&quot;|"[^"]*")/g, '<span class="c-str">$1</span>');
      return out;
    }).join("\n");
  }

  let activeTab = 0;
  function renderCode() {
    document.getElementById("codeBlock").innerHTML = highlightCode(SNIPPETS[activeTab]);
  }
  document.querySelectorAll("#codeTabs .code-tab").forEach((b) => {
    b.addEventListener("click", () => {
      activeTab = Number(b.dataset.tab);
      document.querySelectorAll("#codeTabs .code-tab").forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-selected", x === b ? "true" : "false");
      });
      renderCode();
    });
  });
  renderCode();

  const copyBtn = document.getElementById("copyCode");
  copyBtn.addEventListener("click", async () => {
    const text = SNIPPETS[activeTab];
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    const prev = FA() ? "کپی" : "Copy";
    copyBtn.textContent = FA() ? "کپی شد ✓" : "Copied ✓";
    setTimeout(() => { copyBtn.textContent = FA() ? "کپی" : "Copy"; void prev; }, 1700);
  });

  /* ---------------- Language switch ---------------- */
  function applyLang(next) {
    lang = next === "en" ? "en" : "fa";
    localStorage.setItem("wbp-site-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = FA() ? "rtl" : "ltr";
    document.title = FA()
      ? "workbuddy-proxy · Free-First — اعتبارت را آخرین گزینه خرج کن"
      : "workbuddy-proxy · Free-First — Zero-credit models first";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const dict = FA() ? I18N.fa : I18N.en;
      if (dict[el.dataset.i18n] !== undefined) el.innerHTML = dict[el.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      if (el.dataset.i18nAria === "navAria") el.setAttribute("aria-label", EN.navAria);
    });
    document.querySelectorAll("[data-lang-opt]").forEach((s) => {
      s.classList.toggle("active", s.dataset.langOpt === lang);
    });

    // Re-render dynamic zones in the new language
    const st = sim.status;
    renderChain();
    setStatus(st.type, st.fa, st.en, st.meta || "");
    renderPool();
    copyBtn.textContent = FA() ? I18N.fa.copyBtn : EN.copyBtn;
  }
  document.getElementById("langToggle").addEventListener("click", () => applyLang(FA() ? "en" : "fa"));
  applyLang(lang);

  /* ---------------- Scroll reveals + auto pool demo ---------------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    const els = Array.from(document.querySelectorAll(".reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.85) {
        el.classList.add("pre-reveal");
        io.observe(el);
      }
    });
  }

  const barsEl = document.getElementById("poolBars");
  if ("IntersectionObserver" in window) {
    const pio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !pool.ranOnce) {
          pool.ranOnce = true;
          animatePool(240);
          pio.disconnect();
        }
      });
    }, { threshold: 0.35 });
    pio.observe(barsEl);
  }
})();
