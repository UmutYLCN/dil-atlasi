import "../styles/main.css";
import {
  LANG,
  LANG_INFO,
  VOCAB,
  TOTAL_STEPS,
  STEP_META,
  doneSteps,
  weakVocab,
  vocabByStep,
  getNextStep,
  getBestStreak,
  recordBestStreak,
  addWeakVocab,
  removeWeakVocab,
  passStepExam,
  foldTr,
  fmtNum
} from "../core/state.js";
import { mountShell, syncSidebarUI } from "../core/shell.js";

const params = new URLSearchParams(window.location.search);
let stepNum = parseInt(params.get("s") || "", 10);
if (Number.isNaN(stepNum) || stepNum < 1 || stepNum > TOTAL_STEPS) {
  stepNum = getNextStep();
}

const meta = STEP_META[stepNum];
const stepWords = vocabByStep.get(stepNum) || [];

document.title = `${stepNum}. Adım Sıfır Hata Kelime Sınavı — Dil Atlası`;

mountShell({
  page: "test",
  activeStep: stepNum,
  topbarTitle: `${stepNum}. Adım Sıfır Hata Sınavı (${fmtNum(stepWords.length)} Kelime)`,
  topbarActions: `<a class="btn" href="adim.html?s=${stepNum}">Çalışma odasına dön</a>`
});

const stepSelect = document.getElementById("exam-step-select");
for (let s = 1; s <= TOTAL_STEPS; s++) {
  const wc = vocabByStep.get(s).length;
  const opt = document.createElement("option");
  opt.value = String(s);
  opt.textContent = `${s}. Adım (${wc} kelime)${doneSteps.has(s) ? " ✓" : ""}`;
  if (s === stepNum) opt.selected = true;
  stepSelect.appendChild(opt);
}
stepSelect.addEventListener("change", () => {
  window.location.href = `test.html?s=${stepSelect.value}`;
});

const shuffle = arr => {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const normTr = str =>
  foldTr(str)
    .replace(/[.!?:;,"'()\[\]…–—-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const buildAcceptedAnswers = officialTr => {
  const accepted = new Set();
  const addVariant = raw => {
    const n = normTr(raw);
    if (!n) return;
    accepted.add(n);
    accepted.add(n.replace(/\s+/g, ""));
  };
  addVariant(officialTr);
  addVariant(officialTr.replace(/\([^)]*\)/g, " "));
  for (const p of officialTr.split(/[,;/]/)) {
    addVariant(p);
    addVariant(p.replace(/\([^)]*\)/g, " "));
  }
  return accepted;
};

const isAnswerCorrect = (userInput, officialTr) => {
  const u = normTr(userInput);
  if (!u) return false;
  const accepted = buildAcceptedAnswers(officialTr);
  return accepted.has(u) || accepted.has(u.replace(/\s+/g, ""));
};

const isTargetAnswerCorrect = (userInput, officialTarget) => {
  const u = normTr(userInput);
  if (!u) return false;
  const accepted = new Set();
  const addTarget = raw => {
    const n = normTr(raw);
    if (!n) return;
    accepted.add(n);
    accepted.add(n.replace(/^to\s+/, ""));
    if (LANG === "fr") {
      accepted.add(n.replace(/^(le|la|les|un|une|des)\s+/, ""));
      accepted.add(n.replace(/^l\s+/, ""));
    }
  };
  addTarget(officialTarget);
  const withoutParens = officialTarget.replace(/\([^)]*\)/g, " ");
  addTarget(withoutParens);
  const stripped = withoutParens.replace(/\b(sb\/sth|sth\/sb|sb|sth)\b/gi, " ");
  addTarget(stripped);
  for (const part of withoutParens.split(/[/;]/)) {
    addTarget(part);
    addTarget(part.replace(/\b(sb\/sth|sth\/sb|sb|sth)\b/gi, " "));
  }
  return accepted.has(u) || accepted.has(u.replace(/^to\s+/, ""));
};

document.getElementById("dir-btn-target-tr").textContent = `${LANG_INFO.short} → TR`;
document.getElementById("dir-btn-tr-target").textContent = `TR → ${LANG_INFO.short}`;

