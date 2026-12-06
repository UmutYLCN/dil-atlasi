// Fransızca Pre-A1 -> A2 Derin Gramer Kural Bankası (28 Kural - 13 SLA Adımı)
export const FR_GRAMMAR_DB = [
  {
    "id": 1,
    "step": 1,
    "level": "Pre-A1",
    "title": "Özne Zamirleri ve tu / vous Ayrımı (Les pronoms sujets)",
    "formula": "je (j') · tu · il / elle / on · nous · vous · ils / elles",
    "rule": "Fransızcada fiil çekimi sesçe benzer olabildiği için özne zamiri Türkçedeki gibi düşürülemez; her cümlede açıkça yazılır. 'je' ünlü veya sessiz 'h' önünde 'j'' olur (j'aime). Günlük konuşmada 'biz' anlamında 'nous' yerine çok sık 'on' (3. tekil çekimle) kullanılır. 'tu' samimi 'sen', 'vous' ise hem resmi 'siz' hem çoğul 'sizler' demektir.",
    "examples": [
      { "en": "Je suis étudiant. / J'habite à Istanbul.", "tr": "Ben öğrenciyim. / İstanbul'da yaşıyorum." },
      { "en": "On parle français ensemble.", "tr": "Birlikte Fransızca konuşuyoruz. (Günlük 'biz')" },
      { "en": "Comment allez-vous, Madame ?", "tr": "Nasılsınız, Hanımefendi? (Resmi 'siz')" }
    ],
    "trap": "Türkçede 'Geliyorum' diye öznesiz konuşulur; Fransızcada özne zorunludur. Ayrıca tanımadığın yetişkinlere 'tu' demek kaba sayılır; daima 'vous' ile başla.",
    "sla": "Sözcüksel temel & sosyal kayıt",
    "keywords": [
      { "en": "je / j'", "tr": "ben" },
      { "en": "tu", "tr": "sen (samimi)" },
      { "en": "il / elle", "tr": "o (eril / dişil)" },
      { "en": "on", "tr": "biz (günlük) / insan" },
      { "en": "nous / vous", "tr": "biz / siz (resmi veya çoğul)" },
      { "en": "ils / elles", "tr": "onlar (eril-karma / sadece dişil)" }
    ]
  },
  {
    "id": 2,
    "step": 1,
    "level": "Pre-A1",
    "title": "Okunmayan Son Harfler, Aksanlar ve Liaison (Ses Birleşmesi)",
    "formula": "Son -s, -t, -d, -x, -p, -z genelde OKUNMAZ · Liaison: les amis /le.z‿a.mi/",
    "rule": "Fransızcada kelimenin sonundaki ünsüzler (özellikle s, t, d, x, z, e) çoğunlukla okunmaz (petit -> /pə.ti/, beaucoup -> /bo.ku/). Ancak sonu sessiz harfle biten bir kelimeyi ünlü veya sessiz 'h' ile başlayan bir kelime izlediğinde iki kelime birbirine bağlanır (Liaison: un ami, nous avons). Aksanlar (é, è, ê, ç) harfin okunuşunu değiştirir.",
    "examples": [
      { "en": "les amis -> /le.z‿a.mi/ · un hôtel -> /œ̃.n‿o.tɛl/", "tr": "arkadaşlar · bir otel (Liaison ile okunur)" },
      { "en": "parler / parle / parlent -> hepsi /paʁl/ gibi duyulur", "tr": "Fiil sonundaki -ent eki ASLA okunmaz!" }
    ],
    "trap": "Türkçe yazıldığı gibi okunduğu için Fransızca kelimelerin sonundaki '-s', '-t' veya fiil sonundaki '-ent' ekini seslendirmek en yaygın başlangıç hatasıdır.",
    "sla": "Ses-anlam haritalama (Sessiz Dönem)",
    "keywords": [
      { "en": "é / è / ê", "tr": "kapalı / açık e sesleri" },
      { "en": "ç (cédille)", "tr": "s sesi (français, garçon)" },
      { "en": "ou / u", "tr": "u (bonjour) / ü (tu)" },
      { "en": "oi / au / eau", "tr": "va (moi) / o (beaucoup)" }
    ]
  },
  {
    "id": 3,
    "step": 2,
    "level": "Pre-A1",
    "title": "Hazır İletişim Kalıpları ve Kibar İstek (Je voudrais...)",
    "formula": "Bonjour · Merci · S'il vous plaît · Je voudrais + isim / mastar",
    "rule": "Zihin dilbilgisi çekimlerini çözmeden önce günlük iletişimi sürdüren hazır blokları (chunks) bütün olarak depolar. Fransızcada bir şey isterken 'Je veux' (istiyorum) fazla serttir; bunun yerine daima 'Je voudrais' (rica ediyorum / isterdim) kalıbı kullanılır.",
    "examples": [
      { "en": "Bonjour, je voudrais un café, s'il vous plaît.", "tr": "Merhaba, bir kahve rica ediyorum lütfen." },
      { "en": "Excusez-moi, je ne comprends pas.", "tr": "Affedersiniz, anlamıyorum." },
      { "en": "Ça va très bien, merci ! Et vous ?", "tr": "Çok iyiyim, teşekkürler! Ya siz?" }
    ],
    "trap": "Kafede veya mağazada 'Je veux un thé' demek Türkçedeki gibi kibar duyulmaz; mutlaka 'Je voudrais...' kullanın ve her sohbete 'Bonjour' ile başlayın.",
    "sla": "İşlenebilirlik Evre 1: Formülsel Kalıplar",
    "keywords": [
      { "en": "Je voudrais...", "tr": "... rica ediyorum / isterim" },
      { "en": "S'il vous plaît", "tr": "lütfen (resmi)" },
      { "en": "Excusez-moi", "tr": "affedersiniz" },
      { "en": "Ça va ?", "tr": "Nasılsın? / İyi mi?" }
    ]
  },
  {
    "id": 4,
    "step": 2,
    "level": "Pre-A1",
    "title": "Temel Emir ve Öneri Kipi (L'impératif)",
    "formula": "Öznesiz fiil: (tu) Parle ! · (nous) Parlons ! · (vous) Parlez !",
    "rule": "Emir ve yönlendirme cümleleri özne zamiri olmadan yalnızca 'tu', 'nous' ve 'vous' biçimleriyle kurulur. '-er' ile biten fiillerde 'tu' emrinde sondaki '-s' harfi düşer ('Tu parles' -> 'Parle !'). 'Nous' biçimi Türkçedeki 'Haydi ...-elim' (Allons-y ! / Mangeons !) anlamını verir.",
    "examples": [
      { "en": "Écoute bien et répète !", "tr": "İyi dinle ve tekrarla! (samimi)" },
      { "en": "Entrez, s'il vous plaît !", "tr": "İçeri girin lütfen! (resmi/çoğul)" },
      { "en": "Allons au café !", "tr": "Haydi kafeye gidelim!" }
    ],
    "trap": "Emir cümlesinin başına 'Tu' veya 'Vous' koymayın ('Tu écoute' emir değil düz cümledir -> 'Écoute !').",
    "sla": "Yüksek frekanslı eylem kalıpları",
    "keywords": [
      { "en": "Écoute / Écoutez", "tr": "Dinle / Dinleyin" },
      { "en": "Regarde / Regardez", "tr": "Bak / Bakın" },
      { "en": "Allons-y !", "tr": "Haydi gidelim!" },
      { "en": "Attends / Attendez", "tr": "Bekle / Bekleyin" }
    ]
  },
  {
    "id": 5,
    "step": 3,
    "level": "A1",
    "title": "İsim Cinsiyeti ve Artikeller (le / la / l' / les · un / une / des)",
    "formula": "Belirli: le (eril) · la (dişil) · l' (ünlü/h) · les (çoğul) | Belirsiz: un · une · des",
    "rule": "Fransızcada her isim ya eril (masculin) ya da dişildir (féminin) ve neredeyse her zaman önünde bir artikelle kullanılır. Belirli isimlerde 'le / la / l' / les', ilk kez bahsedilen belirsiz isimlerde 'un / une / des' gelir. İngilizceden farklı olarak çoğul belirsiz isimlerin önünde de 'des' (birkaç / Ø) zorunludur.",
    "examples": [
      { "en": "un livre -> le livre · une table -> la table", "tr": "bir kitap -> kitap · bir masa -> masa" },
      { "en": "l'ami / l'école / l'hôtel", "tr": "arkadaş / okul / otel (ünlü veya sessiz h önünde l')" },
      { "en": "J'ai des amis à Paris.", "tr": "Paris'te arkadaşlarım var. ('des' atlanmaz!)" }
    ],
    "trap": "Türkçede gramatik cinsiyet yoktur; bu yüzden yeni bir Fransızca ismi ASLA tek başına ('maison') değil, artikeliyle birlikte ('la maison' / 'le bureau') ezberleyin.",
    "sla": "Öbek içi cinsiyet-artikel eşleşmesi",
    "keywords": [
      { "en": "le / la / l' / les", "tr": "belirli artikeller (the)" },
      { "en": "un / une / des", "tr": "belirsiz artikeller (a/an/çoğul)" }
    ]
  },
  {
    "id": 6,
    "step": 3,
    "level": "A1",
    "title": "İsimlerde Dişil (-e) ve Çoğul (-s / -x) Uyumu",
    "formula": "Çoğul: isim + -s (un chat -> des chats) · -eau/-eu/-al -> -x / -aux",
    "rule": "Çoğu isim çoğul yapılırken sonuna okunmayan bir '-s' alır (le livre -> les livres). Sonu '-eau, -au, -eu' ile bitenler '-x' alır (un gâteau -> des gâteaux); '-al' ile bitenlerin çoğu '-aux' olur (un journal -> des journaux). Meslek ve kişi isimlerinde dişil yapmak için genelde sona '-e' eklenir (un ami -> une amie).",
    "examples": [
      { "en": "un étudiant -> une étudiante -> des étudiantes", "tr": "erkek öğrenci -> kız öğrenci -> kız öğrenciler" },
      { "en": "un gâteau -> des gâteaux · un animal -> des animaux", "tr": "bir pasta -> pastalar · bir hayvan -> hayvanlar" }
    ],
    "trap": "Türkçede 'üç kitap' tekil kalır; Fransızcada sayıdan sonra isim çoğul '-s' alır ('trois livres'), ancak sondaki '-s' yine okunmaz — çoğul olduğu önündeki 'les/des/trois' kelimesinden anlaşılır.",
    "sla": "İşlenebilirlik Evre 2: Öbek Uyumu",
    "keywords": [
      { "en": "-s (sessiz çoğul)", "tr": "des livres, trois chats" },
      { "en": "-eau -> -eaux", "tr": "des gâteaux, des bureaux" },
      { "en": "-al -> -aux", "tr": "des journaux, des animaux" }
    ]
  },
  {
    "id": 7,
    "step": 4,
    "level": "A1",
    "title": "Temel Bağ-Fiiller: être (Olmak) ve avoir (Sahip Olmak)",
    "formula": "être: suis · es · est · sommes · êtes · sont | avoir: ai · as · a · avons · avez · ont",
    "rule": "'être' durum, meslek, milliyet ve yer bildirir (Je suis turc, elle est médecin). 'avoir' sahiplik dışında Fransızcada yaş, açlık, susuzluk, üşüme ve korku ifade etmek için de kullanılır (J'ai 25 ans, j'ai faim, j'ai froid).",
    "examples": [
      { "en": "Je suis fatigué mais je suis content.", "tr": "Yorgunum ama mutluyum." },
      { "en": "Elle est professeur. (Meslekte 'être' sonrası artikel yok!)", "tr": "O öğretmendir." },
      { "en": "J'ai vingt-cinq ans et j'ai très faim.", "tr": "25 yaşındayım ve çok açım." }
    ],
    "trap": "Türkçe ve İngilizceden aktarımla 'Je suis 25 ans' veya 'Je suis faim' DEMEYİN! Yaş ve fiziksel hislerde Fransızca daima 'avoir' ister: 'J'ai 25 ans / J'ai faim / J'ai soif / J'ai froid'.",
    "sla": "Doğal Sıra 1. Küme: Çekirdek Fiiller",
    "keywords": [
      { "en": "avoir ... ans", "tr": "... yaşında olmak" },
      { "en": "avoir faim / soif", "tr": "aç / susamış olmak" },
      { "en": "avoir chaud / froid", "tr": "sıcaklamak / üşümek" },
      { "en": "avoir raison / tort", "tr": "haklı / haksız olmak" }
    ]
  },
  {
    "id": 8,
    "step": 4,
    "level": "A1",
    "title": "Tanıtma (C'est / Ce sont) ve Varlık Bildirme (Il y a)",
    "formula": "C'est + isim (artikelli) · Il/Elle est + sıfat/meslek · Il y a + isim",
    "rule": "Bir kişiyi veya nesneyi artikelli bir isimle tanıtırken 'C'est' (tekil) / 'Ce sont' (çoğul) kullanılır (C'est un bon film). Yalın sıfat veya artikelsiz meslek söylerken 'Il/Elle est' tercih edilir. Bir yerde bir şeyin var olduğunu söylemek için hem tekil hem çoğulda değişmeyen 'Il y a' (var) kalıbı kullanılır.",
    "examples": [
      { "en": "C'est mon ami Ali. Il est ingénieur.", "tr": "Bu benim arkadaşım Ali. O mühendistir." },
      { "en": "Il y a un parc près de la maison.", "tr": "Evin yakınında bir park var." },
      { "en": "Il y a beaucoup de cafés dans cette rue.", "tr": "Bu sokakta çok kafe var." }
    ],
    "trap": "'Il est un docteur' yanlıştır! Ya artikelsiz 'Il est docteur' ya da artikelli 'C'est un bon docteur' denir. 'Var' anlamında da 'avoir' tek başına değil 'Il y a' kullanılır.",
    "sla": "Varlık ve kimlik çerçevesi",
    "keywords": [
      { "en": "C'est / Ce sont", "tr": "Bu ...dir / Bunlar ...dir" },
      { "en": "Il y a", "tr": "Var (tekil ve çoğulda aynı)" },
      { "en": "Il n'y a pas de...", "tr": "... yok" }
    ]
  },
  {
    "id": 9,
    "step": 5,
    "level": "A1",
    "title": "Düzenli -er Fiilleri (Le présent des verbes en -er)",
    "formula": "Kök + -e · -es · -e · -ons · -ez · -ent (parl-er -> je parle, nous parlons)",
    "rule": "Fransızca fiillerin yaklaşık %80'i '-er' ile biter ve şimdiki zamanda (hem genel hem şu anki eylem için!) aynı düzenli ekleri alır. Dikkat: '-e, -es, -e, -ent' eklerinin dördü de kulakta AYNI okunur; sadece 'nous (-ons)' ve 'vous (-ez)' farklı ses verir.",
    "examples": [
      { "en": "Je parle français et j'habite à Lyon.", "tr": "Fransızca konuşuyorum ve Lyon'da yaşıyorum." },
      { "en": "Nous travaillons ensemble aujourd'hui.", "tr": "Bugün birlikte çalışıyoruz." },
      { "en": "Ils aiment la musique et ils regardent un film.", "tr": "Müziği seviyorlar ve bir film izliyorlar." }
    ],
    "trap": "Fransızcada İngilizcedeki gibi ayrı bir '-ing' şimdiki zaman kipi yoktur; 'Je travaille' hem 'Çalışırım' hem 'Şu an çalışıyorum' demektir. 'Je suis travailler' ASLA denmez!",
    "sla": "Düzenli fiil üretkenliği",
    "keywords": [
      { "en": "parler / habiter / travailler", "tr": "konuşmak / yaşamak / çalışmak" },
      { "en": "aimer / manger / regarder", "tr": "sevmek / yemek / izlemek" },
      { "en": "écouter / acheter / chercher", "tr": "dinlemek / satın almak / aramak" }
    ]
  },
  {
    "id": 10,
    "step": 5,
    "level": "A1",
    "title": "Olumsuz Cümle Sandviçi (ne ... pas / n' ... pas)",
    "formula": "Özne + ne (n') + ÇEKİMLİ FİİL + pas (+ de + belirsiz isim)",
    "rule": "Olumsuz cümle kurmak için çekimli fiil iki parçanın arasına alınır: önüne 'ne' (ünlü/h önünde 'n''), arkasına 'pas' gelir. Çok kritik kural: Olumsuz cümlede 'un / une / des' artikelleri ('être' fiili hariç!) 'de / d'' şekline dönüşür.",
    "examples": [
      { "en": "Je ne parle pas espagnol.", "tr": "İspanyolca konuşmuyorum." },
      { "en": "Il n'aime pas le café.", "tr": "O kahveyi sevmiyor. (Belirli 'le' değişmez)" },
      { "en": "Je n'ai pas de voiture. / Il n'y a pas d'eau.", "tr": "Arabam yok. / Su yok. ('une' -> 'de')" }
    ],
    "trap": "'Je ne pas parle' gibi iki parçayı yan yana koymayın — fiil daima 'ne' ile 'pas' arasında kalır. Ayrıca 'Je n'ai pas une voiture' yerine 'pas de voiture' kullanılır.",
    "sla": "Çift parçalı olumsuzluk sözdizimi",
    "keywords": [
      { "en": "ne ... pas", "tr": "değil / -ma/-me" },
      { "en": "pas de / pas d'", "tr": "hiç ... yok (belirsiz isimde)" },
      { "en": "ne ... jamais / ne ... plus", "tr": "asla ... / artık ..." }
    ]
  },
  {
    "id": 11,
    "step": 6,
    "level": "A1",
    "title": "İyelik Sıfatları (mon / ma / mes · ton / ta / tes · son / sa / ses)",
    "formula": "Eril: mon/ton/son · Dişil: ma/ta/sa (ünlüde: mon/ton/son!) · Çoğul: mes/tes/ses · notre/votre/leur",
    "rule": "Fransızcada iyelik sıfatı sahibinin cinsiyetine değil, SAHİP OLUNAN İSMİN cinsiyet ve sayısına göre seçilir! Yani hem kadın hem erkek 'benim kitabım' için 'mon livre', 'benim evim' için 'ma maison' der. Ses akışı için ünlü/h ile başlayan dişil isimlerde 'ma/ta/sa' yerine 'mon/ton/son' kullanılır (mon amie, mon école).",
    "examples": [
      { "en": "mon frère, ma sœur, mes parents", "tr": "erkek kardeşim, kız kardeşim, ebeveynlerim" },
      { "en": "C'est son sac. (Onun çantası — sahibi kadın da erkek de olabilir)", "tr": "Bu onun çantası. ('le sac' eril olduğu için 'son')" },
      { "en": "C'est mon amie et mon école.", "tr": "Bu benim kız arkadaşım ve okulum. ('ma amie' denmez!)" }
    ],
    "trap": "İngilizcedeki 'his/her' mantığıyla sahibin cinsiyetine bakmayın! 'Anne' dişil olduğu için Ali'nin annesi de 'sa mère'dir; 'baba' eril olduğu için Ayşe'nin babası da 'son père'dir.",
    "sla": "L1-L2 öbek içi cinsiyet uyumu",
    "keywords": [
      { "en": "mon / ma / mes", "tr": "benim" },
      { "en": "ton / ta / tes", "tr": "senin" },
      { "en": "son / sa / ses", "tr": "onun" },
      { "en": "notre / nos · votre / vos · leur / leurs", "tr": "bizim · sizin · onların" }
    ]
  },
  {
    "id": 12,
    "step": 6,
    "level": "A1",
    "title": "İşaret Sıfatları (ce / cet / cette / ces) ve Sıfat Uyumu & Konumu",
    "formula": "ce (eril) · cet (eril+ünlü/h) · cette (dişil) · ces (çoğul) | Çoğu sıfat ismin ARKASINA gelir",
    "rule": "'Bu / şu' derken ismin cinsiyetine göre 'ce, cet, cette, ces' seçilir. Sıfatlar niteledikleri isme cinsiyet (-e) ve sayı (-s) bakımından uyar. En büyük söz dizimi farkı: Renkler, milliyetler ve çoğu sıfat ismin ARKASINA gelir (une voiture rouge); yalnızca kısa ve sık kullanılan BAGS sıfatları (bon, beau, grand, petit, jeune, vieux, nouveau, joli) ismin önüne gelir.",
    "examples": [
      { "en": "ce livre · cet homme · cette maison · ces enfants", "tr": "bu kitap · bu adam · bu ev · bu çocuklar" },
      { "en": "une petite maison blanche", "tr": "küçük beyaz bir ev ('petite' önde, 'blanche' arkada)" },
      { "en": "un film intéressant -> des films intéressants", "tr": "ilginç bir film -> ilginç filmler" }
    ],
    "trap": "Türkçede tüm sıfatlar ismin önündedir; 'une rouge voiture' veya 'un turc café' demeyin -> 'une voiture rouge', 'un café turc'.",
    "sla": "Sola dallanmadan sağa dallanan sıfat öbeğine geçiş",
    "keywords": [
      { "en": "ce / cet / cette / ces", "tr": "bu / şu / bunlar" },
      { "en": "grand(e) / petit(e) / bon(ne)", "tr": "büyük / küçük / iyi (ismin önünde)" },
      { "en": "nouveau / nouvel / nouvelle", "tr": "yeni (düzensiz sıfat)" }
    ]
  },
  {
    "id": 13,
    "step": 7,
    "level": "A1+",
    "title": "Birleşik Artikeller (au / aux / du / des) ve Yer Edatları (à / en / chez)",
    "formula": "à + le = au · à + les = aux · de + le = du · de + les = des | Şehir: à · Dişil ülke: en · Kişi/ev: chez",
    "rule": "Fransızcada 'à + le' asla ayrı yazılmaz, daima 'au' olur; 'de + le' ise 'du' olur ('à la' ve 'à l'' değişmez). Şehirlerde 'à' (à Paris), dişil ülkelerde ve kıtalarda 'en' (en Turquie, en France, en Europe), eril ülkelerde 'au' (au Japon), birinin evinde/iş yerinde ise 'chez' (chez moi, chez le médecin) kullanılır.",
    "examples": [
      { "en": "Je vais au cinéma et je reviens du parc.", "tr": "Sinemaya gidiyorum ve parktan dönüyorum." },
      { "en": "J'habite à Ankara, en Turquie.", "tr": "Türkiye'de, Ankara'da yaşıyorum." },
      { "en": "Ce soir, on dîne chez mes parents.", "tr": "Bu akşam ailemin evinde akşam yemeği yiyoruz." }
    ],
    "trap": "'Je vais à le bureau' veya 'Je vais à le médecin' YANLIŞTIR -> 'au bureau' ve kişi/meslek için 'chez le médecin' kullanılır!",
    "sla": "Uzamsal haritalama ve zorunlu kaynaşma",
    "keywords": [
      { "en": "au / à la / à l' / aux", "tr": "-e/-a, -de/-da (birleşik)" },
      { "en": "du / de la / de l' / des", "tr": "-den/-dan, -nın (birleşik)" },
      { "en": "en Turquie / en France / au Canada", "tr": "ülke edatları" },
      { "en": "chez moi / chez le docteur", "tr": "evimde / doktorda" }
    ]
  },
  {
    "id": 14,
    "step": 7,
    "level": "A1+",
    "title": "aller Fiili ve Yakın Gelecek Zaman (Le futur proche)",
    "formula": "aller (vais · vas · va · allons · allez · vont) + MASTAR FİİL",
    "rule": "Gelecek plan ve niyetleri anlatmanın en doğal ve en erken edinilen yolu 'aller' fiilini şimdiki zamanda çekip arkasına doğrudan mastar (çekimsiz) fiil getirmektir. Olumsuzda 'ne ... pas' sadece 'aller' fiilini sarar (Je ne vais pas partir).",
    "examples": [
      { "en": "Demain, je vais visiter le musée.", "tr": "Yarın müzeyi ziyaret edeceğim." },
      { "en": "Nous allons manger au restaurant ce soir.", "tr": "Bu akşam restoranda yemek yiyeceğiz." },
      { "en": "Il ne va pas pleuvoir aujourd'hui.", "tr": "Bugün yağmur yağmayacak." }
    ],
    "trap": "İki fiil yan yana geldiğinde yalnızca ilk fiil ('aller') çekilir, ikinci fiil daima mastar kalır ('Je vais travaille' yanlış -> 'Je vais travailler').",
    "sla": "Düşük bilişsel yüklü gelecek çerçevesi",
    "keywords": [
      { "en": "je vais / tu vas / il va", "tr": "gideceğim / ...-eceğim" },
      { "en": "nous allons / vous allez / ils vont", "tr": "...-eceğiz / -eceksiniz / -ecekler" },
      { "en": "demain / ce soir / bientôt", "tr": "yarın / bu akşam / yakında" }
    ]
  },
  {
    "id": 15,
    "step": 8,
    "level": "A2",
    "title": "Evet/Hayır Soruları: 3 Yol (Tonlama · Est-ce que · Devrik)",
    "formula": "1) Tu parles français ? · 2) Est-ce que tu parles français ? · 3) Parles-tu français ?",
    "rule": "Fransızcada soru kurmanın 3 düzeyi vardır: 1) Günlük konuşmada cümle sırasını bozmadan sesi yükseltmek (Tu viens ?), 2) Hem günlük hem standart en güvenli yol olan başa 'Est-ce que' (ünlüde 'Est-ce qu'') getirmek, 3) Resmi yazı ve konuşmada özne ile fiili tireyle ters çevirmek (Avez-vous... ? / Parle-t-il ?).",
    "examples": [
      { "en": "Est-ce que tu habites ici ?", "tr": "Burada mı yaşıyorsun? (Standart, en güvenli)" },
      { "en": "Est-ce qu'il travaille aujourd'hui ?", "tr": "O bugün çalışıyor mu?" },
      { "en": "Avez-vous une réservation ?", "tr": "Rezervasyonunuz var mı? (Resmi devrik)" }
    ],
    "trap": "'Est-ce que' kullandıktan sonra tekrar devrik yapı yapmayın ('Est-ce que parles-tu ?' yanlış -> 'Est-ce que tu parles ?'). Olumsuz bir soruya 'evet' derken 'Oui' değil 'Si !' denir.",
    "sla": "İşlenebilirlik Evre 3: Soru Sözdizimi",
    "keywords": [
      { "en": "Est-ce que / Est-ce qu'", "tr": "... mı / mi? (standart soru)" },
      { "en": "Oui / Non / Si", "tr": "Evet / Hayır / Aksine evet!" }
    ]
  },
  {
    "id": 16,
    "step": 8,
    "level": "A2",
    "title": "Soru Sözcükleri (Où, Quand, Comment, Pourquoi, Combien, Quel)",
    "formula": "Soru sözcüğü + est-ce que + Özne + Fiil | Quel / Quelle / Quels / Quelles + isim",
    "rule": "Bilgi soruları 'Où' (nerede), 'Quand' (ne zaman), 'Comment' (nasıl), 'Pourquoi' (neden -> yanıt 'Parce que'), 'Qui' (kim), 'Combien de' (kaç tane / ne kadar) ve 'Qu'est-ce que' (ne) ile kurulur. 'Hangi' anlamına gelen 'Quel' nitelediği ismin cinsiyet ve sayısına uyar.",
    "examples": [
      { "en": "Où est-ce que tu vas ? / Qu'est-ce que tu fais ?", "tr": "Nereye gidiyorsun? / Ne yapıyorsun?" },
      { "en": "Quelle heure est-il ? / Quel est ton numéro ?", "tr": "Saat kaç? / Numaran nedir?" },
      { "en": "Pourquoi apprends-tu le français ? — Parce que j'aime cette langue.", "tr": "Neden Fransızca öğreniyorsun? — Çünkü bu dili seviyorum." }
    ],
    "trap": "'Pourquoi' (neden) ile 'Parce que' (çünkü) birbirine çok benzer, karıştırmayın! Ayrıca 'Ne?' derken cümle başında 'Que' yerine 'Qu'est-ce que' kullanmak çok daha doğaldır.",
    "sla": "Wh- soru üretimi ve cinsiyet uyumu",
    "keywords": [
      { "en": "Où / Quand / Comment", "tr": "Nerede / Ne zaman / Nasıl" },
      { "en": "Pourquoi / Parce que", "tr": "Neden / Çünkü" },
      { "en": "Qu'est-ce que / Qui", "tr": "Ne / Kim" },
      { "en": "Combien (de) / Quel(le)", "tr": "Ne kadar (kaç) / Hangi" }
    ]
  },
  {
    "id": 17,
    "step": 9,
    "level": "A2",
    "title": "Partitif Artikeller (du / de la / de l' / des)",
    "formula": "du (eril) · de la (dişil) · de l' (ünlü/h) · des (çoğul) — 'biraz / belirsiz miktar'",
    "rule": "Türkçede 'ekmek yiyorum, su içiyorum' derken ismin önüne bir şey gelmez; Fransızcada ise sayılamayan veya belirsiz miktardaki yiyecek, içecek ve soyut kavramların önüne mutlaka Partitif Artikel konur: 'du pain, de la soupe, de l'eau, du courage'.",
    "examples": [
      { "en": "Je mange du fromage et je bois de l'eau.", "tr": "Peynir yiyorum ve su içiyorum." },
      { "en": "Tu veux de la salade ou des pâtes ?", "tr": "Salata mı yoksa makarna mı istersin?" },
      { "en": "Il a de la patience et du temps.", "tr": "Onun sabrı ve vakti var." }
    ],
    "trap": "Türkçeden aktarımla 'Je bois eau' veya 'Je mange pain' ASLA denmez; mutlaka 'de l'eau / du pain' gerekir. Ama 'aimer / préférer / détester' fiilleriyle genel tercihte partitif değil belirli artikel ('J'aime le café') kullanılır!",
    "sla": "L1 Türkçe Kritik Odak: Partitif Sistem",
    "keywords": [
      { "en": "du pain / du café", "tr": "(biraz) ekmek / kahve" },
      { "en": "de la viande / de la salade", "tr": "(biraz) et / salata" },
      { "en": "de l'eau / de l'huile", "tr": "(biraz) su / yağ" }
    ]
  },
  {
    "id": 18,
    "step": 9,
    "level": "A2",
    "title": "Miktar Zarfları (beaucoup de, un peu de) ve Olumsuzda 'de' Kuralı",
    "formula": "beaucoup / un peu / trop / assez / un kilo + DE (d') + isim (du/de la/des YOK!)",
    "rule": "Hem miktar bildiren ifadelerden sonra (beaucoup de, un peu de, trop de, un verre de) hem de olumsuz cümlelerde (ne ... pas de) partitif ve belirsiz artikellerin tamamı cinsiyet ve çoğul fark etmeksizin yalın 'de / d'' şekline iner.",
    "examples": [
      { "en": "Je bois beaucoup d'eau et un peu de café.", "tr": "Çok su ve biraz kahve içiyorum." },
      { "en": "Il y a trop de sucre dans ce thé.", "tr": "Bu çayda fazla şeker var." },
      { "en": "Je ne mange pas de viande.", "tr": "Et yemiyorum. ('pas de la viande' değil!)" }
    ],
    "trap": "'Beaucoup des amis' veya 'Beaucoup du temps' çok sık yapılan hatadır! Miktar zarfından sonra her zaman yalın 'de / d'' gelir: 'beaucoup d'amis', 'beaucoup de temps'.",
    "sla": "Niceleme ve artikel nötrleşmesi",
    "keywords": [
      { "en": "beaucoup de / peu de", "tr": "çok / az" },
      { "en": "un peu de / assez de / trop de", "tr": "biraz / yeterince / aşırı fazla" },
      { "en": "un verre de / une tasse de", "tr": "bir bardak / bir fincan" }
    ]
  },
  {
    "id": 19,
    "step": 10,
    "level": "A2",
    "title": "Kip Fiilleri (pouvoir, vouloir, devoir) ve savoir vs. connaître",
    "formula": "pouvoir / vouloir / devoir + MASTAR | savoir + beceri/bilgi · connaître + kişi/yer",
    "rule": "Yetenek ('pouvoir': peux/pouvons/peuvent), istek ('vouloir': veux/voulons/veulent) ve zorunluluk ('devoir': dois/devons/doivent) fiilleri doğrudan mastarla birleşir. Türkçede ikisi de 'bilmek/tanımak' olan 'savoir' (beceri veya bilgi: Je sais nager) ile 'connaître' (kişi, şehir, eser tanımak: Je connais Paris) kesin olarak ayrılır.",
    "examples": [
      { "en": "Je peux venir demain, mais je dois travailler tôt.", "tr": "Yarın gelebilirim ama erken çalışmak zorundayım." },
      { "en": "Tu veux boire quelque chose ?", "tr": "Bir şey içmek ister misin?" },
      { "en": "Je connais bien Istanbul, mais je ne sais pas conduire.", "tr": "İstanbul'u iyi tanırım ama araba kullanmayı bilmem." }
    ],
    "trap": "Bir kişiyi veya şehri tanırken 'Je sais Ali / Je sais Paris' demeyin -> 'Je connais Ali / Je connais Paris'. Beceri ve cümle ('que...') için daima 'savoir' kullanın.",
    "sla": "Kiplik ve sözcüksel anlam ayrışması",
    "keywords": [
      { "en": "pouvoir (peux/peut)", "tr": "-ebilmek (yetenek/izin)" },
      { "en": "vouloir (veux/veut)", "tr": "istemek" },
      { "en": "devoir (dois/doit)", "tr": "zorunda olmak" },
      { "en": "savoir vs. connaître", "tr": "bilmek (beceri/olgu) vs. tanımak (kişi/yer)" }
    ]
  },
  {
    "id": 20,
    "step": 10,
    "level": "A2",
    "title": "Çekirdek Düzensiz Fiiller (faire, prendre, venir) ve Yakın Geçmiş (venir de)",
    "formula": "faire (fais/fait/faites/font) · prendre (prends/prenons/prennent) · venir de + MASTAR",
    "rule": "'faire' (yapmak — hava durumu ve sporlarda da kullanılır: Il fait beau, je fais du sport), 'prendre' (almak, binmek, içmek/yemek) ve 'venir' (gelmek) günlük Fransızcanın omurgasıdır. 'venir de + mastar' kalıbı 'az önce yaptım' (Passé Récent) anlamını verir.",
    "examples": [
      { "en": "Je fais du sport le matin et je prends le métro.", "tr": "Sabah spor yapıyorum ve metroya biniyorum." },
      { "en": "Il fait chaud aujourd'hui.", "tr": "Bugün hava sıcak." },
      { "en": "Je viens d'arriver à la maison.", "tr": "Eve az önce vardım." }
    ],
    "trap": "'faire' fiilinin 'vous' çekimi 'faisez' değil 'vous faites'dir! Hava durumunda 'Le temps est chaud' yerine 'Il fait chaud / Il fait froid' kalıbını kullanın.",
    "sla": "Yüksek frekanslı düzensiz fiil blokları",
    "keywords": [
      { "en": "faire du sport / faire la cuisine", "tr": "spor yapmak / yemek pişirmek" },
      { "en": "prendre le bus / prendre un café", "tr": "otobüse binmek / kahve içmek" },
      { "en": "venir de + mastar", "tr": "az önce ...-mek" }
    ]
  },
  {
    "id": 21,
    "step": 11,
    "level": "A2",
    "title": "Dönüşlü Fiiller (Les verbes pronominaux: se lever, s'appeler)",
    "formula": "je me · tu te · il/elle/on se · nous nous · vous vous · ils/elles se + fiil",
    "rule": "Günlük rutin eylemlerinin çoğu Fransızcada dönüşlüdür: 's'appeler' (adı olmak), 'se réveiller' (uyanmak), 'se lever' (kalkmak), 'se doucher' (duş almak), 'se coucher' (yatmak), 'se reposer' (dinlenmek). Olumsuzda 'ne' dönüşlü zamirin önüne, 'pas' fiilin arkasına gelir: 'Je ne me lève pas tôt'.",
    "examples": [
      { "en": "Je me réveille à sept heures et je me lève vite.", "tr": "Saat yedide uyanıyorum ve hemen kalkıyorum." },
      { "en": "Nous nous promenons dans le parc le dimanche.", "tr": "Pazar günleri parkta yürüyüş yapıyoruz." },
      { "en": "Tu ne te couches pas tard ?", "tr": "Geç yatmıyor musun?" }
    ],
    "trap": "Dönüşlü zamiri düşürmek anlamı değiştirir veya bozar ('Je lève' = bir şeyi kaldırıyorum; 'Je me lève' = ayağa/yataktan kalkıyorum). 'Nous nous...' tekrarını görünce şaşırmayın, tamamen doğrudur!",
    "sla": "Günlük rutin argüman yapısı",
    "keywords": [
      { "en": "se réveiller / se lever", "tr": "uyanmak / kalkmak" },
      { "en": "se laver / s'habiller", "tr": "yıkanmak / giyinmek" },
      { "en": "se reposer / se coucher", "tr": "dinlenmek / yatmak" },
      { "en": "s'appeler / se souvenir", "tr": "adı olmak / hatırlamak" }
    ]
  },
  {
    "id": 22,
    "step": 11,
    "level": "A2",
    "title": "Saatler, Sıklık Zarfları ve Zaman Bağlaçları (avant de / après)",
    "formula": "Il est + saat (heure/heures) · Özne + Fiil + sıklık zarfı (toujours, souvent, rarement)",
    "rule": "Saat söylerken daima 'Il est...' kullanılır (Il est huit heures et demie / midi / minuit). 'toujours, souvent, parfois, rarement, déjà' gibi kısa sıklık zarfları şimdiki zamanda çekimli fiilin HEMEN ARKASINA gelir (Je bois toujours du thé). 'avant de + mastar' (-meden önce) ve 'pendant + isim' (boyunca) günlük anlatıyı bağlar.",
    "examples": [
      { "en": "Il est neuf heures et quart. Le train part à midi.", "tr": "Saat dokuzu çeyrek geçiyor. Tren öğlen 12'de kalkıyor." },
      { "en": "Je lis souvent avant de dormir.", "tr": "Uyumadan önce sık sık kitap okurum." },
      { "en": "Elle ne boit jamais de café le soir.", "tr": "O akşamları asla kahve içmez." }
    ],
    "trap": "İngilizcedeki gibi zarfı fiilin önüne koymayın ('Je toujours bois' yanlış -> 'Je bois toujours'). Saatlerde 12:00 için 'douze heures' değil 'midi' (öğlen) ve 'minuit' (gece yarısı) kullanılır.",
    "sla": "Zamansal dizilim ve zarf konumu",
    "keywords": [
      { "en": "et quart / et demie / moins le quart", "tr": "çeyrek geçe / buçuk / çeyrek kala" },
      { "en": "midi / minuit", "tr": "öğlen 12 / gece yarısı" },
      { "en": "toujours / souvent / parfois / jamais", "tr": "her zaman / sık sık / bazen / asla" },
      { "en": "avant de + mastar / pendant", "tr": "-meden önce / boyunca" }
    ]
  },
  {
    "id": 23,
    "step": 12,
    "level": "A2+",
    "title": "Geçmiş Zaman (Passé Composé) — avoir ile Kurulum",
    "formula": "Özne + avoir (şimdiki) + Participe Passé (-er -> -é · -ir -> -i · -re -> -u)",
    "rule": "Fransızcada bitmiş geçmiş olayları anlatmanın ana zamanı 'Passé Composé'dir. Fiillerin büyük çoğunluğu 'avoir' yardımcı fiili + geçmiş ortaç (participe passé) ile kurulur. Sık düzensiz ortaçlar: être -> été, avoir -> eu, faire -> fait, prendre -> pris, voir -> vu, boire -> bu, lire -> lu, écrire -> écrit, dire -> dit.",
    "examples": [
      { "en": "Hier, j'ai regardé un film et j'ai mangé une pizza.", "tr": "Dün bir film izledim ve pizza yedim." },
      { "en": "Nous avons pris le train et nous avons vu la mer.", "tr": "Trene bindik ve denizi gördük." },
      { "en": "Tu n'as pas fini ton travail ?", "tr": "İşini bitirmedin mi? ('ne ... pas' yardımcıyı sarar)" }
    ],
    "trap": "Olumsuzda 'pas' geçmiş ortacın arkasına değil, yardımcı fiilin ('avoir') arkasına gelir: 'Je n'ai pas mangé' ('Je n'ai mangé pas' YANLIŞTIR!).",
    "sla": "Bileşik geçmiş işlemlemesi",
    "keywords": [
      { "en": "j'ai parlé / j'ai fini / j'ai vendu", "tr": "konuştum / bitirdim / sattım" },
      { "en": "été · eu · fait · pris · vu · bu · lu", "tr": "en sık düzensiz participe passé'ler" },
      { "en": "hier / la semaine dernière / il y a deux jours", "tr": "dün / geçen hafta / iki gün önce" }
    ]
  },
  {
    "id": 24,
    "step": 12,
    "level": "A2+",
    "title": "Passé Composé — être ile Kurulan Fiiller ve Özne Uyumu",
    "formula": "Özne + être (şimdiki) + Participe Passé (+ -e dişil / + -s çoğul uyumu!)",
    "rule": "Yön/durum değişimi bildiren ~16 temel fiil (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, retourner, passer) ve TÜM dönüşlü fiiller (se lever, se promener...) Passé Composé'de 'avoir' yerine 'être' alır ve ortaç öznenin cinsiyet/sayısına göre '-e / -s / -es' uyumu alır!",
    "examples": [
      { "en": "Elle est allée à Paris et elle est restée trois jours.", "tr": "O (kadın) Paris'e gitti ve üç gün kaldı." },
      { "en": "Nous sommes arrivés tôt ce matin.", "tr": "Bu sabah erken vardık." },
      { "en": "Je me suis levé(e) à huit heures.", "tr": "Saat sekizde kalktım. (Dönüşlü fiilde her zaman être!)" }
    ],
    "trap": "'J'ai allé' veya 'Je m'ai levé' en sık A2 hatalarıdır -> daima 'Je suis allé(e)' ve 'Je me suis levé(e)'. 'être' varsa cinsiyet/çoğul uyumunu unutmayın.",
    "sla": "Yardımcı fiil ayrımı ve morfolojik uyum",
    "keywords": [
      { "en": "aller / venir / arriver / partir", "tr": "gitmek / gelmek / varmak / ayrılmak" },
      { "en": "entrer / sortir / monter / descendre", "tr": "girmek / çıkmak / çıkmak(yukarı) / inmek" },
      { "en": "rester / tomber / naître / mourir", "tr": "kalmak / düşmek / doğmak / ölmek" }
    ]
  },
  {
    "id": 25,
    "step": 13,
    "level": "A2+",
    "title": "Şimdiki Hikâye ve Geçmiş Alışkanlık (L'imparfait)",
    "formula": "nous (şimdiki) kökü + -ais · -ais · -ait · -ions · -iez · -aient (Tek düzensiz kök: être -> ét-)",
    "rule": "'Imparfait' geçmişteki alışkanlıkları ('her yaz giderdik'), devam eden durumları ('yağmur yağıyordu') ve ortam/kişi betimlemelerini ('hava güzeldi, yorgundum') anlatır. Kurulumu neredeyse istisnasızdır: fiilin 'nous' şimdiki zaman çekiminden '-ons' atılır ve '-ais, -ais, -ait, -ions, -iez, -aient' eklenir.",
    "examples": [
      { "en": "Quand j'étais enfant, j'habitais près de la mer.", "tr": "Çocukken denizin yanında yaşıyordum / yaşardım." },
      { "en": "Il faisait beau et les oiseaux chantaient.", "tr": "Hava güzeldi ve kuşlar ötüyordu." },
      { "en": "Nous allions souvent au cinéma ensemble.", "tr": "Birlikte sık sık sinemaya giderdik." }
    ],
    "trap": "İngilizcedeki gibi sadece '-yordu' değil, Türkçedeki '-erdi / -ardı' (geçmiş alışkanlık) ve 'idi' (durum betimlemesi) için de Imparfait kullanılır.",
    "sla": "Görünüş (Aspect): Süreç ve Arka Plan",
    "keywords": [
      { "en": "j'étais / j'avais / je faisais", "tr": "idim / sahiptim / yapardım" },
      { "en": "quand j'étais petit(e)", "tr": "küçükken" },
      { "en": "avant / à cette époque / chaque été", "tr": "eskiden / o dönemde / her yaz" }
    ]
  },
  {
    "id": 26,
    "step": 13,
    "level": "A2+",
    "title": "Passé Composé vs. Imparfait Ayrımı",
    "formula": "Arka plan / süren durum = Imparfait · Anlık / kesen / bitmiş olay = Passé Composé",
    "rule": "Bir hikâye anlatırken sahneyi, havayı, duyguları ve kesintiye uğrayan süreci 'Imparfait'; sahnede gerçekleşen somut, tek seferlik, zamanı belli olayları ise 'Passé Composé' ile kurarız. İkisi tek cümlede sıkça birlikte kullanılır.",
    "examples": [
      { "en": "Je dormais (Imparfait) quand le téléphone a sonné (PC).", "tr": "Telefon çaldığında uyuyordum." },
      { "en": "Il pleuvait, alors nous avons pris un taxi.", "tr": "Yağmur yağıyordu, bu yüzden taksiye bindik." }
    ],
    "trap": "Türkçedeki '-di' eki bazen durum ('Hava soğuktu' -> Il faisait froid) bazen olay ('Dün soğuk oldu/dondu') anlatır; olayın 'arka plan mı, ana hareket mi' olduğuna karar vererek zaman seçin.",
    "sla": "Anlatısal görünüş karşıtlığı",
    "keywords": [
      { "en": "pendant que + Imparfait", "tr": "... iken (süren süreç)" },
      { "en": "soudain / tout à coup + PC", "tr": "aniden (kesen olay)" }
    ]
  },
  {
    "id": 27,
    "step": 13,
    "level": "A2+",
    "title": "Temel Nesne Zamirleri (le / la / les · lui / leur · y · en)",
    "formula": "Özne + NESNE ZAMİRİ + Çekimli Fiil (İsim tekrarı yerine fiilin ÖNÜNE gelir!)",
    "rule": "Fransızcada nesne zamirleri İngilizcedeki gibi fiilin arkasına değil, FİİLİN ÖNÜNE yerleşir. Doğrudan nesne (COD): 'me, te, le, la, nous, vous, les'. 'à + kişi' yerine dolaylı nesne (COI): 'lui' (ona), 'leur' (onlara). 'à + yer' yerine 'y' (oraya/orada); 'de + isim / miktar' yerine 'en' (ondan) kullanılır.",
    "examples": [
      { "en": "Tu vois ce film ? — Oui, je le regarde ce soir.", "tr": "Bu filmi görüyor musun? — Evet, onu bu akşam izliyorum." },
      { "en": "Je parle à Paul -> Je lui parle.", "tr": "Paul ile konuşuyorum -> Onunla konuşuyorum." },
      { "en": "Tu vas à Paris ? — Oui, j'y vais. / Tu veux du café ? — Oui, j'en veux.", "tr": "Paris'e gidiyor musun? — Evet, oraya gidiyorum. / Kahve ister misin? — Evet, (ondan) istiyorum." }
    ],
    "trap": "'Je vois le' veya 'Je parle à lui' demeyin! Nesne zamiri çekimli fiilin ÖNÜNDE yer alır ('Je le vois', 'Je lui parle'). Mastarlı yapılarda ise mastarın hemen önüne gelir ('Je vais le voir').",
    "sla": "İşlenebilirlik Evre 3–4: Öncül zamir yerleşimi",
    "keywords": [
      { "en": "le / la / l' / les", "tr": "onu / onları (doğrudan nesne)" },
      { "en": "lui / leur", "tr": "ona / onlara (à + kişi)" },
      { "en": "y / en", "tr": "oraya-orada / ondan-biraz" }
    ]
  },
  {
    "id": 28,
    "step": 13,
    "level": "A2+",
    "title": "Basit Gelecek (Futur Simple) ve Karşılaştırma (plus / moins / aussi ... que)",
    "formula": "Mastar + -ai · -as · -a · -ons · -ez · -ont | plus / moins / aussi + sıfat + que",
    "rule": "Uzak gelecek, tahmin ve 'si + şimdiki zaman' koşullarında Basit Gelecek kullanılır: çoğu fiilde mastar gövdesine '-ai, -as, -a, -ons, -ez, -ont' eklenir (je parlerai, nous finirons). Sık düzensiz gövdeler: être -> ser-, avoir -> aur-, aller -> ir-, faire -> fer-, pouvoir -> pourr-, vouloir -> voudr-. Karşılaştırmada 'plus ... que' (daha), 'moins ... que' (daha az), 'aussi ... que' (kadar) kullanılır.",
    "examples": [
      { "en": "L'année prochaine, j'irai en France et je parlerai mieux.", "tr": "Gelecek yıl Fransa'ya gideceğim ve daha iyi konuşacağım." },
      { "en": "Si tu viens, nous serons très contents.", "tr": "Gelirsen çok mutlu olacağız." },
      { "en": "Le train est plus rapide que le bus, et aussi confortable.", "tr": "Tren otobüsten daha hızlı ve onun kadar konforlu." }
    ],
    "trap": "'plus bon' denmez -> 'meilleur(e)' (daha iyi); 'plus bien' denmez -> 'mieux' (daha iyi, zarf). Ayrıca 'si' yan cümlesinde gelecek zaman kullanılmaz ('Si tu viendras' yanlış -> 'Si tu viens').",
    "sla": "Uzak gelecek ve oransal kıyaslama",
    "keywords": [
      { "en": "je serai / j'aurai / j'irai / je ferai", "tr": "olacağım / sahip olacağım / gideceğim / yapacağım" },
      { "en": "plus ... que / moins ... que / aussi ... que", "tr": "daha ... / daha az ... / ... kadar" },
      { "en": "meilleur(e) / mieux", "tr": "daha iyi (sıfat / zarf)" }
    ]
  },
  {
    "id": 29,
    "step": 14,
    "level": "B1",
    "title": "Temel İlgi Zamirleri (qui / que / où)",
    "formula": "qui + FİİL (özne) · que (qu') + ÖZNE + FİİL (nesne) · où (yer veya zaman)",
    "rule": "İki kısa cümleyi tek akıcı cümlede birleştiren ilgi zamirleri B1'in temelidir: 'qui' yan cümlenin ÖZNESİDİR (arkasından doğrudan fiil gelir); 'que / qu'' yan cümlenin NESNESİDİR (arkasından özne + fiil gelir); 'où' hem yer ('la ville où j'habite') hem de zaman ('le jour où je suis arrivé') bildirir.",
    "examples": [
      { "en": "C'est un ami qui parle trois langues.", "tr": "Bu üç dil konuşan bir arkadaş." },
      { "en": "Le livre que je lis est passionnant.", "tr": "Okuduğum kitap sürükleyici." },
      { "en": "Lyon est la ville où j'ai étudié.", "tr": "Lyon, okuduğum şehirdir." }
    ],
    "trap": "'qui' ünlü önünde ASLA 'qu'' diye kısalmaz ('qui aime' doğrudur); sadece 'que' kısalır ('qu'il aime'). Ayrıca İngilizcedeki gibi 'que' zamirini düşüremezsiniz ('Le livre je lis' YANLIŞTIR -> 'Le livre que je lis').",
    "sla": "L1 Türkçe Sola → Sağa Dallanma (B1)",
    "keywords": [
      { "en": "qui + fiil", "tr": "...-en / -an (özne)" },
      { "en": "que / qu' + özne", "tr": "...-diğim / -dığı (nesne)" },
      { "en": "où", "tr": "ki orada / ki o zaman" }
    ]
  },
  {
    "id": 30,
    "step": 14,
    "level": "B1",
    "title": "Belirsiz Sıfat ve Zamirler (tout / chaque / plusieurs / aucun)",
    "formula": "tout / toute / tous / toutes · chaque + tekil · plusieurs + çoğul · ne ... aucun(e) + tekil",
    "rule": "'tout' nitelediği ismin cinsiyet ve sayısına uyar (tout le jour, toute la nuit, tous les amis, toutes les semaines). 'chaque' (her) daima tekil isimle, 'plusieurs' (birkaç) daima çoğul isimle, 'ne ... aucun(e)' (hiçbir) ise daima tekil isimle ve 'pas' olmadan kullanılır.",
    "examples": [
      { "en": "Tous les étudiants ont compris toute la leçon.", "tr": "Tüm öğrenciler dersin tamamını anladı." },
      { "en": "J'ai plusieurs questions, mais je n'ai aucune idée.", "tr": "Birkaç sorum var ama hiçbir fikrim yok." }
    ],
    "trap": "'ne ... pas aucun' gibi çift olumsuzluk kurmayın -> 'pas' atılır: 'Je n'ai aucun problème'. 'tous' tek başına zamir olduğunda sondaki '-s' okunur (/tus/).",
    "sla": "Genel niceleme ve uyum",
    "keywords": [
      { "en": "tout / toute / tous / toutes", "tr": "tüm, bütün, hepsi" },
      { "en": "chaque / chacun(e)", "tr": "her / her biri" },
      { "en": "plusieurs / aucun(e)", "tr": "birkaç / hiçbir" }
    ]
  },
  {
    "id": 31,
    "step": 15,
    "level": "B1",
    "title": "İleri İlgi Zamirleri (dont · ce qui · ce que · lequel)",
    "formula": "dont = de + isim yerine · ce qui (özne: olan şey) · ce que (nesne: ...-diğim şey)",
    "rule": "Bir fiil veya sıfat 'de' edatı alıyorsa (parler de, avoir besoin de, être fier de), ilgi zamiri olarak daima 'dont' kullanılır. Öncesinde belirli bir isim yoksa 'şey' anlamında 'ce qui' (özne), 'ce que' (nesne) ve 'ce dont' ('de' alan fiillerle) kullanılır.",
    "examples": [
      { "en": "Voici le film dont je t'ai parlé hier.", "tr": "İşte dün sana bahsettiğim film. (parler DE)" },
      { "en": "Dis-moi ce qui te plaît et ce que tu veux faire.", "tr": "Bana hoşuna giden şeyi ve ne yapmak istediğini söyle." },
      { "en": "C'est exactement ce dont j'ai besoin.", "tr": "Tam olarak ihtiyacım olan şey bu." }
    ],
    "trap": "'le film que je t'ai parlé' yanlıştır! Fiil 'parler de' olduğu için 'que' değil 'dont' seçilmelidir. 'ce qui / ce que' yapılarında da 'ce' atlanmaz.",
    "sla": "Edatlı yan tümce bağlama",
    "keywords": [
      { "en": "dont", "tr": "hakkında / ki onun / ki ondan (de yerine)" },
      { "en": "ce qui / ce que / ce dont", "tr": "... olan şey / ...-diğim şey" },
      { "en": "lequel / laquelle / lesquels", "tr": "hangisi / ki onunla (edat sonrası)" }
    ]
  },
  {
    "id": 32,
    "step": 15,
    "level": "B1",
    "title": "Çift Nesne Zamiri Sıralaması (me le · le lui · y · en)",
    "formula": "1) me/te/se/nous/vous -> 2) le/la/les -> 3) lui/leur -> 4) y -> 5) en + FİİL",
    "rule": "Aynı cümlede iki nesne zamiri birden kullanıldığında sabit bir sıra izlenir: 'me/te/nous/vous' daima 'le/la/les'ten ÖNCE gelir (Il me le donne); ancak 'le/la/les' daima 'lui/leur'den ÖNCE gelir (Je le lui donne). 'y' ve 'en' her zaman en sonda, fiilin hemen önündedir.",
    "examples": [
      { "en": "Tu me prêtes ce livre ? — Oui, je te le prête.", "tr": "Bu kitabı bana ödünç verir misin? — Evet, sana onu ödünç veriyorum." },
      { "en": "Je donne la clé à Paul -> Je la lui donne.", "tr": "Anahtarı Paul'e veriyorum -> Ona onu veriyorum." },
      { "en": "Il m'en parle souvent.", "tr": "Bana ondan sık sık bahseder." }
    ],
    "trap": "'Je lui le donne' yanlıştır -> 3. şahıslarda önce doğrudan nesne (le/la/les), sonra dolaylı nesne (lui/leur) gelir: 'Je le lui donne'.",
    "sla": "Çoklu zamir işlemleme sırası",
    "keywords": [
      { "en": "je te le / il me la", "tr": "sana onu / bana onu" },
      { "en": "je le lui / nous les leur", "tr": "ona onu / onlara onları" },
      { "en": "il y en a", "tr": "(ondan/orada) var" }
    ]
  },
  {
    "id": 33,
    "step": 16,
    "level": "B1",
    "title": "Miş'li Geçmiş Zaman (Le plus-que-parfait)",
    "formula": "Özne + avoir / être (Imparfait: avais/étais) + Participe Passé",
    "rule": "Geçmişte gerçekleşen bir olaydan DAHA ÖNCE tamamlanmış eylemi (flashback) anlatır. Kurulumu Passé Composé ile birebir aynıdır; yalnızca yardımcı fiil ('avoir' veya 'être') şimdiki zamanda değil Imparfait zamanında çekilir.",
    "examples": [
      { "en": "Quand je suis arrivé à la gare, le train était déjà parti.", "tr": "Gara vardığımda tren çoktan kalkmıştı." },
      { "en": "Elle avait oublié son parapluie, alors elle a été mouillée.", "tr": "Şemsiyesini unutmuştu, bu yüzden ıslandı." }
    ],
    "trap": "'être' alan fiillerdeki özne uyumu Plus-que-parfait'de de aynen geçerlidir: 'Elle était partie', 'Nous étions arrivés'.",
    "sla": "Çift referanslı geçmiş zaman haritalama",
    "keywords": [
      { "en": "j'avais fait / j'étais allé(e)", "tr": "yapmıştım / gitmiştim" },
      { "en": "déjà / auparavant", "tr": "çoktan / daha önce" }
    ]
  },
  {
    "id": 34,
    "step": 16,
    "level": "B1",
    "title": "Geçmiş Mastar (après avoir / être + PP) ve Zaman Uyumu",
    "formula": "après + avoir / être + Participe Passé (Aynı özne!) · avant de + yalın mastar",
    "rule": "Türkçedeki '...-dikten sonra' yapısı Fransızcada iki eylemin öznesi aynıysa 'après + avoir/être + Participe Passé' (Infinitif Passé) ile kurulur. 'avant de' ise yalın mastar alır.",
    "examples": [
      { "en": "Après avoir fini mon travail, je suis sorti avec des amis.", "tr": "İşimi bitirdikten sonra arkadaşlarla dışarı çıktım." },
      { "en": "Après être rentrée chez elle, elle s'est reposée.", "tr": "Eve döndükten sonra dinlendi." }
    ],
    "trap": "'Après finir' veya 'Après manger' YANLIŞTIR! Fransızcada 'après' sonrası daima geçmiş mastar gelir: 'après avoir fini', 'après avoir mangé'.",
    "sla": "Sözdizimsel yoğunlaştırma (Infinitif Passé)",
    "keywords": [
      { "en": "après avoir + PP", "tr": "...-dikten sonra (avoir fiilleri)" },
      { "en": "après être + PP", "tr": "...-dikten sonra (être fiilleri)" }
    ]
  },
  {
    "id": 35,
    "step": 17,
    "level": "B1",
    "title": "Şimdiki Koşul Kipi (Le conditionnel présent)",
    "formula": "Futur Simple kökü + Imparfait ekleri (-ais · -ais · -ait · -ions · -iez · -aient)",
    "rule": "Conditionnel Présent 3 temel işlev görür: 1) Kibar istek ve teklif (Je voudrais, Pourriez-vous... ?), 2) Tavsiye (Tu devrais dormir plus), 3) Varsayım veya teyit edilmemiş haber (Ce serait génial). Kurulumu çok düzenlidir: Futur Simple gövdesine Imparfait ekleri eklenir.",
    "examples": [
      { "en": "Pourriez-vous m'aider, s'il vous plaît ?", "tr": "Bana yardım edebilir misiniz lütfen?" },
      { "en": "À ta place, je prendrais le train plutôt que l'avion.", "tr": "Senin yerinde olsam uçak yerine trene binerdim." },
      { "en": "Tu devrais te reposer un peu.", "tr": "Biraz dinlenmelisin." }
    ],
    "trap": "Conditionnel sadece 'eğer' cümlelerinde değil, günlük nezaket ('Pourrais-tu...') ve tavsiye ('Tu devrais...') için de sürekli kullanılır.",
    "sla": "Pragmatik nezaket ve gerçek-dışı kip",
    "keywords": [
      { "en": "je voudrais / j'aimerais", "tr": "isterdim / çok isterdim" },
      { "en": "je pourrais / tu devrais", "tr": "yapabilirdim / yapmalısın" },
      { "en": "à ta place / ce serait", "tr": "senin yerinde olsam / ... olurdu" }
    ]
  },
  {
    "id": 36,
    "step": 17,
    "level": "B1",
    "title": "2. Tip Varsayımsal Koşul Cümlesi (Si + Imparfait → Conditionnel)",
    "formula": "Si + Imparfait, Özne + Conditionnel Présent ('-seydim, ...-erdim')",
    "rule": "Şu an gerçek olmayan veya düşük olasılıklı hayali durumları kurmak için 'Si' yan cümlesinde Imparfait, ana cümlede ise Conditionnel Présent kullanılır. (1. Tip gerçekçi koşul: Si + Présent → Futur Simple).",
    "examples": [
      { "en": "Si j'avais plus de temps, j'apprendrais aussi l'italien.", "tr": "Daha fazla vaktim olsaydı İtalyanca da öğrenirdim." },
      { "en": "Si nous habitions près de la mer, nous nagerions tous les matins.", "tr": "Denizin yanında yaşasaydık her sabah yüzerdik." }
    ],
    "trap": "Fransızcada 'Si' kelimesinden hemen sonra ASLA Conditionnel ('-rais') gelmez! 'Si j'aurais le temps' en ünlü hatalardan biridir -> daima 'Si j'avais le temps'.",
    "sla": "Karşı-olgusal koşul mantığı",
    "keywords": [
      { "en": "Si j'avais / Si j'étais", "tr": "Sahip olsaydım / Olsaydım" },
      { "en": "Si je pouvais", "tr": "Yapabilseydim" }
    ]
  },
  {
    "id": 37,
    "step": 18,
    "level": "B1",
    "title": "İstek-Gereklilik Kipi (Le subjonctif présent — Kurulum & Zorunluluk)",
    "formula": "ils (şimdiki) kökü + -e · -es · -e · -ions · -iez · -ent | Düzensizler: sois, aie, aille, fasse, puisse",
    "rule": "Subjonctif bir zaman değil, ÖZNELLİK kipidir: zorunluluk (il faut que), istek (je veux que, j'aimerais que) ve duygu (je suis content que) bildiren ifadelerden sonra 'que' yan cümlesinde fiil Subjonctif çekilir. Çoğu fiilde 'ils' şimdiki zamanından '-ent' atılıp ekler getirilir (nous/vous Imparfait gibidir).",
    "examples": [
      { "en": "Il faut que tu finisses ce rapport aujourd'hui.", "tr": "Bu raporu bugün bitirmen gerekiyor." },
      { "en": "Je veux que nous allions au musée ensemble.", "tr": "Müzeye birlikte gitmemizi istiyorum." },
      { "en": "Je suis ravi que tu sois ici !", "tr": "Burada olmana çok sevindim!" }
    ],
    "trap": "İki fiilin öznesi AYNIYSA 'que + Subjonctif' KULLANILMAZ, doğrudan mastar gelir: 'Je veux que je parte' YANLIŞ -> 'Je veux partir'. Subjonctif iki farklı özne arasında kurulur!",
    "sla": "B1 Eşiği: Öznel Kip Sözdizimi",
    "keywords": [
      { "en": "il faut que / il est important que", "tr": "...-mesi gerekir / önemlidir" },
      { "en": "je veux que / je souhaite que", "tr": "...-mesini istiyorum / diliyorum" },
      { "en": "sois · aie · aille · fasse · puisse · sache", "tr": "en sık düzensiz subjonctif kökleri" }
    ]
  },
  {
    "id": 38,
    "step": 18,
    "level": "B1",
    "title": "Duygu, Değerlendirme ve İhtimal İfadeleriyle Subjonctif",
    "formula": "être content / triste / surpris / désolé que · avoir peur que · il est possible que + SUBJONCTIF",
    "rule": "Bir olaya karşı duygu (sevinç, üzüntü, korku, şaşkınlık), kişisel değer yargısı (il vaut mieux que, c'est dommage que) veya belirsizlik (il est possible que, je doute que) ifade ederken 'que' sonrası daima Subjonctif gelir.",
    "examples": [
      { "en": "C'est dommage qu'il ne puisse pas venir.", "tr": "Gelememesi ne yazık." },
      { "en": "J'ai peur que le train soit en retard.", "tr": "Trenin gecikmesinden korkuyorum." },
      { "en": "Il vaut mieux que tu prennes un manteau.", "tr": "Bir palto alsan daha iyi olur." }
    ],
    "trap": "Türkçede 'Gelememesi ne yazık' isim-fiille kurulur; Fransızcada mutlaka iki özneli 'que + Subjonctif' tümcesine açılır.",
    "sla": "Duygusal ve epistemik kiplik",
    "keywords": [
      { "en": "c'est dommage que / il vaut mieux que", "tr": "ne yazık ki / ...-se daha iyi olur" },
      { "en": "avoir peur que / craindre que", "tr": "...-mesinden korkmak" },
      { "en": "il est possible que / douter que", "tr": "mümkün ki / şüphe etmek" }
    ]
  },
  {
    "id": 39,
    "step": 19,
    "level": "B1",
    "title": "Subjonctif Alan Bağlaçlar (bien que · pour que · avant que · sans que)",
    "formula": "bien que (rağmen) · pour que / afin que (diye) · avant que (-meden önce) · sans que (-maksızın) + SUBJONCTIF",
    "rule": "Amaç, zıtlık, koşul ve zaman önceliği bildiren bazı bağlaçlar arkasından istisnasız Subjonctif ister: 'bien que' (rağmen), 'pour que' (olsun diye), 'avant que' (olmadan önce), 'sans que' (olmaksızın), 'à condition que' (şartıyla).",
    "examples": [
      { "en": "Bien qu'il fasse froid, nous sortons marcher.", "tr": "Hava soğuk olmasına rağmen yürüyüşe çıkıyoruz." },
      { "en": "Je parle lentement pour que tu comprennes tout.", "tr": "Her şeyi anlaman için yavaş konuşuyorum." },
      { "en": "Appelle-moi avant qu'il ne soit trop tard.", "tr": "Çok geç olmadan önce beni ara." }
    ],
    "trap": "Özne aynıysa 'pour que / avant que' yerine mastarlı 'pour + mastar' ve 'avant de + mastar' kullanılır ('Je travaille pour réussir').",
    "sla": "Karmaşık yan tümce bağlaçları",
    "keywords": [
      { "en": "bien que / quoique", "tr": "-e rağmen (+ Subjonctif)" },
      { "en": "pour que / afin que", "tr": "...-sin diye (+ Subjonctif)" },
      { "en": "avant que / jusqu'à ce que / sans que", "tr": "-meden önce / -e kadar / -maksızın" }
    ]
  },
  {
    "id": 40,
    "step": 19,
    "level": "B1",
    "title": "Subjonctif vs. Indicatif Ayrımı (penser que · espérer que · ne pas penser que)",
    "formula": "Olumlu inanç/kesinlik (penser, croire, espérer, être sûr que) -> INDICATIF | Olumsuz/soru -> SUBJONCTIF",
    "rule": "Fransızcanın en şık inceliği: 'penser que, croire que, trouver que' OLUMLU cümlede gerçeklik bildirdiği için normal Indicatif alır (Je pense qu'il vient); ancak OLUMSUZ veya SORU olduğunda şüpheye dönüştüğü için Subjonctif alır (Je ne pense pas qu'il vienne). 'espérer que' (ummak) ise olumlu cümlede daima Indicatif alır!",
    "examples": [
      { "en": "Je pense qu'il a raison. (Olumlu -> Indicatif)", "tr": "Onun haklı olduğunu düşünüyorum." },
      { "en": "Je ne pense pas qu'il ait raison. (Olumsuz -> Subjonctif)", "tr": "Onun haklı olduğunu düşünmüyorum." },
      { "en": "J'espère que tu réussiras ton examen ! (espérer -> Indicatif!)", "tr": "Umarım sınavında başarılı olursun!" }
    ],
    "trap": "İngilizce/Türkçe sezgiyle 'J'espère que tu sois...' demeyin — 'espérer que' Fransızcada olumlu hâlde Indicatif ister ('J'espère que tu es / seras...').",
    "sla": "Kesinlik vs. şüphe sınır ayrımı",
    "keywords": [
      { "en": "je pense / crois / suis sûr que + Indicatif", "tr": "kesinlik / inanç" },
      { "en": "je ne pense / crois pas que + Subjonctif", "tr": "şüphe / olumsuz inanç" },
      { "en": "j'espère que + Indicatif", "tr": "umarım ki (Indicatif!)" }
    ]
  },
  {
    "id": 41,
    "step": 20,
    "level": "B1+",
    "title": "Dolaylı Anlatım (Le discours indirect) ve Zaman Kaydırması",
    "formula": "Il dit que... (zaman değişmez) | Il a dit que... (Présent -> Imparfait · PC -> PQP · Futur -> Cond.)",
    "rule": "Başkasının sözünü aktarırken giriş fiili şimdiki zamandaysa ('Il dit que') zaman değişmez. Giriş fiili geçmiş zamandaysa ('Il a dit que / Elle a demandé si') zaman bir basamak geriye kayar: Présent -> Imparfait, Passé Composé -> Plus-que-parfait, Futur Simple -> Conditionnel Présent. Evet/hayır soruları 'si', 'Qu'est-ce que' ise 'ce que' ile bağlanır.",
    "examples": [
      { "en": "Il a dit qu'il était fatigué et qu'il viendrait demain.", "tr": "Yorgun olduğunu ve ertesi gün geleceğini söyledi." },
      { "en": "Elle m'a demandé si j'avais déjà visité Marseille.", "tr": "Bana Marsilya'yı daha önce ziyaret edip etmediğimi sordu." },
      { "en": "Dis-moi ce que tu en penses.", "tr": "Bu konuda ne düşündüğünü bana söyle." }
    ],
    "trap": "Dolaylı soruda 'est-ce que' ve devrik sıra KALKAR: 'Elle a demandé si est-ce que tu viens' YANLIŞ -> 'Elle a demandé si tu venais'.",
    "sla": "Bakış açısı ve zaman kaydırma",
    "keywords": [
      { "en": "dire que / expliquer que / affirmer que", "tr": "söylemek / açıklamak / iddia etmek" },
      { "en": "demander si / demander ce que", "tr": "...-ip -mediğini / ne ...-diğini sormak" }
    ]
  },
  {
    "id": 42,
    "step": 20,
    "level": "B1+",
    "title": "Edilgen Çatı (La voix passive) ve Doğal Fransızca Alternatifi ('on')",
    "formula": "Özne + être (herhangi zaman) + Participe Passé (uyumlu!) + par + yapan | Günlük: on + etken fiil",
    "rule": "Edilgen çatı 'être' + özneye uyumlu Participe Passé ile kurulur ve işi yapan 'par' ile verilir (Le pont a été construit par des ingénieurs). Ancak doğal Fransızca ağır edilgen yerine çok sık 'on' öznesini veya dönüşlü edilgeni ('Ça se dit / se vend') tercih eder.",
    "examples": [
      { "en": "Cette maison a été construite en 1920.", "tr": "Bu ev 1920'de inşa edildi." },
      { "en": "On parle français au Canada. (= Le français est parlé...)", "tr": "Kanada'da Fransızca konuşulur. (Çok daha doğal!)" },
      { "en": "Comment ça se prononce en français ?", "tr": "Bu Fransızcada nasıl telaffuz edilir?" }
    ],
    "trap": "Edilgende 'être' olduğu için Participe Passé her zaman özneye uyar ('La lettre a été écrite', 'Les billets ont été vendus').",
    "sla": "Edilgen yapı ve söylem doğallığı",
    "keywords": [
      { "en": "être + PP + par", "tr": "... tarafından ...-ilmek" },
      { "en": "on + etken fiil", "tr": "doğal genel edilgen" },
      { "en": "ça se dit / ça se fait", "tr": "öyle denir / öyle yapılır" }
    ]
  },
  {
    "id": 43,
    "step": 21,
    "level": "B1+",
    "title": "Bağ-Fiil (Le gérondif: en + -ant)",
    "formula": "en + nous (şimdiki) kökü + -ant (3 düzensiz: en étant · en ayant · en sachant)",
    "rule": "Gérondif tek bir cümlede aynı öznenin iki eylemini zarifçe birleştirir: 1) Eşzamanlılık ('müzik dinlerken': en écoutant de la musique), 2) Yöntem/araç ('pratik yaparak': en pratiquant), 3) Koşul ('erken kalkarak': en te levant tôt).",
    "examples": [
      { "en": "J'apprends le français en écoutant des podcasts.", "tr": "Podcast dinleyerek Fransızca öğreniyorum." },
      { "en": "Il s'est blessé en jouant au football.", "tr": "Futbol oynarken sakatlandı." },
      { "en": "En travaillant régulièrement, tu vas vite progresser.", "tr": "Düzenli çalışarak hızlıca ilerleyeceksin." }
    ],
    "trap": "Türkçedeki '-erek / -arak / -irken' eklerinin doğrudan karşılığıdır! Ancak iki eylemin öznesi AYNI olmalıdır; özne farklıysa 'pendant que' kullanılır.",
    "sla": "Eşzamanlı eylem ve yöntem sıkıştırması",
    "keywords": [
      { "en": "en + -ant", "tr": "-erek / -arak / -irken" },
      { "en": "en étant / en ayant / en sachant", "tr": "3 düzensiz gérondif" },
      { "en": "tout en + -ant", "tr": "bir yandan ...-irken (zıtlık/vurgu)" }
    ]
  },
  {
    "id": 44,
    "step": 21,
    "level": "B1+",
    "title": "Sebep, Sonuç ve Zıtlık Bağlaçları (grâce à · à cause de · malgré · pourtant)",
    "formula": "grâce à (+ olumlu isim) · à cause de (+ olumsuz isim) · malgré (+ isim) · pourtant / cependant (ama yine de)",
    "rule": "B1 akıcılığı fikirleri mantıksal bağlaçlarla örmekle gelir: Olumlu sebep için 'grâce à' (sayesinde), olumsuz sebep için 'à cause de' (yüzünden); isimle zıtlık için 'malgré' (-e rağmen), cümleyle zıtlık için 'pourtant / cependant / alors que'; sonuç için 'donc / par conséquent / c'est pourquoi' kullanılır.",
    "examples": [
      { "en": "Grâce à ton aide, j'ai réussi; mais le vol a été annulé à cause de la neige.", "tr": "Yardımın sayesinde başardım; ama uçuş kar yüzünden iptal edildi." },
      { "en": "Malgré la fatigue, elle a continué à travailler.", "tr": "Yorgunluğa rağmen çalışmaya devam etti." },
      { "en": "Il habite à Paris depuis cinq ans, pourtant il ne connaît pas ce quartier.", "tr": "Beş yıldır Paris'te yaşıyor, yine de bu mahalleyi bilmiyor." }
    ],
    "trap": "'Malgré que' günlük dilde duyulsa da standart Fransızcada YANLIŞ kabul edilir — isimle 'malgré + isim', tam cümleyle 'bien que + Subjonctif' kullanın!",
    "sla": "B1+ Söylem Mimarisi ve Argümantasyon",
    "keywords": [
      { "en": "grâce à vs. à cause de", "tr": "sayesinde (olumlu) vs. yüzünden (olumsuz)" },
      { "en": "malgré + isim / pourtant / alors que", "tr": "-e rağmen / yine de / oysa ki" },
      { "en": "c'est pourquoi / par conséquent", "tr": "bu yüzden / sonuç olarak" }
    ]
  }
];
