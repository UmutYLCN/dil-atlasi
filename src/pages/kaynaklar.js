import "../styles/main.css";
import { LANG, LANG_INFO, RESOURCES, getNextStep, escapeHtml } from "../core/state.js";
import { mountShell } from "../core/shell.js";

document.title = `${LANG_INFO.name} Girdi & Pratik Kaynakları — Dil Atlası`;

mountShell({
  page: "kaynaklar",
  topbarTitle: `${LANG_INFO.name} Girdi & Pratik Kaynakları (Dinleme, Shadowing, Okuma, Film, Gramer)`,
  topbarActions: `<a class="btn" href="adim.html?s=${getNextStep()}">Çalışma odasına dön</a>`
});

const playInput = document.getElementById("playphrase-input");
if (playInput) playInput.placeholder = LANG_INFO.playphrasePlaceholder;

const gridEl = document.getElementById("resources-grid");
const countBadge = document.getElementById("res-count-badge");

const catLabels = {
  all: "Tümü",
  dinleme: "Dinleme & Dikte",
  konusma: "Konuşma & Shadowing",
  okuma: "Okuma & Haber",
  film: "Film & Gerçek Bağlam",
  test: "Test & Alıştırma"
};

for (const [key, label] of Object.entries(catLabels)) {
  const btn = document.getElementById(`cat-btn-${key}`);
  if (!btn) continue;
  const cnt = key === "all"
    ? RESOURCES.length
    : RESOURCES.filter(r => r.category === key).length;
  btn.textContent = `${label} (${cnt})`;
}

const renderResources = (cat = "all") => {
  const list = cat === "all"
    ? RESOURCES
    : RESOURCES.filter(r => r.category === cat);

  countBadge.textContent = `${list.length} kaynak`;
  gridEl.innerHTML = list
    .map(r => `
      <article class="resource-card">
        <div>
          <div class="step-tile-top">
            <span class="step-num-pill">${escapeHtml(r.categoryLabel)}</span>
            <span>${escapeHtml(r.levelBadge)}</span>
          </div>
          <h3>${escapeHtml(r.name)}</h3>
          <p>${escapeHtml(r.desc)}</p>
        </div>
        <div class="resource-tip"><strong>Nasıl çalışmalı?</strong> ${escapeHtml(r.tip)}</div>
        <div class="resource-foot">
          <span class="resource-domain">${escapeHtml(r.domain)}</span>
          <a class="btn btn-primary" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Siteyi aç</a>
        </div>
      </article>
    `)
    .join("");
};

renderResources("all");

for (const btn of document.querySelectorAll(".res-cat-btn")) {
  btn.addEventListener("click", () => {
    for (const b of document.querySelectorAll(".res-cat-btn")) {
      b.setAttribute("aria-pressed", String(b === btn));
    }
    renderResources(btn.dataset.cat);
  });
}

document.getElementById("playphrase-form").addEventListener("submit", event => {
  event.preventDefault();
  const q = document.getElementById("playphrase-input").value.trim();
  if (!q) return;
  const url = `https://www.playphrase.me/#/search?q=${encodeURIComponent(q)}&language=${LANG}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
