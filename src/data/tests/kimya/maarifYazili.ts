import type { QuizSet } from '../types'

export const MAARIF_YAZILI_KIMYA_TESTS: QuizSet[] = [
  {
    slug: '9-sinif-maarif-yazili-senaryo-1',
    trackId: '9-sinif',
    order: 6,
    unitTitle: 'OYSS Yazılıya Hazırlık • 100 Puan',
    title: '9. Sınıf Maarif Açık Uçlu Yazılı Provası',
    subtitle:
      'EBA OYSS senaryosuna uygun 5 adet açık uçlu soru ve 20 puanlık rubriklerle öz değerlendirme',
    format: 'yazili',
    isMaarif: true,
    durationMin: 40,
    labHref: '/lab/kimya',
    labLabel: 'KimyaLab Tezgahı',
    questions: [
      {
        id: 'm9-yaz-1-q1',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 1 — Laboratuvar Güvenliği ve Seyreltme',
        contextText:
          'Bir öğrenci 9. sınıf kimya deneyinde etiketi aşağıda gösterilen derişik HCl şişesinden seyreltik bir çözelti hazırlayacaktır. Masasında derişik asit şişesi, saf su dolu beher, dereceli silindir (mezür) ve cam baget bulunmaktadır.',
        diagram: {
          type: 'ghs-pictograms',
          caption: 'Derişik HCl Reaktif Etiketi & Seyreltme Düzeneği',
          items: [
            {
              title: 'Derişik HCl Şişesi',
              subtitle: 'Etiket Uyarı Piktogramları',
              icons: ['exclamation', 'corrosive'],
            },
          ],
          showDilutionBench: true,
        },
        stem: 'a) Etiketteki iki piktogramın anlamını kısaca açıklayınız.\nb) Öğrencinin seyreltme sırasında asit ve suyu hangi sırayla, neden bu sırayla karıştırması gerektiğini yazınız.\nc) Öğrencinin alması gereken en az 2 kişisel koruyucu donanımı belirtiniz.',
        answerPlaceholder:
          'a) Ünlem işareti: ... / Damlayan sıvı: ...\nb) ... üzerine ... yavaşça eklenir, çünkü ...\nc) Kullanılacak donanımlar: ...',
        difficulty: 'temel',
        kazanim:
          'KİMYA 9.1.2 — Laboratuvar güvenlik uyarı işaretlerini yorumlar ve seyreltme kurallarını açıklar.',
        modelAnswer:
          'a) Ünlem (!) simgesi "Tahriş Edici" maddeyi; el/metal yüzeye damlayan sıvı simgesi "Aşındırıcı (Korozif)" maddeyi gösterir.\nb) Önce behere saf su konur, ardından derişik HCl baget yardımıyla suyun üzerine yavaşça eklenir. Asidin suda çözünmesi ekzotermik olduğundan derişik asidin üzerine su dökülürse yüzeyde ani ısınma, kaynama ve sıçrama gerçekleşebilir.\nc) Koruyucu gözlük, laboratuvar önlüğü ve kimyasala dayanıklı eldiven kullanılmalı; mümkünse işlem çeker ocakta yapılmalıdır.',
        explanation:
          'MEB OYSS açık uçlu sorularında güvenlik piktogramlarının adının doğru yazılması yanında fiziksel nedenin (ekzotermik ısı çıkışı ve sıçrama riski) ifade edilmesi tam puan getirir.',
        commonTrap:
          '"Asit üzerine su konur" yazmak veya yalnızca "patlar" deyip ekzotermik ısınma/sıçrama nedenini belirtmemek puan kaybettirir.',
        rubric: [
          {
            id: 'm9-y1-q1-r1',
            label: 'a) Tahriş edici (!) ve Aşındırıcı/Korozif piktogramlarını doğru adlandırdım.',
            points: 7,
          },
          {
            id: 'm9-y1-q1-r2',
            label: 'b) "Su üzerine yavaşça asit" sırasını ve ekzotermik sıçrama nedenini yazdım.',
            points: 8,
          },
          {
            id: 'm9-y1-q1-r3',
            label: 'c) En az iki kişisel koruyucu donanım (gözlük, önlük, eldiven vb.) belirttim.',
            points: 5,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Güvenli Deney Kurallarını İncele' },
      },
      {
        id: 'm9-yaz-1-q2',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 2 — Orbital Elektron Dizilimi ve Periyodik Yer',
        contextText:
          'Temel hâldeki nötr ₁₇Cl ve ₂₀Ca atomları Türkiye Yüzyılı Maarif Modeli kapsamında s-p-d-f orbital dizilimleri ile incelenmektedir.',
        diagram: {
          type: 'orbital-ladder',
          caption: 'İncelenen Elementler ve Aufbau Orbital Enerji Şeması',
          elements: [
            { symbol: 'Cl', atomicNumber: 17 },
            { symbol: 'Ca', atomicNumber: 20 },
          ],
          showEmptyBoxes: true,
        },
        stem: 'a) ₁₇Cl ve ₂₀Ca atomlarının temel hâl orbital elektron dizilimlerini yazınız.\nb) Her iki elementin periyodik tablodaki periyot ve IUPAC grup (1–18) numaralarını belirleyiniz.\nc) ₁₇Cl ve ₂₀Ca atomlarının atom yarıçaplarını karşılaştırıp gerekçesini açıklayınız.',
        answerPlaceholder:
          'a) 17Cl: 1s² ...\n   20Ca: 1s² ...\nb) Periyot ve gruplar: ...\nc) Atom yarıçapı karşılaştırması ve nedeni: ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 9.2.2 — Atomların orbital elektron dizilimlerini yazar, periyodik yer ve yarıçap eğilimlerini gerekçelendirir.',
        modelAnswer:
          'a) ₁₇Cl: 1s² 2s² 2p⁶ 3s² 3p⁵ | ₂₀Ca: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s².\nb) Cl: en yüksek baş kuantum sayısı n = 3 → 3. periyot, 17. grup (7A). Ca: n = 4 → 4. periyot, 2. grup (2A).\nc) r(Ca) > r(Cl). Çünkü kalsiyum 4. periyotta yer aldığı için 4 temel enerji düzeyine (kabuğa) sahiptir; klor ise 3 kabukludur. Katman sayısı arttıkça atom yarıçapı büyür.',
        explanation:
          'TYMM 9. sınıfta s-p-d-f orbital dizilimi esas alınır. Atom yarıçapında önce periyot (katman sayısı) karşılaştırması yapılır.',
        commonTrap: 'Cl diziliminde 3p⁶ yazmak veya grup numarasında elektron katmanı yerine sadece son alt kabuktaki elektronu saymak.',
        rubric: [
          {
            id: 'm9-y1-q2-r1',
            label: 'a) Her iki atomun s-p orbital elektron dizilimini eksiksiz doğru yazdım.',
            points: 8,
          },
          {
            id: 'm9-y1-q2-r2',
            label: 'b) Periyot (3 ve 4) ile grup numaralarını (17./7A ve 2./2A) doğru buldum.',
            points: 6,
          },
          {
            id: 'm9-y1-q2-r3',
            label: 'c) Ca > Cl yarıçap sıralamasını katman (enerji düzeyi) farkıyla açıkladım.',
            points: 6,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Orbital & Periyodik Tablo Modülü' },
      },
      {
        id: 'm9-yaz-1-q3',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 3 — Kimyasal Bağ Türü, Lewis Yapısı ve Polarlık',
        contextText:
          'Laboratuvarda ₁H, ₆C, ₇N, ₈O ve ₁₁Na elementlerinden oluşan CH₄, NH₃ ve Na₂O bileşikleri incelenmektedir.',
        diagram: {
          type: 'molecular-polarity',
          caption: 'Bileşiklerin Tanecik ve Simetri Şeması',
          species: [{ formula: 'CH₄' }, { formula: 'NH₃' }, { formula: 'Na₂O' }],
        },
        stem: 'a) Bu üç bileşikteki güçlü etkileşim (bağ) türlerini sınıflandırınız.\nb) NH₃ molekülünün Lewis nokta yapısını tarif ediniz (veya eşleşmiş/eşleşmemiş elektron çiftlerini belirtiniz).\nc) CH₄ apolar bir molekül iken NH₃’ün neden polar bir molekül olduğunu elektron dağılımı/simetri açısından açıklayınız.',
        answerPlaceholder:
          'a) Bağ türleri: CH4 (...), NH3 (...), Na2O (...)\nb) NH3 Lewis yapısı: N üzerinde ... bağ, ... ortaklanmamış çift\nc) Polarlık gerekçesi: ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 9.3.2 — İyonik ve kovalent bağları ayırt eder, Lewis yapısından molekül polarlığını çıkarır.',
        modelAnswer:
          'a) CH₄ ve NH₃ ametaller arasında elektron ortaklaşmasıyla polar kovalent bağ içerir; Na₂O ise metal (Na) ve ametal (O) arasında elektron alışverişiyle oluşan iyonik bağlı bileşiktir.\nb) NH₃ molekülünde merkez N atomu 3 adet H atomu ile 3 tekli bağ yapar ve N atomu üzerinde 1 çift ortaklanmamış (bağ yapmayan) elektron çifti kalır.\nc) CH₄’te merkez karbon üzerinde ortaklanmamış elektron çifti yoktur, 4 özdeş C–H bağı düzgün dörtyüzlü simetriyle birbirini dengeler (net dipol = 0, apolar). NH₃’te ise N üzerindeki ortaklanmamış elektron çifti simetriyi bozarak üçgen piramit yapı oluşturur; dipol momentler sıfırlanmaz ve molekül polar olur.',
        explanation:
          'Bağ polarlığı ile molekül polarlığının ayrımı 9. sınıfın en kritik kavramıdır. Merkez atomdaki ortaklanmamış elektron çifti molekül simetrisini kırar.',
        commonTrap: 'C–H bağı polar kovalent olduğu için CH₄ molekülünü de polar sanmak.',
        rubric: [
          {
            id: 'm9-y1-q3-r1',
            label: 'a) CH₄ ve NH₃’ü polar kovalent, Na₂O’yu iyonik bağ olarak doğru sınıflandırdım.',
            points: 6,
          },
          {
            id: 'm9-y1-q3-r2',
            label: 'b) NH₃’te 3 bağ çifti + N üzerinde 1 ortaklanmamış elektron çiftini gösterdim.',
            points: 7,
          },
          {
            id: 'm9-y1-q3-r3',
            label: 'c) CH₄’teki simetri (net dipol=0) ile NH₃’teki ortaklanmamış çift kaynaklı asimetriyi açıkladım.',
            points: 7,
          },
        ],
      },
      {
        id: 'm9-yaz-1-q4',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 4 — Moleküller Arası Etkileşimler ve Kaynama Noktası',
        contextText:
          'Aynı basınçta üç saf sıvının kaynama noktaları ölçülmüş ve aşağıdaki tablo ile grafik oluşturulmuştur.',
        diagram: {
          type: 'boiling-comparison',
          caption: 'Saf Maddelerin 1 atm Basınçtaki Kaynama Noktaları',
          bars: [
            { formula: 'CH₄', name: 'Metan', bpC: -161.5, molarMass: 16 },
            { formula: 'H₂S', name: 'Hidrojen Sülfür', bpC: -60, molarMass: 34 },
            { formula: 'H₂O', name: 'Su', bpC: 100, molarMass: 18 },
          ],
        },
        table: {
          headers: ['Madde', 'Formül', 'Mol Kütlesi (g/mol)', 'Normal Kaynama Noktası (°C)'],
          rows: [
            ['Metan', 'CH₄', '16', '-161,5'],
            ['Hidrojen Sülfür', 'H₂S', '34', '-60,0'],
            ['Su', 'H₂O', '18', '+100,0'],
          ],
        },
        stem: 'a) Her bir maddenin kendi molekülleri arasında etkin (baskın) olan zayıf etkileşim türünü yazınız.\nb) Mol kütlesi H₂S’ten küçük olmasına rağmen H₂O’nun kaynama noktasının neden 160 °C daha yüksek olduğunu açıklayınız.',
        answerPlaceholder:
          'a) CH4: ... | H2S: ... | H2O: ...\nb) H2O’nun yüksek kaynama noktası nedeni: ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 9.4.1 — Zayıf etkileşimleri (London, dipol-dipol, hidrojen bağı) maddelerin kaynama noktasıyla ilişkilendirir.',
        modelAnswer:
          'a) CH₄ (apolar) → yalnız London (indüklenmiş dipol) kuvvetleri; H₂S (polar) → baskın olarak dipol-dipol etkileşimi (ve London); H₂O (polar ve O–H bağı içerir) → baskın olarak Hidrojen bağı (ayrıca dipol-dipol ve London).\nb) Hidrojenin F, O veya N atomlarına doğrudan bağlı olduğu moleküllerde oluşan hidrojen bağları, dipol-dipol ve London kuvvetlerinden çok daha güçlüdür. Bu nedenle H₂O moleküllerini sıvı fazdan gaz faza ayırmak için çok daha fazla enerji gerekir.',
        explanation:
          'Kaynama noktası kıyaslamalarında yalnızca mol kütlesine değil, öncelikle moleküller arası en güçlü zayıf etkileşim türüne bakılır.',
        commonTrap: '"H₂O içinde güçlü kovalent bağ olduğu için kaynama noktası yüksektir" yazmak — kaynama sırasında kopan molekül içi bağ değil, moleküller arası hidrojen bağıdır!',
        rubric: [
          {
            id: 'm9-y1-q4-r1',
            label: 'a) Üç madde için baskın zayıf etkileşimi (London, dipol-dipol, H-bağı) doğru yazdım.',
            points: 9,
          },
          {
            id: 'm9-y1-q4-r2',
            label: 'b) O–H kaynaklı hidrojen bağının dipol-dipol ve London’dan güçlü olduğunu belirttim.',
            points: 8,
          },
          {
            id: 'm9-y1-q4-r3',
            label: 'Hal değişiminde molekül içi bağların değil moleküller arası etkileşimlerin yenildiğini vurguladım.',
            points: 3,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Maddenin Hâlleri ve Bağ Etkisi' },
      },
      {
        id: 'm9-yaz-1-q5',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 5 — Nanoparçacıklar ve Ekolojik Sürdürülebilirlik',
        contextText:
          '1 kenarı 1 cm (10⁷ nm) olan küp şeklindeki katı bir katalizör, kenar uzunluğu 10 nm olan nanoküplere bölünüyor. Toplam kütle ve hacim sabit kalmaktadır.',
        diagram: {
          type: 'nano-cube',
          caption: 'Boyut Küçülmesi ve Yüzey Alanı / Hacim Değişimi',
          initialEdgeLabel: 'a = 1 cm (10⁷ nm)',
          subdividedEdgeLabel: 'a = 10 nm',
        },
        stem: 'a) Parçacık boyutu küçüldükçe toplam yüzey alanı/hacim oranının nasıl değiştiğini ve bunun kimyasal tepkime hızına/reaktifliğe etkisini açıklayınız.\nb) Bu özelliğin su arıtımında nasıl bir avantaj sağladığına ve doğaya kontrolsüz salınması hâlinde ne gibi bir ekolojik risk doğurabileceğine birer örnek veriniz.',
        answerPlaceholder:
          'a) Yüzey/hacim oranı ... ve kimyasal etki ...\nb) Avantaj örneği: ... | Ekolojik risk: ...',
        difficulty: 'tuzak',
        kazanim:
          'KİMYA 9.5.1 — Nanoboyutun yüzey alanı/hacim oranına etkisini ve ekolojik sürdürülebilirlik boyutlarını tartışır.',
        modelAnswer:
          'a) Toplam hacim sabit kalırken birim küpler küçüldükçe toplam yüzey alanı ve "yüzey alanı / hacim" oranı olağanüstü büyür. Yüzeydeki aktif atom sayısı arttığı için madde aynı kütlede çok daha hızlı ve verimli tepkime verir.\nb) Avantaj: Nano-filtreler veya nanokatalizörler sudaki ağır metalleri ve organik kirleticileri çok yüksek yüzey alanıyla hızla adsorbe ederek az malzemeyle su arıtımı sağlar. Risk: Atık suyla doğaya karışan serbest nanoparçacıklar yararlı toprak/su mikroorganizmalarına toksik etki yapabilir ve besin zincirinde birikebilir.',
        explanation:
          'TYMM 5. tema hem nanoboyutun fiziksel avantajını (yüzey/hacim artışı) hem de sürdürülebilirlik açısından risk-fayda dengesini birlikte sorgular.',
        commonTrap: 'Toplam kütlenin veya toplam hacmin küçülme sırasında değiştiğini yazmak (bölme işleminde kütle/hacim sabit, sadece yüzey alanı artar).',
        rubric: [
          {
            id: 'm9-y1-q5-r1',
            label: 'a) Hacim sabitken yüzey/hacim oranının arttığını ve aktif yüzey sayesinde verimin yükseldiğini yazdım.',
            points: 8,
          },
          {
            id: 'm9-y1-q5-r2',
            label: 'b) Su arıtımı veya katalizör tasarrufu gibi somut bir sürdürülebilir fayda örneği verdim.',
            points: 6,
          },
          {
            id: 'm9-y1-q5-r3',
            label: 'b) Ekosistemde biyobirikim veya yararlı mikroorganizmalara zarar gibi bir riski açıkladım.',
            points: 6,
          },
        ],
      },
    ],
  },
  {
    slug: '10-sinif-maarif-yazili-senaryo-1',
    trackId: '10-sinif',
    order: 5,
    unitTitle: 'OYSS Yazılıya Hazırlık • 100 Puan',
    title: '10. Sınıf Maarif Açık Uçlu Yazılı Provası',
    subtitle:
      'Stokiyometri, PV=nRT, Graham difüzyon, molarite ve atom ekonomisi üzerine 5 açık uçlu yazılı sorusu',
    format: 'yazili',
    isMaarif: true,
    durationMin: 40,
    labHref: '/lab/kimya',
    labLabel: 'Mol & Gaz Laboratuvarı',
    questions: [
      {
        id: 'm10-yaz-1-q1',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 1 — Tepkime Denkleştirme ve Sınırlayıcı Bileşen',
        contextText:
          'Kapalı bir tepkime kabına 1,5 mol propan (C₃H₈) gazı ile 6 mol oksijen (O₂) gazı konulup tam verimle yakılıyor. (C = 12, H = 1, O = 16 g/mol)',
        diagram: {
          type: 'reaction-vessel',
          caption: 'Stokiyometri & Sınırlayıcı Bileşen Reaktörü',
          mode: 'limiting',
          leftItems: ['1,5 mol C₃H₈(g)', '6,0 mol O₂(g)'],
          equation: 'Tam Verimli Yanma',
          rightLabel: '? L CO₂ (NK) + Artan Madde',
        },
        stem: 'a) Propanın yanma tepkimesini en küçük tam sayılarla denkleştiriniz.\nb) Hangi maddenin sınırlayıcı bileşen olduğunu gösterip artan gazın mol sayısını hesaplayınız.\nc) Oluşan CO₂ gazının normal koşullardaki (NK) hacmini litre cinsinden bulunuz.',
        answerPlaceholder:
          'a) ... C3H8 + ... O2 → ... CO2 + ... H2O\nb) Sınırlayıcı bileşen: ... | Artan: ...\nc) V(CO2) = ... L',
        difficulty: 'orta',
        kazanim:
          'KİMYA 10.1.3 — Tepkimeleri denkleştirir; sınırlayıcı bileşen, artan madde ve gaz hacmi hesaplar.',
        modelAnswer:
          'a) C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(s).\nb) 1,5 mol C₃H₈’in tamamını yakmak için 1,5 × 5 = 7,5 mol O₂ gerekir; elimizde yalnızca 6 mol O₂ vardır. Dolayısıyla O₂ sınırlayıcı bileşendir. Harcanan C₃H₈ = 6 / 5 = 1,2 mol olur → 1,5 − 1,2 = 0,3 mol C₃H₈ artar.\nc) 6 mol O₂ harcandığında oluşan CO₂ = 6 × (3/5) = 3,6 mol olur. NK’da hacmi: 3,6 × 22,4 = 80,64 L CO₂.',
        explanation:
          'Sınırlayıcı bileşeni bulmanın en güvenli yolu her maddenin mol sayısını denklem katsayısına bölüp küçük olanı seçmektir: 1,5/1 = 1,5 ve 6/5 = 1,2 → O₂ sınırlayıcıdır.',
        commonTrap: 'İlk olarak O₂’nin katsayısına bakmadan mol sayısı küçük olan 1,5 mol C₃H₈’i sınırlayıcı zannetmek.',
        rubric: [
          {
            id: 'm10-y1-q1-r1',
            label: 'a) Denklemi C₃H₈ + 5O₂ → 3CO₂ + 4H₂O şeklinde doğru denkleştirdim.',
            points: 5,
          },
          {
            id: 'm10-y1-q1-r2',
            label: 'b) Sınırlayıcı bileşenin O₂ olduğunu ve 0,3 mol C₃H₈ arttığını doğru hesapladım.',
            points: 8,
          },
          {
            id: 'm10-y1-q1-r3',
            label: 'c) 3,6 mol CO₂ oluştuğunu bulup 80,64 L hacmi doğru yazdım.',
            points: 7,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Mol Hesaplayıcıyı Kullan' },
      },
      {
        id: 'm10-yaz-1-q2',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 2 — İdeal Gaz Yasası ve Kinetik Yorum',
        contextText:
          'Sabit hacimli 11,2 litrelik çelik bir tankta 273 °C sıcaklıkta 16 gram CH₄ gazı bulunmaktadır. (CH₄ = 16 g/mol, R = 22,4/273 L·atm/mol·K)',
        diagram: {
          type: 'gas-apparatus',
          caption: 'Sabit Hacimli Çelik Tank Düzeneği',
          mode: 'fixed-tank',
          volumeLabel: 'V = 11,2 L',
          tempLabel: '273 °C',
          pressureLabel: 'P = ? atm',
          gasLabel: '16 g CH₄',
          extraNote: '+ 4 g He (Eklenen)',
        },
        stem: 'a) Tanktaki gazın basıncını atmosfer (atm) cinsinden hesaplayınız.\nb) Aynı tanka sabit sıcaklıkta 4 gram He gazı (He = 4 g/mol) eklenirse kaptaki toplam basınç ve CH₄’ün kısmi basıncı nasıl değişir? Gerekçesiyle açıklayınız.',
        answerPlaceholder:
          'a) n = ... mol, T = ... K → P = ...\nb) P_toplam: ... | P(CH4): ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 10.2.2 — İdeal gaz denklemini uygular ve sabit hacimli kapta kısmi basınç değişimini analiz eder.',
        modelAnswer:
          'a) n(CH₄) = 16 / 16 = 1 mol; T = 273 + 273 = 546 K.\nPV = nRT → P × 11,2 = 1 × (22,4/273) × 546 = 44,8 → P = 4 atm.\nb) Eklenen He = 4 / 4 = 1 mol. Sabit hacim ve sıcaklıkta gazın basıncı mol sayısı ile doğru orantılıdır: toplam mol 1 → 2 mol olduğundan P_toplam 4 atm’den 8 atm’ye çıkar (iki katına). Ancak kabın hacmi ve sıcaklığı ile CH₄’ün mol sayısı değişmediğinden CH₄’ün kısmi basıncı 4 atm olarak SABİT kalır.',
        explanation:
          'Sabit hacimli kaba başka bir ideal gaz eklendiğinde eklenen gaz kadar kısmi basınç artar; mevcut gazın kendi basıncı (P_i = n_iRT/V) değişmez.',
        commonTrap: 'Sıcaklığı Kelvin’e çevirmeden 273 °C olarak kullanmak (2 kat düşük sonuç çıkar).',
        rubric: [
          {
            id: 'm10-y1-q2-r1',
            label: 'a) Molü (1 mol) ve sıcaklığı (546 K) doğru çevirip P = 4 atm sonucunu buldum.',
            points: 10,
          },
          {
            id: 'm10-y1-q2-r2',
            label: 'b) Toplam basıncın 8 atm’ye çıktığını doğru gerekçelendirdim.',
            points: 5,
          },
          {
            id: 'm10-y1-q2-r3',
            label: 'b) CH₄ kısmi basıncının 4 atm olarak sabit kaldığını V, T, n(CH₄) sabitliğiyle açıkladım.',
            points: 5,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Gaz Yasaları Simülasyonu' },
      },
      {
        id: 'm10-yaz-1-q3',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 3 — Graham Difüzyon Yasası',
        contextText:
          '150 cm uzunluğundaki dereceli bir cam borunun A ucundan He gazı (M_A = 4 g/mol), B ucundan SO₂ gazı (M_A = 64 g/mol) aynı sıcaklıkta aynı anda gönderilmektedir.',
        diagram: {
          type: 'graham-tube',
          caption: 'Eş Zamanlı Gaz Difüzyon Düzeneği (Aynı T)',
          lengthCm: 150,
          leftGas: { label: 'He', molarMass: 4 },
          rightGas: { label: 'SO₂', molarMass: 64 },
        },
        stem: 'a) He gazının ortalama yayılma hızının SO₂ gazının hızına oranını (v_He / v_SO₂) hesaplayınız.\nb) İki gaz ilk kez A ucundan kaç cm uzakta karşılaşır? İşleminizi adım adım gösteriniz.',
        answerPlaceholder:
          'a) v_He / v_SO2 = karekök(...)\nb) Karşılaşma noktası A ucundan ... cm',
        difficulty: 'orta',
        kazanim:
          'KİMYA 10.2.3 — Graham difüzyon yasasıyla gaz hızlarını ve karşılaşma mesafesini hesaplar.',
        modelAnswer:
          'a) Aynı sıcaklıkta v_He / v_SO₂ = √(M_SO₂ / M_He) = √(64 / 4) = √16 = 4. Yani He, SO₂’den 4 kat hızlı yayılır.\nb) Aynı sürede aldıkları yollar hızlarıyla orantılıdır: He 4x yol alırken SO₂ x yol alır. Toplam yol 4x + x = 5x = 150 cm → x = 30 cm. He’nin A ucundan aldığı yol 4x = 120 cm’dir. Gazlar A ucundan 120 cm uzakta karşılaşır.',
        explanation:
          'Difüzyon hızı mol kütlesinin kareköküyle ters orantılıdır. 4 kat hız farkı, mesafenin 4:1 oranında paylaşılması demektir.',
        commonTrap: 'Karekök almayı unutup hız oranını doğrudan 64/4 = 16 almak veya SO₂ ucundan olan 30 cm mesafeyi A ucu diye yazmak.',
        rubric: [
          {
            id: 'm10-y1-q3-r1',
            label: 'a) Graham formülünü doğru yazıp v_He / v_SO₂ = 4 oranını buldum.',
            points: 10,
          },
          {
            id: 'm10-y1-q3-r2',
            label: 'b) 4x + x = 150 denklemini kurup x = 30 cm hesapladım.',
            points: 5,
          },
          {
            id: 'm10-y1-q3-r3',
            label: 'b) A ucundan olan mesafeyi 4x = 120 cm olarak doğru belirttim.',
            points: 5,
          },
        ],
      },
      {
        id: 'm10-yaz-1-q4',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 4 — Molarite ve Koligatif Özellikler',
        contextText:
          'Laboratuvarda 250 mL hacminde 0,4 M CaCl₂ sulu çözeltisi hazırlanacaktır. (CaCl₂ = 111 g/mol)',
        diagram: {
          type: 'beaker-mix',
          caption: 'Kaynama Noktası Karşılaştırılan Kaplar',
          beakers: [
            { label: 'Saf Su', volumeLabel: '1 atm', content: 'Tanecik: 0 M', color: 'cyan' },
            { label: '0,4 M C₆H₁₂O₆', volumeLabel: 'Moleküler', content: '0,4 M tanecik', color: 'amber' },
            { label: '0,4 M CaCl₂', volumeLabel: '250 mL', content: 'İyonik çözünme', color: 'emerald' },
          ],
        },
        stem: 'a) Bu çözeltiyi hazırlamak için kaç gram saf CaCl₂ katısı tartılmalıdır?\nb) Hazırlanan çözeltideki toplam iyon molaritesini (mol/L) bulunuz.\nc) Aynı sıcaklıkta saf su ile 0,4 M şeker (C₆H₁₂O₆) çözeltisi ve 0,4 M CaCl₂ çözeltisinin aynı dış basınçtaki kaynamaya başlama sıcaklıklarını büyükten küçüğe sıralayıp nedenini yazınız.',
        answerPlaceholder:
          'a) n = M × V = ... mol → m = ... g\nb) Toplam iyon derişimi: ...\nc) Kaynama noktası sıralaması ve gerekçesi: ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 10.3.2 — Molarite hesabı yapar ve koligatif kaynama noktası yükselmesini tanecik derişimiyle açıklar.',
        modelAnswer:
          'a) V = 250 mL = 0,25 L. n = 0,4 × 0,25 = 0,1 mol CaCl₂. Kütle: m = 0,1 × 111 = 11,1 g CaCl₂.\nb) CaCl₂(k) → Ca²⁺(suda) + 2Cl⁻(suda) şeklinde 3 iyon verir. [Ca²⁺] = 0,4 M, [Cl⁻] = 0,8 M → toplam iyon derişimi 1,2 M.\nc) Kaynama noktası sırası: 0,4 M CaCl₂ > 0,4 M C₆H₁₂O₆ > Saf su. Şeker moleküler çözündüğünden 0,4 M tanecik verirken CaCl₂ 1,2 M iyon verir; uçucu olmayan çözünmüş toplam tanecik derişimi arttıkça kaynama noktası daha çok yükselir.',
        explanation:
          'Koligatif özellikler çözünenin türüne değil çözeltideki toplam tanecik (iyon + molekül) derişimine bağlıdır.',
        commonTrap: 'Hacmi litreye çevirmeyi unutup 0,4 × 250 = 100 mol bulmak veya CaCl₂’nin 3 iyon verdiğini gözden kaçırmak.',
        rubric: [
          {
            id: 'm10-y1-q4-r1',
            label: 'a) 0,1 mol ve 11,1 g CaCl₂ hesapladım.',
            points: 7,
          },
          {
            id: 'm10-y1-q4-r2',
            label: 'b) Ca²⁺ + 2Cl⁻ ayrışmasını yazıp toplam iyon derişimini 1,2 M buldum.',
            points: 6,
          },
          {
            id: 'm10-y1-q4-r3',
            label: 'c) Kaynama noktası sıralamasını (CaCl₂ > Şeker > Su) toplam tanecik derişimiyle açıkladım.',
            points: 7,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Çözelti Hazırlama Tezgahı' },
      },
      {
        id: 'm10-yaz-1-q5',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 5 — Yeşil Kimya ve Atom Ekonomisi',
        contextText:
          'İstenen P ürünü iki farklı endüstriyel sentez yoluyla üretilebilmektedir:\n• 1. Yol: A + B → P + Yan Ürün  [M_A = 100, M_B = 60, M_P = 80 g/mol, M_Yan Ürün = 80 g/mol]\n• 2. Yol: X + Y → P  [M_X = 50, M_Y = 30, M_P = 80 g/mol] (Katalitik birleşme)',
        diagram: {
          type: 'atom-economy-flow',
          caption: 'Endüstriyel Sentez Rotaları Karşılaştırması',
          routes: [
            { title: '1. Yol (Geleneksel)', reactants: 'A (100) + B (60)', products: 'P (80) + Yan Ürün (80)', note: 'Atıklı' },
            { title: '2. Yol (Katalitik)', reactants: 'X (50) + Y (30)', products: 'P (80)', note: 'Yan Ürünsüz' },
          ],
        },
        stem: 'a) Her iki sentez yolu için yüzde atom ekonomisini (% Atom Ekonomisi = [İstenen Ürünün Mol Kütlesi / Tüm Girenlerin Toplam Mol Kütlesi] × 100) hesaplayınız.\nb) Yeşil Kimya ilkeleri açısından hangi yolun neden daha sürdürülebilir olduğunu en az 2 ilkeyle gerekçelendiriniz.',
        answerPlaceholder:
          'a) 1. Yol % Atom Ekonomisi = ...\n   2. Yol % Atom Ekonomisi = ...\nb) Tercih edilen yol ve Yeşil Kimya ilkeleri: ...',
        difficulty: 'temel',
        kazanim:
          'KİMYA 10.4.1 — Sentez yollarının yüzde atom ekonomisini hesaplar ve yeşil kimya ilkeleriyle kıyaslar.',
        modelAnswer:
          'a) 1. Yol: [80 / (100 + 60)] × 100 = (80 / 160) × 100 = %50.\n2. Yol: [80 / (50 + 30)] × 100 = (80 / 80) × 100 = %100.\nb) 2. Yol sürdürülebilirlik açısından üstündür; çünkü atom ekonomisi ilkesi gereği giren tüm atomlar istenen ürüne dönüşür (%100 verimli atom kullanımı) ve atık önleme ilkesi gereği hiç yan ürün/atık oluşmaz; ayrıca katalizör kullanımı enerji gereksinimini düşürür.',
        explanation:
          'EBA ve MEBİ yeşil kimya değerlendirmelerinde sayısal yüzde atom ekonomisi hesabı ile "Atık Önleme" / "Kataliz" ilkelerinin birlikte açıklanması beklenir.',
        commonTrap: 'Paydaya ürünün kütlesi yerine sadece A veya X’in kütlesini koymak (tüm girenlerin mol kütleleri toplamı paydaya yazılır).',
        rubric: [
          {
            id: 'm10-y1-q5-r1',
            label: 'a) 1. Yol için %50 ve 2. Yol için %100 atom ekonomisini doğru hesapladım.',
            points: 10,
          },
          {
            id: 'm10-y1-q5-r2',
            label: 'b) 2. Yolun seçilmesini "Atık Önleme" ve "Yüksek Atom Ekonomisi / Kataliz" ilkeleriyle açıkladım.',
            points: 10,
          },
        ],
      },
    ],
  },
  {
    slug: '11-sinif-maarif-yazili-senaryo-1',
    trackId: '11-sinif',
    order: 7,
    unitTitle: 'OYSS Yazılıya Hazırlık • 100 Puan',
    title: '11. Sınıf Maarif Açık Uçlu Yazılı Provası',
    subtitle:
      'Entalpi, deneysel hız denklemi, Kc–Qc dengesi, pH/Kçç ve yeşil hidrojen–mikroplastik senaryoları',
    format: 'yazili',
    isMaarif: true,
    durationMin: 40,
    labHref: '/lab/kimya',
    labLabel: 'Hız & Denge Simülatörü',
    questions: [
      {
        id: 'm11-yaz-1-q1',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 1 — Bağ Enerjileri ve Hess Yasası ile Entalpi',
        contextText:
          'H₂(g) + Cl₂(g) → 2HCl(g) tepkimesi için ortalama bağ enerjileri verilmiştir:\n• H–H: 436 kJ/mol\n• Cl–Cl: 242 kJ/mol\n• H–Cl: 431 kJ/mol',
        diagram: {
          type: 'enthalpy-profile',
          caption: 'Potansiyel Enerji – Tepkime Koordinatı Şeması',
          reactantsLabel: 'H₂(g) + Cl₂(g)',
          productsLabel: '2HCl(g)',
          bondNotes: ['H–H: 436 kJ/mol', 'Cl–Cl: 242 kJ/mol', 'H–Cl: 431 kJ/mol'],
          isExothermic: true,
        },
        stem: 'a) Bağ enerjilerini kullanarak tepkimenin standart entalpi değişimini (ΔH) hesaplayınız.\nb) Tepkimenin endotermik mi ekzotermik mi olduğunu belirtip 0,5 mol HCl(g) oluştuğunda açığa çıkan veya soğurulan ısıyı yazınız.',
        answerPlaceholder:
          'a) ΔH = Σ(Kırılan bağlar) − Σ(Oluşan bağlar) = ...\nb) Türü: ... | 0,5 mol HCl için ısı: ... kJ',
        difficulty: 'temel',
        kazanim:
          'KİMYA 11.1.2 — Bağ enerjileriyle tepkime entalpisi hesaplar ve ısı değişimini yorumlar.',
        modelAnswer:
          'a) ΔH = [BE(H–H) + BE(Cl–Cl)] − [2 × BE(H–Cl)] = (436 + 242) − (2 × 431) = 678 − 862 = -184 kJ.\nb) ΔH < 0 olduğu için tepkime ekzotermiktir. Denklemde 2 mol HCl oluşurken 184 kJ ısı açığa çıkar; 0,5 mol HCl oluştuğunda (184 / 2) × 0,5 = 46 kJ ısı açığa çıkar.',
        explanation:
          'Dikkat: Oluşum entalpilerinde (Ürün − Giren) yapılırken, bağ enerjilerinde daima (Kırılan Giren Bağları − Oluşan Ürün Bağları) formülü uygulanır.',
        commonTrap: 'Bağ enerjilerinde Ürün − Giren yapıp işareti +184 kJ (endotermik) bulmak!',
        rubric: [
          {
            id: 'm11-y1-q1-r1',
            label: 'a) Kırılan − Oluşan formülünü doğru kurup ΔH = -184 kJ buldum.',
            points: 10,
          },
          {
            id: 'm11-y1-q1-r2',
            label: 'b) Ekzotermik olduğunu belirtip 0,5 mol HCl için 46 kJ ısı açığa çıktığını hesapladım.',
            points: 10,
          },
        ],
      },
      {
        id: 'm11-yaz-1-q2',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 2 — Deneysel Başlangıç Hız Verileri Analizi',
        contextText:
          '2A(g) + B(g) → C(g) tepkimesi için sabit sıcaklıkta yapılan üç deneyin başlangıç hız verileri aşağıdadır.',
        diagram: {
          type: 'reaction-vessel',
          caption: 'Kimyasal Kinetik Deney Kurgusu',
          mode: 'limiting',
          leftItems: ['[A] değişimi', '[B] değişimi'],
          equation: '2A(g) + B(g) → C(g)',
          rightLabel: 'r = k · [A]ˣ · [B]ʸ',
          badge: 'Mertebe & k = ?',
        },
        table: {
          headers: ['Deney', '[A] (mol/L)', '[B] (mol/L)', 'Başlangıç Hızı (mol/L·s)'],
          rows: [
            ['1', '0,10', '0,10', '2,0 × 10⁻⁴'],
            ['2', '0,20', '0,10', '8,0 × 10⁻⁴'],
            ['3', '0,20', '0,20', '1,6 × 10⁻³'],
          ],
        },
        stem: 'a) Tepkimenin hız denklemini (r = k · [A]ˣ · [B]ʸ) deney verileriyle gerekçelendirerek bulunuz.\nb) Tepkimenin toplam derecesini (mertebesini) ve hız sabiti k’nın sayısal değerini birimiyle hesaplayınız.',
        answerPlaceholder:
          'a) Deney 1-2: ... | Deney 2-3: ... → r = ...\nb) Mertebe = ... | k = ... (birim: ...)',
        difficulty: 'orta',
        kazanim:
          'KİMYA 11.2.2 — Deneysel hız verilerinden hız bağıntısı, mertebe ve hız sabiti k’yı bulur.',
        modelAnswer:
          'a) Deney 1 ve 2’de [B] sabitken [A] 2 katına çıkınca hız 4 katına (8,0×10⁻⁴ / 2,0×10⁻⁴ = 4 = 2²) çıkmış → A’ya göre 2. dereceden. Deney 2 ve 3’te [A] sabitken [B] 2 katına çıkınca hız 1,6×10⁻³ / 8,0×10⁻⁴ = 2 katına (2¹) çıkmış → B’ye göre 1. dereceden. Hız denklemi: r = k · [A]² · [B].\nb) Toplam mertebe = 2 + 1 = 3. Deney 1 değerleriyle: 2,0×10⁻⁴ = k · (0,10)² · (0,10) = k · 10⁻³ → k = 0,2 L² / (mol²·s).',
        explanation:
          '3. mertebeden tepkimede k birimi Lⁿ⁻¹ / (molⁿ⁻¹·s) kuralından L²/(mol²·s) çıkar.',
        commonTrap: '2,0×10⁻⁴ ve 1,6×10⁻³ arasındaki üst farkını gözden kaçırıp 0,8 oran sanmak.',
        rubric: [
          {
            id: 'm11-y1-q2-r1',
            label: 'a) A’nın üssünü 2, B’nin üssünü 1 bulup r = k[A]²[B] denklemini yazdım.',
            points: 10,
          },
          {
            id: 'm11-y1-q2-r2',
            label: 'b) Mertebeyi 3 bulup k = 0,2 sayısal değerini doğru hesapladım.',
            points: 6,
          },
          {
            id: 'm11-y1-q2-r3',
            label: 'b) k hız sabitinin birimini L²·mol⁻²·s⁻¹ (L²/mol²·s) olarak doğru yazdım.',
            points: 4,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Hız Sabiti & Çarpışma Modülü' },
      },
      {
        id: 'm11-yaz-1-q3',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 3 — Kimyasal Denge, Qc–Kc Karşılaştırması ve Le Chatelier',
        contextText:
          '2 litrelik kapalı sabit hacimli bir kapta belirli bir T sıcaklığında:\n2SO₂(g) + O₂(g) ⇌ 2SO₃(g) + ısı  (Kc = 10)\ntepkimesi incelenmektedir. T anında kapta 2 mol SO₂, 1 mol O₂ ve 4 mol SO₃ gazları ölçülmüştür.',
        diagram: {
          type: 'reaction-vessel',
          caption: 'Denge Kabındaki T Anı Tanecik İçeriği',
          mode: 'equilibrium',
          volumeLabel: 'V = 2 L',
          leftItems: ['2 mol SO₂', '1 mol O₂', '4 mol SO₃'],
          equation: '2SO₂ + O₂ ⇌ 2SO₃ + ısı',
          rightLabel: 'Qc ? Kc (10)',
          badge: 'T Anı Yön Tayini',
        },
        stem: 'a) Bu anda tepkimenin dengede olup olmadığını Qc hesaplayarak belirleyiniz ve dengede değilse sistemin ne yöne kayacağını yazınız.\nb) Dengedeki sistemin sıcaklığı artırılırsa [SO₃] ve Kc değerinin nasıl değişeceğini Le Chatelier ilkesiyle açıklayınız.',
        answerPlaceholder:
          'a) [SO2] = ... M, [O2] = ... M, [SO3] = ... M → Qc = ... | Yön: ...\nb) Sıcaklık artınca [SO3]: ... | Kc: ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 11.3.2 — Tepkime kesri Qc ile denge yönünü tayin eder ve Le Chatelier ilkesini uygular.',
        modelAnswer:
          'a) Hacim V = 2 L olduğundan derişimler: [SO₂] = 2/2 = 1 M, [O₂] = 1/2 = 0,5 M, [SO₃] = 4/2 = 2 M.\nQc = [SO₃]² / ([SO₂]² · [O₂]) = 2² / (1² · 0,5) = 4 / 0,5 = 8.\nQc (8) < Kc (10) olduğundan sistem dengede değildir; Qc’nin büyüyerek 10’a ulaşması için tepkime ÜRÜNLER (sağa) yönüne kayar.\nb) Tepkime ekzotermiktir (ısı ürünlerdedir). Sıcaklık artırılırsa sistem artan ısıyı azaltmak için GİRENLER (sola) yönüne kayar; bu nedenle [SO₃] azalır ve Kc sayısal değeri KÜÇÜLÜR.',
        explanation:
          'Hem hacme bölme adımı hem de Kc’yi değiştiren tek etkenin sıcaklık olduğu kuralı bu sorunun temelidir.',
        commonTrap: '2 L’lik kap hacmine bölmeyi unutup doğrudan mol sayılarıyla Qc = 4²/(2²·1) = 4 bulmak.',
        rubric: [
          {
            id: 'm11-y1-q3-r1',
            label: 'a) Derişimleri 2 L’ye bölerek Qc = 8 hesapladım.',
            points: 8,
          },
          {
            id: 'm11-y1-q3-r2',
            label: 'a) Qc < Kc olduğu için dengenin ürünler (sağa) yönüne kayacağını belirttim.',
            points: 5,
          },
          {
            id: 'm11-y1-q3-r3',
            label: 'b) Ekzotermik tepkimede sıcaklık artışının sola kaydırdığını, [SO₃] ve Kc’nin azaldığını yazdım.',
            points: 7,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Le Chatelier Denge Simülatörü' },
      },
      {
        id: 'm11-yaz-1-q4',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 4 — Asit-Baz Nötralleşmesi ve pH Hesabı',
        contextText:
          '25 °C sıcaklıkta 200 mL 0,2 M HCl sulu çözeltisi ile 300 mL 0,1 M NaOH sulu çözeltisi tamamen karıştırılıyor.',
        diagram: {
          type: 'beaker-mix',
          caption: 'Kuvvetli Asit + Kuvvetli Baz Karışım Düzeneği',
          beakers: [
            { label: 'HCl(suda)', volumeLabel: '200 mL', content: '0,2 M Kuvvetli Asit', color: 'rose' },
            { label: 'NaOH(suda)', volumeLabel: '300 mL', content: '0,1 M Kuvvetli Baz', color: 'cyan' },
          ],
          resultLabel: 'V_toplam = 500 mL • pH = ?',
        },
        stem: 'a) Tepkime sonrasında hangi maddeden kaç mol arttığını hesaplayınız.\nb) Son çözeltinin toplam hacminde artan iyonun molaritesini ve 25 °C’deki pH değerini bulunuz.',
        answerPlaceholder:
          'a) n(H+) = ... mol, n(OH-) = ... mol → Artan: ...\nb) V_top = ... L → [H+] = ... M → pH = ...',
        difficulty: 'orta',
        kazanim:
          'KİMYA 11.4.2 — Kuvvetli asit ve baz karışımlarında artan maddeyi ve son pH değerini hesaplar.',
        modelAnswer:
          'a) n(H⁺) = 0,2 M × 0,2 L = 0,04 mol.\nn(OH⁻) = 0,1 M × 0,3 L = 0,03 mol.\nH⁺ + OH⁻ → H₂O tepkimesi birebir gerçekleştiğinden 0,03 mol OH⁻ tamamen tükenir; 0,04 − 0,03 = 0,01 mol H⁺ artar.\nb) Toplam hacim V_toplam = 200 + 300 = 500 mL = 0,5 L.\n[H⁺] = 0,01 mol / 0,5 L = 0,02 M (veya 2 × 10⁻² M).\npH = -log(2 × 10⁻²) = 2 − log 2 ≈ 2 − 0,30 = 1,70 (log 2 ≈ 0,3 alınarak).',
        explanation:
          'Önce mol sayıları çarpılarak bulunur, nötralleşmeden sonra artan mol TOPLAM hacme bölünür.',
        commonTrap: 'Artan 0,01 mol H⁺’yı ilk asit hacmi olan 0,2 L’ye bölmek (doğrusu toplam 0,5 L’ye bölmektir).',
        rubric: [
          {
            id: 'm11-y1-q4-r1',
            label: 'a) n(H⁺)=0,04 ve n(OH⁻)=0,03 mol bularak 0,01 mol H⁺ arttığını gösterdim.',
            points: 8,
          },
          {
            id: 'm11-y1-q4-r2',
            label: 'b) Toplam 0,5 L hacme bölerek [H⁺] = 0,02 M buldum.',
            points: 6,
          },
          {
            id: 'm11-y1-q4-r3',
            label: 'b) pH = -log(0,02) = 2 − log 2 (≈ 1,7) ifadesini doğru yazdım.',
            points: 6,
          },
        ],
        labHint: { href: '/lab/kimya', label: 'Titrasyon & pH Laboratuvarı' },
      },
      {
        id: 'm11-yaz-1-q5',
        questionType: 'open-ended',
        maxPoints: 20,
        contextTitle: 'Senaryo 5 — Yeşil Hidrojen Fermantasyonu ve Mikroplastik Etkileri',
        contextText:
          'EBA 11. Sınıf Sürdürülebilirlik teması iki güncel konuya odaklanmaktadır: (1) Organik atıklardan fermantasyon yoluyla yeşil hidrojen üretimi ve (2) mikroplastik (< 5 mm) / nanoplastik (< 100 nm) kirliliği.',
        diagram: {
          type: 'bioreactor-nanoplastic',
          caption: 'Sürdürülebilirlik Teması: Biyo-Hidrojen Reaktörü & Plastik Boyut Ölçeği',
          showBioreactor: true,
          showPlasticScale: true,
        },
        stem: 'a) Fermantasyon yöntemiyle üretilen hidrojenin (H₂) miktarını etkileyen en az 2 ortam faktörünü (sıcaklık, pH, O₂ varlığı, substrat vb.) ve bunların neden verimi değiştirdiğini açıklayınız.\nb) Mikroplastiklerin nanoplastiklere parçalanmasının sucul ekosisteme ve canlı sağlığına neden daha büyük bir tehdit oluşturduğunu 2 gerekçeyle yazınız.',
        answerPlaceholder:
          'a) Fermantasyon H2 miktarını etkileyen 2 faktör: ...\nb) Nanoplastiklerin ekolojik riskleri (2 gerekçe): ...',
        difficulty: 'temel',
        kazanim:
          'KİMYA 11.6.2 & 11.6.3 — Fermantasyonla yeşil hidrojen üretim faktörlerini ve mikroplastik/nanoplastik etkilerini değerlendirir.',
        modelAnswer:
          'a) (1) Ortamda O₂ varlığı: Karanlık fermantasyonda görevli hidrogenaz enzimleri oksijene duyarlı olduğundan serbest O₂ bulunması H₂ verimini keskin biçimde düşürür. (2) Sıcaklık ve pH: Optimum aralığın (ör. ~35–37 °C ve pH 5,5–6,5) dışına çıkıldığında bakteri metabolizması yavaşlar veya enzimler denatüre olarak H₂ üretimi durma noktasına gelir.\nb) (1) Nanoplastiklerin yüzey/hacim oranı çok büyük olduğundan ağır metaller ve toksik organik bileşikler yüzeylerinde yoğun biçimde adsorbe edilir. (2) 100 nm altındaki boyutları nedeniyle canlıların hücre zarlarını ve biyolojik bariyerleri daha kolay aşarak dokularda ve besin zincirinde biyobirikime yol açar.',
        explanation:
          'Hem süreç parametrelerinin biyokimyasal nedeni hem de nanoboyutun toksikolojik sonucu açık uçlu cevapta net ifade edilmelidir.',
        commonTrap: 'Yalnızca isim sayıp ("pH, sıcaklık" veya "çevreyi kirletir") neden-sonuç ilişkisi kurmamak.',
        rubric: [
          {
            id: 'm11-y1-q5-r1',
            label: 'a) H₂ fermantasyonunu etkileyen en az 2 faktörü nedenleriyle doğru açıkladım.',
            points: 10,
          },
          {
            id: 'm11-y1-q5-r2',
            label: 'b) Nanoplastiklerin artan adsorpsiyon yüzeyi ve hücre zarından geçiş/biyobirikim riskini yazdım.',
            points: 10,
          },
        ],
      },
    ],
  },
]
