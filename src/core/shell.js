// Sidebar shell, Settings dialog, word/rule renderers (with TTS speaker buttons), and event delegation
import {
  LANG,
  LANG_INFO,
  setLanguage,
  VOCAB,
  GRAMMAR,
  TOTAL_STEPS,
  STEP_META,
  THEMES,
  doneSteps,
  doneGrammar,
  doneVocab,
  doneExercises,
  STORAGE_STEPS,
  STORAGE_GRAMMAR,
  STORAGE_VOCAB,
  STORAGE_EXERCISES,
  saveSet,
  setWritingDone,
  setSpeakingDone,
  setGrammarQuizDone,
  clearAllProgress,
  downloadProgressBackup,
  importProgressData,
  getSavedTheme,
  getSavedScheme,
  applyTheme,
  applyColorScheme,
  getNextStep,
  fmtNum,
  escapeHtml
} from "./state.js";
import {
  renderSpeakButtonHtml,
  bindSpeechDelegation,
  getVoicesForLang,
  getSelectedVoiceName,
  setSelectedVoiceName,
  pickVoice,
  speakText
} from "./speech.js";

export const renderRuleKeywordsHtml = rule => {
  const kws = rule.keywords || [];
  if (!kws.length) return "";
  const chips = kws
    .map(
      kw =>
        `<span class="rule-kw-chip"><strong lang="${LANG}">${escapeHtml(kw.en)}</strong>${renderSpeakButtonHtml(kw.en, LANG, "xs")}<span>${escapeHtml(kw.tr)}</span></span>`
    )
    .join("");
  return `
    <div class="rule-keywords">
      <span class="rule-keywords-label">Bu kuralda öğrenmen gereken anahtar kelimeler ve kalıplar</span>
      <div class="rule-kw-list">${chips}</div>
    </div>
  `;
};

export const renderWordCardHtml = (item, idPrefix, showStep = false) => {
  const checked = doneVocab.has(item.w) ? "checked" : "";
  const inputId = `${idPrefix}-${item._idx}`;
  const metaLabel = showStep ? `${item.s}. Adım, ${item.p}` : item.p;
  return `
    <label class="word-card" for="${inputId}">
      <input type="checkbox" id="${inputId}" class="vocab-check visually-hidden" data-word="${escapeHtml(item.w)}" ${checked}>
      <span class="word-card-body">
        <span class="word-head">
          <span class="word-title-wrap">
            <span lang="${LANG}">${escapeHtml(item.w)}</span>
            ${renderSpeakButtonHtml(item.w, LANG, "sm")}
          </span>
          <span class="word-meta-tag">${escapeHtml(metaLabel)}</span>
        </span>
        ${item.f ? `<span class="word-forms" lang="${LANG}">${escapeHtml(item.f)}</span>` : ""}
        <span class="word-tr">${escapeHtml(item.t)}</span>
      </span>
    </label>
  `;
};

export const syncSidebarUI = (activeStep = null) => {
  const sp = document.getElementById("sb-step-prog");
  const gp = document.getElementById("sb-grammar-prog");
  const vp = document.getElementById("sb-vocab-prog");
  if (sp) {
    sp.max = TOTAL_STEPS;
    sp.value = doneSteps.size;
    document.getElementById("sb-step-txt").textContent = `${doneSteps.size} / ${TOTAL_STEPS}`;
  }
  if (gp) {
    gp.max = GRAMMAR.length;
    gp.value = doneGrammar.size;
    document.getElementById("sb-grammar-txt").textContent = `${doneGrammar.size} / ${GRAMMAR.length}`;
  }
  if (vp) {
    vp.max = VOCAB.length;
    vp.value = doneVocab.size;
    document.getElementById("sb-vocab-txt").textContent = `${fmtNum(doneVocab.size)} / ${fmtNum(VOCAB.length)}`;
  }
  for (const el of document.querySelectorAll(".step-mini-link")) {
    const s = Number(el.dataset.miniStep);
    el.classList.toggle("is-done", doneSteps.has(s));
    el.classList.toggle("is-current", activeStep === s);
    el.classList.remove("is-locked");
  }
};

