// Shared reactive state, multi-language storage isolation, and backup/restore for Dil Atlası
import { EN_GRAMMAR_DB } from "../data/en/grammar.js";
import { EN_VOCAB_DB } from "../data/en/vocab.js";
import { EN_STEP_EXERCISES } from "../data/en/exercises.js";
import { FR_GRAMMAR_DB } from "../data/fr/grammar.js";
import { FR_VOCAB_DB } from "../data/fr/vocab.js";
import { FR_STEP_EXERCISES } from "../data/fr/exercises.js";
import {
  LANG_META,
  EN_PHASES,
  FR_PHASES,
  EN_STEP_META,
  FR_STEP_META,
  EN_RESOURCES,
  FR_RESOURCES,
  THEMES
} from "../data/languages.js";

const STORAGE_LANG = "sla-lang-v1";
const STORAGE_THEME = "sla-theme-v1";
const STORAGE_SCHEME = "sla-scheme-v1";

const getSavedLang = () => {
  try {
    return localStorage.getItem(STORAGE_LANG) === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
};

export const LANG = getSavedLang();
export const isFr = LANG === "fr";
export const LANG_INFO = LANG_META[LANG];

export const setLanguage = nextLang => {
  const code = nextLang === "fr" ? "fr" : "en";
  try {
    localStorage.setItem(STORAGE_LANG, code);
  } catch {
    // Ignore
  }
  window.location.reload();
};

export const VOCAB = isFr ? FR_VOCAB_DB : EN_VOCAB_DB;
export const GRAMMAR = isFr ? FR_GRAMMAR_DB : EN_GRAMMAR_DB;
export const STEP_EXERCISES = isFr ? FR_STEP_EXERCISES : EN_STEP_EXERCISES;
export const PHASES = isFr ? FR_PHASES : EN_PHASES;
export const STEP_META = isFr ? FR_STEP_META : EN_STEP_META;
export const RESOURCES = isFr ? FR_RESOURCES : EN_RESOURCES;
export const TOTAL_STEPS = isFr ? 21 : 36;
export { THEMES };

export const getResourcesForLevel = level => RESOURCES.filter(r => r.levels.includes(level));

export const STORAGE_STEPS = isFr ? "sla-fr-steps-13" : "sla-v3-steps-36";
export const STORAGE_GRAMMAR = isFr ? "sla-fr-grammar" : "sla-v2-grammar";
export const STORAGE_VOCAB = isFr ? "sla-fr-vocab" : "sla-v2-vocab";
export const STORAGE_EXERCISES = isFr ? "sla-fr-exercises" : "sla-v1-exercises";
export const STORAGE_WRITING = isFr ? "sla-fr-writing" : "sla-v1-writing";
export const STORAGE_SPEAKING = isFr ? "sla-fr-speaking" : "sla-v1-speaking";
export const STORAGE_GRAMMAR_QUIZ = isFr ? "sla-fr-grammar-quiz" : "sla-v1-grammar-quiz";
export const STORAGE_WEAK_VOCAB = isFr ? "sla-fr-weak-vocab" : "sla-v1-weak-vocab";
export const STORAGE_STREAKS = isFr ? "sla-fr-best-streaks" : "sla-v1-best-streaks";

export const getSavedTheme = () => {
  try {
    return localStorage.getItem(STORAGE_THEME) || "cobalt";
  } catch {
    return "cobalt";
  }
};

export const getSavedScheme = () => {
  try {
    return localStorage.getItem(STORAGE_SCHEME) || "system";
  } catch {
    return "system";
  }
};

export const applyTheme = themeId => {
  const valid = THEMES.some(t => t.id === themeId) ? themeId : "cobalt";
  if (typeof document !== "undefined") {
    if (valid === "cobalt") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", valid);
  }
  try {
    localStorage.setItem(STORAGE_THEME, valid);
  } catch {
    // Ignore
  }
};

export const applyColorScheme = scheme => {
  const valid = scheme === "light" || scheme === "dark" ? scheme : "system";
  if (typeof document !== "undefined") {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (valid === "light" || valid === "dark") {
      document.documentElement.setAttribute("data-scheme", valid);
      if (meta) meta.setAttribute("content", valid);
    } else {
      document.documentElement.removeAttribute("data-scheme");
      if (meta) meta.setAttribute("content", "light dark");
    }
  }
  try {
    if (valid === "light" || valid === "dark") localStorage.setItem(STORAGE_SCHEME, valid);
    else localStorage.removeItem(STORAGE_SCHEME);
  } catch {
    // Ignore
  }
};

applyTheme(getSavedTheme());
applyColorScheme(getSavedScheme());

export const loadSet = key => {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set();
  }
};

export const saveSet = (key, setObj) => {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
  } catch {
    // Ignore private mode quota errors
  }
};

