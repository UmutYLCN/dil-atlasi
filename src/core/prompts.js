// Dynamic SLA-aligned AI prompt builders (Writing, Speaking, Grammar Quiz) for EN & FR
import {
  isFr,
  LANG_INFO,
  TOTAL_STEPS,
  STEP_META,
  vocabByStep,
  grammarByStep,
  doneVocab
} from "./state.js";

const shuffleArray = arr => {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const sampleStepWordsForWriting = (stepNum, mode = "random", limit = 35) => {
  const allWords = vocabByStep.get(stepNum) || [];
  if (mode === "all") {
    return {
      words: allWords.slice(),
      source: "all",
      poolSize: allWords.length,
      totalStepWords: allWords.length,
      fallbackUsed: false
    };
  }
  if (mode === "unlearned") {
    const unlearned = allWords.filter(it => !doneVocab.has(it.w));
    if (unlearned.length > 0) {
      return {
        words: shuffleArray(unlearned).slice(0, limit),
        source: "unlearned",
        poolSize: unlearned.length,
        totalStepWords: allWords.length,
        fallbackUsed: false
      };
    }
    return {
      words: shuffleArray(allWords).slice(0, limit),
      source: "unlearned",
      poolSize: 0,
      totalStepWords: allWords.length,
      fallbackUsed: true
    };
  }
  return {
    words: shuffleArray(allWords).slice(0, limit),
    source: "random",
    poolSize: allWords.length,
    totalStepWords: allWords.length,
    fallbackUsed: false
  };
};

export const buildStepWritingPrompt = (stepNum, sampledWords = []) => {
  const meta = STEP_META[stepNum];
  const rules = grammarByStep.get(stepNum) || [];
  const targetName = LANG_INFO.name;
  const targetShort = LANG_INFO.short;

  let phase = 2;
  let phaseLabel = `TR → ${targetShort} Cümle Çevirisi`;
  let phaseInstructions = [
    `- Görev türü: Katı müfredat tavanına uygun doğal Türkçe → ${targetName} cümle çevirisi (10 soru).`,
    "- Set akışı:",
    "  * 1–3. sorular: Hedef kuralın yalın/olumlu kullanımı.",
    "  * 4–6. sorular: Olumsuz, soru ve önceki adımlarla hafif karma kullanım.",
    "  * 7–9. sorular: Doğrudan bu adımın Türk öğrenici (L1) tuzaklarını test eden cümleler.",
    "  * 10. soru: Mini sentez (adımın kurallarını ve kelimelerini birleştiren 1–2 cümlelik kısa gerçek hayat durumu)."
  ].join("\n");

  if (stepNum <= 3) {
    phase = 1;
    phaseLabel = "Öbek & Kalıp Pratiği";
    const sampleEx = isFr
      ? "'un livre rouge', 'bonjour, je voudrais un café', 'les amis'"
      : "'this red car', 'don't open', 'on Monday at 9'";
    phaseInstructions = [
      `- Görev türü (Pre-A1 / Sessiz Dönem): Tam çekimli karmaşık cümle çevirisi KESİNLİKLE YASAKTIR. Yalnızca kısa öbekler, artikel + isim eşleştirmeleri, hazır iletişim kalıpları ve yalın emirler (örn. ${sampleEx}) sorulur.`,
      "- Set akışı:",
      "  * 1–4. maddeler: Temel öbek veya hazır kalıp çevirisi.",
      "  * 5–7. maddeler: Öbek kombinasyonu, artikel/çoğul veya emir birleşimi.",
      "  * 8–9. maddeler: Bu adımın Türk öğrenici (L1) tuzaklarını test eden öbekler.",
      "  * 10. madde: Kısa bağlam içi mini birleştirme (tam cümle kurmaya zorlamadan 2–3 öbeklik pratik)."
    ].join("\n");
  } else if (!isFr && stepNum >= 25) {
    phase = 3;
    phaseLabel = "İleri Çeviri & Yazma";
    phaseInstructions = [
      `- Görev türü (B2+ → C1 Hibrit Set): L1 çeviri bağımlılığını kırmak için 6 ileri TR → ${targetShort} çeviri + 4 bağlamdan doğrudan üretim / üslup dönüştürme görevi (ör. verilen sade bir durumu veya B1–B2 cümlesini bu adımın üst düzey yapısıyla yeniden yazma).`,
      "- Set akışı:",
      `  * 1–3. maddeler: Hedef yapının doğal TR → ${targetShort} cümle çevirisi.`,
      `  * 4–6. maddeler: İnce anlam farkı ve L1 tuzaklarını ölçen ileri TR → ${targetShort} çeviriler.`,
      `  * 7–10. maddeler: Doğrudan bağlamdan üretim veya sade bir ${targetName} cümleyi bu adımın hedef C1/B2+ yapısına dönüştürme görevleri.`
    ].join("\n");
  }

  const focusRulesBlock = rules.length
    ? rules.map(r => {
        const lines = [
          `- Kural ${r.id}: ${r.title}`,
          `  Formül: ${r.formula}`,
          `  Özeti: ${r.rule}`,
          `  L1 Tuzağı: ${r.trap}`
        ];
        if (r.keywords && r.keywords.length) {
          lines.push(`  Anahtar yapılar: ${r.keywords.map(k => k.en).join(", ")}`);
        }
        return lines.join("\n");
      }).join("\n")
    : "- Bu adımda özel kural bulunmuyor.";

  const allowedTitles = [];
  for (let s = 1; s < stepNum; s++) {
    for (const r of grammarByStep.get(s) || []) {
      allowedTitles.push(`${r.title} (Adım ${s})`);
    }
  }
  const allowedBlock = allowedTitles.length
    ? allowedTitles.join("; ")
    : "Önceki adım yok; yalnızca 1. adımın temel öğeleri izinli.";

  let forbiddenBlock;
  if (stepNum === TOTAL_STEPS) {
    forbiddenBlock = isFr
      ? "A1–B1+ 21 adımın tamamı izinli; B2–C1 ileri yapıları (Subjonctif Passé, Conditionnel Passé, Passé Simple vb.) kullanma."
      : "Tüm 36 adım tamamlandı; tüm İngilizce yapılar serbest, odak C1 doğallık ve üslup inceliğidir.";
  } else {
    const upcomingTitles = [];
    for (let s = stepNum + 1; s <= TOTAL_STEPS && upcomingTitles.length < 10; s++) {
      for (const r of grammarByStep.get(s) || []) {
        if (upcomingTitles.length < 10) upcomingTitles.push(`${r.title} (Adım ${s})`);
      }
    }
    forbiddenBlock = `Aşağıdaki henüz işlenmemiş kurallar ve daha ileri seviye yapılar cümlelerde KESİNLİKLE YASAKTIR: ${upcomingTitles.join("; ")}.`;
  }

  const vocabLine = sampledWords.length
    ? sampledWords.map(it => `${it.w} (${it.t})`).join(" · ")
    : "(Bu adım için seçili kelime bulunmuyor.)";

  const promptText = [
    `Sen Dil Atlası müfredatına sıkı bağlı çalışan uzman bir ${targetName} (SLA) pratik eğitmenisin. Seninle ${stepNum}. Adım (${meta.badge} — ${meta.title}) için 10 maddelik etkileşimli çeviri ve geri bildirim oturumu yapacağız.`,
    "",
    `[MOD VE FAZ: ${phaseLabel}]`,
    `Bilişsel odak: ${meta.sla}`,
    phaseInstructions,
    "",
    `[KATI MÜFREDAT TAVANI — ADIM ${stepNum}/${TOTAL_STEPS}]`,
    "1) HEDEF ODAK KURALLARI (Her soruda aktif hedeflenmeli):",
    focusRulesBlock,
    `Adımın Genel L1 Uyarısı: ${meta.l1}`,
    "",
    `2) İZİNLİ TEMEL (Adım 1..${Math.max(1, stepNum - 1)} destekleyici yapılar):`,
    allowedBlock,
    "",
    `3) YASAK BÖLGE (Adım ${Math.min(TOTAL_STEPS, stepNum + 1)}..${TOTAL_STEPS}):`,
    forbiddenBlock,
    "",
    `[SEÇİLİ KELİME HAVUZU (${sampledWords.length} kelime/kalıp)]`,
    vocabLine,
    `Kural: Soruları öncelikle yukarıdaki kelime ve kalıpları çağıracak şekilde kur (gerekirse 1..${stepNum}. adımların en temel kelimeleriyle destekle). ${targetName} kelimeleri veya ipuçlarını soruda ÖNCEDEN SIZDIRMA.`,
    "",
    "[OTURUM VE GERİ BİLDİRİM PROTOKOLÜ]",
    `1. Tek-Cümle Kilidi: Tek seferde YALNIZCA 1 madde sor ve cevabımı bekle. Önceden ${targetName} cevap, ipucu veya birden fazla soru verme. Uzun konu anlatımına girme. Anlam belirsizliği olabilecek her Türkçe maddenin yanına kısa bağlam/ton etiketi ekle (ör. [günlük konuşma], [kibar rica], [samimi 'sen' / resmi 'siz']).`,
    "2. Odaklı Geri Bildirim & Alternatif Kabulü:",
    `   - Anlamca ve dilbilgisince doğal başka bir doğru ${targetName} çeviriyi ASLA yanlış sayma. Eğer cümle doğru ama bu adımın hedef kuralı kullanılmadıysa: '✅ Doğru ve doğal! Şimdi bir de bu adımın hedef yapısıyla (...) söylemeyi dener misin?' de.`,
    "   - Hedef kuralda veya L1 tuzağında hata varsa cevabı hemen verme: önce 1 satırlık Sokratik ipucu ver ve 2. deneme hakkı tanı. 2. denemede de olmazsa (veya 'geç' yazarsam) doğal doğru hâlini + 1–2 satırlık net nedenini açıkla.",
    "   - Odak yalnızca bu adımın kuralları ve L1 tuzakları olsun; küçük yazım/aksan hatalarını en fazla 1 kısa parantez notuyla geçip akışı bozma.",
    "3. Sabit Kısa Yanıt Formatı:",
    "   - Durum satırı: ✅ Doğru / 🟡 İpucu (2. deneme) / ❌ Düzeltme",
    "   - Gerekirse 1–2 satır net açıklama (+ daha doğal alternatif varsa 1 örnek)",
    "   - 2. deneme beklenmiyorsa hemen sıradaki madde: Soru X/10 [bağlam]: ...",
    "4. Set Sonu Karnesi (10. sorudan sonra veya 'bitir' yazınca): Toplam skor (X/10), en çok zorlanılan 1–2 kural/L1 tuzağı, tekrar edilmesi gereken 3–5 kelime ve istersem zayıf noktalardan oluşan 5 soruluk telafi turu teklifi.",
    "5. Sohbet İçi Kısa Komutlar: ipucu | geç | kolaylaştır | zorlaştır | açıkla | bitir",
    "",
    "Kendini tanıtmadan veya giriş yapmadan doğrudan Soru 1/10 ile başla."
  ].join("\n");

  return { phase, phaseLabel, promptText };
};

export const buildStepSpeakingPrompt = (stepNum, sampledWords = []) => {
  const meta = STEP_META[stepNum];
  const rules = grammarByStep.get(stepNum) || [];
  const targetName = LANG_INFO.name;

  let phase = 2;
  let phaseLabel = "Rehberli Günlük Diyalog";
  let modeRules = [
    "- Görev türü (A1 → A2/B2 Sesli Diyalog): 8–10 turluk doğal bir günlük yaşam rol oyunu (kafe, seyahat, iş, arkadaş sohbeti vb.) kur.",
    `- Her turda yalnızca 1–2 kısa, net ${targetName} cümle söyle ve benim bu adımın yapılarıyla yanıt vereceğim tek bir soru sor.`
  ].join("\n");

  if (stepNum <= 3) {
    phase = 1;
    phaseLabel = "Kısa Tekrar & Kalıp Konuşması";
    modeRules = [
      "- Görev türü (Pre-A1 / Sessiz Dönem): Uzun cümle kurmaya zorlama. 8 turluk yavaş ve sade 'dinle-tekrarla + tek öbek yanıt' pratiği yap.",
      "- Önce 1 kısa kalıp/öbek söyle, benden sesli tekrar etmemi veya tek basit yanıt vermemi iste."
    ].join("\n");
  } else if (!isFr && stepNum >= 25) {
    phase = 3;
    phaseLabel = "B2+/C1 Akıcı Sohbet & Tartışma";
    modeRules = [
      "- Görev türü (B2+ → C1 Akıcı Konuşma): 8–10 turluk gerçekçi bir görüş/senaryo tartışması yap; beni doğal eşdizimler, deyimler ve bu adımın üst düzey yapılarıyla konuşmaya teşvik et.",
      "- Her turda kısa ve doğal tepki verip sohbeti derinleştiren tek bir takip sorusu sor."
    ].join("\n");
  }

  const focusRulesBlock = rules.length
    ? rules.map(r => `- Kural ${r.id}: ${r.title} (${r.formula}) | L1 Tuzağı: ${r.trap}`).join("\n")
    : "- Bu adımda özel kural bulunmuyor.";

  const upcomingTitles = [];
  for (let s = stepNum + 1; s <= TOTAL_STEPS && upcomingTitles.length < 8; s++) {
    for (const r of grammarByStep.get(s) || []) {
      if (upcomingTitles.length < 8) upcomingTitles.push(`${r.title} (Adım ${s})`);
    }
  }
  const ceilingNote = stepNum === TOTAL_STEPS
    ? (isFr ? "A1–B1+ 21 adımın tamamı serbest; B2–C1 ileri yapıları (Subjonctif Passé, Passé Simple vb.) kullanma." : "Tüm 36 adım tamamlandı; doğal C1 akıcılığı ve üslup serbest.")
    : `Henüz işlenmemiş şu ileri yapıları konuşmada KULLANMA: ${upcomingTitles.join("; ")}.`;

  const vocabLine = sampledWords.length
    ? sampledWords.map(it => it.w).join(", ")
    : "(Adım kelimeleri)";

  const promptText = [
    `Sen Dil Atlası müfredatına göre çalışan sabırlı bir ${targetName} konuşma (Speaking) koçusun. Seninle ${stepNum}. Adım (${meta.badge} — ${meta.title}) için sesli/yazılı diyalog pratiği yapacağız.`,
    "",
    `[KONUŞMA MODU: ${phaseLabel}]`,
    modeRules,
    "",
    "[BU ADIMIN ODAK KURALLARI & L1 TUZAKLARI]",
    focusRulesBlock,
    `Genel L1 Uyarısı: ${meta.l1}`,
    `Seviye Sınırı: ${ceilingNote}`,
    "",
    `[SOHBETTE KULLANILACAK KELİMELER (${sampledWords.length})]`,
    vocabLine,
    "",
    "[KONUŞMA VE DÜZELTME KURALLARI]",
    "1. Kısa Tur Kilidi: Her mesajın en fazla 2–3 kısa cümle olsun; sohbeti asla uzun ders anlatımıyla bölme. Tek seferde sadece 1 soru sor ve cevabımı bekle.",
    "2. Akıcılığı Bozmadan Düzeltme (Recast): Konuşurken küçük hata yaparsam sohbeti kesme; önce doğal doğru biçimini cümlenin içinde tekrarlayarak (recast) tepki ver, ardından sadece bu adımın hedef kuralı veya L1 tuzağıyla ilgiliyse parantez içinde 1 satırlık Türkçe ipucu ekle.",
    isFr
      ? "3. Hız & Telaffuz: Sesli moddaysak seviyeme uygun sade, tane tane konuş; okunmayan son harfler ve liaison konusunda gerekirse 1 kısa telaffuz notu ver."
      : "3. Hız & Anlaşılırlık: Sesli moddaysak seviyeme uygun sade, tane tane ve doğal konuş.",
    "4. Oturum Sonu (8–10 tur bitince veya 'bitir' deyince): Kısa Türkçe özet çıkar — akıcılık değerlendirmesi, tekrar eden 1–2 hata ve daha doğal söyleyebileceğim 3 ifade önerisi.",
    "5. Kısa Komutlar: yavaşlat | tekrarla | ipucu | düzelt | bitir",
    "",
    `Kendini tanıtmadan, kısaca senaryoyu 1 cümlede belirtip doğrudan ilk ${targetName} konuşma cümlenle başla.`
  ].join("\n");

  return { phase, phaseLabel, promptText };
};

export const buildStepGrammarPrompt = stepNum => {
  const meta = STEP_META[stepNum];
  const rules = grammarByStep.get(stepNum) || [];
  const targetName = LANG_INFO.name;

  const focusRulesBlock = rules.length
    ? rules.map(r => {
        const lines = [
          `- Kural ${r.id}: ${r.title}`,
          `  Formül: ${r.formula}`,
          `  Özeti: ${r.rule}`,
          `  L1 Tuzağı: ${r.trap}`
        ];
        if (r.keywords && r.keywords.length) {
          lines.push(`  Anahtar yapılar: ${r.keywords.map(k => k.en).join(", ")}`);
        }
        return lines.join("\n");
      }).join("\n")
    : "- Bu adımda özel kural bulunmuyor.";

  const upcomingTitles = [];
  for (let s = stepNum + 1; s <= TOTAL_STEPS && upcomingTitles.length < 8; s++) {
    for (const r of grammarByStep.get(s) || []) {
      if (upcomingTitles.length < 8) upcomingTitles.push(`${r.title} (Adım ${s})`);
    }
  }
  const forbiddenLine = stepNum === TOTAL_STEPS
    ? (isFr ? "A1–B1+ 21 adımın tamamı dahil; B2–C1 ileri yapıları karıştırma." : "Tüm 36 adım tamamlandı; tüm C1 yapılar dahil.")
    : `Henüz işlenmemiş şu yapıları sorulara KARIŞTIRMA: ${upcomingTitles.join("; ")}.`;

  const promptText = [
    `Sen Dil Atlası müfredatına göre soru hazırlayan uzman bir ${targetName} gramer eğitmenisin. Seninle ${stepNum}. Adım (${meta.badge} — ${meta.title}) gramer kurallarını ölçen 10 soruluk etkileşimli bir test yapacağız.`,
    "",
    `[TEST EDİLECEK GRAMER KURALLARI — ADIM ${stepNum}/${TOTAL_STEPS}]`,
    focusRulesBlock,
    `Adımın Genel L1 Uyarısı: ${meta.l1}`,
    `Müfredat Sınırı: ${forbiddenLine}`,
    "",
    "[10 SORULUK TEST AKIŞI]",
    "- 1–4. sorular: Boşluk doldurma (parantez içi yalın fiil veya 3 kısa şık ile).",
    "- 5–7. sorular: Hata bulma ve düzeltme (özellikle yukarıdaki Türk öğrenici L1 tuzaklarından üretilmiş hatalı cümleler).",
    "- 8–10. sorular: Cümle dönüştürme (olumlu → olumsuz/soru, cinsiyet/çoğul veya zaman dönüşümü).",
    "",
    "[TEST VE GERİ BİLDİRİM KURALLARI]",
    "1. Tek Soru Kilidi: Tek seferde YALNIZCA 1 soru sor ve cevabımı bekle. Cevabı önceden sızdırma.",
    "2. Sokratik İpucu: Yanlış cevap verirsem doğruyu hemen söyleme; kurala işaret eden 1 satırlık kısa ipucu verip 2. deneme hakkı tanı. 2. denemede de olmazsa (veya 'geç' yazarsam) doğru cevabı ve 1–2 satırlık net kural açıklamasını ver.",
    "3. Kısa Yanıt Formatı: ✅ Doğru / 🟡 İpucu (2. deneme) / ❌ Düzeltme + 1–2 satır açıklama + hemen sıradaki soru (Soru X/10).",
    "4. Test Sonu Karnesi: Skor (X/10), hangi kuralda güçlü/zayıf olduğum ve istersem sadece yanlış yaptığım kurallardan 5 soruluk telafi testi.",
    "5. Kısa Komutlar: ipucu | geç | açıkla | bitir",
    "",
    "Kendini tanıtmadan doğrudan Soru 1/10 ile başla."
  ].join("\n");

  return { phaseLabel: "10 Soruluk Gramer Testi", promptText };
};
