import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, FlaskConical, ClipboardCheck, CalendarCheck } from 'lucide-react'
import { SeoPageHeader } from '@/components/marketing/SeoPageHeader'

const TABAN = process.env.NEXT_PUBLIC_APP_URL ?? 'https://dersolab.com'

export const metadata: Metadata = {
  title: 'Online Kimya Özel Ders (TYT, AYT & 9-12. Sınıf)',
  description:
    'Onaylı kimya eğitmenleriyle bire bir online kimya özel ders. Zorunlu aylık abonelik yok, kredin yanmaz. 59 interaktif KimyaLab deneyi ve 157 ücretsiz testle desteklenir.',
  alternates: {
    canonical: '/online-ozel-ders/kimya',
  },
}

const SCOPE_ROWS = [
  {
    level: '9. Sınıf (Maarif)',
    topics: 'Kimya Hayattır, orbitaller ve kuantum sayıları, etkileşimler, hâller, nanoparçacıklar',
    goal: 'Okul sınavları ve güçlü TYT kimya temeli',
    tool: '9. Sınıf Kimya Testleri ve OYSS Yazılı Provası',
    href: '/testler/kimya',
  },
  {
    level: '10. Sınıf (Maarif)',
    topics: 'Kimyasal tepkimeler, mol kavramı, gazlar, çözeltiler, yeşil kimya',
    goal: 'Hesaplama pratiği ve soru çözüm hızı',
    tool: 'Mol ve Gazlar 3D Simülasyonları (KimyaLab)',
    href: '/lab/kimya',
  },
  {
    level: '11. Sınıf (Maarif)',
    topics: 'Enerji, hız, kimyasal denge, asit-baz, Kçç, yeşil hidrojen',
    goal: 'AYT sayısal temelini eksiksiz kurma',
    tool: 'Titrasyon ve Denge Deney Tezgâhı',
    href: '/lab/kimya',
  },
  {
    level: '12. Sınıf / AYT Kimya',
    topics: 'Elektrokimya, karbon kimyasına giriş, organik kimya, enerji kaynakları',
    goal: 'AYT net artışı ve ÖSYM tarzı soru çözümü',
    tool: 'AYT Kimya Kolay-Orta-Zor Test Serisi',
    href: '/testler/kimya',
  },
  {
    level: 'TYT Kimya',
    topics: 'Atom ve periyodik sistem, kimyasal türler, karışımlar, asit-baz-tuz',
    goal: '7 soruda tam net ve kavram tuzaklarını eleme',
    tool: 'TYT Kimya Testleri ve Hedef Net Simülatörü',
    href: '/hesaplama',
  },
] as const

const STEPS = [
  {
    num: '01',
    title: 'Ücretsiz Seviye Tespiti ve Tanışma Dersi',
    body: 'Kart bilgisi ve üyelik zorunluluğu olmadan branşını seçersin. Onaylı kimya eğitmeni eksik konularını ve sınav hedefini ilk görüşmede belirler.',
  },
  {
    num: '02',
    title: 'Kişiye Özel Kimya Konu Planı',
    body: 'Her öğrencinin temeli farklıdır. Mol kavramında takılanla organik kimya tekrar eden öğrenci aynı programa sokulmaz; haftalık plan hedefli olarak kurulur.',
  },
  {
    num: '03',
    title: '40 Dakika Canlı Ders ve 3D KimyaLab Desteği',
    body: 'Dersler Google Meet üzerinden bire bir işlenir. Orbitaller, titrasyon, gaz kanunları ve atom modelleri KimyaLab içindeki 59 etkileşimli deneyle somutlaştırılır.',
  },
  {
    num: '04',
    title: 'Konu Sonu Test ve Şeffaf Veli Takibi',
    body: 'Ders sonrası öğrenci ücretsiz konu testleriyle pekiştirme yapar. Veli kendi panelinden ders katılımını, ödev durumunu ve kredi hareketlerini doğrudan görür.',
  },
] as const

