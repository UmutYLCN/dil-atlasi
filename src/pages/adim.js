import "../styles/main.css";
import {
  LANG,
  TOTAL_STEPS,
  STEP_META,
  STEP_EXERCISES,
  RESOURCES,
  doneSteps,
  doneGrammar,
  doneVocab,
  doneExercises,
  doneWriting,
  doneSpeaking,
  doneGrammarQuiz,
  vocabByStep,
  grammarByStep,
  saveVocab,
  getNextStep,
  getBestStreak,
  fmtNum,
  foldTr,
  escapeHtml
} from "../core/state.js";
import {
  sampleStepWordsForWriting,
  buildStepWritingPrompt,
  buildStepSpeakingPrompt,
  buildStepGrammarPrompt
} from "../core/prompts.js";
import {
  mountShell,
  syncSidebarUI,
  renderRuleKeywordsHtml,
  renderWordCardHtml
} from "../core/shell.js";
import { renderSpeakButtonHtml } from "../core/speech.js";

const params = new URLSearchParams(window.location.search);
let stepNum = parseInt(params.get("s") || "", 10);
if (Number.isNaN(stepNum) || stepNum < 1 || stepNum > TOTAL_STEPS) {
  stepNum = getNextStep();
}

const meta = STEP_META[stepNum];
const rules = grammarByStep.get(stepNum) || [];
const words = vocabByStep.get(stepNum) || [];

document.title = `${stepNum}. Adım: ${meta.title} — Dil Atlası`;

const prevLink = stepNum > 1
  ? `<a class="btn" href="adim.html?s=${stepNum - 1}">Önceki adım (${stepNum - 1})</a>`
  : "";
const nextLink = stepNum < TOTAL_STEPS
  ? `<a class="btn btn-primary" href="adim.html?s=${stepNum + 1}">Sonraki adım (${stepNum + 1})</a>`
  : `<a class="btn btn-primary" href="index.html">Yol haritasına dön</a>`;

mountShell({
  page: "adim",
  activeStep: stepNum,
  topbarTitle: `${stepNum}. Adım (${meta.badge}) — ${meta.sla}`,
  topbarActions: `${prevLink}${nextLink}`
});

const isStepDone = doneSteps.has(stepNum);
const bestStreak = getBestStreak(stepNum);
const examStatusHtml = isStepDone
  ? `<div class="step-exam-cta-group">
       <span class="exam-status-pill is-passed">Sıfır Hata Sınavı Geçildi</span>
       <a class="btn" href="test.html?s=${stepNum}">Sınavı tekrar çöz</a>
     </div>`
  : `<div class="step-exam-cta-group">
       <span class="exam-status-pill">En iyi seri: ${fmtNum(bestStreak)} / ${fmtNum(words.length)}</span>
       <a class="btn btn-primary" href="test.html?s=${stepNum}">Adımı geçmek için sınava başla</a>
     </div>`;

document.getElementById("step-header-card").innerHTML = `
  <div class="study-header-top">
    <div>
      <span class="step-num-pill">${stepNum}. Adım / ${TOTAL_STEPS} — ${escapeHtml(meta.badge)}</span>
      <h1 id="step-title">${escapeHtml(meta.title)}</h1>
    </div>
    ${examStatusHtml}
  </div>
  <div class="step-checklist" id="step-checklist" aria-label="Adım Tamamlama Kontrol Listesi"></div>
  <div class="callout-grid">
    <div class="callout-box">
      <strong>Bilişsel Neden (SLA)</strong>
      ${escapeHtml(meta.why)}
    </div>
    <div class="callout-box callout-warn">
      <strong>Türk Öğrenici (L1) Rehberi</strong>
      ${escapeHtml(meta.l1)}
    </div>
    <div class="callout-box">
      <strong>Uygulama Görevi (Girdi &amp; Çıktı)</strong>
      ${escapeHtml(meta.practice)}
    </div>
  </div>
`;

