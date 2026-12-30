import type { QuizSet } from '../types'

export const SINIF_12_EXTRA_TIERS: QuizSet[] = [
  // =========================================================================
  // 1. ÜNİTE: KİMYA VE ELEKTRİK — KOLAY
  // =========================================================================
  {
    slug: '12-sinif-kimya-ve-elektrik-kolay',
    unitSlug: '12-sinif-kimya-ve-elektrik',
    tier: 'kolay',
    trackId: '12-sinif',
    order: 1,
    unitTitle: '1. Ünite: Kimya ve Elektrik',
    title: 'Redoks, Galvanik Piller, Nernst & Elektroliz',
    subtitle: 'Temel düzey: yükseltgenme basamağı, redoks kavramları, E°pil ve Faraday hesaplamaları',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Elektrokimya',
    questions: [
      {
        id: 's12-u1-k-q1',
        stem: 'H₃PO₄ ve NaNO₂ bileşiklerindeki fosfor (P) ve azot (N) atomlarının yükseltgenme basamakları sırasıyla kaçtır? (H = +1, Na = +1, O = −2)',
        options: {
          A: '+3 ve +5',
          B: '+5 ve +3',
          C: '+5 ve +5',
          D: '+3 ve −3',
          E: '+4 ve +3',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.1.1 — Bileşiklerde elementlerin yükseltgenme basamağını hesaplar.',
        explanation:
          'H₃PO₄ için 3(+1) + P + 4(−2) = 0 → P = +5. NaNO₂ için (+1) + N + 2(−2) = 0 → N = +3 bulunur.',
      },
      {
        id: 's12-u1-k-q2',
        stem: 'Mg(k) + 2HCl(suda) → MgCl₂(suda) + H₂(g) redoks tepkimesiyle ilgili aşağıdakilerden hangisi doğrudur?',
        options: {
          A: 'Mg atomu elektron alarak indirgenmiştir.',
          B: 'HCl bileşiğindeki Cl⁻ iyonları yükseltgenmiştir.',
          C: 'Mg metali yükseltgenerek indirgen özellik göstermiştir.',
          D: 'H₂ gazı yükseltgenme ürünüdür.',
          E: 'Tepkimede elektron alışverişi gerçekleşmemiştir.',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.1.1 — Redoks tepkimelerinde yükseltgen ve indirgen türleri belirler.',
        explanation:
          'Mg yükseltgenme basamağı 0’dan +2’ye çıktığı için 2 elektron vererek yükseltgenir; elektron verdiği için de indirgen maddedir. H⁺ (+1 → 0) indirgenir, Cl⁻ (−1 → −1) değişmez.',
      },
      {
        id: 's12-u1-k-q3',
        contextTitle: 'Standart Fe–Ag Galvanik Pili',
        contextText:
          '25 °C’de yarı hücre standart indirgenme potansiyelleri şöyledir:\n• Fe²⁺(suda, 1 M) + 2e⁻ → Fe(k)    E° = −0,44 V\n• Ag⁺(suda, 1 M) + e⁻ → Ag(k)      E° = +0,80 V',
        diagram: {
          type: 'galvanic-cell',
          caption: '25 °C Standart Fe–Ag Galvanik Pil Düzeneği',
          leftElectrode: 'Fe(k)',
          leftSolution: '1 M Fe²⁺(suda)',
          rightElectrode: 'Ag(k)',
          rightSolution: '1 M Ag⁺(suda)',
          saltBridgeLabel: 'Tuz Köprüsü (KNO₃)',
        },
        stem: 'Verilen yarı hücreler tuz köprüsüyle birleştirilerek oluşturulan standart pilin başlangıç gerilimi (E°pil) kaç volttur?',
        options: {
          A: '+0,36 V',
          B: '+1,16 V',
          C: '+1,24 V',
          D: '+2,04 V',
          E: '−1,24 V',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.1.2 — Standart indirgenme potansiyellerinden E°pil değerini hesaplar.',
        explanation:
          'İndirgenme potansiyeli küçük olan Fe anotta yükseltgenir (Fe → Fe²⁺ + 2e⁻, E°yüks = +0,44 V). Ag⁺ katotta indirgenir (E°ind = +0,80 V). Yarı tepkime 2 ile çarpılsa bile E° değeri çarpılmaz: E°pil = 0,44 + 0,80 = +1,24 V.',
      },
      {
        id: 's12-u1-k-q4',
        stem: 'X, Y ve Z metallerinden yalnız X ve Y seyreltik HCl çözeltisiyle H₂ gazı açığa çıkarıyor. X metalinden yapılmış bir çubuk Y²⁺ çözeltisine batırıldığında ise X çubuğun zamanla aşındığı gözleniyor. Buna göre metallerin aktiflik (elektron verme eğilimi) sırası nasıldır?',
        options: {
          A: 'X > Y > Z',
          B: 'Y > X > Z',
          C: 'Z > Y > X',
          D: 'X > Z > Y',
          E: 'Y > Z > X',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: '12.1.2 — Metallerin aktiflik sırasını tepkime gözlemlerine göre sıralar.',
        explanation:
          'HCl ile H₂ çıkaran X ve Y metalleri H₂’den aktiftir, Z ise pasiftir (X, Y > Z). X çubuğu Y²⁺ çözeltisinde aşındığına göre X metali Y’den daha aktiftir. Sıralama X > Y > Z olur.',
      },
      {
        id: 's12-u1-k-q5',
        stem: 'Erimiş NaCl tuzu elektroliz edilirken devreden 2 Faraday (2 mol elektron) elektrik yükü geçiriliyor. Buna göre katotta kaç gram sodyum (Na) metali toplanır? (Na = 23 g/mol)',
        options: {
          A: '11,5 g',
          B: '23,0 g',
          C: '46,0 g',
          D: '69,0 g',
          E: '92,0 g',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.1.4 — Elektrolizde geçen yük miktarı ile toplanan madde kütlesini ilişkilendirir.',
        explanation:
          'Katot yarı tepkimesi Na⁺ + e⁻ → Na(k) şeklindedir. 1 mol e⁻ (1 F) ile 1 mol Na toplandığından, 2 mol e⁻ ile 2 mol Na = 2 × 23 = 46,0 g Na toplanır.',
      },
    ],
  },

  // =========================================================================
  // 1. ÜNİTE: KİMYA VE ELEKTRİK — ZOR
  // =========================================================================
  {
    slug: '12-sinif-kimya-ve-elektrik-zor',
    unitSlug: '12-sinif-kimya-ve-elektrik',
    tier: 'zor',
    trackId: '12-sinif',
    order: 1,
    unitTitle: '1. Ünite: Kimya ve Elektrik',
    title: 'Redoks, Galvanik Piller, Nernst & Elektroliz',
    subtitle: 'İleri düzey: redoks denkleştirme, Nernst eşitliği, denge etkileri ve seri bağlı elektroliz',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Elektrokimya',
    questions: [
      {
        id: 's12-u1-z-q1',
        stem: 'Cu(k) + HNO₃(suda) → Cu(NO₃)₂(suda) + NO(g) + H₂O(s) redoks tepkimesi en küçük tam sayılarla denkleştirildiğinde HNO₃ ve H₂O’nun katsayıları sırasıyla kaç olur?',
        options: {
          A: '4 ve 2',
          B: '6 ve 3',
          C: '8 ve 4',
          D: '8 ve 2',
          E: '4 ve 4',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: '12.1.1 — Yükseltgenme basamağı değişimiyle redoks tepkimelerini denkleştirir.',
        explanation:
          'Cu (0 → +2) 2e⁻ verir, N (+5 → +2) 3e⁻ alır. Alınan-verilen elektron eşitliği için Cu yarı tepkimesi 3, NO yarı tepkimesi 2 ile çarpılır: 3Cu + HNO₃ → 3Cu(NO₃)₂ + 2NO + H₂O. Sağ tarafta toplam 3×2 + 2 = 8 N atomu olduğundan HNO₃ katsayısı 8, H denkliğinden H₂O katsayısı 4 olur.',
        commonTrap:
          'HNO₃’ün bir kısmının Cu(NO₃)₂ tuzu yapısında harcandığını unutup tüm HNO₃ katsayısını yalnızca indirgenen azot sayısı (2) almak.',
      },
      {
        id: 's12-u1-z-q2',
        contextTitle: 'Standart Olmayan Ni–Ag Pili',
        contextText:
          '25 °C’de yarı hücre potansiyelleri:\n• Ni²⁺(suda) + 2e⁻ → Ni(k)    E° = −0,25 V\n• Ag⁺(suda) + e⁻ → Ag(k)      E° = +0,80 V\nPil şeması: Ni(k) | Ni²⁺(0,01 M) || Ag⁺(0,1 M) | Ag(k)\nNernst eşitliği: E_pil = E°_pil − (0,059 / n) log Q',
        stem: '25 °C’deki bu galvanik pilin başlangıç potansiyeli (E_pil) kaç volttur?',
        options: {
          A: '+0,991 V',
          B: '+1,0205 V',
          C: '+1,050 V',
          D: '+1,0795 V',
          E: '+1,109 V',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: '12.1.3 — Nernst eşitliğini katsayı üsleriyle doğru uygulayarak pil potansiyeli hesaplar.',
        explanation:
          'E°pil = +0,25 + 0,80 = +1,050 V. Net pil tepkimesi: Ni(k) + 2Ag⁺(suda) ⇌ Ni²⁺(suda) + 2Ag(k) olup n = 2’dir. Tepkime oranı Q = [Ni²⁺] / [Ag⁺]² = 0,01 / (0,1)² = 0,01 / 0,01 = 1 olur. log(1) = 0 olduğundan E_pil = 1,050 − (0,059/2)·0 = +1,050 V bulunur.',
        commonTrap:
          'Nernst eşitliğinde tepkime oranını (Q) yazarken Ag⁺ derişiminin stokiyometrik katsayısı nedeniyle karesini ([Ag⁺]²) almayı unutmak.',
      },
      {
        id: 's12-u1-z-q3',
        stem: '25 °C’de çalışan ekzotermik Zn(k) | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu(k) galvanik pilinde yapılan aşağıdaki işlemlerden hangileri başlangıç pil potansiyelini (E_pil) artırır?',
        statements: [
          'I. Anot yarı hücresine aynı sıcaklıkta saf su eklemek',
          'II. Pil sisteminin sıcaklığını düşürmek',
          'III. Katot elektrodu olan Cu çubuğun yüzey alanını iki katına çıkarmak',
        ],
        options: {
          A: 'Yalnız I',
          B: 'Yalnız II',
          C: 'I ve II',
          D: 'II ve III',
          E: 'I, II ve III',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: '12.1.3 — Derişim, sıcaklık ve elektrot boyutunun pil potansiyeline etkisini analiz eder.',
        explanation:
          'Net pil tepkimesi Zn + Cu²⁺ ⇌ Zn²⁺ + Cu + ısı şeklindedir. Anot kabına saf su eklenmesi [Zn²⁺] derişimini düşürerek dengeyi ürünlere kaydırır ve E_pil artar (I doğru). Ekzotermik tepkimede sıcaklığı düşürmek dengeyi ürünlere kaydırır ve E_pil artar (II doğru). Katı elektrodun yüzey alanını veya kütlesini değiştirmek dengeyi ve potansiyeli değiştirmez (III yanlış).',
        commonTrap:
          'Katı elektrodun yüzey alanını veya kütlesini büyütmenin pil gerilimini (V) artıracağını düşünmek; elektrot boyutu gerilimi değil akım kapasitesini ve pil ömrünü etkiler.',
      },
      {
        id: 's12-u1-z-q4',
        stem: 'Seri bağlı iki elektroliz kabının birincisinde erimiş AlCl₃, ikincisinde erimiş MgBr₂ bulunmaktadır. Devreden belirli bir süre akım geçirildiğinde 1. kabın katodunda 5,4 g Al metali toplanıyor. Buna göre 2. kabın katodunda kaç gram Mg metali toplanır? (Al = 27 g/mol, Mg = 24 g/mol)',
        options: {
          A: '2,4 g',
          B: '4,8 g',
          C: '5,4 g',
          D: '7,2 g',
          E: '14,4 g',
        },
        correctKey: 'D',
        difficulty: 'orta',
        kazanim: '12.1.4 — Seri bağlı elektroliz devrelerinde Faraday yasalarıyla kütle hesaplar.',
        explanation:
          '1. kapta n(Al) = 5,4 / 27 = 0,2 mol toplanmıştır. Al³⁺ + 3e⁻ → Al tepkimesine göre devreden geçen yük n(e⁻) = 3 × 0,2 = 0,6 mol elektron olur. Seri bağlı kaplardan eşit yük geçer; 2. kapta Mg²⁺ + 2e⁻ → Mg olduğundan n(Mg) = 0,6 / 2 = 0,3 mol ve m(Mg) = 0,3 × 24 = 7,2 g bulunur.',
        commonTrap:
          'Seri bağlı kaplarda toplanan metallerin kütlelerinin veya mol sayılarının eşit olduğunu sanmak; oysa eşit olan değer devreden geçen elektron mol sayısıdır.',
      },
      {
        id: 's12-u1-z-q5',
        stem: 'Na⁺, Cu²⁺, H⁺, Cl⁻, OH⁻ ve SO₄²⁻ iyonlarını içeren sulu bir çözelti inert elektrotlarla elektroliz edilmektedir. İyonların elektron verme eğilimleri Na > H₂ > Cu ve Cl⁻ > OH⁻ > SO₄²⁻ olduğuna göre elektroliz başladığında katot ve anotta ilk olarak açığa çıkan maddeler sırasıyla hangileridir?',
        options: {
          A: 'Na(k) ve SO₄²⁻',
          B: 'H₂(g) ve O₂(g)',
          C: 'Cu(k) ve Cl₂(g)',
          D: 'Cl₂(g) ve Cu(k)',
          E: 'Cu(k) ve O₂(g)',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: '12.1.4 — Sulu çözeltilerin elektrolizinde elektrotlarda öncelikle açığa çıkan ürünleri belirler.',
        explanation:
          'Katotta indirgenme gerçekleşir ve elektron verme eğilimi en küçük (indirgenme isteği en büyük) katyon olan Cu²⁺ önce indirgenerek Cu(k) oluşturur. Anotta yükseltgenme gerçekleşir ve elektron verme eğilimi en büyük anyon olan Cl⁻ önce yükseltgenerek Cl₂(g) oluşturur.',
        commonTrap:
          'Katot ve anodun yerini karıştırmak ya da sulu çözeltide her koşulda yalnızca H₂ ve O₂ gazı çıkacağını düşünmek.',
      },
    ],
  },

  // =========================================================================
  // 2. ÜNİTE: KARBON KİMYASINA GİRİŞ — KOLAY
  // =========================================================================
  {
    slug: '12-sinif-karbon-kimyasina-giris-kolay',
    unitSlug: '12-sinif-karbon-kimyasina-giris',
    tier: 'kolay',
    trackId: '12-sinif',
    order: 2,
    unitTitle: '2. Ünite: Karbon Kimyasına Giriş',
    title: 'Anorganik–Organik Bileşikler, Hibritleşme & VSEPR',
    subtitle: 'Temel düzey: organik-anorganik farkları, grafen, sigma-pi bağları, basit formül ve CO₂ VSEPR',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Organik & VSEPR',
    questions: [
      {
        id: 's12-u2-k-q1',
        stem: 'Organik bileşiklerin genel özellikleriyle ilgili aşağıdaki ifadelerden hangisi doğrudur?',
        options: {
          A: 'Tamamı suda çok iyi çözünür.',
          B: 'Erime ve kaynama noktaları iyonik anorganik bileşiklere göre genellikle daha düşüktür.',
          C: 'Kimyasal tepkimeleri çok hızlı ve tek basamakta gerçekleşir.',
          D: 'Yapılarında yalnızca karbon ve hidrojen bulunur, başka element içeremezler.',
          E: 'Isıya karşı çok dayanıklıdırlar, yüksek sıcaklıkta bozunmazlar.',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.2.1 — Organik ve anorganik bileşiklerin genel özelliklerini karşılaştırır.',
        explanation:
          'Organik bileşikler çoğunlukla kovalent bağlı moleküler yapıda oldukları için erime/kaynama noktaları iyonik anorganik tuzlara göre düşüktür; tepkimeleri genellikle yavaştır ve çoğu apolar ya da zayıf polardır.',
      },
      {
        id: 's12-u2-k-q2',
        stem: 'Karbon atomlarının altıgen halkalar şeklinde tek atom kalınlığında (iki boyutlu) dizilmesiyle oluşan, yüksek elektrik ve ısı iletkenliğine sahip yapay karbon allotropu aşağıdakilerden hangisidir?',
        options: {
          A: 'Elmas',
          B: 'Grafen',
          C: 'Kömür',
          D: 'Karbon monoksit',
          E: 'Kireç taşı',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.2.2 — Karbonun doğal ve yapay allotroplarının özelliklerini tanır.',
        explanation:
          'Grafitten tek katman hâlinde ayrılan iki boyutlu altıgen karbon ağı grafendir; olağanüstü mekanik dayanıma, ısı ve elektrik iletkenliğine sahiptir.',
      },
      {
        id: 's12-u2-k-q3',
        stem: 'Kovalent bağlardaki sigma (σ) ve pi (π) bağlarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        options: {
          A: 'İki atom arasında oluşan ilk bağ daima sigma bağıdır.',
          B: 'Sigma bağları orbitallerin bağ ekseni doğrultusunda uç uca örtüşmesiyle oluşur.',
          C: 'Pi bağları p orbitallerinin yan yana örtüşmesiyle oluşur.',
          D: 'İkili kovalent bağda 1 sigma ve 1 pi bağı bulunur.',
          E: 'Pi bağı sigma bağından daha kuvvetlidir ve tek başına oluşabilir.',
        },
        correctKey: 'E',
        difficulty: 'temel',
        kazanim: '12.2.3 — Sigma ve pi bağlarının oluşumunu ve özelliklerini açıklar.',
        explanation:
          'Pi bağlarında orbital örtüşmesi daha zayıf olduğu için pi bağı sigma bağından zayıftır ve iki atom arasında önce bir sigma bağı oluşmadan pi bağı kurulamaz.',
      },
      {
        id: 's12-u2-k-q4',
        stem: 'Yalnızca karbon ve hidrojenden oluşan bir organik bileşiğin 1 molünde 4 mol C atomu ve 8 mol H atomu bulunmaktadır. Bu bileşiğin molekül formülü ve basit (kaba) formülü sırasıyla aşağıdakilerden hangisidir?',
        options: {
          A: 'C₂H₄ ve CH₂',
          B: 'C₄H₈ ve CH₂',
          C: 'CH₂ ve C₄H₈',
          D: 'C₄H₈ ve C₂H₄',
          E: 'C₄H₁₀ ve C₂H₅',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.2.1 — Molekül formülünden basit formülü belirler.',
        explanation:
          '1 molünde 4 mol C ve 8 mol H bulunduğundan molekül formülü C₄H₈’dir. İndisler en büyük ortak bölen olan 4 ile sadeleştirildiğinde basit formül CH₂ elde edilir.',
      },
      {
        id: 's12-u2-k-q5',
        stem: 'Karbon dioksit (CO₂) molekülü için merkez atomun hibritleşme türü ve VSEPR gösterimi aşağıdakilerden hangisidir? (₆C, ₈O)',
        options: {
          A: 'sp — AX₂',
          B: 'sp² — AX₂E',
          C: 'sp³ — AX₂E₂',
          D: 'sp² — AX₃',
          E: 'sp³ — AX₄',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: '12.2.4 — Basit moleküllerin hibritleşme türünü ve VSEPR gösterimini belirler.',
        explanation:
          'CO₂ (O=C=O) molekülünde merkez C atomuna 2 oksijen atomu bağlıdır (X₂) ve C üzerinde ortaklanmamış elektron çifti yoktur (E₀). Bu nedenle VSEPR gösterimi AX₂, geometrisi doğrusal (180°) ve hibritleşmesi sp’dir.',
      },
    ],
  },

  // =========================================================================
  // 2. ÜNİTE: KARBON KİMYASINA GİRİŞ — ZOR
  // =========================================================================
  {
    slug: '12-sinif-karbon-kimyasina-giris-zor',
    unitSlug: '12-sinif-karbon-kimyasina-giris',
    tier: 'zor',
    trackId: '12-sinif',
    order: 2,
    unitTitle: '2. Ünite: Karbon Kimyasına Giriş',
    title: 'Anorganik–Organik Bileşikler, Hibritleşme & VSEPR',
    subtitle: 'İleri düzey: yanma analizi, çoklu fonksiyonel gruplu hibritleşme, VSEPR açıları ve orbital örtüşmesi',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Organik & VSEPR',
    questions: [
      {
        id: 's12-u2-z-q1',
        stem: 'C, H ve O elementlerinden oluşan bir organik bileşiğin 0,2 molü yeterli O₂ ile tam yakıldığında 0,6 mol CO₂ ve 0,8 mol H₂O oluşmaktadır. Bileşiğin mol kütlesi 60 g/mol olduğuna göre molekül formülü nedir? (H = 1, C = 12, O = 16)',
        options: {
          A: 'C₃H₆O',
          B: 'C₃H₈O',
          C: 'C₂H₄O₂',
          D: 'C₃H₈O₂',
          E: 'C₃H₄O₂',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: '12.2.1 — Yanma tepkimesi verilerinden organik bileşiğin molekül formülünü bulur.',
        explanation:
          '0,2 mol bileşikten 0,6 mol CO₂ (0,6 mol C) ve 0,8 mol H₂O (1,6 mol H) oluştuğuna göre 1 mol bileşikte 0,6/0,2 = 3 mol C ve 1,6/0,2 = 8 mol H bulunur. Formül C₃H₈Oₓ olup 3(12) + 8(1) + 16x = 60 → 44 + 16x = 60 → x = 1. Molekül formülü C₃H₈O’dur.',
        commonTrap:
          'H₂O’nun mol sayısını doğrudan bileşikteki H atomu sayısı olarak almak (1 mol H₂O’da 2 mol H bulunduğunu unutmak).',
      },
      {
        id: 's12-u2-z-q2',
        stem: 'Yarı açık formülü CH₂=CH−C≡N olan akrilonitril molekülü için aşağıdakilerden hangisi doğrudur? (₁H, ₆C, ₇N)',
        options: {
          A: 'Toplam 5 sigma ve 3 pi bağı içerir.',
          B: 'Üç karbon atomu da sp² hibritleşmesi yapmıştır.',
          C: 'Molekülde 6 sigma, 3 pi bağı bulunur ve karbonların hibritleşmesi soldan sağa sp², sp², sp şeklindedir.',
          D: 'Azot atomu üzerinde ortaklanmamış elektron çifti bulunmaz.',
          E: 'C≡N üçlü bağı üç adet pi bağından oluşur.',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: '12.2.3 — Çoklu bağlar içeren moleküllerde sigma-pi sayısını ve hibritleşmeyi belirler.',
        explanation:
          '3 adet C−H (3σ), 1 adet C=C (1σ + 1π), 1 adet C−C (1σ) ve 1 adet C≡N (1σ + 2π) olmak üzere toplam 6 sigma ve 3 pi bağı vardır. C1 ve C2 birer pi bağı yaptığı için sp², C3 ise iki pi bağı yaptığı için sp hibritleşmesi yapmıştır.',
        commonTrap:
          'C−C tekli bağını unutarak toplam sigma bağını 5 saymak veya üçlü bağdaki tüm bağları pi bağı sanmak.',
      },
      {
        id: 's12-u2-z-q3',
        stem: 'CO₂, H₂CO (formaldehit) ve H₂O molekülleri VSEPR kuramına göre karşılaştırıldığında aşağıdakilerden hangisi yanlıştır? (₁H, ₆C, ₈O)',
        options: {
          A: 'Merkez atomların hibritleşme türleri sırasıyla sp, sp² ve sp³’tür.',
          B: 'CO₂ ve H₂O moleküllerinin ikisi de 3 atomlu olduğundan molekül geometrileri doğrusaldır.',
          C: 'Bağ açıları büyükten küçüğe CO₂ > H₂CO > H₂O şeklinde sıralanır.',
          D: 'CO₂ molekülü apolar iken H₂CO ve H₂O molekülleri polardır.',
          E: 'H₂CO molekülünde merkez karbon atomu 3 sigma ve 1 pi bağı yapmıştır.',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: '12.2.4 — VSEPR gösterimi üzerinden molekül geometrisi, bağ açısı ve polariteyi yorumlar.',
        explanation:
          'CO₂ (AX₂, 180°) doğrusal ve apolardır. H₂CO (AX₃, ~120°) düzlem üçgen ve polardır. H₂O (AX₂E₂, 104,5°) merkez oksijen üzerindeki iki ortaklanmamış elektron çifti nedeniyle kırık doğru (açısal) geometriye sahiptir; doğrusal değildir.',
        commonTrap:
          'Hem CO₂ hem de H₂O’nun üç atomlu (AB₂ formüllü) olmasından hareketle H₂O’nun da doğrusal olduğunu düşünmek.',
      },
      {
        id: 's12-u2-z-q4',
        stem: 'Eten (C₂H₄) molekülündeki kimyasal bağları oluşturan orbital örtüşmeleriyle ilgili aşağıdakilerden hangisi yanlıştır? (₁H, ₆C)',
        options: {
          A: 'Karbon atomları arasındaki sigma bağı sp² − sp² hibrit orbitallerinin uç uca örtüşmesiyle oluşur.',
          B: 'C−H bağları C atomunun sp² hibrit orbitali ile H atomunun 1s orbitalinin örtüşmesiyle oluşur.',
          C: 'Karbonlar arasındaki pi (π) bağı hibritleşmeye katılmayan saf p orbitallerinin yan yana örtüşmesiyle oluşur.',
          D: 'Moleküldeki her karbon atomunda 3 adet sp² hibrit orbitali ve 1 adet hibritleşmemiş p orbitali vardır.',
          E: 'C−H bağları karbonun saf p orbitalleri ile hidrojenin p orbitalleri arasında oluşur.',
        },
        correctKey: 'E',
        difficulty: 'orta',
        kazanim: '12.2.3 — Organik moleküllerdeki bağ oluşumunu orbital örtüşmeleriyle açıklar.',
        explanation:
          'C₂H₄ molekülünde her karbon sp² hibritleşmesi yapar; oluşan 3 sp² orbitalinin 2’si H’nin 1s orbitalleriyle (sp²−s), 1’i diğer karbonun sp² orbitaliyle (sp²−sp²) sigma bağı kurar. H atomunda değerlik p orbitali yoktur (1s¹).',
        commonTrap:
          'C−H sigma bağlarının hibrit orbitaller yerine saf p orbitalleriyle oluştuğunu veya hidrojenin p orbitali kullandığını sanmak.',
      },
      {
        id: 's12-u2-z-q5',
        stem: 'Karbonun allotroplarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        options: {
          A: 'Grafitte her karbon atomu sp² hibritleşmesi yaparak altıgen halkalı tabakalar oluşturur.',
          B: 'Elmasta her karbon atomu düzgün dörtyüzlü yapıda dört komşu karbona sp³ hibrit orbitalleriyle bağlıdır.',
          C: 'Grafit tabakaları arasında zayıf London kuvvetleri bulunduğundan katmanlar birbiri üzerinden kayabilir.',
          D: 'Elmas sert kristal yapısına sahip olduğu için elektriği grafitten daha iyi iletir.',
          E: 'Karbon nanotüpler grafit tabakalarının silindirik biçimde sarılmasıyla elde edilen nanomalzemelerdir.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: '12.2.2 — Elmas, grafit ve nanotüplerin bağlanma biçimleriyle fiziksel özelliklerini ilişkilendirir.',
        explanation:
          'Elmasta tüm değerlik elektronları sp³ sigma bağlarına katıldığı için serbest (delokalize) elektron yoktur ve elmas elektrik akımını iletmez (yalıtkandır). Grafitte ise sp² yapısı sonrası kalan delokalize pi elektronları elektrik iletkenliğini sağlar.',
        commonTrap:
          'Elmasın yüksek ısı iletkenliğine sahip olmasını elektrik iletkenliğiyle karıştırıp elektriği de ilettiğini sanmak.',
      },
    ],
  },

  // =========================================================================
  // 3. ÜNİTE: ORGANİK BİLEŞİKLER — KOLAY
  // =========================================================================
  {
    slug: '12-sinif-organik-bilesikler-kolay',
    unitSlug: '12-sinif-organik-bilesikler',
    tier: 'kolay',
    trackId: '12-sinif',
    order: 3,
    unitTitle: '3. Ünite: Organik Bileşikler',
    title: 'Hidrokarbonlar, İzomeri & Fonksiyonel Gruplar',
    subtitle: 'Temel düzey: alkan IUPAC adlandırma, alkin formülü, benzen, alkol sınıfları ve fonksiyonel gruplar',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Organik Kimya',
    questions: [
      {
        id: 's12-u3-k-q1',
        stem: 'Yarı açık formülü CH₃−CH(CH₃)−CH₂−CH₂−CH₃ olan alkanın sistematik IUPAC adı aşağıdakilerden hangisidir?',
        options: {
          A: '4-metilpentan',
          B: '2-metilpentan',
          C: '2-etilbütan',
          D: '3-metilpentan',
          E: 'Hekzan',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.3.1 — Dallanmış alkanları IUPAC kurallarına göre adlandırır.',
        explanation:
          'En uzun sürekli karbon zinciri 5 karbonludur (pentan). Dallanmaya (metil grubuna) yakın olan soldaki uçtan numaralandırıldığında metil 2. karbonda yer alır: 2-metilpentan.',
      },
      {
        id: 's12-u3-k-q2',
        stem: 'Açık zincirli ve yapısında 1 adet üçlü bağ bulunduran 4 karbonlu bir alkinin kapalı formülü ve IUPAC adı aşağıdakilerden hangisidir?',
        options: {
          A: 'C₄H₁₀ — Bütan',
          B: 'C₄H₈ — Büten',
          C: 'C₄H₆ — Bütin',
          D: 'C₄H₄ — Bütadiin',
          E: 'C₃H₄ — Propin',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.3.1 — Alkinlerin genel formülünü ve adlandırılmasını açıklar.',
        explanation:
          'Açık zincirli monoalkinlerin genel formülü CₙH₂ₙ₋₂’dir. n = 4 için C₄H₆ (bütin) elde edilir.',
      },
      {
        id: 's12-u3-k-q3',
        stem: 'Aşağıdaki organik bileşik sınıfı — genel gösterim eşleştirmelerinden hangisi YANLIŞTIR?',
        options: {
          A: 'Alkol: R−OH',
          B: 'Eter: R−O−R’',
          C: 'Aldehit: R−CHO',
          D: 'Keton: R−COOH',
          E: 'Ester: R−COO−R’',
        },
        correctKey: 'D',
        difficulty: 'temel',
        kazanim: '12.3.2 — Başlıca organik bileşik sınıflarını fonksiyonel gruplarıyla tanır.',
        explanation:
          'R−COOH karboksilik asitlerin genel gösterimidir. Ketonların genel gösterimi ise R−CO−R’ şeklindedir.',
      },
      {
        id: 's12-u3-k-q4',
        stem: 'Aromatik hidrokarbonların en basit üyesi olan benzen (C₆H₆) molekülüyle ilgili aşağıdakilerden hangisi doğrudur?',
        options: {
          A: 'Açık zincirli ve doymuş bir hidrokarbondur.',
          B: 'Yapısındaki tüm karbon atomları sp³ hibritleşmesi yapmıştır.',
          C: 'Halkadaki pi elektronları rezonansla delokalize olduğundan tüm C−C bağ uzunlukları eşittir.',
          D: 'Alkenler gibi oda sıcaklığında bromlu suyun rengini kolayca giderir.',
          E: 'Kapalı formülü C₆H₁₂’dir.',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.3.1 — Aromatik hidrokarbonların (benzen) yapısal özelliklerini açıklar.',
        explanation:
          'Benzen halkasında 6 karbon atomu da sp² hibritleşmesi yapmıştır; 3 pi bağının elektronları halka boyunca delokalize olduğu için tüm C−C bağları özdeş uzunluktadır ve bromlu suya katılma tepkimesi vermez.',
      },
      {
        id: 's12-u3-k-q5',
        stem: 'Yarı açık formülü CH₃−CH(OH)−CH₃ olan 2-propanol bileşiği hangi alkol sınıfında yer alır?',
        options: {
          A: 'Primer (birincil) alkol',
          B: 'Sekonder (ikincil) alkol',
          C: 'Tersiyer (üçüncül) alkol',
          D: 'Polialkol (dialkol)',
          E: 'Aromatik alkol',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.3.2 — Alkolleri −OH grubunun bağlı olduğu karbona göre sınıflandırır.',
        explanation:
          '−OH grubunun bağlı olduğu 2. karbon atomuna 2 adet metil (−CH₃) grubu ve 1 hidrojen bağlı olduğundan 2-propanol sekonder (ikincil) bir alkoldür.',
      },
    ],
  },

  // =========================================================================
  // 3. ÜNİTE: ORGANİK BİLEŞİKLER — ZOR
  // =========================================================================
  {
    slug: '12-sinif-organik-bilesikler-zor',
    unitSlug: '12-sinif-organik-bilesikler',
    tier: 'zor',
    trackId: '12-sinif',
    order: 3,
    unitTitle: '3. Ünite: Organik Bileşikler',
    title: 'Hidrokarbonlar, İzomeri & Fonksiyonel Gruplar',
    subtitle: 'İleri düzey: alfabetik IUPAC önceliği, uç-iç alkin, cis-trans şartları ve karbonil tepkimeleri',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Organik Kimya',
    questions: [
      {
        id: 's12-u3-z-q1',
        stem: 'CH₃−CH₂−CH(CH₃)−CH(C₂H₅)−CH₂−CH₃ bileşiğinin sistematik IUPAC adı aşağıdakilerden hangisidir?',
        options: {
          A: '4-etil-3-metilhekzan',
          B: '3-etil-4-metilhekzan',
          C: '3-metil-4-etilhekzan',
          D: '2-etil-3-metilpentan',
          E: '3,4-dimetilheptan',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: '12.3.1 — Eşit uzaklıktaki dallanmalarda alfabetik öncelik kuralıyla IUPAC adı yazar.',
        explanation:
          'En uzun zincir 6 karbonludur (hekzan). Zincir soldan da sağdan da numaralandırılsa dallanmalar 3 ve 4 numaralı karbonlara denk gelir. Dallanma yerleri eşit olduğunda alfabetik önceliği olan etil grubu küçük numarayı (3) alır: 3-etil-4-metilhekzan.',
        commonTrap:
          'Dallanma numaraları her iki uçtan da (3, 4) eşit geldiğinde soldan numaralama alışkanlığıyla 4-etil-3-metilhekzan şıkkını işaretlemek.',
      },
      {
        id: 's12-u3-z-q2',
        stem: '1-bütin (CH₃−CH₂−C≡CH) ve 2-bütin (CH₃−C≡C−CH₃) bileşikleri için aşağıdaki ifadelerden hangisi yanlıştır?',
        options: {
          A: 'İki bileşiğin de kapalı formülü C₄H₆ olduğundan birbirinin konum izomeridir.',
          B: 'Her ikisi de bromlu suyun kırmızı-kahverengi rengini katılma tepkimesiyle giderir.',
          C: '1-bütin uç alkin olduğu için amonyaklı AgNO₃ (Tollens) çözeltisiyle beyaz çökelek oluşturur.',
          D: '2-bütin de alkin sınıfında yer aldığı için amonyaklı AgNO₃ çözeltisiyle beyaz çökelek oluşturur.',
          E: 'Her iki bileşikte de iki adet sp hibritleşmesi yapmış karbon atomu bulunur.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: '12.3.1 — Uç alkin ve iç alkinlerin kimyasal tepkime farklarını analiz eder.',
        explanation:
          'Amonyaklı AgNO₃ ile çökelek verme tepkimesi yalnızca sp hibritli üçlü bağ karbonuna doğrudan hidrojen bağlı olan uç alkinlere (R−C≡CH) özgüdür. İç alkin olan 2-bütinde üçlü bağ karbonlarında hidrojen olmadığından bu tepkime gerçekleşmez.',
        commonTrap:
          'Tüm alkinlerin Tollens çözeltisiyle çökelek verdiğini düşünmek; yalnızca uç alkinler yer değiştirme tepkimesi verir.',
      },
      {
        id: 's12-u3-z-q3',
        stem: 'Aşağıdaki alkenlerden hangilerinde cis-trans (geometrik) izomerliği görülür?',
        statements: [
          'I. 2-penten (CH₃−CH=CH−CH₂−CH₃)',
          'II. 2-metil-2-büten ((CH₃)₂C=CH−CH₃)',
          'III. 1,2-dikloroeten (ClHC=CHCl)',
        ],
        options: {
          A: 'Yalnız I',
          B: 'I ve II',
          C: 'I ve III',
          D: 'II ve III',
          E: 'I, II ve III',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: '12.3.1 — Alkenlerde geometrik (cis-trans) izomeri koşullarını değerlendirir.',
        explanation:
          'Cis-trans izomerisi için ikili bağdaki her iki karbona da birbirinden farklı iki grup bağlı olmalıdır. 2-penten ve 1,2-dikloroetende bu koşul sağlanır. 2-metil-2-bütende ise ikili bağın sol karbonuna iki özdeş −CH₃ grubu bağlı olduğundan cis-trans izomeri görülmez.',
        commonTrap:
          'Adında "2-büten" geçtiği için 2-metil-2-bütenin de 2-büten gibi cis-trans izomerisi gösterdiğini sanmak.',
      },
      {
        id: 's12-u3-z-q4',
        stem: 'Kapalı formülü C₄H₁₀O olan bir X monoalkolünün uygun yükseltgen maddelerle tepkime VERMEDİĞİ gözleniyor. Buna göre X bileşiğinin sistematik IUPAC adı aşağıdakilerden hangisidir?',
        options: {
          A: '1-bütanol',
          B: '2-bütanol',
          C: '2-metil-1-propanol',
          D: '2-metil-2-propanol',
          E: 'Dietil eter',
        },
        correctKey: 'D',
        difficulty: 'orta',
        kazanim: '12.3.2 — Primer, sekonder ve tersiyer alkollerin yükseltgenme davranışlarını ayırt eder.',
        explanation:
          'Primer alkoller (1-bütanol, 2-metil-1-propanol) aldehite, sekonder alkoller (2-bütanol) ketona yükseltgenir. Tersiyer alkollerde −OH bağlı karbonda H atomu bulunmadığından yükseltgenmezler; C₄H₁₀O formüllü tersiyer alkol 2-metil-2-propanoldür.',
        commonTrap:
          'Sekonder alkol olan 2-bütanolün de yükseltgenmediğini sanmak ya da 2-metil-1-propanolü tersiyer alkol zannetmek.',
      },
      {
        id: 's12-u3-z-q5',
        stem: 'Aynı karbon sayısına sahip propanal (CH₃CH₂CHO) ve propanon (CH₃COCH₃) bileşikleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        options: {
          A: 'Kapalı formülleri C₃H₆O olduğundan birbirinin fonksiyonel grup izomeridir.',
          B: 'Propanal Tollens ayıracıyla gümüş aynası oluştururken propanon tepkime vermez.',
          C: 'Propanal yükseltgendiğinde propanoik asit, indirgendiğinde 1-propanol elde edilir.',
          D: 'Propanon indirgendiğinde 2-propanol (sekonder alkol) elde edilir.',
          E: 'Propanon sıcak Fehling çözeltisiyle kolayca karboksilik aside yükseltgenir.',
        },
        correctKey: 'E',
        difficulty: 'tuzak',
        kazanim: '12.3.3 — Aldehit ve ketonların izomerliğini ve yükseltgenme-indirgenme tepkimelerini karşılaştırır.',
        explanation:
          'Aldehitler (propanal) Tollens ve Fehling ayıraçlarıyla karboksilik aside yükseltgenirken, ketonlar (propanon) karbonil karbonunda hidrojen atomu taşımadıkları için Tollens ve Fehling ile yükseltgenme tepkimesi vermezler.',
        commonTrap:
          'Hem aldehitlerin hem ketonların karbonil (C=O) grubu içermesi nedeniyle ketonların da Fehling çözeltisiyle yükseltgeneceğini sanmak.',
      },
    ],
  },

  // =========================================================================
  // 4. ÜNİTE: ENERJİ KAYNAKLARI VE BİLİMSEL GELİŞMELER — KOLAY
  // =========================================================================
  {
    slug: '12-sinif-enerji-kaynaklari-kolay',
    unitSlug: '12-sinif-enerji-kaynaklari',
    tier: 'kolay',
    trackId: '12-sinif',
    order: 4,
    unitTitle: '4. Ünite: Enerji Kaynakları ve Bilimsel Gelişmeler',
    title: 'Fosil Yakıtlar, Alternatif Enerji & Nanoteknoloji',
    subtitle: 'Temel düzey: kömür türleri, LPG, sera gazları, biyodizel ve nanometre ölçeği',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Enerji',
    questions: [
      {
        id: 's12-u4-k-q1',
        stem: 'Fosil yakıtlardan olan kömür türleri arasında karbon yüzdesi ve ısıl değeri en yüksek olanı aşağıdakilerden hangisidir?',
        options: {
          A: 'Turba',
          B: 'Linyit',
          C: 'Antrasit',
          D: 'Odun',
          E: 'Biyogaz',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.4.1 — Kömür türlerini karbon oranı ve enerji verimi açısından sıralar.',
        explanation:
          'Kömürleşme derecesi arttıkça nem düşer, karbon oranı ve ısıl değer artar (Turba < Linyit < Taş kömürü < Antrasit). En yüksek karbon oranı ve enerji verimi antrasittedir.',
      },
      {
        id: 's12-u4-k-q2',
        stem: 'Evlerde ve araçlarda yakıt olarak kullanılan LPG (Sıvılaştırılmış Petrol Gazı) temel olarak hangi iki hidrokarbonun karışımından oluşur?',
        options: {
          A: 'Metan ve etan',
          B: 'Propan ve bütan',
          C: 'Benzen ve toluen',
          D: 'Eten ve asetilen',
          E: 'Oktan ve dekan',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: '12.4.1 — Petrol ve doğal gaz türevi yakıtların bileşimini bilir.',
        explanation:
          'LPG (Sıvılaştırılmış Petrol Gazı) ham petrolün rafinasyonundan elde edilen propan (C₃H₈) ve bütan (C₄H₁₀) gazlarının basınç altında sıvılaştırılmış karışımıdır.',
      },
      {
        id: 's12-u4-k-q3',
        stem: 'Fosil yakıtların aşırı tüketimi sonucu atmosferde birikerek yerden yansıyan kızılötesi ışınları tutan ve küresel ısınmaya (sera etkisine) en büyük katkıyı yapan gaz aşağıdakilerden hangisidir?',
        options: {
          A: 'Azot (N₂)',
          B: 'Argon (Ar)',
          C: 'Karbon dioksit (CO₂)',
          D: 'Helyum (He)',
          E: 'Oksijen (O₂)',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.4.1 — Fosil yakıtların yol açtığı sera etkisini ve çevresel sonuçlarını açıklar.',
        explanation:
          'Fosil yakıtların yanmasıyla açığa çıkan CO₂, atmosferde ısıyı hapseden başlıca sera gazıdır ve küresel iklim değişikliğinin ana etkenlerinden biridir.',
      },
      {
        id: 's12-u4-k-q4',
        stem: 'Bitkisel yağların veya atık kızartma yağlarının metanol gibi bir alkolle tepkimesinden elde edilen, dizel motorlarda kullanılabilen yenilenebilir yakıt türü aşağıdakilerden hangisidir?',
        options: {
          A: 'Biyodizel',
          B: 'Antrasit',
          C: 'Kerojen',
          D: 'Asfalt',
          E: 'Taş kömürü',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: '12.4.2 — Biyokütle kaynaklı alternatif yakıtları tanır.',
        explanation:
          'Bitkisel ve hayvansal yağların baz katalizörlüğünde kısa zincirli alkollerle tepkimesi (transesterifikasyon) sonucu elde edilen yenilenebilir yakıta biyodizel denir.',
      },
      {
        id: 's12-u4-k-q5',
        stem: 'Nanoteknoloji alanında sıkça kullanılan "1 nanometre (nm)" uzunluk birimi metre cinsinden aşağıdakilerden hangisine eşittir?',
        options: {
          A: '10⁻³ m',
          B: '10⁻⁶ m',
          C: '10⁻⁹ m',
          D: '10⁻¹² m',
          E: '10⁻² m',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: '12.4.3 — Nanobilim ve nanoteknolojinin temel ölçek kavramlarını açıklar.',
        explanation:
          '1 nanometre metrenin milyarda biridir, yani 1 nm = 10⁻⁹ m’dir. Nanomalzemeler en az bir boyutu 1–100 nm aralığında olan yapılardır.',
      },
    ],
  },

  // =========================================================================
  // 4. ÜNİTE: ENERJİ KAYNAKLARI VE BİLİMSEL GELİŞMELER — ZOR
  // =========================================================================
  {
    slug: '12-sinif-enerji-kaynaklari-zor',
    unitSlug: '12-sinif-enerji-kaynaklari',
    tier: 'zor',
    trackId: '12-sinif',
    order: 4,
    unitTitle: '4. Ünite: Enerji Kaynakları ve Bilimsel Gelişmeler',
    title: 'Fosil Yakıtlar, Alternatif Enerji & Nanoteknoloji',
    subtitle: 'İleri düzey: damıtma kulesi gradyanı, H₂ enerji taşıyıcısı, fisyon-füzyon, nano yüzey-hacim oranı',
    format: 'konu-tarama',
    isMaarif: false,
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Enerji',
    questions: [
      {
        id: 's12-u4-z-q1',
        stem: 'Ham petrolün ayrımsal damıtma kulesinde bileşenlerine ayrılması sürecinde kulenin EN ÜST katından EN ALT katına doğru gidildikçe elde edilen fraksiyonların özelliklerindeki değişimle ilgili hangisi yanlıştır?',
        options: {
          A: 'Hidrokarbon moleküllerindeki karbon sayısı ve mol kütlesi artar.',
          B: 'Kaynama noktası ve viskozite (akmaya karşı direnç) artar.',
          C: 'Uçuculuk ve buhar basıncı azalır.',
          D: 'En üst katmandan asfalt (bitüm), en alt katmandan ise LPG gazı elde edilir.',
          E: 'Moleküller arası London etkileşim kuvvetleri artar.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: '12.4.1 — Ham petrolün damıtma kulesindeki fraksiyon dağılımını fiziksel özelliklerle ilişkilendirir.',
        explanation:
          'Damıtma kulesinde sıcaklık yukarı çıkıldıkça azalır. En küçük karbon sayılı, kaynama noktası en düşük ve en uçucu bileşenler (LPG, benzin) en üstten; en büyük mol kütleli ve kaynama noktası en yüksek kalıntı (asfalt/bitüm) ise en alttan alınır.',
        commonTrap:
          'Kulenin en altında sıcaklık en yüksek olduğu için gaz fazındaki en hafif ürünlerin de alttan çıktığını sanmak.',
      },
      {
        id: 's12-u4-z-q2',
        stem: 'Hidrojen (H₂) enerjisi ve yakıt pilleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        options: {
          A: 'Yakıt pillerinde kimyasal enerji doğrudan elektrik enerjisine dönüştürülür.',
          B: 'Hidrojen doğada serbest hâlde bol bulunmadığından su veya hidrokarbonlardan enerji harcanarak üretilen bir enerji taşıyıcısıdır.',
          C: 'Birim kütle başına verdiği enerji (enerji yoğunluğu) fosil yakıtlara göre oldukça yüksektir.',
          D: 'Hidrojen doğada yüksek rezervli madenlerden saf hâlde kazılarak çıkarıldığı için üretim maliyeti sıfırdır.',
          E: 'Yakıt pilinin anodunda H₂ yükseltgenirken katodunda O₂ indirgenir ve ürün olarak su oluşur.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: '12.4.2 — Hidrojen yakıt pillerinin çalışma ilkesini ve enerji taşıyıcısı niteliğini analiz eder.',
        explanation:
          'Hidrojen evrende en bol element olsa da Dünya’da serbest H₂ gazı rezervleri yoktur; su (H₂O) veya metan (CH₄) gibi bileşiklerin içinde bağlıdır. Bu yüzden elektroliz veya reformlama ile enerji harcanarak üretilen bir enerji taşıyıcısıdır.',
        commonTrap:
          'Hidrojenin evrende en bol element olmasından hareketle petrol veya kömür gibi yer altından doğrudan çıkarılan bir birincil enerji kaynağı olduğunu düşünmek.',
      },
      {
        id: 's12-u4-z-q3',
        stem: 'Nükleer fisyon ve nükleer füzyon tepkimeleri karşılaştırıldığında aşağıdakilerden hangisi yanlıştır?',
        options: {
          A: 'Fisyonda ağır bir atom çekirdeği nötron çarpmasıyla daha hafif çekirdeklere bölünür.',
          B: 'Füzyonda hafif atom çekirdekleri çok yüksek sıcaklıkta birleşerek daha ağır çekirdek oluşturur.',
          C: 'Güneş ve yıldızlardaki enerji üretimi temel olarak nükleer füzyon tepkimelerine dayanır.',
          D: 'Günümüz ticari nükleer santralleri düşük sıcaklıkta kolayca gerçekleşen füzyon tepkimesiyle elektrik üretir.',
          E: 'Her iki tepkimede de kütle-enerji denkliği (E = mc²) gereği çok büyük miktarda enerji açığa çıkar.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: '12.4.2 — Fisyon ve füzyon tepkimelerinin çalışma koşullarını ve kullanım alanlarını ayırt eder.',
        explanation:
          'Günümüz ticari nükleer santrallerinin tamamı U-235 gibi ağır çekirdeklerin parçalandığı fisyon tepkimesini kullanır. Füzyon çok yüksek sıcaklık ve basınç (milyonlarca derece) gerektirdiğinden henüz ticari santrallerde yaygınlaşmamıştır.',
        commonTrap:
          'Fisyon ile füzyon terimlerini karıştırıp nükleer santrallerin füzyonla çalıştığını ya da füzyonun düşük sıcaklıkta kolayca yapılabildiğini sanmak.',
      },
      {
        id: 's12-u4-z-q4',
        stem: 'Bir kenarı 1 mikrometre (10⁻⁶ m) olan altın (Au) küp, nanometre boyutunda bir kenarı 10 nm (10⁻⁸ m) olan özdeş küçük küplere bölünüyor. Oluşan yeni sistemle ilgili aşağıdakilerden hangileri doğrudur?',
        statements: [
          'I. Toplam kütle ve toplam hacim değişmez.',
          'II. Toplam yüzey alanı 100 katına çıkar.',
          'III. Yüzey alanı/hacim oranının büyümesi kimyasal tepkimelerde katalitik etkinliği artırır.',
        ],
        options: {
          A: 'Yalnız I',
          B: 'I ve II',
          C: 'II ve III',
          D: 'I ve III',
          E: 'I, II ve III',
        },
        correctKey: 'E',
        difficulty: 'tuzak',
        kazanim: '12.4.3 — Nanoboyuta inildikçe yüzey alanı/hacim oranındaki artışı ve özellik değişimini hesaplar.',
        explanation:
          'Kenar uzunluğu k = 10⁻⁶ / 10⁻⁸ = 100 kat küçüldüğünde küp 100³ = 10⁶ parçaya bölünür; toplam hacim ve kütle sabit kalır (I doğru). Her küçük küpün yüzey alanı 100² = 10⁴ kat küçüldüğünden toplam yüzey alanı 10⁶ / 10⁴ = 100 katına çıkar (II doğru). Artan yüzey alanı tepkenlerle temas eden aktif merkez sayısını çoğalttığı için katalitik aktiviteyi artırır (III doğru).',
        commonTrap:
          'Küp 100³ = 10⁶ parçaya ayrıldığı için toplam yüzey alanının da 10⁶ kat arttığını sanmak (alanın kare ile orantılı küçüldüğünü unutmak).',
      },
      {
        id: 's12-u4-z-q5',
        stem: 'Enerji kaynakları, karbon ayak izi ve sürdürülebilirlik ilkeleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        options: {
          A: 'Karbon ayak izi, insan faaliyetleri sonucu doğrudan veya dolaylı oluşan toplam sera gazı emisyonunun CO₂ eşdeğeri cinsinden ölçüsüdür.',
          B: 'Doğal gaz (CH₄) yakıldığında kömüre göre daha az CO₂ ve partikül madde salar; ancak yine de yenilenemez bir fosil yakıttır.',
          C: 'Güneş ve rüzgâr enerjisi hava koşullarına bağlı kesintili kaynaklar olduğundan enerji depolama sistemleri (bataryalar, yeşil hidrojen) önem kazanır.',
          D: 'Biyokütle kaynaklı yakıtların yanması sırasında hiç CO₂ gazı oluşmadığı için atmosferde karbon döngüsüne katılmazlar.',
          E: 'Yeşil kimya ilkeleri, tepkimelerde atık oluşumunu en aza indirmeyi ve yenilenebilir hammaddeler kullanmayı hedefler.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: '12.4.2 — Karbon ayak izi ve biyoyakıtların karbon döngüsündeki yerini eleştirel biçimde değerlendirir.',
        explanation:
          'Biyokütle (biyoetanol, biyodizel, odun) organik bileşikler içerdiğinden yakıldığında CO₂ açığa çıkarır. Ancak bu karbon, bitkilerin yakın zamanda fotosentezle atmosferden soğurduğu karbondan geldiği için fosil yakıtlardan farklı olarak net döngüde "karbon-nötr" kabul edilir.',
        commonTrap:
          'Biyoyakıtların "karbon-nötr" olarak adlandırılmasını, yanma ürünlerinde hiç CO₂ gazı çıkmadığı şeklinde yorumlamak.',
      },
    ],
  },
]
