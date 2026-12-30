'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Eraser,
  EyeOff,
  FileCheck2,
  FileText,
  FlaskConical,
  Maximize2,
  Minimize2,
  PenTool,
  RotateCcw,
  Square,
  Trash2,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import {
  OPTION_KEYS,
  type OptionKey,
  type QuizQuestion,
  type QuizSet,
  type TestTier,
  type TrackMeta,
  type TymmSpiralTheme,
} from '@/data/tests/types'
import { KIMYA_PROGRESS_STORAGE_KEY, type StoredTestProgress } from './TestHubClient'
import { QuestionDiagram } from './QuestionDiagram'
import { ChemText } from './ChemText'

const TIER_META: Record<TestTier, { label: string; pill: string; activeBtn: string }> = {
  kolay: {
    label: 'Kolay',
    pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    activeBtn: 'bg-emerald-500 text-slate-950 border-emerald-400',
  },
  orta: {
    label: 'Orta',
    pill: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
    activeBtn: 'bg-amber-400 text-slate-950 border-amber-300',
  },
  zor: {
    label: 'Zor',
    pill: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
    activeBtn: 'bg-rose-500 text-white border-rose-400',
  },
}

const CHEM_SYMBOLS = ['→', '⇌', 'ΔH', '°C', '²', '³', '⁺', '⁻', '·', '₂', '₃', '₄']

const TYMM_BADGE_STYLES: Record<TymmSpiralTheme, string> = {
  Etkileşim: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
  Çeşitlilik: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35',
  Sürdürülebilirlik: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
}

interface InteractiveTestRunnerProps {
  test: QuizSet
  trackMeta: TrackMeta
  nextTest?: QuizSet
  prevTest?: QuizSet
  unitTiers?: QuizSet[]
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'blank' | 'flagged'

const PEN_COLORS = [
  { id: 'amber', hex: '#f59e0b', label: 'Turuncu Kalem' },
  { id: 'cyan', hex: '#22d3ee', label: 'Camgöbeği Kalem' },
  { id: 'rose', hex: '#fb7185', label: 'Pembe Kalem' },
]

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function InteractiveTestRunner({
  test,
  trackMeta,
  nextTest,
  prevTest,
  unitTiers = [],
}: InteractiveTestRunnerProps) {
  const isYaziliTest = test.format === 'yazili'
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, OptionKey | undefined>>({})
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({})
  const [rubricChecks, setRubricChecks] = useState<Record<string, Record<string, boolean>>>({})
  const [flagged, setFlagged] = useState<Record<string, boolean>>({})
  const [eliminated, setEliminated] = useState<Record<string, Partial<Record<OptionKey, boolean>>>>({})
  const [zoomPct, setZoomPct] = useState(100)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [penActive, setPenActive] = useState(false)
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex)
  const [showMobileOptical, setShowMobileOptical] = useState(false)
  const [showFinishModal, setShowFinishModal] = useState(false)
  const [finished, setFinished] = useState(false)
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all')
  const [expandedReview, setExpandedReview] = useState<Record<string, boolean>>({})

  // Timing
  const totalExamSeconds = test.durationMin * 60
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  // Drawing canvas & textarea refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const questionBoxRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const isDrawingRef = useRef(false)
  const drawingsRef = useRef<Record<string, string>>({})

  const currentQuestion = test.questions[currentIdx]
  const isOpenEnded = currentQuestion.questionType === 'open-ended'
  const totalQ = test.questions.length