// Grammar rules (with TTS buttons on examples)
document.getElementById("step-grammar-sub").textContent =
  `Bu adımda ${rules.length} odak gramer kuralı yer alır. Her kuralı kavradığınızda işaretleyebilirsiniz.`;

document.getElementById("step-grammar-list").innerHTML = rules
  .map(r => {
    const checked = doneGrammar.has(r.id) ? "checked" : "";
    const exHtml = r.examples
      .map(
        ex =>
          `<li class="rule-example-item">${renderSpeakButtonHtml(ex.en, LANG, "xs")}<span><strong lang="${LANG}">${escapeHtml(ex.en)}</strong> — ${escapeHtml(ex.tr)}</span></li>`
      )
      .join("");
    return `
      <article class="rule-article">
        <div class="rule-article-head">
          <h3>Kural ${r.id}: ${escapeHtml(r.title)}</h3>
          <label class="check-pill" for="g-check-${r.id}">
            <input type="checkbox" id="g-check-${r.id}" class="grammar-check visually-hidden" data-grammar-id="${r.id}" ${checked}>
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

// 3 separate AI Practice Cards
let writingVocabMode = "random";
let writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
let speakingVocabMode = "random";
let speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);

const shadowingLinks = RESOURCES.filter(
  r => r.category === "konusma" && r.levels.includes(meta.level)
).slice(0, 3);
const grammarSiteLinks = RESOURCES.filter(
  r => r.category === "test" && r.categoryLabel === "Gramer Alıştırma" && r.levels.includes(meta.level)
).slice(0, 3);

const renderWarmupLinksHtml = list =>
  list
    .map(
      r =>
        `<a class="ai-warmup-chip" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.name.split("—")[0].trim())} ↗</a>`
    )
    .join("");

const initWritingBuilt = buildStepWritingPrompt(stepNum, writingSample.words);
const initSpeakingBuilt = buildStepSpeakingPrompt(stepNum, speakingSample.words);
const initGrammarBuilt = buildStepGrammarPrompt(stepNum);

const writingChecked = doneWriting.has(stepNum) ? "checked" : "";
const speakingChecked = doneSpeaking.has(stepNum) ? "checked" : "";
const grammarQuizChecked = doneGrammarQuiz.has(stepNum) ? "checked" : "";

document.getElementById("step-ai-stack").innerHTML = `
  <article class="step-writing-box" aria-labelledby="ai-writing-heading">
    <div class="step-writing-head">
      <div>
        <span class="step-num-pill">${escapeHtml(initWritingBuilt.phaseLabel)}</span>
        <h3 id="ai-writing-heading">AI Çeviri Pratiği (Writing)</h3>
        <p class="step-writing-sub">Promptu kopyalayıp kullandığın yapay zekaya yapıştır; sana bu adıma uygun 10 soru sorsun.</p>
      </div>
      <label class="writing-done-toggle" for="writing-done-${stepNum}" title="Çeviri pratiğini yaptım">
        <input type="checkbox" id="writing-done-${stepNum}" class="writing-check" data-step-id="${stepNum}" aria-label="Çeviri pratiğini yaptım" ${writingChecked}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </label>
    </div>

    <div class="step-writing-controls" role="group" aria-label="Çeviri prompt kelime seçimi">
      <button type="button" class="btn" id="writing-mode-random" aria-pressed="true">Rastgele 35</button>
      <button type="button" class="btn" id="writing-mode-unlearned" aria-pressed="false"><span>Öğrenmediklerim (<span class="js-unlearned-count">0</span>)</span></button>
      <button type="button" class="btn" id="writing-mode-all" aria-pressed="false"><span>Tümü (${fmtNum(words.length)})</span></button>
      <button type="button" class="btn btn-ghost" id="writing-shuffle-btn">Yenile</button>
    </div>

    <p class="step-writing-meta" id="writing-pool-meta"></p>

    <div class="step-writing-actions">
      <span class="copy-action-wrap">
        <button type="button" class="btn btn-primary copy-button" command="--copy" commandfor="writing-prompt-text">Promptu Kopyala</button>
        <span class="copy-status" role="status"></span>
      </span>
    </div>

    <details class="prompt-preview-details">
      <summary>Promptu önizle</summary>
      <div class="prompt-preview-body">
        <pre id="writing-prompt-text" class="prompt-preview-pre" tabindex="0"></pre>
      </div>
    </details>
  </article>

  <article class="step-writing-box" aria-labelledby="ai-speaking-heading">
    <div class="step-writing-head">
      <div>
        <span class="step-num-pill">${escapeHtml(initSpeakingBuilt.phaseLabel)}</span>
        <h3 id="ai-speaking-heading">AI Konuşma Pratiği (Speaking)</h3>
        <p class="step-writing-sub">Önce 5 dakika shadowing ile ağzını ısıt; sonra bu promptu yapay zekanın sesli moduna yapıştırıp diyalog başlat.</p>
      </div>
      <label class="writing-done-toggle" for="speaking-done-${stepNum}" title="Konuşma pratiğini yaptım">
        <input type="checkbox" id="speaking-done-${stepNum}" class="speaking-check" data-step-id="${stepNum}" aria-label="Konuşma pratiğini yaptım" ${speakingChecked}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </label>
    </div>

    <div class="ai-warmup-strip">
      <span class="ai-warmup-label">Önce 5 dk Shadowing ile ısın:</span>
      <div class="ai-warmup-links">${renderWarmupLinksHtml(shadowingLinks)}</div>
    </div>

    <div class="step-writing-controls" role="group" aria-label="Konuşma prompt kelime seçimi">
      <button type="button" class="btn" id="speaking-mode-random" aria-pressed="true">Rastgele 35</button>
      <button type="button" class="btn" id="speaking-mode-unlearned" aria-pressed="false"><span>Öğrenmediklerim (<span class="js-unlearned-count">0</span>)</span></button>
      <button type="button" class="btn" id="speaking-mode-all" aria-pressed="false"><span>Tümü (${fmtNum(words.length)})</span></button>
      <button type="button" class="btn btn-ghost" id="speaking-shuffle-btn">Yenile</button>
    </div>

    <p class="step-writing-meta" id="speaking-pool-meta"></p>

    <div class="step-writing-actions">
      <span class="copy-action-wrap">
        <button type="button" class="btn btn-primary copy-button" command="--copy" commandfor="speaking-prompt-text">Promptu Kopyala</button>
        <span class="copy-status" role="status"></span>
      </span>
    </div>

    <details class="prompt-preview-details">
      <summary>Promptu önizle</summary>
      <div class="prompt-preview-body">
        <pre id="speaking-prompt-text" class="prompt-preview-pre" tabindex="0"></pre>
      </div>
    </details>
  </article>

  <article class="step-writing-box" aria-labelledby="ai-grammar-heading">
    <div class="step-writing-head">
      <div>
        <span class="step-num-pill">${escapeHtml(initGrammarBuilt.phaseLabel)}</span>
        <h3 id="ai-grammar-heading">AI Gramer Testi</h3>
        <p class="step-writing-sub">Promptu yapay zekaya yapıştır; sadece bu adımın gramer kuralları ve L1 tuzaklarından 10 soru çöz.</p>
      </div>
      <label class="writing-done-toggle" for="grammar-quiz-done-${stepNum}" title="Gramer testini yaptım">
        <input type="checkbox" id="grammar-quiz-done-${stepNum}" class="grammar-quiz-check" data-step-id="${stepNum}" aria-label="Gramer testini yaptım" ${grammarQuizChecked}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </label>
    </div>

    <div class="ai-warmup-strip">
      <span class="ai-warmup-label">Ücretsiz gramer test siteleri:</span>
      <div class="ai-warmup-links">${renderWarmupLinksHtml(grammarSiteLinks)}</div>
    </div>

    <p class="step-writing-meta">10 karma soru (boşluk doldurma · hata bulma · dönüştürme) · ${rules.length} odak kural</p>

    <div class="step-writing-actions">
      <span class="copy-action-wrap">
        <button type="button" class="btn btn-primary copy-button" command="--copy" commandfor="grammar-prompt-text">Promptu Kopyala</button>
        <span class="copy-status" role="status"></span>
      </span>
    </div>

    <details class="prompt-preview-details">
      <summary>Promptu önizle</summary>
      <div class="prompt-preview-body">
        <pre id="grammar-prompt-text" class="prompt-preview-pre" tabindex="0"></pre>
      </div>
    </details>
  </article>
