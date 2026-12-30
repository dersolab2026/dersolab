import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { href: '/instructors', label: 'Eğitmenler' },
  { href: '/kocluk', label: 'Koçluk' },
  { href: '/lab', label: 'L.A.B.' },
  { href: '/testler/kimya', label: 'Testler' },
  { href: '/sss', label: 'SSS' },
] as const

export function SeoPageHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080B11]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/dersolab-mark.svg"
            alt="DersoLab"
            width={32}
            height={32}
            unoptimized
            priority
            className="h-8 w-8 object-contain"
          />
          <span className="text-lg font-black tracking-tight text-white">
            Derso<span className="text-orange-400">Lab</span>
          </span>
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-5 text-sm font-semibold text-slate-300 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/demo-ders"
          className="shrink-0 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 sm:px-4 sm:text-sm"
        >
          Ücretsiz Tanışma Dersi
        </Link>
      </div>
    </header>
  )
}