export const mountShell = ({ page, activeStep = null, topbarTitle = "", topbarActions = "" }) => {
  bindSpeechDelegation();

  const sidebar = document.getElementById("app-sidebar");
  const topbar = document.getElementById("app-topbar");
  const nextStep = getNextStep();

  if (sidebar) {
    let miniHtml = "";
    for (let s = 1; s <= TOTAL_STEPS; s++) {
      const cls = ["step-mini-link", doneSteps.has(s) ? "is-done" : "", activeStep === s ? "is-current" : ""]
        .filter(Boolean)
        .join(" ");
      miniHtml += `<a class="${cls}" data-mini-step="${s}" href="adim.html?s=${s}" title="${s}. Adım: ${escapeHtml(STEP_META[s].title)}">${s}</a>`;
    }

    sidebar.innerHTML = `
      <a class="brand" href="index.html">
        <span class="brand-title">Dil Atlası</span>
        <span class="brand-sub">${escapeHtml(LANG_INFO.brandSub)}</span>
      </a>

      <nav aria-label="Ana Sayfalar">
        <div class="nav-group-label">Çalışma Alanları</div>
        <ul class="nav-list">
          <li><a class="nav-link" href="index.html" ${page === "index" ? 'aria-current="page"' : ""}><svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg><span>Genel Bakış &amp; Yol Haritası</span></a></li>
          <li><a class="nav-link" href="adim.html?s=${activeStep || nextStep}" ${page === "adim" ? 'aria-current="page"' : ""}><svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg><span>Adım Çalışma Odası</span></a></li>
          <li><a class="nav-link" href="test.html?s=${activeStep || nextStep}" ${page === "test" ? 'aria-current="page"' : ""}><svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg><span>Kelime Sınavı (Sıfır Hata)</span></a></li>
          <li><a class="nav-link" href="kelimeler.html" ${page === "kelimeler" ? 'aria-current="page"' : ""}><svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg><span>Kelime Bankası</span></a></li>
          <li><a class="nav-link" href="gramer.html" ${page === "gramer" ? 'aria-current="page"' : ""}><svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path><polyline points="10 2 10 10 13 7 16 10 16 2"></polyline></svg><span>Gramer Kütüphanesi</span></a></li>
          <li><a class="nav-link" href="kaynaklar.html" ${page === "kaynaklar" ? 'aria-current="page"' : ""}><svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg><span>Girdi &amp; Kaynaklar</span></a></li>
        </ul>
      </nav>

      <section class="sidebar-progress" aria-label="Genel İlerleme">
        <div class="progress-row">
          <div class="progress-row-head"><span>Tamamlanan Adım</span><span id="sb-step-txt">${doneSteps.size} / ${TOTAL_STEPS}</span></div>
          <progress id="sb-step-prog" max="${TOTAL_STEPS}" value="${doneSteps.size}"></progress>
        </div>
        <div class="progress-row">
          <div class="progress-row-head"><span>Gramer Kuralları</span><span id="sb-grammar-txt">${doneGrammar.size} / ${GRAMMAR.length}</span></div>
          <progress id="sb-grammar-prog" max="${GRAMMAR.length}" value="${doneGrammar.size}"></progress>
        </div>
        <div class="progress-row">
          <div class="progress-row-head"><span>Öğrenilen Kelime</span><span id="sb-vocab-txt">${fmtNum(doneVocab.size)} / ${fmtNum(VOCAB.length)}</span></div>
          <progress id="sb-vocab-prog" max="${VOCAB.length}" value="${doneVocab.size}"></progress>
        </div>
      </section>

      <div>
        <div class="nav-group-label">Adımlara Hızlı Geçiş</div>
        <div class="step-mini-grid">${miniHtml}</div>
      </div>

      <div class="sidebar-footer">
        <div class="sidebar-backup-row">
          <button type="button" class="btn" id="sb-export-btn" title="İlerlemeyi JSON olarak indir">Yedekle</button>
          <button type="button" class="btn" id="sb-import-btn" title="Yedek dosyasından geri yükle">Yükle</button>
        </div>
        <input type="file" id="sb-import-file" accept="application/json,.json" hidden>
        <button type="button" class="btn btn-ghost" id="sb-reset-btn">Tüm ilerlemeyi sıfırla</button>
      </div>
    `;

    const sbImportFile = document.getElementById("sb-import-file");
    document.getElementById("sb-export-btn")?.addEventListener("click", () => {
      downloadProgressBackup();
    });
    document.getElementById("sb-import-btn")?.addEventListener("click", () => {
      sbImportFile?.click();
    });
    sbImportFile?.addEventListener("change", () => {
      const file = sbImportFile.files && sbImportFile.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (!window.confirm("Mevcut ilerlemeniz seçilen yedek dosyasıyla güncellensin mi?")) {
          sbImportFile.value = "";
          return;
        }
        const res = importProgressData(String(reader.result || ""));
        sbImportFile.value = "";
        if (!res.ok) {
          window.alert(res.error);
          return;
        }
        window.alert(
          `Yedek yüklendi: ${res.summary.steps} adım, ${res.summary.grammar} gramer kuralı, ${fmtNum(res.summary.vocab)} kelime geri getirildi.`
        );
        window.location.reload();
      };
      reader.readAsText(file);
    });

    document.getElementById("sb-reset-btn")?.addEventListener("click", () => {
      if (!window.confirm(`Bu dildeki (${LANG_INFO.name}) tüm adım, gramer, kelime ve pratik ilerleme işaretlerinizi sıfırlamak istiyor musunuz?`)) return;
      clearAllProgress();
      window.location.reload();
    });
  }

  if (topbar) {
    const settingsBtnHtml = `
      <button type="button" class="btn settings-btn" id="open-settings-btn" aria-label="Ayarları aç">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"></path>
        </svg>
        <span>Ayarlar</span>
      </button>
    `;

    topbar.innerHTML = `
      <div class="topbar-left">
        <button type="button" class="btn mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="app-sidebar">Menü</button>
        <span class="topbar-title">${topbarTitle}</span>
      </div>
      <div class="topbar-actions">${topbarActions}${settingsBtnHtml}</div>
    `;

    let dialog = document.getElementById("settings-dialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "settings-dialog";
      dialog.className = "settings-dialog";
      dialog.setAttribute("closedby", "any");
      dialog.setAttribute("aria-labelledby", "settings-dialog-title");

      const sysDarkMq = window.matchMedia("(prefers-color-scheme: dark)");
      const sysLabel = () => `Sistem (${sysDarkMq.matches ? "şu an koyu" : "şu an açık"})`;

      const themesHtml = THEMES.map(t => `
        <button type="button" class="theme-option" data-theme-choice="${t.id}" aria-pressed="false">
          <span class="theme-option-head">
            <span>${escapeHtml(t.name)}</span>
            <span class="swatch-row" aria-hidden="true">
              ${t.swatches.map(c => `<span class="swatch" style="--sw:${c}"></span>`).join("")}
            </span>
          </span>
          <span class="theme-option-sub">${escapeHtml(t.sub)}</span>
        </button>
      `).join("");

      dialog.innerHTML = `
        <div class="dialog-head">
          <h2 id="settings-dialog-title">Ayarlar</h2>
          <form method="dialog">
            <button type="submit" class="btn btn-ghost" aria-label="Ayarları kapat">Kapat</button>
          </form>
        </div>
        <div class="dialog-body">
          <section class="setting-group" aria-labelledby="lang-heading">
            <h3 id="lang-heading">Öğrenilen Dil</h3>
            <p class="setting-group-desc">İngilizce ve Fransızca ilerlemeniz tamamen ayrı saklanır; dilediğiniz zaman geçiş yapabilirsiniz.</p>
            <div class="lang-grid">
              <button type="button" class="btn lang-option" data-lang-choice="en" aria-pressed="false">İngilizce (A1 → C1 · 36 Adım)</button>
              <button type="button" class="btn lang-option" data-lang-choice="fr" aria-pressed="false">Fransızca (A1 → B1+ · 21 Adım)</button>
            </div>
          </section>
          <section class="setting-group" aria-labelledby="voice-heading">
            <h3 id="voice-heading">Seslendirme Sesi (${escapeHtml(LANG_INFO.name)})</h3>
            <p class="setting-group-desc">Otomatik olarak en doğal ${LANG === "fr" ? "Fransızca (fr-FR)" : "İngilizce (en-US)"} ses seçilir; isterseniz tarayıcınızdaki başka bir sesi seçip test edebilirsiniz.</p>
            <div class="backup-actions">
              <select id="voice-select" class="input" aria-label="Telaffuz sesi seçin" style="flex:1;min-inline-size:12rem"></select>
              <button type="button" class="btn" id="voice-test-btn">Sesi Test Et</button>
            </div>
          </section>
          <section class="setting-group" aria-labelledby="scheme-heading">
            <h3 id="scheme-heading">Işık Modu</h3>
            <p class="setting-group-desc">Tarayıcı ve işletim sistemi tercihinize uyabilir ya da açık/koyu modu sabitleyebilirsiniz.</p>
            <div class="scheme-grid">
              <button type="button" class="btn scheme-option" data-scheme-choice="system" id="scheme-system-btn" aria-pressed="false">${sysLabel()}</button>
              <button type="button" class="btn scheme-option" data-scheme-choice="light" aria-pressed="false">Açık mod</button>
              <button type="button" class="btn scheme-option" data-scheme-choice="dark" aria-pressed="false">Koyu mod</button>
            </div>
          </section>
          <section class="setting-group" aria-labelledby="palette-heading">
            <h3 id="palette-heading">Renk Konsepti</h3>
            <p class="setting-group-desc">Seçtiğiniz renk paleti tüm sayfalarda anında uygulanır ve tarayıcınızda saklanır.</p>
            <div class="theme-grid">${themesHtml}</div>
          </section>
          <section class="setting-group" aria-labelledby="backup-heading">
            <h3 id="backup-heading">İlerleme Yedekleme</h3>
            <p class="setting-group-desc">Tüm adım, gramer, kelime, zayıf kelime ve pratik ilerlemenizi JSON dosyası olarak saklayıp başka bir tarayıcıya aktarabilirsiniz.</p>
            <div class="backup-actions">
              <button type="button" class="btn btn-primary" data-backup-action="export">Yedeği indir (JSON)</button>
              <button type="button" class="btn" data-backup-action="import">Yedek dosyası yükle</button>
            </div>
          </section>
        </div>
        <div class="dialog-foot">
          <form method="dialog">
            <button type="submit" class="btn btn-primary">Tamam</button>
          </form>
        </div>
      `;

      document.body.appendChild(dialog);

      const syncDialogButtons = () => {
        const curTheme = getSavedTheme();
        const curScheme = getSavedScheme();
        for (const b of dialog.querySelectorAll("[data-lang-choice]")) {
          b.setAttribute("aria-pressed", String(b.dataset.langChoice === LANG));
        }
        for (const b of dialog.querySelectorAll("[data-theme-choice]")) {
          b.setAttribute("aria-pressed", String(b.dataset.themeChoice === curTheme));
        }
        for (const b of dialog.querySelectorAll("[data-scheme-choice]")) {
          b.setAttribute("aria-pressed", String(b.dataset.schemeChoice === curScheme));
        }
        const sysBtn = document.getElementById("scheme-system-btn");
        if (sysBtn) sysBtn.textContent = sysLabel();

        const voiceSel = document.getElementById("voice-select");
        if (voiceSel) {
          const voices = getVoicesForLang(LANG);
          const saved = getSelectedVoiceName(LANG);
          const activeBest = pickVoice(LANG);
          if (!voices.length) {
            voiceSel.innerHTML = `<option value="">Tarayıcıda ${LANG === "fr" ? "Fransızca (fr-FR)" : "İngilizce"} ses bulunamadı</option>`;
          } else {
            const autoLabel = activeBest ? `Otomatik en iyi (${activeBest.name})` : "Otomatik en iyi";
            voiceSel.innerHTML =
              `<option value="">${escapeHtml(autoLabel)}</option>` +
              voices
                .map(v => `<option value="${escapeHtml(v.name)}">${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`)
                .join("");
            voiceSel.value = saved && voices.some(v => v.name === saved) ? saved : "";
          }
        }
      };

      window.speechSynthesis?.addEventListener?.("voiceschanged", syncDialogButtons);

      dialog.addEventListener("change", e => {
        if (e.target.id === "voice-select") {
          setSelectedVoiceName(LANG, e.target.value);
        }
      });

      sysDarkMq.addEventListener("change", syncDialogButtons);

      dialog.addEventListener("click", e => {
        const langBtn = e.target.closest("[data-lang-choice]");
        if (langBtn) {
          const nextLang = langBtn.dataset.langChoice;
          if (nextLang !== LANG) setLanguage(nextLang);
          return;
        }
        const themeBtn = e.target.closest("[data-theme-choice]");
        if (themeBtn) {
          applyTheme(themeBtn.dataset.themeChoice);
          syncDialogButtons();
          return;
        }
        const schemeBtn = e.target.closest("[data-scheme-choice]");
        if (schemeBtn) {
          applyColorScheme(schemeBtn.dataset.schemeChoice);
          syncDialogButtons();
          return;
        }
        if (e.target.closest("#voice-test-btn")) {
          const sample =
            LANG === "fr"
              ? "Bonjour, je m'appelle Thomas. Aujourd'hui nous pratiquons le français."
              : "Hello, let's practice natural English pronunciation together.";
          speakText(sample, LANG);
          return;
        }
        const backupBtn = e.target.closest("[data-backup-action]");
        if (backupBtn) {
          if (backupBtn.dataset.backupAction === "export") {
            downloadProgressBackup();
          } else if (backupBtn.dataset.backupAction === "import") {
            document.getElementById("sb-import-file")?.click();
          }
        }
      });

      if (!("closedBy" in HTMLDialogElement.prototype)) {
        dialog.addEventListener("click", event => {
          if (event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const inside =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;
          if (!inside) dialog.close();
        });
      }

      syncDialogButtons();
    }

    document.getElementById("open-settings-btn")?.addEventListener("click", () => {
      syncDialogButtons();
      dialog.showModal();
    });

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const backdrop = document.getElementById("sidebar-backdrop");
    const closeMenu = () => {
      document.body.classList.remove("nav-open");
      menuBtn?.setAttribute("aria-expanded", "false");
    };
    menuBtn?.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    backdrop?.addEventListener("click", closeMenu);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeMenu();
    });
  }

  document.addEventListener("change", event => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (target.classList.contains("step-check")) {
      const sid = Number(target.dataset.stepId);
      if (target.checked) doneSteps.add(sid);
      else doneSteps.delete(sid);
      saveSet(STORAGE_STEPS, doneSteps);
      syncSidebarUI(activeStep);
      document.dispatchEvent(new CustomEvent("sla:statechange", { detail: { type: "step", id: sid } }));
    } else if (target.classList.contains("grammar-check")) {
      const gid = Number(target.dataset.grammarId);
      if (target.checked) doneGrammar.add(gid);
      else doneGrammar.delete(gid);
      saveSet(STORAGE_GRAMMAR, doneGrammar);
      for (const peer of document.querySelectorAll(`.grammar-check[data-grammar-id="${gid}"]`)) {
        if (peer !== target) peer.checked = target.checked;
      }
      syncSidebarUI(activeStep);
      document.dispatchEvent(new CustomEvent("sla:statechange", { detail: { type: "grammar", id: gid } }));
    } else if (target.classList.contains("task-check")) {
      const tid = target.dataset.taskId;
      if (target.checked) doneExercises.add(tid);
      else doneExercises.delete(tid);
      saveSet(STORAGE_EXERCISES, doneExercises);
      document.dispatchEvent(new CustomEvent("sla:statechange", { detail: { type: "exercise", id: tid } }));
    } else if (target.classList.contains("writing-check")) {
      setWritingDone(Number(target.dataset.stepId), target.checked);
    } else if (target.classList.contains("speaking-check")) {
      setSpeakingDone(Number(target.dataset.stepId), target.checked);
    } else if (target.classList.contains("grammar-quiz-check")) {
      setGrammarQuizDone(Number(target.dataset.stepId), target.checked);
    } else if (target.classList.contains("vocab-check")) {
      const word = target.dataset.word;
      if (target.checked) doneVocab.add(word);
      else doneVocab.delete(word);
      saveSet(STORAGE_VOCAB, doneVocab);
      for (const peer of document.querySelectorAll(`.vocab-check[data-word="${CSS.escape(word)}"]`)) {
        if (peer !== target) peer.checked = target.checked;
      }
      syncSidebarUI(activeStep);
      document.dispatchEvent(new CustomEvent("sla:statechange", { detail: { type: "vocab", word } }));
    }
  });
};