let quizMode = "exam"; // "exam" | "review" | "weak"
let quizDir = "en-tr"; // "en-tr" | "tr-en"
let deck = [];
let index = 0;
let attempts = 1;
let mode = "playing";

const headingEl = document.getElementById("exam-heading");
const subtitleEl = document.getElementById("exam-subtitle");
const weakBadgeEl = document.getElementById("weak-count-badge");
const statCurrent = document.getElementById("stat-current");
const statLeft = document.getElementById("stat-left");
const statBest = document.getElementById("stat-best");
const statAttempts = document.getElementById("stat-attempts");
const progBar = document.getElementById("exam-progress");
const cardEl = document.getElementById("exam-card");
const wordBlockEl = cardEl.querySelector(".exam-word-block");
const wordEl = document.getElementById("exam-word");
const speakBtnEl = document.getElementById("exam-speak-btn");
const posEl = document.getElementById("exam-word-pos");
const lvlEl = document.getElementById("exam-word-level");
const formsEl = document.getElementById("exam-word-forms");
const formEl = document.getElementById("exam-form");
const inputLabelEl = document.getElementById("exam-input-label");
const inputEl = document.getElementById("exam-answer-input");
const feedbackEl = document.getElementById("exam-feedback");
const failBox = document.getElementById("exam-fail-box");
const failUserEl = document.getElementById("fail-user-answer");
const failCorrectEl = document.getElementById("fail-correct-answer");
const restartBtn = document.getElementById("exam-restart-btn");
const giveUpBtn = document.getElementById("exam-giveup-btn");
const reviewMissBox = document.getElementById("exam-review-miss-box");
const missUserEl = document.getElementById("miss-user-answer");
const missCorrectEl = document.getElementById("miss-correct-answer");
const continueBtn = document.getElementById("exam-continue-btn");
const emptyWeakBox = document.getElementById("exam-empty-weak-box");
const emptyGoReviewBtn = document.getElementById("empty-go-review-btn");
const emptyGoExamBtn = document.getElementById("empty-go-exam-btn");
const winBox = document.getElementById("exam-win-box");
const winTitle = document.getElementById("win-title");
const winDesc = winBox.querySelector(".exam-fail-desc");
const winNextLink = document.getElementById("win-next-link");
const winReplayBtn = document.getElementById("win-replay-btn");

const getWeakDeck = () => {
  const stepWeak = stepWords.filter(it => weakVocab.has(it.w));
  if (stepWeak.length > 0) return { words: stepWeak, scope: "step" };
  const allWeak = VOCAB.filter(it => weakVocab.has(it.w));
  return { words: allWeak, scope: "all" };
};

const updateModeUI = () => {
  const weakInfo = getWeakDeck();
  weakBadgeEl.textContent = fmtNum(weakInfo.words.length);

  for (const btn of document.querySelectorAll(".quiz-mode-btn")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.quizMode === quizMode));
  }
  for (const btn of document.querySelectorAll(".quiz-dir-btn")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.quizDir === quizDir));
  }

  const dirLabel = quizDir === "en-tr"
    ? `${LANG_INFO.name} → Türkçe`
    : `Türkçe → ${LANG_INFO.name}`;

  if (quizMode === "exam") {
    headingEl.textContent = `${stepNum}. Adım: Sıfır Hata Kelime Sınavı`;
    subtitleEl.textContent = `${meta.title} (${dirLabel}) — Toplam ${fmtNum(stepWords.length)} kelime. Tek yanlışta seri sıfırlanır; tamamını hatasız bitirince adım geçilir.`;
    giveUpBtn.textContent = "Bilmiyorum (Sıfırla)";
  } else if (quizMode === "review") {
    headingEl.textContent = `${stepNum}. Adım: Kelime Tekrar Modu`;
    subtitleEl.textContent = `${meta.title} (${dirLabel}) — Yanlış yapınca sıfırlanmaz; bilemediğin kelime birkaç soru sonra tekrar sorulur ve zayıf listene eklenir.`;
    giveUpBtn.textContent = "Cevabı göster (Tekrar et)";
  } else {
    const scopeTxt = weakInfo.scope === "step"
      ? `${stepNum}. adımda zayıf kalan ${fmtNum(weakInfo.words.length)} kelime`
      : `tüm adımlarda zayıf kalan ${fmtNum(weakInfo.words.length)} kelime`;
    headingEl.textContent = "Zayıf Kelimeler Tekrarı";
    subtitleEl.textContent = `${dirLabel} — Şu an ${scopeTxt} çalışılıyor. Doğru bildiklerin listeden düşer.`;
    giveUpBtn.textContent = "Cevabı göster (Tekrar et)";
  }
};

