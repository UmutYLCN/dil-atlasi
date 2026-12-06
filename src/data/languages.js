// Multi-language metadata, phases, step definitions, resources, and themes for Dil Atlası
export const LANG_META = {
    en: {
      code: "en",
      short: "EN",
      name: "İngilizce",
      brandSub: "Sıfırdan C1 İngilizce Sistemi",
      pageTitleSuffix: "Sıfırdan C1 İngilizce Yol Haritası",
      heroTitle: "Sıfırdan C1'e Bilişsel İngilizce Atlası",
      heroDesc: "Geleneksel ders kitaplarının ezberci sırasını değil, ikinci dil edinimi (SLA) ve bilişsel dilbilim araştırmalarının ortaya koyduğu doğal edinim hiyerarşisini izleyen eksiksiz çalışma sistemi. Her adım, bilişsel aşırı yüklenmeyi önleyecek biçimde 1–4 gramer kuralı ve ortalama 163 kelimeyle sınırlandırıldı.",
      heroTargetTime: "36 Hafta (~9 Ay)",
      roadmapTitle: "6 Evre ve 36 Adımlık Yol Haritası",
      roadmapSub: "Çalışmak istediğiniz adıma tıklayarak o adımın gramer kuralları ve tam kelime havuzunun yer aldığı odaklı çalışma odasını açın.",
      vocabDesc: "Oxford 5000, Oxford İfade Listesi, OPAL Akademik Sözvarlığı ve temel Phrasal Verb envanterinin tamamı Türkçe anlamlarıyla 36 adıma bölünmüştür.",
      grammarDesc: "Pre-A1'den C1'e kadar İngilizcedeki tüm dilbilgisi ve sözdizimi kuralları, formülleri, örnek cümleleri ve Türk öğrenici tuzaklarıyla tek referans sayfasında.",
      vocabPlaceholder: "İngilizce veya Türkçe kelime ara (örn. abandon, terk etmek, figure out)...",
      grammarPlaceholder: "Gramer kuralı, formül veya örnek ara (örn. Present Perfect, wish, passive, inversion)...",
      playphrasePlaceholder: "Örn: figure out, take for granted, nevertheless, have been...",
      pillars: [
        { title: "Sözcüksel öncelik", body: "Beyin ilk aşamada soyut çekim eklerini değil, doğrudan anlam taşıyan somut isim, eylem ve sıfatları işler." },
        { title: "İşlenebilirlik sırası", body: "Kalıp ifadeler, öbek içi uyum, soru ters çevirme, yan tümceler ve ters çevirme iptali hiyerarşik sırayla edinilir." },
        { title: "Doğal biçimbirim kümesi", body: "-ing, çoğul -s ve be erken; düzenli -ed ve 3. tekil -s geç otomatikleşir." },
        { title: "Türkçe (L1) odak alanları", body: "a/an/the tanımlıkları, sağa dallanan ilgi tümcecikleri ve Present Perfect özel uyarılarla çalışılır." }
      ],
      levelFilters: [
        { level: "A1", label: "Pre-A1 & A1 (1–7)" },
        { level: "A2", label: "A2 (8–13)" },
        { level: "B1", label: "B1 (14–21)" },
        { level: "B2", label: "B2 (22–30)" },
        { level: "C1", label: "C1 (31–36)" }
      ]
    },
    fr: {
      code: "fr",
      short: "FR",
      name: "Fransızca",
      brandSub: "Pre-A1 → B1+ Fransızca Sistemi",
      pageTitleSuffix: "Pre-A1 → B1+ Fransızca Yol Haritası",
      heroTitle: "Sıfırdan B1+'ya Bilişsel Fransızca Atlası",
      heroDesc: "Türk öğreniciler için ikinci dil edinimi (SLA) ilkeleriyle tasarlanmış derin A1–B1+ Fransızca sistemi. Sesletim ve liaison, isim cinsiyeti (le/la), Passé Composé vs. Imparfait, İlgi Zamirleri, Plus-que-parfait, Conditionnel, Subjonctif ve Gérondif 21 odaklı adımda işlenir.",
      heroTargetTime: "21 Hafta (~5 Ay)",
      roadmapTitle: "3 Evre ve 21 Adımlık A1–B1+ Yol Haritası",
      roadmapSub: "Çalışmak istediğiniz Fransızca adıma tıklayarak gramer kuralları, 120 DELF A1–B1+ kelimesi, AI pratikleri ve canlı alıştırmaların yer aldığı çalışma odasını açın.",
      vocabDesc: "DELF A1–B1+ Référentiel standartlarına göre seçilmiş en yüksek frekanslı 2.520 Fransızca kelime ve kalıp; cinsiyet artikelleri (le/la), düzensiz çekimleri ve Türkçe karşılıklarıyla 21 adıma bölünmüştür.",
      grammarDesc: "Pre-A1'den B1+'ya kadar Fransızcanın tüm temel ve orta düzey dilbilgisi kuralları (44 kural), formülleri, sesli örnek cümleleri ve Türk öğrenici tuzaklarıyla tek referans sayfasında.",
      vocabPlaceholder: "Fransızca veya Türkçe kelime ara (örn. être, bonjour, subjonctif, malgré)...",
      grammarPlaceholder: "Gramer kuralı, formül veya örnek ara (örn. Passé Composé, Subjonctif, Conditionnel, Gérondif)...",
      playphrasePlaceholder: "Örn: je voudrais, il faut que, bien que, grâce à...",
      pillars: [
        { title: "Sesletim ve Liaison", body: "Fransızcada okunmayan son harfler (-s, -t, -ent) ve ses birleşmeleri (les amis) ilk adımdan itibaren kulakla kodlanır." },
        { title: "Artikel + Cinsiyet Bütünlüğü", body: "Türkçede gramatik cinsiyet olmadığı için her isim tek başına değil, mutlaka le/la artikeliyle birlikte edinilir." },
        { title: "Zaman & Kip Hiyerarşisi", body: "Présent → Futur Proche → Passé Composé/Imparfait → Plus-que-parfait → Conditionnel ve Subjonctif doğal sırayla oturur." },
        { title: "Türkçe (L1) Tuzak Kalkanı", body: "avoir + yaş/açlık, pas de, partitif du/de la, qui/que/dont ve Subjonctif vs. Indicatif özel uyarılarla çalışılır." }
      ],
      levelFilters: [
        { level: "A1", label: "Pre-A1 & A1 (1–7)" },
        { level: "A2", label: "A2 & A2+ (8–13)" },
        { level: "B1", label: "B1 & B1+ (14–21)" }
      ]
    }
  };

export const EN_PHASES = [
    {
      id: 1,
      level: "A1",
      title: "Evre 1: Sessiz Dönem, Sözcüksel Temel ve İlk Erken Ekler",
      range: "Pre-A1 → A1 (1–7. Adım)",
      desc: "Soyut ek ezberlemeden çekirdek içerik kelimeleri, hazır kalıplar, bağ-fiil (be), çoğul uyumu, erken -ing eki ve katı SVO iskeleti.",
      steps: [1, 2, 3, 4, 5, 6, 7]
    },
    {
      id: 2,
      level: "A2",
      title: "Evre 2: Soru Sözdizimi, Tanımlıklar ve Geçmiş/Geniş Zaman",
      range: "A2 (8–13. Adım)",
      desc: "Soru ters çevirme, Türk öğreniciler için kritik a/an/the ve sayılabilirlik eğitimi, önce düzensiz geçmiş zaman, ardından İşleme Öğretimi ile -ed ve 3. tekil -s.",
      steps: [8, 9, 10, 11, 12, 13]
    },
    {
      id: 3,
      level: "B1",
      title: "Evre 3: Derecelendirme, Görünüş Çerçevesi ve Deneyim Zamanı",
      range: "B1 (14–19. Adım)",
      desc: "Karşılaştırma, too/enough, tuzak zarflar, Past Continuous arka planı, Present Perfect soru ters çevirme, çıkarım modalları ve ilk yan tümceler.",
      steps: [14, 15, 16, 17, 18, 19]
    },
    {
      id: 4,
      level: "B2",
      title: "Evre 4: Koşul Sistematiği, Sağa Dallanma ve B2 Yan Tümceleri",
      range: "B1+ → B2 (20–24. Adım)",
      desc: "Zıtlık ve koşul tümceleri, sağa dallanan ilgi tümcecikleri (Relative Clauses), ters çevirmenin iptal edildiği isim tümcecikleri, dolaylı anlatım ve edilgen çatı.",
      steps: [20, 21, 22, 23, 24]
    },
    {
      id: 5,
      level: "B2",
      title: "Evre 5: Fiil Çerçeveleri, Geçmiş Varsayımlar ve Doğal Akıcılık",
      range: "B2 → B2+ (25–30. Adım)",
      desc: "Ettirgen yapı, nesneli mastarlar, Gerund/Infinitive ve used to üçlüsü, Future/Past Perfect, 3. ve karma koşullar, wish ve Phrasal Verb sözdizimi.",
      steps: [25, 26, 27, 28, 29, 30]
    },
    {
      id: 6,
      level: "C1",
      title: "Evre 6: C1 Söylem Mimarisi, Akademik Sözvarlığı ve Otomatikleşme",
      range: "C1 (31–36. Adım)",
      desc: "Ortaç kısaltmaları, Cleft vurgu cümleleri, devrik yapılar (Inversion), resmi dilek kipi (Subjunctive), akademik hedging ve deyimsel C1 ustalığı.",
      steps: [31, 32, 33, 34, 35, 36]
    }
  ];

