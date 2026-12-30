'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  FlaskConical,
  BookOpen,
  Zap,
  Calculator,
  Dna,
  Globe2,
  Languages,
  Home,
  ArrowRight,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Tv,
  FileCheck2,
} from 'lucide-react'
import { isSoundMuted, toggleSound, playClickSound } from '@/lib/soundFx'

export type BranchId = 'kimya' | 'turkce' | 'fizik' | 'matematik' | 'biyoloji' | 'sosyal' | 'ingilizce'

interface BranchNavHeaderProps {
  currentBranch?: BranchId
}

export const BRANCHES = [
  {
    id: 'kimya' as BranchId,
    name: 'KimyaLab',
    href: '/lab/kimya',
    icon: FlaskConical,
    color: 'from-cyan-500 to-teal-400',
    borderActive: 'border-cyan-500/50 text-cyan-300 bg-cyan-950/40',
    accentColor: 'text-cyan-400',
    tag: '3D Atom & Titrasyon',
  },
  {
    id: 'turkce' as BranchId,
    name: 'TürkçeLab',
    href: '/lab/turkce',
    icon: BookOpen,
    color: 'from-amber-500 to-orange-400',
    borderActive: 'border-amber-500/50 text-amber-300 bg-amber-950/40',
    accentColor: 'text-amber-400',
    tag: 'Bionic Hız & TDK',
  },
  {
    id: 'fizik' as BranchId,
    name: 'FizikLab',
    href: '/lab/fizik',
    icon: Zap,
    color: 'from-blue-500 to-cyan-400',
    borderActive: 'border-blue-500/50 text-blue-300 bg-blue-950/40',
    accentColor: 'text-blue-400',
    tag: 'Optik, Atış & Devre',
  },
  {
    id: 'matematik' as BranchId,
    name: 'MatematikLab',
    href: '/lab/matematik',
    icon: Calculator,
    color: 'from-violet-500 to-indigo-400',
    borderActive: 'border-violet-500/50 text-violet-300 bg-violet-950/40',
    accentColor: 'text-violet-400',
    tag: '5-12. Sınıf Geometri & Cebir',
  },
  {
    id: 'biyoloji' as BranchId,
    name: 'BiyolojiLab',
    href: '/lab/biyoloji',
    icon: Dna,
    color: 'from-emerald-500 to-teal-400',
    borderActive: 'border-emerald-500/50 text-emerald-300 bg-emerald-950/40',
    accentColor: 'text-emerald-400',
    tag: 'Punnett & DNA Translasyon',
  },
  {
    id: 'sosyal' as BranchId,
    name: 'SosyalLab',
    href: '/lab/sosyal',
    icon: Globe2,
    color: 'from-rose-500 to-amber-400',
    borderActive: 'border-rose-500/50 text-rose-300 bg-rose-950/40',
    accentColor: 'text-rose-400',
    tag: 'Türkiye Atlası & Tarih',
  },
  {
    id: 'ingilizce' as BranchId,
    name: 'İngilizceLab',
    href: '/lab/ingilizce',
    icon: Languages,
    color: 'from-sky-500 to-indigo-500',
    borderActive: 'border-sky-500/50 text-sky-300 bg-sky-950/40',
    accentColor: 'text-sky-400',
    tag: '5-12. Sınıf MEB & LGS/YDT',
  },
]

export function BranchNavHeader({ currentBranch }: BranchNavHeaderProps) {
  const [muted, setMuted] = React.useState(false)
  const [isFullscreen, setIsFullscreen] = React.useState(false)

  React.useEffect(() => {
    setMuted(isSoundMuted())

    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFsChange)
    return () => document.removeEventListener('fullscreenchange', handleFsChange)
  }, [])

  const handleToggleFullscreen = () => {
    playClickSound()
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
    } else {
      document.exitFullscreen().catch(() => {})
    }
  }

  const handleToggleSound = () => {
    const next = toggleSound()
    setMuted(next)
    if (!next) playClickSound()
  }

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07090E]/85 border-b border-slate-800/80">
      <div className="max-w-[1440px] mx-auto px-2.5 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2 lg:gap-3">
          
          {/* Logo -> Hesabımın Ana Sayfası (/dashboard) */}
          <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 group transition-opacity hover:opacity-95 shrink-0"
              title="Hesabımın Ana Sayfasına (Dashboard) Dön"
            >
              <Image
                src="/dersolab-mark.svg"
                alt="DersoLab"
                width={36}
                height={36}
                unoptimized
                className="w-8 h-8 object-contain drop-shadow-md group-hover:scale-110 transition-transform shrink-0"
                priority
              />
              <div className="flex items-baseline gap-1.5">
                <div className="flex items-baseline">
                  <span className="text-base sm:text-lg font-black tracking-tight text-white">Derso</span>
                  <span className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    Lab
                  </span>
                </div>
                <span className="text-[10px] font-black tracking-widest px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase">
                  L.A.B.
                </span>
              </div>
            </Link>

            <span className="hidden xl:inline-block text-slate-700 text-sm">/</span>

            <Link
              href="/lab"
              title="L.A.B. Simülasyon Merkezi"
              className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                !currentBranch
                  ? 'text-cyan-300 bg-cyan-950/50 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>L.A.B. Merkezi</span>
            </Link>
          </div>

          {/* Quick Branch Tabs - Compact to fit all cleanly */}
          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            {BRANCHES.map((b) => {
              const Icon = b.icon
              const isActive = currentBranch === b.id
              return (
                <Link
                  key={b.id}
                  href={b.href}
                  className={`flex items-center gap-1 px-2 py-1 xl:px-2.5 xl:py-1.5 rounded-lg xl:rounded-xl text-[11px] xl:text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                    isActive
                      ? b.borderActive + ' shadow-md'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? b.accentColor : 'text-slate-500'}`} />
                  <span>{b.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Presentation Mode / Akıllı Tahta, Testler, Sound Toggle & Panelime Dön */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href={currentBranch === 'kimya' ? '/testler/kimya' : '/testler'}
              title="Kimya Konu Testleri & Deneme Merkezi"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-[11px] font-bold text-emerald-300 transition-colors whitespace-nowrap"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Testler</span>
            </Link>

            {/* Akıllı Tahta / Sınıf Sunum Modu */}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? 'Tam Ekrandan Çık' : 'Akıllı Tahta / Tam Ekran Modu (MEB / Fatih Uyumlu)'}
              className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold ${
                isFullscreen
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800/80 border-slate-800'
              }`}
              aria-label="Akıllı Tahta Modu"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-amber-400" />
              ) : (
                <Tv className="w-4 h-4 text-cyan-400" />
              )}
              <span className="hidden md:inline text-[11px] font-bold">
                {isFullscreen ? 'Tahtadan Çık' : 'Akıllı Tahta'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleSound}
              title={muted ? 'Sesi Aç (Web Audio)' : 'Sesi Kapat'}
              className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-800/80 border border-slate-800 transition-colors cursor-pointer shrink-0"
              aria-label={muted ? 'Sesi Aç' : 'Sesi Kapat'}
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-slate-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-amber-400" />
              )}
            </button>

            <Link
              href="/dashboard"
              className="text-[11px] sm:text-xs font-bold text-slate-200 hover:text-white transition-all flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:border-cyan-500/50 hover:bg-slate-800 shadow-sm whitespace-nowrap"
              title="Hesabımın Ana Sayfasına (Dashboard) Dön"
            >
              <span>Panelime Dön</span>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
            </Link>
          </div>

        </div>
      </div>
    </header>
  )
}