const updateStats = () => {
  const total = deck.length;
  const best = getBestStreak(stepNum);
  statCurrent.textContent = `${index} / ${total}`;
  statLeft.textContent = String(Math.max(0, total - index));
  statBest.textContent = `${best} / ${stepWords.length}`;
  statAttempts.textContent = String(attempts);
  progBar.max = total || 1;
  progBar.value = index;
};

const showCurrentWord = () => {
  const item = deck[index];
  wordBlockEl.hidden = false;
  if (quizDir === "en-tr") {
    wordEl.textContent = item.w;
    wordEl.setAttribute("lang", LANG);
    speakBtnEl.hidden = false;
    speakBtnEl.dataset.speak = item.w;
    speakBtnEl.dataset.speakLang = LANG;
    speakBtnEl.setAttribute("aria-label", `Telaffuzu dinle: ${item.w}`);
    inputLabelEl.textContent = "Türkçe anlamını yaz ve Enter'a bas";
    inputEl.placeholder = "Türkçe karşılığını yaz...";
    if (item.f) {
      formsEl.textContent = LANG === "fr" ? `Çekim / Biçim: ${item.f}` : `V2 / V3: ${item.f}`;
      formsEl.hidden = false;
    } else {
      formsEl.hidden = true;
    }
  } else {
    wordEl.textContent = item.t;
    wordEl.setAttribute("lang", "tr");
    speakBtnEl.hidden = true;
    inputLabelEl.textContent = `${LANG_INFO.name} karşılığını yaz ve Enter'a bas`;
    inputEl.placeholder = `${LANG_INFO.name} kelime veya kalıbı yaz...`;
    formsEl.hidden = true;
  }
  posEl.textContent = item.p;
  lvlEl.textContent = item.l;
  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();
  updateStats();
};

const startFreshRun = (incrementAttempt = false) => {
  if (incrementAttempt) attempts++;
  updateModeUI();
  cardEl.classList.remove("state-fail", "state-win");
  failBox.hidden = true;
  reviewMissBox.hidden = true;
  emptyWeakBox.hidden = true;
  winBox.hidden = true;
  feedbackEl.textContent = "";
  feedbackEl.className = "exam-feedback";

  const sourceWords = quizMode === "weak" ? getWeakDeck().words : stepWords;

  if (!sourceWords.length) {
    deck = [];
    index = 0;
    mode = "empty";
    wordBlockEl.hidden = true;
    formEl.hidden = true;
    emptyWeakBox.hidden = false;
    updateStats();
    return;
  }

  deck = shuffle(sourceWords);
  index = 0;
  mode = "playing";
  formEl.hidden = false;
  showCurrentWord();
};

const triggerFail = userRaw => {
  const item = deck[index];
  addWeakVocab(item.w);
  updateModeUI();
  mode = "failed";
  cardEl.classList.add("state-fail");
  formEl.hidden = true;
  failBox.hidden = false;
  feedbackEl.textContent = "";
  failUserEl.textContent = userRaw.trim()
    ? `Senin cevabın: "${userRaw.trim()}"`
    : "Cevap boş geçildi.";
  failCorrectEl.textContent = `${item.w} = ${item.t}`;
  updateStats();
  restartBtn.focus();
};

const triggerReviewMiss = userRaw => {
  const item = deck[index];
  addWeakVocab(item.w);
  updateModeUI();
  mode = "missed";
  const insertAt = Math.min(deck.length, index + 4);
  deck.splice(insertAt, 0, item);
  cardEl.classList.add("state-fail");
  formEl.hidden = true;
  reviewMissBox.hidden = false;
  feedbackEl.textContent = "";
  missUserEl.textContent = userRaw.trim()
    ? `Senin cevabın: "${userRaw.trim()}"`
    : "Cevap gösterildi.";
  missCorrectEl.textContent = `${item.w} = ${item.t}`;
  updateStats();
  continueBtn.focus();
};

