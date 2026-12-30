'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  FlaskConical,
  Home,
  Search,
  Target,
  Trophy,
} from 'lucide-react'
import {
  ALL_KIMYA_TESTS,
  KIMYA_STATS,
  KIMYA_TRACKS,
  getTestsByTrack,
} from '@/data/tests/kimya'
import type { KimyaTrackId, QuizSet, TestTier, TymmSpiralTheme } from '@/data/tests/types'
import { ChemText } from './ChemText'

const TIER_BUTTON_STYLES: Record<
  TestTier,
  { label: string; badge: string; box: string }
> = {
  kolay: {
    label: 'Kolay',
    badge: 'text-emerald-300',
    box: 'border-emerald-500/35 bg-emerald-950/25 hover:bg-emerald-500/20 hover:border-emerald-400/70',
  },
  orta: {
    label: 'Orta',
    badge: 'text-amber-300',
    box: 'border-amber-500/35 bg-amber-950/25 hover:bg-amber-500/20 hover:border-amber-400/70',
  },
  zor: {
    label: 'Zor',
    badge: 'text-rose-300',
    box: 'border-rose-500/35 bg-rose-950/25 hover:bg-rose-500/20 hover:border-rose-400/70',
  },
}

const TIER_ORDER: Record<TestTier, number> = { kolay: 0, orta: 1, zor: 2 }

const TYMM_THEME_STYLES: Record<TymmSpiralTheme, string> = {
  Etkileşim: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  Çeşitlilik: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35',
  Sürdürülebilirlik: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
}

const TYMM_THEMES: TymmSpiralTheme[] = ['Etkileşim', 'Çeşitlilik', 'Sürdürülebilirlik']

export const KIMYA_PROGRESS_STORAGE_KEY = 'dersolab_kimya_test_progress_v1'

export interface StoredTestProgress {
  bestPercent: number
  bestCorrect: number
  totalQuestions: number
  lastCorrect: number
  lastWrong: number
  lastBlank: number
  lastCompletedAt: string
}

const ACCENT_STYLES: Record<
  'cyan' | 'emerald' | 'violet' | 'amber' | 'orange' | 'rose',
  { tabActive: string; pill: string; border: string; bar: string; text: string }
> = {
  cyan: {
    tabActive: 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.18)]',
    pill: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    border: 'hover:border-cyan-500/45',
    bar: 'bg-cyan-400',
    text: 'text-cyan-300',
  },
  emerald: {
    tabActive: 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200 shadow-[0_0_20px_rgba(16,185,129,0.18)]',
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    border: 'hover:border-emerald-500/45',
    bar: 'bg-emerald-400',
    text: 'text-emerald-300',
  },
  violet: {
    tabActive: 'border-violet-500/60 bg-violet-500/15 text-violet-200 shadow-[0_0_20px_rgba(139,92,246,0.18)]',
    pill: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    border: 'hover:border-violet-500/45',
    bar: 'bg-violet-400',
    text: 'text-violet-300',
  },
  amber: {
    tabActive: 'border-amber-500/60 bg-amber-500/15 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.18)]',
    pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    border: 'hover:border-amber-500/45',
    bar: 'bg-amber-400',
    text: 'text-amber-300',
  },
  orange: {
    tabActive: 'border-orange-500/60 bg-orange-500/15 text-orange-200 shadow-[0_0_20px_rgba(249,115,22,0.18)]',
    pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    border: 'hover:border-orange-500/45',
    bar: 'bg-orange-400',
    text: 'text-orange-300',
  },
  rose: {
    tabActive: 'border-rose-500/60 bg-rose-500/15 text-rose-200 shadow-[0_0_20px_rgba(244,63,94,0.18)]',
    pill: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    border: 'hover:border-rose-500/45',
    bar: 'bg-rose-400',
    text: 'text-rose-300',
  },
}

interface TestHubClientProps {
  initialTrack?: KimyaTrackId
}

