import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  Calculator,
  CalendarCheck,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Mail,
  Users,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Başla — Ücretsiz Tanışma Dersi ve Araçlar',
  description:
    'Kart bilgisi vermeden ücretsiz bire bir tanışma dersi al, hedef netini 10 saniyede hesapla ve MEB uyumlu 3D laboratuvar deneylerini ücretsiz keşfet.',
  alternates: {
    canonical: '/basla',
  },
}

const PRIMARY_LINKS = [
  {
    href: '/demo-ders',
    title: "Ücretsiz 1'e 1 Tanışma Dersi",
    description: '20 saniyede branşını seç, seviye tespiti ve kişisel plan oluştur.',
    badge: 'Kart Yok · Üyelik Zorunlu Değil',
    icon: CalendarCheck,
    featured: true,
  },
  {
    href: '/hesaplama',
    title: 'Hedef Net ve Puan Simülatörü',
    description: 'Hedeflediğin üniversite veya lise için kaç net lazım? 10 saniyede hesapla.',
    badge: null,
    icon: Calculator,
    featured: false,
  },
  {
    href: '/lab',
    title: 'Ücretsiz 3D Ders Laboratuvarı (L.A.B.)',
    description:
      'MEB Maarif Modeli uyumlu 203 interaktif deney: Kimya, Fizik, Biyoloji, Matematik ve daha fazlası.',
    badge: null,
    icon: FlaskConical,
    featured: false,
  },
] as const

const SECONDARY_LINKS = [
  {
    href: '/testler/kimya',
    title: 'Kimya Testleri',
    icon: ClipboardCheck,
  },
  {
    href: '/instructors',
    title: 'Onaylı Eğitmenler',
    icon: Users,
  },
  {
    href: '/kocluk',
    title: 'YKS & LGS Koçluk',
    icon: Compass,
  },
] as const

const SOCIAL_LINKS = [
  { label: 'SSS', href: '/sss' },
  { label: 'Instagram', href: 'https://www.instagram.com/dersolabegitim/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@dersolabegitim' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UC9YAcbRIPALgsMEjiORUEFQ' },
  { label: 'Ana Sayfa', href: '/' },
] as const

export default function BaslaPage() {
  return (
    <main className="min-h-screen w-full bg-[#080B11] text-slate-200 relative overflow-hidden font-sans flex flex-col items-center justify-center px-4 py-12 selection:bg-emerald-500 selection:text-slate-950">
      <div className="pointer-events-none absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative z-10 w-full max-w-lg space-y-6">
        <header className="text-center space-y-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 group"
          >
            <div className="relative h-11 w-11 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/dersolab-mark.svg"
                alt="DersoLab"
                fill
                sizes="44px"
                unoptimized
                priority
                className="object-contain"
              />
            </div>
            <span className="text-3xl font-black tracking-tight text-white">
              Derso
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Lab
              </span>
            </span>
          </Link>
          <p className="mx-auto max-w-sm text-sm font-medium text-slate-400 leading-relaxed">
            Zorunlu aylık abonelik yok. Kullanmadığın ders kredisi yanmaz.
          </p>
        </header>

        <section aria-label="Hızlı başlangıç bağlantıları" className="space-y-3.5">
          {PRIMARY_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.featured
                    ? 'group flex items-start gap-4 rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-500/18 via-teal-500/10 to-white/[0.03] p-5 shadow-[0_8px_32px_rgba(16,185,129,0.12)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:shadow-[0_12px_36px_rgba(16,185,129,0.2)]'
                    : 'group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/35 hover:bg-white/[0.06]'
                }
              >
                <div
                  className={
                    item.featured
                      ? 'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30'
                      : 'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300 ring-1 ring-white/10'
                  }
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  {item.badge ? (
                    <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-emerald-200">
                      {item.badge}
                    </span>
                  ) : null}
                  <h2 className="text-base font-bold text-white leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs font-normal text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <ChevronRight
                  className="mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </Link>
            )
          })}
        </section>

        <section
          aria-label="Diğer sayfalar"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
        >
          {SECONDARY_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex sm:flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3.5 text-center text-xs font-semibold text-slate-200 backdrop-blur-xl transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
              >
                <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{item.title}</span>
              </Link>
            )
          })}
        </section>

        <footer className="pt-2 border-t border-white/10 text-center space-y-3">
          <a
            href="mailto:destek@dersolab.com"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>destek@dersolab.com</span>
          </a>
          <nav
            aria-label="Sosyal medya ve ana sayfa"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-500"
          >
            {SOCIAL_LINKS.map((link) =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-slate-200 transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-200 transition-colors"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        </footer>
      </div>
    </main>
  )
}