export const doneSteps = loadSet(STORAGE_STEPS);
export const doneGrammar = loadSet(STORAGE_GRAMMAR);
export const doneVocab = loadSet(STORAGE_VOCAB);
export const doneExercises = loadSet(STORAGE_EXERCISES);
export const doneWriting = loadSet(STORAGE_WRITING);
export const doneSpeaking = loadSet(STORAGE_SPEAKING);
export const doneGrammarQuiz = loadSet(STORAGE_GRAMMAR_QUIZ);
export const weakVocab = loadSet(STORAGE_WEAK_VOCAB);

let bestStreaks = {};
try {
  bestStreaks = JSON.parse(localStorage.getItem(STORAGE_STREAKS) || "{}");
} catch {
  bestStreaks = {};
}

const emitStateChange = detail => {
  if (typeof document !== "undefined" && typeof CustomEvent !== "undefined") {
    document.dispatchEvent(new CustomEvent("sla:statechange", { detail }));
  }
};

export const saveVocab = () => saveSet(STORAGE_VOCAB, doneVocab);

export const setWritingDone = (stepNum, isDone) => {
  const sid = Number(stepNum);
  if (isDone) doneWriting.add(sid);
  else doneWriting.delete(sid);
  saveSet(STORAGE_WRITING, doneWriting);
  emitStateChange({ type: "writing", id: sid });
};

export const setSpeakingDone = (stepNum, isDone) => {
  const sid = Number(stepNum);
  if (isDone) doneSpeaking.add(sid);
  else doneSpeaking.delete(sid);
  saveSet(STORAGE_SPEAKING, doneSpeaking);
  emitStateChange({ type: "speaking", id: sid });
};

export const setGrammarQuizDone = (stepNum, isDone) => {
  const sid = Number(stepNum);
  if (isDone) doneGrammarQuiz.add(sid);
  else doneGrammarQuiz.delete(sid);
  saveSet(STORAGE_GRAMMAR_QUIZ, doneGrammarQuiz);
  emitStateChange({ type: "grammar-quiz", id: sid });
};

export const addWeakVocab = word => {
  if (!word) return;
  weakVocab.add(word);
  saveSet(STORAGE_WEAK_VOCAB, weakVocab);
  emitStateChange({ type: "weak-vocab", word });
};

export const removeWeakVocab = word => {
  if (!word || !weakVocab.has(word)) return;
  weakVocab.delete(word);
  saveSet(STORAGE_WEAK_VOCAB, weakVocab);
  emitStateChange({ type: "weak-vocab", word });
};

export const getBestStreak = stepNum => Number(bestStreaks[String(stepNum)] || 0);
export const recordBestStreak = (stepNum, val) => {
  const key = String(stepNum);
  if (val > (bestStreaks[key] || 0)) {
    bestStreaks[key] = val;
    try {
      localStorage.setItem(STORAGE_STREAKS, JSON.stringify(bestStreaks));
    } catch {
      // Ignore
    }
  }
  return bestStreaks[key] || 0;
};

export const clearAllProgress = () => {
  doneSteps.clear();
  doneGrammar.clear();
  doneVocab.clear();
  doneExercises.clear();
  doneWriting.clear();
  doneSpeaking.clear();
  doneGrammarQuiz.clear();
  weakVocab.clear();
  bestStreaks = {};
  saveSet(STORAGE_STEPS, doneSteps);
  saveSet(STORAGE_GRAMMAR, doneGrammar);
  saveSet(STORAGE_VOCAB, doneVocab);
  saveSet(STORAGE_EXERCISES, doneExercises);
  saveSet(STORAGE_WRITING, doneWriting);
  saveSet(STORAGE_SPEAKING, doneSpeaking);
  saveSet(STORAGE_GRAMMAR_QUIZ, doneGrammarQuiz);
  saveSet(STORAGE_WEAK_VOCAB, weakVocab);
  try {
    localStorage.removeItem(STORAGE_STREAKS);
  } catch {
    // Ignore
  }
};

export const exportProgressData = () => ({
  app: "dil-atlasi",
  lang: LANG,
  version: 1,
  exportedAt: new Date().toISOString(),
  data: {
    steps: Array.from(doneSteps),
    grammar: Array.from(doneGrammar),
    vocab: Array.from(doneVocab),
    exercises: Array.from(doneExercises),
    writing: Array.from(doneWriting),
    speaking: Array.from(doneSpeaking),
    grammarQuiz: Array.from(doneGrammarQuiz),
    weakVocab: Array.from(weakVocab),
    bestStreaks: { ...bestStreaks },
    theme: getSavedTheme(),
    scheme: getSavedScheme()
  }
});

