// Eksiksiz A0 -> C1 İngilizce Gramer Kural Bankası (73 Kural + Anahtar Kelimeler - 36 SLA Adımı)
export const EN_GRAMMAR_DB = [
  {
    "id": 1,
    "step": 1,
    "level": "Pre-A1",
    "title": "Özne Zamirleri (Subject Pronouns)",
    "formula": "I · you · he · she · it · we · they",
    "rule": "İngilizcede cümle öznesiz kurulamaz (Türkçedeki gibi gizli özne yoktur). Tekil cansız varlıklar ve cinsiyeti bilinmeyen hayvanlar için 'it', çoğul her şey (insan, hayvan, eşya) için 'they' kullanılır.",
    "examples": [
      {
        "en": "I tired. -> I am tired.",
        "tr": "Ben yorgunum. ('I' her zaman büyük harfle yazılır.)"
      },
      {
        "en": "Where is the book? It is here.",
        "tr": "Kitap nerede? O burada."
      }
    ],
    "trap": "Türkçede 'Yağmur yağıyor' cümlesinde özne yoktur; İngilizcede boş özne 'It' zorunludur: 'It is raining'.",
    "sla": "Sözcüksel temel",
    "keywords": [
      {
        "en": "I",
        "tr": "ben"
      },
      {
        "en": "you",
        "tr": "sen / siz"
      },
      {
        "en": "he",
        "tr": "o (erkek)"
      },
      {
        "en": "she",
        "tr": "o (kadın)"
      },
      {
        "en": "it",
        "tr": "o (cansız/hayvan)"
      },
      {
        "en": "we",
        "tr": "biz"
      },
      {
        "en": "they",
        "tr": "onlar"
      }
    ]
  },
  {
    "id": 2,
    "step": 1,
    "level": "Pre-A1",
    "title": "İşaret Zamirleri ve Sıfatları (this / that / these / those)",
    "formula": "Yakın tekil: this · Uzak tekil: that | Yakın çoğul: these · Uzak çoğul: those",
    "rule": "Yakındaki tek bir nesne/kişi için 'this', uzaktaki için 'that'; yakındaki çoğullar için 'these', uzaktaki çoğullar için 'those' kullanılır. Hem tek başına zamir ('This is good') hem ismin önünde sıfat ('this book') olabilir.",
    "examples": [
      {
        "en": "This coffee is hot, but that tea is cold.",
        "tr": "Bu kahve sıcak ama şu çay soğuk."
      },
      {
        "en": "These bags are heavy.",
        "tr": "Bu çantalar ağır."
      }
    ],
    "trap": "Türkçede 'bu kitaplar' derken 'bu' çoğullanmaz; İngilizcede isim çoğulsa işaret kelimesi de çoğullanmak zorundadır ('these books', asla 'this books' değil!).",
    "sla": "Sözcüksel işaretleme",
    "keywords": [
      {
        "en": "this",
        "tr": "bu (yakın tekil)"
      },
      {
        "en": "that",
        "tr": "şu / o (uzak tekil)"
      },
      {
        "en": "these",
        "tr": "bunlar (yakın çoğul)"
      },
      {
        "en": "those",
        "tr": "şunlar (uzak çoğul)"
      },
      {
        "en": "here",
        "tr": "burada"
      },
      {
        "en": "there",
        "tr": "orada"
      }
    ]
  },
  {
    "id": 3,
    "step": 1,
    "level": "Pre-A1",
    "title": "Yalın Sıfat + İsim Dizilimi (Adjective + Noun Order)",
    "formula": "Sıfat + İsim (cold water, big house)",
    "rule": "Sıfatlar niteledikleri ismin daima ÖNÜNE gelir ve tekil/çoğul durumuna göre asla ek almazlar (çoğul isimle bile sıfat yalın kalır).",
    "examples": [
      {
        "en": "red cars / easy questions",
        "tr": "kırmızı arabalar / kolay sorular"
      }
    ],
    "trap": "Sıfata çoğul '-s' eki takmayın ('reds cars' yanlış -> 'red cars' doğru).",
    "sla": "Çekimsiz anlam kurma",
    "keywords": [
      {
        "en": "good",
        "tr": "iyi"
      },
      {
        "en": "bad",
        "tr": "kötü"
      },
      {
        "en": "big",
        "tr": "büyük"
      },
      {
        "en": "small",
        "tr": "küçük"
      },
      {
        "en": "hot",
        "tr": "sıcak"
      },
      {
        "en": "cold",
        "tr": "soğuk"
      },
      {
        "en": "new",
        "tr": "yeni"
      },
      {
        "en": "old",
        "tr": "eski / yaşlı"
      },
      {
        "en": "easy",
        "tr": "kolay"
      },
      {
        "en": "hard",
        "tr": "zor"
      }
    ]
  },
  {
    "id": 4,
    "step": 2,
    "level": "Pre-A1",
    "title": "Formülsel İletişim Kalıpları ve Sözcüksel Zaman Zarfları",
    "formula": "Zaman Zarfı + Cümle / Cümle + Zaman Zarfı (today, yesterday, tomorrow, now)",
    "rule": "Başlangıçta hazır iletişim blokları (chunks) parçalanmadan tek kelime gibi kullanılır. Zaman zarfları genellikle cümlenin en sonunda (veya vurgulamak için en başında) yer alır.",
    "examples": [
      {
        "en": "Excuse me, how much is this?",
        "tr": "Affedersiniz, bu ne kadar?"
      },
      {
        "en": "I have a meeting tomorrow morning.",
        "tr": "Yarın sabah toplantım var."
      }
    ],
    "trap": "İngilizcede zaman zarfını özne ile yüklem arasına sokmayın ('I tomorrow go' yanlış -> 'Tomorrow I go / I will go tomorrow').",
    "sla": "İşlenebilirlik Evre 1",
    "keywords": [
      {
        "en": "now",
        "tr": "şimdi"
      },
      {
        "en": "today",
        "tr": "bugün"
      },
      {
        "en": "yesterday",
        "tr": "dün"
      },
      {
        "en": "tomorrow",
        "tr": "yarın"
      },
      {
        "en": "early",
        "tr": "erken"
      },
      {
        "en": "late",
        "tr": "geç"
      },
      {
        "en": "Excuse me",
        "tr": "affedersiniz"
      },
      {
        "en": "How much?",
        "tr": "ne kadar?"
      },
      {
        "en": "I don't know",
        "tr": "bilmiyorum"
      }
    ]
  },
  {
    "id": 5,
    "step": 2,
    "level": "A1",
    "title": "Emir ve Öneri Cümleleri (Imperatives & Let's)",
    "formula": "Olumlu: V1! · Olumsuz: Don't + V1! · Öneri: Let's (not) + V1",
    "rule": "Karşımızdakine yönerge, uyarı veya rica iletirken özne kullanılmaz, cümle doğrudan yalın fiille başlar. Birlikte yapma önerisi için 'Let's + V1' kullanılır.",
    "examples": [
      {
        "en": "Please open the window. Don't worry!",
        "tr": "Lütfen pencereyi aç. Endişelenme!"
      },
      {
        "en": "Let's take a short break.",
        "tr": "Hadi kısa bir mola verelim."
      }
    ],
    "trap": "Olumsuz emirde sadece 'No' veya 'Not' yetmez; daima 'Don't + yalın fiil' kullanın ('Don't touch!').",
    "sla": "Yalın fiil kalıbı",
    "keywords": [
      {
        "en": "open",
        "tr": "aç"
      },
      {
        "en": "close",
        "tr": "kapat"
      },
      {
        "en": "stop",
        "tr": "dur"
      },
      {
        "en": "wait",
        "tr": "bekle"
      },
      {
        "en": "listen",
        "tr": "dinle"
      },
      {
        "en": "Don't worry",
        "tr": "endişelenme"
      },
      {
        "en": "Let's go",
        "tr": "hadi gidelim"
      },
      {
        "en": "please",
        "tr": "lütfen"
      }
    ]
  },
  {
    "id": 6,
    "step": 3,
    "level": "A1",
    "title": "Temel Yer ve Zaman Edatları (in / on / at / to / from)",
    "formula": "in (içinde / ay, yıl, şehir) · on (üstünde / gün, tarih) · at (nokta / saat, home/work)",
    "rule": "Genişten dara kuralı: Aylar, yıllar, mevsimler ve kapalı alanlar 'in' (in May, in Istanbul); günler ve yüzeyler 'on' (on Monday, on the table); tam saatler ve belirli noktalar 'at' (at 7 o'clock, at the door) alır. Yönelme 'to', ayrılma 'from' ile gösterilir.",
    "examples": [
      {
        "en": "The meeting is on Friday at 10 a.m. in Room 4.",
        "tr": "Toplantı Cuma günü saat 10'da 4 numaralı odada."
      },
      {
        "en": "We walked from the station to the hotel.",
        "tr": "İstasyondan otele yürüdük."
      }
    ],
    "trap": "'home' kelimesi yönelmede 'to' almaz: 'go home' (eve gitmek), bulunmada 'at home' (evde).",
    "sla": "Uzamsal-zamansal haritalama",
    "keywords": [
      {
        "en": "in",
        "tr": "içinde / ay-yıl"
      },
      {
        "en": "on",
        "tr": "üstünde / gün"
      },
      {
        "en": "at",
        "tr": "-de / tam saat"
      },
      {
        "en": "to",
        "tr": "-e doğru"
      },
      {
        "en": "from",
        "tr": "-den"
      },
      {
        "en": "with",
        "tr": "ile"
      },
      {
        "en": "at home",
        "tr": "evde"
      },
      {
        "en": "go home",
        "tr": "eve gitmek"
      }
    ]
  },
  {
    "id": 7,
    "step": 4,
    "level": "A1",
    "title": "Şimdiki Bağ-Fiil: am / is / are (Copula 'be')",
    "formula": "I am · he/she/it is · we/you/they are | Olumsuz: am not / isn't / aren't",
    "rule": "Eylem bildirmeyen durum, kimlik, yaş, meslek ve yer cümlelerinde özne ile yüklemi bağlar. İngilizcede fiilsiz cümle olamayacağı için durum cümlelerinin omurgasıdır.",
    "examples": [
      {
        "en": "She is an engineer, and her parents are retired.",
        "tr": "O bir mühendis ve anne-babası emekli."
      },
      {
        "en": "I'm not hungry right now; I'm thirsty.",
        "tr": "Şu an aç değilim; susadım."
      }
    ],
    "trap": "Yaş, açlık, korku ve haklılık İngilizcede 'have' ile değil 'be' ile söylenir: 'I am 25 years old', 'You are right' (Türkçedeki gibi 'haklıyım' ek-fiildir).",
    "sla": "Doğal Sıra: 1. Küme (Erken)",
    "keywords": [
      {
        "en": "am / 'm",
        "tr": "im (I)"
      },
      {
        "en": "is / 's",
        "tr": "dir (he/she/it)"
      },
      {
        "en": "are / 're",
        "tr": "dir (we/you/they)"
      },
      {
        "en": "ready",
        "tr": "hazır"
      },
      {
        "en": "tired",
        "tr": "yorgun"
      },
      {
        "en": "busy",
        "tr": "meşgul"
      },
      {
        "en": "hungry",
        "tr": "aç"
      },
      {
        "en": "right",
        "tr": "haklı / doğru"
      }
    ]
  },
  {
    "id": 8,
    "step": 5,
    "level": "A1",
    "title": "Düzenli Çoğul (-s / -es / -ies) ve Düzensiz Çoğul İsimler",
    "formula": "book -> books · bus -> buses · city -> cities · knife -> knives | child -> children",
    "rule": "Çoğu isim '-s' alır; s/sh/ch/x ile bitenler '-es', ünsüz+y ile bitenler '-ies' alır. Sık kullanılan birkaç köklü isim düzensiz çoğullanır: man->men, woman->women, child->children, person->people, foot->feet, tooth->teeth, mouse->mice.",
    "examples": [
      {
        "en": "Three children are playing with two boxes.",
        "tr": "Üç çocuk iki kutuyla oynuyor."
      }
    ],
    "trap": "'people' zaten çoğuldur ('insanlar'); 'peoples' (milletler anlamı hariç) demeyin ve tekil fiille kullanmayın ('People are...', 'People is' değil!).",
    "sla": "Doğal Sıra: 1. Küme (Erken)",
    "keywords": [
      {
        "en": "person → people",
        "tr": "kişi → insanlar"
      },
      {
        "en": "child → children",
        "tr": "çocuk → çocuklar"
      },
      {
        "en": "man → men",
        "tr": "adam → adamlar"
      },
      {
        "en": "woman → women",
        "tr": "kadın → kadınlar"
      },
      {
        "en": "foot → feet",
        "tr": "ayak → ayaklar"
      },
      {
        "en": "tooth → teeth",
        "tr": "diş → dişler"
      },
      {
        "en": "mouse → mice",
        "tr": "fare → fareler"
      }
    ]
  },
  {
    "id": 9,
    "step": 5,
    "level": "A1",
    "title": "Öbek İçi Sayı–İsim Uyumu (Phrasal Agreement)",
    "formula": "Birden büyük sayı / many / several + Çoğul İsim (-s)",
    "rule": "İsim öbeği içinde 'two, ten, many, a lot of, several' gibi çokluk bildiren bir belirteç varsa, sayılabilen isim mutlaka çoğul '-s' ekini taşımalıdır.",
    "examples": [
      {
        "en": "five minutes / twenty students / many countries",
        "tr": "beş dakika / yirmi öğrenci / birçok ülke"
      }
    ],
    "trap": "Türkçede 'beş dakika' tekil kalır; İngilizcede 'five minute' hatadır, 'five minutes' zorunludur (sıfatlaşmış tireli yapı 'a five-minute walk' hariç!).",
    "sla": "İşlenebilirlik Evre 2 (Öbek Uyumu)",
    "keywords": [
      {
        "en": "two / three / ten",
        "tr": "iki / üç / on"
      },
      {
        "en": "many",
        "tr": "birçok (çoğul)"
      },
      {
        "en": "several",
        "tr": "birkaç"
      },
      {
        "en": "a lot of",
        "tr": "pek çok"
      },
      {
        "en": "both",
        "tr": "her ikisi"
      },
      {
        "en": "all",
        "tr": "tüm / bütün"
      }
    ]
  },
  {
    "id": 10,
    "step": 5,
    "level": "A1",
    "title": "İyelik Sıfatları ve İyelik Zamirleri (my vs. mine)",
    "formula": "Sıfat (+ İsim): my, your, his, her, its, our, their | Zamir (Tek başına): mine, yours, his, hers, ours, theirs",
    "rule": "İyelik sıfatlarından sonra mutlaka bir isim gelir ('my phone'). İsim tekrarını önlemek için tek başına kullanılan biçimler iyelik zamiridir ('This phone is mine').",
    "examples": [
      {
        "en": "Is this your umbrella? — No, mine is in my bag.",
        "tr": "Bu senin şemsiyen mi? — Hayır, benimki çantamda."
      },
      {
        "en": "Their house is bigger than ours.",
        "tr": "Onların evi bizimkinden daha büyük."
      }
    ],
    "trap": "'it's' (= it is / it has) kesme işaretlidir; iyelik sıfatı olan 'its' (onun) ASLA kesme işareti almaz ('The cat licked its paw').",
    "sla": "İsim öbeği genişletme",
    "keywords": [
      {
        "en": "my / mine",
        "tr": "benim / benimki"
      },
      {
        "en": "your / yours",
        "tr": "senin / seninki"
      },
      {
        "en": "his / his",
        "tr": "onun / onunki (e)"
      },
      {
        "en": "her / hers",
        "tr": "onun / onunki (k)"
      },
      {
        "en": "its",
        "tr": "onun (cansız)"
      },
      {
        "en": "our / ours",
        "tr": "bizim / bizimki"
      },
      {
        "en": "their / theirs",
        "tr": "onların / onlarınki"
      }
    ]
  },
  {
    "id": 11,
    "step": 6,
    "level": "A1",
    "title": "Şimdiki Zaman ve Süreklilik Eki (Present Continuous: am/is/are + V-ing)",
    "formula": "Özne + am/is/are (not) + V-ing | Yazım: write->writing, run->running, lie->lying",
    "rule": "Konuşma anında devam eden eylemleri ve geçici durumları anlatır. Sonu okunmayan '-e' düşer (make->making), tek heceli ünsüz-ünlü-ünsüz kelimelerde son harf çiftlenir (sit->sitting).",
    "examples": [
      {
        "en": "Look! The bus is coming.",
        "tr": "Bak! Otobüs geliyor."
      },
      {
        "en": "I'm staying with my cousin this week.",
        "tr": "Bu hafta kuzenimde kalıyorum (geçici durum)."
      }
    ],
    "trap": "Yardımcı 'am/is/are' olmadan tek başına 'I working' cümle olmaz; her ikisi birlikte kullanılmalıdır.",
    "sla": "Doğal Sıra: Erken -ing + Orta Yardımcı be",
    "keywords": [
      {
        "en": "right now",
        "tr": "tam şu an"
      },
      {
        "en": "at the moment",
        "tr": "şu anda"
      },
      {
        "en": "currently",
        "tr": "halihazırda"
      },
      {
        "en": "working",
        "tr": "çalışıyor"
      },
      {
        "en": "coming",
        "tr": "geliyor"
      },
      {
        "en": "waiting",
        "tr": "bekliyor"
      },
      {
        "en": "sitting",
        "tr": "oturuyor"
      },
      {
        "en": "raining",
        "tr": "yağmur yağıyor"
      }
    ]
  },
  {
    "id": 12,
    "step": 6,
    "level": "A1",
    "title": "Durum Fiilleri Kısıtı (Stative vs. Dynamic Verbs)",
    "formula": "know, want, need, like, love, hate, believe, understand, remember, belong, own -> -ing ALMAZ!",
    "rule": "Zihinsel durum, duygu, sahiplik ve algı bildiren durum fiilleri konuşma anını anlatsa bile Present Continuous (-ing) ile kullanılmaz; yalın geniş zamanda çekimlenir.",
    "examples": [
      {
        "en": "I need your help right now. (NOT: I am needing)",
        "tr": "Şu an yardımına ihtiyacım var."
      },
      {
        "en": "Do you understand this rule?",
        "tr": "Bu kuralı anlıyor musun?"
      }
    ],
    "trap": "'have' sahiplik anlamındayken -ing almaz ('I have a car'), ama eylem kalıbındayken alır ('I am having breakfast / fun'). 'think' fikirken almaz ('I think so'), düşünme eylemiyken alır ('I'm thinking about moving').",
    "sla": "Anlambilimsel fiil kısıtı",
    "keywords": [
      {
        "en": "know",
        "tr": "bilmek"
      },
      {
        "en": "want",
        "tr": "istemek"
      },
      {
        "en": "need",
        "tr": "ihtiyaç duymak"
      },
      {
        "en": "like",
        "tr": "beğenmek"
      },
      {
        "en": "love",
        "tr": "sevmek"
      },
      {
        "en": "hate",
        "tr": "nefret etmek"
      },
      {
        "en": "believe",
        "tr": "inanmak"
      },
      {
        "en": "understand",
        "tr": "anlamak"
      },
      {
        "en": "remember",
        "tr": "hatırlamak"
      },
      {
        "en": "belong",
        "tr": "ait olmak"
      },
      {
        "en": "own",
        "tr": "sahip olmak"
      }
    ]
  },
  {
    "id": 13,
    "step": 7,
    "level": "A1",
    "title": "Katı SVO Cümle İskeleti ve Geniş Zaman Olumsuzluk (I/you/we/they + V1 / don't V1)",
    "formula": "Özne (S) + Fiil (V) + Nesne (O) + Yer + Zaman | Olumsuz: don't + V1",
    "rule": "İngilizcede öğelerin görevini hal ekleri değil, kelimelerin sırası belirler: Özne + Fiil + Nesne sırası bozulmaz. Genel doğrular, alışkanlıklar ve rutinler (I/you/we/they özneleriyle) yalın fiille kurulur.",
    "examples": [
      {
        "en": "We drink filter coffee every morning.",
        "tr": "Her sabah filtre kahve içeriz."
      },
      {
        "en": "They don't work on Sundays.",
        "tr": "Pazar günleri çalışmazlar."
      }
    ],
    "trap": "Yüklemi Türkçe gibi sona atmayın ve fiille nesne arasına zarf sokmayın ('I like very much coffee' yanlış -> 'I like coffee very much').",
    "sla": "Temel cümle dizilimi",
    "keywords": [
      {
        "en": "don't",
        "tr": "yapmam / yapmazlar"
      },
      {
        "en": "every day",
        "tr": "her gün"
      },
      {
        "en": "usually",
        "tr": "genellikle"
      },
      {
        "en": "always",
        "tr": "her zaman"
      },
      {
        "en": "never",
        "tr": "asla"
      },
      {
        "en": "think",
        "tr": "düşünmek"
      },
      {
        "en": "live",
        "tr": "yaşamak"
      },
      {
        "en": "work",
        "tr": "çalışmak"
      }
    ]
  },
  {
    "id": 14,
    "step": 7,
    "level": "A1",
    "title": "Nesne Zamirleri (Object Pronouns)",
    "formula": "me · you · him · her · it · us · them (Fiilden veya edattan hemen sonra)",
    "rule": "Eylemden etkilenen veya bir edattan (with, for, to, about, without) sonra gelen zamirler nesne biçimine girer.",
    "examples": [
      {
        "en": "Can you call me after lunch? Come with us!",
        "tr": "Öğle yemeğinden sonra beni arayabilir misin? Bizimle gel!"
      }
    ],
    "trap": "İngilizcede 'bana, beni, benden' ayrımı zamirin kendisiyle değil önündeki edatla yapılır: 'see me' (beni gör), 'listen to me' (beni dinle), 'for me' (benim için).",
    "sla": "Durum işaretlemesi",
    "keywords": [
      {
        "en": "me",
        "tr": "beni / bana"
      },
      {
        "en": "you",
        "tr": "seni / sana"
      },
      {
        "en": "him",
        "tr": "onu / ona (e)"
      },
      {
        "en": "her",
        "tr": "onu / ona (k)"
      },
      {
        "en": "it",
        "tr": "onu / ona"
      },
      {
        "en": "us",
        "tr": "bizi / bize"
      },
      {
        "en": "them",
        "tr": "onları / onlara"
      }
    ]
  },
  {
    "id": 15,
    "step": 7,
    "level": "A1",
    "title": "Çekimsiz Kip Fiilleri: Yetenek, Gelecek, Tavsiye (can / could / will / should)",
    "formula": "Özne + can / could / will / should (not) + Yalın Fiil (V1)",
    "rule": "Kip fiilleri hiçbir şahsa göre '-s, -ed, -ing' eki almaz ve arkalarından gelen ana fiil daima 'to' olmadan yalın (V1) gelir. 'can' yetenek/olasılık, 'could' kibar rica veya geçmiş yetenek, 'will' anlık karar/gelecek tahmin, 'should' tavsiye bildirir.",
    "examples": [
      {
        "en": "She can speak three languages.",
        "tr": "Üç dil konuşabiliyor."
      },
      {
        "en": "You shouldn't skip breakfast.",
        "tr": "Kahvaltıyı atlamamalısın."
      }
    ],
    "trap": "Modal'dan sonra 'to' koymayın ('I can to swim' yanlış -> 'I can swim'; 'istisna: ought to / have to').",
    "sla": "Düşük işlemleme yüklü kiplik",
    "keywords": [
      {
        "en": "can / can't",
        "tr": "-ebilir / -emez"
      },
      {
        "en": "could",
        "tr": "-ebilirdi / rica"
      },
      {
        "en": "will / won't",
        "tr": "-ecek / -meyecek"
      },
      {
        "en": "should / shouldn't",
        "tr": "-meli / -memeli"
      },
      {
        "en": "maybe",
        "tr": "belki"
      }
    ]
  },
  {
    "id": 16,
    "step": 7,
    "level": "A1",
    "title": "Zorunluluk ve Yasak Ayrımı (must vs. have to / mustn't vs. don't have to)",
    "formula": "must / have to (zorunlu) · mustn't (YASAK!) · don't/doesn't have to (GEREK YOK)",
    "rule": "Olumlu cümlede 'must' (içsel/resmi zorunluluk) ve 'have to' (dış kural) birbirine yakındır; ancak olumsuzda anlamları tamamen ayrılır! 'mustn't' kesin yasak bildirir, 'don't have to' ise zorunluluk olmadığını (istersen yapabilirsin) anlatır.",
    "examples": [
      {
        "en": "Passengers mustn't smoke on the plane.",
        "tr": "Yolcular uçakta sigara içemez (kesin yasak)."
      },
      {
        "en": "Tomorrow is Saturday, so I don't have to wake up early.",
        "tr": "Yarın Cumartesi, bu yüzden erken kalkmama gerek yok."
      }
    ],
    "trap": "'Gitmeme gerek yok' demek için 'I mustn't go' derseniz 'Gitmem yasak!' demiş olursunuz; 'I don't have to go' kullanın.",
    "sla": "Kip olumsuzluk ayrımı",
    "keywords": [
      {
        "en": "must",
        "tr": "zorunlu (içsel/resmi)"
      },
      {
        "en": "have to",
        "tr": "zorunda olmak"
      },
      {
        "en": "mustn't",
        "tr": "YASAK!"
      },
      {
        "en": "don't have to",
        "tr": "gerek yok"
      },
      {
        "en": "need to",
        "tr": "ihtiyacı olmak"
      },
      {
        "en": "allowed",
        "tr": "izinli"
      }
    ]
  },
  {
    "id": 17,
    "step": 8,
    "level": "A2",
    "title": "Bağ-Fiil ve Modal Soru Ters Çevirme (Copula & Modal Inversion)",
    "formula": "(Soru Kelimesi) + am/is/are / can/will/should + Özne + ...?",
    "rule": "Cümlede 'be' bağ-fiili veya bir modal varsa dışarıdan 'do' getirilmez; doğrudan bu kelimeler öznenin önüne çekilerek soru yapılır.",
    "examples": [
      {
        "en": "Are you free this evening? Where is the exit?",
        "tr": "Bu akşam müsait misin? Çıkış nerede?"
      },
      {
        "en": "Should we book a table in advance?",
        "tr": "Önceden masa ayırtmalı mıyız?"
      }
    ],
    "trap": "'Are you agree?' hatasına düşmeyin! 'agree' sıfat değil fiildir -> 'Do you agree?'. 'be' yalnızca sıfat/isim/V-ing varken kullanılır.",
    "sla": "İşlenebilirlik Evre 3A",
    "keywords": [
      {
        "en": "Are you...?",
        "tr": "... misin?"
      },
      {
        "en": "Is there...?",
        "tr": "... var mı?"
      },
      {
        "en": "Where is...?",
        "tr": "... nerede?"
      },
      {
        "en": "Can you...?",
        "tr": "... yapabilir misin?"
      },
      {
        "en": "Should we...?",
        "tr": "... yapmalı mıyız?"
      }
    ]
  },
  {
    "id": 18,
    "step": 8,
    "level": "A2",
    "title": "Soru Sözcükleri ve Yardımcı Fiil Desteği (Wh- Questions & Do-support)",
    "formula": "(Wh-) + do + I/you/we/they + V1? | How many/much/long/often/far...?",
    "rule": "Yalın eylem cümlelerini soruya çevirirken öznenin önüne 'do' yardımcı fiili gelir. Bileşik soru kalıplarında (How many books, What kind of music, Whose car) ilgili isim soru kelimesine yapışık olarak en başta taşınır.",
    "examples": [
      {
        "en": "How often do you exercise?",
        "tr": "Ne sıklıkla egzersiz yaparsın?"
      },
      {
        "en": "What kind of movies do they like?",
        "tr": "Ne tür filmleri severler?"
      }
    ],
    "trap": "Edatla biten sorularda edatı yutmayın: 'Kimden bahsediyorsun?' -> 'Who are you talking about?' / 'Where are you from?'.",
    "sla": "İşlenebilirlik Evre 3B",
    "keywords": [
      {
        "en": "what",
        "tr": "ne"
      },
      {
        "en": "where",
        "tr": "nerede / nereye"
      },
      {
        "en": "when",
        "tr": "ne zaman"
      },
      {
        "en": "who",
        "tr": "kim"
      },
      {
        "en": "why",
        "tr": "neden"
      },
      {
        "en": "how",
        "tr": "nasıl"
      },
      {
        "en": "which",
        "tr": "hangi"
      },
      {
        "en": "whose",
        "tr": "kimin"
      },
      {
        "en": "how often",
        "tr": "ne sıklıkla"
      },
      {
        "en": "how long",
        "tr": "ne kadar süre"
      }
    ]
  },
  {
    "id": 19,
    "step": 8,
    "level": "A2",
    "title": "Özne Soruları vs. Nesne Soruları (Subject vs. Object Questions)",
    "formula": "Özne Sorusu (do/did YOK!): Who called you? | Nesne Sorusu: Who did you call?",
    "rule": "Sorulan şey bizzat 'işi yapan özne' ise (Who, What, Which student) cümle düz cümle sırasını korur, 'do/does/did' KULLANILMAZ! Sorulan şey nesne ise yardımcı fiil kullanılır.",
    "examples": [
      {
        "en": "Who broke the glass? (Camı kim kırdı? - Özne sorusu)",
        "tr": "What happened here? (Burada ne oldu?)"
      },
      {
        "en": "Who did you invite to the dinner? (Yemeğe kimi davet ettin? - Nesne sorusu)",
        "tr": "Davet eden 'sen' olduğun için 'did' kullanılır."
      }
    ],
    "trap": "'What did happen?' yanlış -> 'What happened?' doğru!",
    "sla": "Sözdizimsel rol ayrımı",
    "keywords": [
      {
        "en": "Who called?",
        "tr": "Kim aradı? (özne)"
      },
      {
        "en": "What happened?",
        "tr": "Ne oldu? (özne)"
      },
      {
        "en": "Which bus goes...?",
        "tr": "Hangi otobüs gider?"
      },
      {
        "en": "Who did you call?",
        "tr": "Kimi aradın? (nesne)"
      }
    ]
  },
  {
    "id": 20,
    "step": 8,
    "level": "A2",
    "title": "Kibar Ricalar, Teklifler ve İzin Kalıpları (Could you / Would you like / Shall we)",
    "formula": "Would you like + isim / to V1? · Could/Would you + V1? · Shall I/we + V1? · May I + V1?",
    "rule": "İkram ve davetlerde 'Do you want' yerine 'Would you like...?' çok daha doğaldır. Birlikte plan veya karşıya yardım teklifinde 'Shall we... / Shall I...?' kullanılır.",
    "examples": [
      {
        "en": "Would you like a cup of coffee? — Yes, please.",
        "tr": "Bir fincan kahve ister misiniz? — Evet, lütfen."
      },
      {
        "en": "Shall I carry that box for you?",
        "tr": "O kutuyu senin için taşıyayım mı?"
      }
    ],
    "trap": "'Would you like...?' sorusuna 'Yes, I like' diye değil, 'Yes, please / Yes, I'd love to' diye yanıt verilir.",
    "sla": "Edimbilimsel kalıplar",
    "keywords": [
      {
        "en": "Would you like...?",
        "tr": "... ister misiniz?"
      },
      {
        "en": "Could you...?",
        "tr": "... rica etsem?"
      },
      {
        "en": "Shall we...?",
        "tr": "... yapalım mı?"
      },
      {
        "en": "Shall I...?",
        "tr": "... yapayım mı?"
      },
      {
        "en": "May I...?",
        "tr": "İzin verir misiniz?"
      },
      {
        "en": "I'd love to",
        "tr": "Çok isterim"
      }
    ]
  },
  {
    "id": 21,
    "step": 9,
    "level": "A2",
    "title": "Belirsiz, Belirli ve Sıfır Tanımlıklar (Articles: a / an / the / Ø)",
    "formula": "a + ünsüz ses (a university /juː/) · an + ünlü ses (an hour /aʊ/) · the (belirli/tek) · Ø (genel çoğul/sayılamayan)",
    "rule": "1) Tekil sayılabilen bir isimden ilk kez veya 'herhangi biri' anlamında bahsediyorsak (ve mesleklerde: a teacher) 'a/an' zorunludur. 2) Dinleyici hangi nesneden bahsettiğimizi biliyorsa, ikinci kez geçiyorsa, dünyada/ortamda tekse (the sun, the kitchen, the ceiling) veya üstünlük varsa (the best) 'the' kullanılır. 3) Genel anlamda çoğullarda ve sayılamayanlarda tanımlık kullanılmaz (Ø Music relaxes me).",
    "examples": [
      {
        "en": "I bought a laptop yesterday. The laptop is very light.",
        "tr": "Dün bir dizüstü bilgisayar aldım. Bilgisayar çok hafif."
      },
      {
        "en": "Ø Books are expensive, but the books on this shelf are free.",
        "tr": "(Genel olarak) Kitaplar pahalı ama bu raftaki (belirli) kitaplar ücretsiz."
      }
    ],
    "trap": "'a/an' seçimi harfe göre değil OKUNUŞ SESİNE göredir: 'a university' (/j/ ünsüz sesiyle başlar), 'an hour' ('h' okunmaz, ünlü sesle başlar!). Tekil sayılabilir ismi asla çıplak bırakmayın ('I have car' yanlış -> 'I have a car').",
    "sla": "L1 Türkçe En Kritik Odak Alanı",
    "keywords": [
      {
        "en": "a",
        "tr": "bir (ünsüz ses)"
      },
      {
        "en": "an",
        "tr": "bir (ünlü ses)"
      },
      {
        "en": "the",
        "tr": "belirli / bilinen"
      },
      {
        "en": "a university",
        "tr": "bir üniversite (/j/)"
      },
      {
        "en": "an hour",
        "tr": "bir saat (sessiz h)"
      },
      {
        "en": "the sun / the world",
        "tr": "tekil benzersizler"
      }
    ]
  },
  {
    "id": 22,
    "step": 9,
    "level": "A2",
    "title": "Varlık Bildirme (There is / There are / There was / There will be)",
    "formula": "There is + tekil / sayılamayan · There are + çoğul",
    "rule": "Bir yerde bir şeyin 'var olduğunu / bulunduğunu' ilk kez söylerken cümleye 'In the room is a table' diye değil, 'There is/are...' ile başlanır. Fiil kendisinden hemen sonra gelen ilk isme uyum sağlar.",
    "examples": [
      {
        "en": "There is some milk and two eggs in the fridge.",
        "tr": "Buzdolabında biraz süt ve iki yumurta var."
      },
      {
        "en": "Are there any pharmacies open right now?",
        "tr": "Şu an açık hiç eczane var mı?"
      }
    ],
    "trap": "'Var' anlamı için 'have' kullanmayın ('In my city has a castle' yanlış -> 'There is a castle in my city').",
    "sla": "Varoluşsal sunum yapısı",
    "keywords": [
      {
        "en": "There is",
        "tr": "var (tekil/sayılamaz)"
      },
      {
        "en": "There are",
        "tr": "var (çoğul)"
      },
      {
        "en": "There was / were",
        "tr": "vardı"
      },
      {
        "en": "There will be",
        "tr": "olacak"
      },
      {
        "en": "Is there any...?",
        "tr": "Hiç ... var mı?"
      }
    ]
  },
  {
    "id": 23,
    "step": 10,
    "level": "A2",
    "title": "Sayılabilen / Sayılamayan İsimler ve Miktar Belirteçleri (Quantifiers)",
    "formula": "Sayılabilen çoğul: many, a few (birkaç-yeterli), few (çok az-yetersiz) | Sayılamayan: much, a little (biraz), little (çok az) | Ortak: some, any, a lot of, plenty of",
    "rule": "Sıvılar, maddeler ve soyut bütünler (information, advice, furniture, luggage, traffic, news, equipment, progress) sayılamaz; her zaman tekil fiil alır ('The news IS good') ve 'a/an' veya '-s' almaz. Saymak için ölçü birimi kullanılır ('a piece of advice'). Olumluda ve ikramda 'some', olumsuz ve soruda 'any' esastır.",
    "examples": [
      {
        "en": "We have a little time and a few questions.",
        "tr": "Biraz vaktimiz ve birkaç sorumuz var."
      },
      {
        "en": "There isn't much traffic this morning.",
        "tr": "Bu sabah pek trafik yok."
      }
    ],
    "trap": "'a few / a little' olumlu (az ama iş görür), 'few / little' (başında 'a' yoksa!) olumsuz anlam taşır ('I have few friends here' = Neredeyse hiç arkadaşım yok).",
    "sla": "Doğal Sıra: Orta Küme",
    "keywords": [
      {
        "en": "information",
        "tr": "bilgi (sayılmaz)"
      },
      {
        "en": "advice",
        "tr": "tavsiye (sayılmaz)"
      },
      {
        "en": "furniture",
        "tr": "mobilya (sayılmaz)"
      },
      {
        "en": "luggage",
        "tr": "bagaj (sayılmaz)"
      },
      {
        "en": "news",
        "tr": "haber (tekil!)"
      },
      {
        "en": "equipment",
        "tr": "ekipman"
      },
      {
        "en": "progress",
        "tr": "ilerleme"
      },
      {
        "en": "much / a little",
        "tr": "sayılamayan"
      },
      {
        "en": "many / a few",
        "tr": "sayılabilen"
      },
      {
        "en": "some / any",
        "tr": "biraz / hiç"
      }
    ]
  },
  {
    "id": 24,
    "step": 10,
    "level": "A2",
    "title": "Belgisiz Zamirler (someone / anyone / nobody / everything / somewhere)",
    "formula": "some- (olumlu) · any- (soru/olumsuz veya 'herhangi') · no- (olumlu fiille olumsuz anlam!) · every- (tümü) + TEKİL FİİL!",
    "rule": "Kişi (-one/-body), nesne (-thing) ve yer (-where) belgisiz zamirleri dilbilgisel olarak daima TEKİLDİR ('Everyone knows', 'Everything is ready'). Sıfatlar bu kelimelerden ÖNCE değil SONRA gelir ('something interesting').",
    "examples": [
      {
        "en": "Nobody knows the password. (= Doesn't anybody know...?)",
        "tr": "Şifreyi kimse bilmiyor."
      },
      {
        "en": "Let's go somewhere quiet.",
        "tr": "Sessiz bir yere gidelim."
      }
    ],
    "trap": "İngilizcede çift olumsuzluk yapılmaz! 'I didn't see nobody' YANLIŞ -> 'I saw nobody' VEYA 'I didn't see anybody' DOĞRU.",
    "sla": "Tekil uyum ve olumsuzluk kutupluluğu",
    "keywords": [
      {
        "en": "someone / somebody",
        "tr": "biri"
      },
      {
        "en": "anyone / anybody",
        "tr": "herhangi biri"
      },
      {
        "en": "no one / nobody",
        "tr": "hiç kimse"
      },
      {
        "en": "everyone / everybody",
        "tr": "herkes"
      },
      {
        "en": "something",
        "tr": "bir şey"
      },
      {
        "en": "anything",
        "tr": "herhangi bir şey"
      },
      {
        "en": "nothing",
        "tr": "hiçbir şey"
      },
      {
        "en": "everything",
        "tr": "her şey"
      },
      {
        "en": "somewhere / nowhere",
        "tr": "bir yer / hiçbir yer"
      }
    ]
  },
  {
    "id": 25,
    "step": 11,
    "level": "A2",
    "title": "Geçmiş Bağ-Fiil (was / were)",
    "formula": "I/he/she/it was (wasn't) · we/you/they were (weren't) | Soru: Was she...? Were you...?",
    "rule": "Geçmişteki durum, konum ve özellikleri anlatır. Bağ-fiil olduğu için soruda ve olumsuzda 'did' almaz!",
    "examples": [
      {
        "en": "The weather was terrible yesterday, so the flights were delayed.",
        "tr": "Dün hava berbattı, bu yüzden uçuşlar rötarlıydı."
      }
    ],
    "trap": "'Did you were tired?' YANLIŞ -> 'Were you tired?' DOĞRU ('was/were' ile 'did' asla yan yana gelmez).",
    "sla": "Geçmiş durum kodlama",
    "keywords": [
      {
        "en": "was / wasn't",
        "tr": "idi / değildi (tekil)"
      },
      {
        "en": "were / weren't",
        "tr": "idi / değildi (çoğul)"
      },
      {
        "en": "yesterday",
        "tr": "dün"
      },
      {
        "en": "last night",
        "tr": "dün gece"
      },
      {
        "en": "last week",
        "tr": "geçen hafta"
      },
      {
        "en": "ago",
        "tr": "önce"
      }
    ]
  },
  {
    "id": 26,
    "step": 11,
    "level": "A2",
    "title": "Düzensiz Geçmiş Zaman ve Yardımcı did (Irregular Past Simple)",
    "formula": "Olumlu: Özne + V2 (went, saw, took) | Olumsuz: didn't + V1 | Soru: (Wh-) did + Özne + V1?",
    "rule": "Geçmişte belirli bir zamanda tamamlanmış olayları anlatır. Olumlu cümlede tüm şahıslarla fiilin 2. hali (V2) kullanılır; olumsuz ve soru cümlelerinde zamanı 'did / didn't' yüklendiği için ana fiil 1. haline (V1) döner!",
    "examples": [
      {
        "en": "We went out for dinner, but we didn't stay late.",
        "tr": "Akşam yemeğine çıktık ama geç saate kalmadık."
      },
      {
        "en": "Where did you buy that jacket?",
        "tr": "O ceketi nereden aldın?"
      }
    ],
    "trap": "'She didn't went' veya 'Did you saw?' en yaygın hatadır -> 'She didn't go' / 'Did you see?'.",
    "sla": "Doğal Sıra: Orta Küme (-ed'den önce edinilir)",
    "keywords": [
      {
        "en": "go → went",
        "tr": "gitmek"
      },
      {
        "en": "see → saw",
        "tr": "görmek"
      },
      {
        "en": "come → came",
        "tr": "gelmek"
      },
      {
        "en": "take → took",
        "tr": "almak"
      },
      {
        "en": "make → made",
        "tr": "yapmak"
      },
      {
        "en": "get → got",
        "tr": "elde etmek"
      },
      {
        "en": "buy → bought",
        "tr": "satın almak"
      },
      {
        "en": "tell → told",
        "tr": "söylemek"
      },
      {
        "en": "find → found",
        "tr": "bulmak"
      },
      {
        "en": "did / didn't",
        "tr": "geçmiş yardımcı"
      }
    ]
  },
  {
    "id": 27,
    "step": 12,
    "level": "A2",
    "title": "Düzenli Geçmiş Zaman Eki (-ed) ve Sesletim Kuralları",
    "formula": "Özne + V-ed | Yazım: stop->stopped, study->studied | Ses: /t/ (worked), /d/ (played), /ɪd/ (wanted, needed)",
    "rule": "Düzensiz olmayan tüm fiiller geçmiş olumlu cümlede '-ed' alır. Sonu sadece /t/ veya /d/ sesiyle biten fiillerde (want, need, decide, start) '-ed' ayrı bir hece (/ɪd/) olarak okunur; diğerlerinde fazladan 'e' sesi çıkarılmaz ('worked' = /wɜːkt/, 'wörked' değil!).",
    "examples": [
      {
        "en": "They arrived at noon and checked into the hotel.",
        "tr": "Öğlen vardılar ve otele giriş yaptılar."
      }
    ],
    "trap": "Konuşurken her '-ed' ekini '-ıd/-ed' diye hecelemek anlaşılırlığı bozar: 'watched' -> /wɒtʃt/, 'lived' -> /lɪvd/.",
    "sla": "Doğal Sıra: Geç Biçimbirim (İşleme Öğretimi)",
    "keywords": [
      {
        "en": "worked (/t/)",
        "tr": "çalıştı"
      },
      {
        "en": "watched (/t/)",
        "tr": "izledi"
      },
      {
        "en": "played (/d/)",
        "tr": "oynadı"
      },
      {
        "en": "lived (/d/)",
        "tr": "yaşadı"
      },
      {
        "en": "wanted (/ɪd/)",
        "tr": "istedi"
      },
      {
        "en": "needed (/ɪd/)",
        "tr": "ihtiyaç duydu"
      },
      {
        "en": "decided (/ɪd/)",
        "tr": "karar verdi"
      },
      {
        "en": "arrived",
        "tr": "vardı"
      }
    ]
  },
  {
    "id": 28,
    "step": 12,
    "level": "A2",
    "title": "Geniş Zaman 3. Tekil Şahıs -s ve does / doesn't (Present Simple Full)",
    "formula": "he/she/it + V-s/-es/-ies (works, watches, flies, has) | Soru/Olumsuz: does / doesn't + V1",
    "rule": "Genel gerçekler, doğa yasaları, tarifeler ('The train leaves at 8') ve alışkanlıklarda özne tekil 3. şahıssa (he, she, it, my brother, the company) olumlu cümlede fiil '-s' alır. 'have' düzensizdir ve 'has' olur. Soru ve olumsuzda 'does / doesn't' devreye girer ve '-s' düşer.",
    "examples": [
      {
        "en": "Water boils at 100 degrees Celsius.",
        "tr": "Su 100 santigrat derecede kaynar."
      },
      {
        "en": "My sister doesn't drink coffee; she prefers herbal tea.",
        "tr": "Kız kardeşim kahve içmez; bitki çayını tercih eder."
      }
    ],
    "trap": "Sıklık zarfları (always, usually, often, never) ana fiilden ÖNCE, ama am/is/are'dan SONRA gelir: 'He is always polite' vs. 'He always arrives early'.",
    "sla": "En geç otomatikleşen biçimbirim!",
    "keywords": [
      {
        "en": "does / doesn't",
        "tr": "3. tekil yardımcı"
      },
      {
        "en": "works",
        "tr": "çalışır"
      },
      {
        "en": "watches",
        "tr": "izler"
      },
      {
        "en": "studies",
        "tr": "çalışır (ders)"
      },
      {
        "en": "has",
        "tr": "sahiptir"
      },
      {
        "en": "goes",
        "tr": "gider"
      },
      {
        "en": "often",
        "tr": "sık sık"
      },
      {
        "en": "rarely",
        "tr": "nadiren"
      }
    ]
  },
  {
    "id": 29,
    "step": 13,
    "level": "A2",
    "title": "İyelik Eki ('s / s') ve 'of' Tamlamaları",
    "formula": "Tekil canlı/zaman: Ali's book, today's news · Çoğul -s ile biten: my parents' house · Cansız: the roof of the building",
    "rule": "İnsanlar, hayvanlar, ülkeler/kurumlar ve zaman ifadeleri ('yesterday's meeting', 'ten minutes' walk') kesme işaretli iyelik alır. Cansız nesne parçalarında 'of' veya isim tamlaması ('car door', 'the end of the street') tercih edilir.",
    "examples": [
      {
        "en": "Have you met Sarah and Tom's new manager?",
        "tr": "Sarah ve Tom'un (ortak) yeni müdürüyle tanıştın mı?"
      }
    ],
    "trap": "Düzenli çoğullarda kesme işareti '-s' harfinden SONRA konur: 'the students' room' (öğrencilerin odası).",
    "sla": "Doğal Sıra: Geç Biçimbirim Kümesi",
    "keywords": [
      {
        "en": "Ali's car",
        "tr": "Ali'nin arabası"
      },
      {
        "en": "my parents' house",
        "tr": "ailemin evi"
      },
      {
        "en": "today's meeting",
        "tr": "bugünkü toplantı"
      },
      {
        "en": "the end of...",
        "tr": "...nın sonu"
      },
      {
        "en": "the door of...",
        "tr": "...nın kapısı"
      }
    ]
  },
  {
    "id": 30,
    "step": 13,
    "level": "A2",
    "title": "Dönüşlü ve İşteş Zamirler (myself / themselves vs. each other)",
    "formula": "myself, yourself, himself, herself, itself, ourselves, yourselves, themselves | each other (birbirini)",
    "rule": "Özne ile nesne aynı kişiyse dönüşlü zamir kullanılır ('He cut himself'). 'by myself' = tek başıma / yardım almadan demektir. İki kişi karşılıklı birbirine bir şey yapıyorsa 'each other' kullanılır.",
    "examples": [
      {
        "en": "She taught herself Python by watching tutorials.",
        "tr": "Eğitim videoları izleyerek kendi kendine Python öğrendi."
      },
      {
        "en": "They looked at each other and laughed.",
        "tr": "Birbirlerine bakıp güldüler ('looked at themselves' = aynada kendilerine baktılar!)."
      }
    ],
    "trap": "'wash, dress, shave, relax, meet, concentrate' fiilleri İngilizcede normalde dönüşlü zamir almaz ('Let's meet at 5', 'meet each other/ourselves' gerekmez).",
    "sla": "Gönderim (anaphora) uyumu",
    "keywords": [
      {
        "en": "myself",
        "tr": "kendim"
      },
      {
        "en": "yourself",
        "tr": "kendin"
      },
      {
        "en": "himself / herself",
        "tr": "kendisi"
      },
      {
        "en": "ourselves",
        "tr": "kendimiz"
      },
      {
        "en": "themselves",
        "tr": "kendileri"
      },
      {
        "en": "by myself",
        "tr": "tek başıma"
      },
      {
        "en": "each other",
        "tr": "birbirini"
      }
    ]
  },
  {
    "id": 31,
    "step": 13,
    "level": "A2",
    "title": "Duyu / Durum Bağ-Fiilleri ve -ed / -ing Sıfat Ayrımı (bored vs. boring)",
    "formula": "look / feel / smell / taste / sound / seem + Sıfat (zarf değil!) | -ed sıfat (hisseden) vs. -ing sıfat (etki bırakan)",
    "rule": "Duyu fiillerinden sonra zarf (-ly) değil doğrudan sıfat gelir ('This soup tastes delicious', 'deliciously' değil!; isim gelecekse 'like' eklenir: 'sounds like a great plan'). Sıfatlarda '-ed' kişinin hissettiği duyguyu, '-ing' o duyguya yol açan şeyin özelliğini anlatır.",
    "examples": [
      {
        "en": "The lecture was exhausting, so everyone felt exhausted.",
        "tr": "Ders çok yorucuydu (-ing), bu yüzden herkes yorgun (-ed) hissetti."
      },
      {
        "en": "Your idea sounds very interesting.",
        "tr": "Fikrin kulağa çok ilginç geliyor."
      }
    ],
    "trap": "'Sıkıldım' demek için ASLA 'I am boring' demeyin (= 'Ben sıkıcı bir insanım' demektir!). Doğrusu: 'I am bored'.",
    "sla": "Ortaç sıfat ve bağ-fiil ayrımı",
    "keywords": [
      {
        "en": "look / sound / seem",
        "tr": "görünmek / kulağa gelmek"
      },
      {
        "en": "taste / smell / feel",
        "tr": "tadı/kokusu/hissi olmak"
      },
      {
        "en": "bored / boring",
        "tr": "sıkılmış / sıkıcı"
      },
      {
        "en": "tired / tiring",
        "tr": "yorgun / yorucu"
      },
      {
        "en": "interested / interesting",
        "tr": "ilgili / ilginç"
      },
      {
        "en": "excited / exciting",
        "tr": "heyecanlı / heyecan verici"
      },
      {
        "en": "confused / confusing",
        "tr": "kafası karışık / kafa karıştırıcı"
      }
    ]
  },
  {
    "id": 32,
    "step": 14,
    "level": "B1",
    "title": "Sıfat ve Zarflarda Karşılaştırma, Üstünlük ve Eşitlik (Comparatives & Superlatives)",
    "formula": "Kısa: taller than / the tallest · Uzun: more careful than / the most careful · Eşitlik: (not) as...as · Çift artış: The more..., the more...",
    "rule": "Tek heceli (ve -y ile biten iki heceli: happy->happier) kelimeler '-er / the -est', çok heceliler ve '-ly' zarfları 'more / the most' alır. Düzensizler: good/well -> better -> the best; bad/badly -> worse -> the worst; far -> farther/further -> the farthest/furthest. Farkın boyutunu vurgulamak için karşılaştırmanın önüne 'much / far / a bit / slightly' eklenir ('much cheaper').",
    "examples": [
      {
        "en": "Trains are much more comfortable than buses, though slightly slower than planes.",
        "tr": "Trenler otobüslerden çok daha rahat, uçaklardan ise biraz daha yavaştır."
      },
      {
        "en": "The sooner we leave, the earlier we'll arrive.",
        "tr": "Ne kadar erken çıkarsak o kadar erken varırız."
      }
    ],
    "trap": "'more better' veya 'very cheaper' YANLIŞ -> 'much better / much cheaper' DOĞRU!",
    "sla": "Derecelendirme ve oranlama",
    "keywords": [
      {
        "en": "than",
        "tr": "-den (kıyas)"
      },
      {
        "en": "more / the most",
        "tr": "daha / en (uzun)"
      },
      {
        "en": "better / the best",
        "tr": "daha iyi / en iyi"
      },
      {
        "en": "worse / the worst",
        "tr": "daha kötü / en kötü"
      },
      {
        "en": "as ... as",
        "tr": "... kadar"
      },
      {
        "en": "much / far",
        "tr": "çok daha (+ comparative)"
      },
      {
        "en": "the more..., the more...",
        "tr": "ne kadar..., o kadar..."
      }
    ]
  },
  {
    "id": 33,
    "step": 14,
    "level": "B1",
    "title": "Sıfat Sıralaması ve Bağlayıcı Seçimler (Adjective Order & both / either / neither)",
    "formula": "Sıfat Sırası: Görüş + Boyut + Yaş + Şekil + Renk + Köken + Malzeme + İsim | both...and · either...or · neither...nor",
    "rule": "Birden fazla sıfat yan yana geldiğinde öznel görüş (lovely) nesnel özelliklerden (small, old, wooden) önce gelir. İki seçenekten her ikisi için 'both' (çoğul fiil), biri için 'either', hiçbiri için 'neither' kullanılır.",
    "examples": [
      {
        "en": "She bought a lovely small antique Italian wooden table.",
        "tr": "Hoş, küçük, antika, İtalyan ahşap bir masa aldı."
      },
      {
        "en": "Neither Ali nor his friends were aware of the change.",
        "tr": "Ne Ali ne de arkadaşları değişiklikten haberdardı."
      }
    ],
    "trap": "'neither...nor' zaten olumsuzdur; fiili bir daha olumsuz yapmayın ('Neither Ali nor Ayşe didn't come' yanlış -> 'came' doğru).",
    "sla": "Çoklu niteleme ve ikili bağlama",
    "keywords": [
      {
        "en": "both ... and",
        "tr": "hem ... hem de"
      },
      {
        "en": "either ... or",
        "tr": "ya ... ya da"
      },
      {
        "en": "neither ... nor",
        "tr": "ne ... ne de"
      },
      {
        "en": "all / none",
        "tr": "hepsi / hiçbiri"
      },
      {
        "en": "each / every",
        "tr": "her bir / her"
      }
    ]
  },
  {
    "id": 34,
    "step": 15,
    "level": "B1",
    "title": "Derece ve Sonuç Yapıları (too / enough / so...that / such...that)",
    "formula": "too + sıfat/zarf (+ to V1) · sıfat/zarf + enough / enough + isim · so + sıfat/zarf + that · such + (a/an) + sıfat + isim + that",
    "rule": "'too' aşırılık ve olumsuz bir engel bildirir ('too hot to drink' = içilemeyecek kadar sıcak, yani çok güzel anlamındaki 'very' değildir!). 'enough' sıfattan SONRA ('old enough'), ama isimden ÖNCE ('enough money') gelir! Sonuç bağlamada tek sıfat varsa 'so', isim öbeği varsa 'such' kullanılır.",
    "examples": [
      {
        "en": "The box was too heavy for me to lift, and there weren't enough people to help.",
        "tr": "Kutu kaldıramayacağım kadar ağırdı ve yardım edecek yeterince insan yoktu."
      },
      {
        "en": "It was such a gripping book that I finished it in one night.",
        "tr": "Öyle sürükleyici bir kitaptı ki bir gecede bitirdim."
      }
    ],
    "trap": "'Bugün hava çok güzel' demek için 'The weather is too nice' demeyin ('too' şikayet bildirir); 'very / really / so nice' deyin! Ayrıca 'enough big' yanlış -> 'big enough' doğru.",
    "sla": "Öbek içi konum ve sonuç yan tümcesi",
    "keywords": [
      {
        "en": "too (+ sıfat)",
        "tr": "aşırı / fazla (engel)"
      },
      {
        "en": "enough",
        "tr": "yeterince (sıfattan sonra!)"
      },
      {
        "en": "so ... that",
        "tr": "o kadar ... ki (+ sıfat)"
      },
      {
        "en": "such (a) ... that",
        "tr": "öyle bir ... ki (+ isim)"
      }
    ]
  },
  {
    "step": 15,
    "level": "B1",
    "title": "Düzensiz / Tuzak Zarflar ve Cümle İçi Zarf Konumu (hard vs. hardly / late vs. lately)",
    "formula": "good (sıfat) -> well (zarf) · fast/hard/late/early (hem sıfat hem zarf!) | hardly (neredeyse hiç!) · lately (son zamanlarda!)",
    "rule": "Çoğu sıfat '-ly' alarak zarf olur (quick -> quickly), ancak 'fast, hard, late, early' hiç ek almadan zarf görevinde kullanılır ('work hard', 'arrive late'). Bunlara '-ly' eklendiğinde anlam tamamen değişir: 'hardly' = neredeyse hiç, 'lately' = son günlerde, 'nearly' = neredeyse. Tarz zarfları nesneden sonra ('speak English fluently') gelir; fiil ile nesne arasına girmez!",
    "examples": [
      {
        "en": "She works really hard, so she hardly has any free time.",
        "tr": "Gerçekten çok sıkı çalışıyor, bu yüzden neredeyse hiç boş vakti yok."
      },
      {
        "en": "Have you seen Kerem lately? He arrived late yesterday.",
        "tr": "Son zamanlarda Kerem'i gördün mü? Dün geç geldi."
      }
    ],
    "trap": "'He studies hardly' derseniz 'Çok çalışıyor' değil, tam tersine 'Neredeyse hiç çalışmıyor' demiş olursunuz! 'He studies hard' doğrusudur.",
    "sla": "Biçim-anlam ayrışması",
    "id": 35,
    "keywords": [
      {
        "en": "good → well",
        "tr": "iyi → iyi biçimde"
      },
      {
        "en": "hard",
        "tr": "sıkı / zor"
      },
      {
        "en": "hardly",
        "tr": "neredeyse hiç!"
      },
      {
        "en": "late",
        "tr": "geç"
      },
      {
        "en": "lately",
        "tr": "son zamanlarda!"
      },
      {
        "en": "near / nearly",
        "tr": "yakın / neredeyse"
      },
      {
        "en": "fast",
        "tr": "hızlı (hem sıfat hem zarf)"
      }
    ]
  },
  {
    "id": 36,
    "step": 16,
    "level": "B1",
    "title": "Gelecek Biçimleri Karşılaştırması ve Geçmiş Alışkanlıklar (going to / Present Cont. / will & used to)",
    "formula": "Kanıt/Önceden Karar: be going to V1 · Randevu/Düzenleme: am/is/are V-ing · Anlık Karar/Tahmin: will V1 | Eskiden: used to V1",
    "rule": "Konuşma anından önce verilmiş niyetlerde ve gözle görülür kanıtlarda ('Look at those black clouds! It's going to rain') 'be going to'; saati/yeri belli kesinleşmiş kişisel programlarda Present Continuous ('I'm seeing the dentist at 4'); konuşma anında verilen kararlarda, sözlerde ve tahminlerde ('I think...') 'will' kullanılır. Geçmişte yapılıp artık bırakılmış alışkanlık ve durumlar 'used to + V1' ile anlatılır (soru/olumsuz: 'Did you use to...? / I didn't use to...').",
    "examples": [
      {
        "en": "There used to be an old cinema on this corner.",
        "tr": "Eskiden bu köşede eski bir sinema vardı (artık yok)."
      }
    ],
    "trap": "'Şimdiki alışkanlık' için 'I use to wake up early' diye bir yapı YOKTUR! Şimdiki alışkanlıkta 'I usually wake up early' kullanılır.",
    "sla": "Niyet ve zamansal kesit ayrımı",
    "keywords": [
      {
        "en": "be going to",
        "tr": "önceden plan / kanıt"
      },
      {
        "en": "will",
        "tr": "anlık karar / tahmin"
      },
      {
        "en": "used to (+ V1)",
        "tr": "eskiden yapardı"
      },
      {
        "en": "didn't use to",
        "tr": "eskiden yapmazdı"
      },
      {
        "en": "usually",
        "tr": "şimdiki alışkanlık"
      }
    ]
  },
  {
    "step": 16,
    "level": "B1",
    "title": "Zaman Edatları Karşılaştırması (for vs. during vs. while & by vs. until)",
    "formula": "for + süre (for two hours) · during + isim (during the film) · while + cümle/V-ing (while watching) | until (o ana dek sürer) · by (en geç o anda biter)",
    "rule": "'Ne kadar süre?' sorusuna 'for', 'Hangi etkinlik sırasında?' sorusuna isimle 'during', cümleyle 'while' cevap verir. Bir durumun bitiş noktasına dek kesintisiz devam etmesi 'until / till', bir işin son teslim sınırı ise 'by' ile ifade edilir.",
    "examples": [
      {
        "en": "He fell asleep during the flight (= while he was flying).",
        "tr": "Uçuş sırasında (uçarken) uyuyakaldı."
      },
      {
        "en": "I'll stay here until 5 p.m., and I must submit the report by 5 p.m.",
        "tr": "Saat 5'e kadar burada kalacağım ve raporu en geç 5'e kadar teslim etmeliyim."
      }
    ],
    "trap": "'during two weeks' YANLIŞ -> 'for two weeks' DOĞRU. 'Return the book until Friday' YANLIŞ -> 'by Friday' DOĞRU.",
    "sla": "Zaman sınırları ve edat/bağlaç ayrımı",
    "id": 37,
    "keywords": [
      {
        "en": "for (+ süre)",
        "tr": "boyunca (2 saat)"
      },
      {
        "en": "during (+ isim)",
        "tr": "sırasında (uçuşta)"
      },
      {
        "en": "while (+ cümle)",
        "tr": "-iken (yürürken)"
      },
      {
        "en": "until / till",
        "tr": "-e kadar (sürer)"
      },
      {
        "en": "by",
        "tr": "en geç -e kadar (son sınır)"
      }
    ]
  },
  {
    "id": 38,
    "step": 16,
    "level": "B1",
    "title": "Geçmişte Süreklilik ve Olay Örgüsü (Past Continuous vs. Past Simple)",
    "formula": "While + was/were V-ing (arka plan), Özne + V2 (bölen olay) | When + V2, was/were V-ing",
    "rule": "Geçmişte belli bir anda devam etmekte olan uzun arka plan eylem 'was/were + V-ing', onu yarıda kesen veya üstüne binen kısa/tamamlanmış olay 'Past Simple (V2)' ile kurulur. Arka arkaya gerçekleşen olayların hepsi Past Simple olur.",
    "examples": [
      {
        "en": "While I was crossing the street, someone called my name.",
        "tr": "Karşıdan karşıya geçiyorken biri adımı seslendi."
      }
    ],
    "trap": "Geçmişteki uzun süreli kalıcı durumlar için 'was knowing / was living for 10 years' yerine Past Simple kullanılır.",
    "sla": "Zamansal görünüş (aspect) çerçevesi",
    "keywords": [
      {
        "en": "was / were + V-ing",
        "tr": "-yordu (arka plan)"
      },
      {
        "en": "while",
        "tr": "-iken"
      },
      {
        "en": "when",
        "tr": "-dığında"
      },
      {
        "en": "suddenly",
        "tr": "aniden"
      },
      {
        "en": "all evening",
        "tr": "tüm akşam boyunca"
      }
    ]
  },
  {
    "id": 39,
    "step": 17,
    "level": "B1",
    "title": "Deneyim ve Şimdiki Sonuç Zamanı (Present Perfect Simple: have / has + V3)",
    "formula": "Özne + have/has (not) + V3 | İpuçları: just, already, yet, ever, never, recently, so far, this week",
    "rule": "Geçmişte ne zaman olduğu değil, 1) şu anki gözle görülür sonucu ('I've spilled coffee' = yer hala ıslak), 2) hayat tecrübesi ('Have you ever ridden a horse?') veya 3) henüz bitmemiş zaman dilimindeki sayı ('I've sent four emails this morning') önemli olduğunda kullanılır. 'gone to' (gitti, hala orada) ile 'been to' (bulundu, geri döndü) ayrımına dikkat edilir.",
    "examples": [
      {
        "en": "She isn't in the office; she has gone to Ankara. / Have you ever been to Ankara?",
        "tr": "Ofiste değil; Ankara'ya gitti (hala orada). / Hiç Ankara'da bulundun mu?"
      }
    ],
    "trap": "Cümlede 'yesterday, last week, two days ago, in 2020, when I was a child' gibi BİTMİŞ zaman zarfı varsa Present Perfect KESİNLİKLE YASAKTIR -> Past Simple kullanın!",
    "sla": "L1 Türkçede karşılığı olmayan görünüş",
    "keywords": [
      {
        "en": "have / has + V3",
        "tr": "Present Perfect"
      },
      {
        "en": "just",
        "tr": "az önce"
      },
      {
        "en": "already",
        "tr": "çoktan"
      },
      {
        "en": "yet",
        "tr": "henüz (soru/olumsuz)"
      },
      {
        "en": "ever / never",
        "tr": "hiç / asla"
      },
      {
        "en": "recently",
        "tr": "son zamanlarda"
      },
      {
        "en": "so far",
        "tr": "şimdiye dek"
      },
      {
        "en": "been to / gone to",
        "tr": "bulundu / gitti (orada)"
      }
    ]
  },
  {
    "id": 40,
    "step": 17,
    "level": "B1",
    "title": "Süreç Zamanı ve Tam Yardımcı Fiil Ters Çevirme (Present Perfect Continuous & for / since)",
    "formula": "have/has been + V-ing | for + süre (for three years) · since + başlangıç noktası (since Monday / since I moved)",
    "rule": "Geçmişte başlayıp şu ana kadar kesintisiz süren veya az önce bitip izi kalan süreçlerde 'have/has been V-ing' kullanılır ('How long have you been waiting?'). Durum fiilleriyle (know, have, be) süreç anlatılırken Continuous yerine Simple kullanılır ('We have known each other since 2018').",
    "examples": [
      {
        "en": "It has been raining since morning, and the streets are flooded.",
        "tr": "Sabahtan beri yağmur yağıyor ve sokakları su bastı."
      }
    ],
    "trap": "Türkçede '3 yıldır burada yaşıyorum' şimdiki zamanla söylenir; İngilizcede 'I am living here for 3 years' YANLIŞTIR -> 'I have lived / have been living here for 3 years' DOĞRUDUR!",
    "sla": "İşlenebilirlik Evre 3 Zirvesi",
    "keywords": [
      {
        "en": "have / has been V-ing",
        "tr": "süregelen eylem"
      },
      {
        "en": "for",
        "tr": "-dır (süre)"
      },
      {
        "en": "since",
        "tr": "-den beri (başlangıç)"
      },
      {
        "en": "How long...?",
        "tr": "Ne zamandır?"
      },
      {
        "en": "all day",
        "tr": "bütün gün"
      }
    ]
  },
  {
    "id": 41,
    "step": 18,
    "level": "B1",
    "title": "Şimdiki Zaman Çıkarım Modalları ve had better (Present Deduction: must / can't / might be)",
    "formula": "Güçlü olumlu tahmin (%95): must be · Güçlü olumsuz tahmin (%95 imkansız!): can't be · Olasılık (%50): may/might/could be (+ V-ing)",
    "rule": "Eldeki kanıta bakarak şu an hakkında mantıksal çıkarım yaparken kullanılır. Olumsuz çıkarımda 'mustn't be' değil 'can't be' ('olamaz!') kullanılır. Ayrıca somut ve acil bir durumda aksi halde kötü sonuç doğacak tavsiyelerde 'had better ('d better) + V1 / had better not + V1' kullanılır.",
    "examples": [
      {
        "en": "He worked a 14-hour shift; he must be exhausted. / That can't be true!",
        "tr": "14 saat vardiya çalıştı; çok bitkin olmalı. / Bu doğru olamaz!"
      },
      {
        "en": "We'd better leave now, or we'll miss the last ferry.",
        "tr": "Şimdi çıksak iyi olur, yoksa son vapuru kaçıracağız."
      }
    ],
    "trap": "'had better' geçmiş zaman DEĞİLDİR; şimdiki/gelecek uyarıdır ve 'to' almaz ('You'd better go').",
    "sla": "Bilgisel (epistemic) kiplik",
    "keywords": [
      {
        "en": "must be",
        "tr": "kesin öyledir (%95)"
      },
      {
        "en": "can't be",
        "tr": "olamaz! (%95 olumsuz)"
      },
      {
        "en": "may / might / could be",
        "tr": "olabilir (%50)"
      },
      {
        "en": "had better ('d better)",
        "tr": "yapsan iyi olur (uyarı)"
      },
      {
        "en": "had better not",
        "tr": "yapmasan iyi olur"
      }
    ]
  },
  {
    "id": 42,
    "step": 18,
    "level": "B1",
    "title": "Değil mi? Eklenti Soruları ve Kısa Katılma Kalıpları (Question Tags & So do I / Neither do I)",
    "formula": "Olumlu cümle, olumsuz yardımcı? · Olumsuz cümle, olumlu yardımcı? | Olumlu katılma: So + yardımcı + Özne · Olumsuz katılma: Neither/Nor + yardımcı + Özne",
    "rule": "Ana cümlenin yardımcı fiili ters kutupta sona eklenir ('You speak Spanish, don't you?', 'She hasn't called, has she?'). Özel istisnalar: 'I am late, aren't I?', 'Let's go, shall we?', 'Open the door, will you?'. Biri 'I love jazz' dediğinde 'Ben de' için 'So do I'; 'I didn't sleep well' dediğinde 'Ben de (uyuyamadım)' için 'Neither did I' (veya 'I didn't either') kullanılır.",
    "examples": [
      {
        "en": "You've met Deniz before, haven't you? — Yes, and I really liked her. — So did I!",
        "tr": "Deniz'le daha önce tanışmıştın, değil mi? — Evet ve onu çok sevdim. — Ben de!"
      }
    ],
    "trap": "Olumsuz bir cümleye katılırken 'Me too' veya 'So do I' kullanmayın; 'Neither do/am/can I' veya 'Me neither' kullanın.",
    "sla": "Etkileşimsel yardımcı fiil kopyalama",
    "keywords": [
      {
        "en": "don't you? / isn't it?",
        "tr": "değil mi?"
      },
      {
        "en": "aren't I?",
        "tr": "değil miyim? (I am)"
      },
      {
        "en": "shall we?",
        "tr": "yapalım mı? (Let's)"
      },
      {
        "en": "So do I / So am I",
        "tr": "Ben de (olumlu)"
      },
      {
        "en": "Neither do I / Nor am I",
        "tr": "Ben de (olumsuz)"
      }
    ]
  },
  {
    "step": 18,
    "level": "B1",
    "title": "Eksik Zamanlarda Yetenek ve Tek Seferlik Geçmiş Başarı (be able to / managed to vs. could)",
    "formula": "Gelecek/Perfect/Mastar: will be able to · have been able to · want to be able to | Tek seferlik zor geçmiş başarı: was/were able to / managed to (could OLMAZ!)",
    "rule": "'can' kip fiilinin gelecek, Present Perfect veya mastar hali yoktur; bu boşlukları 'be able to' doldurur. Ayrıca geçmişte genel bir yetenek için 'could' ('When I was ten, I could swim fast') kullanılırken, geçmişte tek bir özel durumda zorlukla elde edilen başarıda olumlu 'could' KULLANILAMAZ; 'was/were able to' veya 'managed to' zorunludur (olumsuz 'couldn't' ise her iki durumda da geçerlidir!).",
    "examples": [
      {
        "en": "The fire spread quickly, but everyone was able to / managed to escape. (NOT: could escape)",
        "tr": "Yangın hızla yayıldı ama herkes kaçmayı başardı."
      },
      {
        "en": "I haven't been able to reach him since Tuesday.",
        "tr": "Salıdan beri ona ulaşamadım."
      }
    ],
    "trap": "'Dün sınavı geçebildim' cümlesini 'I could pass the exam yesterday' diye kurmayın -> 'I managed to / was able to pass'!",
    "sla": "Yetenek vs. gerçekleşmiş eylem ayrımı",
    "id": 43,
    "keywords": [
      {
        "en": "be able to",
        "tr": "-ebilmek (tüm zamanlar)"
      },
      {
        "en": "will be able to",
        "tr": "-ebilecek"
      },
      {
        "en": "have been able to",
        "tr": "-ebildi"
      },
      {
        "en": "was / were able to",
        "tr": "başardı (tek seferlik)"
      },
      {
        "en": "managed to",
        "tr": "güçlükle başardı"
      },
      {
        "en": "succeeded in (+ V-ing)",
        "tr": "başarılı oldu"
      }
    ]
  },
  {
    "id": 44,
    "step": 19,
    "level": "B1",
    "title": "Zaman, Sebep, Sonuç ve Amaç Yan Cümleleri (Time, Reason & Purpose Clauses)",
    "formula": "Zaman: when, as soon as, until, before, after, once (+ Geniş Zaman -> Gelecek!) | Amaç: to V1 / in order (not) to V1 / so that + Özne + can/could/will",
    "rule": "Zaman yan tümcelerinde geleceği anlatırken bile 'will' KULLANILMAZ; geniş zaman (veya eylemin tamamlandığını vurgulamak için Present Perfect: 'Once I have finished...') kullanılır. Bir nesnenin genel kullanım amacı 'for + V-ing' ('a knife for cutting bread'), bir kişinin eylem amacı ise 'to + V1' ('I went out to buy bread') ile söylenir.",
    "examples": [
      {
        "en": "I'll send you the link as soon as the meeting finishes.",
        "tr": "Toplantı biter bitmez sana bağlantıyı göndereceğim."
      },
      {
        "en": "She spoke quietly so that she wouldn't wake the baby.",
        "tr": "Bebeği uyandırmamak için alçak sesle konuştu."
      }
    ],
    "trap": "'Ekmek almak için çıktım' cümlesini 'for buy bread' veya 'for buying bread' diye kurmayın -> 'to buy bread'!",
    "sla": "İşlenebilirlik Evre 4 (Yan Cümle)",
    "keywords": [
      {
        "en": "as soon as",
        "tr": "-ir -mez"
      },
      {
        "en": "once",
        "tr": "bir kez ... olunca"
      },
      {
        "en": "until",
        "tr": "-e kadar"
      },
      {
        "en": "in order (not) to",
        "tr": "-mek/-memek için"
      },
      {
        "en": "so that",
        "tr": "-sın diye (+ cümle)"
      },
      {
        "en": "because / since",
        "tr": "-dığı için"
      }
    ]
  },
  {
    "step": 19,
    "level": "B1",
    "title": "Benzetme, Görev ve Gerçek Dışı Görünüm (like vs. as & as if / as though)",
    "formula": "Benzetme (gibi): like + İsim/Zamir · Görev/Rol (olarak) veya Bağlaç: as + Meslek / Cümle | as if / as though + V2 / had V3 (mış gibi)",
    "rule": "'like' edattır ve benzetme yapar ('This house is like a palace'). 'as' ise bir kişinin/nesnenin gerçek işlevini anlatır ('She works as a pilot' = o gerçekten pilottur; 'works like a pilot' = pilot değil ama onun gibi çalışıyor!) veya arkasına cümle alır ('Do as I say'). 'as if / as though' gerçek dışı benzetmelerde zamanı bir derece geriye çeker ('He talks as if he knew everything' = aslında bilmiyor).",
    "examples": [
      {
        "en": "I used my jacket as a pillow. / Everything happened just as you predicted.",
        "tr": "Ceketimi yastık olarak kullandım. / Her şey tıpkı tahmin ettiğin gibi oldu."
      },
      {
        "en": "She looked at me as though we had never met before.",
        "tr": "Bana daha önce hiç tanışmamışız gibi baktı."
      }
    ],
    "trap": "Meslek söylerken 'I work like an engineer' değil 'I work as an engineer' kullanılır.",
    "sla": "Rol vs. benzetme semantiği",
    "id": 45,
    "keywords": [
      {
        "en": "like (+ isim)",
        "tr": "gibi (benzetme)"
      },
      {
        "en": "as (+ meslek/cümle)",
        "tr": "olarak / tıpkı ... gibi"
      },
      {
        "en": "as if / as though",
        "tr": "-mış gibi"
      },
      {
        "en": "such as",
        "tr": "gibi (örnekleme)"
      }
    ]
  },
  {
    "id": 46,
    "step": 20,
    "level": "B1",
    "title": "Zıtlık Bağlaçları (although / even though vs. despite / in spite of vs. however)",
    "formula": "although / even though / though + Tam Cümle (Özne + Fiil) | despite / in spite of + İsim / V-ing / the fact that + Cümle",
    "rule": "Anlamları aynı ('-e rağmen') olsa da dilbilgisel kalıpları farklıdır: 'although' tam cümle alır, 'despite' ve 'in spite of' edat öbeği olduğu için isim veya V-ing alır! 'however' ise iki ayrı cümle arasında noktalı virgül veya noktadan sonra virgülle ('... . However, ...') kullanılır.",
    "examples": [
      {
        "en": "Although it was raining heavily, they continued the match. (= Despite the heavy rain, ...)",
        "tr": "Şiddetli yağmur yağmasına rağmen maça devam ettiler."
      }
    ],
    "trap": "'despite of' YANLIŞTIR! Ya 'despite' (of yok!) ya da 'in spite of' kullanılır.",
    "sla": "Bağlaç vs. edat alt-kategorizasyonu",
    "keywords": [
      {
        "en": "although",
        "tr": "-e rağmen (+ cümle)"
      },
      {
        "en": "even though",
        "tr": "-mesine rağmen (güçlü)"
      },
      {
        "en": "though",
        "tr": "gerçi / -e rağmen"
      },
      {
        "en": "despite (+ isim/V-ing)",
        "tr": "-e rağmen (of yok!)"
      },
      {
        "en": "in spite of (+ isim/V-ing)",
        "tr": "-e rağmen"
      },
      {
        "en": "however",
        "tr": "ancak / bununla birlikte"
      }
    ]
  },
  {
    "id": 47,
    "step": 20,
    "level": "B1",
    "title": "Gerçek Koşul Yapıları ve Şart Bağlaçları (Zero & First Conditionals + unless / in case / as long as)",
    "formula": "Type 0 (Genel doğa/kural): If + Present, Present · Type 1 (Gerçek gelecek olasılık): If + Present, will/can/may/imperative | unless (= if...not) · in case (önlem)",
    "rule": "'unless' = '-medikçe / eğer ... olmazsa' demektir ve kendi içinde zaten olumsuzdur. 'in case' ile 'if' aynı değildir! 'I'll buy water in case we get thirsty' = susamadan ÖNCE tedbir olarak şimdi alacağım; 'I'll buy water if we get thirsty' = susadığımız zaman alacağım.",
    "examples": [
      {
        "en": "You won't see any progress unless you practice consistently.",
        "tr": "Düzenli pratik yapmadıkça ilerleme göremezsin."
      },
      {
        "en": "Write down the address in case your phone battery dies.",
        "tr": "Telefonunun şarjı biter diye adresi bir yere yaz."
      }
    ],
    "trap": "'unless' yan cümlesine bir daha 'don't / won't' eklemeyin ('Unless you don't hurry' yanlış -> 'Unless you hurry').",
    "sla": "Koşullu yan tümce işlemlemesi",
    "keywords": [
      {
        "en": "if",
        "tr": "eğer"
      },
      {
        "en": "unless",
        "tr": "-medikçe (= if not)"
      },
      {
        "en": "in case",
        "tr": "olur diye (tedbir)"
      },
      {
        "en": "as long as",
        "tr": "-dığı sürece"
      },
      {
        "en": "provided that",
        "tr": "şartıyla"
      }
    ]
  },
  {
    "id": 48,
    "step": 20,
    "level": "B1",
    "title": "Varsayımsal Şimdiki / Gelecek Koşul (Second Conditional: If + Past Simple, would / could + V1)",
    "formula": "If + Özne + V2 (were), Özne + would / could / might + V1",
    "rule": "Şu anki gerçeğin tersini hayal ederken veya gerçekleşme ihtimali düşük varsayımlarda kullanılır. Fiil biçim olarak Past Simple (V2) görünse de ANLAM ŞİMDİ VEYA GELECEKTİR! Resmi ve standart dilde 'be' fiili tüm öznelerle (I/he/she/it dahil) 'were' olarak tercih edilir ('If I were you...').",
    "examples": [
      {
        "en": "If public transit were faster here, fewer people would drive to work.",
        "tr": "Burada toplu taşıma daha hızlı olsaydı (şu an değil), işe daha az insan arabayla giderdi."
      }
    ],
    "trap": "'If' bulunan yan cümleye (kibar rica kalıpları hariç) 'would' koymayın: 'If I would have money' YANLIŞ -> 'If I had money, I would...' DOĞRU.",
    "sla": "Zamansal kaymayla gerçek dışılık kodlama",
    "keywords": [
      {
        "en": "If I were you...",
        "tr": "Senin yerinde olsaydım"
      },
      {
        "en": "would (+ V1)",
        "tr": "-erdi / -ardı"
      },
      {
        "en": "could (+ V1)",
        "tr": "-ebilirdi"
      },
      {
        "en": "might (+ V1)",
        "tr": "belki -erdi"
      },
      {
        "en": "imagine / suppose",
        "tr": "farz et ki"
      }
    ]
  },
  {
    "id": 49,
    "step": 21,
    "level": "B1",
    "title": "Tanımlayıcı İlgi Tümcecikleri ve Zamir Düşürme (Defining Relative Clauses)",
    "formula": "İnsan: who/that · Nesne: which/that · İyelik: whose (+ isim) · Yer: where (+ tam cümle) · Zaman: when",
    "rule": "İsmin hangi kişi veya nesne olduğunu ayırt eden zorunlu sıfat yan cümlesidir; virgül KULLANILMAZ. İlgi zamiri yan cümlenin NESNESİ konumundaysa (arkasından yeni bir özne geliyorsa) 'who/which/that' tamamen düşürülebilir ('the film [that] we watched'). Edatlar cümlenin sonuna atılır ('the friend I traveled with').",
    "examples": [
      {
        "en": "That's the researcher whose paper won the award.",
        "tr": "Makalesi ödül kazanan araştırmacı o."
      },
      {
        "en": "Is this the café where we met? (= the café which we visited!)",
        "tr": "Tanıştığımız kafe burası mı? (Dikkat: 'visit' yer değil nesne ister -> 'which', 'where' değil!)."
      }
    ],
    "trap": "İlgi tümceciğinin içinde zamiri ikinci kez tekrar etmeyin! 'The book that I read IT yesterday' YANLIŞ -> 'The book that I read yesterday' DOĞRU.",
    "sla": "L1 Türkçe Sola Dallanmadan Sağa Dallanmaya Geçiş",
    "keywords": [
      {
        "en": "who",
        "tr": "ki (insan)"
      },
      {
        "en": "which",
        "tr": "ki (nesne/hayvan)"
      },
      {
        "en": "that",
        "tr": "ki (insan/nesne)"
      },
      {
        "en": "whose (+ isim)",
        "tr": "ki onun (iyelik)"
      },
      {
        "en": "where",
        "tr": "ki orada (yer)"
      },
      {
        "en": "when",
        "tr": "ki o zaman"
      }
    ]
  },
  {
    "id": 50,
    "step": 21,
    "level": "B1",
    "title": "Ek Bilgi Veren İlgi Tümcecikleri ve Tüm-Cümle 'which' (Non-defining Relative Clauses)",
    "formula": "Belirli İsim, + who / which / whose / where (ASLA 'that' olmaz ve zamir düşmez!) + , ...",
    "rule": "Zaten kim/ne olduğu belli olan bir isme (özel isimler, my father, this company) parantez içi ekstra bilgi ekler; iki virgül arasına alınır ve 'that' KULLANILAMAZ. Ayrıca virgülden sonra gelen ', which...' tek bir kelimeyi değil, kendisinden önceki BÜTÜN CÜMLEYİ niteleyebilir ('ki bu durum...').",
    "examples": [
      {
        "en": "Prof. Yılmaz, who founded the lab in 2010, is retiring next month.",
        "tr": "Laboratuvarı 2010'da kuran Prof. Yılmaz gelecek ay emekli oluyor."
      },
      {
        "en": "The flight was canceled without notice, which made everyone furious.",
        "tr": "Uçuş haber verilmeden iptal edildi, ki bu da herkesi çileden çıkardı."
      }
    ],
    "trap": "Tüm cümleyi nitelerken ', what...' kullanmayın -> daima ', which...' kullanın!",
    "sla": "Söylem içi ikincil önerme bağlama",
    "keywords": [
      {
        "en": ", who ...",
        "tr": "ek bilgi (insan)"
      },
      {
        "en": ", which ...",
        "tr": "ek bilgi / tüm cümle!"
      },
      {
        "en": ", whose ...",
        "tr": "ek bilgi (iyelik)"
      },
      {
        "en": ", where ...",
        "tr": "ek bilgi (yer)"
      }
    ]
  },
  {
    "id": 51,
    "step": 22,
    "level": "B2",
    "title": "İsim Tümcecikleri ve Gömülü Sorular (Noun Clauses & Embedded Questions — Ters Çevirme İptali)",
    "formula": "Ana Cümle + that / Wh- / whether / if + ÖZNE + YÜKLEM (Düz Cümle Sırası!)",
    "rule": "Bir soru başka bir cümlenin nesnesi veya öznesi haline geldiğinde soru ters çevirmesi İPTAL EDİLİR; 'do/does/did' kalkar ve fiil düz olumlu cümle gibi çekimlenir! Evet/hayır soruları gömülürken 'whether (... or not)' veya 'if' kullanılır (özne konumunda ve edatlardan sonra sadece 'whether' geçerlidir: 'It depends on whether...').",
    "examples": [
      {
        "en": "Could you tell me where the conference hall is? (NOT: where is the conference hall)",
        "tr": "Konferans salonunun nerede olduğunu söyleyebilir misiniz?"
      },
      {
        "en": "Whether they accept the offer or not remains unclear.",
        "tr": "Teklifi kabul edip etmeyecekleri hala belirsiz."
      }
    ],
    "trap": "'Do you know what time does it start?' en yaygın B1->B2 geçiş hatasıdır -> 'Do you know what time it starts?' doğrusudur!",
    "sla": "İşlenebilirlik Evre 5 (En üst sözdizimi basamağı!)",
    "keywords": [
      {
        "en": "whether (... or not)",
        "tr": "-ıp -madığı"
      },
      {
        "en": "if",
        "tr": "-ıp -madığı (nesne)"
      },
      {
        "en": "that",
        "tr": "-dığı / -mesi"
      },
      {
        "en": "Could you tell me...",
        "tr": "Söyleyebilir misiniz..."
      },
      {
        "en": "I wonder...",
        "tr": "Merak ediyorum..."
      }
    ]
  },
  {
    "step": 22,
    "level": "B2",
    "title": "'-ever' Bileşik Yan Tümceleri ve 'no matter' Yapıları (whatever / whoever / however)",
    "formula": "whatever, whoever, whichever, whenever, wherever + Düz Cümle | however + Sıfat/Zarf + Özne + Fiil (= no matter how + Sıfat/Zarf)",
    "rule": "'Ne olursa olsun / kim gelirse gelsin / ne kadar zor olursa olsun' anlamında koşul-taviz yan cümlesi veya isim tümceciği kurar. Özellikle 'however' bu anlamdayken kendisinden hemen sonra mutlaka nitelediği sıfat veya zarfı yanına çeker ('However hard he tries...').",
    "examples": [
      {
        "en": "Whoever finishes first will get the prize. / Call me whenever you need.",
        "tr": "İlk kim bitirirse ödülü alacak. / Ne zaman ihtiyacın olursa beni ara."
      },
      {
        "en": "However complicated the problem seems (= No matter how complicated it seems), stay calm.",
        "tr": "Sorun ne kadar karmaşık görünürse görünsün sakin kal."
      }
    ],
    "trap": "'No matter how' ile 'however' kalıbını birleştirip 'No matter however...' demeyin; ikisinden yalnızca birini seçin.",
    "sla": "Evrensel niceleme yan tümceleri",
    "id": 52,
    "keywords": [
      {
        "en": "whatever",
        "tr": "her ne ... olursa olsun"
      },
      {
        "en": "whoever",
        "tr": "her kim ... olursa olsun"
      },
      {
        "en": "whichever",
        "tr": "hangisi olursa olsun"
      },
      {
        "en": "whenever",
        "tr": "ne zaman olursa olsun"
      },
      {
        "en": "wherever",
        "tr": "her nerede olursa olsun"
      },
      {
        "en": "however (+ sıfat/zarf)",
        "tr": "ne kadar ... olursa olsun"
      },
      {
        "en": "no matter what/how",
        "tr": "ne ... olursa olsun"
      }
    ]
  },
  {
    "id": 53,
    "step": 23,
    "level": "B2",
    "title": "Dolaylı Anlatım ve Raporlama Fiilleri (Reported Speech & Reporting Verbs)",
    "formula": "say (to sb) that vs. tell sb that | Zaman Kayması (Backshift): Present->Past, Past/Pres.Perf.->Past Perf., will->would, can->could | ask + (nesne) + if/Wh- + Düz Sıra",
    "rule": "Aktarma fiili geçmişteyse ('She said / told me / asked'), içerideki zamanlar bir derece geçmişe ve zaman/yer zarfları bağlama göre kayar (tomorrow -> the next day, here -> there, this -> that). Emirler aktarılırken 'tell/ask sb (not) to V1' kullanılır ('The doctor told me not to smoke'). Raporlama fiillerinin özel kalıpları vardır: promise/refuse/offer + to V1; admit/deny/suggest + V-ing; accuse sb of V-ing; apologize for V-ing.",
    "examples": [
      {
        "en": "He asked me whether I had received his message the day before.",
        "tr": "Bir önceki gün mesajını alıp almadığımı bana sordu."
      },
      {
        "en": "She denied leaking the confidential document.",
        "tr": "Gizli belgeyi sızdırdığını inkar etti."
      }
    ],
    "trap": "'He said me...' YANLIŞTIR! Nesne varsa ya 'He told me...' ya da 'He said to me...' kullanılır. 'tell' ise nesnesiz kullanılmaz.",
    "sla": "Bakış açısı (deixis) ve zaman kaydırma",
    "keywords": [
      {
        "en": "say (to sb) that",
        "tr": "söylemek"
      },
      {
        "en": "tell sb that",
        "tr": "birine anlatmak"
      },
      {
        "en": "ask sb if/whether",
        "tr": "birine sormak"
      },
      {
        "en": "claim",
        "tr": "iddia etmek"
      },
      {
        "en": "admit (+ V-ing)",
        "tr": "itiraf/kabul etmek"
      },
      {
        "en": "deny (+ V-ing)",
        "tr": "inkar etmek"
      },
      {
        "en": "warn sb not to",
        "tr": "uyarmak"
      },
      {
        "en": "remind sb to",
        "tr": "hatırlatmak"
      }
    ]
  },
  {
    "id": 54,
    "step": 24,
    "level": "B2",
    "title": "Tüm Zamanlarda Edilgen Çatı (Passive Voice)",
    "formula": "Nesne + be (zamana göre çekimli: am/is/are, was/were, is being, was being, have/has been, had been, will be, Modal be) + V3 (+ by eden)",
    "rule": "İşi yapanın bilinmediği, önemsiz olduğu veya asıl odağın 'etkilenen nesne / süreç' olduğu bilimsel, resmi ve haber metinlerinde kullanılır. Yalnızca geçişli (nesne alabilen) fiiller edilgen yapılır; arrive, happen, die, exist, seem gibi geçişsiz fiiller ASLA edilgen olamaz ('was happened' diye bir yapı yoktur!).",
    "examples": [
      {
        "en": "The bridge is currently being repaired, so traffic is being diverted.",
        "tr": "Köprü şu anda onarılıyor, bu yüzden trafik yönlendiriliyor."
      },
      {
        "en": "All applications must be submitted before midnight.",
        "tr": "Tüm başvurular gece yarısından önce teslim edilmelidir."
      }
    ],
    "trap": "'A strange thing was happened' YANLIŞ -> 'A strange thing happened' DOĞRU!",
    "sla": "VanPatten İlk İsim İlkesi'ni Aşma",
    "keywords": [
      {
        "en": "be + V3",
        "tr": "edilgen temel kalıp"
      },
      {
        "en": "is being + V3",
        "tr": "şu an yapılıyor"
      },
      {
        "en": "has been + V3",
        "tr": "yapıldı (sonuç)"
      },
      {
        "en": "will be + V3",
        "tr": "yapılacak"
      },
      {
        "en": "must be + V3",
        "tr": "yapılmalı"
      },
      {
        "en": "by (+ eden)",
        "tr": "tarafından"
      }
    ]
  },
  {
    "id": 55,
    "step": 24,
    "level": "B2",
    "title": "Kişisiz / Mesafeli Haber Edilgeni (Impersonal & Reporting Passive: It is said / He is thought to...)",
    "formula": "It is said/believed/expected/reported that + Cümle === Özne + is said/believed + to V1 (şimdi/genel) / to have V3 (geçmiş!)",
    "rule": "Akademik yazılarda ve haber dilinde iddianın sorumluluğunu üstlenmeden nesnel aktarım sağlar. Yan cümledeki eylem ana cümleden daha önce olmuşsa 'to have + V3' (Perfect Infinitive) kullanılır.",
    "examples": [
      {
        "en": "The suspect is believed to have fled the country last week.",
        "tr": "Şüphelinin geçen hafta ülkeden kaçtığına inanılıyor."
      },
      {
        "en": "Inflation is expected to fall in the third quarter.",
        "tr": "Enflasyonun üçüncü çeyrekte düşmesi bekleniyor."
      }
    ],
    "trap": "Geçmişteki bir olayı bağlarken 'is believed to flee last week' değil, zaman farkını gösteren 'to have fled' kullanılır.",
    "sla": "Yükseltme (Subject-to-Subject Raising)",
    "keywords": [
      {
        "en": "It is said that...",
        "tr": "... söylenir"
      },
      {
        "en": "It is believed that...",
        "tr": "... inanılır"
      },
      {
        "en": "is thought to (+ V1)",
        "tr": "... olduğu düşünülüyor"
      },
      {
        "en": "is alleged to have (+ V3)",
        "tr": "... yaptığı iddia ediliyor"
      },
      {
        "en": "is expected to",
        "tr": "... bekleniyor"
      }
    ]
  },
  {
    "id": 56,
    "step": 25,
    "level": "B2",
    "title": "Ettirgen Yapılar (Causatives: have/get sth done & make / let / help)",
    "formula": "Profesyonel hizmet: have / get + Nesne + V3 | Kişiye yaptırma: have sb V1 · get sb to V1 · make sb V1 (zorlamak - edilgende: be made to V1!) · let sb V1 (izin)",
    "rule": "'I cut my hair' kendim kestim demektir; berbere kestirdiysem 'I had/got my hair cut' kullanılır! Beklenmedik olumsuz deneyimlerde de kullanılır ('He had his passport stolen'). Kişi üzerinden ettirgende 'make' ve 'have' yalın fiil ('made me wait'), 'get' ise 'to V1' ('got him to sign') alır.",
    "examples": [
      {
        "en": "We're having the roof insulated next week.",
        "tr": "Gelecek hafta çatıya yalıtım yaptırıyoruz."
      },
      {
        "en": "They made us wait outside -> We were made to wait outside.",
        "tr": "Bizi dışarıda beklettiler (Edilgen olunca 'to' geri döner!)."
      }
    ],
    "trap": "'let' fiilinin edilgeni yoktur ('was let go' deyimi hariç); edilgende 'be allowed to V1' kullanılır.",
    "sla": "Üç-üyeli ettirgen argüman yapısı",
    "keywords": [
      {
        "en": "have sth done",
        "tr": "bir şeyi yaptırmak"
      },
      {
        "en": "get sth done",
        "tr": "yaptırmak (günlük)"
      },
      {
        "en": "make sb V1",
        "tr": "birini zorlamak"
      },
      {
        "en": "be made to V1",
        "tr": "zorunlu bırakılmak"
      },
      {
        "en": "let sb V1",
        "tr": "izin vermek"
      },
      {
        "en": "get sb to V1",
        "tr": "ikna edip yaptırmak"
      }
    ]
  },
  {
    "step": 25,
    "level": "B2",
    "title": "Fiil + Nesne + Mastar ve Algı Fiilleri (want/allow sb to V1 & see/hear sb V1 vs. V-ing)",
    "formula": "want / ask / tell / advise / allow / expect / persuade + NESNE + (not) to V1 | see / hear / watch / notice + Nesne + V1 (tamamı) vs. V-ing (bir kısmı)",
    "rule": "İngilizcede 'want that you go' diye bir yapı KESİNLİKLE YOKTUR! İstek, izin, tavsiye ve beklenti fiilleri nesne + 'to V1' alır ('She advised us not to wait'). Ancak 'advise, allow, permit, recommend' fiillerinden sonra kişi nesnesi YOKSA doğrudan V-ing gelir ('They don't allow parking here' vs. 'They don't allow visitors to park here'). Algı fiillerinde yalın fiil olayın başından sonuna görüldüğünü, V-ing ise ortasında yakalandığını gösterir.",
    "examples": [
      {
        "en": "I want you to be honest with me.",
        "tr": "Bana karşı dürüst olmanı istiyorum ('I want that you...' YASAK!)."
      },
      {
        "en": "I saw him cross the street (baştan sona) vs. crossing the street (geçerken).",
        "tr": "Görünüş farkı yalın fiil ile -ing arasında kodlanır."
      }
    ],
    "trap": "Türkçedeki 'gelmeni istiyorum' yapısını 'that' ile değil daima 'want you to come' ile kurun!",
    "sla": "Nesne-kontrollü mastar tamamlayıcıları",
    "id": 57,
    "keywords": [
      {
        "en": "want sb to V1",
        "tr": "birinin yapmasını istemek"
      },
      {
        "en": "allow sb to V1",
        "tr": "izin vermek"
      },
      {
        "en": "advise sb to V1",
        "tr": "tavsiye etmek"
      },
      {
        "en": "expect sb to V1",
        "tr": "beklemek"
      },
      {
        "en": "persuade sb to V1",
        "tr": "ikna etmek"
      },
      {
        "en": "see/hear sb V1",
        "tr": "baştan sona görmek"
      },
      {
        "en": "see/hear sb V-ing",
        "tr": "yaparken görmek"
      }
    ]
  },
  {
    "id": 58,
    "step": 26,
    "level": "B2",
    "title": "İsim-Fiil, Mastar Tamamlayıcıları ve Anlam Değiştiren Fiiller (Gerunds & Infinitives)",
    "formula": "V + V-ing (enjoy, avoid, mind, suggest, risk) · V + to V1 (decide, afford, refuse, tend, manage) · Edat + V-ing · Sıfat + to V1",
    "rule": "Özne konumunda ('Swimming is healthy') ve tüm edatlardan sonra daima V-ing; sıfatlardan sonra ('easy to use', 'glad to hear') ve amaç bildirirken 'to V1' gelir. Bazı fiillerde ikisi de gelir ama ANLAM DEĞİŞİR: remember/forget + V-ing (geçmişte yaptığını hatırlamak/unutmak) vs. + to V1 (yapması gereken görevi hatırlamak/unutmak); stop + V-ing (o işi bırakmak) vs. stop + to V1 (başka bir şey yapmak için durmak); try + V-ing (yöntem olarak denemek) vs. try + to V1 (çabalamak).",
    "examples": [
      {
        "en": "I clearly remember locking the door. / Please remember to lock the door.",
        "tr": "Kapıyı kilitlediğimi net hatırlıyorum. / Lütfen kapıyı kilitlemeyi unutma."
      }
    ],
    "trap": "'look forward to', 'be used to', 'get used to', 'object to', 'contribute to' kalıplarındaki 'to' mastar değil EDATTIR! Arkasından yalın fiil değil V-ing gelir ('I look forward to hearing from you', 'be used to waking up early').",
    "sla": "Sözcüksel-sözdizimsel fiil çerçeveleri",
    "keywords": [
      {
        "en": "avoid (+ V-ing)",
        "tr": "kaçınmak"
      },
      {
        "en": "suggest (+ V-ing)",
        "tr": "önermek"
      },
      {
        "en": "consider (+ V-ing)",
        "tr": "değerlendirmek"
      },
      {
        "en": "mind (+ V-ing)",
        "tr": "sakıncası olmak"
      },
      {
        "en": "afford (+ to V1)",
        "tr": "gücü yetmek"
      },
      {
        "en": "refuse (+ to V1)",
        "tr": "reddetmek"
      },
      {
        "en": "remember / stop / try",
        "tr": "anlam değiştirenler"
      },
      {
        "en": "look forward to (+ V-ing)",
        "tr": "dört gözle beklemek"
      }
    ]
  },
  {
    "step": 26,
    "level": "B2",
    "title": "Alışkanlık Üçlüsü Ayrımı (used to V1 vs. would V1 vs. be / get used to + V-ing)",
    "formula": "Geçmiş durum & eylem: used to + V1 · Geçmiş tekrarlanan eylem (durum OLMAZ!): would + V1 | Alışkın olmak / alışmak: be / get used to + İsim / V-ing!",
    "rule": "1) Geçmişteki hem alışkanlıkları hem durumları 'used to + V1' anlatır. 2) Hikaye anlatırken geçmişteki tekrarlanan nostaljik eylemler 'would + V1' ile de anlatılır ('Every summer we would camp by the lake'), ancak 'be, have, live, know' gibi DURUM fiilleriyle bu anlamda 'would' KULLANILAMAZ ('We would have a dog' yanlış -> 'used to have'). 3) Başında 'am/is/are/was' veya 'get' varsa 'used to' artık 'alışkın / alışmak' sıfat+edatıdır ve arkasına İSİM veya V-ING alır!",
    "examples": [
      {
        "en": "I used to drive on the right, so it took me a month to get used to driving on the left in London.",
        "tr": "Eskiden sağ şeritten sürerdim; bu yüzden Londra'da soldan sürmeye alışmam bir ayımı aldı."
      }
    ],
    "trap": "'I am used to wake up early' YANLIŞ -> 'I am used to waking up early' (Erken uyanmaya alışkınım)!",
    "sla": "Yüzeysel benzerlik tuzaklarını çözme",
    "id": 59,
    "keywords": [
      {
        "en": "used to (+ V1)",
        "tr": "eskiden (durum & eylem)"
      },
      {
        "en": "would (+ V1)",
        "tr": "eskiden (sadece eylem!)"
      },
      {
        "en": "be used to (+ V-ing)",
        "tr": "alışkın olmak"
      },
      {
        "en": "get used to (+ V-ing)",
        "tr": "alışmak (süreç)"
      }
    ]
  },
  {
    "id": 60,
    "step": 27,
    "level": "B2",
    "title": "Gelecekte Süreklilik ve Gelecekte Bitmişlik (Future Continuous & Future Perfect)",
    "formula": "Süreç: will be + V-ing · Tamamlanma: will have + V3 (by + zaman!) · Süre: will have been + V-ing",
    "rule": "Gelecekte belirli bir anda devam ediyor olacak eylemler için 'will be V-ing' ('Don't call at 8; I'll be driving'); gelecekteki bir tarihe kadar ('by Friday, by 2030, in five years' time') tamamlanmış olacak işler için 'will have V3' kullanılır.",
    "examples": [
      {
        "en": "By the end of this course, you will have mastered all 65 grammar structures.",
        "tr": "Bu kursun sonunda 65 gramer yapısının tamamına hakim olmuş olacaksınız."
      }
    ],
    "trap": "'until' (o ana dek sürer) ile 'by' (en geç o ana kadar biter) farkına dikkat: Future Perfect daima 'by' ile eşleşir!",
    "sla": "Gelecek referans noktası işlemlemesi",
    "keywords": [
      {
        "en": "will be + V-ing",
        "tr": "o an yapıyor olacak"
      },
      {
        "en": "will have + V3",
        "tr": "o ana dek bitirmiş olacak"
      },
      {
        "en": "will have been + V-ing",
        "tr": "o zamana dek ... süredir"
      },
      {
        "en": "by (+ tarih/saat)",
        "tr": "en geç o zamana kadar"
      },
      {
        "en": "this time tomorrow",
        "tr": "yarın bu saatte"
      }
    ]
  },
  {
    "id": 61,
    "step": 27,
    "level": "B2",
    "title": "Geçmişin Geçmişi ve Süreci (Past Perfect Simple & Continuous)",
    "formula": "Önceki olay: had + V3 · Önceki süreç: had been + V-ing (before / by the time + V2)",
    "rule": "Geçmişteki iki olaydan kronolojik olarak DAHA ÖNCE tamamlanmış olanı netleştirmek için 'had + V3'; o geçmiş ana kadar ne kadar süredir devam ettiğini veya nedenini vurgulamak için 'had been + V-ing' kullanılır.",
    "examples": [
      {
        "en": "Her eyes were red because she had been staring at the screen for hours.",
        "tr": "Gözleri kızarmıştı çünkü saatlerdir ekrana bakıyordu (geçmişteki sonucun geçmiş süreci)."
      }
    ],
    "trap": "Olayları zaten 'first... then...' sırasıyla anlatıyorsanız her cümleyi gereksiz yere 'had V3' yapmayın; Past Perfect geriye dönüş (flashback) olduğunda gereklidir.",
    "sla": "Çift geçmiş referans noktası",
    "keywords": [
      {
        "en": "had + V3",
        "tr": "-mıştı (geçmişin geçmişi)"
      },
      {
        "en": "had been + V-ing",
        "tr": "-maktaydı (önceki süreç)"
      },
      {
        "en": "by the time",
        "tr": "-dığı zamana kadar"
      },
      {
        "en": "already / before",
        "tr": "çoktan / önce"
      },
      {
        "en": "previously",
        "tr": "daha öncesinde"
      }
    ]
  },
  {
    "id": 62,
    "step": 28,
    "level": "B2",
    "title": "Geçmiş Koşul ve Karma Koşullar (Third & Mixed Conditionals)",
    "formula": "Type 3 (Geçmiş->Geçmiş): If + had V3, would/could/might have + V3 | Mixed A (Geçmiş->Şimdi): If + had V3, would + V1 (now) | Mixed B (Genel->Geçmiş): If + V2, would have + V3",
    "rule": "Geçmişte gerçekleşmemiş olayların hayali geçmiş sonuçlarını Type 3 anlatır. Geçmişteki bir kararın BUGÜNKÜ sonucunu anlatırken Karma Koşul (If + had V3, would + V1 now) kullanılır.",
    "examples": [
      {
        "en": "If we had backed up the server, we wouldn't have lost the files.",
        "tr": "Sunucuyu yedeklemiş olsaydık dosyaları kaybetmezdik (Type 3)."
      },
      {
        "en": "If she had accepted that scholarship, she would be living in Boston now.",
        "tr": "O bursu kabul etmiş olsaydı (geçmiş), şu an Boston'da yaşıyor olurdu (şimdi - Mixed)."
      }
    ],
    "trap": "'If I would have known' YANLIŞ -> 'If I had known' DOĞRU! Konuşma dilinde hem 'had' hem 'would' kısaltması ''d' olduğu için ('If I'd known, I'd have come') ikisini karıştırmayın.",
    "sla": "Karşı-olgusal çapraz zaman haritalaması",
    "keywords": [
      {
        "en": "If + had V3, would have V3",
        "tr": "3. Koşul (geçmiş)"
      },
      {
        "en": "If + had V3, would V1 (now)",
        "tr": "Karma Koşul (geçmiş→şimdi)"
      },
      {
        "en": "could have V3",
        "tr": "yapabilirdi"
      },
      {
        "en": "might have V3",
        "tr": "olabilirdi"
      }
    ]
  },
  {
    "id": 63,
    "step": 28,
    "level": "B2",
    "title": "Geçmiş Çıkarım, Eleştiri ve Pişmanlık Modalları (Past Modals: modal + have + V3)",
    "formula": "must have V3 (kesin olmuştur) · can't/couldn't have V3 (olmuş olamaz) · may/might/could have V3 (olmuş olabilir) · should(n't) have V3 (yapmalıydın/yapmamalıydın) · needn't have V3 (boşuna yaptın)",
    "rule": "Geçmiş bir olaya dair bugünden yapılan mantıksal tahminleri ve pişmanlıkları kodlar. 'could have V3' ayrıca 'yapma imkanı vardı ama yapmadı' anlamı taşır ('You could have warned me!'). 'didn't need to V1' (gerek yoktu ve muhtemelen yapmadı) ile 'needn't have V3' (gerek yoktu ama boşuna yaptı) ince bir nüans taşır.",
    "examples": [
      {
        "en": "The ground is bone dry; it can't have rained here last night.",
        "tr": "Yer kupkuru; dün gece buraya yağmur yağmış olamaz."
      },
      {
        "en": "I shouldn't have spoken so harshly.",
        "tr": "Bu kadar sert konuşmamalıydım (ama konuştum - pişmanlık)."
      }
    ],
    "trap": "Hızlı konuşmada 'must of / should of' gibi duyulan ses aslında 'must've / should've' (= have) kısaltmasıdır; yazıda ASLA 'should of' yazmayın!",
    "sla": "Swain Çıktı Hipotezi tetikleyicisi",
    "keywords": [
      {
        "en": "must have + V3",
        "tr": "kesin olmuştur"
      },
      {
        "en": "can't / couldn't have + V3",
        "tr": "olmuş olamaz!"
      },
      {
        "en": "may / might have + V3",
        "tr": "olmuş olabilir"
      },
      {
        "en": "should have + V3",
        "tr": "yapmalıydın (pişmanlık)"
      },
      {
        "en": "shouldn't have + V3",
        "tr": "yapmamalıydın"
      },
      {
        "en": "needn't have + V3",
        "tr": "boşuna yaptın"
      }
    ]
  },
  {
    "id": 64,
    "step": 29,
    "level": "B2",
    "title": "Keşke Yapıları ve Gerçek Dışı Geçmiş Kalıpları (wish / if only / would rather / it's high time)",
    "formula": "Şimdiki keşke: wish + V2/were · Geçmiş pişmanlık: wish + had V3 · Şikayet/değişim: wish + sb/sth would V1 | would rather + ben V1 / başkası V2! · It's (high) time + Özne + V2!",
    "rule": "Gerçek dışı istek kalıplarında zaman bir derece geriye çekilir: 'I wish I knew' (keşke şu an bilsem), 'I wish I hadn't said that' (keşke dün söylemeseydim). 'would' yalnızca başkasının sinir bozucu davranışının veya havanın değişmesini isterken kullanılır; insan kendi öznesiyle 'I wish I would...' DİYEMEZ! Benzer şekilde 'I'd rather go' (ben), ama özne değişirse 'I'd rather you stayed' (senin kalmanı tercih ederim - anlam şimdi!) ve 'It's high time we left' (çoktan gitme vaktimiz geldi) V2 alır.",
    "examples": [
      {
        "en": "If only I had listened to your advice! / I wish the neighbors would turn down the music.",
        "tr": "Keşke tavsiyeni dinleseydim! / Keşke komşular müziğin sesini kıssa."
      },
      {
        "en": "I'd rather you didn't share this photo online.",
        "tr": "Bu fotoğrafı internette paylaşmamanı tercih ederim."
      }
    ],
    "trap": "'hope' gerçekçi beklentiler içindir ve normal zaman alır ('I hope you pass the exam'); 'wish' ise mevcut gerçeğin tersi olan imkansız/pişman durumlar içindir!",
    "sla": "Gerçek dışı kip (irrealis) sistematiği",
    "keywords": [
      {
        "en": "I wish + V2 / were",
        "tr": "keşke (şimdi)"
      },
      {
        "en": "I wish + had V3",
        "tr": "keşke (geçmiş pişmanlık)"
      },
      {
        "en": "I wish + sb would V1",
        "tr": "keşke yapsa (sitem)"
      },
      {
        "en": "If only...",
        "tr": "Ah keşke..."
      },
      {
        "en": "would rather sb + V2",
        "tr": "senin ... yapmanı tercih ederim"
      },
      {
        "en": "It's (high) time + V2",
        "tr": "çoktan vakti geldi"
      }
    ]
  },
  {
    "id": 65,
    "step": 30,
    "level": "B2",
    "title": "Çok Kelimeli Fiillerin Sözdizimi (Separable vs. Inseparable Phrasal Verbs)",
    "formula": "Ayrılabilir: turn the light off / turn off the light / turn IT off (Zamir ORTADA ZORUNLU!) | Ayrılamaz: look after the kids / look after them · 3 kelimeliler: put up with it",
    "rule": "Geçişli birçok phrasal verb (pick up, turn down, put off, figure out, throw away) isim nesnesini hem ortaya hem sona alabilir; ANCAK nesne bir zamirse (it, them, me, him) zamir %100 iki kelimenin ORTASINA girmek zorundadır! Edatlı/üç kelimeli fiiller (look into, rely on, deal with, come up with, look forward to) ise ayrılamaz, zamir bile en sona gelir.",
    "examples": [
      {
        "en": "Here is the form. Please fill it in. (NOT: fill in it)",
        "tr": "İşte form. Lütfen onu doldurun."
      },
      {
        "en": "How do you put up with all this noise?",
        "tr": "Bütün bu gürültüye nasıl katlanıyorsun?"
      }
    ],
    "trap": "'Pick up me at 7' veya 'Turn off it' YANLIŞ -> 'Pick me up at 7' / 'Turn it off' DOĞRU!",
    "sla": "Sözcüksel-sözdizimsel parçacık hareketi",
    "keywords": [
      {
        "en": "turn off / turn it off",
        "tr": "kapatmak (ayrılabilir)"
      },
      {
        "en": "pick up / pick me up",
        "tr": "almak (ayrılabilir)"
      },
      {
        "en": "figure out",
        "tr": "çözmek / anlamak"
      },
      {
        "en": "put off",
        "tr": "ertelemek"
      },
      {
        "en": "look after",
        "tr": "bakmak (ayrılamaz)"
      },
      {
        "en": "deal with",
        "tr": "ilgilenmek (ayrılamaz)"
      },
      {
        "en": "put up with",
        "tr": "katlanmak (3'lü)"
      },
      {
        "en": "come up with",
        "tr": "fikir üretmek (3'lü)"
      }
    ]
  },
  {
    "id": 66,
    "step": 31,
    "level": "C1",
    "title": "Ortaç Kısaltmaları ve İndirgenmiş Tümcecikler (Participle & Reduced Clauses)",
    "formula": "Etken eşzamanlı: V-ing · Edilgen: V3 / Being V3 · Öncelik vurgusu: Having V3 / Having been V3",
    "rule": "Hem ilgi tümceciklerini ('students who live on campus' -> 'students living on campus'; 'books which were written in Latin' -> 'books written in Latin') hem de zaman/sebep zarf tümceciklerini ('Because she knew the area, she...' -> 'Knowing the area, she...') sıkıştırarak akıcı C1 yazı dili üretir. Zarf kısaltmalarında yan tümce ile ana tümcenin öznesi AYNI KİŞİ/ŞEY olmak zorundadır (sallanan ortaç / dangling participle yasağı).",
    "examples": [
      {
        "en": "Having analyzed over ten thousand samples, the team identified a clear pattern.",
        "tr": "On binden fazla örneği analiz eden ekip net bir örüntü tespit etti."
      },
      {
        "en": "Stored in a cool, dry place, the product will last for two years.",
        "tr": "Serin ve kuru bir yerde saklandığında ürün iki yıl dayanır."
      }
    ],
    "trap": "'Walking into the room, the lights went out' YANLIŞ (odaya yürüyen ışıklar olamaz!) -> 'As I walked into the room, the lights went out'.",
    "sla": "C1 sözdizimsel yoğunlaştırma",
    "keywords": [
      {
        "en": "V-ing (etken kısaltma)",
        "tr": "yapan / yaparak"
      },
      {
        "en": "V3 (edilgen kısaltma)",
        "tr": "yapılan / yapıldığında"
      },
      {
        "en": "Having + V3",
        "tr": "yaptıktan sonra"
      },
      {
        "en": "Having been + V3",
        "tr": "yapıldıktan sonra"
      },
      {
        "en": "Not knowing...",
        "tr": "Bilmediği için..."
      }
    ]
  },
  {
    "id": 67,
    "step": 32,
    "level": "C1",
    "title": "Odak ve Vurgu Cümleleri (It-Clefts & Wh-Clefts / Pseudo-Clefts)",
    "formula": "It is/was + [Vurgulanan Öğe] + that/who + Kalan Cümle | What + Özne + Fiil + is/was + (to) V1 / that-cümlesi / İsim",
    "rule": "Cümledeki tek bir bilgiyi spot ışığı altına almak ve karşıtlık kurmak için cümle ikiye bölünür. Fiilin kendisini vurgulamak için 'What + özne + do/did + is/was + (to) V1' kalıbı kullanılır.",
    "examples": [
      {
        "en": "It wasn't the price that put us off; it was the poor customer service.",
        "tr": "Bizi soğutan şey fiyat değildi; kötü müşteri hizmetiydi."
      },
      {
        "en": "What we really need right now is transparent communication.",
        "tr": "Şu an gerçekten ihtiyacımız olan şey şeffaf iletişimdir."
      }
    ],
    "trap": "Türkçede vurgu sadece ses tonuyla veya öğeyi yükleme yaklaştırarak yapılır; İngilizce yazılı dilde ses tonu olmadığı için Cleft yapıları C1 yazısının en güçlü vurgu aracıdır.",
    "sla": "Bilgi paketleme (Information Structure)",
    "keywords": [
      {
        "en": "It was ... that / who",
        "tr": "asıl ... olan şey/kişi"
      },
      {
        "en": "What ... is / was",
        "tr": "asıl ... olan şey"
      },
      {
        "en": "All (that) ... is",
        "tr": "tek istediğim / tek gereken"
      },
      {
        "en": "The reason why ... is",
        "tr": "...nın sebebi şudur"
      }
    ]
  },
  {
    "step": 32,
    "level": "C1",
    "title": "Olumlu Cümlede Vurgulu Yardımcı Fiil (Emphatic do / does / did)",
    "formula": "Özne + DO / DOES / DID + Yalın Fiil (V1) · Emirde: Do sit down!",
    "rule": "Normalde olumlu geniş ve geçmiş zaman cümlelerinde görünmeyen 'do / does / did', karşı görüşü çürütmek, zıtlığı keskinleştirmek veya duyguyu güçlendirmek ('gerçekten de / kesinlikle öyle!') için ana fiilin önüne eklenir ve ana fiil yalın (V1) hale döner.",
    "examples": [
      {
        "en": "She doesn't talk much, but when she does speak, everyone listens.",
        "tr": "Çok konuşmaz ama konuştuğu zaman da herkes dinler."
      },
      {
        "en": "We did warn the management months ago, yet nothing changed.",
        "tr": "Yönetimi aylar önce gerçekten uyarmıştık, yine de hiçbir şey değişmedi."
      }
    ],
    "trap": "'She does speaks' veya 'He did went' YANLIŞ -> 'She does speak' / 'He did go' DOĞRU!",
    "sla": "Edimbilimsel doğruluk vurgusu",
    "id": 68,
    "keywords": [
      {
        "en": "do + V1 (olumlu)",
        "tr": "gerçekten / kesinlikle"
      },
      {
        "en": "does + V1 (olumlu)",
        "tr": "gerçekten (3. tekil)"
      },
      {
        "en": "did + V1 (olumlu)",
        "tr": "gerçekten yaptı!"
      },
      {
        "en": "Do sit down!",
        "tr": "Lütfen oturun!"
      }
    ]
  },
  {
    "id": 69,
    "step": 33,
    "level": "C1",
    "title": "Olumsuz ve Kısıtlayıcı Zarflarla Devrik Yapılar (Negative & Limiting Inversion)",
    "formula": "Never / Rarely / Seldom / Little / Hardly...when / No sooner...than / Not only...but also / Only after/when/if... + YARDIMCI FİİL + ÖZNE + Fiil!",
    "rule": "Olumsuz veya kısıtlayıcı bir zarf vurgu amacıyla cümlenin EN BAŞINA çekildiğinde, ana cümle soru cümlesiymiş gibi devrikleşir (yardımcı fiil öznenin önüne geçer)! 'Only when / Only after / Only if / Not until' yapılarında devriklik yan cümlede değil, İKİNCİ (ANA) CÜMLEDE gerçekleşir!",
    "examples": [
      {
        "en": "Little did they realize how profoundly the discovery would change medicine.",
        "tr": "Keşfin tıbbı ne kadar derinden değiştireceğini hiç fark etmemişlerdi."
      },
      {
        "en": "Only after the audit was completed did the board notice the discrepancy.",
        "tr": "Yönetim kurulu tutarsızlığı ancak denetim tamamlandıktan sonra fark etti."
      }
    ],
    "trap": "'Only when did it rain...' YANLIŞ -> 'Only when it rained DID we cancel the match' (devriklik ana cümlede olur!).",
    "sla": "Üst düzey biçimsel devriklik",
    "keywords": [
      {
        "en": "Never have I...",
        "tr": "Hayatımda hiç..."
      },
      {
        "en": "Rarely / Seldom do...",
        "tr": "Nadiren..."
      },
      {
        "en": "Little did they know...",
        "tr": "Hiç bilmiyorlardı ki..."
      },
      {
        "en": "Not only did ... but also",
        "tr": "Sadece ... değil, aynı zamanda"
      },
      {
        "en": "No sooner ... than",
        "tr": "Tam ... etmişti ki"
      },
      {
        "en": "Hardly ... when",
        "tr": "Henüz ... etmişti ki"
      },
      {
        "en": "Only after / when ... did",
        "tr": "Ancak ... sonra"
      }
    ]
  },
  {
    "id": 70,
    "step": 33,
    "level": "C1",
    "title": "'if' Olmadan Devrik Koşul Cümleleri (Inverted Conditionals: Should / Were / Had)",
    "formula": "Type 1: Should you need... (= If you should need) · Type 2: Were I you / Were they to refuse... · Type 3: Had we known... (= If we had known)",
    "rule": "Resmi yazışmalarda ve akademik/hukuki metinlerde 'if' bağlacı düşürülüp 'Should / Were / Had' cümlenin başına alınarak yüksek prestijli bir üslup elde edilir. Olumsuzluk 'not' kelimesi özneden SONRA ayrı yazılır ('Had it not been for...' = '... olmasaydı'; ASLA 'Hadn't it been' yazılmaz!).",
    "examples": [
      {
        "en": "Should you require any further clarification, please do not hesitate to contact us.",
        "tr": "Ek bir açıklamaya ihtiyaç duymanız halinde lütfen bizimle iletişime geçmekten çekinmeyin."
      },
      {
        "en": "Had it not been for her quick intervention, the project would have collapsed.",
        "tr": "Onun hızlı müdahalesi olmasaydı proje çökerdi."
      }
    ],
    "trap": "Devrik koşulda bitişik kısaltma ('Hadn't I known / Weren't he') KULLANILMAZ -> 'Had I not known' doğrudur.",
    "sla": "Resmi/akademik sözdizimi varyantı",
    "keywords": [
      {
        "en": "Should you need...",
        "tr": "İhtiyacınız olursa (Type 1)"
      },
      {
        "en": "Were I you...",
        "tr": "Yerinde olsam (Type 2)"
      },
      {
        "en": "Were they to refuse...",
        "tr": "Reddedecek olsalar"
      },
      {
        "en": "Had I known...",
        "tr": "Bilseydim (Type 3)"
      },
      {
        "en": "Had it not been for...",
        "tr": "... olmasaydı"
      }
    ]
  },
  {
    "id": 71,
    "step": 34,
    "level": "C1",
    "title": "Resmi Dilek-Şart Kipi (The Mandative Subjunctive)",
    "formula": "suggest / recommend / insist / demand / propose / essential / vital / imperative + (that) + Özne + YALIN FİİL (V1 / be / not V1)",
    "rule": "Öneri, talep veya hayati gereklilik bildiren fiil ve sıfatlardan sonra gelen 'that' tümceciğinde, özne 'he/she/it' veya zaman geçmiş olsa bile fiil HİÇBİR EK ALMADAN yalın (V1 / be) kullanılır (veya İngiliz İngilizcesinde 'should + V1' alır).",
    "examples": [
      {
        "en": "The committee recommended that the director resign immediately and that an independent audit be conducted.",
        "tr": "Komite, direktörün derhal istifa etmesini ve bağımsız bir denetim yürütülmesini tavsiye etti."
      }
    ],
    "trap": "'essential that she attends' konuşmada duyulsa da C1 resmi/sınav yazısında 'essential that she attend' (veya 'should attend') beklenir; olumsuzda 'do' gelmez: 'insisted that he not leave'.",
    "sla": "Üst dil kaydı (formal register) morfosentaksı",
    "keywords": [
      {
        "en": "insist that + V1",
        "tr": "ısrar etmek"
      },
      {
        "en": "recommend that + V1",
        "tr": "tavsiye etmek"
      },
      {
        "en": "suggest that + V1",
        "tr": "önermek"
      },
      {
        "en": "demand that + V1",
        "tr": "talep etmek"
      },
      {
        "en": "essential / vital that + be",
        "tr": "hayati derecede gerekli"
      },
      {
        "en": "imperative that + not V1",
        "tr": "kesinlikle zorunlu"
      }
    ]
  },
  {
    "id": 72,
    "step": 35,
    "level": "C1",
    "title": "Akademik Kaçınma / Keskinlik Yumuşatma ve Soyut İsimleştirme (Hedging & Nominalization)",
    "formula": "Hedging: tend to, appear/seem to, arguably, to a certain extent, it could be argued that | Nominalization: Fiil/Sıfat -> Soyut İsim Öbeği",
    "rule": "C1 yazar ve konuşuru kanıtlanamaz mutlak genellemelerden ('Technology destroys attention') kaçınır; olasılık zarfları, görünüş fiilleri ve kiplerle iddiasını savunulabilir hale getirir ('Excessive screen exposure appears to undermine sustained attention to some extent'). Ayrıca fiil ağırlıklı cümleleri soyut isim öbeklerine dönüştürerek (nominalization) yoğun akademik akış kurar.",
    "examples": [
      {
        "en": "The findings seem to suggest a correlation, albeit a modest one, between sleep quality and retention.",
        "tr": "Bulgular, mütevazı düzeyde de olsa uyku kalitesi ile kalıcılık arasında bir korelasyona işaret ediyor görünüyor."
      }
    ],
    "trap": "Üst üste aşırı kaçınma ('It might perhaps possibly seem...') cümleyi zayıflatır; her iddiada tek ve zarif bir hedging yapısı yeterlidir.",
    "sla": "Akademik ve profesyonel söylem olgunluğu",
    "keywords": [
      {
        "en": "tend to",
        "tr": "eğiliminde olmak"
      },
      {
        "en": "appear / seem to",
        "tr": "... gibi görünmek"
      },
      {
        "en": "arguably",
        "tr": "tartışılabilir biçimde"
      },
      {
        "en": "to a certain extent",
        "tr": "bir ölçüde"
      },
      {
        "en": "presumably",
        "tr": "muhtemelen"
      },
      {
        "en": "it could be argued that",
        "tr": "ileri sürülebilir ki"
      },
      {
        "en": "albeit",
        "tr": "-se de / gerçi"
      }
    ]
  },
  {
    "id": 73,
    "step": 36,
    "level": "C1",
    "title": "Eksilti, Değiştirme ve Edimbilimsel Dolaylılık (Ellipsis, Substitution & Pragmatic Register)",
    "formula": "Substitution: one/ones, do so, if so / if not, I suppose so / I'm afraid not | Ellipsis: repeated words omitted | Pragmatic softening: I was wondering if...",
    "rule": "Doğal C1 akıcılığı gereksiz kelime tekrarından kaçınır: isim yerine 'one/ones', eylem öbeği yerine 'do so', tümce yerine 'so / not' ('Will prices drop? — Experts doubt it / I hope so, if not...') kullanılır. Sosyal etkileşimde ise doğrudan talepler geçmiş sürer kip ('I was hoping / wondering whether you might...') ile yumuşatılarak nezaket mesafesi ayarlanır.",
    "examples": [
      {
        "en": "Many firms promised to cut emissions, yet remarkably few have actually done so.",
        "tr": "Pek çok firma emisyonları azaltma sözü verdi, ancak şaşırtıcı derecede azı bunu gerçekten yaptı ('done so' = cut emissions)."
      },
      {
        "en": "I was wondering whether you might have a moment to glance over this draft?",
        "tr": "Acaba bu taslağa göz atmak için bir dakikanız olur muydu?"
      }
    ],
    "trap": "Sayılamayan isimlerin yerine 'one' KULLANILAMAZ ('Prefer hot milk or cold milk?' -> 'Cold', asla 'Cold one' değil!).",
    "sla": "Metin bağdaşıklığı ve gerçek zamanlı tam otomatikleşme",
    "keywords": [
      {
        "en": "one / ones",
        "tr": "olan(lar) — sayılabilir"
      },
      {
        "en": "do so",
        "tr": "bunu yapmak (eylem yerine)"
      },
      {
        "en": "if so / if not",
        "tr": "öyleyse / değilse"
      },
      {
        "en": "I suppose so / I'm afraid not",
        "tr": "sanırım öyle / korkarım hayır"
      },
      {
        "en": "I was wondering whether...",
        "tr": "acaba ... mümkün müydü?"
      }
    ]
  }
];
