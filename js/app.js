const DONE_KEY = "saa-c03-course-v2-done";

function qs(s, r = document) { return r.querySelector(s); }
function qsa(s, r = document) { return [...r.querySelectorAll(s)]; }

function getDone() {
  try { return JSON.parse(localStorage.getItem(DONE_KEY) || "[]"); }
  catch { return []; }
}
function setDone(ids) {
  localStorage.setItem(DONE_KEY, JSON.stringify(ids));
}

function wrapTips(root) {
  qsa(".tip", root).forEach(node => {
    if (node.dataset.bound) return;
    node.dataset.bound = "1";
    const key = node.dataset.term || node.textContent.trim();
    node.addEventListener("mouseenter", e => showTip(e, key));
    node.addEventListener("mouseleave", hideTip);
    node.addEventListener("focus", e => showTip(e, key));
    node.addEventListener("blur", hideTip);
    node.tabIndex = 0;
  });
}

let tipEl;
function showTip(e, key) {
  const g = window.GLOSSARY[key] || window.GLOSSARY[key.replace(/[（）]/g, "")] || null;
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.className = "tooltip";
    document.body.appendChild(tipEl);
  }
  if (g) tipEl.innerHTML = `<b>${g.t}</b>${g.d}`;
  else tipEl.innerHTML = `<b>${key}</b>試験で頻出の用語です。前後の本文と公式ドキュメントで意味を押さえてください。`;
  const r = e.currentTarget.getBoundingClientRect();
  const x = Math.min(r.left, window.innerWidth - 340);
  const y = r.bottom + 8;
  tipEl.style.left = `${Math.max(8, x)}px`;
  tipEl.style.top = `${y}px`;
  tipEl.classList.add("show");
}
function hideTip() { if (tipEl) tipEl.classList.remove("show"); }

function renderQuizzes() {
  qsa("[data-quiz]").forEach(box => {
    const id = box.dataset.quiz;
    const items = (window.QUIZZES || {})[id] || [];
    box.innerHTML = `<h4>理解の確認</h4>`;
    items.forEach((item, qi) => {
      const wrap = document.createElement("div");
      wrap.className = "q-item";
      wrap.innerHTML = `<p><strong>Q${qi + 1}.</strong> ${item.q}</p>`;
      item.choices.forEach((c, ci) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice";
        b.textContent = `${String.fromCharCode(65 + ci)}. ${c}`;
        b.addEventListener("click", () => {
          if (wrap.dataset.locked) return;
          wrap.dataset.locked = "1";
          qsa(".choice", wrap).forEach((el, idx) => {
            if (idx === item.a) el.classList.add("correct");
          });
          if (ci !== item.a) b.classList.add("wrong");
          const ex = document.createElement("div");
          ex.className = "explain show";
          ex.textContent = item.exp;
          wrap.appendChild(ex);
        });
        wrap.appendChild(b);
      });
      box.appendChild(wrap);
    });
  });
}

function updateProgress() {
  const chapters = qsa(".chapter");
  const done = new Set(getDone());
  const n = chapters.length;
  const c = [...done].filter(id => qs("#" + id)).length;
  const pct = n ? Math.round((c / n) * 100) : 0;
  qs("#prog-bar").style.width = pct + "%";
  qs("#prog-text").textContent = `${c} / ${n} 単元 (${pct}%)`;
  qsa(".toc a[href^='#ch']").forEach(a => {
    const id = a.getAttribute("href").slice(1);
    a.classList.toggle("done", done.has(id));
  });
}

function markDone(id) {
  const done = new Set(getDone());
  done.add(id);
  setDone([...done]);
  updateProgress();
}

function initNav() {
  const links = qsa(".toc a");
  const map = links.map(a => ({ a, el: qs(a.getAttribute("href")) })).filter(x => x.el);
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(l => l.classList.remove("active"));
      const hit = map.find(x => x.el === en.target);
      if (hit) hit.a.classList.add("active");
    });
  }, { rootMargin: "-20% 0px -70% 0px" });
  map.forEach(x => io.observe(x.el));

  qs("#toc-search")?.addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    links.forEach(a => {
      a.style.display = a.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
}

function initTheme() {
  const saved = localStorage.getItem("saa-theme");
  if (saved) document.documentElement.dataset.theme = saved;
  const button = qs("#theme-btn");
  const syncLabel = () => {
    if (button) button.textContent = document.documentElement.dataset.theme === "light" ? "🌙 ダーク" : "☀️ ライト";
  };
  syncLabel();
  qs("#theme-btn")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next === "dark" ? "" : "light";
    localStorage.setItem("saa-theme", document.documentElement.dataset.theme || "dark");
    syncLabel();
  });
}

function initMobileMenu() {
  const button = qs("#menu-btn");
  const sidebar = qs("#site-sidebar");
  if (!button || !sidebar) return;

  const close = () => {
    sidebar.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
  };

  button.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });

  qsa("a", sidebar).forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") close();
  });
}

function initProgressActions() {
  const done = new Set(getDone());
  qsa("[data-complete]").forEach(button => {
    if (done.has(button.dataset.complete)) button.textContent = "✓ 完了済み";
    button.addEventListener("click", () => {
      markDone(button.dataset.complete);
      button.textContent = "✓ 完了済み";
    });
  });

  qs("#reset-progress")?.addEventListener("click", () => {
    if (!window.confirm("すべての単元の完了状態をリセットしますか？")) return;
    setDone([]);
    qsa("[data-complete]").forEach(button => {
      button.textContent = "この単元を完了";
    });
    updateProgress();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wrapTips(document);
  renderQuizzes();
  initNav();
  initTheme();
  initMobileMenu();
  updateProgress();
  window.initInteractives?.();
  initProgressActions();
});
