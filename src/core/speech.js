// Web Speech API Pronunciation (TTS) Engine for Dil Atlası (EN & FR)

let activeButton = null;
let cachedVoices = [];
let delegationBound = false;

const VOICE_STORAGE_PREFIX = "sla-voice-v1-";

const NOVELTY_VOICES = [
  "eddy",
  "flo",
  "grandma",
  "grandpa",
  "reed",
  "rocko",
  "sandy",
  "shelley",
  "jacques",
  "albert",
  "bad news",
  "bahh",
  "bells",
  "boing",
  "bubbles",
  "cellos",
  "good news",
  "jester",
  "organ",
  "superstar",
  "trinoids",
  "whisper",
  "wobble",
  "zarvox"
];

const normLocale = locale => String(locale || "").replace(/_/g, "-").toLowerCase();

const loadVoices = () => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const list = window.speechSynthesis.getVoices() || [];
  if (list.length) cachedVoices = list;
  return cachedVoices;
};

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", loadVoices);
}

export const isSpeechSupported = () =>
  typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

export const getSelectedVoiceName = lang => {
  try {
    return localStorage.getItem(`${VOICE_STORAGE_PREFIX}${lang}`) || "";
  } catch {
    return "";
  }
};

export const setSelectedVoiceName = (lang, voiceName) => {
  try {
    if (!voiceName) localStorage.removeItem(`${VOICE_STORAGE_PREFIX}${lang}`);
    else localStorage.setItem(`${VOICE_STORAGE_PREFIX}${lang}`, voiceName);
  } catch {
    // Ignore
  }
};

