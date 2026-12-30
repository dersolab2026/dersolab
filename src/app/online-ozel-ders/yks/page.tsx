import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, CalendarCheck, Calculator, Compass } from 'lucide-react'
import { SeoPageHeader } from '@/components/marketing/SeoPageHeader'

const TABAN = process.env.NEXT_PUBLIC_APP_URL ?? 'https://dersolab.com'

export const metadata: Metadata = {
  title: 'YKS Online Özel Ders ve Birebir Koçluk (TYT - AYT)',
  description:
    'YKS (TYT ve AYT) için zorunlu aylık abonelik olmadan bire bir online özel ders ve eğitim koçluğu. Yanmayan kredi sistemi, hedef net simülatörü ve ücretsiz tanışma dersi.',
  alternates: {
    canonical: '/online-ozel-ders/yks',
  },
}

const COMPARE_ROWS = [
  {
    criterion: 'Zorunlu aylık abonelik',
    dersolab: 'Yok',
    subPlatforms: 'Genellikle var',
    dershane: 'Yıllık peşin veya taksitli sözleşme',
    classifieds: 'Yok',
  },
  {
    criterion: 'Kullanılmayan dersin yanması',
    dersolab: 'Yanmaz, dönem boyu geçerli',
    subPlatforms: 'Ay sonunda yanabilir',
    dershane: 'Kaçırılan ders telafisi sınırlı',
    classifieds: 'Öğretmenle bireysel anlaşmaya bağlı',
  },
  {
    criterion: 'Eğitmen onay süreci',
    dersolab: 'DersoLab ekibi tarafından onaylı',
    subPlatforms: 'Platforma göre değişir',
    dershane: 'Kurum kadrosuyla sınırlı',
    classifieds: 'Açık ilan, doğrulama sınırlı',
  },
  {
    criterion: 'Branşlar arası kredi kullanımı',
    dersolab: 'Tüm TYT/AYT branşlarında ve koçlukta geçerli',
    subPlatforms: 'Çoğunlukla sabit paketli',
    dershane: 'Sabit sınıf programı',
    classifieds: 'Tek öğretmenle sınırlı',
  },
  {
    criterion: 'Veli takip şeffaflığı',
    dersolab: 'Özel veli paneli (katılım, ödev, kredi)',
    subPlatforms: 'Değişken',
    dershane: 'Sınırlı dönem raporu',
    classifieds: 'Yok',
  },
  {
    criterion: 'Ücretsiz simülasyon ve test desteği',
    dersolab: '203 L.A.B. deneyi, hedef net aracı ve testler',
    subPlatforms: 'Ek ücrete tabi olabilir',
    dershane: 'Genellikle basılı kaynak odaklı',
    classifieds: 'Yok',
  },
] as const

const ECOSYSTEM_CARDS = [
  {
    href: '/online-ozel-ders/kimya',
    title: 'Online Kimya Özel Ders',
    desc: 'TYT, AYT ve 9-12. sınıf kimya derslerini 59 KimyaLab deneyiyle destekle.',
  },
  {
    href: '/instructors',
    title: 'Onaylı Eğitmen Kadrosu',
    desc: 'Branşa göre eğitmenleri incele, uygun takvimden dersini planla.',
  },
  {
    href: '/kocluk',
    title: 'Birebir YKS Koçluğu',
    desc: 'Deneme net analizi, haftalık çalışma planı ve düzenli takip seansları.',
  },
  {
    href: '/lab',
    title: 'Ücretsiz 3D L.A.B.',
    desc: 'Kimya, Fizik, Biyoloji, Matematik, Türkçe ve Sosyal interaktif deneyleri.',
  },
  {
    href: '/testler/kimya',
    title: 'Ücretsiz Test Merkezi',
    desc: 'Kolay, orta ve zor seviyede 157 kimya testi ve yazılı provası.',
  },
  {
    href: '/hesaplama',
    title: 'TYT / AYT Net Simülatörü',
    desc: 'Hedeflediğin üniversite ve bölüm için gereken netleri 10 saniyede hesapla.',
  },
] as const

