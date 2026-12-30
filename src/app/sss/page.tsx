import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, CalendarCheck, Mail } from 'lucide-react'
import { SeoPageHeader } from '@/components/marketing/SeoPageHeader'

const TABAN = process.env.NEXT_PUBLIC_APP_URL ?? 'https://dersolab.com'

export const metadata: Metadata = {
  title: 'Sık Sorulan Sorular ve Sistem Karşılaştırması',
  description:
    'DersoLab nasıl çalışır? Ücretsiz tanışma dersi, yanmayan kredi sistemi, aboneliksiz yapı, eğitmen onayı ve veli takibi hakkında merak edilen tüm soruların net yanıtları.',
  alternates: {
    canonical: '/sss',
  },
}

const CREDIT_COMPARE = [
  { feature: 'Ödeme sıklığı', sub: 'Her ay otomatik çekim', dersolab: 'İhtiyaç oldukça tek seferlik kredi' },
  { feature: 'Kalan ders hakkı', sub: 'Dönem veya ay sonunda silinebilir', dersolab: 'Dönem sonuna kadar yanmaz' },
  { feature: 'Branş esnekliği', sub: 'Çoğunlukla sabit branş veya paket', dersolab: 'Tüm branşlarda ve koçlukta geçerli' },
  { feature: 'Başlangıç koşulu', sub: 'Uzun taahhüt veya kart kaydı', dersolab: 'Kartsız ücretsiz 1\'e 1 tanışma dersi' },
] as const

const FAQ_GROUPS = [
  {
    title: 'Ücretsiz Tanışma Dersi ve Başlangıç',
    items: [
      {
        q: 'Ücretsiz tanışma dersine nasıl başvurabilirim?',
        a: 'Ücretsiz tanışma dersi sayfasındaki formu 20 saniyede doldurarak sınıfını ve destek istediğin branşı seçersin. Başvuru için kredi kartı bilgisi veya önceden hesap açma şartı yoktur.',
      },
      {
        q: 'Tanışma dersinde tam olarak ne yapılır?',
        a: 'Onaylı eğitmen öğrencinin mevcut seviyesini, zorlandığı konu başlıklarını ve sınav hedefini değerlendirir. Görüşme sonunda öğrenciye uygun haftalık çalışma yönlendirmesi paylaşılır.',
      },
      {
        q: 'Tanışma dersinden sonra paket almak zorunlu mu?',
        a: 'Hayır. Memnun kalırsan ihtiyacın kadar ders kredisi alarak devam edersin; herhangi bir satın alma veya taahhüt zorunluluğu yoktur.',
      },
    ],
  },
  {
    title: 'Yanmayan Kredi ve Ödeme Modeli',
    items: [
      {
        q: 'DersoLab aylık abonelikle mi çalışır?',
        a: 'Hayır. DersoLab abonelik dayatmaz ve her ay kartından otomatik ücret çekmez. İstediğin zaman ihtiyacın kadar ders kredisi satın alırsın.',
      },
      {
        q: 'Satın aldığım krediler ay sonunda yanar mı?',
        a: 'Hayır. Kredilerin dönem sonuna kadar hesabında kalır. Sınav haftasında ara versen bile ders hakkın silinmez.',
      },
      {
        q: 'Aldığım krediyi hem özel derste hem koçlukta kullanabilir miyim?',
        a: 'Evet. Tek kredi bakiyesi tüm onaylı branş eğitmenlerinde ve bire bir eğitim koçluğu seanslarında geçerlidir.',
      },
    ],
  },
  {
    title: 'Canlı Dersler ve Eğitmenler',
    items: [
      {
        q: 'Canlı dersler nerede ve kaç dakika yapılır?',
        a: 'Dersler Google Meet entegrasyonu üzerinden bire bir canlı olarak işlenir. Standart bir ders seansı 40 dakika sürer ve eğitmenin müsaitlik takviminden tek tıkla planlanır.',
      },
      {
        q: 'Eğitmenler nasıl seçiliyor?',
        a: 'DersoLab açık ilan sitesi değildir. Platformdaki her eğitmen akademik geçmişi, branş hakimiyeti, müfredat deneyimi ve iletişim becerileri incelendikten sonra onaylanır.',
      },
      {
        q: 'Eğitmen değiştirmek istersem kredim yanar mı?',
        a: 'Hayır. Eğitmen değişim garantisi kapsamında kalan kredilerini dilediğin zaman farklı bir onaylı eğitmen veya başka bir branşla kullanabilirsin.',
      },
    ],
  },
  {
    title: 'Veli Takibi, Ücretsiz Araçlar ve İletişim',
    items: [
      {
        q: 'Veli hesabı neleri görebilir?',
        a: 'Veliler tek kullanımlık bağlantı koduyla bağlı öğrencinin ders katılımını, ödev durumunu ve kredi hareketlerini şeffafça takip eder. Öğrencinin kişisel koçluk günlüğü ve motivasyon notları öğrenciye özel kalır.',
      },
      {
        q: 'Ücretsiz araçlardan yararlanmak için ders almak gerekiyor mu?',
        a: 'Hayır. YKS/LGS hedef net simülatörü, 203 interaktif L.A.B. simülasyonu ve 157 kimya test sayfası tüm ziyaretçilere ücretsiz açıktır.',
      },
      {
        q: 'Sorularım için DersoLab ekibine nasıl ulaşabilirim?',
        a: 'Destek ve bilgi taleplerin için destek@dersolab.com adresine e-posta gönderebilirsin. Çalışma saatleri haftanın 7 günü 09:00 ile 23:00 arasındadır.',
      },
    ],
  },
] as const