const triggerWin = () => {
  mode = "won";
  cardEl.classList.add("state-win");
  formEl.hidden = true;
  winBox.hidden = false;
  feedbackEl.textContent = "";

  if (quizMode === "exam") {
    passStepExam(stepNum, syncSidebarUI);
    winTitle.textContent = `${stepNum}. Adımdaki ${deck.length} kelimenin tamamını sıfır hatayla bildin!`;
    winDesc.textContent = "Bu adım başarıyla tamamlandı olarak işaretlendi ve tüm kelimeleri öğrenilenlere eklendi.";
  } else if (quizMode === "weak") {
    winTitle.textContent = "Zayıf kelime turunu tamamladın!";
    winDesc.textContent = "Doğru bildiğin kelimeler zayıf listenden temizlendi. İstersen Sıfır Hata Sınavına geçebilirsin.";
  } else {
    winTitle.textContent = `${stepNum}. Adım tekrar turunu tamamladın!`;
    winDesc.textContent = "Tüm kelimeleri baştan sona tekrar ettin. Hazır hissediyorsan Sıfır Hata Sınavı ile adımı geçebilirsin.";
  }

  if (stepNum < TOTAL_STEPS) {
    winNextLink.href = `adim.html?s=${stepNum + 1}`;
    winNextLink.textContent = `Sonraki adıma geç (${stepNum + 1}. Adım)`;
  } else {
    winNextLink.href = "index.html";
    winNextLink.textContent = `Tüm ${TOTAL_STEPS} adımı tamamladın — Ana sayfaya dön`;
  }
  updateModeUI();
  updateStats();
};

formEl.addEventListener("submit", event => {
  event.preventDefault();
  if (mode !== "playing") return;

  const item = deck[index];
  const raw = inputEl.value;
  const ok = quizDir === "en-tr"
    ? isAnswerCorrect(raw, item.t)
    : isTargetAnswerCorrect(raw, item.w);

  if (ok) {
    if (quizMode !== "exam") {
      removeWeakVocab(item.w);
      updateModeUI();
    }
    index++;
    if (quizMode === "exam") recordBestStreak(stepNum, index);
    feedbackEl.textContent = `Doğru! (${item.w} = ${item.t})`;
    feedbackEl.className = "exam-feedback is-ok";
    if (index >= deck.length) triggerWin();
    else showCurrentWord();
  } else {
    if (quizMode === "exam") triggerFail(raw);
    else triggerReviewMiss(raw);
  }
});

giveUpBtn.addEventListener("click", () => {
  if (mode !== "playing") return;
  if (quizMode === "exam") triggerFail("");
  else triggerReviewMiss("");
});

continueBtn.addEventListener("click", () => {
  if (mode !== "missed") return;
  index++;
  mode = "playing";
  cardEl.classList.remove("state-fail");
  reviewMissBox.hidden = true;
  formEl.hidden = false;
  if (index >= deck.length) triggerWin();
  else showCurrentWord();
});

for (const btn of document.querySelectorAll(".quiz-mode-btn")) {
  btn.addEventListener("click", () => {
    quizMode = btn.dataset.quizMode;
    attempts = 1;
    startFreshRun(false);
  });
}

for (const btn of document.querySelectorAll(".quiz-dir-btn")) {
  btn.addEventListener("click", () => {
    quizDir = btn.dataset.quizDir;
    attempts = 1;
    startFreshRun(false);
  });
}

emptyGoReviewBtn.addEventListener("click", () => {
  quizMode = "review";
  attempts = 1;
  startFreshRun(false);
});

emptyGoExamBtn.addEventListener("click", () => {
  quizMode = "exam";
  attempts = 1;
  startFreshRun(false);
});

restartBtn.addEventListener("click", () => startFreshRun(true));
winReplayBtn.addEventListener("click", () => startFreshRun(true));

startFreshRun(false);