export const EN_STEP_META = {
    1: { level: "A1", badge: "Pre-A1", sla: "Sözcüksel Öncelik & Sessiz Dönem", title: "Özne/İşaret Zamirleri ve Çekirdek Somut Kelimeler", why: "Beyin ilk aşamada çekim eklerini değil, doğrudan anlam taşıyan somut isimleri ve temel sıfatları işler (Lexical Preference). Konuşmaya zorlanmadan ses-anlam eşleştirdiğiniz Sessiz Dönem başlar.", l1: "İngilizce yazıldığı gibi okunmaz ve gizli özne kabul etmez; her kelimeyi sesli telaffuzuyla dinleyerek öğrenin.", practice: "Görsel destekli yavaş A0 hikayeleri dinleyin; nesneleri 'this/these + sıfat + isim' ile eşleştirin." },
    2: { level: "A1", badge: "Pre-A1", sla: "İşlenebilirlik Evre 1: Kalıplar", title: "Yalın Temel Eylemler, Emirler ve Hazır İletişim Kalıpları", why: "Zihin sözdizimi kurallarını çözmeden önce hazır iletişim bloklarını (chunks) tek kelime gibi depolar ve zamanı fiil çekimi yerine zaman zarflarıyla kurar.", l1: "Başlangıçta 'Yesterday I go' gibi ara-dil üretimleri doğaldır; hata korkusuyla iletişimi kesmeyin.", practice: "Gündelik ihtiyaçlarınızı 15 hazır kalıpla ve 'Let's / Don't + yalın fiil' yönergeleriyle sesli tekrar edin." },
    3: { level: "A1", badge: "A1", sla: "Uzamsal-Zamansal Haritalama", title: "Zaman ve Yer Edatları ile Takvim/Uzam Sözvarlığı", why: "Fiil çekimlerinden önce olayların ne zaman ve nerede geçtiğini gösteren uzamsal-zamansal çerçeve kelimeleri zihinde sabitlenir.", l1: "Genişten dara kuralını kodlayın: aylar/yıllar 'in', günler 'on', saatler 'at' alır; 'go home' ise 'to' almaz!", practice: "Haftalık programınızı gün, saat ve mekan edatlarını (on Monday at 9 in the office) kullanarak yazın." },
    4: { level: "A1", badge: "A1", sla: "Doğal Sıra 1. Küme: Copula be", title: "Şimdiki Bağ-Fiil (am / is / are) ve Durum Sıfatları", why: "Bağ-fiil (am/is/are) hem sesçe belirgin hem de işlevi net olduğu için İngilizcede en erken edinilen dilbilgisi birimlerinden biridir.", l1: "Türkçede 'Yorgunum / Doktorum' fiilsiz kurulur; İngilizcede 'I am tired' gibi 'am/is/are' olmadan cümle kurulamaz.", practice: "Kendinizi, ailenizi ve çevrenizdeki kişileri meslek ve duygu/durum sıfatlarıyla 12 cümlede tanıtın." },
    5: { level: "A1", badge: "A1", sla: "İşlenebilirlik Evre 2: Öbek Uyumu", title: "Çoğul -s, Sayı–İsim Uyumu ve İyelik (my vs. mine)", why: "Tekil kelimelerden öbek içi bilgi aktarımına (Phrasal Procedure) geçilir: belirteç ve sayı kelimeleri isme çoğul bilgisini aktarır.", l1: "Türkçede 'beş kitap' tekil kalır; İngilizcede 1'den büyük her sayıdan sonra çoğul '-s' zorunludur ('five books').", practice: "Odanızdaki eşyaları sayılarıyla ve kime ait olduklarıyla ('my keys / mine') gruplayarak sayın." },
    6: { level: "A1", badge: "A1", sla: "Doğal Sıra: Erken -ing Eki", title: "Şimdiki Zaman (am/is/are + V-ing) ve Durum Fiilleri Kısıtı", why: "Ayrı bir hece oluşturan -ing eki algısal olarak çok belirgindir; geniş zaman -s ekinden çok daha erken edinilir ve bağ-fiille birleşir.", l1: "'know, want, need, like, understand' durum fiilleridir; Türkçede '-yor' alsalar da İngilizcede asla '-ing' almazlar!", practice: "Dışarıdaki veya bir videodaki anlık hareketleri 'is/are + V-ing' kullanarak canlı yayın gibi sesli anlatın." },
    7: { level: "A1", badge: "A1+", sla: "Katı SVO & Düşük Yüklü Modallar", title: "SVO Cümle İskeleti, Nesne Zamirleri ve Temel Kip Fiilleri", why: "Şahıs eki almayan kip fiilleri (can, will, should, must), zihni çekim yükünden kurtararak tam Özne + Fiil + Nesne (SVO) dizilimini oturtur.", l1: "Fiili Türkçe gibi sona atmayın ve 'mustn't' (yasak!) ile 'don't have to' (gerek yok) ayrımını karıştırmayın.", practice: "Yapabildiklerinizi, günlük kuralları ve yarınki niyetlerinizi SVO sırasıyla 15 kısa cümlede yazın." },
    8: { level: "A2", badge: "A2", sla: "İşlenebilirlik Evre 3: Soru Sözdizimi", title: "Soru Ters Çevirme, Wh- / Özne Soruları ve Kibar Ricalar", why: "Cümle içi işlemleme (Sentence Procedure) geliştiğinde zihin önce be/modal ters çevirmeyi, ardından 'do' yardımcı fiilini özne önüne almayı başarır.", l1: "Özne sorularında ('Who called?', 'What happened?') işi yapan sorulduğu için 'do/did' kesinlikle kullanılmaz!", practice: "Seyahat, otel ve alışveriş senaryolarında hem doğrudan sorular hem 'Could you / Would you like' diyalogları kurun." },
    9: { level: "A2", badge: "A2", sla: "L1 Türkçe En Kritik Odak: Articles", title: "Tanımlıklar (a / an / the / Ø) ve Varlık Bildirme (There is/are)", why: "Ana dilinde tanımlık bulunmayan Türk öğrenicilerde 'a/an' ve 'the' kendiliğinden gelişmez; dinleyici perspektifiyle bilinçli farkındalık şarttır.", l1: "Türkçede belirtme eki (-ı/-i/-u/-ü) alan belirli isimler çoğunlukla 'the' ister; ilk kez bahsedilen tekil sayılabilir isimler 'a/an' alır.", practice: "Bir odayı 'There is a...' diye tanıtmaya başlayıp ikinci cümlede aynı nesnelere 'The...' ile devam edin." },
    10: { level: "A2", badge: "A2", sla: "Doğal Sıra Orta Küme: Niceleme", title: "Sayılabilirlik, Miktar Belirteçleri ve Belgisiz Zamirler", why: "Tanımlık sistemini destekleyen sayılabilir/sayılamaz ayrımı ve niceleyiciler isim öbeği işlemlemesini tamamlar.", l1: "'information, advice, furniture, luggage, news' sayılamaz (tekil fiil alır, -s almaz). Belgisiz zamirlerde çift olumsuzluk ('didn't see nobody') yapılmaz!", practice: "Mutfak malzemelerini ve soyut kavramları 'a piece of, much, many, a little, a few, someone, nothing' ile cümle içinde kullanın." },
    11: { level: "A2", badge: "A2", sla: "Önce Sözcüksel Geçmiş", title: "Geçmiş Bağ-Fiil (was/were) ve Düzensiz Geçmiş Zaman (went, saw)", why: "Düzensiz geçmiş biçimler zihinde ek olarak değil bağımsız kelimeler olarak saklandığı için düzenli '-ed' ekinden daha erken edinilir.", l1: "'was/were' soruda 'did' almaz; eylem fiillerinde ise 'didn't' ve 'Did...?' varken fiil yalın (V1) kalır ('didn't go').", practice: "Dün yaşadığınız olayları bu adımdaki düzensiz fiillerin 2. hallerini kullanarak kronolojik sırayla anlatın." },
    12: { level: "A2", badge: "A2+", sla: "Geç Biçimbirimler & İşleme Öğretimi", title: "Düzenli Geçmiş (-ed) ve Geniş Zaman 3. Tekil Şahıs (-s)", why: "Özne ve zaman zarfı varken '-s' ve '-ed' anlamca yedekli (redundant) kaldığı için beyin bunları atlar; VanPatten'in İşleme Öğretimi ile ek odaklı dinleme gerekir.", l1: "'-ed' ekini her kelimede '-ed' diye okumayın (/t/, /d/, /ɪd/); konuşurken arada '-s' kaçmasını da doğal kabul edip akıcılığı bozmayın.", practice: "Zaman zarfı bulunmayan cümleleri dinleyip yalnızca sondaki '-s' veya '-ed' sesinden zamanı yakalama alıştırması yapın." },
    13: { level: "A2", badge: "A2+", sla: "Geç Ekler & Ortaç Sıfatlar", title: "İyelik ('s / of), Dönüşlü Zamirler ve -ed / -ing Sıfat Ayrımı", why: "İyelik 's eki doğal sıranın son halkasını tamamlar; eşzamanlı olarak duyu bağ-fiilleri ve his/etki sıfatları ayrışır.", l1: "'Sıkıldım' demek için asla 'I am boring' (= sıkıcı biriyim) demeyin -> 'I am bored'! Duyu fiillerinden sonra da zarf değil sıfat gelir ('tastes good').", practice: "İzlediğiniz bir filmi hem yarattığı etki (-ing) hem sizde uyandırdığı duygu (-ed) sıfatlarıyla değerlendirin." },
    14: { level: "B1", badge: "B1", sla: "Çoklu Niteleme ve Kıyaslama", title: "Karşılaştırma, Üstünlük, Sıfat Sıralaması ve İkili Bağlaçlar", why: "Temel cümle yapılarını oturtan zihin artık çoklu sıfat dizilimlerini ve varlıklar arası oransal karşılaştırmaları kurabilir.", l1: "'more better' kullanmayın ('much better'); 'neither...nor' zaten olumsuz olduğu için fiili olumlu çekimleyin.", practice: "İki farklı şehri veya ürünü 'much more..., not as...as, the...-er the...-er, both...and' yapılarıyla kıyaslayın." },
    15: { level: "B1", badge: "B1", sla: "Derece ve Biçim-Anlam Ayrımı", title: "Derece/Sonuç Yapıları (too / enough / so...that) ve Tuzak Zarflar", why: "Sıfat ve zarfların öbek içi konum kuralları ('big enough' vs 'enough time') ve yüzeyde benzer görünen zarf çiftleri netleştirilir.", l1: "'too' olumlu 'çok' değil 'aşırı/engel' demektir! 'hardly' ise 'sıkıca' değil 'neredeyse hiç' anlamındadır ('work hard' vs 'hardly work').", practice: "Günlük zorlukları 'too...to, ...enough to, so...that, such a...that' ve 'hard/hardly, late/lately' ile anlatan örnekler yazın." },
    16: { level: "B1", badge: "B1", sla: "Zamansal Görünüş Çerçevesi", title: "Past Continuous, Zaman Edatları (for/during/while) ve Planlı Gelecek", why: "Anlatıda arka plan süreç (was doing) ile ana olay (did) ayrımı ve gelecekteki niyet/düzenleme/tahmin katmanları yerleşir.", l1: "'during + isim' ('during the trip') ile 'while + cümle' ve 'until' (sürer) ile 'by' (son sınır) ayrımlarını karıştırmayın.", practice: "Yarıda kesilen bir anınızı 'while/when/during' ile anlatın ve gelecek ayki kesin planlarınızı 'going to / Present Cont.' ile yazın." },
    17: { level: "B1", badge: "B1", sla: "İşlenebilirlik Evre 3 Zirvesi", title: "Present Perfect Simple & Continuous ve Tam Soru Ters Çevirme", why: "Yardımcı fiilin (have/has) özne önüne taşınması cümle içi sözdiziminin zirvesidir; geçmiş olayları şimdiki sonuç ve süreçle birleştirir.", l1: "Cümlede 'yesterday, ago, in 2021' varsa Present Perfect YASAKTIR! '3 yıldır burada yaşıyorum' ise 'am living' değil 'have lived / have been living' ile kurulur.", practice: "Bugüne kadarki hayat deneyimlerinizi ve 'for / since' ile hala devam eden süreçlerinizi yazıp seslendirin." },
    18: { level: "B1", badge: "B1", sla: "Bilgisel Kiplik & Etkileşim", title: "Şimdiki Çıkarım (must/can't be), be able to ve Question Tags", why: "Kip fiilleri artık sadece yetenek/zorunluluk değil, kanıta dayalı olasılık çıkarımı ve karşılıklı konuşma onayı (değil mi?) üretir.", l1: "Geçmişte tek seferlik zor bir başarıda olumlu 'could' kullanılmaz ('managed to / was able to'); olumsuz çıkarımda ise 'mustn't be' değil 'can't be' kullanılır.", practice: "Farklı ipuçlarına bakarak 'must be / can't be / might be' çıkarımları yapın ve 'Question Tag + So/Neither' diyalogları kurun." },
    19: { level: "B1", badge: "B1", sla: "İşlenebilirlik Evre 4 Başlangıcı", title: "Zaman, Sebep ve Amaç Yan Tümceleri ile like vs. as Ayrımı", why: "Çalışma belleği tek cümleyi otomatikleştirdiği için artık ikinci bir yan tümceyi amaç ve zaman ilişkisiyle ana cümleye bağlayabilir.", l1: "Zaman yan cümlelerinde gelecek için 'will' kullanmayın ('as soon as she arrives'); kişisel amaç için 'for buy' değil 'to buy / so that' kullanın.", practice: "İngilizce öğrenme hedeflerinizi 'in order to, so that, once, until, work as..., as if...' yapılarıyla 10 cümlede anlatın." },
    20: { level: "B1", badge: "B1+", sla: "Yan Tümce Koşul & Zıtlık Mantığı", title: "Zıtlık Bağlaçları (although/despite) ve Koşul Cümleleri (Type 0-1-2)", why: "Neden-sonuçtan daha karmaşık olan zıtlık (rağmen) ve karşı-olgusal şimdiki varsayım (2nd Conditional) yan tümceleri işlenir.", l1: "'although' tam cümle, 'despite / in spite of' isim veya V-ing alır ('despite of' yanlıştır!). 'If' yan cümlesine 'would' koymayın.", practice: "'If I were...' ile başlayan varsayımsal bir paragraf yazıp 'although, despite, unless, in case' bağlaçlarıyla zenginleştirin." },
    21: { level: "B1", badge: "B1+", sla: "L1 Türkçe Sola → Sağa Dallanma", title: "Tanımlayıcı ve Ek Bilgi Veren İlgi Tümcecikleri (Relative Clauses)", why: "İsmi tam bir yan cümleyle nitelemek uzun İngilizce cümleleri okuma ve üretme kapasitesini doğrudan B2 eşiğine taşır.", l1: "Türkçede niteleme ismin önündedir ('[Gördüğüm] adam'), İngilizcede ismin ARKASINDADIR ('The man [that I saw]'). Yan cümlede 'it/him' tekrarı yapmayın!", practice: "15 meslek, kavram veya mekanı adını söylemeden 'someone who..., a device which..., a place where...' ile tanımlayın." },
    22: { level: "B2", badge: "B2", sla: "İşlenebilirlik Evre 5: Ters Çevirme İptali", title: "İsim Tümcecikleri (Noun Clauses), Gömülü Sorular ve -ever Yapıları", why: "İşlenebilirlik Teorisi'nin en üst sözdizimi basamağı: Ana soruda yapılan ters çevirme, soru yan cümle olduğunda iptal edilip düz sıraya döner.", l1: "'Do you know where is he?' değil -> 'Do you know where he is?'! 'however + sıfat/zarf' ('ne kadar ... olursa olsun') sırasına dikkat edin.", practice: "10 doğrudan soruyu resmi bir e-postada 'Could you tell me..., I wonder whether..., whatever...' gömülü yapılarına çevirin." },
    23: { level: "B2", badge: "B2", sla: "Bakış Açısı ve Zaman Kaydırma", title: "Dolaylı Anlatım ve Raporlama Fiilleri (Reported Speech)", why: "Başkasının sözünü aktarırken zamir, zaman ve yer/zaman zarflarını yeni konuşma bağlamına göre eşzamanlı kaydırma becerisi kazanılır.", l1: "'He said me' yanlıştır -> 'He told me' veya 'He said to me'! Raporlama fiillerinin kendi kalıplarını ('deny doing, refuse to do') birlikte öğrenin.", practice: "İzlediğiniz kısa bir röportajı 'claimed, pointed out, admitted, warned, asked whether' fiilleriyle geçmişten aktarın." },
    24: { level: "B2", badge: "B2", sla: "VanPatten İlk İsim İlkesi'ni Aşma", title: "Tüm Zamanlarda Edilgen Çatı ve Mesafeli Haber Edilgeni (Passive)", why: "Beyin cümledeki ilk ismi otomatik olarak 'işi yapan' sanır; edilgen ve 'He is believed to have...' yapılarını çözmek akademik okuma kilidini açar.", l1: "'happen, arrive, appear, die' gibi geçişsiz fiiller asla edilgen olmaz ('was happened' yanlıştır!). Geçmiş farkında 'to have V3' kullanın.", practice: "Güncel haber metinlerindeki olayları hem 'has been V3' hem de 'It is reported that / is thought to...' kalıbıyla yeniden yazın." },
    25: { level: "B2", badge: "B2", sla: "Çok Üyeli Argüman Yapıları", title: "Ettirgen Yapılar (have/get sth done) ve Nesneli Mastarlar (want sb to V1)", why: "Üç katılımcılı eylemler (bir işi başkasına yaptırma, birinden bir şey yapmasını isteme/algılama) karmaşık fiil çerçeveleriyle kodlanır.", l1: "Türkçedeki 'gelmeni istiyorum' yapısı 'want that you come' diye KURULAMAZ -> daima 'I want you to come'! 'make' edilgende 'be made to V1' olur.", practice: "Başkasına yaptırdığınız hizmetleri ('had my car checked') ve beklentilerinizi ('expect/allow sb to V1') anlatan örnekler üretin." },
    26: { level: "B2", badge: "B2", sla: "Sözcüksel Fiil Alt-Kategorizasyonu", title: "Gerunds & Infinitives (Anlam Değiştirenler) ve used to Üçlüsü", why: "Fiillerin ve edatların arkasına '-ing' mi yoksa 'to V1' mi alacağı ve benzer görünüşlü alışkanlık kalıpları B2 doğruluk temelini oluşturur.", l1: "'be/get used to' ve 'look forward to' kalıplarındaki 'to' EDATTIR; arkasına yalın fiil değil '-ing' gelir ('get used to waking up')!", practice: "'remember, forget, stop, try' fiillerini her iki anlamıyla ve 'used to do' vs. 'be used to doing' karşıtlığıyla cümlede kullanın." },
    27: { level: "B2", badge: "B2", sla: "Çift Referanslı Zaman İşlemlemesi", title: "Future Continuous & Future Perfect ile Past Perfect (Simple & Cont.)", why: "Konuşma anı dışında geçmişte veya gelecekte ikinci bir referans noktası kurup 'o ana dek bitmiş / sürmekte olan' eylemleri haritalandırır.", l1: "Future Perfect daima 'by' ('en geç o tarihe kadar') ile eşleşir; Past Perfect ise sadece olay sırası geriye sarıldığında (flashback) gereklidir.", practice: "2030 yılına kadar bitireceğiniz hedefleri ('will have V3') ve geçmişteki bir dönüm noktasından önceki süreci ('had been V-ing') yazın." },
    28: { level: "B2", badge: "B2+", sla: "Swain Çıktı Hipotezi Tetikleyicisi", title: "3. ve Karma Koşullar ile Geçmiş Çıkarım/Pişmanlık Modalları", why: "Geçmişteki alternatif sonuçları ve olasılıkları konuşmada üretmeye çalışmak, öğrenicinin dil sistemindeki en ince boşlukları fark edip kapatmasını sağlar.", l1: "Konuşmadaki 'should've / must've' sesini asla 'should of' diye yazmayın; 'If I had V3, I would V1 now' karma koşulunu aktif kullanın.", practice: "Geçmişteki bir olayı seçip 'farklı olsaydı bugün ne değişirdi?' sorusunu 3 dakika sesli yanıtlayın." },
    29: { level: "B2", badge: "B2+", sla: "Gerçek Dışı Kip (Irrealis) Sistematiği", title: "wish / if only, would rather ve It's high time Yapıları", why: "Mevcut ya da geçmiş gerçeğin tersine duyulan özlem, pişmanlık ve sitem ifadeleri zaman kaydırma (backshift) mekanizmasıyla otomatikleşir.", l1: "Gerçekçi beklentide 'hope + Present', imkansız/pişman durumda 'wish + Past/Past Perfect' kullanılır; kendi öznenizle 'I wish I would' denmez!", practice: "Şu anki 3 dileğinizi ('I wish I knew...'), 3 geçmiş pişmanlığınızı ('If only I had...') ve tercihlerinizi ('I'd rather you...') yazın." },
    30: { level: "B2", badge: "B2+", sla: "Parçacık Hareketi & Eşdizimsel Akıcılık", title: "Phrasal Verb Sözdizimi (Ayrılabilir/Ayrılamaz) ve B2 Eşdizimler", why: "Ana dili İngilizce olanların günlük konuşmasının omurgasını tekil Latin kökenli fiiller değil, Phrasal Verb'ler ve doğal eşdizimler oluşturur.", l1: "Ayrılabilir Phrasal Verb'lerde nesne zamirse (it, them, me) zamir %100 araya girmek zorundadır: 'turn it off / pick me up'!", practice: "Bu adımdaki Phrasal Verb'leri tek tek ezberlemek yerine kendi hayatınızla ilgili zamirli kısa diyaloglar içinde seslendirin." },
    31: { level: "C1", badge: "C1", sla: "C1 Sözdizimsel Yoğunlaştırma", title: "Ortaç Kısaltmaları ve İndirgenmiş Yan Tümceler (Participle Clauses)", why: "C1 yazı ve sunum dili, uzun 'who/which/because/after' tümcelerini V-ing, V3 ve Having V3 ortaçlarıyla sıkıştırarak yüksek bilgi yoğunluğu üretir.", l1: "Kısaltılan yan tümce ile ana cümlenin öznesi aynı kişi/nesne olmalıdır (sallanan ortaç / dangling participle hatasından kaçının).", practice: "B2 düzeyinde yazdığınız 8 uzun cümleyi 'Having V3..., Stored in..., Living in...' ortaç kısaltmalarıyla C1 yoğunluğuna dönüştürün." },
    32: { level: "C1", badge: "C1", sla: "Bilgi Paketleme (Information Focus)", title: "Odak/Vurgu Cümleleri (It-Clefts & Wh-Clefts) ve Vurgulu do/did", why: "İleri düzey konuşur cümleyi sadece kurallı kurmaz; 'What... is...' ve 'It was... that...' ile dinleyicinin dikkatini tam istediği öğeye kilitler.", l1: "Olumlu cümlede vurgu için 'do/does/did' eklendiğinde ana fiilin yalın (V1) hale döndüğünü unutmayın ('She does know / It did work').", practice: "Bir tartışma konusunda karşı tezi çürüten 6 vurgulu Cleft ve Emphatic 'do/did' cümlesi kaleme alın." },
    33: { level: "C1", badge: "C1", sla: "Üst Düzey Biçimsel Devriklik", title: "Olumsuz Zarflarla Devrik Yapılar ve 'if'siz Devrik Koşullar (Should/Were/Had)", why: "Olumsuz zarfların veya koşul yardımcılarının cümle başına çekilmesiyle oluşan devriklik, C1 akademik, edebi ve resmi İngilizcenin ayırt edici imzasıdır.", l1: "'Only after / Only when / Not until' cümlelerinde devriklik ilk yan cümlede değil İKİNCİ (ana) cümlede yapılır; devrik koşulda 'Hadn't' bitişik yazılmaz ('Had I not').", practice: "'Not only did..., Rarely do we..., Had it not been for..., Should you require...' kalıplarıyla resmi bir değerlendirme metni yazın." },
    34: { level: "C1", badge: "C1", sla: "Üst Dil Kaydı (Formal Register)", title: "Resmi Dilek-Şart Kipi (Mandative Subjunctive) ve Kurumsal Sözvarlığı", why: "Resmi rapor, sözleşme ve akademik önerilerde 'that' yan tümcesi içinde çekimsiz yalın fiil kullanımı üst dil kaydı yetkinliğini tamamlar.", l1: "'essential / insist / recommend that she attend / be' yapısında 3. tekil şahısta bile '-s' gelmez, olumsuzda 'not + V1' kullanılır.", practice: "Bir kurum veya proje için 'propose, insist, vital, imperative that...' içeren 6 maddelik resmi politika önerisi yazın." },
    35: { level: "C1", badge: "C1", sla: "Akademik Söylem Olgunluğu", title: "Akademik Keskinlik Yumuşatma (Hedging) ve Soyut İsimleştirme", why: "C1 düşünürü kanıtlanamaz sert genellemeler yerine olasılık katmanları (hedging) ve isimleştirilmiş (nominalized) yoğun kavram öbekleri kullanır.", l1: "Kesin konuşmak her zaman güçlü görünmez; akademik ve profesyonel İngilizcede 'appears to, tends to, arguably, to some extent' güvenilirlik sağlar.", practice: "5 keskin iddiayı ('Social media ruins sleep' vb.) C1 hedging ve soyut isim öbekleriyle akademik üsluba dönüştürün." },
    36: { level: "C1", badge: "C1+", sla: "Metin Bağdaşıklığı & Tam Otomatikleşme", title: "Eksilti/Değiştirme (Ellipsis & Substitution), Pragmatik İncelik ve C1 Deyimleri", why: "Son adım tüm kuralların çevirisiz gerçek zamanlı akması, 'do so / one / if not' ile tekrarların elenmesi ve doğal C1 deyimleriyle tam otomatikleşmedir.", l1: "Sayılamayan isimlerin yerine 'one' kullanmayın. Bu aşamada odak noktanız kural düşünmek değil, anadil içerikleriyle yoğun etkileşimdir.", practice: "Altyazısız bir podcast veya makaleyi takip edip C1 deyimleri ('shed light on, by and large, take for granted') kullanarak 5 dakikalık sözlü analiz yapın." }
  };