const FAQS = [
  {
    q: 'YKS hazırlığında ders kredisi alınca her ay otomatik ödeme çekilir mi?',
    a: 'Hayır. DersoLab otomatik yenilenen aylık abonelik kullanmaz. Yalnızca ihtiyaç duyduğun kadar kredi satın alırsın ve kalan kredilerin dönem sonuna kadar hesabında kalır.',
  },
  {
    q: 'TYT ve AYT için farklı eğitmenlerden ders alabilir miyim?',
    a: 'Evet. Tek bir kredi bakiyesiyle Matematik, Fizik, Kimya, Biyoloji, Türkçe ve diğer tüm branşlardaki onaylı eğitmenlerden bire bir ders planlayabilirsin.',
  },
  {
    q: 'Eğitmenle uyum sağlayamazsam ne olur?',
    a: 'DersoLab eğitmen değişim garantisi sunar. Kalan kredilerini herhangi bir kesinti olmadan farklı bir onaylı eğitmende veya başka bir branşta kullanabilirsin.',
  },
  {
    q: 'Veli olarak çocuğumun ders ve deneme sürecini takip edebilir miyim?',
    a: 'Evet. Veli hesabı üzerinden bağlı öğrencinin ders katılımı, ödev durumu ve kredi hareketleri şeffaf şekilde izlenebilir. Öğrencinin kişisel günlük notları kendisine özel kalır.',
  },
  {
    q: 'Başlamadan önce sistemi ücretsiz deneyebilir miyim?',
    a: 'Evet. Kart bilgisi girmeden ücretsiz bire bir tanışma dersi alabilir, aynı zamanda hedef net simülatörünü, L.A.B. deneylerini ve ücretsiz testleri hemen kullanabilirsin.',
  },
] as const

export default function OnlineYksPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'YKS Online Özel Ders ve Birebir Koçluk',
        serviceType: 'Online Eğitim ve Sınav Hazırlık Koçluğu',
        description:
          'TYT ve AYT öğrencileri için zorunlu aylık abonelik olmadan, yanmayan kredi sistemiyle bire bir online özel ders ve akademik koçluk hizmeti.',
        provider: {
          '@id': `${TABAN}/#organization`,
        },
        areaServed: 'TR',
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: `${TABAN}/demo-ders`,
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
            name: 'YKS Online Özel Ders',
            item: `${TABAN}/online-ozel-ders/yks`,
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
          <span className="font-semibold text-slate-200">YKS</span>
        </nav>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-10">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            YKS Online Özel Ders ve Birebir Koçluk
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">
            DersoLab, TYT ve AYT hazırlığındaki 11-12. sınıf ile mezun öğrencilere zorunlu aylık
            abonelik olmadan bire bir online özel ders ve eğitim koçluğu sunar. Alınan ders kredileri
            dönem sonuna kadar yanmaz, tüm branşlarda ve koçluk seanslarında kullanılabilir. Veliler
            süreci şeffaf panelden izler, ilk tanışma dersi ise kart bilgisi alınmadan ücretsiz yapılır.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/demo-ders"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Ücretsiz Tanışma Dersi Al</span>
            </Link>
            <Link
              href="/hesaplama"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>YKS Hedef Net Simülatörü</span>
            </Link>
            <Link
              href="/kocluk"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>YKS Eğitim Koçluğu</span>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">YKS Hazırlık Modelleri Karşılaştırması</h2>
          <p className="text-sm text-slate-400">
            Online özel ders platformu seçerken ödeme modeli, kredi esnekliği ve eğitmen onay
            süreci doğrudan bütçeni ve düzenli takibi etkiler.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3 font-semibold">Kriter</th>
                  <th className="px-4 py-3 font-bold text-emerald-300">DersoLab (Yanmayan Kredi)</th>
                  <th className="px-4 py-3 font-semibold">Abonelikli Platformlar</th>
                  <th className="px-4 py-3 font-semibold">Klasik Dershane</th>
                  <th className="px-4 py-3 font-semibold">Açık İlan Siteleri</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="px-4 py-3.5 font-semibold text-white">{row.criterion}</td>
                    <td className="px-4 py-3.5 font-semibold text-emerald-200 bg-emerald-500/[0.06]">{row.dersolab}</td>
                    <td className="px-4 py-3.5 text-slate-300">{row.subPlatforms}</td>
                    <td className="px-4 py-3.5 text-slate-300">{row.dershane}</td>
                    <td className="px-4 py-3.5 text-slate-300">{row.classifieds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">TYT ve AYT Destek Ekosistemi</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06]"
              >
                <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{card.desc}</p>
              </Link>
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
          <Link href="/online-ozel-ders/kimya" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            Online Kimya Özel Ders
          </Link>
          <Link href="/sss" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            Tüm Sorular
          </Link>
          <Link href="/hakkimizda" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">
            Hakkımızda
          </Link>
        </section>
      </main>
    </div>
  )
}