`;

const modeRandomBtn = document.getElementById("writing-mode-random");
const modeUnlearnedBtn = document.getElementById("writing-mode-unlearned");
const modeAllBtn = document.getElementById("writing-mode-all");
const shuffleBtn = document.getElementById("writing-shuffle-btn");
const writingPoolMetaEl = document.getElementById("writing-pool-meta");
const writingPreEl = document.getElementById("writing-prompt-text");

const spRandomBtn = document.getElementById("speaking-mode-random");
const spUnlearnedBtn = document.getElementById("speaking-mode-unlearned");
const spAllBtn = document.getElementById("speaking-mode-all");
const spShuffleBtn = document.getElementById("speaking-shuffle-btn");
const speakingPoolMetaEl = document.getElementById("speaking-pool-meta");
const speakingPreEl = document.getElementById("speaking-prompt-text");

const grammarPreEl = document.getElementById("grammar-prompt-text");
grammarPreEl.textContent = initGrammarBuilt.promptText;

const formatPoolMeta = (prefix, mode, sample) => {
  const selectedCount = fmtNum(sample.words.length);
  const totalCount = fmtNum(sample.totalStepWords);
  if (mode === "all") return `${prefix} · Bu adımın tüm kelimeleri (${totalCount}) dahil`;
  if (sample.fallbackUsed) return `Bu adımdaki tüm kelimeler işaretli · adım havuzundan ${selectedCount} kelime seçildi`;
  if (mode === "unlearned") return `${prefix} · ${selectedCount} öğrenilmemiş kelime seçili`;
  return `${prefix} · ${selectedCount} / ${totalCount} kelime seçili`;
};

const renderAiPrompts = () => {
  const unlearnedTotal = words.filter(it => !doneVocab.has(it.w)).length;
  for (const el of document.querySelectorAll(".js-unlearned-count")) {
    el.textContent = fmtNum(unlearnedTotal);
  }

  writingPreEl.textContent = buildStepWritingPrompt(stepNum, writingSample.words).promptText;
  modeRandomBtn.setAttribute("aria-pressed", String(writingVocabMode === "random"));
  modeUnlearnedBtn.setAttribute("aria-pressed", String(writingVocabMode === "unlearned"));
  modeAllBtn.setAttribute("aria-pressed", String(writingVocabMode === "all"));
  shuffleBtn.hidden = writingVocabMode === "all";
  writingPoolMetaEl.textContent = formatPoolMeta("10 soru", writingVocabMode, writingSample);

  speakingPreEl.textContent = buildStepSpeakingPrompt(stepNum, speakingSample.words).promptText;
  spRandomBtn.setAttribute("aria-pressed", String(speakingVocabMode === "random"));
  spUnlearnedBtn.setAttribute("aria-pressed", String(speakingVocabMode === "unlearned"));
  spAllBtn.setAttribute("aria-pressed", String(speakingVocabMode === "all"));
  spShuffleBtn.hidden = speakingVocabMode === "all";
  speakingPoolMetaEl.textContent = formatPoolMeta("8–10 turluk diyalog", speakingVocabMode, speakingSample);
};

renderAiPrompts();

modeRandomBtn.addEventListener("click", () => {
  writingVocabMode = "random";
  writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
  renderAiPrompts();
});
modeUnlearnedBtn.addEventListener("click", () => {
  writingVocabMode = "unlearned";
  writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
  renderAiPrompts();
});
modeAllBtn.addEventListener("click", () => {
  writingVocabMode = "all";
  writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
  renderAiPrompts();
});
shuffleBtn.addEventListener("click", () => {
  writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
  renderAiPrompts();
});

spRandomBtn.addEventListener("click", () => {
  speakingVocabMode = "random";
  speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);
  renderAiPrompts();
});
spUnlearnedBtn.addEventListener("click", () => {
  speakingVocabMode = "unlearned";
  speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);
  renderAiPrompts();
});
spAllBtn.addEventListener("click", () => {
  speakingVocabMode = "all";
  speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);
  renderAiPrompts();
});
spShuffleBtn.addEventListener("click", () => {
  speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);
  renderAiPrompts();
});

// Clipboard copy with Invoker Commands + legacy fallback
const copyTimers = new WeakMap();
let lastCopyMessage = "";

const legacyCopy = text => {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
};

const reportCopy = (button, ok) => {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  let message = ok ? "Kopyalandı ✓" : "Kopyalanamadı";
  if (message === lastCopyMessage) message += "\u00A0";
  lastCopyMessage = message;
  if (tip) tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => {
    if (tip) tip.textContent = message;
  });
  copyTimers.set(button, setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) tip.textContent = "";
  }, 2200));
};

const copyPrompt = async (button, target) => {
  const text = target ? target.textContent.trim() : "";
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, legacyCopy(text));
  }
};

if ("CommandEvent" in window) {
  document.addEventListener("command", event => {
    if (event.command === "--copy") copyPrompt(event.source, event.target);
  }, true);
} else {
  document.addEventListener("click", event => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute("commandfor"));
    if (target) copyPrompt(button, target);
  });
}

// External exercises
const stepTasks = (STEP_EXERCISES && STEP_EXERCISES[String(stepNum)]) || [];
const countDoneTasks = () => stepTasks.reduce((acc, t) => acc + (doneExercises.has(t.id) ? 1 : 0), 0);
document.getElementById("step-resources-box").innerHTML = `
  <div class="step-resources-head">
    <h3 id="step-res-heading">${stepNum}. Adıma Özel Canlı Alıştırma Görevleri (<span id="step-res-done">${countDoneTasks()}</span> / ${stepTasks.length})</h3>
    <a href="kaynaklar.html">Tüm kaynak kütüphanesi (${RESOURCES.length})</a>
  </div>
  <div class="step-tasks-list">
    ${stepTasks.map(t => {
      const checked = doneExercises.has(t.id) ? "checked" : "";
      return `
        <div class="step-task-row">
          <div class="step-task-info">
            <div class="step-task-meta">
              <span class="step-num-pill">${escapeHtml(t.type)}</span>
              <span>${escapeHtml(t.source)}</span>
            </div>
            <a class="step-task-link" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.title)}</a>
            ${t.desc ? `<p class="step-task-desc">${escapeHtml(t.desc)}</p>` : ""}
          </div>
          <div class="step-task-actions">
            <a class="btn" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">Aç</a>
            <label class="check-pill" for="task-${escapeHtml(t.id)}">
              <input type="checkbox" id="task-${escapeHtml(t.id)}" class="task-check visually-hidden" data-task-id="${escapeHtml(t.id)}" ${checked}>
              <span>Yaptım</span>
            </label>
          </div>
        </div>
      `;
    }).join("")}
  </div>