export const FR_PHASES = [
    {
      id: 1,
      level: "A1",
      title: "Evre 1: Sessiz Dönem, Sesletim, Cinsiyet ve Temel Çekimler",
      range: "Pre-A1 → A1+ (1–7. Adım)",
      desc: "Okunmayan son harfler ve liaison, hazır iletişim kalıpları, eril/dişil artikeller, être/avoir, düzenli -er fiilleri, ne...pas olumsuzluğu, sıfat uyumu ve yakın gelecek.",
      steps: [1, 2, 3, 4, 5, 6, 7]
    },
    {
      id: 2,
      level: "A2",
      title: "Evre 2: Soru Sistematiği, Partitif, Düzensizler ve Geçmiş/Gelecek Zamanlar",
      range: "A2 → A2+ (8–13. Adım)",
      desc: "3 soru yöntemi, partitif artikeller (du/de la/pas de), kip ve düzensiz fiiller, dönüşlü rutinler, Passé Composé (avoir/être), Imparfait, nesne zamirleri ve Futur Simple.",
      steps: [8, 9, 10, 11, 12, 13]
    },
    {
      id: 3,
      level: "B1",
      title: "Evre 3: İlgi Zamirleri, Plus-que-parfait, Conditionnel, Subjonctif ve Söylem Akıcılığı",
      range: "B1 → B1+ (14–21. Adım)",
      desc: "qui/que/où/dont ilgi zamirleri, çift nesne zamiri sıralaması, Plus-que-parfait, Conditionnel & 2. tip koşul, Subjonctif Présent vs. Indicatif, dolaylı anlatım, edilgen çatı, Gérondif ve mantıksal bağlaçlar.",
      steps: [14, 15, 16, 17, 18, 19, 20, 21]
    }
  ];

