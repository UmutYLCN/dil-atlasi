import "../styles/main.css";
import {
  LANG_INFO,
  VOCAB,
  GRAMMAR,
  TOTAL_STEPS,
  PHASES,
  STEP_META,
  doneSteps,
  vocabByStep,
  grammarByStep,
  getNextStep,
  getBestStreak,
  fmtNum,
  escapeHtml
} from "../core/state.js";
import { mountShell } from "../core/shell.js";

const nextStep = getNextStep();
document.title = `Dil Atlası — ${LANG_INFO.pageTitleSuffix}`;

mountShell({
  page: "index",
  topbarTitle: `Genel Bakış ve ${TOTAL_STEPS} Adımlık ${LANG_INFO.name} Yol Haritası`,
  topbarActions: `<a class="btn btn-primary" href="adim.html?s=${nextStep}">${nextStep}. Adıma devam et</a>`
});

document.getElementById("hero-heading").textContent = LANG_INFO.heroTitle;
document.querySelector(".hero-desc").textContent = LANG_INFO.heroDesc;

const cta = document.getElementById("continue-cta");
cta.href = `adim.html?s=${nextStep}`;
cta.textContent = doneSteps.size > 0
  ? `Kaldığın yerden devam et: ${nextStep}. Adım`
  : "1. Adımdan çalışmaya başla";

document.getElementById("vocab-cta").textContent = `${fmtNum(VOCAB.length)} Kelime Bankasını aç`;
document.getElementById("grammar-cta").textContent = `${GRAMMAR.length} Gramer Kuralını incele`;

document.getElementById("ledger-steps").textContent = `${TOTAL_STEPS} Adım`;
document.getElementById("ledger-grammar").textContent = `${GRAMMAR.length} Kural`;
document.getElementById("ledger-vocab").textContent = fmtNum(VOCAB.length);
document.getElementById("ledger-time").textContent = LANG_INFO.heroTargetTime;

document.getElementById("pillars-strip").innerHTML = LANG_INFO.pillars
  .map(p => `<div class="pillar-cell"><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.body)}</p></div>`)
  .join("");

document.getElementById("roadmap-heading").textContent = LANG_INFO.roadmapTitle;
document.getElementById("roadmap-sub").textContent = LANG_INFO.roadmapSub;

const filterStrip = document.getElementById("level-filter-strip");
filterStrip.innerHTML = [
  `<button type="button" class="btn level-filter-btn" data-level="all" aria-pressed="true">Tüm adımlar (${TOTAL_STEPS})</button>`,
  ...LANG_INFO.levelFilters.map(
    f => `<button type="button" class="btn level-filter-btn" data-level="${f.level}" aria-pressed="false">${escapeHtml(f.label)}</button>`
  )
].join("");

const container = document.getElementById("roadmap-phases");

const renderRoadmap = (levelFilter = "all") => {
  let html = "";

  for (const phase of PHASES) {
    const visibleSteps = phase.steps.filter(
      s => levelFilter === "all" || STEP_META[s].level === levelFilter
    );
    if (!visibleSteps.length) continue;

    const phaseWords = visibleSteps.reduce((acc, s) => acc + vocabByStep.get(s).length, 0);
    const phaseRules = visibleSteps.reduce((acc, s) => acc + grammarByStep.get(s).length, 0);
    const deferred = phase.id > 2 ? " deferred-block" : "";

    let tilesHtml = "";
    for (const s of visibleSteps) {
      const meta = STEP_META[s];
      const wList = vocabByStep.get(s);
      const gList = grammarByStep.get(s);
      const isDone = doneSteps.has(s);
      const best = getBestStreak(s);

      tilesHtml += `
        <a class="step-tile ${isDone ? "is-done" : ""}" href="adim.html?s=${s}">
          <div>
            <div class="step-tile-top">
              <span class="step-num-pill">${s}. Adım</span>
              <span>${escapeHtml(meta.badge)}</span>
            </div>
            <h4>${escapeHtml(meta.title)}</h4>
            <p>${escapeHtml(meta.sla)}</p>
          </div>
          <div class="step-tile-foot">
            <span>${gList.length} gramer kuralı, ${fmtNum(wList.length)} kelime</span>
            <span class="${isDone ? "status-done-text" : ""}">
              ${isDone ? "Sınav geçildi" : (best > 0 ? `En iyi seri: ${best}/${wList.length}` : "Çalış")}
            </span>
          </div>
        </a>
      `;
    }

    html += `
      <div class="phase-block${deferred}">
        <div class="phase-title-row">
          <h3>${escapeHtml(phase.title)}</h3>
          <span>${escapeHtml(phase.range)} — ${phaseRules} kural, ${fmtNum(phaseWords)} kelime</span>
        </div>
        <div class="steps-grid">${tilesHtml}</div>
      </div>
    `;
  }

  container.innerHTML = html;
};

renderRoadmap("all");

for (const btn of document.querySelectorAll(".level-filter-btn")) {
  btn.addEventListener("click", () => {
    for (const b of document.querySelectorAll(".level-filter-btn")) {
      b.setAttribute("aria-pressed", String(b === btn));
    }
    renderRoadmap(btn.dataset.level);
  });
}