export const downloadProgressBackup = () => {
  const payload = exportProgressData();
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const a = document.createElement("a");
  a.href = url;
  a.download = `dil-atlasi-${LANG}-yedek-${dateStamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return payload;
};

export const importProgressData = rawText => {
  let parsed;
  try {
    parsed = typeof rawText === "string" ? JSON.parse(rawText) : rawText;
  } catch {
    return { ok: false, error: "Geçersiz JSON dosyası." };
  }
  if (!parsed || parsed.app !== "dil-atlasi" || !parsed.data || typeof parsed.data !== "object") {
    return { ok: false, error: "Bu dosya geçerli bir Dil Atlası yedek dosyası değil." };
  }
  const d = parsed.data;
  const toNumSet = arr => new Set((Array.isArray(arr) ? arr : []).map(Number).filter(n => !Number.isNaN(n)));
  const toStrSet = arr => new Set((Array.isArray(arr) ? arr : []).map(String).filter(Boolean));

  doneSteps.clear();
  toNumSet(d.steps).forEach(v => doneSteps.add(v));
  doneGrammar.clear();
  toNumSet(d.grammar).forEach(v => doneGrammar.add(v));
  doneVocab.clear();
  toStrSet(d.vocab).forEach(v => doneVocab.add(v));
  doneExercises.clear();
  toStrSet(d.exercises).forEach(v => doneExercises.add(v));
  doneWriting.clear();
  toNumSet(d.writing).forEach(v => doneWriting.add(v));
  doneSpeaking.clear();
  toNumSet(d.speaking).forEach(v => doneSpeaking.add(v));
  doneGrammarQuiz.clear();
  toNumSet(d.grammarQuiz).forEach(v => doneGrammarQuiz.add(v));
  weakVocab.clear();
  toStrSet(d.weakVocab).forEach(v => weakVocab.add(v));

  bestStreaks = d.bestStreaks && typeof d.bestStreaks === "object" ? { ...d.bestStreaks } : {};

  saveSet(STORAGE_STEPS, doneSteps);
  saveSet(STORAGE_GRAMMAR, doneGrammar);
  saveSet(STORAGE_VOCAB, doneVocab);
  saveSet(STORAGE_EXERCISES, doneExercises);
  saveSet(STORAGE_WRITING, doneWriting);
  saveSet(STORAGE_SPEAKING, doneSpeaking);
  saveSet(STORAGE_GRAMMAR_QUIZ, doneGrammarQuiz);
  saveSet(STORAGE_WEAK_VOCAB, weakVocab);
  try {
    localStorage.setItem(STORAGE_STREAKS, JSON.stringify(bestStreaks));
  } catch {
    // Ignore
  }
  if (typeof d.theme === "string") applyTheme(d.theme);
  if (typeof d.scheme === "string") applyColorScheme(d.scheme);

  return {
    ok: true,
    summary: {
      steps: doneSteps.size,
      grammar: doneGrammar.size,
      vocab: doneVocab.size,
      exercises: doneExercises.size
    }
  };
};

export const foldTr = str =>
  String(str || "")
    .toLocaleLowerCase("tr")
    .replace(/[ç]/g, "c")
    .replace(/[ğ]/g, "g")
    .replace(/[ıİi̇îï]/g, "i")
    .replace(/[öô]/g, "o")
    .replace(/[ş]/g, "s")
    .replace(/[üùû]/g, "u")
    .replace(/[àâä]/g, "a")
    .replace(/[éèêë]/g, "e")
    .replace(/[ÿ]/g, "y")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae");

export const vocabByStep = new Map();
export const grammarByStep = new Map();
for (let s = 1; s <= TOTAL_STEPS; s++) {
  vocabByStep.set(s, []);
  grammarByStep.set(s, []);
}

VOCAB.forEach((item, idx) => {
  item._idx = idx;
  item._search = foldTr(`${item.w} ${item.t} ${item.f || ""}`);
  vocabByStep.get(item.s)?.push(item);
});
GRAMMAR.forEach(rule => {
  grammarByStep.get(rule.step)?.push(rule);
});

export const fmtNum = n => n.toLocaleString("tr-TR");
export const escapeHtml = str =>
  String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const getUnlockedStep = () => {
  for (let s = 1; s <= TOTAL_STEPS; s++) {
    if (!doneSteps.has(s)) return s;
  }
  return TOTAL_STEPS;
};

export const isStepUnlocked = stepNum => stepNum >= 1 && stepNum <= TOTAL_STEPS;
export const getNextStep = () => getUnlockedStep();

export const passStepExam = (stepNum, syncCallback = null) => {
  doneSteps.add(stepNum);
  saveSet(STORAGE_STEPS, doneSteps);
  const words = vocabByStep.get(stepNum) || [];
  for (const item of words) {
    doneVocab.add(item.w);
  }
  saveSet(STORAGE_VOCAB, doneVocab);
  recordBestStreak(stepNum, words.length);
  if (typeof syncCallback === "function") syncCallback(stepNum);
};