export const FR_STEP_META = {
    1: { level: "A1", badge: "Pre-A1", sla: "Ses-Anlam Haritalama & Sessiz Dönem", title: "Özne Zamirleri, Sesletim Temelleri ve Çekirdek Somut Kelimeler", why: "Fransızcada yazım ile okunuş arasındaki uçurum en başta aşılmazsa yanlış ses alışkanlıkları kalıcılaşır. Önce özne zamirleri, okunmayan son harfler, liaison ve somut kelimeler kulakla eşleştirilir.", l1: "Kelime sonundaki -s, -t, -d, -x ve fiil sonundaki -ent okunmaz! Tanımadığın yetişkinlere daima 'vous' ile hitap et.", practice: "Bu adımdaki 50 kelimeyi sesli dinleyip tekrar et; 'les amis / un hôtel' gibi liaison birleşmelerini yüksek sesle oku." },
    2: { level: "A1", badge: "Pre-A1", sla: "İşlenebilirlik Evre 1: Hazır Kalıplar", title: "Hazır İletişim Kalıpları, Kibar İstek ve Temel Emir Kipi", why: "Zihin çekim kurallarını çözmeden önce günlük etkileşimi başlatan hazır blokları (Bonjour, Je voudrais, Excusez-moi) ve yalın emirleri bütün olarak depolar.", l1: "Kafede 'Je veux' yerine daima kibar 'Je voudrais...' kullan; emir cümlesinde özne zamiri (tu/vous) koyma.", practice: "Kafe, tanışma ve yol sorma senaryolarında 10 hazır kalıbı sesli tekrar et ve emir kipleriyle kısa yönergeler kur." },
    3: { level: "A1", badge: "A1", sla: "Öbek İçi Cinsiyet-Artikel Kodlaması", title: "İsim Cinsiyeti (Eril/Dişil), Artikeller ve Çoğul Uyumu", why: "Fransızcada her isim eril veya dişildir ve artikelsiz kullanılmaz. İsimleri baştan itibaren le/la/un/une ile tek blok olarak kodlamak sonraki tüm sıfat ve zamir uyumlarını kolaylaştırır.", l1: "Türkçede gramatik cinsiyet yoktur; 'maison' değil 'la maison', 'bureau' değil 'le bureau' şeklinde öğren. Çoğulda 'des' atlanmaz!", practice: "Çevrendeki 15 nesneyi ve şehir mekanını hem belirsiz (un/une/des) hem belirli (le/la/les) artikeliyle sesli say." },
    4: { level: "A1", badge: "A1", sla: "Doğal Sıra 1. Küme: être & avoir", title: "Temel Bağ-Fiiller (être / avoir), C'est ve Varlık Bildirme (Il y a)", why: "être ve avoir hem kendi başlarına en sık iki fiildir hem de ileride Passé Composé'nin yardımcı fiilleri olurlar. C'est ve Il y a ile ilk tam cümleler kurulur.", l1: "Yaş, açlık, susuzluk ve üşümede 'être' değil 'avoir' kullanılır: 'J'ai 25 ans, j'ai faim, j'ai froid'! Mesleklerde 'être' sonrası artikel konmaz.", practice: "Kendini, yaşını, mesleğini, hislerini ve odanda nelerin var olduğunu 'Je suis / J'ai / C'est / Il y a' ile 12 cümlede anlat." },
    5: { level: "A1", badge: "A1", sla: "Düzenli -er Fiil Üretkenliği & Olumsuzluk", title: "Düzenli -er Fiilleri (Présent) ve ne ... pas Olumsuz Sandviçi", why: "Fransızca fiillerin ~%80'i düzenli -er grubundadır; tek bir kalıpla yüzlerce eylem cümlesi üretilebilir. Eşzamanlı olarak iki parçalı 'ne ... pas' olumsuzluğu yerleşir.", l1: "Ayrı bir '-ing' şimdiki zamanı yoktur ('Je parle' = konuşurum / konuşuyorum). Olumsuzda 'un/une/des' -> 'pas de' olur ('Je n'ai pas de voiture').", practice: "Günlük yaptığın ve yapmadığın 10 eylemi düzenli -er fiilleri ve 'ne ... pas' sandviçiyle yazıp seslendir." },
    6: { level: "A1", badge: "A1", sla: "Sola → Sağa Dallanan Sıfat Öbeği", title: "İyelik (mon/ma/mes), İşaret (ce/cette) ve Sıfat Uyumu & Konumu", why: "İsim öbeği artık belirteç + isim + sıfat üçlüsüyle cinsiyet ve sayı uyumuna kavuşur. Sıfatların büyük çoğunluğunun ismin arkasına gelmesi Türkçeden en net sözdizimi ayrımıdır.", l1: "'son/sa' sahibinin değil NESNENİN cinsiyetine göre seçilir! Renkler ve çoğu sıfat ismin arkasındadır ('une voiture rouge').", practice: "Aileni, eşyalarını ve kıyafetlerini 'mon/ma/mes, ce/cette/ces' ve renk/boyut sıfatlarıyla betimle." },
    7: { level: "A1", badge: "A1+", sla: "Uzamsal Kaynaşma & Yakın Gelecek", title: "Birleşik Artikeller (au / du), Yer Edatları ve aller + Futur Proche", why: "Zorunlu 'à+le=au' ve 'de+le=du' kaynaşmaları ile 'aller + mastar' yakın gelecek kalıbı, ağır çekim yükü olmadan gelecek planlarını kurmayı sağlar.", l1: "'à le' değil 'au', 'de le' değil 'du' yaz! Kişi/ev/doktor için daima 'chez' (chez moi, chez le médecin) kullanılır.", practice: "Bu haftaki ve hafta sonundaki planlarını gün adları, yer edatları ve 'Je vais + mastar' ile 10 cümlede yaz." },
    8: { level: "A2", badge: "A2", sla: "İşlenebilirlik Evre 3: Soru Sözdizimi", title: "3 Soru Yöntemi (Tonlama · Est-ce que · Devrik) ve Soru Sözcükleri", why: "Doğrudan etkileşimi yöneten 3 soru stratejisi (günlük tonlama, standart Est-ce que, resmi devrik) ile Où/Quand/Pourquoi/Quel soru ağı oturur.", l1: "'Est-ce que' sonrası tekrar devrik yapma! Olumsuz soruya 'evet' derken 'Oui' değil 'Si !' kullanılır. 'Pourquoi' (neden) vs 'Parce que' (çünkü).", practice: "Tren garı, otel veya kafe senaryosunda 'Est-ce que, Qu'est-ce que, Combien, Quel' içeren 10 soru-cevap diyaloğu kur." },
    9: { level: "A2", badge: "A2", sla: "L1 Türkçe Kritik Odak: Partitif Sistem", title: "Partitif Artikeller (du / de la / de l') ve Miktar İfadeleri", why: "Türkçede sayılamayan yiyecek/içecekler çıplak kullanılır ('su içiyorum'); Fransızcada partitif artikel (de l'eau) ile miktar sonrası 'de' dönüşümü (beaucoup d'eau) bilinçli pratik gerektirir.", l1: "'Je bois eau' veya 'beaucoup des amis' yanlıştır -> 'Je bois de l'eau', 'beaucoup d'amis', 'pas de sucre'!", practice: "Kahvaltı ve akşam yemeği tercihlerini partitif (du/de la/de l'), belirli (j'aime le...) ve miktar zarflarıyla (un peu de, trop de) anlat." },
    10: { level: "A2", badge: "A2", sla: "Kiplik & Çekirdek Düzensiz Fiiller", title: "Kip Fiilleri (pouvoir / vouloir / devoir), faire / prendre / venir ve Passé Récent", why: "Günlük konuşmanın %60'ından fazlasını taşıyan düzensiz çekirdek fiiller, yetenek/zorunluluk kipleri ve 'venir de + mastar' (az önce) kalıbı iletişimi akıcılaştırır.", l1: "Kişi/şehir tanımada 'savoir' değil 'connaître' kullanılır! 'vous faites' (faisez değil), hava durumunda 'Il fait beau / froid'.", practice: "Yapabildiklerini, yapmak zorunda olduklarını, hava durumunu ve az önce yaptığın 3 şeyi ('Je viens de...') anlat." },
    11: { level: "A2", badge: "A2", sla: "Dönüşlü Argüman Yapısı & Zaman Akışı", title: "Dönüşlü Fiiller (se lever, s'appeler), Saatler ve Sıklık Zarfları", why: "Fransızcada günlük rutin fiillerinin çoğu dönüşlüdür (me/te/se); bunları saat ve sıklık zarflarıyla birleştirmek kesintisiz günlük anlatı becerisi kazandırır.", l1: "Dönüşlü zamiri düşürme ('Je me lève') ve sıklık zarfını fiilin ÖNÜNE değil ARKASINA koy ('Je bois toujours du café').", practice: "Sabah uyanıştan gece yatışa kadar tipik bir gününü dönüşlü fiiller, saatler ve 'd'abord, ensuite, avant de' ile anlat." },
    12: { level: "A2", badge: "A2+", sla: "Bileşik Geçmiş & Yardımcı Fiil Ayrımı", title: "Geçmiş Zaman (Passé Composé): avoir ve être Fiilleri ile Uyum", why: "Bitmiş geçmiş olayların ana zamanı olan Passé Composé'de avoir/être ayrımı ve être ile özne cinsiyet/sayı uyumu A2'nin en kritik eşiğidir.", l1: "Hareket fiilleri (aller, venir, arriver, partir...) ve TÜM dönüşlü fiiller 'avoir' değil 'être' alır ('Je suis allé(e)', 'Je me suis levé(e)').", practice: "Dün ve geçen hafta sonu yaptığın 10 olayı hem avoir hem être fiilleriyle kronolojik sırayla yazıp seslendir." },
    13: { level: "A2", badge: "A2+", sla: "Görünüş Karşıtlığı, Zamirler & Uzak Gelecek", title: "Imparfait, Passé Composé vs. Imparfait, Nesne Zamirleri ve Futur Simple", why: "A2'nin zirvesi: geçmişte arka plan/alışkanlık (Imparfait) ile anlık olay (Passé Composé) ayrımı, fiil önüne gelen nesne zamirleri (le/lui/y/en) ve uzak gelecek (Futur Simple).", l1: "Nesne zamirini fiilin arkasına değil ÖNÜNE koy ('Je le vois', 'J'y vais', 'J'en veux'). 'plus bon' değil 'meilleur', 'plus bien' değil 'mieux'!", practice: "Çocukluğundan bir anıyı Imparfait + Passé Composé ile anlat, ardından gelecek yıl hedeflerini Futur Simple ile yaz." },
    14: { level: "B1", badge: "B1", sla: "L1 Türkçe Sola → Sağa Dallanma", title: "Temel İlgi Zamirleri (qui / que / où) ve Belirsiz Sıfat/Zamirler", why: "İki kısa A2 cümlesini 'qui / que / où' ile tek akıcı cümlede birleştirmek B1 okuma ve konuşma eşiğidir. Eşzamanlı olarak 'tout/chaque/plusieurs/aucun' niceleyicileri oturur.", l1: "'qui' asla kısalmaz, sadece 'que' ünlü önünde 'qu'' olur; ayrıca 'que' İngilizcedeki gibi düşürülemez! 'ne ... aucun' cümlesinde 'pas' atılır.", practice: "En sevdiğin şehri, bir arkadaşını ve sık kullandığın bir uygulamayı 'qui, que, où' ile 8 birleşik cümlede tanıt." },
    15: { level: "B1", badge: "B1", sla: "Edatlı Yan Tümce & Çift Zamir Sıralaması", title: "İleri İlgi Zamirleri (dont / ce qui / ce que) ve Çift Nesne Zamiri", why: "Fransızca 'de' alan fiilleri ilgi cümlesine bağlayan 'dont' ve 'me le / le lui' çift zamir sıralaması doğal B1 konuşmasının temel taşlarıdır.", l1: "'parler de / avoir besoin de' için 'que' değil 'dont' kullan! Çift zamirde 3. şahıslarda 'Je lui le' değil 'Je le lui donne' sırası geçerlidir.", practice: "İhtiyaç duyduğun 5 şeyi 'ce dont j'ai besoin' ile anlat ve 6 kısa diyaloğu çift zamirlerle ('Oui, je te le prête / je la lui donne') kısalt." },
    16: { level: "B1", badge: "B1", sla: "Çift Referanslı Geçmiş & Geçmiş Mastar", title: "Miş'li Geçmiş (Plus-que-parfait) ve Geçmiş Mastar (après avoir + PP)", why: "Geçmişteki bir olaydan daha önce yaşanmış arka planı (flashback) ve '...-dikten sonra' yoğunlaştırmasını kurarak gerçek hikaye anlatıcılığına geçilir.", l1: "'Après finir' yanlıştır -> daima 'après avoir fini / après être rentré(e)'. Plus-que-parfait'de être fiilleri yine özneye uyar!", practice: "Başına gelen beklenmedik bir olayı Plus-que-parfait, Passé Composé ve 'après avoir + PP' ile 1 paragrafta anlat." },
    17: { level: "B1", badge: "B1", sla: "Gerçek-Dışı Kip & Pragmatik Nezaket", title: "Şimdiki Koşul Kipi (Conditionnel Présent) ve 2. Tip Koşul (Si + Imparfait)", why: "Kibar istek (Pourriez-vous), tavsiye (Tu devrais) ve hayali varsayımlar (Si j'avais..., j'irais...) B1 iletişiminde nezaket ve ifade derinliği sağlar.", l1: "'Si' kelimesinden hemen sonra ASLA Conditionnel ('-rais') kullanılmaz! 'Si j'aurais' değil -> 'Si j'avais'.", practice: "'Si j'avais un an libre...' diye başlayan 6 varsayımsal cümle ve bir arkadaşına 'Tu devrais / À ta place' tavsiyeleri yaz." },
    18: { level: "B1", badge: "B1", sla: "Öznel Kip: Subjonctif I", title: "Subjonctif Présent: Kurulum, Zorunluluk, İstek ve Duygular", why: "Fransızcanın imza kipi olan Subjonctif, zorunluluk (il faut que), istek (je veux que) ve duyguları (je suis ravi que) nesnel olgulardan ayırır.", l1: "İki fiilin öznesi AYNIYSA Subjonctif değil mastar kullanılır ('Je veux partir', 'Il faut travailler'). 6 düzensiz kökü (sois, aie, aille, fasse, puisse, sache) otomatikleştir.", practice: "Günlük gereklilikleri ve duygularını 'il faut que, je veux que, j'ai peur que, c'est dommage que' kalıplarıyla 10 cümlede kur." },
    19: { level: "B1", badge: "B1", sla: "Kesinlik vs. Şüphe Sınır Ayrımı", title: "Subjonctif Alan Bağlaçlar (bien que / pour que) ve Subjonctif vs. Indicatif", why: "Amaç ve zıtlık bağlaçlarıyla (pour que, bien que, avant que) olumlu inanç (penser/espérer que -> Indicatif) vs. olumsuz şüphe (ne pas penser que -> Subjonctif) ayrımı netleşir.", l1: "'J'espère que' olumlu cümlede Subjonctif DEĞİL, Indicatif alır! 'Je pense que' olumluda Indicatif, olumsuzda Subjonctif alır.", practice: "Çevre ve toplum konusunda 'bien que, pour que, je pense que, je ne crois pas que, j'espère que' içeren 8 görüş cümlesi yaz." },
    20: { level: "B1", badge: "B1+", sla: "Bakış Açısı Kaydırma & Doğal Edilgen", title: "Dolaylı Anlatım (Discours Indirect) ve Edilgen Çatı (Voix Passive vs. on)", why: "Başkasının sözünü geçmişten aktarma (zaman kaydırması) ve resmi edilgen çatı ile doğal günlük 'on / ça se...' eşdeğerleri B1+ okuma/haber anlayışını açar.", l1: "Dolaylı soruda 'est-ce que' kalkar ('Il m'a demandé si je venais'). Günlük konuşmada ağır edilgen yerine 'On parle français / Ça se dit' çok daha doğaldır.", practice: "İzlediğin kısa bir Fransızca haberi veya röportajı 'Il a annoncé que / Elle a demandé si' ve edilgen/on yapılarıyla aktar." },
    21: { level: "B1", badge: "B1+", sla: "B1+ Söylem Mimarisi & Gérondif", title: "Bağ-Fiil (Gérondif: en + -ant) ve Sebep / Sonuç / Zıtlık Bağlaçları", why: "B1 evresinin finali: eylemleri 'en + -ant' ile sıkıştırma ve düşünceleri 'grâce à, à cause de, malgré, pourtant, alors que, c'est pourquoi' ile tutarlı argümanlara dönüştürme.", l1: "Olumlu sebepte 'grâce à', olumsuzda 'à cause de'! 'Malgré que' yerine 'malgré + isim' veya 'bien que + Subjonctif' kullan.", practice: "Dil öğrenme deneyimini 'en écoutant, grâce à, malgré, pourtant, c'est pourquoi' bağlaçlarıyla 2 dakikalık sesli monolog hâlinde anlat." }
  };

