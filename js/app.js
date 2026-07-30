// app.js — no build step, no framework. Vanilla DOM rendering from units-data.js.
// Kept intentionally framework-free for now so it's trivial to open, host anywhere,
// or later wire up to a small backend without a rewrite.

document.addEventListener("DOMContentLoaded", () => {
  renderCoPills();
  renderPipeline();
  setupTabs();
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
