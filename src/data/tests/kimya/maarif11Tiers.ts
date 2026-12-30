import type { QuizSet } from '../types'

export const MAARIF_11_EXTRA_TIERS: QuizSet[] = [
  // =========================================================================
  // 1. TEMA: ENERJİ (KOLAY & ZOR)
  // =========================================================================
  {
    slug: '11-sinif-enerji-kolay',
    unitSlug: '11-sinif-enerji',
    tier: 'kolay',
    trackId: '11-sinif',
    order: 1,
    unitTitle: '1. Tema: Enerji',
    title: 'Tepkimelerde Entalpi, Bağ Enerjisi & Hess Yasası',
    subtitle: 'Temel seviye endotermik-ekzotermik olaylar, molar entalpi ve Hess temelleri',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Etkileşim',
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Termokimya',
    questions: [
      {
        id: 'm11-t1-k-q1',
        stem: 'Aşağıdaki fiziksel veya kimyasal dönüşümlerden hangisi EKZOTERMİK (ısı veren) bir olaydır?',
        options: {
          A: 'Kuru buzun (CO₂(k)) doğrudan gaz hâle geçmesi (süblimleşme)',
          B: 'Sıvı suyun buharlaşması',
          C: 'CaCO₃(k) bileşiğinin ısıtılarak CaO(k) ve CO₂(g)’ye ayrışması',
          D: 'Su buharının (H₂O(g)) kırağılaşarak katı buz kristallerine dönüşmesi',
          E: 'Azot molekülündeki (N≡N) üçlü kovalent bağın kırılması',
        },
        correctKey: 'D',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.1.1 — Endotermik ve ekzotermik fiziksel/kimyasal değişimleri ayırt eder.',
        explanation:
          'Kırağılaşma gaz hâlden katı hâle geçiş sürecidir; tanecikler arası etkileşimler oluştuğu için dışarıya ısı verilir (ekzotermik). Süblimleşme, buharlaşma, termal ayrışma ve bağ kırılması ise ısı alan (endotermik) olaylardır.',
      },
      {
        id: 'm11-t1-k-q2',
        contextTitle: 'Propanın Yanma Entalpisi',
        contextText: 'C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(s)   ΔH = −2220 kJ',
        stem: 'Yukarıdaki tepkimeye göre 0,5 mol C₃H₈ gazı yeterli O₂ ile tamamen yakıldığında açığa çıkan ısı kaç kJ olur?',
        options: {
          A: '444 kJ',
          B: '555 kJ',
          C: '1110 kJ',
          D: '2220 kJ',
          E: '4440 kJ',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.1.1 — Tepkime entalpisi ile tepkimeye giren madde miktarı arasındaki ilişkiyi kurar.',
        explanation:
          'Denklem katsayısına göre 1 mol C₃H₈ yakıldığında 2220 kJ ısı açığa çıkar. 0,5 mol C₃H₈ yakıldığında açığa çıkan ısı = 0,5 × 2220 = 1110 kJ olur.',
      },
      {
        id: 'm11-t1-k-q3',
        stem: '2SO₂(g) + O₂(g) → 2SO₃(g) tepkimesinin entalpi değişimi ΔH = −198 kJ’dir.\nBuna göre aynı koşullarda SO₃(g) → SO₂(g) + 1/2 O₂(g) tepkimesinin ΔH değeri kaç kJ olur?',
        options: {
          A: '−198 kJ',
          B: '−99 kJ',
          C: '+99 kJ',
          D: '+198 kJ',
          E: '+396 kJ',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.1.2 — Tepkime denkleminin ters çevrilmesi ve katsayılarla çarpılmasının ΔH’a etkisini hesaplar.',
        explanation:
          'Verilen tepkime ters çevrildiğinde ΔH’ın işareti değişir (+198 kJ). İstenen denklem ayrıca 1/2 ile çarpıldığı için entalpi değeri de 2’ye bölünür: ΔH = +198 / 2 = +99 kJ bulunur.',
      },
      {
        id: 'm11-t1-k-q4',
        stem: 'Standart koşullarda (25 °C, 1 atm) aşağıdaki tepkimelerden hangisinin entalpi değişimi, oluşan ürünün standart molar oluşum entalpisine (ΔH°f) doğrudan eşittir?',
        options: {
          A: '2H₂(g) + O₂(g) → 2H₂O(s)',
          B: 'CO(g) + 1/2 O₂(g) → CO₂(g)',
          C: 'C(grafit) + O₂(g) → CO₂(g)',
          D: 'C(elmas) + O₂(g) → CO₂(g)',
          E: 'H₂(g) + Cl₂(g) → 2HCl(g)',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.1.1 — Standart molar oluşum entalpisi şartlarını belirler.',
        explanation:
          'Standart molar oluşum entalpisi, elementlerin standart koşullardaki en kararlı hâllerinden 1 mol bileşik oluşumu sırasındaki entalpi değişimidir. A ve E’de 2 mol ürün oluşmuştur; B’de giren CO bir bileşiktir; D’de C(elmas) en kararlı allotrop değildir. Yalnızca C seçeneği tüm şartları sağlar.',
      },
      {
        id: 'm11-t1-k-q5',
        contextTitle: 'Potansiyel Enerji Verileri',
        contextText:
          'Tek basamakta gerçekleşen bir tepkimede:\n• Girenlerin toplam potansiyel enerjisi: 40 kJ\n• Aktifleşmiş kompleksin potansiyel enerjisi: 110 kJ\n• Ürünlerin toplam potansiyel enerjisi: 15 kJ',
        stem: 'Buna göre tepkimenin ileri aktifleşme enerjisi (Eai) ve tepkime entalpisi (ΔH) kaç kJ’dir?',
        options: {
          A: 'Eai = 70 kJ, ΔH = −25 kJ',
          B: 'Eai = 70 kJ, ΔH = +25 kJ',
          C: 'Eai = 95 kJ, ΔH = −25 kJ',
          D: 'Eai = 110 kJ, ΔH = −70 kJ',
          E: 'Eai = 95 kJ, ΔH = +25 kJ',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.1.1 — Potansiyel enerji değerlerinden ileri aktifleşme enerjisi ve tepkime entalpisini hesaplar.',
        explanation:
          'İleri aktifleşme enerjisi Eai = E(aktifleşmiş kompleks) − E(giren) = 110 − 40 = 70 kJ’dir. Tepkime entalpisi ise ΔH = E(ürün) − E(giren) = 15 − 40 = −25 kJ olarak bulunur.',
      },
    ],
  },
  {
    slug: '11-sinif-enerji-zor',
    unitSlug: '11-sinif-enerji',
    tier: 'zor',
    trackId: '11-sinif',
    order: 1,
    unitTitle: '1. Tema: Enerji',
    title: 'Tepkimelerde Entalpi, Bağ Enerjisi & Hess Yasası',
    subtitle: 'İleri düzey hâl değişimi, bilinmeyen bağ enerjisi, kalorimetre ve çok basamaklı Hess soruları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Etkileşim',
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Termokimya',
    questions: [
      {
        id: 'm11-t1-z-q1',
        contextTitle: 'Fiziksel Hâl ve Oluşum Entalpisi',
        contextText:
          'Standart koşullarda gerçekleşen iki süreç:\n• H₂(g) + 1/2 O₂(g) → H₂O(s)    ΔH₁ = −286 kJ\n• H₂O(s) → H₂O(g)    ΔH₂ = +44 kJ',
        stem: 'Yukarıdaki verilere göre 72 gram H₂O(g) (su buharı) elementlerinden oluşurken gerçekleşen entalpi değişimi kaç kJ olur? (H: 1 g/mol, O: 16 g/mol)',
        options: {
          A: '−1320 kJ',
          B: '−1144 kJ',
          C: '−968 kJ',
          D: '−242 kJ',
          E: '+968 kJ',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.1.2 — Fiziksel hâl değişimlerini dikkate alarak Hess Yasası ile entalpi hesaplar.',
        explanation:
          '1) M(H₂O) = 2×1 + 16 = 18 g/mol olduğundan n = 72 / 18 = 4 mol H₂O(g) oluşur.\n2) İki denklem toplandığında 1 mol H₂O(g) oluşumu için ΔH = ΔH₁ + ΔH₂ = −286 + 44 = −242 kJ/mol bulunur.\n3) 4 mol H₂O(g) için ΔH = 4 × (−242) = −968 kJ olur.',
        commonTrap:
          'Soruda istenen maddenin gaz hâlde (H₂O(g)) olduğunu gözden kaçırıp doğrudan sıvı su değerini kullanmak (−1144 kJ) veya buharlaşma ısısını çıkarmak (−1320 kJ) yaygın hatadır.',
      },
      {
        id: 'm11-t1-z-q2',
        table: {
          headers: ['Kimyasal Bağ', 'Ortalama Bağ Enerjisi (kJ/mol)'],
          rows: [
            ['C − H', '414'],
            ['C − C', '347'],
            ['H − H', '436'],
          ],
        },
        stem: 'Etenin hidrojenlenmesi tepkimesi olan C₂H₄(g) + H₂(g) → C₂H₆(g) için ΔH = −125 kJ/mol’dür.\nTablodaki ortalama bağ enerjilerine göre etendeki C=C çift bağının bağ enerjisi kaç kJ/mol’dür?',
        options: {
          A: '364 kJ/mol',
          B: '489 kJ/mol',
          C: '614 kJ/mol',
          D: '739 kJ/mol',
          E: '864 kJ/mol',
        },
        correctKey: 'C',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.1.2 — Tepkime entalpisinden yararlanarak bilinmeyen bir bağın enerjisini hesaplar.',
        explanation:
          '1) Girenlerde 1 adet C=C, 4 adet C−H ve 1 adet H−H bağı kırılır: Σ(kırılan) = E(C=C) + 4×414 + 436 = E(C=C) + 2092 kJ.\n2) Ürünlerde 1 adet C−C ve 6 adet C−H bağı oluşur: Σ(oluşan) = 347 + 6×414 = 347 + 2484 = 2831 kJ.\n3) ΔH = Σ(kırılan) − Σ(oluşan) ⇒ −125 = [E(C=C) + 2092] − 2831 = E(C=C) − 739 ⇒ E(C=C) = 739 − 125 = 614 kJ/mol bulunur.',
        commonTrap:
          'Bağ enerjilerinde "Ürün − Giren" formülünü uygulamak (864 kJ/mol) veya etan molekülündeki C−H bağ sayısını 4 ya da 5 almak sonucu değiştirir.',
      },
      {
        id: 'm11-t1-z-q3',
        contextTitle: 'Demir(III) Oksit İndirgenmesi',
        contextText:
          'Aynı koşullarda gerçekleşen üç tepkimenin entalpi değerleri şöyledir:\n1) 2Fe(k) + 3/2 O₂(g) → Fe₂O₃(k)    ΔH₁ = −824 kJ\n2) C(k) + O₂(g) → CO₂(g)    ΔH₂ = −394 kJ\n3) CO(g) + 1/2 O₂(g) → CO₂(g)    ΔH₃ = −283 kJ',
        stem: 'Buna göre 80 gram Fe₂O₃(k) katısının Fe₂O₃(k) + 3C(k) → 2Fe(k) + 3CO(g) denklemine göre tamamen indirgenmesi sırasındaki entalpi değişimi (ΔH) kaç kJ olur? (Fe: 56 g/mol, O: 16 g/mol)',
        options: {
          A: '−491 kJ',
          B: '−245,5 kJ',
          C: '+245,5 kJ',
          D: '+491 kJ',
          E: '+713 kJ',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.1.2 — Çok basamaklı Hess Yasası hesaplamasını stokiyometri ile birleştirir.',
        explanation:
          '1) Hedef tepkimeyi elde etmek için:\n   • 1. tepkime ters çevrilir: +824 kJ\n   • 2. tepkime 3 ile çarpılır: 3 × (−394) = −1182 kJ\n   • 3. tepkime ters çevrilip 3 ile çarpılır: 3 × (+283) = +849 kJ\n2) 1 mol Fe₂O₃ için ΔH_net = 824 − 1182 + 849 = +491 kJ.\n3) M(Fe₂O₃) = 2×56 + 3×16 = 160 g/mol olduğundan 80 g = 0,5 moldür.\n4) 0,5 mol için ΔH = 0,5 × (+491) = +245,5 kJ bulunur.',
        commonTrap:
          '1 mol Fe₂O₃ değerini (+491 kJ) bulup 80 gramın 0,5 mol olduğunu unutmak veya 2. ve 3. tepkimeleri 3 ile çarpmadan doğrudan toplamak (+713 kJ) en sık düşülen tuzaktır.',
      },
      {
        id: 'm11-t1-z-q4',
        stem: 'Isıca yalıtılmış bir kalorimetre kabındaki 200 g suyun sıcaklığı 25 °C iken suya 0,1 mol NaOH katısı atılıp tamamen çözündüğünde çözeltinin sıcaklığı 30 °C’ye yükseliyor.\nÇözeltinin öz ısısı suyun öz ısısına eşit (c = 4,2 J/g·°C) ve toplam çözelti kütlesi 200 g kabul edildiğine göre NaOH’ın molar çözünme entalpisi (ΔH_çöz) kaç kJ/mol’dür?',
        options: {
          A: '−4200 kJ/mol',
          B: '−42 kJ/mol',
          C: '−4,2 kJ/mol',
          D: '+4,2 kJ/mol',
          E: '+42 kJ/mol',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.1.1 — Kalorimetre verilerinden molar çözünme entalpisini işaretine dikkat ederek hesaplar.',
        explanation:
          '1) Çözeltinin aldığı ısı: Q = m · c · ΔT = 200 × 4,2 × (30 − 25) = 4200 J = 4,2 kJ.\n2) Ortamın sıcaklığı arttığı için çözünme olayı ekzotermiktir; yani 0,1 mol NaOH çözünürken 4,2 kJ ısı açığa çıkmıştır (ΔH = −4,2 kJ).\n3) 1 mol için molar çözünme entalpisi: ΔH_çöz = −4,2 / 0,1 = −42 kJ/mol olur.',
        commonTrap:
          'Q = m·c·ΔT sonucunu pozitif bulup ΔH işaretini eksiye çevirmemek (+42), J değerini kJ’ye çevirmemek (−4200) ya da 0,1 mole bölmeyi unutmak (−4,2) tuzakları oluşturur.',
      },
      {
        id: 'm11-t1-z-q5',
        stem: 'Standart koşullarda CS₂(s), CO₂(g) ve SO₂(g) bileşiklerinin molar oluşum entalpileri sırasıyla +89 kJ/mol, −393 kJ/mol ve −297 kJ/mol’dür.\nBuna göre CS₂(s) + 3O₂(g) → CO₂(g) + 2SO₂(g) tepkimesiyle 15,2 gram CS₂(s) yakıldığında açığa çıkan ısı kaç kJ olur? (C: 12 g/mol, S: 32 g/mol)',
        options: {
          A: '155,8 kJ',
          B: '179,6 kJ',
          C: '215,2 kJ',
          D: '538,0 kJ',
          E: '1076,0 kJ',
        },
        correctKey: 'C',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.1.2 — Standart oluşum entalpileriyle tepkime ısısı ve kütle ilişkisi kurar.',
        explanation:
          '1) ΔH° = [ΔH°f(CO₂) + 2·ΔH°f(SO₂)] − [ΔH°f(CS₂) + 3·0] = [−393 + 2×(−297)] − (+89) = −987 − 89 = −1076 kJ/mol.\n2) M(CS₂) = 12 + 2×32 = 76 g/mol ⇒ n = 15,2 / 76 = 0,2 mol.\n3) Açığa çıkan ısı = 0,2 × 1076 = 215,2 kJ olur.',
        commonTrap:
          'CS₂ bileşiğinin oluşum entalpisinin pozitif (+89) olduğunu ihmal edip −987 + 89 = −898 kJ almak (179,6 kJ) veya SO₂ katsayısı olan 2 ile çarpmayı unutmak (155,8 kJ) sık yapılan hatalardır.',
      },
    ],
  },

  // =========================================================================
  // 2. TEMA: KİMYASAL TEPKİMELERDE HIZ (KOLAY & ZOR)
  // =========================================================================
  {
    slug: '11-sinif-tepkimelerde-hiz-kolay',
    unitSlug: '11-sinif-tepkimelerde-hiz',
    tier: 'kolay',
    trackId: '11-sinif',
    order: 2,
    unitTitle: '2. Tema: Kimyasal Tepkimelerde Hız',
    title: 'Çarpışma Teorisi, Hız Denklemi & Katalizör',
    subtitle: 'Temel seviye ortalama hız, hız etkenleri ve hız bağıntısı kavramları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Etkileşim',
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'Hız & Denge Simülatörü',
    questions: [
      {
        id: 'm11-t2-k-q1',
        stem: 'N₂(g) + 3H₂(g) → 2NH₃(g) tepkimesinde H₂ gazının ortalama harcanma hızı 0,6 mol/(L·s) olarak ölçülmüştür.\nBuna göre aynı zaman aralığında NH₃ gazının ortalama oluşma hızı kaç mol/(L·s)’dir?',
        options: {
          A: '0,2 mol/(L·s)',
          B: '0,3 mol/(L·s)',
          C: '0,4 mol/(L·s)',
          D: '0,9 mol/(L·s)',
          E: '1,2 mol/(L·s)',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.2.1 — Tepkimeye giren ve oluşan maddelerin ortalama hızlarını katsayılarla ilişkilendirir.',
        explanation:
          'Hızlar katsayılarla orantılıdır: r(H₂)/3 = r(NH₃)/2 ⇒ 0,6/3 = r(NH₃)/2 ⇒ r(NH₃) = 0,2 × 2 = 0,4 mol/(L·s) bulunur.',
      },
      {
        id: 'm11-t2-k-q2',
        stem: 'Zn(k) + 2HCl(suda) → ZnCl₂(suda) + H₂(g) tepkimesinde H₂ gazının çıkış hızını artırmak için aşağıdakilerden hangisi tek başına YAPILMAMALIDIR?',
        options: {
          A: 'Çinko metalini küçük parçalar veya toz hâline getirmek',
          B: 'HCl sulu çözeltisinin başlangıç derişimini artırmak',
          C: 'Tepkime kabının sıcaklığını yükseltmek',
          D: 'Sisteme uygun bir pozitif katalizör eklemek',
          E: 'Sabit sıcaklıkta çözeltiye saf su ilave etmek',
        },
        correctKey: 'E',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.2.2 — Temas yüzeyi, derişim, sıcaklık ve katalizörün tepkime hızına etkisini açıklar.',
        explanation:
          'Çözeltiye saf su eklenmesi HCl derişimini seyrelteceği için birim hacimdeki etkin çarpışma sayısını azaltır ve tepkime hızını düşürür. Diğer tüm seçenekler hızı artırır.',
      },
      {
        id: 'm11-t2-k-q3',
        stem: 'Tek basamakta gerçekleşen 2NO(g) + O₂(g) → 2NO₂(g) tepkimesinin hız denklemi ve toplam derecesi (mertebesi) aşağıdakilerden hangisidir?',
        options: {
          A: 'r = k[NO]²[O₂], 3. derece',
          B: 'r = k[NO][O₂], 2. derece',
          C: 'r = k[NO]²[O₂]², 4. derece',
          D: 'r = k[NO₂]², 2. derece',
          E: 'r = k[NO]², 2. derece',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.2.2 — Tek basamaklı tepkimelerde hız bağıntısını ve tepkime derecesini yazar.',
        explanation:
          'Tek basamaklı tepkimelerde hız bağıntısı giren gazların derişimlerinin katsayıları üs alınarak yazılır: r = k[NO]²[O₂]. Üslerin toplamı 2 + 1 = 3 olduğundan tepkime 3. derecedendir.',
      },
      {
        id: 'm11-t2-k-q4',
        stem: 'Sabit hacimli 2 litrelik bir kapta gerçekleşen tepkimede X gazının mol sayısı 20 saniyede 1,2 molden 0,4 mole düşmektedir.\nBuna göre X gazının bu aralıktaki ortalama harcanma hızı kaç mol/(L·s)’dir?',
        options: {
          A: '0,01 mol/(L·s)',
          B: '0,02 mol/(L·s)',
          C: '0,04 mol/(L·s)',
          D: '0,08 mol/(L·s)',
          E: '0,40 mol/(L·s)',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.2.1 — Derişim ve zaman verilerinden ortalama tepkime hızını hesaplar.',
        explanation:
          'Harcanan mol = 1,2 − 0,4 = 0,8 mol. Derişim değişimi Δ[X] = 0,8 mol / 2 L = 0,4 mol/L. Ortalama hız r = Δ[X] / Δt = 0,4 / 20 = 0,02 mol/(L·s) olur.',
      },
      {
        id: 'm11-t2-k-q5',
        stem: 'Bir kimyasal tepkimede yalnızca sıcaklık artırıldığında eşik enerjisi (Ea) ve eşik enerjisini aşan tanecik sayısı nasıl değişir?',
        options: {
          A: 'Eşik enerjisi azalır, eşik enerjisini aşan tanecik sayısı artar.',
          B: 'Eşik enerjisi değişmez, eşik enerjisini aşan tanecik sayısı artar.',
          C: 'Eşik enerjisi artar, eşik enerjisini aşan tanecik sayısı değişmez.',
          D: 'Hem eşik enerjisi hem de eşik enerjisini aşan tanecik sayısı azalır.',
          E: 'Eşik enerjisi değişmez, hız sabiti (k) küçülür.',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.2.2 — Sıcaklığın tanecik kinetik enerji dağılımı ve eşik enerjisi üzerindeki etkisini yorumlar.',
        explanation:
          'Sıcaklık eşik enerjisi (Ea) değerini değiştirmez (Ea yalnızca katalizörle düşürülür). Ancak sıcaklık arttığında taneciklerin ortalama kinetik enerjisi arttığı için Ea’yı aşan tanecik oranı ve hız sabiti k artar.',
      },
    ],
  },
  {
    slug: '11-sinif-tepkimelerde-hiz-zor',
    unitSlug: '11-sinif-tepkimelerde-hiz',
    tier: 'zor',
    trackId: '11-sinif',
    order: 2,
    unitTitle: '2. Tema: Kimyasal Tepkimelerde Hız',
    title: 'Çarpışma Teorisi, Hız Denklemi & Katalizör',
    subtitle: 'İleri düzey deneysel hız tablosu, mekanizma basamakları ve pistonlu kapta hacim etkisi',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Etkileşim',
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'Hız & Denge Simülatörü',
    questions: [
      {
        id: 'm11-t2-z-q1',
        table: {
          headers: ['Deney', '[X] (mol/L)', '[Y] (mol/L)', '[Z] (mol/L)', 'Başlangıç Hızı (mol/L·s)'],
          rows: [
            ['1', '0,1', '0,1', '0,1', '2×10⁻⁴'],
            ['2', '0,2', '0,1', '0,1', '4×10⁻⁴'],
            ['3', '0,2', '0,2', '0,1', '1,6×10⁻³'],
            ['4', '0,1', '0,2', '0,3', '8×10⁻⁴'],
          ],
        },
        stem: 'Sabit sıcaklıkta X, Y ve Z maddeleri arasında gerçekleşen tepkimenin deney verileri tabloda verilmiştir.\nBuna göre hız sabiti (k) değeri ve birimi aşağıdakilerden hangisidir?',
        options: {
          A: '0,2  L·mol⁻¹·s⁻¹',
          B: '0,2  L²·mol⁻²·s⁻¹',
          C: '2,0  L²·mol⁻²·s⁻¹',
          D: '2,0  L³·mol⁻³·s⁻¹',
          E: '0,02  L·mol⁻¹·s⁻¹',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.2.2 — Çok değişkenli deneysel verilerden hız denklemini, k değerini ve birimini belirler.',
        explanation:
          '1) Deney 1 ve 2’de [Y], [Z] sabitken [X] 2 katına çıkınca hız 2 katına çıkar ⇒ X’e göre 1. derece.\n2) Deney 2 ve 3’te [X], [Z] sabitken [Y] 2 katına çıkınca hız 4 katına çıkar ⇒ Y’ye göre 2. derece.\n3) Deney 1 ve 4’te [X] sabit, [Y] 2 katına çıkarken (tek başına hızı 2² = 4 katına, yani 8×10⁻⁴’e çıkarır) [Z] 3 katına çıkmasına rağmen hız yine 8×10⁻⁴’tür ⇒ Z hız bağıntısında yer almaz (0. derece).\n4) r = k[X][Y]² için Deney 1’de: 2×10⁻⁴ = k(0,1)(0,1)² ⇒ k = 0,2. Toplam derece 3 olduğundan birim L²·mol⁻²·s⁻¹’dir.',
        commonTrap:
          'Deney 1 ve 4’ü karşılaştırırken [Y]’nin de 2 katına çıktığını görmeyip hızdaki 4 katlık artışı Z’ye bağlamak hem k değerini hem birimini bozar.',
      },
      {
        id: 'm11-t2-z-q2',
        contextTitle: 'Heterojen ve Mekanizmalı Tepkime',
        contextText:
          'İki basamaklı bir tepkimenin mekanizması şöyledir:\n1. Basamak: A(k) + 2B(g) → AB₂(g)    (Yavaş)\n2. Basamak: AB₂(g) + C(g) → AC(g) + B₂(g)    (Hızlı)',
        stem: 'Sabit sıcaklıkta bu tepkimenin gerçekleştiği kabın hacmi yarıya indirilirse tepkime hızı kaç katına çıkar?',
        options: {
          A: '2 katına',
          B: '4 katına',
          C: '6 katına',
          D: '8 katına',
          E: '16 katına',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.2.2 — Mekanizmalı ve heterojen tepkimelerde hız bağıntısını kurarak hacim değişimini yorumlar.',
        explanation:
          'Mekanizmalı tepkimelerde hız denklemi yavaş basamağa göre yazılır ve saf katılar bağıntıda yer almaz: r = k[B]². Kabın hacmi yarıya indirildiğinde B gazının derişimi 2 katına çıkar, A(k) derişimi değişmez ve C(g) hız denkleminde yoktur. Dolayısıyla hız 2² = 4 katına çıkar.',
        commonTrap:
          'Net tepkimedeki C(g) gazını da hız bağıntısına katarak 8 katına (2²×2) veya A(k) katısını katarak 16 katına çıkaracağını sanmak yaygın tuzaktır.',
      },
      {
        id: 'm11-t2-z-q3',
        stem: 'Tek basamakta gerçekleşen 2SO₂(g) + O₂(g) → 2SO₃(g) tepkimesi ideal sürtünmesiz hareketli pistonlu bir kapta sabit sıcaklıkta başlatılıyor.\nTepkime başlangıcında kaba sabit sıcaklıkta bir miktar tepkimeye girmeyen He(g) gazı eklenirse tepkime hızı (r) ve hız sabiti (k) nasıl değişir?',
        options: {
          A: 'r değişmez, k değişmez',
          B: 'r azalır, k azalır',
          C: 'r azalır, k değişmez',
          D: 'r artar, k değişmez',
          E: 'r azalır, k artar',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.2.2 — Sabit basınçlı sistemlerde inert gaz eklenmesinin derişim ve hıza etkisini analiz eder.',
        explanation:
          'İdeal pistonlu kapta toplam basınç sabittir. Kaba He(g) eklendiğinde piston yukarı çıkarak hacmi (V) artırır. SO₂ ve O₂ gazlarının mol sayıları değişmediği hâlde hacim arttığı için derişimleri ([SO₂] ve [O₂]) azalır; bu nedenle tepkime hızı r = k[SO₂]²[O₂] azalır. Sıcaklık ve katalizör sabit kaldığından hız sabiti k değişmez.',
        commonTrap:
          'Kabı sabit hacimli sanıp "He tepkimeye girmediği için hız değişmez" demek veya hız azaldığı için k’nin de azalacağını düşünmek.',
      },
      {
        id: 'm11-t2-z-q4',
        contextTitle: 'İki Basamaklı Enerji Profili',
        contextText:
          'İki basamaklı bir kimyasal tepkimenin potansiyel enerji değerleri şöyledir:\n• Girenler: 30 kJ\n• 1. aktifleşmiş kompleks: 105 kJ\n• Ara ürün: 50 kJ\n• 2. aktifleşmiş kompleks: 115 kJ\n• Ürünler: 10 kJ',
        stem: 'Bu verilere göre tepkimeyle ilgili aşağıdaki yargılardan hangisi YANLIŞTIR?',
        options: {
          A: '1. basamağın ileri aktifleşme enerjisi (Ea1) 75 kJ, 2. basamağınki (Ea2) 65 kJ’dir.',
          B: 'Net tepkime ekzotermiktir ve ΔH_net = −20 kJ’dir.',
          C: '1. basamağın geri aktifleşme enerjisi (Eag1) 55 kJ’dir.',
          D: '2. tepe noktası (115 kJ) 1. tepeden (105 kJ) yüksek olduğu için tepkimenin hızını 2. basamak belirler.',
          E: '1. basamak endotermik, 2. basamak ekzotermiktir.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.2.2 — Çok basamaklı potansiyel enerji diyagramında hız belirleyen basamağı Ea değerine göre saptar.',
        explanation:
          '• Ea1 = 105 − 30 = 75 kJ; Ea2 = 115 − 50 = 65 kJ’dir.\n• Hızı belirleyen yavaş basamak, mutlak tepe yüksekliği en büyük olan değil, ileri aktifleşme enerjisi (Ea) en büyük olan basamaktır. Ea1 (75 kJ) > Ea2 (65 kJ) olduğu için hızı 1. basamak belirler; D seçeneği yanlıştır.\n• ΔH_net = 10 − 30 = −20 kJ, Eag1 = 105 − 50 = 55 kJ’dir.',
        commonTrap:
          '2. tepe noktasının mutlak enerjisi (115 kJ) daha yüksek olduğu için 2. basamağın yavaş olduğunu sanmak; oysa Ea2, ara ürün enerjisinden (50 kJ) başlanarak hesaplanır.',
      },
      {
        id: 'm11-t2-z-q5',
        stem: 'Sabit sıcaklıkta tek basamakta gerçekleşen 2A(g) + B(g) → C(g) tepkimesi 1 litrelik kapta 0,4 mol A ve 0,2 mol B gazlarıyla başlatıldığında başlangıç hızı r₁ oluyor.\nAynı tepkime aynı sıcaklıkta 2 litrelik kapta 0,8 mol A ve 0,2 mol B gazlarıyla başlatıldığında başlangıç hızı r₂ olduğuna göre r₂ / r₁ oranı kaçtır?',
        options: {
          A: '0,25',
          B: '0,5',
          C: '1',
          D: '2',
          E: '4',
        },
        correctKey: 'B',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.2.2 — Farklı kap hacimlerinde molar derişim üzerinden başlangıç hız oranlarını hesaplar.',
        explanation:
          'Hız bağıntısı r = k[A]²[B]’dir.\n1. durum (V = 1 L): [A]₁ = 0,4 M, [B]₁ = 0,2 M ⇒ r₁ = k(0,4)²(0,2) = 0,032k.\n2. durum (V = 2 L): [A]₂ = 0,8/2 = 0,4 M, [B]₂ = 0,2/2 = 0,1 M ⇒ r₂ = k(0,4)²(0,1) = 0,016k.\nOran: r₂ / r₁ = 0,016k / 0,032k = 0,5 bulunur.',
        commonTrap:
          'Kap hacminin 2 litre olduğunu unutup doğrudan mol sayılarıyla işlem yaparak r₂ / r₁ = 4 bulmak en sık yapılan dikkatsizliktir.',
      },
    ],
  },

  // =========================================================================
  // 3. TEMA: DENGE (KOLAY & ZOR)
  // =========================================================================
  {
    slug: '11-sinif-denge-kolay',
    unitSlug: '11-sinif-denge',
    tier: 'kolay',
    trackId: '11-sinif',
    order: 3,
    unitTitle: '3. Tema: Denge',
    title: 'Kimyasal Denge, Kc–Kp & Le Chatelier İlkesi',
    subtitle: 'Temel seviye denge bağıntısı, Kc dönüşümü ve Le Chatelier yorumları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Çeşitlilik',
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'Denge & Le Chatelier Laboratuvarı',
    questions: [
      {
        id: 'm11-t3-k-q1',
        stem: 'CaCO₃(k) ⇌ CaO(k) + CO₂(g) heterojen denge tepkimesi için derişimler cinsinden denge sabiti (Kc) bağıntısı aşağıdakilerden hangisidir?',
        options: {
          A: 'Kc = [CO₂]',
          B: 'Kc = [CaO] · [CO₂] / [CaCO₃]',
          C: 'Kc = 1 / [CO₂]',
          D: 'Kc = [CO₂] / [CaCO₃]',
          E: 'Kc = [CaO] / [CaCO₃]',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.3.1 — Heterojen denge tepkimelerinde derişimler türünden denge bağıntısını yazar.',
        explanation:
          'Saf katıların ve saf sıvıların derişimleri sabit kabul edildiği için denge bağıntısına yazılmaz. Yalnızca gaz olan CO₂ yer alır: Kc = [CO₂].',
      },
      {
        id: 'm11-t3-k-q2',
        stem: 'Belirli bir sıcaklıkta N₂(g) + 3H₂(g) ⇌ 2NH₃(g) tepkimesinin denge sabiti Kc = 16’dır.\nAynı sıcaklıkta NH₃(g) ⇌ 1/2 N₂(g) + 3/2 H₂(g) tepkimesinin denge sabiti (Kc′) kaçtır?',
        options: {
          A: '1/16',
          B: '1/8',
          C: '1/4',
          D: '4',
          E: '8',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.3.1 — Tepkime denklemi ters çevrildiğinde ve katsayıyla çarpıldığında Kc’deki değişimi hesaplar.',
        explanation:
          'Verilen denklem ters çevrildiğinde Kc değeri 1/16 olur. Ardından denklem 1/2 ile çarpıldığı için yeni Kc üssü 1/2 alınır (karekök): Kc′ = √(1/16) = 1/4 bulunur.',
      },
      {
        id: 'm11-t3-k-q3',
        stem: 'Aynı sıcaklıkta aşağıdaki gaz fazı denge tepkimelerinden hangisinde kısmi basınçlar türünden denge sabiti (Kp) derişimler türünden denge sabitine (Kc) eşittir?',
        options: {
          A: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
          B: 'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)',
          C: 'H₂(g) + I₂(g) ⇌ 2HI(g)',
          D: '2SO₂(g) + O₂(g) ⇌ 2SO₃(g)',
          E: '2NO₂(g) ⇌ N₂O₄(g)',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.3.1 — Kp = Kc(RT)^Δn ilişkisinden Kp = Kc şartını belirler.',
        explanation:
          'Kp = Kc(RT)^Δn bağıntısında Kp = Kc olması için Δn = n_gaz(ürün) − n_gaz(giren) = 0 olmalıdır. H₂(g) + I₂(g) ⇌ 2HI(g) tepkimesinde Δn = 2 − (1 + 1) = 0 olduğu için Kp = Kc’dir.',
      },
      {
        id: 'm11-t3-k-q4',
        stem: 'CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g) denge sistemine sabit sıcaklıkta bir miktar CO₂(g) eklenirse sistem yeniden dengeye ulaştığında aşağıdakilerden hangisi gerçekleşir?',
        options: {
          A: 'Denge ürünler yönüne kayar.',
          B: 'Denge sabiti (Kc) sayısal olarak büyür.',
          C: 'H₂(g) gazının derişimi artar.',
          D: 'CO(g) ve H₂O(g) gazlarının derişimleri artar.',
          E: 'Sistemin sıcaklığı mutlaka düşer.',
        },
        correctKey: 'D',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.3.2 — Sabit sıcaklıkta madde eklenmesinin denge yönü ve derişimlere etkisini Le Chatelier ilkesiyle açıklar.',
        explanation:
          'Ürün tarafındaki CO₂ derişimi artırıldığında Le Chatelier ilkesine göre sistem bu artışı azaltmak için girenler yönüne kayar. Böylece H₂ derişimi azalırken CO ve H₂O derişimleri artar; sıcaklık sabit olduğu için Kc değişmez.',
      },
      {
        id: 'm11-t3-k-q5',
        stem: '2 litrelik sabit hacimli bir kapta t °C’de gerçekleşen H₂(g) + Br₂(g) ⇌ 2HBr(g) tepkimesi dengeye ulaştığında kapta 0,4 mol H₂, 0,4 mol Br₂ ve 1,6 mol HBr gazları bulunmaktadır.\nBu sıcaklıkta tepkimenin Kc değeri kaçtır?',
        options: {
          A: '4',
          B: '8',
          C: '16',
          D: '32',
          E: '64',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.3.1 — Denge anındaki mol sayıları ve kap hacminden Kc değerini hesaplar.',
        explanation:
          'Denge derişimleri: [H₂] = 0,4/2 = 0,2 M, [Br₂] = 0,4/2 = 0,2 M, [HBr] = 1,6/2 = 0,8 M. Kc = [HBr]² / ([H₂][Br₂]) = (0,8)² / (0,2 × 0,2) = 0,64 / 0,04 = 16 bulunur.',
      },
    ],
  },
  {
    slug: '11-sinif-denge-zor',
    unitSlug: '11-sinif-denge',
    tier: 'zor',
    trackId: '11-sinif',
    order: 3,
    unitTitle: '3. Tema: Denge',
    title: 'Kimyasal Denge, Kc–Kp & Le Chatelier İlkesi',
    subtitle: 'İleri düzey Kp–Kc heterojen denge, başlangıç-denge hesabı, Qc karşılaştırması ve Le Chatelier tuzakları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Çeşitlilik',
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'Denge & Le Chatelier Laboratuvarı',
    questions: [
      {
        id: 'm11-t3-z-q1',
        stem: '227 °C sıcaklıkta 4,1 litrelik sabit hacimli bir kapta C(k) + CO₂(g) ⇌ 2CO(g) tepkimesi dengeye ulaştığında kapta bir miktar C(k) katısı ile birlikte 0,4 mol CO₂(g) ve 0,8 mol CO(g) gazları bulunmaktadır.\nBuna göre bu sıcaklıkta tepkimenin kısmi basınçlar cinsinden denge sabiti Kp kaç atm’dir? (R = 0,082 L·atm/(mol·K))',
        options: {
          A: '0,39',
          B: '1,6',
          C: '4,0',
          D: '16,0',
          E: '32,0',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.3.1 — Heterojen dengede Δn değerini doğru belirleyerek Kp hesaplar.',
        explanation:
          '1) T = 227 + 273 = 500 K ⇒ RT = 0,082 × 500 = 41 L·atm/mol.\n2) Kısmi basınçlar: P(CO₂) = nRT/V = 0,4 × 41 / 4,1 = 4 atm; P(CO) = 0,8 × 41 / 4,1 = 8 atm.\n3) Kp = P(CO)² / P(CO₂) = 8² / 4 = 64 / 4 = 16 atm.\n(Alternatif olarak Kc = (0,8/4,1)² / (0,4/4,1) = 1,6/4,1 ve Δn = 2 − 1 = 1 olduğundan Kp = Kc(RT)¹ = (1,6/4,1)×41 = 16 atm bulunur.)',
        commonTrap:
          'Kp = Kc(RT)^Δn formülünde C(k) katısını da Δn hesabına katarak Δn = 2 − 2 = 0 sanmak (0,39) veya sıcaklığı Kelvin’e çevirmeyi unutmak sık düşülen tuzaklardır.',
      },
      {
        id: 'm11-t3-z-q2',
        stem: '1 litrelik sabit hacimli kaba t °C’de 2,5 mol PCl₅(g) gazı konularak PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) tepkimesi başlatılıyor. Sistem dengeye ulaştığında PCl₅ gazının %20’sinin ayrıştığı görülüyor.\nBu sıcaklıkta tepkimenin Kc değeri kaçtır?',
        options: {
          A: '0,100',
          B: '0,125',
          C: '0,250',
          D: '0,500',
          E: '1,250',
        },
        correctKey: 'B',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.3.1 — Başlangıç, değişim ve denge basamaklarını kullanarak yüzde ayrışma üzerinden Kc hesaplar.',
        explanation:
          '1) Ayrışan PCl₅ = 2,5 × (20/100) = 0,5 mol.\n2) Denge anında 1 litrelik kapta: [PCl₅] = 2,5 − 0,5 = 2,0 M; [PCl₃] = 0,5 M; [Cl₂] = 0,5 M.\n3) Kc = ([PCl₃][Cl₂]) / [PCl₅] = (0,5 × 0,5) / 2,0 = 0,25 / 2,0 = 0,125 bulunur.',
        commonTrap:
          'Ayrışan miktar olan 0,5 M’yi dengede kalan PCl₅ derişimi sanmak (0,5) veya başlangıçtaki 2,5 M’den çıkarmayı unutmak (0,100) yaygın hatalardır.',
      },
      {
        id: 'm11-t3-z-q3',
        contextTitle: 'Endotermik Gaz Dengesi',
        contextText: '2NO₂(g, kahverengi) + ısı ⇌ 2NO(g, renksiz) + O₂(g, renksiz)',
        stem: 'Sabit hacimli kapalı bir kapta dengede bulunan yukarıdaki sistemin sıcaklığı artırılıp yeniden denge kurulduğunda aşağıdakilerden hangisi YANLIŞTIR?',
        options: {
          A: 'Denge sabiti (Kc) sayısal olarak büyür.',
          B: 'Hem ileri (kᵢ) hem de geri (k_g) hız sabitleri artar.',
          C: 'Kaptaki toplam gaz mol sayısı artar.',
          D: 'Kaptaki gaz yoğunluğu (d = m/V) artar.',
          E: 'Kap içindeki kahverengi ton açılır.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.3.2 — Sıcaklık değişiminin denge sabitine, hız sabitlerine ve fiziksel niceliklere etkisini analiz eder.',
        explanation:
          'Endotermik tepkimede sıcaklık artırıldığında denge ürünlere kayar: Kc büyür, kᵢ ve k_g artar (kᵢ daha çok artar), toplam gaz mol sayısı 2’den 3’e doğru arttığı için artar ve kahverengi NO₂ azaldığı için renk açılır. Ancak kap kapalı ve sabit hacimli, tüm maddeler de gaz fazında olduğundan toplam gaz kütlesi ve hacmi değişmez; gaz yoğunluğu sabit kalır.',
        commonTrap:
          'Toplam gaz mol sayısı arttığı için gaz yoğunluğunun da artacağını düşünmek (kapalı kapta kütle korunur) sık düşülen bir kavram yanılgısıdır.',
      },
      {
        id: 'm11-t3-z-q4',
        stem: 'Sabit hacimli kapalı bir kapta dengede bulunan CO(g) + Cl₂(g) ⇌ COCl₂(g) sistemine sabit sıcaklıkta bir miktar CO(g) gazı ekleniyor.\nSistem yeniden dengeye ulaştığında ilk denge durumuna göre derişimler nasıl değişmiş olur?',
        options: {
          A: '[CO] ilk denge değerine eşitlenir, [Cl₂] azalır.',
          B: '[CO] ilk denge değerinden büyük olur, [Cl₂] azalır, [COCl₂] artar.',
          C: '[CO] ve [Cl₂] derişimleri ilk denge değerlerinden büyük olur.',
          D: 'Kc büyüdüğü için yalnızca [COCl₂] artar.',
          E: '[CO] ilk denge değerinin altına düşer, [COCl₂] azalır.',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.3.2 — Le Chatelier ilkesinin etkiyi kısmen azalttığını, tamamen yok etmediğini açıklar.',
        explanation:
          'Sabit hacimde CO eklenince [CO] aniden artar. Sistem bu artışı azaltmak için ürünlere kayar; Cl₂ harcanır, COCl₂ oluşur. Ancak Le Chatelier ilkesine göre etki hiçbir zaman tamamen sıfırlanamaz; yeni dengede [CO] ilk denge değerinden büyük kalır, [Cl₂] azalır ve [COCl₂] artar.',
        commonTrap:
          'Le Chatelier ilkesinin yapılan etkiyi tamamen eski hâline döndüreceğini sanarak [CO] derişiminin ilk denge değerine eşitleneceğini düşünmek.',
      },
      {
        id: 'm11-t3-z-q5',
        stem: '1 litrelik kapta t °C’de A(g) + B(g) ⇌ 2C(g) tepkimesinin denge sabiti Kc = 4’tür.\nKaba aynı sıcaklıkta 0,4 mol A, 0,4 mol B ve 1,6 mol C gazları konulursa sistem dengeye ulaştığında kapta kaç mol C gazı bulunur?',
        options: {
          A: '0,4 mol',
          B: '0,6 mol',
          C: '0,8 mol',
          D: '1,2 mol',
          E: '2,0 mol',
        },
        correctKey: 'D',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.3.1 — Tepkime kesri (Qc) ile Kc’yi karşılaştırarak denge bileşimini hesaplar.',
        explanation:
          '1) Başlangıçta Qc = (1,6)² / (0,4 × 0,4) = 2,56 / 0,16 = 16 > Kc (4) olduğundan sistem girenler yönüne kayar.\n2) x mol A ve x mol B oluşurken 2x mol C harcanır: [A] = 0,4 + x, [B] = 0,4 + x, [C] = 1,6 − 2x.\n3) (1,6 − 2x)² / (0,4 + x)² = 4 ⇒ Karekök alınırsa (1,6 − 2x) / (0,4 + x) = 2 ⇒ 1,6 − 2x = 0,8 + 2x ⇒ 4x = 0,8 ⇒ x = 0,2 mol.\n4) Dengede n(C) = 1,6 − 2(0,2) = 1,2 mol bulunur.',
        commonTrap:
          'Qc > Kc kontrolü yapmadan tepkimenin sağa ilerlediğini varsaymak veya karekök alırken C katsayısının 2 olduğunu unutarak −x almak yanlış sonuca götürür.',
      },
    ],
  },

  // =========================================================================
  // 4. TEMA: ASİT VE BAZ ÇÖZELTİLERİNDE DENGE (KOLAY & ZOR)
  // =========================================================================
  {
    slug: '11-sinif-asit-baz-dengesi-kolay',
    unitSlug: '11-sinif-asit-baz-dengesi',
    tier: 'kolay',
    trackId: '11-sinif',
    order: 4,
    unitTitle: '4. Tema: Asit ve Baz Çözeltilerinde Denge',
    title: 'pH–pOH, Zayıf Asit Dengesi (Ka), Tampon & Titrasyon',
    subtitle: 'Temel seviye pH-pOH dönüşümleri, seyreltme, eşlenik çiftler ve tam nötralleşme',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Çeşitlilik',
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'Titrasyon & pH Laboratuvarı',
    questions: [
      {
        id: 'm11-t4-k-q1',
        stem: '25 °C sıcaklıkta [OH⁻] iyon derişimi 1×10⁻⁴ M olan bir sulu çözeltinin pH değeri kaçtır? (Kw = 1×10⁻¹⁴)',
        options: {
          A: '2',
          B: '4',
          C: '7',
          D: '10',
          E: '12',
        },
        correctKey: 'D',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.4.1 — Suyun otoiyonizasyonunu kullanarak pH ve pOH değerlerini hesaplar.',
        explanation:
          'pOH = −log[OH⁻] = −log(1×10⁻⁴) = 4’tür. 25 °C’de pH + pOH = 14 olduğundan pH = 14 − 4 = 10 bulunur.',
      },
      {
        id: 'm11-t4-k-q2',
        stem: '25 °C sıcaklıkta pH değeri 2 olan 100 mL HCl sulu çözeltisine aynı sıcaklıkta saf su eklenerek toplam hacim 1000 mL’ye tamamlanıyor.\nOluşan yeni çözeltinin pH değeri kaç olur?',
        options: {
          A: '1',
          B: '2',
          C: '3',
          D: '4',
          E: '20',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.4.2 — Kuvvetli asit çözeltilerinin seyreltilmesiyle pH değişimini hesaplar.',
        explanation:
          'pH = 2 ise [H⁺]₁ = 10⁻² M’dir. M₁·V₁ = M₂·V₂ ⇒ 10⁻² × 100 = M₂ × 1000 ⇒ M₂ = 10⁻³ M olur. Dolayısıyla yeni pH = −log(10⁻³) = 3 bulunur.',
      },
      {
        id: 'm11-t4-k-q3',
        stem: 'Brønsted-Lowry asit-baz tanımına göre HSO₄⁻(suda) iyonunun konjuge (eşlenik) asidi ve konjuge (eşlenik) bazı aşağıdakilerden hangisinde doğru verilmiştir?',
        options: {
          A: 'Konjuge asidi: H₂SO₄,  Konjuge bazı: SO₄²⁻',
          B: 'Konjuge asidi: SO₄²⁻,  Konjuge bazı: H₂SO₄',
          C: 'Konjuge asidi: H₂SO₃,  Konjuge bazı: SO₃²⁻',
          D: 'Konjuge asidi: H₃O⁺,  Konjuge bazı: OH⁻',
          E: 'Konjuge asidi: H₂SO₄,  Konjuge bazı: HSO₃⁻',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.4.1 — Brønsted-Lowry tanımına göre amfoter türlerin konjuge asit ve bazını belirler.',
        explanation:
          'Bir tanecik H⁺ (proton) aldığında konjuge asidine (HSO₄⁻ + H⁺ → H₂SO₄), H⁺ verdiğinde ise konjuge bazına (HSO₄⁻ − H⁺ → SO₄²⁻) dönüşür.',
      },
      {
        id: 'm11-t4-k-q4',
        stem: '25 °C sıcaklıkta zayıf HF asidinin iyonlaşma sabiti Ka = 5×10⁻⁴ olduğuna göre eşlenik bazı olan F⁻ iyonunun bazlık sabiti (Kb) kaçtır? (Kw = 1×10⁻¹⁴)',
        options: {
          A: '2×10⁻¹¹',
          B: '5×10⁻¹¹',
          C: '2×10⁻¹⁰',
          D: '5×10⁻¹⁰',
          E: '2×10¹⁰',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.4.2 — Konjuge asit-baz çiftleri için Ka·Kb = Kw ilişkisini uygular.',
        explanation:
          'Eşlenik asit-baz çiftleri için Ka · Kb = Kw’dir. Kb = Kw / Ka = 1×10⁻¹⁴ / (5×10⁻⁴) = 0,2×10⁻¹⁰ = 2×10⁻¹¹ bulunur.',
      },
      {
        id: 'm11-t4-k-q5',
        stem: '25 °C sıcaklıkta 0,2 M 200 mL HNO₃ çözeltisini tamamen nötralleştirmek için 0,1 M KOH çözeltisinden kaç mL gerekir?',
        options: {
          A: '100 mL',
          B: '200 mL',
          C: '300 mL',
          D: '400 mL',
          E: '800 mL',
        },
        correctKey: 'D',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.4.3 — Kuvvetli asit ve bazların tam nötralleşme hacmini hesaplar.',
        explanation:
          'Tam nötralleşmede n(H⁺) = n(OH⁻) olmalıdır. 0,2 M × 200 mL × 1 = 0,1 M × V_baz × 1 ⇒ V_baz = 40 / 0,1 = 400 mL bulunur.',
      },
    ],
  },
  {
    slug: '11-sinif-asit-baz-dengesi-zor',
    unitSlug: '11-sinif-asit-baz-dengesi',
    tier: 'zor',
    trackId: '11-sinif',
    order: 4,
    unitTitle: '4. Tema: Asit ve Baz Çözeltilerinde Denge',
    title: 'pH–pOH, Zayıf Asit Dengesi (Ka), Tampon & Titrasyon',
    subtitle: 'İleri düzey zayıf asit iyonlaşma yüzdesi, tesir değerlikli artanlı nötralleşme, tampon ve hidroliz',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Çeşitlilik',
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'Titrasyon & pH Laboratuvarı',
    questions: [
      {
        id: 'm11-t4-z-q1',
        stem: '25 °C sıcaklıkta 0,04 M CH₃COOH sulu çözeltisinin pH değeri 3 olarak ölçülüyor.\nBuna göre CH₃COOH asidinin bu çözeltideki iyonlaşma yüzdesi (%) ve asitlik sabiti (Ka) aşağıdakilerden hangisidir? (İyonlaşan miktar başlangıç derişimi yanında ihmal edilebilir.)',
        options: {
          A: '%0,25 ve Ka = 2,5×10⁻⁵',
          B: '%2,5 ve Ka = 2,5×10⁻⁵',
          C: '%2,5 ve Ka = 2,5×10⁻²',
          D: '%5,0 ve Ka = 5,0×10⁻⁵',
          E: '%0,025 ve Ka = 4,0×10⁻⁶',
        },
        correctKey: 'B',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.4.2 — Zayıf asit çözeltisinde pH verisinden iyonlaşma yüzdesi ve Ka değerini hesaplar.',
        explanation:
          '1) pH = 3 ⇒ [H⁺] = [CH₃COO⁻] = 10⁻³ M.\n2) İyonlaşma yüzdesi = ([H⁺] / C_başlangıç) × 100 = (10⁻³ / 0,04) × 100 = 0,1 / 0,04 = %2,5.\n3) Ka = [H⁺][CH₃COO⁻] / [CH₃COOH] = (10⁻³ × 10⁻³) / 0,04 = 10⁻⁶ / (4×10⁻²) = 2,5×10⁻⁵ bulunur.',
        commonTrap:
          'Yüzde hesabında 100 ile çarpmayı unutmak (%0,025) ya da Ka formülünde [H⁺] derişiminin karesini almayı atlamak (2,5×10⁻²) sık düşülen hatalardır.',
      },
      {
        id: 'm11-t4-z-q2',
        stem: '25 °C sıcaklıkta 0,06 M 250 mL H₂SO₄ sulu çözeltisi ile 0,10 M 250 mL NaOH sulu çözeltisi karıştırılıyor.\nOluşan son çözeltinin pH değeri kaçtır? (H₂SO₄ ve NaOH kuvvetli elektrolitlerdir.)',
        options: {
          A: '1',
          B: '2',
          C: '3',
          D: '7',
          E: '12',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.4.3 — Tesir değerliği farklı kuvvetli asit-baz karışımlarında artan iyon derişiminden pH hesaplar.',
        explanation:
          '1) H₂SO₄ tesir değerliği 2’dir: n(H⁺) = 0,06 × 0,25 × 2 = 0,030 mol.\n2) n(OH⁻) = 0,10 × 0,25 × 1 = 0,025 mol.\n3) Artan H⁺ = 0,030 − 0,025 = 0,005 mol.\n4) Toplam hacim V = 0,25 + 0,25 = 0,50 L ⇒ [H⁺]_son = 0,005 / 0,50 = 0,01 M = 10⁻² M ⇒ pH = 2 olur.',
        commonTrap:
          'H₂SO₄’ün tesir değerliğini 1 alıp NaOH’ın arttığını sanmak (pH = 12) veya toplam hacim olan 0,50 L yerine 0,25 L’ye bölmek sık yapılan tuzaklardır.',
      },
      {
        id: 'm11-t4-z-q3',
        stem: '25 °C sıcaklıkta 0,4 M 100 mL CH₃COOH çözeltisi ile 0,2 M 100 mL NaOH çözeltisi karıştırılıyor.\nOluşan son çözeltinin pH değeri kaçtır? (CH₃COOH için Ka = 2×10⁻⁵, log 2 = 0,3)',
        options: {
          A: '2,7',
          B: '4,7',
          C: '5,3',
          D: '7,0',
          E: '9,3',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.4.3 — Zayıf asit ve kuvvetli baz tepkimesinden oluşan tampon çözeltinin pH değerini hesaplar.',
        explanation:
          '1) Başlangıçta n(CH₃COOH) = 0,4 × 0,1 = 0,04 mol ve n(NaOH) = 0,2 × 0,1 = 0,02 mol.\n2) CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O tepkimesi sonunda 0,02 mol CH₃COOH artar ve 0,02 mol CH₃COO⁻ oluşur.\n3) Zayıf asit ile eşlenik bazı birlikte bulunduğu için çözelti bir tampon çözeltidir: [H⁺] = Ka · (n_asit / n_tuz) = 2×10⁻⁵ × (0,02 / 0,02) = 2×10⁻⁵ M.\n4) pH = −log(2×10⁻⁵) = 5 − 0,3 = 4,7 bulunur.',
        commonTrap:
          'Kuvvetli baz NaOH eklendiği için doğrudan pH = 7 veya pH > 7 olacağını sanmak ya da log 2 değerini 5’e ekleyip 5,3 bulmak yaygın hatalardır.',
      },
      {
        id: 'm11-t4-z-q4',
        stem: '25 °C sıcaklıkta bir erlendeki zayıf CH₃COOH sulu çözeltisi, büretten damla damla kuvvetli NaOH sulu çözeltisi eklenerek titre ediliyor.\nEşdeğerlik noktasına ulaşıldığı anda çözelti için aşağıdakilerden hangisi doğrudur?',
        options: {
          A: 'Çözeltinin pH değeri tam olarak 7’dir.',
          B: 'Çözeltide hidroliz gerçekleşmediğinden ortam nötrdür.',
          C: 'Oluşan CH₃COO⁻ iyonu suyla hidrolize uğradığı için pH > 7’dir.',
          D: 'Oluşan Na⁺ iyonu suyla tepkimeye girerek ortamı asidik (pH < 7) yapar.',
          E: 'Eşdeğerlik noktasında n(asit) ≠ n(baz) olur.',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.4.3 — Zayıf asit–kuvvetli baz titrasyonunda eşdeğerlik noktası pH’ını tuz hidrolizi ile açıklar.',
        explanation:
          'Eşdeğerlik noktasında n(CH₃COOH) = n(NaOH) sağlanır ve ortamda CH₃COONa tuzu oluşur. Zayıf asidin eşlenik bazı olan CH₃COO⁻ anyonu suyla hidroliz olur (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻); bu nedenle ortam bazikleşir ve pH > 7 olur.',
        commonTrap:
          'Tüm titrasyonlarda eşdeğerlik noktasında pH = 7 olacağını varsaymak (bu durum yalnızca kuvvetli asit + kuvvetli baz titrasyonlarında geçerlidir).',
      },
      {
        id: 'm11-t4-z-q5',
        contextTitle: 'Sıcaklık ve Saf Suyun İyonlaşması',
        contextText: '2H₂O(s) + ısı ⇌ H₃O⁺(suda) + OH⁻(suda)',
        stem: '50 °C sıcaklıkta saf suyun iyonlaşma sabiti Kw = 5,5×10⁻¹⁴ olarak ölçülmüştür.\nBuna göre 50 °C’deki saf su için aşağıdaki ifadelerden hangisi doğrudur?',
        options: {
          A: 'pH < 7 olduğu için su asidik özellik gösterir.',
          B: '[H₃O⁺] = [OH⁻] olduğundan su nötrdür ancak pH değeri 7’den küçüktür.',
          C: 'Sıcaklık değişse de saf suyun pH’ı daima 7’de kalır.',
          D: '50 °C’de pH + pOH toplamı 14’ten büyük olur.',
          E: '[OH⁻] derişimi 10⁻⁷ M’den küçük olur.',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.4.1 — Sıcaklığın Kw ve nötr pH üzerindeki etkisini nötrlük tanımıyla birlikte yorumlar.',
        explanation:
          'Saf suda her sıcaklıkta [H₃O⁺] = [OH⁻] olduğundan su daima NÖTRDÜR. Endotermik otoiyonizasyon nedeniyle 50 °C’de Kw büyüdüğünden [H₃O⁺] = [OH⁻] = √(5,5×10⁻¹⁴) > 10⁻⁷ M olur; dolayısıyla pH = pOH < 7 (yaklaşık 6,63) bulunur.',
        commonTrap:
          'pH < 7 sonucunu görünce suyun asidik olduğunu sanmak en bilinen asit-baz kavram yanılgılarındandır.',
      },
    ],
  },

  // =========================================================================
  // 5. TEMA: ÇÖZÜNÜRLÜK DENGESİ (KOLAY & ZOR)
  // =========================================================================
  {
    slug: '11-sinif-cozunurluk-dengesi-kolay',
    unitSlug: '11-sinif-cozunurluk-dengesi',
    tier: 'kolay',
    trackId: '11-sinif',
    order: 5,
    unitTitle: '5. Tema: Çözünürlük Dengesi',
    title: 'Kçç Hesaplamaları, Çökelme Şartı & Ortak İyon Etkisi',
    subtitle: 'Temel seviye Kçç–molar çözünürlük ilişkisi, ortak iyon ve Qçç kavramları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Çeşitlilik',
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Çözünürlük',
    questions: [
      {
        id: 'm11-t5-k-q1',
        stem: 'Suda az çözünen Al(OH)₃ katısının t °C sıcaklıkta saf sudaki molar çözünürlüğü s mol/L ise aynı sıcaklıkta Kçç değeri s cinsinden aşağıdakilerden hangisidir?',
        options: {
          A: 's²',
          B: '4s³',
          C: '9s³',
          D: '27s⁴',
          E: '3s⁴',
        },
        correctKey: 'D',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.5.1 — Az çözünen iyonik katıların Kçç değerini molar çözünürlük cinsinden ifade eder.',
        explanation:
          'Al(OH)₃(k) ⇌ Al³⁺(suda) + 3OH⁻(suda) dengesinde [Al³⁺] = s ve [OH⁻] = 3s olur. Kçç = [Al³⁺][OH⁻]³ = s · (3s)³ = 27s⁴ bulunur.',
      },
      {
        id: 'm11-t5-k-q2',
        stem: '25 °C sıcaklıkta BaSO₄ katısının çözünürlük çarpımı Kçç = 1×10⁻¹⁰’dur.\nBuna göre aynı sıcaklıkta 2 litre doygun BaSO₄ sulu çözeltisinde en fazla kaç mol BaSO₄ çözünmüş bulunur?',
        options: {
          A: '1×10⁻⁵ mol',
          B: '2×10⁻⁵ mol',
          C: '5×10⁻⁶ mol',
          D: '1×10⁻¹⁰ mol',
          E: '2×10⁻¹⁰ mol',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.5.1 — Kçç değerinden molar çözünürlüğü ve belirli hacimde çözünen madde miktarını hesaplar.',
        explanation:
          'BaSO₄(k) ⇌ Ba²⁺ + SO₄²⁻ için Kçç = s² = 1×10⁻¹⁰ ⇒ s = 1×10⁻⁵ mol/L. 2 litre çözeltide n = M·V = 1×10⁻⁵ × 2 = 2×10⁻⁵ mol çözünmüş bulunur.',
      },
      {
        id: 'm11-t5-k-q3',
        stem: 'XₙYₘ iyonik katısının t °C’de saf sudaki doygun çözeltisinde [Xᵐ⁺] = 2×10⁻⁴ M ve [Yⁿ⁻] = 4×10⁻⁴ M olarak ölçülüyor.\nBuna göre tuzun en basit formülü ve t °C’deki Kçç değeri aşağıdakilerden hangisidir?',
        options: {
          A: 'XY₂,  Kçç = 3,2×10⁻¹¹',
          B: 'X₂Y,  Kçç = 1,6×10⁻¹¹',
          C: 'XY₂,  Kçç = 8,0×10⁻⁸',
          D: 'X₂Y,  Kçç = 3,2×10⁻¹¹',
          E: 'XY,  Kçç = 8,0×10⁻⁸',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.5.1 — Doygun çözeltideki iyon derişimlerinden tuzun formülünü ve Kçç’sini belirler.',
        explanation:
          '[Xᵐ⁺] / [Yⁿ⁻] = (2×10⁻⁴) / (4×10⁻⁴) = 1/2 olduğundan tuzun formülü XY₂’dir (XY₂ → X²⁺ + 2Y⁻). Kçç = [X²⁺][Y⁻]² = (2×10⁻⁴) · (4×10⁻⁴)² = 2×10⁻⁴ · 16×10⁻⁸ = 3,2×10⁻¹¹ bulunur.',
      },
      {
        id: 'm11-t5-k-q4',
        stem: 'Sabit sıcaklıkta dibinde katısı bulunmayan doygun PbCl₂(k) ⇌ Pb²⁺(suda) + 2Cl⁻(suda) çözeltisine bir miktar NaCl katısı eklenip çözülüyor.\nBu işlem sonucunda PbCl₂’nin sudaki çözünürlüğü ve Kçç değeri nasıl değişir?',
        options: {
          A: 'Çözünürlük artar, Kçç değişmez.',
          B: 'Çözünürlük azalır, Kçç azalır.',
          C: 'Çözünürlük azalır, Kçç değişmez.',
          D: 'Çözünürlük değişmez, Kçç değişmez.',
          E: 'Çözünürlük artar, Kçç artar.',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.5.2 — Ortak iyon etkisinin çözünürlüğü azalttığını, Kçç’nin ise yalnızca sıcaklıkla değiştiğini açıklar.',
        explanation:
          'NaCl’den gelen ortak Cl⁻ iyonu derişimi artırdığı için çözünürlük dengesi girenlere kayar ve PbCl₂’nin çözünürlüğü azalır (bir miktar katı çöker). Sıcaklık sabit olduğu için Kçç değişmez.',
      },
      {
        id: 'm11-t5-k-q5',
        stem: 'Belirli sıcaklıkta bir iyonik tuzun sulu çözeltisinde hesaplanan iyon çarpımı (Qçç) < Kçç ise bu çözelti için aşağıdakilerden hangisi doğrudur?',
        options: {
          A: 'Çözelti aşırı doygundur ve hemen çökelme gerçekleşir.',
          B: 'Çözelti doymamıştır; aynı sıcaklıkta bir miktar daha katı çözebilir.',
          C: 'Çözelti tam doygun hâlde dengededir.',
          D: 'Dengeye ulaşmak için Kçç değeri küçülür.',
          E: 'Ortamda mutlaka dibe çökmüş katı bulunur.',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.5.2 — İyon çarpımı (Qçç) ile Kçç karşılaştırmasından çözeltinin doygunluk durumunu yorumlar.',
        explanation:
          'Qçç < Kçç durumunda çözeltideki iyon derişimleri doygunluk sınırının altındadır; çözelti doymamıştır, çökelme olmaz ve bir miktar daha katı çözebilir.',
      },
    ],
  },
  {
    slug: '11-sinif-cozunurluk-dengesi-zor',
    unitSlug: '11-sinif-cozunurluk-dengesi',
    tier: 'zor',
    trackId: '11-sinif',
    order: 5,
    unitTitle: '5. Tema: Çözünürlük Dengesi',
    title: 'Kçç Hesaplamaları, Çökelme Şartı & Ortak İyon Etkisi',
    subtitle: 'İleri düzey hacim seyrelmeli çökelme, ortak iyon katsayı tuzağı, artan iyon ve seçici çöktürme',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Çeşitlilik',
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Çözünürlük',
    questions: [
      {
        id: 'm11-t5-z-q1',
        stem: '25 °C sıcaklıkta 2×10⁻⁴ M 100 mL AgNO₃ çözeltisi ile 1×10⁻⁴ M 100 mL K₂CrO₄ çözeltisi karıştırılıyor.\nKarışım anında Ag₂CrO₄ için hesaplanan iyon çarpımı (Qçç) ve çökelme durumu aşağıdakilerden hangisidir? (25 °C’de Ag₂CrO₄ için Kçç = 1,1×10⁻¹²)',
        options: {
          A: 'Qçç = 5×10⁻¹³, çökelme olmaz',
          B: 'Qçç = 4×10⁻¹², çökelme olur',
          C: 'Qçç = 5×10⁻⁹, çökelme olur',
          D: 'Qçç = 2×10⁻¹², çökelme olur',
          E: 'Qçç = 1×10⁻¹³, çökelme olmaz',
        },
        correctKey: 'A',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.5.2 — Eşit/farklı hacimli çözeltiler karıştırıldığında yeni derişimleri bularak çökelme şartını inceler.',
        explanation:
          '1) Çözeltiler karıştırılınca toplam hacim 100 + 100 = 200 mL (2 katı) olduğu için başlangıç derişimleri yarıya düşer.\n2) [Ag⁺] = 2×10⁻⁴ / 2 = 1×10⁻⁴ M; [CrO₄²⁻] = 1×10⁻⁴ / 2 = 5×10⁻⁵ M.\n3) Qçç = [Ag⁺]²[CrO₄²⁻] = (1×10⁻⁴)² · (5×10⁻⁵) = 1×10⁻⁸ · 5×10⁻⁵ = 5×10⁻¹³.\n4) Qçç (5×10⁻¹³) < Kçç (1,1×10⁻¹²) olduğundan çökelme OLMAZ.',
        commonTrap:
          'Çözeltiler karıştırıldığında hacmin 2 katına çıktığını unutarak başlangıç derişimlerini doğrudan kullanmak Qçç = 4×10⁻¹² > Kçç çıkararak yanlışlıkla çökelme olacağını düşündürür.',
      },
      {
        id: 'm11-t5-z-q2',
        stem: '25 °C’de PbI₂ katısının çözünürlük çarpımı Kçç = 3,2×10⁻⁸’dir.\nAynı sıcaklıkta 0,2 M KI sulu çözeltisi içinde PbI₂ katısının molar çözünürlüğü kaç mol/L’dir?',
        options: {
          A: '1,6×10⁻⁷ mol/L',
          B: '2,0×10⁻⁷ mol/L',
          C: '8,0×10⁻⁷ mol/L',
          D: '2,0×10⁻⁴ mol/L',
          E: '4,0×10⁻⁶ mol/L',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.5.2 — Ortak iyon içeren bir çözeltide az çözünen tuzun molar çözünürlüğünü hesaplar.',
        explanation:
          '1) PbI₂(k) ⇌ Pb²⁺ + 2I⁻ dengesinde PbI₂’den s M Pb²⁺ ve 2s M I⁻ gelir.\n2) 0,2 M KI’dan gelen 0,2 M I⁻ yanında 2s ihmal edilir: [I⁻]_toplam ≈ 0,2 M.\n3) Kçç = [Pb²⁺][I⁻]² ⇒ 3,2×10⁻⁸ = s · (0,2)² = 0,04s ⇒ s = 3,2×10⁻⁸ / (4×10⁻²) = 8,0×10⁻⁷ mol/L bulunur.',
        commonTrap:
          'PbI₂’de I⁻ katsayısı 2 olduğu için KI’dan gelen 0,2 M derişimi de yanlışlıkla 2 ile çarpıp (0,4)² almak (2,0×10⁻⁷) veya kare almayı unutmak (1,6×10⁻⁷) klasik tuzaklardır.',
      },
      {
        id: 'm11-t5-z-q3',
        stem: '25 °C’de 0,06 M 100 mL AgNO₃ çözeltisi ile 0,02 M 100 mL NaCl çözeltisi karıştırılıyor.\nÇökelme tamamlanıp denge kurulduğunda son çözeltideki [Ag⁺] ve [Cl⁻] iyon derişimleri kaç mol/L olur? (25 °C’de AgCl için Kçç = 1,8×10⁻¹⁰)',
        options: {
          A: '[Ag⁺] = 2×10⁻² M,  [Cl⁻] = 0 M',
          B: '[Ag⁺] = 2×10⁻² M,  [Cl⁻] = 9×10⁻⁹ M',
          C: '[Ag⁺] = 4×10⁻² M,  [Cl⁻] = 4,5×10⁻⁹ M',
          D: '[Ag⁺] = 1,3×10⁻⁵ M,  [Cl⁻] = 1,3×10⁻⁵ M',
          E: '[Ag⁺] = 1×10⁻² M,  [Cl⁻] = 1,8×10⁻⁸ M',
        },
        correctKey: 'B',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.5.2 — Çökelme tepkimesi sonrasında dengede kalan sınırlayıcı iyon derişimini hesaplar.',
        explanation:
          '1) n(Ag⁺) = 0,06 × 0,1 = 0,006 mol; n(Cl⁻) = 0,02 × 0,1 = 0,002 mol.\n2) Ag⁺ + Cl⁻ → AgCl(k) tepkimesi sonucu 0,002 mol Cl⁻ harcanır; artan Ag⁺ = 0,006 − 0,002 = 0,004 mol.\n3) Toplam hacim 0,2 L ⇒ [Ag⁺]_son = 0,004 / 0,2 = 0,02 M = 2×10⁻² M.\n4) Çökelme dengesi nedeniyle Cl⁻ tamamen sıfırlanmaz: [Cl⁻]_son = Kçç / [Ag⁺] = 1,8×10⁻¹⁰ / (2×10⁻²) = 9×10⁻⁹ M bulunur.',
        commonTrap:
          'Sınırlayıcı bileşen Cl⁻’nin derişimini 0 M almak ya da toplam hacmi 0,1 L alıp [Ag⁺] = 0,04 M bulmak hataya yol açar.',
      },
      {
        id: 'm11-t5-z-q4',
        stem: '25 °C sıcaklıkta bir çözeltide [Cl⁻] = 0,1 M ve [CrO₄²⁻] = 0,1 M iyonları birlikte bulunmaktadır.\nBu çözeltiye hacim değişimi önemsenmeden yavaş yavaş katı AgNO₃ eklenirse ilk önce hangi katı çökmeye başlar ve o anda çözeltideki [Ag⁺] derişimi kaç mol/L’dir?\n(25 °C’de Kçç(AgCl) = 1,8×10⁻¹⁰, Kçç(Ag₂CrO₄) = 1,1×10⁻¹²)',
        options: {
          A: 'Önce Ag₂CrO₄ çöker, [Ag⁺] = 3,3×10⁻⁶ M',
          B: 'Önce Ag₂CrO₄ çöker, [Ag⁺] = 1,1×10⁻¹¹ M',
          C: 'Önce AgCl çöker, [Ag⁺] = 1,8×10⁻⁹ M',
          D: 'Önce AgCl çöker, [Ag⁺] = 1,8×10⁻¹⁰ M',
          E: 'Her iki katı aynı anda çökmeye başlar.',
        },
        correctKey: 'C',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.5.2 — Farklı iyon stokiyometrisine sahip tuzlarda seçici çöktürme sırasını hesapla belirler.',
        explanation:
          '1) AgCl’nin çökmesi için gereken [Ag⁺] = Kçç(AgCl) / [Cl⁻] = 1,8×10⁻¹⁰ / 0,1 = 1,8×10⁻⁹ M.\n2) Ag₂CrO₄’ın çökmesi için gereken [Ag⁺] = √(1,1×10⁻¹² / 0,1) = √(1,1×10⁻¹¹) ≈ 3,3×10⁻⁶ M.\n3) 1,8×10⁻⁹ M değeri 3,3×10⁻⁶ M’den çok daha küçük olduğu için önce AgCl çökmeye başlar.',
        commonTrap:
          'Farklı formül tipindeki tuzlarda (AB ve A₂B) doğrudan Kçç değerlerini kıyaslayarak Kçç’si daha küçük olan Ag₂CrO₄’ın önce çökeceğini sanmak çok yaygın bir tuzaktır.',
      },
      {
        id: 'm11-t5-z-q5',
        stem: '25 °C sıcaklıkta pH değeri 12 olan NaOH sulu çözeltisinde Fe(OH)₂ katısının molar çözünürlüğü kaç mol/L’dir? (25 °C’de Fe(OH)₂ için Kçç = 8×10⁻¹⁶)',
        options: {
          A: '2×10⁻¹² mol/L',
          B: '8×10⁻¹⁴ mol/L',
          C: '8×10⁻¹² mol/L',
          D: '4×10⁻¹² mol/L',
          E: '2×10⁻⁵ mol/L',
        },
        correctKey: 'C',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.5.2 — pH verisini ortak OH⁻ iyonu derişimine dönüştürerek hidroksit tuzunun çözünürlüğünü hesaplar.',
        explanation:
          '1) 25 °C’de pH = 12 ise pOH = 14 − 12 = 2 ⇒ [OH⁻] = 10⁻² M’dir.\n2) Fe(OH)₂(k) ⇌ Fe²⁺ + 2OH⁻ dengesinde Kçç = [Fe²⁺][OH⁻]² ⇒ 8×10⁻¹⁶ = s · (10⁻²)² = s · 10⁻⁴.\n3) s = 8×10⁻¹⁶ / 10⁻⁴ = 8×10⁻¹² mol/L bulunur.',
        commonTrap:
          '[OH⁻] derişiminin karesini almayı unutmak (8×10⁻¹⁴) veya Fe(OH)₂ formülündeki 2 katsayısı nedeniyle 10⁻²’yi 2 ile çarpmak (2×10⁻¹²) hatalarına düşülür.',
      },
    ],
  },

  // =========================================================================
  // 6. TEMA: NANOTEKNOLOJİ VE SÜRDÜRÜLEBİLİRLİK (KOLAY & ZOR)
  // =========================================================================
  {
    slug: '11-sinif-nanoteknoloji-ve-surdurulebilirlik-kolay',
    unitSlug: '11-sinif-nanoteknoloji-ve-surdurulebilirlik',
    tier: 'kolay',
    trackId: '11-sinif',
    order: 6,
    unitTitle: '6. Tema: Nanoteknoloji ve Sürdürülebilirlik',
    title: 'Nanoteknoloji, Yeşil Hidrojen Fermantasyonu & Mikroplastikler',
    subtitle: 'Temel seviye nanoboyut, yüzey alanı artışı, yeşil hidrojen ve mikroplastik kavramları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Sürdürülebilirlik',
    durationMin: 7,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Malzeme & Enerji',
    questions: [
      {
        id: 'm11-t6-k-q1',
        stem: 'Nanoteknoloji alanında tasarlanan nanomalzemelerin en az bir boyutu genellikle hangi ölçek aralığında yer alır?',
        options: {
          A: '1 – 100 milimetre (10⁻³ m ölçeği)',
          B: '1 – 100 mikrometre (10⁻⁶ m ölçeği)',
          C: '1 – 100 nanometre (10⁻⁹ m ölçeği)',
          D: '1 – 100 pikometre (10⁻¹² m ölçeği)',
          E: '1 – 100 santimetre (10⁻² m ölçeği)',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.6.1 — Nanoboyut ölçeğini (1–100 nm) diğer metrik ölçeklerden ayırt eder.',
        explanation:
          '1 nanometre = 10⁻⁹ metredir. Nanoteknoloji, en az bir boyutu yaklaşık 1 ile 100 nm aralığında olan ve bu ölçekte yeni fiziksel/kimyasal özellikler kazanan yapıları inceler.',
      },
      {
        id: 'm11-t6-k-q2',
        stem: 'Kenar uzunluğu 1 cm olan katı bir küp, toplam hacmi değiştirilmeden çok küçük nanoküplere bölündüğünde bu sistem için aşağıdakilerden hangisi kesinlikle artar?',
        options: {
          A: 'Toplam kütle',
          B: 'Toplam hacim',
          C: 'Toplam yüzey alanı ve yüzey alanı / hacim oranı',
          D: 'Katının özkütlesi (yoğunluğu)',
          E: 'Atomların proton sayısı',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.6.1 — Boyut küçülmesiyle yüzey alanı / hacim oranının artışını açıklar.',
        explanation:
          'Bir katı daha küçük parçalara bölündüğünde toplam kütle ve toplam hacim korunur, ancak dışa bakan yeni yüzeyler oluştuğu için toplam yüzey alanı ile yüzey alanı / hacim oranı büyük ölçüde artar.',
      },
      {
        id: 'm11-t6-k-q3',
        stem: 'Enerji ve çevre kimyasında "yeşil hidrojen" kavramı aşağıdakilerden hangisini tanımlar?',
        options: {
          A: 'Taş kömürünün yüksek sıcaklıkta gazlaştırılmasıyla üretilen hidrojen',
          B: 'Doğal gazın (CH₄) buharla reformasyonu sonucu CO₂ salımıyla elde edilen hidrojen',
          C: 'Yenilenebilir enerjiyle su elektrolizi veya biyokütlenin fermantasyonu gibi düşük karbon ayak izli yöntemlerle üretilen hidrojen',
          D: 'Ham petrolün rafinasyonunda yan ürün olarak elde edilen hidrojen',
          E: 'Fosil yakıtların eksik yanmasıyla oluşan gaz karışımı',
        },
        correctKey: 'C',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.6.2 — Yeşil hidrojen üretim yöntemlerini fosil tabanlı yöntemlerden ayırt eder.',
        explanation:
          'Yeşil hidrojen; güneş/rüzgâr gibi yenilenebilir kaynaklarla suyun elektrolizi ya da organik atıkların biyolojik fermantasyonu yoluyla net sera gazı salımı olmadan veya çok düşük karbon ayak iziyle elde edilen hidrojendir.',
      },
      {
        id: 'm11-t6-k-q4',
        stem: 'Denizlere bırakılan büyük bir plastik şişenin güneşin UV ışınları ve dalga hareketleriyle parçalanarak 5 mm’den küçük parçacıklara dönüşmesi aşağıdakilerden hangisine örnektir?',
        options: {
          A: 'İkincil (sekonder) mikroplastik oluşumuna',
          B: 'Birincil (primer) mikroplastik oluşumuna',
          C: 'Plastiklerin tamamen H₂O ve CO₂’ye mineralleşmesine',
          D: 'Karbon nanotüp sentezine',
          E: 'Tam kimyasal geri dönüşüme',
        },
        correctKey: 'A',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.6.3 — Birincil ve ikincil mikroplastik kaynaklarını ayırt eder.',
        explanation:
          '5 mm’den küçük boyutlu üretilen (ör. kozmetik mikrokürecikler) parçacıklar birincil mikroplastik; büyük plastik atıkların çevresel etkilerle parçalanması sonucu oluşanlar ise ikincil mikroplastik olarak adlandırılır.',
      },
      {
        id: 'm11-t6-k-q5',
        stem: 'Organik tarım ve gıda atıklarının anaerobik (oksijensiz) bakterilerle fermente edilerek yeşil hidrojen (H₂) üretilmesinin sürdürülebilirlik açısından en önemli katkısı nedir?',
        options: {
          A: 'Tepkimenin yalnızca 1500 °C’nin üzerinde gerçekleşmesi',
          B: 'Organik atıkları değerlendirerek hem atık yükünü azaltması hem de temiz enerji taşıyıcısı H₂ üretmesi',
          C: 'Fosil yakıt tüketimini doğrudan artırması',
          D: 'Yanma ürünü olarak atmosfere yalnızca CO gazı bırakması',
          E: 'Atmosferdeki kükürt dioksit oranını artırması',
        },
        correctKey: 'B',
        difficulty: 'temel',
        kazanim: 'KİMYA 11.6.2 — Biyofermantasyonla hidrojen üretiminin döngüsel ekonomi ve sürdürülebilirliğe katkısını açıklar.',
        explanation:
          'Biyokütle ve gıda atıklarının fermantasyonu, atıkları katma değerli temiz enerji taşıyıcısı H₂’ye dönüştürerek hem atık yönetimini iyileştirir hem de fosil yakıtlara bağımlılığı azaltır.',
      },
    ],
  },
  {
    slug: '11-sinif-nanoteknoloji-ve-surdurulebilirlik-zor',
    unitSlug: '11-sinif-nanoteknoloji-ve-surdurulebilirlik',
    tier: 'zor',
    trackId: '11-sinif',
    order: 6,
    unitTitle: '6. Tema: Nanoteknoloji ve Sürdürülebilirlik',
    title: 'Nanoteknoloji, Yeşil Hidrojen Fermantasyonu & Mikroplastikler',
    subtitle: 'İleri düzey nanoküp yüzey oranı, fermantasyon yan ürünleri, nanoplastik riski ve biyoplastik yanılgıları',
    format: 'konu-tarama',
    isMaarif: true,
    tymmTheme: 'Sürdürülebilirlik',
    durationMin: 10,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Malzeme & Enerji',
    questions: [
      {
        id: 'm11-t6-z-q1',
        diagram: {
          type: 'nano-cube',
          caption: 'Aynı toplam hacimde kenar uzunluğu 100 nm → 10 nm küplere bölünme',
          initialEdgeLabel: '100 nm',
          subdividedEdgeLabel: '10 nm',
        },
        stem: 'Kenar uzunluğu 100 nm olan tek bir metal küp, kenar uzunluğu 10 nm olan özdeş küçük nanoküplere ayrılıyor.\nBu işlem sonunda elde edilen tüm nanoküplerin toplam yüzey alanı, başlangıçtaki tek küpün yüzey alanının kaç katına çıkar?',
        options: {
          A: '10 katına',
          B: '60 katına',
          C: '100 katına',
          D: '600 katına',
          E: '1000 katına',
        },
        correctKey: 'A',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.6.1 — Nanoboyuta bölünmede hacim korunumu üzerinden toplam yüzey alanı artış oranını hesaplar.',
        explanation:
          '1) Başlangıç küpünün hacmi = 100³ = 10⁶ nm³; bir küçük küpün hacmi = 10³ = 10³ nm³ ⇒ Toplam 10⁶ / 10³ = 1000 adet küçük küp oluşur.\n2) Başlangıç yüzey alanı A₁ = 6 × 100² = 60.000 nm².\n3) Son toplam yüzey alanı A₂ = 1000 × (6 × 10²) = 600.000 nm².\n4) Oran: A₂ / A₁ = 600.000 / 60.000 = 10 katına çıkar.',
        commonTrap:
          'Oluşan küçük küp sayısı olan 1000’i doğrudan yüzey alanı artış katı sanmak; her küçük küpün kendi yüzey alanı da 100 kat küçüldüğü için net artış 1000 / 100 = 10 kat olur.',
      },
      {
        id: 'm11-t6-z-q2',
        contextTitle: 'Karanlık Fermantasyon Tepkimesi',
        contextText: 'C₆H₁₂O₆(suda) + 2H₂O(s) → 2CH₃COOH(suda) + 2CO₂(g) + 4H₂(g)',
        stem: 'Biyoreaktörde glikozun karanlık fermantasyonuyla ilgili yukarıdaki tepkimeye göre 180 gram glikoz (M = 180 g/mol) tamamen dönüştürüldüğünde aşağıdaki yargılardan hangisi YANLIŞTIR?',
        options: {
          A: 'Teorik olarak en fazla 4 mol (8 gram) H₂ gazı üretilir.',
          B: 'Ortamda asetik asit (CH₃COOH) birikmesi pH’ı düşürdüğünden süreçte tamponlama/pH kontrolü gerekir.',
          C: 'Açığa çıkan toplam 6 mol gaz karışımının hacimce 2/3’ünü H₂ gazı oluşturur.',
          D: 'Tepkimede yalnızca H₂ gazı açığa çıktığı için hiçbir gaz ayırma/saflaştırma işlemine gerek yoktur.',
          E: '1 mol glikozun dönüşümü sırasında 2 mol su tüketilir.',
        },
        correctKey: 'D',
        difficulty: 'orta',
        kazanim: 'KİMYA 11.6.2 — Biyofermantasyonla hidrojen üretiminin tepkime stokiyometrisini ve proses gereksinimlerini analiz eder.',
        explanation:
          'Denklemde görüldüğü üzere 1 mol glikozdan 4 mol H₂’nin yanında 2 mol CO₂ gazı ve 2 mol asetik asit de oluşur. Bu nedenle gaz karışımından H₂’nin saflaştırılması (CO₂’nin ayrılması) ve asidik birikime karşı pH kontrolü gerekir; D seçeneği yanlıştır.',
        commonTrap:
          '"Yeşil hidrojen fermantasyonu" ifadesinden yola çıkarak biyoreaktörden yalnızca saf H₂ gazı çıktığını ve yan ürün oluşmadığını varsaymak.',
      },
      {
        id: 'm11-t6-z-q3',
        stem: 'Sucul ekosistemlerdeki nanoplastiklerin (< 1 µm) daha büyük mikroplastiklere kıyasla canlılar açısından daha yüksek biyolojik risk oluşturabilmesinin nedenleri arasında aşağıdakilerden hangisi YER ALMAZ?',
        options: {
          A: 'Birim kütle başına çok daha yüksek özgül yüzey alanına sahip olmaları',
          B: 'Sudaki kalıcı organik kirleticileri ve ağır metalleri yüzeylerine adsorbe ederek dokulara taşıyabilmeleri ("Truva atı" etkisi)',
          C: 'Küçük boyutları sayesinde hücre zarlarını ve biyolojik bariyerleri daha kolay geçebilmeleri',
          D: 'Nanoboyuta indikçe polimer zincirlerindeki tüm kovalent bağların kendiliğinden iyonik bağa dönüşmesi',
          E: 'Besin zincirinin en alt basamaklarındaki organizmalar tarafından kolayca yutulup biyobirikime yol açabilmeleri',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.6.3 — Nanoplastiklerin yüzey alanı, adsorpsiyon ve biyolojik bariyer geçiş risklerini kimyasal gerçeklerle açıklar.',
        explanation:
          'Polimerlerin boyutu nanometre veya mikrometre düzeyine inse de zincir içi karbon-karbon ve karbon-hidrojen bağları kovalent bağ olarak kalır; iyonik bağa dönüşmez. Diğer tüm seçenekler nanoplastiklerin artan toksikolojik risklerinin bilimsel nedenleridir.',
        commonTrap:
          'Nanoboyutta yüzey ve optik özelliklerin değişmesini molekül içi temel kimyasal bağ türünün değişmesiyle karıştırmak.',
      },
      {
        id: 'm11-t6-z-q4',
        stem: 'Yığın (bulk) hâldeki altın metali parlak sarı renkte olup 1064 °C’de erirken, 20 nm çapındaki altın nanoparçacıklar çözelti içinde yakut kırmızısı renkte görünür ve daha düşük sıcaklıkta erir.\nBu olgunun temel bilimsel açıklaması aşağıdakilerden hangisidir?',
        options: {
          A: 'Nanoboyuttaki altın atomlarının çekirdeklerindeki proton sayısının değişmesi',
          B: 'Yüzey atom oranının çok artması ve elektronların nanoboyutta sınırlandırılması (yüzey plazmon rezonansı / kuantum boyut etkisi)',
          C: 'Altının nanoboyutta ametal hâle geçip suyla şiddetli tepkime vermesi',
          D: 'Yığın altının bileşik, nano altının ise element olması',
          E: 'Nanoparçacık ölçeğinde kütlenin korunumu yasasının geçerliliğini yitirmesi',
        },
        correctKey: 'B',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.6.1 — Nanomalzemelerde boyuta bağlı optik ve termal özellik değişimlerinin nedenini açıklar.',
        explanation:
          'Parçacık boyutu nanometre ölçeğine indiğinde atomların büyük bir kısmı yüzeyde yer alır (bağ sayısı azaldığından erime noktası düşer) ve serbest elektronların ışıkla etkileşimi (yüzey plazmon rezonansı) değiştiği için soğurulan dalga boyu kayar ve farklı renkler gözlenir.',
        commonTrap:
          'Renk veya erime noktası değişimini elementin atom numarasının ya da kimyasal kimliğinin değişmesine bağlamak.',
      },
      {
        id: 'm11-t6-z-q5',
        stem: 'Sürdürülebilir polimerler ve plastik kirliliğinin azaltılmasıyla ilgili aşağıdaki değerlendirmelerden hangisi bilimsel açıdan YANLIŞTIR?',
        options: {
          A: 'Biyo-bazlı (bitkisel kaynaklı) her polimer mutlaka hızlı biyobozunur değildir; örneğin biyo-polietilen kimyasal yapı olarak petrol kökenli polietilen ile aynıdır.',
          B: 'Okso-bozunur olarak adlandırılan bazı plastikler tamamen mineralleşmek yerine yalnızca daha küçük mikroplastiklere parçalanabilir.',
          C: 'Nanokatalizörler, plastik atıkların kimyasal geri dönüşümünde daha düşük enerji tüketimiyle monomer eldesini kolaylaştırabilir.',
          D: '"Biyobozunur" etiketli her plastik, soğuk deniz suyunda bile birkaç gün içinde tamamen zararsız CO₂ ve H₂O’ya dönüşerek asla mikroplastik oluşturmaz.',
          E: 'Yaşam döngüsü analizi (LCA), bir ürünün hammadde eldesinden bertarafına kadar tüm çevresel etkilerini bütüncül olarak ölçer.',
        },
        correctKey: 'D',
        difficulty: 'tuzak',
        kazanim: 'KİMYA 11.6.3 — Biyo-bazlı, biyobozunur ve geri dönüştürülebilir polimer kavramlarını eleştirel olarak değerlendirir.',
        explanation:
          'PLA gibi pek çok biyobozunur polimer yalnızca yüksek sıcaklık ve kontrollü nem içeren endüstriyel kompost tesislerinde hızla bozunur; soğuk ve mikroorganizma yoğunluğu düşük deniz ortamlarında yıllarca kalıp parçalanarak mikroplastik oluşturabilirler.',
        commonTrap:
          '"Biyobozunur" veya "biyo-bazlı" ifadesinin her doğal ortamda anında tamamen yok olma garantisi verdiğini sanmak.',
      },
    ],
  },
]
