import "../styles/main.css";
import {
  LANG_INFO,
  VOCAB,
  TOTAL_STEPS,
  STEP_META,
  doneVocab,
  vocabByStep,
  grammarByStep,
  getNextStep,
  foldTr,
  fmtNum,
  escapeHtml
} from "../core/state.js";
import { mountShell, renderWordCardHtml } from "../core/shell.js";

document.title = `${fmtNum(VOCAB.length)} ${LANG_INFO.name} Kelime Bankası — Dil Atlası`;
document.getElementById("vocab-page-title").textContent = `${fmtNum(VOCAB.length)} ${LANG_INFO.name} Kelime ve İfade Bankası`;
document.getElementById("vocab-page-desc").textContent = LANG_INFO.vocabDesc;
document.getElementById("v-search").placeholder = LANG_INFO.vocabPlaceholder;
document.getElementById("counts-heading").textContent = `1'den ${TOTAL_STEPS}'e Net Kelime Sayısı Dökümü`;
document.getElementById("step-counts-caption").textContent = `${TOTAL_STEPS} Adım Boyunca Net Kelime ve Gramer Dağılımı`;

const levelSel = document.getElementById("v-level");
levelSel.innerHTML = [
  `<option value="all">Tüm seviyeler (${fmtNum(VOCAB.length)})</option>`,
  ...LANG_INFO.levelFilters.map(f => {
    const cnt = VOCAB.filter(it => it.l === f.level).length;
    return `<option value="${f.level}">${escapeHtml(f.level)} (${fmtNum(cnt)})</option>`;
  })
].join("");

const stepFirstOpt = document.querySelector("#v-step option[value='all']");
if (stepFirstOpt) stepFirstOpt.textContent = `Tüm adımlar (1–${TOTAL_STEPS})`;

mountShell({
  page: "kelimeler",
  topbarTitle: `${LANG_INFO.name} Kelime Bankası — ${fmtNum(VOCAB.length)} Net Kelime ve İfade`,
  topbarActions: `<a class="btn" href="adim.html?s=${getNextStep()}">Çalışma odasına dön</a>`
});

const stepSelect = document.getElementById("v-step");
const countsTbody = document.getElementById("counts-tbody");
let cum = 0;
let tableHtml = "";
for (let s = 1; s <= TOTAL_STEPS; s++) {
  const meta = STEP_META[s];
  const wc = vocabByStep.get(s).length;
  const gc = grammarByStep.get(s).length;
  cum += wc;

  const opt = document.createElement("option");
  opt.value = String(s);
  opt.textContent = `${s}. Adım (${fmtNum(wc)} kelime)`;
  stepSelect.appendChild(opt);

  tableHtml += `
    <tr>
      <th scope="row"><a href="adim.html?s=${s}">${s}. Adım</a> — ${escapeHtml(meta.title)}</th>
      <td>${escapeHtml(meta.badge)}</td>
      <td>${gc} kural</td>
      <td><strong>+${fmtNum(wc)}</strong></td>
      <td><strong>${fmtNum(cum)}</strong></td>
    </tr>
  `;
}
countsTbody.innerHTML = tableHtml;

const PAGE_SIZE = 150;
let limit = PAGE_SIZE;
let filtered = VOCAB;

const searchEl = document.getElementById("v-search");
const posEl = document.getElementById("v-pos");
const statusEl = document.getElementById("v-status");
const gridEl = document.getElementById("vocab-grid");
const badgeEl = document.getElementById("vocab-result-badge");
const showingEl = document.getElementById("vocab-showing-info");
const moreBtn = document.getElementById("vocab-more-btn");

const renderSlice = () => {
  const total = filtered.length;
  const slice = filtered.slice(0, limit);
  badgeEl.textContent = `${fmtNum(total)} sonuç`;
  showingEl.textContent = total
    ? `${fmtNum(total)} kelimeden ilk ${fmtNum(slice.length)} tanesi gösteriliyor`
    : "Eşleşen kelime bulunamadı";
  moreBtn.hidden = slice.length >= total;
  gridEl.innerHTML = slice.length
    ? slice.map(it => renderWordCardHtml(it, "kb", true)).join("")
    : `<div class="empty-box">Seçtiğiniz filtrelerle eşleşen kelime bulunamadı.</div>`;
};

const applyFilters = () => {
  const q = foldTr(searchEl.value.trim());
  const lvl = levelSel.value;
  const stp = stepSelect.value;
  const pos = posEl.value;
  const st = statusEl.value;

  filtered = VOCAB.filter(it => {
    if (lvl !== "all" && it.l !== lvl) return false;
    if (stp !== "all" && String(it.s) !== stp) return false;
    if (pos !== "all") {
      if (pos === "edat") {
        if (!it.p.includes("edat") && !it.p.includes("bağlaç")) return false;
      } else if (!it.p.includes(pos)) {
        return false;
      }
    }
    if (st === "done" && !doneVocab.has(it.w)) return false;
    if (st === "todo" && doneVocab.has(it.w)) return false;
    if (q && !it._search.includes(q)) return false;
    return true;
  });

  limit = PAGE_SIZE;
  renderSlice();
};

for (const el of [searchEl, levelSel, stepSelect, posEl, statusEl]) {
  el.addEventListener(el.tagName === "INPUT" ? "input" : "change", applyFilters);
}
moreBtn.addEventListener("click", () => {
  limit += PAGE_SIZE;
  renderSlice();
});

applyFilters();