export default function SssPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'DersoLab Sık Sorulan Sorular ve Sistem Karşılaştırması',
        description:
          'DersoLab ücretsiz tanışma dersi, yanmayan kredi sistemi, aboneliksiz yapı, eğitmen onayı ve veli takibi hakkında sık sorulan sorular.',
        url: `${TABAN}/sss`,
        inLanguage: 'tr-TR',
        isPartOf: {
          '@id': `${TABAN}/#website`,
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
            name: 'Sık Sorulan Sorular',
            item: `${TABAN}/sss`,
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
          <span className="font-semibold text-slate-200">Sık Sorulan Sorular</span>
        </nav>

        <section className="space-y-4">
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            DersoLab Sık Sorulan Sorular
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">
            Ücretsiz tanışma dersi, yanmayan kredi modeli, canlı ders işleyişi ve veli takibi hakkında
            öğrenci ve velilerin en sık sorduğu soruların net yanıtlarını aşağıda topladık.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Abonelikli Sistem vs DersoLab Yanmayan Kredi</h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3 font-semibold">Özellik</th>
                  <th className="px-4 py-3 font-semibold">Aylık Abonelikli Sistemler</th>
                  <th className="px-4 py-3 font-bold text-emerald-300">DersoLab Yanmayan Kredi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {CREDIT_COMPARE.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-4 py-3.5 font-semibold text-white">{row.feature}</td>
                    <td className="px-4 py-3.5 text-slate-300">{row.sub}</td>
                    <td className="bg-emerald-500/[0.06] px-4 py-3.5 font-semibold text-emerald-200">{row.dersolab}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-10">
          {FAQ_GROUPS.map((group) => (
            <section key={group.title} className="space-y-4">
              <h2 className="text-2xl font-bold text-white">{group.title}</h2>
              <div className="space-y-3">
                {group.items.map((item) => (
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
          ))}
        </div>

        <section className="rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-white/[0.03] p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Hâlâ Sorun Var mı?</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              İlk adım olarak kart bilgisi vermeden ücretsiz bire bir tanışma dersi alabilir veya
              doğrudan destek ekibimize yazabilirsin.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/demo-ders"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Ücretsiz Tanışma Dersi</span>
            </Link>
            <Link
              href="/online-ozel-ders/yks"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              YKS Online Özel Ders
            </Link>
            <Link
              href="/online-ozel-ders/kimya"
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Online Kimya Özel Ders
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>İletişim (destek@dersolab.com)</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
