/* Tool map: which tools did the work in each job and project.
   script.js loads this file the first time someone opens the map from About.

   Each tool lists its uses as "<column id>:<level><source>".
     level   3 core tool, 2 used regularly, 1 touched it
     source  c on the CV or this site, y Punji said so,
             k seen in the project's code, g a guess still to confirm
   Add ?review to the page URL to outline everything that isn't on the CV.
   The free tools column has no Claude Code on purpose: the site doesn't say
   those apps were built with AI. */

(() => {
  const AREAS = {
    lang: { name: "Languages", color: "#ffd43b" },
    ai: { name: "AI & LLMs", color: "#b197fc" },
    ml: { name: "ML & data", color: "#63e6be" },
    robo: { name: "Robotics & embedded", color: "#ff8a5b" },
    web: { name: "Web & product", color: "#74c0fc" },
    infra: { name: "Infra & tooling", color: "#faa2c1" },
  };

  // Columns, oldest first. `year` groups them on the time rail.
  const WORK = [
    { id: "acoustic", name: "Acoustic ML", when: "2021", year: 2021, what: "ANU research: recognising emotion in spatial audio" },
    { id: "bixelab", name: "BixeLab", when: "2021–23", year: 2021, what: "Testing analyst at a biometrics testing lab" },
    { id: "nav", name: "Inertial navigation", when: "2023", year: 2023, what: "Honours research that informed a co-authored journal paper" },
    { id: "geodrones", name: "Geodrones", when: "2023–24", year: 2023, what: "Mechatronics engineer building drones" },
    { id: "zara", name: "Zara LM", when: "2025–26", year: 2025, what: "Founding engineer of a sovereign AI platform for government" },
    { id: "e4c", name: "E4C voice AI", when: "2025", year: 2025, what: "Offline voice assistant for rural women artisans" },
    { id: "site", name: "This site + Ask AI", when: "2026", year: 2026, what: "This portfolio and its Ask AI chatbot" },
    { id: "pivotr", name: "Pivotr Studio", when: "2026", year: 2026, what: "My web studio for small businesses" },
    { id: "tools", name: "Free tools", when: "2026", year: 2026, what: "Composure, Ideas on Ideas, Draw Greenr, SyncZone and Yema" },
    { id: "archive", name: "The Pivot's Archive", when: "2026", year: 2026, what: "Essays explaining AI, each with an interactive version" },
    { id: "bluedot", name: "BlueDot control", when: "2026", year: 2026, what: "AI control research: catching AI sabotage on a budget" },
  ];

  const TOOLS = [
    // Languages
    ["Python", "lang", "acoustic:3c bixelab:2g nav:3c geodrones:2g zara:3c e4c:2c pivotr:2k bluedot:3c"],
    ["C", "lang", "geodrones:3c"],
    ["C++", "lang", "geodrones:3c e4c:2c"],
    ["TypeScript & JS", "lang", "site:3k pivotr:2k tools:3k archive:2k"],
    ["Java", "lang", "e4c:3c"],
    ["MATLAB", "lang", "acoustic:2c"],
    ["SQL", "lang", "zara:1k tools:1k"],
    // AI & LLMs
    ["Claude Code", "ai", "zara:2y e4c:1g site:3k pivotr:3g archive:2g bluedot:3c"],
    ["ChatGPT", "ai", "bixelab:1g nav:1g geodrones:2y zara:2y e4c:1g"],
    ["LLM APIs", "ai", "site:3k bluedot:3k"],
    ["LangChain", "ai", "zara:3c"],
    ["LangGraph", "ai", "zara:2k"],
    ["LangSmith", "ai", "zara:3c"],
    ["Ollama", "ai", "zara:3c"],
    ["Inspect", "ai", "bluedot:3c"],
    ["ControlArena", "ai", "bluedot:3c"],
    ["Whisper.cpp", "ai", "e4c:3c"],
    // ML & data
    ["PyTorch", "ml", "geodrones:2c"],
    ["TensorFlow", "ml", "acoustic:3c"],
    ["scikit-learn", "ml", "acoustic:3c"],
    ["NumPy", "ml", "acoustic:2g nav:3g zara:1k bluedot:1g"],
    ["pandas", "ml", "acoustic:1g bixelab:2g zara:2k bluedot:2g"],
    ["Matplotlib & Seaborn", "ml", "acoustic:2c bixelab:1g nav:2g zara:1k bluedot:2g"],
    ["OpenCV", "ml", "geodrones:2g"],
    // Robotics & embedded
    ["ROS", "robo", "geodrones:3c"],
    ["Gazebo", "robo", "geodrones:2c"],
    ["ArduPilot", "robo", "nav:3c geodrones:2g"],
    ["STM32", "robo", "geodrones:3c"],
    ["RTOS", "robo", "geodrones:2c"],
    ["I2C & PMBus", "robo", "geodrones:3c"],
    ["UART & CAN", "robo", "geodrones:1g"],
    ["Altium", "robo", "geodrones:1c"],
    ["Scope, multimeter, soldering", "robo", "geodrones:2g"],
    // Web & product
    ["HTML & CSS", "web", "site:3k pivotr:3k tools:3k archive:3k"],
    ["React", "web", "tools:3k"],
    ["Astro", "web", "pivotr:3k"],
    ["Flutter", "web", "zara:3c"],
    ["FastAPI", "web", "zara:2c"],
    ["Node & Express", "web", "site:3k"],
    ["Figma", "web", "zara:2c e4c:2c"],
    // Infra & tooling
    ["Docker", "infra", "geodrones:2c zara:3c site:2k bluedot:1g"],
    ["Linux", "infra", "geodrones:3g zara:2g"],
    ["Cloudflare Workers", "infra", "tools:2k"],
    ["Google Cloud Run", "infra", "site:3k"],
    ["VirtualBox", "infra", "zara:2c"],
    ["LaTeX", "infra", "nav:3c"],
  ];

  const LEVEL = { 1: "Touched it", 2: "Used it regularly", 3: "Core tool" };
  const SOURCE = { c: "On the CV or site", y: "Punji said so", k: "Seen in the code", g: "Guess: confirm" };
  const AREA_ORDER = Object.keys(AREAS);
  const review = new URLSearchParams(location.search).has("review");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ids = WORK.map((w) => w.id);
  const yearStart = WORK.map((w, i) => i === 0 || w.year !== WORK[i - 1].year);
  const tools = TOOLS.map(([name, area, uses]) => {
    const cells = Array(WORK.length).fill(null);
    uses.split(/\s+/).forEach((u) => {
      const [id, v] = u.split(":");
      const c = ids.indexOf(id);
      if (c < 0) throw new Error(`Tool map: unknown column "${id}" for ${name}`);
      cells[c] = { level: +v[0], src: v[1] };
    });
    const used = cells.flatMap((x, i) => (x ? [i] : []));
    return {
      name,
      area,
      cells,
      count: used.length,
      score: cells.reduce((s, x) => s + (x ? x.level : 0), 0),
      first: used[0],
      last: used[used.length - 1],
    };
  });
  const maxCount = Math.max(...tools.map((t) => t.count));
  const links = tools.reduce((s, t) => s + t.count, 0);

  const SORTS = {
    most: (a, b) => b.count - a.count || b.score - a.score || AREA_ORDER.indexOf(a.area) - AREA_ORDER.indexOf(b.area),
    first: (a, b) => a.first - b.first || b.count - a.count || b.score - a.score,
    area: (a, b) => AREA_ORDER.indexOf(a.area) - AREA_ORDER.indexOf(b.area) || b.count - a.count || b.score - a.score,
  };

  let dlg, shell, scroller, grid, body, tip, pinned = null;

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const span = (t) => {
    const a = WORK[t.first].when.slice(0, 4);
    const b = WORK[t.last].when.replace(/^(\d{4})–(\d{2})$/, "20$2").slice(-4);
    return a === b ? a : `${a} → ${b}`;
  };

  function rowHTML(t, i) {
    const k = maxCount > 1 ? (t.count - 1) / (maxCount - 1) : 1;
    const cells = t.cells
      .map((x, c) => {
        const ys = yearStart[c] ? " ys" : "";
        if (!x) return `<div class="tm-cell e${ys}" role="cell" data-c="${c}"></div>`;
        return `<div class="tm-cell${ys}" role="cell" data-c="${c}" style="--c:${c}"><b class="tm-dot l${x.level} s-${x.src}"></b><span class="tm-sr">${LEVEL[x.level]}</span></div>`;
      })
      .join("");
    const thread =
      t.count > 1
        ? `<i class="tm-thread" aria-hidden="true" style="--dl:${(-(i * 0.83) % 5).toFixed(2)}s;--dur:${(4 + (i % 3) * 0.7).toFixed(1)}s"></i>`
        : "";
    return `<div class="tm-row${k >= 0.55 ? " hot" : ""}" role="row" data-t="${tools.indexOf(t)}" data-area="${t.area}"
      style="--a:${AREAS[t.area].color};--k:${k.toFixed(2)};--first:${t.first};--last:${t.last};--r:${i}">
      <div class="tm-lab" role="rowheader" tabindex="0"><i class="tm-sw" aria-hidden="true"></i><span>${esc(t.name)}</span><em aria-label="${t.count} of ${WORK.length}">${t.count}</em></div>
      ${thread}${cells}
    </div>`;
  }

  function build() {
    const order = tools.slice().sort(SORTS.most);
    const head =
      `<div class="tm-head" role="row">
        <div class="tm-corner" role="columnheader"><span>Work →</span><span>Tools ↓</span></div>` +
      WORK.map(
        (w, c) =>
          `<div class="tm-colh${yearStart[c] ? " ys" : ""}" role="columnheader" data-c="${c}" tabindex="0" style="--c:${c}"><span>${esc(w.name)}</span></div>`
      ).join("") +
      WORK.map(
        (w, c) => `<div class="tm-tick${yearStart[c] ? " ys" : ""}" aria-hidden="true">${yearStart[c] ? `<em>${w.year}</em>` : ""}</div>`
      ).join("") +
      `</div>`;

    dlg = document.createElement("dialog");
    dlg.className = "tm" + (review ? " tm-review" : "");
    dlg.setAttribute("aria-labelledby", "tm-title");
    dlg.innerHTML = `<div class="tm-shell">
      <header class="tm-top">
        <div>
          <p class="tm-kick">Tool map <span>${WORK[0].year} → now</span></p>
          <h2 id="tm-title">Where I've used <i>what</i></h2>
          <p class="tm-lede">Every job and project since ${WORK[0].year}, and the tools that did the work in each. The more of my work a tool runs through, the brighter its row.</p>
        </div>
        <dl class="tm-stats">
          <div><dt>Tools</dt><dd data-to="${tools.length}">${tools.length}</dd></div>
          <div><dt>Jobs &amp; projects</dt><dd data-to="${WORK.length}">${WORK.length}</dd></div>
          <div><dt>Connections</dt><dd data-to="${links}">${links}</dd></div>
        </dl>
        <button class="tm-x" type="button" aria-label="Close the tool map"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>
      </header>
      <div class="tm-bar">
        <div class="tm-legend" role="group" aria-label="Light up an area">
          ${AREA_ORDER.map((a) => `<button type="button" class="tm-chip" data-area="${a}" aria-pressed="false" style="--a:${AREAS[a].color}">${AREAS[a].name}</button>`).join("")}
        </div>
        <div class="tm-sort" role="group" aria-label="Order the tools">
          <button type="button" data-sort="most" aria-pressed="true">Most used</button>
          <button type="button" data-sort="first" aria-pressed="false">First used</button>
          <button type="button" data-sort="area" aria-pressed="false">By area</button>
        </div>
      </div>
      ${review ? `<p class="tm-rev">Review: <b class="g">dashed</b> is my guess, <b class="k">dotted</b> was seen in the code, <b class="y">ringed</b> is something you told me. Unmarked dots are on your CV or site.</p>` : ""}
      <div class="tm-scroll">
        <div class="tm-grid" role="table" aria-label="Tools used in each job and project" style="--n:${WORK.length}">
          ${head}
          <div class="tm-body" role="rowgroup">${order.map(rowHTML).join("")}</div>
        </div>
      </div>
      <footer class="tm-foot">
        <p>Hover or tap a dot, a tool or a project for the detail.</p>
        <span class="tm-key" aria-hidden="true"><b class="tm-dot l3"></b>Core<b class="tm-dot l2"></b>Regular<b class="tm-dot l1"></b>Touched</span>
      </footer>
      <div class="tm-tip" role="tooltip" hidden></div>
    </div>`;
    document.body.append(dlg);

    shell = dlg.querySelector(".tm-shell");
    scroller = dlg.querySelector(".tm-scroll");
    grid = dlg.querySelector(".tm-grid");
    body = dlg.querySelector(".tm-body");
    tip = dlg.querySelector(".tm-tip");

    dlg.querySelector(".tm-x").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener("close", () => {
      document.documentElement.classList.remove("tm-lock");
      hideTip();
    });
    scroller.addEventListener("scroll", () => {
      scroller.classList.toggle("sx", scroller.scrollLeft > 4);
      hideTip();
    }, { passive: true });

    dlg.querySelectorAll(".tm-sort button").forEach((b) =>
      b.addEventListener("click", () => {
        dlg.querySelectorAll(".tm-sort button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        sortRows(b.dataset.sort);
      })
    );

    dlg.querySelectorAll(".tm-chip").forEach((chip) => {
      const a = chip.dataset.area;
      chip.addEventListener("pointerenter", () => showArea(a));
      chip.addEventListener("pointerleave", restore);
      chip.addEventListener("focus", () => showArea(a));
      chip.addEventListener("blur", restore);
      chip.addEventListener("click", () => {
        pinned = pinned === a ? null : a;
        dlg.querySelectorAll(".tm-chip").forEach((x) => x.setAttribute("aria-pressed", x.dataset.area === pinned));
        restore();
      });
    });

    // Hover and focus: a cell lights its row and column (a dot also gets a
    // tooltip), a tool lights its row, a project its column
    const onEnter = (e) => {
      const colh = e.target.closest(".tm-colh");
      if (colh) return showColumn(+colh.dataset.c, colh);
      const lab = e.target.closest(".tm-lab");
      if (lab) return showRow(lab.closest(".tm-row"), lab);
      const cell = e.target.closest(".tm-cell");
      if (cell) showCell(cell.closest(".tm-row"), +cell.dataset.c, cell);
    };
    grid.addEventListener("pointerover", onEnter);
    grid.addEventListener("focusin", onEnter);
    grid.addEventListener("pointerleave", restore);
    grid.addEventListener("focusout", (e) => {
      if (!grid.contains(e.relatedTarget)) restore();
    });
  }

  // ---------- highlighting ----------
  function clear() {
    grid.classList.remove("hl");
    grid.querySelectorAll(".on, .has").forEach((el) => el.classList.remove("on", "has"));
  }
  function restore() {
    clear();
    hideTip();
    if (pinned) showArea(pinned, true);
  }
  function lightColumn(c) {
    grid.querySelectorAll(`[data-c="${c}"]`).forEach((el) => el.classList.add("on"));
    body.querySelectorAll(".tm-row").forEach((row) => {
      if (tools[row.dataset.t].cells[c]) row.classList.add("has");
    });
  }
  function lightRow(row) {
    row.classList.add("on");
    tools[row.dataset.t].cells.forEach((x, c) => {
      if (x) grid.querySelector(`.tm-colh[data-c="${c}"]`).classList.add("on");
    });
  }
  function showCell(row, c, el) {
    clear();
    grid.classList.add("hl");
    lightRow(row);
    lightColumn(c);
    const t = tools[row.dataset.t];
    const x = t.cells[c];
    const w = WORK[c];
    if (!x) return hideTip();
    showTip(
      `<b>${esc(t.name)}</b><span>${esc(w.name)} · ${w.when}</span><em style="--a:${AREAS[t.area].color}">${LEVEL[x.level]}</em>` +
        (review ? `<small>${SOURCE[x.src]}</small>` : ""),
      el
    );
  }
  function showRow(row, el) {
    clear();
    grid.classList.add("hl");
    lightRow(row);
    const t = tools[row.dataset.t];
    showTip(
      `<b>${esc(t.name)}</b><span>${AREAS[t.area].name}</span><em style="--a:${AREAS[t.area].color}">${t.count} of ${WORK.length} · ${span(t)}</em>`,
      el
    );
  }
  function showColumn(c, el) {
    clear();
    grid.classList.add("hl");
    lightColumn(c);
    const w = WORK[c];
    const n = tools.filter((t) => t.cells[c]).length;
    showTip(`<b>${esc(w.name)}</b><span>${w.when}</span><em>${esc(w.what)}</em><small class="n">${n} tools</small>`, el);
  }
  function showArea(a, quiet) {
    clear();
    grid.classList.add("hl");
    body.querySelectorAll(`.tm-row[data-area="${a}"]`).forEach((row) => lightRow(row));
    if (!quiet) hideTip();
  }

  // ---------- tooltip ----------
  function showTip(html, el) {
    tip.innerHTML = html;
    tip.hidden = false;
    const s = shell.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    const x = Math.max(12, Math.min(r.left + r.width / 2 - s.left - t.width / 2, s.width - t.width - 12));
    let y = r.top - s.top - t.height - 10;
    if (y < 12) y = r.bottom - s.top + 10;
    tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }
  function hideTip() {
    if (tip) tip.hidden = true;
  }

  // ---------- sorting, with rows sliding to their new places ----------
  function sortRows(kind) {
    // Moving a row restarts its CSS animations, so end the entrance first
    grid.classList.remove("play");
    const rows = [...body.children];
    const before = new Map(rows.map((el) => [el, el.getBoundingClientRect().top]));
    const sorted = rows.slice().sort((x, y) => SORTS[kind](tools[x.dataset.t], tools[y.dataset.t]));
    sorted.forEach((el, i) => {
      body.append(el);
      el.style.setProperty("--r", i);
    });
    if (reduce) return;
    sorted.forEach((el) => {
      const dy = before.get(el) - el.getBoundingClientRect().top;
      if (!dy) return;
      el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], {
        duration: 700,
        easing: "cubic-bezier(.2,.8,.2,1)",
        delay: Math.min(Math.abs(dy) / 10, 140),
        fill: "backwards",
      });
    });
  }

  // ---------- opening ----------
  function countUp() {
    dlg.querySelectorAll("[data-to]").forEach((b) => {
      const to = +b.dataset.to;
      if (reduce) return;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min((now - t0) / 1200, 1);
        b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      b.textContent = "0";
      requestAnimationFrame(step);
    });
  }

  function open() {
    if (!dlg) build();
    document.documentElement.classList.add("tm-lock");
    dlg.showModal();
    scroller.scrollTo(0, 0);
    restore();
    grid.classList.remove("play");
    void grid.offsetWidth; // restart the entrance animation
    grid.classList.add("play");
    countUp();
  }

  window.toolMap = { open };
})();