`;

// Vocabulary dock
const vocabListEl = document.getElementById("step-vocab-list");
const vocabCounterEl = document.getElementById("step-vocab-counter");
const vocabSearchEl = document.getElementById("step-vocab-search");
const markAllBtn = document.getElementById("mark-all-step-vocab");

const updateVocabCounter = () => {
  const learned = words.reduce((acc, it) => acc + (doneVocab.has(it.w) ? 1 : 0), 0);
  vocabCounterEl.textContent = `${fmtNum(learned)} / ${fmtNum(words.length)} öğrenildi`;
  const allDone = words.length > 0 && learned === words.length;
  markAllBtn.textContent = allDone
    ? "Bu adımdaki kelime işaretlerini kaldır"
    : "Bu adımdaki tüm kelimeleri işaretle";
};

const renderStepWords = () => {
  const q = foldTr(vocabSearchEl.value.trim());
  const filtered = q ? words.filter(it => it._search.includes(q)) : words;
  vocabListEl.innerHTML = filtered.length
    ? filtered.map(it => renderWordCardHtml(it, "sw", false)).join("")
    : `<div class="empty-box">Bu adımda aramanızla eşleşen kelime bulunamadı.</div>`;
  updateVocabCounter();
};

renderStepWords();
vocabSearchEl.addEventListener("input", renderStepWords);

// Checklist
const checklistEl = document.getElementById("step-checklist");
const renderStepChecklist = () => {
  if (!checklistEl) return;
  const grammarDone = rules.reduce((acc, r) => acc + (doneGrammar.has(r.id) ? 1 : 0), 0);
  const vocabDone = words.reduce((acc, it) => acc + (doneVocab.has(it.w) ? 1 : 0), 0);
  const tasksDone = countDoneTasks();
  const aiDoneCount =
    (doneWriting.has(stepNum) ? 1 : 0) +
    (doneSpeaking.has(stepNum) ? 1 : 0) +
    (doneGrammarQuiz.has(stepNum) ? 1 : 0);
  const examPassed = doneSteps.has(stepNum);

  const items = [
    { label: `Gramer ${grammarDone}/${rules.length}`, done: rules.length > 0 && grammarDone === rules.length },
    { label: `Kelime ${fmtNum(vocabDone)}/${fmtNum(words.length)}`, done: words.length > 0 && vocabDone === words.length },
    { label: `AI Pratiği ${aiDoneCount}/3`, done: aiDoneCount === 3 },
    { label: `Alıştırma ${tasksDone}/${stepTasks.length}`, done: stepTasks.length > 0 && tasksDone === stepTasks.length },
    { label: examPassed ? "Sınav Geçildi" : "Kelime Sınavı", done: examPassed }
  ];

  checklistEl.innerHTML = items
    .map(it => `<span class="checklist-pill${it.done ? " is-done" : ""}">${it.done ? "✓ " : ""}${escapeHtml(it.label)}</span>`)
    .join("");
};

renderStepChecklist();

markAllBtn.addEventListener("click", () => {
  const allDone = words.every(it => doneVocab.has(it.w));
  for (const it of words) {
    if (allDone) doneVocab.delete(it.w);
    else doneVocab.add(it.w);
  }
  saveVocab();
  syncSidebarUI(stepNum);
  renderStepWords();
  if (writingVocabMode === "unlearned") {
    writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
  }
  if (speakingVocabMode === "unlearned") {
    speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);
  }
  renderAiPrompts();
  renderStepChecklist();
});

document.addEventListener("sla:statechange", e => {
  if (e.detail.type === "vocab") {
    updateVocabCounter();
    if (writingVocabMode === "unlearned") {
      writingSample = sampleStepWordsForWriting(stepNum, writingVocabMode, 35);
    }
    if (speakingVocabMode === "unlearned") {
      speakingSample = sampleStepWordsForWriting(stepNum, speakingVocabMode, 35);
    }
    renderAiPrompts();
  }
  if (e.detail.type === "exercise") {
    const el = document.getElementById("step-res-done");
    if (el) el.textContent = String(countDoneTasks());
  }
  renderStepChecklist();
});

document.getElementById("step-pager").innerHTML = `
  <div>${stepNum > 1 ? `<a class="btn" href="adim.html?s=${stepNum - 1}">Önceki: ${stepNum - 1}. Adım — ${escapeHtml(STEP_META[stepNum - 1].title)}</a>` : `<a class="btn" href="index.html">Yol haritasına dön</a>`}</div>
  <div>${stepNum < TOTAL_STEPS ? `<a class="btn btn-primary" href="adim.html?s=${stepNum + 1}">Sonraki: ${stepNum + 1}. Adım — ${escapeHtml(STEP_META[stepNum + 1].title)}</a>` : `<a class="btn btn-primary" href="index.html">Tüm ${TOTAL_STEPS} adımı görüntüle</a>`}</div>
`;