export const cleanTextForSpeech = (rawText, lang = "en") => {
  let text = String(rawText || "").trim();
  if (!text) return "";

  // Handle arrow-separated examples:
  // If right side contains IPA (/.../) or Turkish meta-explanation, speak the left side instead.
  if (text.includes("->")) {
    const parts = text.split("->").map(p => p.trim());
    const right = parts[parts.length - 1] || "";
    const isIpaOrMeta = /\/[^/]+\//.test(right) || /\b(hepsi|gibi|duyulur|okunur)\b/i.test(right);
    text = isIpaOrMeta ? parts[0] : right;
  }

  // Strip IPA phonetic transcriptions like /le.z‿a.mi/
  text = text.replace(/\/[^/\s]+\//g, " ");

  // Strip parenthetical grammatical notes like (COD), (COI), (zamir), (eril)
  text = text.replace(/\([^)]*\)/g, " ");

  // Replace dictionary placeholders for natural pronunciation
  if (lang === "en") {
    text = text
      .replace(/\bsb\/sth\b/gi, "someone or something")
      .replace(/\bsth\/sb\b/gi, "something or someone")
      .replace(/\bsb\b/gi, "someone")
      .replace(/\bsth\b/gi, "something");
  }

  return text
    .replace(/\s*\/\s*/g, ", ")
    .replace(/\.{2,}|…/g, ", ")
    .replace(/[·•]+/g, ", ")
    .replace(/\s*,\s*(,\s*)+/g, ", ")
    .replace(/^,\s*|\s*,\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

const scoreVoice = (v, lang) => {
  const name = (v.name || "").toLowerCase();
  const locale = normLocale(v.lang);
  const preferredLocale = lang === "fr" ? "fr-fr" : "en-us";
  let s = 0;

  if (locale === preferredLocale) s += 40;
  else if (lang === "fr" && (locale === "fr-ca" || locale === "fr-be" || locale === "fr-ch")) s += 15;
  else if (lang === "en" && (locale === "en-gb" || locale === "en-au")) s += 20;

  // Strongly prefer neural / natural / cloud / enhanced voices
  if (name.includes("natural") || name.includes("neural") || name.includes("online")) s += 60;
  if (name.includes("google")) s += 55;
  if (name.includes("enhanced") || name.includes("premium") || name.includes("siri")) s += 45;

  // Preferred clear native voices per language
  if (lang === "fr") {
    if (
      name.includes("denise") ||
      name.includes("henri") ||
      name.includes("vivienne") ||
      name.includes("audrey") ||
      name.includes("aurélie") ||
      name.includes("aurelie") ||
      name.includes("thomas") ||
      name.includes("amélie") ||
      name.includes("amelie")
    ) {
      s += 25;
    }
  } else {
    if (
      name.includes("samantha") ||
      name.includes("daniel") ||
      name.includes("ava") ||
      name.includes("allison") ||
      name.includes("aria") ||
      name.includes("jenny")
    ) {
      s += 25;
    }
  }

  // Penalize novelty / robotic macOS voices
  if (NOVELTY_VOICES.some(nv => name.includes(nv))) s -= 50;

  return s;
};

export const getVoicesForLang = lang => {
  const voices = loadVoices();
  const targetPrefix = lang === "fr" ? "fr" : "en";
  return voices
    .filter(v => normLocale(v.lang).startsWith(targetPrefix))
    .slice()
    .sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
};

export const pickVoice = lang => {
  const matching = getVoicesForLang(lang);
  if (!matching.length) return null;

  const savedName = getSelectedVoiceName(lang);
  if (savedName) {
    const exact = matching.find(v => v.name === savedName);
    if (exact) return exact;
  }

  return matching[0];
};

const clearActiveButton = () => {
  if (activeButton) {
    activeButton.classList.remove("is-speaking");
    activeButton.setAttribute("aria-pressed", "false");
    activeButton = null;
  }
};

const runUtterance = (text, lang, triggerBtn) => {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(lang);

  if (voice) {
    utterance.voice = voice;
    // Match exact voice.lang (e.g. fr-FR or fr_FR) so Safari/WebKit never falls back to system Turkish voice
    utterance.lang = voice.lang || (lang === "fr" ? "fr-FR" : "en-US");
  } else {
    utterance.lang = lang === "fr" ? "fr-FR" : "en-US";
  }

  utterance.rate = lang === "fr" ? 0.9 : 0.96;

  if (triggerBtn) {
    activeButton = triggerBtn;
    triggerBtn.classList.add("is-speaking");
    triggerBtn.setAttribute("aria-pressed", "true");
  }

  utterance.onend = clearActiveButton;
  utterance.onerror = clearActiveButton;

  synth.speak(utterance);
};

export const speakText = (rawText, lang = "en", triggerBtn = null) => {
  if (!isSpeechSupported()) return false;
  const text = cleanTextForSpeech(rawText, lang);
  if (!text) return false;

  const synth = window.speechSynthesis;
  const wasSameButton = triggerBtn && activeButton === triggerBtn && synth.speaking;

  synth.cancel();
  clearActiveButton();

  // Clicking the currently speaking button toggles it off
  if (wasSameButton) return true;

  // If voices haven't finished async loading on initial page load, wait briefly once
  if (!loadVoices().length) {
    let spoken = false;
    const fireOnce = () => {
      if (spoken) return;
      spoken = true;
      synth.removeEventListener?.("voiceschanged", fireOnce);
      runUtterance(text, lang, triggerBtn);
    };
    synth.addEventListener?.("voiceschanged", fireOnce);
    setTimeout(fireOnce, 180);
    return true;
  }

  runUtterance(text, lang, triggerBtn);
  return true;
};

const escapeAttr = str =>
  String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const renderSpeakButtonHtml = (text, lang = "en", size = "sm") => {
  const safeText = escapeAttr(text);
  return `<button type="button" class="speak-btn speak-btn-${size}" data-speak="${safeText}" data-speak-lang="${escapeAttr(lang)}" aria-label="Telaffuzu dinle: ${safeText}" aria-pressed="false" title="Sesli dinle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg></button>`;
};

export const bindSpeechDelegation = () => {
  if (delegationBound || typeof document === "undefined") return;
  delegationBound = true;

  document.addEventListener("click", event => {
    const btn = event.target.closest(".speak-btn");
    if (!btn) return;
    // Prevent toggling parent <label> checkbox when inside .word-card
    event.preventDefault();
    event.stopPropagation();
    const text = btn.dataset.speak || "";
    const lang = btn.dataset.speakLang || "en";
    speakText(text, lang, btn);
  });
};