export const EN_RESOURCES = [
    {
      id: "lingua",
      name: "Lingua — Seviyeli Okuma",
      domain: "lingua.com",
      url: "https://lingua.com/tr/ingilizce/okuma/",
      category: "okuma",
      categoryLabel: "Okuma (i+1)",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2",
      desc: "Türkçe arayüzlü, A1'den B2'ye seviyelendirilmiş kısa İngilizce okuma metinleri ve anlama soruları.",
      tip: "Başlangıç ve orta adımlarda her gün 1 kısa metni önce sözlüksüz okuyup genel anlamı yakala, ardından anlama testini çöz."
    },
    {
      id: "fabulang",
      name: "Fabulang — Paralel Hikayeler",
      domain: "fabulang.com",
      url: "https://www.fabulang.com/en",
      category: "okuma",
      categoryLabel: "Okuma & Dinleme",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1",
      desc: "Seviyelendirilmiş kısa hikayeler; cümle çevirisi ve seslendirme desteğiyle akıcı anlaşılabilir girdi sağlar.",
      tip: "Adım kelimelerini doğal hikaye akışında görmek için kendi seviyenden 1 tık kolay veya denk hikayeleri seç (Krashen i+1)."
    },
    {
      id: "engoo",
      name: "Engoo Daily News",
      domain: "engoo.com.tr",
      url: "https://engoo.com.tr/app/daily-news?max_level=9&min_level=4",
      category: "okuma",
      categoryLabel: "Güncel Haber & Okuma",
      levels: ["A2", "B1", "B2", "C1"],
      levelBadge: "A2 – C1 (Seviye 4–9)",
      desc: "Her gün yenilenen gerçek haber makaleleri; öncesinde anahtar kelimeler, metin ve sonunda tartışma soruları içerir.",
      tip: "B1–C1 adımlarında haberin sonundaki tartışma sorularını sesli yanıtlayarak Çıktı Hipotezi pratiği yap."
    },
    {
      id: "listeninenglish",
      name: "Listen in English",
      domain: "listeninenglish.com",
      url: "https://www.listeninenglish.com/",
      category: "dinleme",
      categoryLabel: "Dinleme & Dikte",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1",
      desc: "Seviyeli dinleme parçaları, gerçek film/dizi klipleri ve boşluk doldurmalı dinleme egzersizleri.",
      tip: "Sessiz Dönem'de (A1) yavaş diyalogları dinle; B1 sonrasında kulak keskinliği için dikte alıştırmalarını kullan."
    },
    {
      id: "dailydictation",
      name: "DailyDictation — Cümle Dikte",
      domain: "dailydictation.com",
      url: "https://dailydictation.com/exercises",
      category: "dinleme",
      categoryLabel: "Dinleme & Dikte",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1 (Ücretsiz)",
      desc: "Tamamen ücretsiz, cümle cümle ses çalıp klavyeden yazarak anında harf/kelime kontrolü yapan en güçlü dikte platformu.",
      tip: "Önce 'Short Stories' (A1–A2) ile başla; B1–C1'de 'Conversations', 'IELTS' ve 'YouTube' dikteleriyle doğal konuşma hızına alış."
    },
    {
      id: "listenandwrite",
      name: "Listen and Write — Sesli Dikte",
      domain: "listen-and-write.com",
      url: "https://www.listen-and-write.com/",
      category: "dinleme",
      categoryLabel: "Dinleme & Dikte",
      levels: ["A2", "B1", "B2", "C1"],
      levelBadge: "A2 – C1 (Ücretsiz)",
      desc: "Seviyelendirilmiş ses kayıtlarını dinleyerek tam mod, hızlı mod veya boşluk doldurma modunda ücretsiz dikte pratiği.",
      tip: "Zorlandığın bir seviyede önce 'Quick Mode' (sadece baş harflerle) çalışıp sonra 'Full Mode' tam dikteye geç."
    },
    {
      id: "elllo",
      name: "ELLLO — 3.000+ Ücretsiz Diyalog",
      domain: "elllo.org",
      url: "https://www.elllo.org/",
      category: "dinleme",
      categoryLabel: "Dinleme & Transkript",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1 (Ücretsiz)",
      desc: "ABD, İngiltere, Avustralya, Kanada gibi farklı aksanlardan 3.000'den fazla doğal sohbet, tam transkript ve mini quiz.",
      tip: "Önce metni gizleyerek 2 kez dinle, sonra transkripti açıp kaçırdığın bağlaç ve ses kaynaşmalarını (connected speech) yakala."
    },
    {
      id: "voa",
      name: "VOA Learning English",
      domain: "learningenglish.voanews.com",
      url: "https://learningenglish.voanews.com/",
      category: "dinleme",
      categoryLabel: "Yavaş Dinleme (A1–B1)",
      levels: ["A1", "A2", "B1"],
      levelBadge: "A1 – B1 (Ücretsiz)",
      desc: "Başlangıç ve orta seviye öğreniciler için normal hızdan %30 daha yavaş ve sade kelimelerle okunan ücretsiz haber ve hikayeler.",
      tip: "A1–A2 Sessiz Dönem'de kulak yormadan anlaşılabilir girdi (i+1) toplamak için her gün 1 kısa VOA ses kaydı dinle."
    },
    {
      id: "bbcsixmin",
      name: "BBC — 6 Minute English",
      domain: "bbc.co.uk",
      url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      category: "dinleme",
      categoryLabel: "Dinleme & Kelime",
      levels: ["B1", "B2", "C1"],
      levelBadge: "B1 – C1 (Ücretsiz)",
      desc: "Güncel ve ilginç konular üzerine 6 dakikalık İngiliz aksanlı sohbetler; ücretsiz ses, PDF transkript ve hedef kelime açıklamaları.",
      tip: "Bölümün 1 dakikalık kısmını durdurup deftere dikte ederek kendi kendine üst düzey İngiliz aksanı diktesi yapabilirsin."
    },
    {
      id: "esllab",
      name: "Randall's ESL Listening Lab",
      domain: "esl-lab.com",
      url: "https://www.esl-lab.com/",
      category: "dinleme",
      categoryLabel: "Günlük Diyalog Dinleme",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "Easy · Medium · Difficult",
      desc: "Günlük yaşam durumları (otel, doktor, alışveriş, iş görüşmesi) üzerine yüzlerce ücretsiz dinleme diyaloğu, test ve transkript.",
      tip: "A1–A2 adımlarında 'Easy', B1–B2 adımlarında 'Intermediate' ve 'Difficult' dinleme testlerini sırayla çöz."
    },
    {
      id: "playphrase",
      name: "PlayPhrase.me — Film Klipleri",
      domain: "playphrase.me",
      url: "https://www.playphrase.me/#/search?language=en",
      category: "film",
      categoryLabel: "Gerçek Telaffuz & Bağlam",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "Tüm Seviyeler",
      desc: "Yazdığın herhangi bir İngilizce kelimeyi veya kalıbı gerçek filmlerden kesilmiş sahnelerde art arda dinletir.",
      tip: "Özellikle Phrasal Verb'leri, bağlaçları ve telaffuzundan emin olmadığın kelimeleri burada 5 farklı film sahnesinde dinle."
    },
    {
      id: "meteileingilizce",
      name: "Mete ile İngilizce — Filmler",
      domain: "meteileingilizce.com",
      url: "https://meteileingilizce.com/filmler",
      category: "film",
      categoryLabel: "Film & Dizi Girdisi",
      levels: ["A2", "B1", "B2", "C1"],
      levelBadge: "A2 – C1",
      desc: "İngilizce öğrenenler için seviyeye uygun film önerileri ve doğal konuşma ritmine alışma rehberi.",
      tip: "Haftada 1 filmi İngilizce altyazıyla izle; cümle yapılarını durdurup çevirmeden akışı takip etmeye odaklan."
    },
    {
      id: "linguno",
      name: "Linguno — Pratik & Bulmaca",
      domain: "linguno.com",
      url: "https://www.linguno.com/",
      category: "test",
      categoryLabel: "Dinleme & Kelime Pratiği",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1",
      desc: "CEFR seviyelerine göre özelleştirilebilen dinleme alıştırmaları ve etkileşimli kelime/çapraz bulmacalar.",
      tip: "Adım kelimelerini çalıştıktan sonra oyunlaştırılmış tekrar ve dinleme hızı kazanmak için günde 10 dk kullan."
    },
    {
      id: "lingulet",
      name: "Lingulet — Seviye & Gramer Testleri",
      domain: "lingulet.com",
      url: "https://www.lingulet.com/tests",
      category: "test",
      categoryLabel: "Ölçme & Test",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1",
      desc: "Genel seviye tespiti ve konu bazlı İngilizce yeterlilik testleri.",
      tip: "Her evreyi (A1, A2, B1, B2, C1) tamamladığında gerçek gelişimini ölçmek için buradan bir seviye testi çöz."
    },
    {
      id: "shadowingenglish",
      name: "ShadowingEnglish — Seviyeli Shadowing",
      domain: "shadowingenglish.com",
      url: "https://www.shadowingenglish.com/",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1 (Ücretsiz)",
      desc: "CEFR seviyesine, konuya ve aksana göre ayrılmış gerçek kliplerle cümle cümle taklit (shadowing) platformu.",
      tip: "AI konuşma pratiğine başlamadan önce kendi seviyenden 1 kısa klip seçip 5 dakika sesli taklit (shadowing) yaparak ağzını ısıt."
    },
    {
      id: "youglish",
      name: "YouGlish — Gerçek Telaffuz & Shadowing",
      domain: "youglish.com",
      url: "https://youglish.com/",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1 (US/UK/AUS)",
      desc: "Aradığın kelime veya kalıbı gerçek YouTube videolarında yüzlerce ana dili konuşurunun ağzından altyazılı olarak dinletir.",
      tip: "Adımdaki zor telaffuzlu kelimeleri veya Phrasal Verb'leri aratıp 3 farklı konuşuruyu aynı hızda tekrar et."
    },
    {
      id: "bbcpronunciation",
      name: "BBC — Tim's Pronunciation Workshop",
      domain: "bbc.co.uk",
      url: "https://www.bbc.co.uk/learningenglish/english/features/pronunciation",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (İngiliz Aksanı)",
      desc: "İngiliz İngilizcesinde ses birleşmeleri (connected speech), düşen sesler ve doğal ritmi kısa videolarla öğreten ücretsiz BBC serisi.",
      tip: "Her videoyu 2 kez izle; ikinci izleyişte konuşmacının hemen yarım saniye arkasından sesli tekrar et."
    },
    {
      id: "rachelsenglish",
      name: "Rachel's English (YouTube)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@rachelsenglish",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A2", "B1", "B2", "C1"],
      levelBadge: "A2 – C1 (Amerikan Aksanı)",
      desc: "Amerikan İngilizcesinde ağız/dil pozisyonu, tonlama ve film-dizi sahneleriyle adım adım shadowing eğitimi veren ücretsiz YouTube kanalı.",
      tip: "Özellikle 'Play it, Say it' ve film analizi videolarında 0.75x hızla başlayıp sonra normal hızda gölgeleme yap."
    },
    {
      id: "bbclearningyt",
      name: "BBC Learning English (YouTube)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@bbclearningenglish",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Kısa Diyaloglar)",
      desc: "Günlük konuşma kalıpları, 'English in a Minute' ve rehberli telaffuz/shadowing oynatma listeleri sunan resmi BBC kanalı.",
      tip: "1–2 dakikalık kısa videolardan günde birini seçip durdurmadan 3 tur sesli taklit et."
    },
    {
      id: "englishspeeches",
      name: "English Speeches (YouTube)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@EnglishSpeeches",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["B1", "B2", "C1"],
      levelBadge: "B1 – C1 (Konuşma & Ritim)",
      desc: "Büyük ve net İngilizce altyazılı ünlü konuşmalar; B1–C1 düzeyinde tonlama, duraklama ve akıcılık taklidi için ideal.",
      tip: "Sevdiğin bir konuşmadan sadece 1 dakikalık bölümü seç; konuşmacının vurgu ve duraklamalarını birebir taklit et."
    },
    {
      id: "testenglish",
      name: "Test-English — Seviyeli Gramer & Dinleme",
      domain: "test-english.com",
      url: "https://test-english.com/",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2+ (Ücretsiz)",
      desc: "A1'den B2'ye kadar her gramer konusu için 3–4 aşamalı etkileşimli testler, açıklamalar ve dinleme/okuma sınavları.",
      tip: "Adımdaki gramer kuralını okuduktan sonra ilgili konunun 3 alıştırmasını arka arkaya çözüp anında kontrol et."
    },
    {
      id: "perfectenglishgrammar",
      name: "Perfect English Grammar — Konu Testleri",
      domain: "perfect-english-grammar.com",
      url: "https://www.perfect-english-grammar.com/grammar-exercises.html",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2", "C1"],
      levelBadge: "A1 – C1 (Ücretsiz)",
      desc: "Zamanlar, koşul cümleleri, edilgen çatı, gerund/infinitive ve tanımlıklar için yüzlerce ücretsiz etkileşimli boşluk doldurma testi.",
      tip: "Özellikle zaman karışıklığı (Past Simple vs Present Perfect vb.) yaşadığın adımlarda karşılaştırmalı testleri çöz."
    },
    {
      id: "englishpage",
      name: "EnglishPage — Zaman & Gramer Alıştırmaları",
      domain: "englishpage.com",
      url: "https://www.englishpage.com/verbpage/verbtenseintro.html",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A2", "B1", "B2", "C1"],
      levelBadge: "A2 – C1 (Ücretsiz)",
      desc: "İngilizce fiil zamanları, modallar, koşullar ve edatlar üzerine bağlamlı paragraf alıştırmaları ve detaylı zaman çizelgeleri.",
      tip: "B1–C1 adımlarında karma zaman (Cumulative Verb Tense) alıştırmalarıyla gerçek metin içi zaman seçimini keskinleştir."
    },
    {
      id: "ego4u",
      name: "EGO4U — Gramer & Zaman Havuzu",
      domain: "ego4u.com",
      url: "https://www.ego4u.com/en/cram-up/grammar/exercises",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "Tüm temel ve orta seviye gramer konularında anında doğrulamalı olumlu, olumsuz ve soru kurma alıştırma havuzu.",
      tip: "Özellikle soru ters çevirme (Adım 8) ve düzenli/düzensiz geçmiş zaman (Adım 11–12) pekiştirmesi için hızlı alıştırmalar yap."
    }
  ];