export function TestHubClient({ initialTrack = '9-sinif' }: TestHubClientProps) {
  const [activeTrack, setActiveTrack] = useState<KimyaTrackId>(initialTrack)
  const [formatFilter, setFormatFilter] = useState<'all' | 'konu-tarama' | 'yazili' | 'deneme'>('all')
  const [tymmThemeFilter, setTymmThemeFilter] = useState<'all' | TymmSpiralTheme>('all')
  const [tierFilter, setTierFilter] = useState<'all' | TestTier>('all')
  const [query, setQuery] = useState('')
  const [progressMap, setProgressMap] = useState<Record<string, StoredTestProgress>>({})

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KIMYA_PROGRESS_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, StoredTestProgress>
        if (parsed && typeof parsed === 'object') setProgressMap(parsed)
      }
    } catch {
      // localStorage okunamazsa sessizce bos birak
    }
  }, [])

  const trackMeta = useMemo(
    () => KIMYA_TRACKS.find((t) => t.id === activeTrack) || KIMYA_TRACKS[0],
    [activeTrack]
  )
  const accent = ACCENT_STYLES[trackMeta.accent]

  const trackTests = useMemo(() => getTestsByTrack(activeTrack), [activeTrack])
  const hasTymmThemes = useMemo(() => trackTests.some((t) => Boolean(t.tymmTheme)), [trackTests])

  const filteredTests = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR')
    return trackTests.filter((t) => {
      if (formatFilter !== 'all' && t.format !== formatFilter) return false
      if (tymmThemeFilter !== 'all' && t.tymmTheme !== tymmThemeFilter) return false
      if (!q) return true
      return (
        t.title.toLocaleLowerCase('tr-TR').includes(q) ||
        t.unitTitle.toLocaleLowerCase('tr-TR').includes(q) ||
        t.subtitle.toLocaleLowerCase('tr-TR').includes(q) ||
        (t.tymmTheme ? t.tymmTheme.toLocaleLowerCase('tr-TR').includes(q) : false)
      )
    })
  }, [trackTests, formatFilter, tymmThemeFilter, query])

  type HubEntry =
    | { kind: 'unit'; unitKey: string; primary: QuizSet; tiers: QuizSet[] }
    | { kind: 'single'; test: QuizSet }

  const hubEntries = useMemo<HubEntry[]>(() => {
    const entries: HubEntry[] = []
    const unitMap = new Map<string, { primary: QuizSet; tiers: QuizSet[] }>()

    for (const t of filteredTests) {
      if (t.format === 'konu-tarama') {
        const key = t.unitSlug || t.slug
        let grp = unitMap.get(key)
        if (!grp) {
          grp = { primary: t, tiers: [] }
          unitMap.set(key, grp)
          entries.push({ kind: 'unit', unitKey: key, primary: grp.primary, tiers: grp.tiers })
        }
        grp.tiers.push(t)
        if (t.tier === 'orta') {
          grp.primary = t
        }
      } else {
        entries.push({ kind: 'single', test: t })
      }
    }

    for (const e of entries) {
      if (e.kind === 'unit') {
        e.tiers.sort((a, b) => {
          const ra = a.tier ? TIER_ORDER[a.tier] : 9
          const rb = b.tier ? TIER_ORDER[b.tier] : 9
          return ra - rb
        })
        const orta = e.tiers.find((x) => x.tier === 'orta')
        if (orta) e.primary = orta
      }
    }
    return entries
  }, [filteredTests])

  const trackCompletedCount = useMemo(
    () => trackTests.filter((t) => Boolean(progressMap[t.slug])).length,
    [trackTests, progressMap]
  )

  const totalCompletedCount = useMemo(
    () => ALL_KIMYA_TESTS.filter((t) => Boolean(progressMap[t.slug])).length,
    [progressMap]
  )

  return (
    <div className="min-h-screen bg-[#060b16] text-slate-100">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060b16]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <Image
                src="/dersolab-mark-512.png"
                alt="DersoLab"
                width={26}
                height={26}
                className="rounded-md"
              />
              <span className="font-black text-base tracking-tight">
                <span className="text-white">Derso</span>
                <span className="text-orange-400">Lab</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              <FlaskConical className="w-3.5 h-3.5" />
              Kimya Test &amp; Deneme Merkezi
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/lab/kimya"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>KimyaLab 3D Deneyleri</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Ana Sayfa</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Hero Overview */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-[#0b1326] to-slate-950 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-black tracking-wide uppercase bg-orange-500/15 text-orange-300 border border-orange-500/30">
                  9–10–11 Maarif TYMM • 12 • TYT • AYT
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700">
                  Yakında: Fizik, Biyoloji, Matematik &amp; LGS
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                Kimya Konu Testleri &amp; Online Deneme Merkezi
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                MEB Türkiye Yüzyılı Maarif Modeli (9–10–11. sınıf temaları) ve YKS (TYT–AYT) konu
                sıralamasına göre hazırlanmış 100% özgün soru havuzu. Canlı optik form, soru üzeri
                karalama kalemi, şık eleme ve KimyaLab 3D deney bağlantılarıyla üyeliksiz hemen çöz.
              </p>
            </div>

            {/* Stats Strip */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3 text-center">
                <div className="text-2xl font-black text-cyan-300">{KIMYA_STATS.totalSets}</div>
                <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Konu &amp; Deneme</div>
              </div>
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3 text-center">
                <div className="text-2xl font-black text-amber-300">{KIMYA_STATS.totalQuestions}</div>
                <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Çözümlü Soru</div>
              </div>
              <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-4 py-3 text-center">
                <div className="text-2xl font-black text-emerald-300">
                  {totalCompletedCount}/{KIMYA_STATS.totalSets}
                </div>
                <div className="text-[11px] font-semibold text-slate-400 mt-0.5">Tamamlanan</div>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Grade / Exam Track Tabs */}
        <section className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {KIMYA_TRACKS.map((track) => {
              const isSelected = track.id === activeTrack
              const st = ACCENT_STYLES[track.accent]
              const count = getTestsByTrack(track.id).length
              const qCount = getTestsByTrack(track.id).reduce((s, item) => s + item.questions.length, 0)
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => {
                    setActiveTrack(track.id)
                    setFormatFilter('all')
                    setTymmThemeFilter('all')
                    setTierFilter('all')
                  }}
                  className={`text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                    isSelected
                      ? st.tabActive
                      : 'border-slate-800 bg-slate-900/60 hover:bg-slate-900 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-85">
                      {track.badge}
                    </span>
                    <span className="text-[11px] font-bold opacity-80">{count} Set</span>
                  </div>
                  <div className="mt-1.5 font-extrabold text-sm sm:text-base">{track.label}</div>
                  <div className="text-[11px] opacity-75 mt-0.5">{qCount} Özgün Soru</div>
                </button>
              )
            })}
          </div>

          {/* Active Track Banner & Filters */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${accent.pill}`}>
                  {trackMeta.curriculumTag}
                </span>
                <span className="text-xs text-slate-400 font-semibold">
                  İlerleme: {trackCompletedCount}/{trackTests.length} tamamlandı
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">{trackMeta.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(['all', 'konu-tarama', 'yazili', 'deneme'] as const).map((fmt) => {
                if (fmt === 'yazili' && !trackTests.some((t) => t.format === 'yazili')) return null
                if (fmt === 'deneme' && !trackTests.some((t) => t.format === 'deneme')) return null
                const label =
                  fmt === 'all'
                    ? 'Tümü'
                    : fmt === 'konu-tarama'
                      ? 'Konu Testleri'
                      : fmt === 'yazili'
                        ? 'Açık Uçlu Yazılı'
                        : 'Branş Denemesi'
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      formatFilter === fmt
                        ? 'bg-white text-slate-950 border-white'
                        : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Konu veya tema ara..."
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/60 w-44 sm:w-52"
                />
              </div>
            </div>
          </div>

          {hasTymmThemes && (
            <div className="flex flex-wrap items-center gap-2 px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
                EBA TYMM Sarmal Teması:
              </span>
              <button
                type="button"
                onClick={() => setTymmThemeFilter('all')}
                className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  tymmThemeFilter === 'all'
                    ? 'bg-slate-100 text-slate-950 border-white'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                Tüm Temalar
              </button>
              {TYMM_THEMES.map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setTymmThemeFilter(theme)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    tymmThemeFilter === theme
                      ? `${TYMM_THEME_STYLES[theme]} ring-1 ring-white/40`
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  Tema: {theme}
                </button>
              ))}
            </div>
          )}

          {/* Tier Quick Highlight Bar */}
          <div className="flex flex-wrap items-center gap-2 px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
              Zorluk Seviyesi:
            </span>
            {(['all', 'kolay', 'orta', 'zor'] as const).map((tr) => {
              const active = tierFilter === tr
              const label =
                tr === 'all' ? 'Tüm Seviyeler (Kolay • Orta • Zor)' : TIER_BUTTON_STYLES[tr].label
              return (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setTierFilter(tr)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? tr === 'kolay'
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : tr === 'orta'
                          ? 'bg-amber-400 text-slate-950 border-amber-300'
                          : tr === 'zor'
                            ? 'bg-rose-500 text-white border-rose-400'
                            : 'bg-slate-100 text-slate-950 border-white'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Topic Unit Cards & Exam Cards Grid */}
        {hubEntries.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-slate-400 text-sm">
            Aramanızla eşleşen Kimya testi bulunamadı.
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hubEntries.map((entry) => {
              if (entry.kind === 'unit') {
                const { primary, tiers } = entry
                const totalUnitQ = tiers.reduce((acc, item) => acc + item.questions.length, 0)
                const doneTierCount = tiers.filter((item) => Boolean(progressMap[item.slug])).length
                return (
                  <div
                    key={entry.unitKey}
                    className={`group rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-col justify-between transition-all ${accent.border}`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-950 border border-slate-800 text-xs font-black text-slate-300">
                            {String(primary.order).padStart(2, '0')}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                              primary.isMaarif
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : accent.pill
                            }`}
                          >
                            {primary.isMaarif ? 'Maarif TYMM' : 'Konu Tarama'}
                          </span>
                          {primary.tymmTheme && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${TYMM_THEME_STYLES[primary.tymmTheme]}`}
                            >
                              Tema: {primary.tymmTheme}
                            </span>
                          )}
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                            doneTierCount === tiers.length
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          {doneTierCount === tiers.length && <CheckCircle2 className="w-3 h-3" />}
                          {doneTierCount}/{tiers.length} Seviye
                        </span>
                      </div>

                      <div>
                        <div className={`text-[11px] font-bold uppercase tracking-wider ${accent.text}`}>
                          <ChemText text={primary.unitTitle} />
                        </div>
                        <h2 className="mt-1 text-base sm:text-lg font-extrabold text-white leading-snug">
                          <ChemText text={primary.title} />
                        </h2>
                        <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                          <ChemText text={primary.subtitle} />
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                          {tiers.length} Test • {totalUnitQ} Soru
                        </span>
                        <span className="inline-flex items-center gap-1 text-cyan-300/90">
                          <Target className="w-3.5 h-3.5" />
                          {primary.labLabel}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        {tiers.map((tierSet) => {
                          const tr = tierSet.tier || 'orta'
                          const st = TIER_BUTTON_STYLES[tr]
                          const prog = progressMap[tierSet.slug]
                          const dimmed = tierFilter !== 'all' && tierFilter !== tr
                          return (
                            <Link
                              key={tierSet.slug}
                              href={`/testler/kimya/${tierSet.slug}`}
                              className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-all ${st.box} ${
                                tierFilter === tr ? 'ring-2 ring-white/55' : ''
                              } ${dimmed ? 'opacity-40' : ''}`}
                            >
                              <span className={`text-xs font-black ${st.badge}`}>{st.label}</span>
                              <span className="text-[10px] font-semibold text-slate-300 mt-0.5">
                                {tierSet.questions.length} Soru • {tierSet.durationMin} dk
                              </span>
                              {prog && (
                                <span className="mt-1 px-1.5 py-0.2 rounded bg-emerald-500/20 text-[10px] font-black text-emerald-300">
                                  %{prog.bestPercent}
                                </span>
                              )}
                            </Link>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )
              }

              const test = entry.test
              const prog = progressMap[test.slug]
              const isDeneme = test.format === 'deneme'
              const isYazili = test.format === 'yazili'
              return (
                <div
                  key={test.slug}
                  className={`group rounded-2xl border bg-slate-900/80 p-5 flex flex-col justify-between transition-all ${
                    isDeneme
                      ? 'border-orange-500/45 bg-gradient-to-br from-orange-950/25 via-slate-900 to-slate-950'
                      : isYazili
                        ? 'border-violet-500/45 bg-gradient-to-br from-violet-950/25 via-slate-900 to-slate-950'
                        : `border-slate-800 ${accent.border}`
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-950 border border-slate-800 text-xs font-black text-slate-300">
                          {String(test.order).padStart(2, '0')}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            isDeneme
                              ? 'bg-orange-500/20 text-orange-300 border-orange-500/40'
                              : isYazili
                                ? 'bg-violet-500/20 text-violet-300 border-violet-500/40'
                                : accent.pill
                          }`}
                        >
                          {isDeneme
                            ? 'Süreli Deneme'
                            : isYazili
                              ? 'OYSS Açık Uçlu • 100 Puan'
                              : 'Konu Tarama'}
                        </span>
                      </div>

                      {prog && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          %{prog.bestPercent}
                        </span>
                      )}
                    </div>

                    <div>
                      <div className={`text-[11px] font-bold uppercase tracking-wider ${accent.text}`}>
                        <ChemText text={test.unitTitle} />
                      </div>
                      <h2 className="mt-1 text-base sm:text-lg font-extrabold text-white leading-snug">
                        <ChemText text={test.title} />
                      </h2>
                      <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                        <ChemText text={test.subtitle} />
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                        {isYazili ? `100 Puan • ${test.questions.length} Açık Uçlu` : `${test.questions.length} Soru`}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {test.durationMin} dk
                      </span>
                      <span className="inline-flex items-center gap-1 text-cyan-300/90">
                        <Target className="w-3.5 h-3.5" />
                        {test.labLabel}
                      </span>
                    </div>

                    <Link
                      href={`/testler/kimya/${test.slug}`}
                      className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-black transition-all ${
                        isDeneme
                          ? 'bg-orange-500 hover:bg-orange-400 text-slate-950 shadow-lg shadow-orange-500/20'
                          : isYazili
                            ? 'bg-violet-500 hover:bg-violet-400 text-slate-950 shadow-lg shadow-violet-500/20'
                            : 'bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-white'
                      }`}
                    >
                      {isDeneme ? (
                        <>
                          <Trophy className="w-4 h-4" />
                          <span>Denemeyi Başlat</span>
                        </>
                      ) : isYazili ? (
                        <>
                          <FileText className="w-4 h-4" />
                          <span>{prog ? 'Yazılıyı Tekrarla' : 'Yazılı Provasını Başlat'}</span>
                        </>
                      ) : (
                        <span>{prog ? 'Tekrar Çöz' : 'Testi Çöz'}</span>
                      )}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </section>
        )}
      </main>
    </div>
  )
}