const FAQS = [
  {
    q: 'Online kimya özel ders için aylık abonelik zorunlu mu?',
    a: 'Hayır. DersoLab zorunlu aylık abonelik uygulamaz. İhtiyacın kadar ders kredisi alırsın; kullanmadığın krediler dönem sonuna kadar yanmaz ve istediğin zaman kullanılabilir.',
  },
  {
    q: 'İlk kimya tanışma dersi gerçekten ücretsiz mi?',
    a: 'Evet. Her öğrenci bir kez kart bilgisi vermeden ücretsiz bire bir tanışma dersi alabilir. Seviye tespiti yapılır ve süreçten memnun kalırsan devam edersin.',
  },
  {
    q: 'Kimya için aldığım ders kredilerini başka branşlarda kullanabilir miyim?',
    a: 'Evet. Satın aldığın krediler tek bir derse kilitlenmez. Kimya eksiğini kapattıktan sonra kalan kredilerini Matematik, Fizik, Biyoloji veya koçluk seanslarında değerlendirebilirsin.',
  },
  {
    q: 'Dersler Türkiye Yüzyılı Maarif Modeline uygun mu?',
    a: 'Evet. 9, 10 ve 11. sınıf içerikleri, açık uçlu yazılı provaları ve KimyaLab deneyleri MEB Türkiye Yüzyılı Maarif Modeli sarmal temalarına uygun şekilde hazırlanır.',
  },
  {
    q: 'Canlı ders dışında hangi ücretsiz kimya kaynakları var?',
    a: 'DersoLab üzerinde 59 etkileşimli KimyaLab deneyi, 8 gösteri simülasyonu, 3D Bohr atom modeli ve kolay-orta-zor seviyeli 157 ücretsiz kimya test sayfası bulunur.',
  },
] as const

export default function OnlineKimyaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: 'Online Kimya Özel Ders (TYT, AYT ve 9-12. Sınıf)',
        description:
          'Onaylı kimya eğitmenleriyle Google Meet üzerinden bire bir online kimya özel ders, 59 etkileşimli KimyaLab deneyi ve 157 ücretsiz test.',
        provider: {
          '@id': `${TABAN}/#organization`,
        },
        educationalLevel: ['9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf', 'TYT', 'AYT'],
        inLanguage: 'tr-TR',
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Ana Sayfa',
            item: TABAN,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Online Kimya Özel Ders',
            item: `${TABAN}/online-ozel-ders/kimya`,
          },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-200 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <SeoPageHeader />

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Sayfa konumu" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
          <Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-slate-500">Online Özel Ders</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-slate-200">Kimya</span>
        </nav>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-10">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Online Kimya Özel Ders (TYT, AYT ve Lise)
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">
            DersoLab online kimya özel ders programı; 9, 10, 11, 12. sınıf ile TYT ve AYT öğrencilerini
            onaylı kimya eğitmenleriyle Google Meet üzerinden 40 dakikalık bire bir canlı derslerde
            buluşturur. Zorunlu aylık abonelik uygulanmaz, alınan ders kredileri dönem sonuna kadar
            yanmaz ve ilk tanışma dersi kart bilgisi istenmeden tamamen ücretsiz yapılır.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/demo-ders?subject=Kimya"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Ücretsiz Kimya Tanışma Dersi Al</span>
            </Link>
            <Link
              href="/lab/kimya"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
            >
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>59 Ücretsiz KimyaLab Deneyi</span>
            </Link>
            <Link
              href="/testler/kimya"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Ücretsiz Kimya Testleri</span>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Sınıf ve Sınav Kapsamı</h2>
          <p className="text-sm text-slate-400">
            Tüm müfredat başlıkları okul yazılıları, Türkiye Yüzyılı Maarif Modeli ve ÖSYM sınav
            beklentilerine göre planlanır.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3 font-semibold">Seviye</th>
                  <th className="px-4 py-3 font-semibold">Öne Çıkan Konular</th>
                  <th className="px-4 py-3 font-semibold">Hedef</th>
                  <th className="px-4 py-3 font-semibold">Ücretsiz Destek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {SCOPE_ROWS.map((row) => (
                  <tr key={row.level} className="align-top">
                    <td className="px-4 py-3.5 font-bold text-white whitespace-nowrap">{row.level}</td>
                    <td className="px-4 py-3.5 text-slate-300">{row.topics}</td>
                    <td className="px-4 py-3.5 text-slate-300">{row.goal}</td>
                    <td className="px-4 py-3.5">
                      <Link href={row.href} className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-4">
                        {row.tool}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-bold text-white">DersoLab Kimya Dersi Nasıl İşler?</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-2"
              >
                <span className="font-mono text-xs font-bold text-emerald-300">ADIM {step.num}</span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <article
                key={item.q}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-2"
              >
                <h3 className="text-base font-bold text-white">{item.q}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-8 text-sm">
          <span className="text-slate-400">İlgili sayfalar:</span>
          <Link href="/online-ozel-ders/yks" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            YKS Online Özel Ders
          </Link>
          <Link href="/sss" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            Tüm Sorular ve Karşılaştırma
          </Link>
          <Link href="/hesaplama" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            Hedef Net Simülatörü
          </Link>
          <Link href="/instructors" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            Onaylı Eğitmenler
          </Link>
        </section>
      </main>
    </div>
  )
}