export const FR_RESOURCES = [
    {
      id: "fr-lingua",
      name: "Lingua — Fransızca Seviyeli Okuma",
      domain: "lingua.com",
      url: "https://lingua.com/tr/fransizca/okuma/",
      category: "okuma",
      categoryLabel: "Okuma (i+1)",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Türkçe Arayüz)",
      desc: "Türkçe arayüzlü, A1'den B2'ye seviyelendirilmiş kısa Fransızca okuma parçaları, seslendirme ve anlama testleri.",
      tip: "Her adımda 1 kısa metni önce sözlüksüz okuyup genel anlamı yakala, ardından isimlerin önündeki le/la artikellerine dikkat ederek sesli oku."
    },
    {
      id: "fr-fabulang",
      name: "Fabulang — Paralel Fransızca Hikayeler",
      domain: "fabulang.com",
      url: "https://www.fabulang.com/fr",
      category: "okuma",
      categoryLabel: "Okuma & Dinleme",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "Cümle çevirisi ve seslendirme destekli seviyeli Fransızca hikayeler.",
      tip: "Başlangıç adımlarında her gün 1 kısa hikayeyi önce dinle, sonra paralel çeviriden bilmediğin kalıpları kontrol et."
    },
    {
      id: "fr-experiment",
      name: "The French Experiment — Sesli Hikayeler",
      domain: "thefrenchexperiment.com",
      url: "https://www.thefrenchexperiment.com/stories",
      category: "okuma",
      categoryLabel: "Sesli Hikaye",
      levels: ["A1", "A2"],
      levelBadge: "A1 – A2 (Ücretsiz)",
      desc: "Yavaş ve net Fransızca seslendirmeli, çeviri aç/kapa özellikli klasik kısa hikayeler.",
      tip: "Adım 4–13 arasında özellikle être/avoir, Passé Composé ve Imparfait akışını doğal hikayelerde görmek için harika."
    },
    {
      id: "fr-1jour1actu",
      name: "1jour1actu — Sade Fransızca Haberler",
      domain: "1jour1actu.com",
      url: "https://www.1jour1actu.com/",
      category: "okuma",
      categoryLabel: "Güncel Haber (A2)",
      levels: ["A2", "B1"],
      levelBadge: "A2 – B1 (Ücretsiz)",
      desc: "Gençler ve Fransızca öğrenenler için sadeleştirilmiş güncel haber makaleleri ve 1 dakikalık açıklayıcı videolar.",
      tip: "A2 adımlarında her gün 1 kısa güncel sorunun cevabını okuyup 3 cümleyle özetlemeye çalış."
    },
    {
      id: "fr-podcastfacile",
      name: "Podcast Français Facile",
      domain: "podcastfrancaisfacile.com",
      url: "https://www.podcastfrancaisfacile.com/",
      category: "dinleme",
      categoryLabel: "Dinleme & Transkript",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "A1'den B2'ye yüzlerce günlük Fransızca diyalog, yavaş/normal ses kayıtları, tam transkript ve kavrama soruları.",
      tip: "Önce transkripti gizleyip 2 kez dinle; sonra metni açıp okunmayan son harfleri ve liaison noktalarını işaretle."
    },
    {
      id: "fr-dictaly",
      name: "Dictaly — Fransızca Sesli Dikte",
      domain: "dictaly.com",
      url: "https://www.dictaly.com/",
      category: "dinleme",
      categoryLabel: "Dinleme & Dikte",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "Seviyeli Fransızca ses kayıtlarını dinleyip yazarak anında yazım, aksan ve uyum hatası kontrolü yapan ücretsiz dikte aracı.",
      tip: "Fransızcada duyduğunla yazdığın farklıdır; haftada en az 3 kısa dikte yaparak aksanları ve sessiz ekleri oturt."
    },
    {
      id: "fr-bonjourdefrance",
      name: "Bonjour de France — Dinleme & Alıştırma",
      domain: "bonjourdefrance.com",
      url: "https://www.bonjourdefrance.com/",
      category: "dinleme",
      categoryLabel: "Dinleme & Okuma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "CEFR seviyelerine göre ayrılmış dinleme kavrama, günlük diyaloglar, kelime ve dilbilgisi alıştırmaları.",
      tip: "A1 ve A2 sekmelerinden adım konusuna uygun 1 dinleme ve 1 kısa kavrama testi çöz."
    },
    {
      id: "fr-easyfrench",
      name: "Easy French (YouTube)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@EasyFrench",
      category: "dinleme",
      categoryLabel: "Sokak Röportajı & Altyazı",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Çift Altyazılı)",
      desc: "Paris ve Fransa sokaklarında gerçek halkla yapılan röportajlar; ekranda hem Fransızca hem İngilizce altyazı sunar.",
      tip: "Gerçek konuşma hızına ve günlük 'on / pas' kısaltmalarına alışmak için haftada 2 video izle."
    },
    {
      id: "fr-youglish",
      name: "YouGlish French — Gerçek Telaffuz & Shadowing",
      domain: "youglish.com",
      url: "https://youglish.com/french",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (FR / QC / BE)",
      desc: "Aradığın Fransızca kelime veya kalıbı gerçek YouTube videolarında yüzlerce ana dili konuşurunun ağzından altyazılı dinletir.",
      tip: "Telaffuzundan emin olmadığın kelimeleri (ör. 'beaucoup', 'oiseau', 'il y a') aratıp 3 farklı konuşuruyu anında taklit et."
    },
    {
      id: "fr-nelly",
      name: "Français avec Nelly (YouTube)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@francaisavecnelly",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A1", "A2", "B1"],
      levelBadge: "A1 – B1 (Yavaş & Net)",
      desc: "A1–B1 öğrenicileri için son derece net diksiyonlu, günlük konuşma kalıpları ve telaffuz odaklı ücretsiz YouTube kanalı.",
      tip: "AI konuşma pratiğinden önce 1 dakikalık bir bölüm seçip 0.85x hızda sesli gölgeleme (shadowing) yap."
    },
    {
      id: "fr-pieceoffrench",
      name: "Piece of French (YouTube)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@PieceofFrench",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A2", "B1", "B2"],
      levelBadge: "A2 – B2 (Günlük Akış)",
      desc: "Doğal günlük yaşam vlogları, Fransızca telaffuz ipuçları ve gerçek konuşma kısaltmaları.",
      tip: "A2 adımlarında günlük rutin ve geçmiş zaman anlatılarını dinleyip tonlamayı taklit et."
    },
    {
      id: "fr-innerfrench",
      name: "InnerFrench (YouTube & Podcast)",
      domain: "youtube.com",
      url: "https://www.youtube.com/@innerFrench",
      category: "konusma",
      categoryLabel: "Konuşma & Shadowing",
      levels: ["A2", "B1", "B2"],
      levelBadge: "A2+ – B2 (Anlaşılabilir Girdi)",
      desc: "Orta düzey başlangıcı (A2+) için dünyanın en popüler anlaşılabilir Fransızca podcast ve YouTube kanalı.",
      tip: "12–13. adımlara geldiğinde ilk bölümlerden başlayıp günde 5 dakika shadowing yap."
    },
    {
      id: "fr-playphrase",
      name: "PlayPhrase.me — Fransızca Film Klipleri",
      domain: "playphrase.me",
      url: "https://www.playphrase.me/#/search?language=fr",
      category: "film",
      categoryLabel: "Gerçek Telaffuz & Bağlam",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "Tüm Seviyeler",
      desc: "Yazdığın herhangi bir Fransızca ifadeyi gerçek Fransızca film sahnelerinde art arda dinletir.",
      tip: "Özellikle 'il y a, je voudrais, qu'est-ce que, j'en ai' gibi kalıpları gerçek film hızında kulakla çöz."
    },
    {
      id: "fr-lingolia",
      name: "Lingolia French — Gramer & Alıştırmalar",
      domain: "francais.lingolia.com",
      url: "https://francais.lingolia.com/en/grammar",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "Tüm Fransızca zamanlar, artikeller, zamirler ve sözdizimi konuları için sade açıklamalar ve anında kontrollü alıştırmalar.",
      tip: "Her adımdaki gramer kuralını okuduktan sonra Lingolia'daki karşılık testini çözüp eksiklerini gör."
    },
    {
      id: "fr-lawless",
      name: "Lawless French — Kapsamlı Gramer & Test",
      domain: "lawlessfrench.com",
      url: "https://www.lawlessfrench.com/",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "CEFR seviyelerine göre sınıflandırılmış Fransızca gramer dersleri, telaffuz rehberleri ve konu bazlı quizler.",
      tip: "Özellikle Partitif artikeller, savoir/connaître ve Passé Composé vs. Imparfait derslerini ve quizlerini kullan."
    },
    {
      id: "fr-francaisfacile",
      name: "FrançaisFacile — Binlerce Gramer Testi",
      domain: "francaisfacile.com",
      url: "https://www.francaisfacile.com/",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "Fiil çekimleri, cinsiyet/çoğul uyumu, zaman karşılaştırmaları ve seviye sınavları için dev ücretsiz arşiv.",
      tip: "Adım 12–13'te avoir/être ve Passé Composé/Imparfait karma testleriyle hız kazan."
    },
    {
      id: "fr-linguno",
      name: "Linguno — Fransızca Fiil Çekimi & Dinleme",
      domain: "linguno.com",
      url: "https://www.linguno.com/",
      category: "test",
      categoryLabel: "Gramer Alıştırma",
      levels: ["A1", "A2", "B1", "B2"],
      levelBadge: "A1 – B2 (Ücretsiz)",
      desc: "Fransızca fiil çekim (conjugation) alıştırmaları, dinleme egzersizleri ve CEFR seviyeli çapraz bulmacalar.",
      tip: "Adım 4, 5, 10 ve 12'de fiil çekimlerini otomatikleştirmek için günde 5 dakika çekim pratiği yap."
    }
  ];

export const THEMES = [
    { id: "cobalt", name: "Oxford Kobalt", sub: "Klasik akademik mavi ve arduvaz", swatches: ["#0e131d", "#1e3a8a", "#7aa2f7", "#0f766e"] },
    { id: "forest", name: "Orman & Kehribar", sub: "Derin çam siyahı ve sıcak altın", swatches: ["#0d1512", "#14532d", "#e5a93c", "#4ade80"] },
    { id: "burgundy", name: "Bordo & Kömür", sub: "Editoryal kitap ve gül-bordo", swatches: ["#141112", "#881337", "#e06c75", "#4ec994"] },
    { id: "petrol", name: "Kuzey Petrolü & Bakır", sub: "İskandinav petrol ve sıcak bakır", swatches: ["#0b161b", "#0e5a68", "#2dd4bf", "#f59e0b"] },
    { id: "iris", name: "Grafit & İris Menekşe", sub: "Çağdaş grafit ve yumuşak mor", swatches: ["#111116", "#5b21b6", "#a78bfa", "#34d399"] },
    { id: "olive", name: "Antrasit & Zeytin", sub: "Minimalist doğal taş ve zeytin", swatches: ["#141413", "#3f5e3a", "#c5b358", "#e07a5f"] }
  ];
