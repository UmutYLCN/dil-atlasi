import "../styles/main.css";
import {
  LANG,
  LANG_INFO,
  GRAMMAR,
  doneGrammar,
  getNextStep,
  foldTr,
  escapeHtml
} from "../core/state.js";
import { mountShell, renderRuleKeywordsHtml } from "../core/shell.js";
import { renderSpeakButtonHtml } from "../core/speech.js";

document.title = `${GRAMMAR.length} ${LANG_INFO.name} Gramer Kuralı — Dil Atlası`;
document.getElementById("grammar-page-title").textContent = `${GRAMMAR.length} ${LANG_INFO.name} Gramer Kuralı Kütüphanesi`;
document.getElementById("grammar-page-desc").textContent = LANG_INFO.grammarDesc;
document.getElementById("g-search").placeholder = LANG_INFO.grammarPlaceholder;

const gLevelEl = document.getElementById("g-level");
gLevelEl.innerHTML = [
  `<option value="all">Tüm seviyeler (${GRAMMAR.length} kural)</option>`,
  ...LANG_INFO.levelFilters.map(f => {
    const cnt = GRAMMAR.filter(r => (r.level === "Pre-A1" ? "A1" : r.level.replace("+", "")) === f.level).length;
    return `<option value="${f.level}">${escapeHtml(f.level)} (${cnt} kural)</option>`;
  })
].join("");

mountShell({
  page: "gramer",
  topbarTitle: `${LANG_INFO.name} Gramer Kütüphanesi — ${GRAMMAR.length} Kural`,
  topbarActions: `<a class="btn" href="adim.html?s=${getNextStep()}">Çalışma odasına dön</a>`
});

const searchEl = document.getElementById("g-search");
const statusEl = document.getElementById("g-status");
const listEl = document.getElementById("grammar-library-list");
const badgeEl = document.getElementById("grammar-count-badge");

const renderGrammar = () => {
  const q = foldTr(searchEl.value.trim());
  const lvl = gLevelEl.value;
  const st = statusEl.value;

  const items = GRAMMAR.filter(r => {
    const normLvl = r.level === "Pre-A1" ? "A1" : r.level.replace("+", "");
    if (lvl !== "all" && normLvl !== lvl) return false;
    if (st === "done" && !doneGrammar.has(r.id)) return false;
    if (st === "todo" && doneGrammar.has(r.id)) return false;
    if (q) {
      const kwText = (r.keywords || []).map(k => `${k.en} ${k.tr}`).join(" ");
      const hay = foldTr(`${r.title} ${r.formula} ${r.rule} ${r.trap} ${kwText} ${r.examples.map(e => `${e.en} ${e.tr}`).join(" ")}`);
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  badgeEl.textContent = `${items.length} kural`;

  if (!items.length) {
    listEl.innerHTML = `<div class="empty-box">Aramanızla eşleşen gramer kuralı bulunamadı.</div>`;
    return;
  }

  listEl.innerHTML = items
    .map((r, i) => {
      const checked = doneGrammar.has(r.id) ? "checked" : "";
      const exHtml = r.examples
        .map(
          ex =>
            `<li class="rule-example-item">${renderSpeakButtonHtml(ex.en, LANG, "xs")}<span><strong lang="${LANG}">${escapeHtml(ex.en)}</strong> — ${escapeHtml(ex.tr)}</span></li>`
        )
        .join("");
      const deferred = i > 5 ? " deferred-block" : "";
      return `
        <article class="rule-article${deferred}">
          <div class="rule-article-head">
            <div>
              <div class="step-tile-top rule-meta-row">
                <span class="step-num-pill">Kural ${r.id}</span>
                <span>${escapeHtml(r.level)}</span>
                <a href="adim.html?s=${r.step}">${r.step}. Adım çalışma odasına git</a>
              </div>
              <h3>${escapeHtml(r.title)}</h3>
            </div>
            <label class="check-pill" for="gl-check-${r.id}">
              <input type="checkbox" id="gl-check-${r.id}" class="grammar-check visually-hidden" data-grammar-id="${r.id}" ${checked}>
              <span>Öğrendim</span>
            </label>
          </div>
          <div class="formula-bar" lang="${LANG}">${escapeHtml(r.formula)}</div>
          <p class="rule-prose">${escapeHtml(r.rule)}</p>
          <ul class="rule-examples">${exHtml}</ul>
          ${renderRuleKeywordsHtml(r)}
          <div class="rule-trap-box"><strong>Türk öğrenici tuzağı:</strong> ${escapeHtml(r.trap)}</div>
        </article>
      `;
    })
    .join("");
};

searchEl.addEventListener("input", renderGrammar);
gLevelEl.addEventListener("change", renderGrammar);
statusEl.addEventListener("change", renderGrammar);
renderGrammar();