  // Tick timer while test is running
  useEffect(() => {
    if (finished) return
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [finished])

  // Track browser fullscreen changes
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  // Resize and restore drawing canvas on question change
  useEffect(() => {
    const canvas = canvasRef.current
    const box = questionBoxRef.current
    if (!canvas || !box || finished) return

    const rect = box.getBoundingClientRect()
    const w = Math.max(300, Math.round(rect.width))
    const h = Math.max(300, Math.round(rect.height))
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)

    const savedDataUrl = drawingsRef.current[currentQuestion.id]
    if (savedDataUrl) {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, w, h)
      }
      img.src = savedDataUrl
    }
  }, [currentIdx, currentQuestion.id, finished, zoomPct])

  const saveCurrentCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    try {
      drawingsRef.current[currentQuestion.id] = canvas.toDataURL('image/png')
    } catch {
      // ignore canvas serialization issues
    }
  }, [currentQuestion.id])

  const clearCurrentCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height)
    delete drawingsRef.current[currentQuestion.id]
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!penActive) return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.strokeStyle = penColor
    ctx.lineWidth = 2.6
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!penActive || !isDrawingRef.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.stroke()
  }

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    saveCurrentCanvas()
  }

  const goToQuestion = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= totalQ) return
    saveCurrentCanvas()
    setCurrentIdx(nextIdx)
  }

  const handleSelectAnswer = (qId: string, key: OptionKey) => {
    if (finished) return
    setAnswers((prev) => {
      if (prev[qId] === key) {
        const copy = { ...prev }
        delete copy[qId]
        return copy
      }
      return { ...prev, [qId]: key }
    })
  }

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => ({ ...prev, [qId]: !prev[qId] }))
  }

  const toggleEliminate = (qId: string, key: OptionKey) => {
    setEliminated((prev) => ({
      ...prev,
      [qId]: {
        ...(prev[qId] || {}),
        [key]: !prev[qId]?.[key],
      },
    }))
  }

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {})
    } else {
      document.exitFullscreen().catch(() => {})
    }
  }

  const stats = useMemo(() => {
    let correct = 0
    let wrong = 0
    let blank = 0
    for (const q of test.questions) {
      if (q.questionType === 'open-ended') continue
      const a = answers[q.id]
      if (!a) blank++
      else if (a === q.correctKey) correct++
      else wrong++
    }
    const percent = Math.round((correct / totalQ) * 100)
    const net = Number((correct - wrong / 4).toFixed(2))
    return { correct, wrong, blank, percent, net }
  }, [answers, test.questions, totalQ])

  const getQuestionEarnedPoints = useCallback(
    (q: QuizQuestion, checks: Record<string, Record<string, boolean>> = rubricChecks): number => {
      if (!q.rubric || q.rubric.length === 0) return 0
      const qChecks = checks[q.id] || {}
      return q.rubric.reduce((sum, item) => (qChecks[item.id] ? sum + item.points : sum), 0)
    },
    [rubricChecks]
  )

  const writtenStats = useMemo(() => {
    let earnedPoints = 0
    let maxTotalPoints = 0
    let writtenAnsweredCount = 0
    for (const q of test.questions) {
      const qMax = q.maxPoints ?? 20
      maxTotalPoints += qMax
      earnedPoints += getQuestionEarnedPoints(q)
      const textDone = Boolean((writtenAnswers[q.id] || '').trim().length > 0)
      const hasChecks = Boolean(q.rubric?.some((r) => rubricChecks[q.id]?.[r.id]))
      if (textDone || hasChecks) writtenAnsweredCount++
    }
    const writtenPercent = Math.round((earnedPoints / Math.max(1, maxTotalPoints)) * 100)
    return { earnedPoints, maxTotalPoints, writtenPercent, writtenAnsweredCount }
  }, [test.questions, writtenAnswers, rubricChecks, getQuestionEarnedPoints])

  const persistProgress = useCallback(
    (percentScore: number, correctOrPoints: number, correctForLast: number, wrongCount: number, blankCount: number) => {
      try {
        const raw = localStorage.getItem(KIMYA_PROGRESS_STORAGE_KEY)
        const map: Record<string, StoredTestProgress> = raw ? JSON.parse(raw) : {}
        const prev = map[test.slug]
        map[test.slug] = {
          bestPercent: Math.max(prev?.bestPercent || 0, percentScore),
          bestCorrect: Math.max(prev?.bestCorrect || 0, correctOrPoints),
          totalQuestions: totalQ,
          lastCorrect: correctForLast,
          lastWrong: wrongCount,
          lastBlank: blankCount,
          lastCompletedAt: new Date().toISOString(),
        }
        localStorage.setItem(KIMYA_PROGRESS_STORAGE_KEY, JSON.stringify(map))
      } catch {
        // ignore storage errors
      }
    },
    [test.slug, totalQ]
  )

  const toggleRubricCriterion = (qId: string, criterionId: string) => {
    setRubricChecks((prev) => {
      const next: Record<string, Record<string, boolean>> = {
        ...prev,
        [qId]: {
          ...(prev[qId] || {}),
          [criterionId]: !prev[qId]?.[criterionId],
        },
      }
      if (finished && isYaziliTest) {
        let earned = 0
        let maxTotal = 0
        for (const q of test.questions) {
          maxTotal += q.maxPoints ?? 20
          earned += getQuestionEarnedPoints(q, next)
        }
        const pct = Math.round((earned / Math.max(1, maxTotal)) * 100)
        persistProgress(pct, earned, earned, 0, totalQ - writtenStats.writtenAnsweredCount)
      }
      return next
    })
  }

  const insertChemSymbol = (qId: string, symbol: string) => {
    setWrittenAnswers((prev) => {
      const curr = prev[qId] || ''
      return { ...prev, [qId]: `${curr}${symbol}` }
    })
    textareaRef.current?.focus()
  }

  const completeTest = () => {
    saveCurrentCanvas()
    setShowFinishModal(false)
    setFinished(true)
    if (isYaziliTest) {
      persistProgress(
        writtenStats.writtenPercent,
        writtenStats.earnedPoints,
        writtenStats.earnedPoints,
        0,
        totalQ - writtenStats.writtenAnsweredCount
      )
    } else {
      persistProgress(stats.percent, stats.correct, stats.correct, stats.wrong, stats.blank)
    }
  }

  const resetTest = () => {
    setAnswers({})
    setWrittenAnswers({})
    setRubricChecks({})
    setFlagged({})
    setEliminated({})
    drawingsRef.current = {}
    setElapsedSeconds(0)
    setCurrentIdx(0)
    setFinished(false)
    setExpandedReview({})
    setReviewFilter('all')
  }

  const answeredCount = isYaziliTest
    ? writtenStats.writtenAnsweredCount
    : Object.values(answers).filter(Boolean).length
  const flaggedCount = Object.values(flagged).filter(Boolean).length
  const currentAnswer = answers[currentQuestion.id]

  // Remaining time countdown
  const remainingSeconds = Math.max(0, totalExamSeconds - elapsedSeconds)
  const timeDisplay = formatSeconds(remainingSeconds)
  const isLowTime = remainingSeconds > 0 && remainingSeconds <= 120

  // ── RESULTS VIEW ─────────────────────────────────────────────────────────────
  if (finished) {
    if (isYaziliTest) {
      return (
        <div className="min-h-screen bg-[#060b16] text-slate-100">
          <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-violet-300">
                  {trackMeta.label} • OYSS Açık Uçlu Yazılı Sonucu
                </div>
                <h1 className="text-base sm:text-lg font-black text-white">{test.title}</h1>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/testler/kimya"
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-colors"
                >
                  Test Merkezine Dön
                </Link>
                <button
                  type="button"
                  onClick={resetTest}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black bg-violet-500 hover:bg-violet-400 text-slate-950 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Tekrar Çöz</span>
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
            {/* 4 Written Exam KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl border border-violet-500/40 bg-violet-950/25 p-4">
                <div className="text-xs font-bold text-violet-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Toplam Puan
                </div>
                <div className="text-3xl font-black text-white mt-1">
                  {writtenStats.earnedPoints} / {writtenStats.maxTotalPoints}
                </div>
              </div>
              <div className="rounded-2xl border border-cyan-500/35 bg-cyan-950/20 p-4">
                <div className="text-xs font-bold text-cyan-300">Başarı Oranı</div>
                <div className="text-3xl font-black text-white mt-1">%{writtenStats.writtenPercent}</div>
              </div>
              <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-4">
                <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <FileText className="w-4 h-4" /> Cevaplanan Soru
                </div>
                <div className="text-3xl font-black text-white mt-1">
                  {writtenStats.writtenAnsweredCount} / {totalQ}
                </div>
              </div>
              <div className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> Geçen Süre
                </div>
                <div className="text-2xl font-black text-white mt-1">
                  {formatSeconds(elapsedSeconds)} dk
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-violet-500/30 bg-violet-950/20 p-4 text-xs sm:text-sm text-violet-100">
              Aşağıdaki rubrik kutucuklarını kendi yazdığın cevaba göre işaretleyerek veya güncelleyerek{' '}
              <span className="font-black text-white">100 puanlık yazılı puanını</span> anında hesaplayabilirsin.
            </div>

            {/* All Open-Ended Questions + Interactive Self-Grading Rubric */}
            <div className="space-y-4">
              {test.questions.map((q, idx) => {
                const studentText = (writtenAnswers[q.id] || '').trim()
                const qMax = q.maxPoints ?? 20
                const qEarned = getQuestionEarnedPoints(q)
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-black text-white">
                          Soru {idx + 1}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{q.kazanim}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-black bg-violet-500/20 text-violet-200 border border-violet-500/40">
                        {qEarned} / {qMax} Puan
                      </span>
                    </div>

                    {q.contextText && (
                      <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 text-xs text-slate-300 whitespace-pre-line">
                        {q.contextTitle && (
                          <div className="font-black text-cyan-300 uppercase mb-1">
                            <ChemText text={q.contextTitle} />
                          </div>
                        )}
                        <ChemText text={q.contextText} />
                      </div>
                    )}

                    {q.diagram && <QuestionDiagram diagram={q.diagram} />}

                    <p className="text-sm font-semibold text-white whitespace-pre-line">
                      <ChemText text={q.stem} />
                    </p>

                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-1.5">
                        <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                          Senin Yazdığın Cevap
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                          {studentText ? <ChemText text={studentText} /> : 'Bu soru için yazılı metin girilmedi.'}
                        </p>
                      </div>

                      <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/35 p-3.5 space-y-1.5">
                        <div className="text-xs font-black uppercase tracking-wider text-emerald-300">
                          Örnek Tam Puan Cevap (MEB / OYSS)
                        </div>
                        <p className="text-xs sm:text-sm text-emerald-100 whitespace-pre-line leading-relaxed">
                          <ChemText text={q.modelAnswer} />
                        </p>
                      </div>
                    </div>

                    {q.rubric && q.rubric.length > 0 && (
                      <div className="rounded-xl bg-slate-950/90 border border-violet-500/30 p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-xs font-black text-violet-300">
                          <span>Öz Değerlendirme Rubriği (Kendini Puanla)</span>
                          <span>
                            {qEarned} / {qMax} Puan
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {q.rubric.map((crit) => {
                            const checked = Boolean(rubricChecks[q.id]?.[crit.id])
                            return (
                              <button
                                key={crit.id}
                                type="button"
                                onClick={() => toggleRubricCriterion(q.id, crit.id)}
                                className={`w-full flex items-center justify-between gap-3 p-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                                  checked
                                    ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-100'
                                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  {checked ? (
                                    <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                                  ) : (
                                    <Square className="w-4 h-4 text-slate-500 shrink-0" />
                                  )}
                                    <span>
                                      <ChemText text={crit.label} />
                                    </span>
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 font-black text-violet-300 shrink-0">
                                  +{crit.points} p
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {q.commonTrap && (
                      <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/30 text-amber-200 text-xs leading-relaxed">
                        <span className="font-black text-amber-300">Yazılıda Puan Kırdıran Tuzak: </span>
                        <ChemText text={q.commonTrap} />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </main>
        </div>
      )
    }

    const reviewItems = test.questions
      .map((q, idx) => {
        const chosen = answers[q.id]
        const status: 'correct' | 'wrong' | 'blank' = !chosen
          ? 'blank'
          : chosen === q.correctKey
            ? 'correct'
            : 'wrong'
        return { q, idx, chosen, status, isFlagged: Boolean(flagged[q.id]) }
      })
      .filter((item) => {
        if (reviewFilter === 'all') return true
        if (reviewFilter === 'flagged') return item.isFlagged
        return item.status === reviewFilter
      })

    return (
      <div className="min-h-screen bg-[#060b16] text-slate-100">
        <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-cyan-300">
                <span>{trackMeta.label} • Test Sonucu</span>
                {test.tier && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${TIER_META[test.tier].pill}`}>
                    {TIER_META[test.tier].label} Seviye
                  </span>
                )}
              </div>
              <h1 className="text-base sm:text-lg font-black text-white">
                <ChemText text={test.title} />
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {unitTiers.length > 1 && (
                <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-0.5 text-[11px] font-bold">
                  {unitTiers.map((tItem) => {
                    const tr = tItem.tier || 'orta'
                    const isActive = tItem.slug === test.slug
                    return (
                      <Link
                        key={tItem.slug}
                        href={`/testler/kimya/${tItem.slug}`}
                        className={`px-2.5 py-1 rounded-lg border transition-colors ${
                          isActive
                            ? TIER_META[tr].activeBtn
                            : 'border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        {TIER_META[tr].label}
                      </Link>
                    )
                  })}
                </div>
              )}
              <Link
                href="/testler/kimya"
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-colors"
              >
                Test Merkezine Dön
              </Link>
              <button
                type="button"
                onClick={resetTest}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tekrar Çöz</span>
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          {/* 4 KPI Summary Cards (MEBI-inspired + YKS Net) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-4">
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Doğru
              </div>
              <div className="text-3xl font-black text-white mt-1">{stats.correct}</div>
            </div>
            <div className="rounded-2xl border border-rose-500/35 bg-rose-950/20 p-4">
              <div className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                <XCircle className="w-4 h-4" /> Yanlış
              </div>
              <div className="text-3xl font-black text-white mt-1">{stats.wrong}</div>
            </div>
            <div className="rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> Boş
              </div>
              <div className="text-3xl font-black text-white mt-1">{stats.blank}</div>
            </div>
            <div className="rounded-2xl border border-cyan-500/35 bg-cyan-950/20 p-4">
              <div className="text-xs font-bold text-cyan-300">Başarı Oranı</div>
              <div className="text-3xl font-black text-white mt-1">%{stats.percent}</div>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-2xl border border-violet-500/35 bg-violet-950/20 p-4">
              <div className="text-xs font-bold text-violet-300">YKS Net / Süre</div>
              <div className="text-2xl font-black text-white mt-1">
                {stats.net} Net
              </div>
              <div className="text-[11px] text-slate-400">{formatSeconds(elapsedSeconds)} dk</div>
            </div>
          </div>

          {/* CTA Bridge to KimyaLab & Next Test */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-extrabold text-white">
                Yanlış yaptığın veya tereddüt ettiğin konuları 3D görselleştir
              </div>
              <p className="text-xs text-slate-400">
                KimyaLab Tezgâhı ve simülasyonlarıyla deneyleri kendi elinle test ederek kavramı kalıcı hâle getir.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={test.labHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/35 transition-colors"
              >
                <FlaskConical className="w-4 h-4" />
                <span>{test.labLabel}</span>
              </Link>
              {nextTest && (
                <Link
                  href={`/testler/kimya/${nextTest.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-orange-500 hover:bg-orange-400 text-slate-950 transition-colors"
                >
                  <span>Sonraki: {nextTest.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Filterable Question Table */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm sm:text-base font-extrabold text-white">
                Soru Bazlı Analiz &amp; Adım Adım Çözümler
              </h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `Tümü (${totalQ})`],
                    ['correct', `Doğru (${stats.correct})`],
                    ['wrong', `Yanlış (${stats.wrong})`],
                    ['blank', `Boş (${stats.blank})`],
                    ['flagged', `İşaretli (${flaggedCount})`],
                  ] as const
                ).map(([fk, lbl]) => (
                  <button
                    key={fk}
                    type="button"
                    onClick={() => setReviewFilter(fk)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      reviewFilter === fk
                        ? 'bg-white text-slate-950 border-white'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-800/80">
              {reviewItems.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">
                  Bu filtreye uygun soru bulunmuyor.
                </div>
              ) : (
                reviewItems.map(({ q, idx, chosen, status, isFlagged }) => {
                  const isOpen = expandedReview[q.id] ?? status !== 'correct'
                  return (
                    <div key={q.id} className="p-4 sm:p-5 space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedReview((prev) => ({ ...prev, [q.id]: !isOpen }))
                        }
                        className="w-full flex flex-wrap items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-black text-white">
                            Soru {idx + 1}
                          </span>
                          {status === 'correct' && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              Doğru ({chosen})
                            </span>
                          )}
                          {status === 'wrong' && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                              Yanlış (Sen: {chosen} • Doğru: {q.correctKey})
                            </span>
                          )}
                          {status === 'blank' && (
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                              Boş (Doğru: {q.correctKey})
                            </span>
                          )}
                          {isFlagged && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300">
                              <Bookmark className="w-3 h-3 fill-amber-400" /> İşaretli
                            </span>
                          )}
                          <span className="text-xs text-slate-400 truncate max-w-md">{q.kazanim}</span>
                        </div>

                        <span className="text-xs font-bold text-cyan-300 inline-flex items-center gap-1">
                          {isOpen ? 'Gizle' : 'Çözümü Gör'}
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-2 rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-3 text-sm">
                          {q.diagram && <QuestionDiagram diagram={q.diagram} />}
                          <p className="text-slate-100 font-medium whitespace-pre-line">
                            <ChemText text={q.stem} />
                          </p>
                          <div className="grid sm:grid-cols-2 gap-2 text-xs">
                            {q.options && q.correctKey && (
                              <div className="p-2.5 rounded-lg border border-emerald-500/35 bg-emerald-950/20 text-emerald-200">
                                <span className="font-black">Doğru Cevap ({q.correctKey}): </span>
                                <ChemText text={q.options[q.correctKey]} />
                              </div>
                            )}
                            {chosen && q.options && chosen !== q.correctKey && (
                              <div className="p-2.5 rounded-lg border border-rose-500/35 bg-rose-950/20 text-rose-200">
                                <span className="font-black">Senin Seçimin ({chosen}): </span>
                                <ChemText text={q.options[chosen]} />
                              </div>
                            )}
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs sm:text-sm leading-relaxed">
                            <span className="font-black text-cyan-300">Çözüm: </span>
                            <ChemText text={q.explanation} />
                          </div>
                          {q.commonTrap && (
                            <div className="p-3 rounded-lg bg-amber-950/25 border border-amber-500/30 text-amber-200 text-xs leading-relaxed">
                              <span className="font-black text-amber-300">Sık Düşülen Tuzak: </span>
                              <ChemText text={q.commonTrap} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </main>
      </div>
    )
  }

  // ── ACTIVE EXAM WORKSPACE ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#060b16] text-slate-100 flex flex-col">
      {/* Top Exam Control Bar (MEBI-inspired) */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/testler/kimya"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Testten Çık</span>
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-black text-white">
                  SORU {currentIdx + 1} / {totalQ}
                </span>
                {test.tier && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase border shrink-0 ${TIER_META[test.tier].pill}`}
                  >
                    {TIER_META[test.tier].label}
                  </span>
                )}
                <span className="hidden md:inline text-xs font-semibold text-cyan-300 truncate max-w-xs">
                  • <ChemText text={test.title} />
                </span>
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                {trackMeta.label} • {currentQuestion.kazanim.split('—')[0]?.trim()}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Unit Tier Switch (Kolay / Orta / Zor) */}
            {unitTiers.length > 1 && (
              <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-0.5 text-[11px] font-bold">
                {unitTiers.map((tItem) => {
                  const tr = tItem.tier || 'orta'
                  const isActive = tItem.slug === test.slug
                  return (
                    <Link
                      key={tItem.slug}
                      href={`/testler/kimya/${tItem.slug}`}
                      className={`px-2.5 py-1 rounded-lg border transition-colors ${
                        isActive
                          ? TIER_META[tr].activeBtn
                          : 'border-transparent text-slate-400 hover:text-white'
                      }`}
                    >
                      {TIER_META[tr].label}
                    </Link>
                  )
                })}
              </div>
            )}

            {/* Timer Pill */}
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-black tabular-nums ${
                isLowTime
                  ? 'border-rose-500/60 bg-rose-500/15 text-rose-300 animate-pulse'
                  : 'border-slate-800 bg-slate-900 text-slate-200'
              }`}
              title="Kalan Süre"
            >
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>{timeDisplay}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowFinishModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-xs font-black transition-colors cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Testi Bitir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace: Question (left) + Optical Panel (right) */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-5 grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-5 items-start">
        {/* Left: Question Toolbar + Question Card */}
        <div className="space-y-4">
          {/* Toolbar (Pen, Zoom, Bookmark, Fullscreen) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPenActive((p) => !p)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  penActive
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>{penActive ? 'Kalem Açık' : 'Karalama Kalemi'}</span>
              </button>

              {penActive && (
                <>
                  <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1">
                    {PEN_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        aria-label={c.label}
                        onClick={() => setPenColor(c.hex)}
                        className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                          penColor === c.hex ? 'ring-2 ring-white scale-110' : 'opacity-70'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={clearCurrentCanvas}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-950 border border-slate-800 text-slate-300 hover:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Çizimi Temizle</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => toggleFlag(currentQuestion.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  flagged[currentQuestion.id]
                    ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${flagged[currentQuestion.id] ? 'fill-amber-400' : ''}`}
                />
                <span>{flagged[currentQuestion.id] ? 'İşaretli' : 'Sonra Dön'}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Yazıyı küçült"
                onClick={() => setZoomPct((z) => Math.max(85, z - 15))}
                className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomPct(100)}
                className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                %{zoomPct}
              </button>
              <button
                type="button"
                aria-label="Yazıyı büyüt"
                onClick={() => setZoomPct((z) => Math.min(130, z + 15))}
                className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Tam ekran"
                onClick={handleToggleFullscreen}
                className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Interactive Question Container with Optional Pen Overlay */}
          <div
            ref={questionBoxRef}
            className="relative rounded-3xl border border-slate-800 bg-slate-900/90 p-5 sm:p-7 shadow-2xl overflow-hidden"
          >
            {/* Drawing Overlay Canvas */}
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`absolute inset-0 z-20 w-full h-full ${
                penActive ? 'pointer-events-auto cursor-crosshair touch-none' : 'pointer-events-none'
              }`}
            />

            <div
              className="relative z-10 space-y-5"
              style={{ fontSize: `${zoomPct}%` }}
            >
              {/* Meta Tags */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase border ${
                      currentQuestion.difficulty === 'tuzak'
                        ? 'bg-rose-500/15 text-rose-300 border-rose-500/35'
                        : currentQuestion.difficulty === 'orta'
                          ? 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                          : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                    }`}
                  >
                    {currentQuestion.difficulty === 'tuzak'
                      ? 'Tuzak Soru'
                      : currentQuestion.difficulty === 'orta'
                        ? 'Orta Düzey'
                        : 'Temel Kavram'}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">{currentQuestion.kazanim}</span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {test.tymmTheme && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${TYMM_BADGE_STYLES[test.tymmTheme]}`}
                    >
                      Tema: {test.tymmTheme}
                    </span>
                  )}
                  {isOpenEnded && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-violet-500/20 text-violet-200 border border-violet-500/40">
                      {currentQuestion.maxPoints ?? 20} Puanlık Açık Uçlu
                    </span>
                  )}
                  {test.isMaarif && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Maarif Modeli
                    </span>
                  )}
                </div>
              </div>

              {/* Maarif Context Scenario */}
              {currentQuestion.contextText && (
                <div className="rounded-2xl bg-slate-950/90 border border-cyan-500/25 p-4 space-y-1.5">
                  {currentQuestion.contextTitle && (
                    <div className="text-xs font-black uppercase tracking-wider text-cyan-300">
                      <ChemText text={currentQuestion.contextTitle} />
                    </div>
                  )}
                  <p className="text-[0.92em] text-slate-200 leading-relaxed whitespace-pre-line">
                    <ChemText text={currentQuestion.contextText} />
                  </p>
                </div>
              )}

              {/* Scientific Diagram */}
              {currentQuestion.diagram && <QuestionDiagram diagram={currentQuestion.diagram} />}

              {/* Data Table */}
              {currentQuestion.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/90">
                  <table className="w-full text-left border-collapse text-[0.88em]">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/90">
                        {currentQuestion.table.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-extrabold text-cyan-300">
                            <ChemText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {currentQuestion.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2.5 text-slate-200 font-medium">
                              <ChemText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Main Question Stem */}
              <div className="text-[1.03em] font-semibold text-white leading-relaxed whitespace-pre-line">
                <ChemText text={currentQuestion.stem} />
              </div>

              {/* I, II, III Statements */}
              {currentQuestion.statements && currentQuestion.statements.length > 0 && (
                <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4 space-y-2 text-[0.94em] text-slate-100">
                  {currentQuestion.statements.map((st, i) => (
                    <div key={i} className="font-medium leading-relaxed">
                      <ChemText text={st} />
                    </div>
                  ))}
                </div>
              )}

              {/* Open-Ended Written Workspace OR Clickable 5-Option MCQ Cards */}
              {isOpenEnded ? (
                <div className="space-y-4 pt-1">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-violet-300">
                        Açık Uçlu Cevap Alanı
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-[11px] text-slate-500 mr-1">Sembol ekle:</span>
                        {CHEM_SYMBOLS.map((sym) => (
                          <button
                            key={sym}
                            type="button"
                            onClick={() => insertChemSymbol(currentQuestion.id, sym)}
                            className="px-2 py-0.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-cyan-200 cursor-pointer transition-colors"
                          >
                            {sym}
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      ref={textareaRef}
                      rows={6}
                      value={writtenAnswers[currentQuestion.id] || ''}
                      onChange={(e) =>
                        setWrittenAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: e.target.value,
                        }))
                      }
                      placeholder={
                        currentQuestion.answerPlaceholder ||
                        'Adım adım çözümünü, kullandığın formülleri ve gerekçeni buraya yaz...'
                      }
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/90 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400 resize-y leading-relaxed"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400">
                        {(writtenAnswers[currentQuestion.id] || '').length} karakter
                      </span>

                      <span className="text-[11px] font-semibold text-amber-300/90">
                        Örnek cevap ve puanlama rubriği &quot;Testi Bitir&quot; sonrasında açılır.
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 pt-1">
                  {OPTION_KEYS.map((key) => {
                    const isSelected = currentAnswer === key
                    const isEliminated = Boolean(eliminated[currentQuestion.id]?.[key])

                    let cardClass =
                      'border-slate-800 bg-slate-950/80 hover:border-slate-600 hover:bg-slate-900 text-slate-100'
                    let badgeClass = 'bg-slate-900 border-slate-700 text-slate-300'

                    if (isSelected) {
                      cardClass = 'border-cyan-400 bg-cyan-950/35 text-white ring-1 ring-cyan-400/40'
                      badgeClass = 'bg-cyan-400 border-cyan-300 text-slate-950'
                    }

                    return (
                      <div key={key} className="flex items-stretch gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectAnswer(currentQuestion.id, key)}
                          className={`flex-1 flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${cardClass}`}
                        >
                          <span
                            className={`w-8 h-8 rounded-xl border flex items-center justify-center text-xs font-black shrink-0 transition-colors ${badgeClass}`}
                          >
                            {key}
                          </span>
                          <span
                            className={`text-[0.95em] font-medium leading-snug ${
                              isEliminated && !isSelected ? 'line-through opacity-45' : ''
                            }`}
                          >
                            {currentQuestion.options?.[key] && (
                              <ChemText text={currentQuestion.options[key]} />
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          title={isEliminated ? 'Elemeyi kaldır' : 'Şıkkı ele (üstü çiz)'}
                          onClick={() => toggleEliminate(currentQuestion.id, key)}
                          className={`px-2.5 rounded-2xl border transition-colors cursor-pointer shrink-0 flex items-center justify-center ${
                            isEliminated
                              ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                              : 'border-slate-800 bg-slate-950/70 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {isEliminated ? <Eraser className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Prev / Next Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => goToQuestion(currentIdx - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900 text-xs sm:text-sm font-bold text-slate-200 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Önceki Soru</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMobileOptical((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 text-xs font-black text-cyan-300 cursor-pointer"
            >
              {isYaziliTest
                ? `Puan Çizelgesi (${writtenStats.earnedPoints}/100 p)`
                : `Optik Form (${answeredCount}/${totalQ})`}
            </button>

            {currentIdx < totalQ - 1 ? (
              <button
                type="button"
                onClick={() => goToQuestion(currentIdx + 1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs sm:text-sm font-black transition-colors cursor-pointer"
              >
                <span>Sonraki Soru</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowFinishModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-xs sm:text-sm font-black transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Testi Bitir ve Sonucu Gör</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Live Optical Answer Sheet OR Written Exam Score Table */}
        <aside
          className={`${
            showMobileOptical ? 'block' : 'hidden lg:block'
          } lg:sticky lg:top-20 rounded-3xl border border-slate-800 bg-slate-900/90 p-4 space-y-3 shadow-xl`}
        >
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
            <div>
              <div
                className={`text-xs font-black uppercase tracking-wider ${
                  isYaziliTest ? 'text-violet-300' : 'text-cyan-300'
                }`}
              >
                {isYaziliTest ? 'Yazılı Soru & Puan Çizelgesi' : 'Optik Cevap Formu'}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {isYaziliTest
                  ? `${writtenStats.writtenAnsweredCount} yazılı • ${writtenStats.earnedPoints} / ${writtenStats.maxTotalPoints} Puan`
                  : `${answeredCount} işaretli • ${totalQ - answeredCount} boş`}
              </div>
            </div>
            {flaggedCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/35">
                {flaggedCount} yer imi
              </span>
            )}
          </div>

          <div className="max-h-[460px] overflow-y-auto pr-1 space-y-1.5">
            {test.questions.map((q, idx) => {
              const isCurr = idx === currentIdx
              const isBookmarked = Boolean(flagged[q.id])

              if (isYaziliTest) {
                const textOk = Boolean((writtenAnswers[q.id] || '').trim().length > 0)
                const qEarned = getQuestionEarnedPoints(q)
                const qMax = q.maxPoints ?? 20
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                      isCurr
                        ? 'bg-violet-500/15 border-violet-500/50'
                        : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-md text-[11px] font-black flex items-center justify-center ${
                          isCurr
                            ? 'bg-violet-400 text-slate-950'
                            : textOk
                              ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/40'
                              : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-200">
                        {textOk ? 'Cevap Yazıldı' : 'Boş'}
                      </span>
                      {isBookmarked && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                    </span>
                    <span className="text-[11px] font-black text-violet-300">
                      {qEarned}/{qMax} p
                    </span>
                  </button>
                )
              }

              const sel = answers[q.id]
              return (
                <div
                  key={q.id}
                  className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border transition-colors ${
                    isCurr
                      ? 'bg-cyan-500/15 border-cyan-500/50'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className="flex items-center gap-1.5 text-left cursor-pointer min-w-[42px]"
                  >
                    <span
                      className={`w-6 h-6 rounded-md text-[11px] font-black flex items-center justify-center ${
                        isCurr
                          ? 'bg-cyan-400 text-slate-950'
                          : sel
                            ? 'bg-slate-700 text-white'
                            : 'bg-slate-900 text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    {isBookmarked && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                  </button>

                  <div className="flex items-center gap-1">
                    {OPTION_KEYS.map((k) => {
                      const active = sel === k
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => {
                            goToQuestion(idx)
                            handleSelectAnswer(q.id, k)
                          }}
                          className={`w-6 h-6 rounded-full text-[10px] font-black border transition-all cursor-pointer ${
                            active
                              ? 'bg-cyan-400 border-cyan-300 text-slate-950'
                              : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'
                          }`}
                        >
                          {k}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-400">
            {prevTest ? (
              <Link href={`/testler/kimya/${prevTest.slug}`} className="hover:text-cyan-300 truncate">
                ← Önceki Konu
              </Link>
            ) : (
              <span />
            )}
            {nextTest && (
              <Link href={`/testler/kimya/${nextTest.slug}`} className="hover:text-cyan-300 truncate">
                Sonraki Konu →
              </Link>
            )}
          </div>
        </aside>
      </div>

      {/* Confirm Finish Modal */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl border border-slate-700 bg-slate-900 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-300">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-white">Testi Bitirmek İstiyor musun?</h2>
                <p className="text-xs text-slate-400">Cevapların değerlendirilip karne oluşturulacak.</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                <div className="text-xl font-black text-cyan-300">{answeredCount}</div>
                <div className="text-[11px] text-slate-400">Cevaplanan</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                <div className="text-xl font-black text-amber-300">{totalQ - answeredCount}</div>
                <div className="text-[11px] text-slate-400">Boş</div>
              </div>
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
                <div className="text-xl font-black text-slate-200">{flaggedCount}</div>
                <div className="text-[11px] text-slate-400">Sonra Dön</div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                Teste Dön
              </button>
              <button
                type="button"
                onClick={completeTest}
                className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 text-xs font-black cursor-pointer"
              >
                Bitir ve Sonucu Gör
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
