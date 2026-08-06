// app.js — no build step, no framework. Vanilla DOM rendering from units-data.js.
// Kept intentionally framework-free for now so it's trivial to open, host anywhere,
// or later wire up to a small backend without a rewrite.

document.addEventListener("DOMContentLoaded", () => {
  renderCoPills();
  renderPipeline();
  setupTabs();
  // My Project (Google sign-in + Sheets-backed dataset locking) is paused
  // for now — this app is static-only until the backend service is built.
  // The functions below are left in place, unused, ready to reconnect
  // later: just re-add the "My Project" tab/section in index.html and
  // call initMyProject() here again.
});

function setupTabs() {
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;

      tabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });

      panels.forEach((p) => {
        p.classList.toggle("active", p.id === target);
      });
    });
  });
}

function renderCoPills() {
  const container = document.getElementById("co-pills");
  container.innerHTML = COURSE_OUTCOMES.map(
    (co) => `<span class="co-pill"><b>${co.id}</b> — ${co.label}</span>`
  ).join("");
}

function renderPipeline() {
  const track = document.getElementById("pipeline-track");

  track.innerHTML = UNITS.map((unit) => {
    const stageNum = String(unit.stage).padStart(2, "0");
    return `
      <article class="stage" data-stage="${stageNum}">
        <button class="stage-head" aria-expanded="false">
          <div class="stage-title">
            <h3>Module ${unit.stage} &middot; ${unit.title}</h3>
            <p>${unit.objective}</p>
          </div>
          <span class="stage-hours">${unit.hours} hrs</span>
          <span class="stage-chevron" aria-hidden="true">&#9662;</span>
        </button>
        <div class="stage-body">
          <h4>Tools you'll use</h4>
          <div class="tool-tags">
            ${unit.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("")}
          </div>

          <h4>What you'll do, step by step</h4>
          <ol class="task-list">
            ${unit.tasks.map((t) => `<li>${t}</li>`).join("")}
          </ol>

          <div class="checkpoint">
            <b>Checkpoint:</b> ${unit.checkpoint}
          </div>
        </div>
      </article>
    `;
  }).join("");

  track.querySelectorAll(".stage-head").forEach((head) => {
    head.addEventListener("click", () => {
      const stage = head.closest(".stage");
      const isOpen = stage.classList.toggle("open");
      head.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
}

// ---------- My Project (auth + dataset locking) ----------

let selectedDatasetId = null;

async function initMyProject() {
  const me = await fetchJSON("/api/me");
  renderAuthArea(me);

  if (!me.authenticated) {
    renderSignedOut();
    return;
  }

  if (me.locked) {
    renderLocked(me);
    return;
  }

  const { datasets } = await fetchJSON("/api/datasets");
  renderDatasetPicker(datasets, me);
}

function renderAuthArea(me) {
  const area = document.getElementById("auth-area");
  if (!me.authenticated) {
    area.innerHTML = `<a href="/auth/login" class="btn btn-ghost">Sign in with Google</a>`;
    return;
  }
  area.innerHTML = `
    <div class="user-chip">
      <img src="${me.picture}" alt="" />
      <span>${me.name}</span>
      <a href="/auth/logout">Sign out</a>
    </div>
  `;
}

function renderSignedOut() {
  const el = document.getElementById("myproject-content");
  el.innerHTML = `
    <div class="signin-prompt">
      <p>Sign in with your Google account to pick your dataset and lock in your project.</p>
      <a href="/auth/login" class="btn">Sign in with Google</a>
    </div>
  `;
}

function renderLocked(me) {
  const el = document.getElementById("myproject-content");
  el.innerHTML = `
    <div class="locked-card">
      <h3>Locked In</h3>
      <p><b>Dataset:</b> ${me.dataset_id ? escapeHtml(me.dataset_title) : ""}</p>
      <p><b>Project title:</b> ${escapeHtml(me.dataset_title)}</p>
      <p class="sub">This can't be changed — reach out to your instructor if something's wrong.</p>
    </div>
  `;
}

function renderDatasetPicker(datasets, me) {
  const el = document.getElementById("myproject-content");

  const cards = datasets
    .map((d) => {
      const taken = !!d.claimed_by;
      return `
        <div class="dataset-card ${taken ? "taken" : ""}" data-id="${d.id}">
          <span class="domain-tag">${escapeHtml(d.domain || "")}</span>
          <h4>${escapeHtml(d.name)}</h4>
          <p>${escapeHtml(d.description || "")}</p>
        </div>
      `;
    })
    .join("");

  el.innerHTML = `
    <div class="dataset-grid">${cards}</div>
    <div class="claim-form">
      <input type="text" id="project-title" placeholder="Your project title" maxlength="120" />
      <button id="claim-btn" disabled>Lock it in</button>
      <div class="form-message" id="claim-message"></div>
    </div>
  `;

  el.querySelectorAll(".dataset-card:not(.taken)").forEach((card) => {
    card.addEventListener("click", () => {
      el.querySelectorAll(".dataset-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      selectedDatasetId = card.dataset.id;
      document.getElementById("claim-btn").disabled = false;
    });
  });

  document.getElementById("claim-btn").addEventListener("click", async () => {
    const title = document.getElementById("project-title").value.trim();
    const msg = document.getElementById("claim-message");

    if (!selectedDatasetId || !title) {
      msg.textContent = "Pick a dataset and enter a project title first.";
      return;
    }

    msg.textContent = "Locking it in…";
    const res = await fetch("/api/claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dataset_id: selectedDatasetId, title }),
    });
    const data = await res.json();

    if (data.ok) {
      initMyProject(); // re-render as locked
    } else {
      msg.textContent = data.message;
    }
  });
}

async function fetchJSON(url) {
  const res = await fetch(url);
  return res.json();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
