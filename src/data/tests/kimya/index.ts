import type { KimyaTrackId, QuizSet, TestTier, TrackMeta } from '../types'
import { MAARIF_9_KIMYA_TESTS } from './maarif9'
import { MAARIF_9_EXTRA_TIERS } from './maarif9Tiers'
import { MAARIF_10_KIMYA_TESTS } from './maarif10'
import { MAARIF_10_EXTRA_TIERS } from './maarif10Tiers'
import { MAARIF_11_KIMYA_TESTS } from './maarif11'
import { MAARIF_11_EXTRA_TIERS } from './maarif11Tiers'
import { SINIF_12_KIMYA_TESTS } from './sinif12'
import { SINIF_12_EXTRA_TIERS } from './sinif12Tiers'
import { TYT_KIMYA_TESTS } from './tytKimya'
import { TYT_KIMYA_EXTRA_TIERS } from './tytKimyaTiers'
import { AYT_KIMYA_TESTS } from './aytKimya'
import { AYT_KIMYA_EXTRA_TIERS } from './aytKimyaTiers'
import { MAARIF_YAZILI_KIMYA_TESTS } from './maarifYazili'

const TIER_RANK: Record<TestTier, number> = {
  kolay: 0,
  orta: 1,
  zor: 2,
}

export const KIMYA_TRACKS: TrackMeta[] = [
  {
    id: '9-sinif',
    label: '9. Sınıf Kimya',
    shortLabel: '9. Sınıf (Maarif)',
    badge: 'Maarif TYMM',
    curriculumTag: 'TYMM 3 Sarmal Tema • 5 Konu × 3 Seviye (Kolay–Orta–Zor) + 1 Açık Uçlu Yazılı',
    accent: 'cyan',
    description:
      'Kimya Hayattır, Orbitaller & Kuantum Sayıları, Etkileşimler, Hâller, Nanoparçacıklar ve OYSS Açık Uçlu Yazılı Provası.',
  },
  {
    id: '10-sinif',
    label: '10. Sınıf Kimya',
    shortLabel: '10. Sınıf (Maarif)',
    badge: 'Maarif TYMM',
    curriculumTag: 'TYMM 3 Sarmal Tema • 4 Konu × 3 Seviye (Kolay–Orta–Zor) + 1 Açık Uçlu Yazılı',
    accent: 'emerald',
    description:
      'Kimyasal Tepkimeler & Mol, Gazlar, Çözeltiler, Yeşil Kimya (Atom Ekonomisi) ve OYSS Açık Uçlu Yazılı Provası.',
  },
  {
    id: '11-sinif',
    label: '11. Sınıf Kimya',
    shortLabel: '11. Sınıf (Maarif)',
    badge: 'Maarif TYMM',
    curriculumTag: 'TYMM 3 Sarmal Tema • 6 Konu × 3 Seviye (Kolay–Orta–Zor) + 1 Açık Uçlu Yazılı',
    accent: 'violet',
    description:
      'Enerji, Hız, Denge, Asit–Baz, Kçç, Yeşil Hidrojen / Mikroplastikler ve OYSS Açık Uçlu Yazılı Provası.',
  },
  {
    id: '12-sinif',
    label: '12. Sınıf Kimya',
    shortLabel: '12. Sınıf (Okul)',
    badge: '12. Sınıf MEB',
    curriculumTag: '4 Ünite × 3 Seviye (Kolay–Orta–Zor) • Konu Tarama',
    accent: 'amber',
    description:
      'Kimya ve Elektrik, Karbon Kimyasına Giriş, Organik Bileşikler ve Enerji Kaynakları ünite değerlendirmeleri.',
  },
  {
    id: 'tyt',
    label: 'TYT Kimya',
    shortLabel: 'TYT Kimya',
    badge: 'YKS • TYT',
    curriculumTag: '9 Ünite × 3 Seviye (Kolay–Orta–Zor) + 14 Soruluk Deneme',
    accent: 'orange',
    description:
      'Simyadan Kimyaya, Atom, Etkileşimler, Hâller, Doğa, Temel Kanunlar, Karışımlar, Asit-Baz ve Kimya Her Yerde.',
  },
  {
    id: 'ayt',
    label: 'AYT Kimya',
    shortLabel: 'AYT Kimya',
    badge: 'YKS • AYT',
    curriculumTag: '10 Ünite × 3 Seviye (Kolay–Orta–Zor) + 13 Soruluk Deneme',
    accent: 'rose',
    description:
      'Modern Atom & Kuantum Sayıları, Gazlar, Çözeltiler, Enerji–Hız–Denge, Elektrokimya, Karbon Kimyası, Organik ve Enerji Kaynakları.',
  },
]

export const ALL_KIMYA_TESTS: QuizSet[] = [
  ...MAARIF_9_KIMYA_TESTS,
  ...MAARIF_9_EXTRA_TIERS,
  ...MAARIF_10_KIMYA_TESTS,
  ...MAARIF_10_EXTRA_TIERS,
  ...MAARIF_11_KIMYA_TESTS,
  ...MAARIF_11_EXTRA_TIERS,
  ...MAARIF_YAZILI_KIMYA_TESTS,
  ...SINIF_12_KIMYA_TESTS,
  ...SINIF_12_EXTRA_TIERS,
  ...TYT_KIMYA_TESTS,
  ...TYT_KIMYA_EXTRA_TIERS,
  ...AYT_KIMYA_TESTS,
  ...AYT_KIMYA_EXTRA_TIERS,
]

export function getTestsByTrack(trackId: KimyaTrackId): QuizSet[] {
  return ALL_KIMYA_TESTS.filter((t) => t.trackId === trackId).sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order
    const ra = a.tier ? TIER_RANK[a.tier] : 9
    const rb = b.tier ? TIER_RANK[b.tier] : 9
    return ra - rb
  })
}

export function getKimyaTestBySlug(slug: string): QuizSet | undefined {
  return (
    ALL_KIMYA_TESTS.find((t) => t.slug === slug) ||
    ALL_KIMYA_TESTS.find((t) => t.unitSlug === slug && t.tier === 'orta')
  )
}

export function getUnitTiers(unitSlug: string): QuizSet[] {
  return ALL_KIMYA_TESTS.filter((t) => t.unitSlug === unitSlug).sort((a, b) => {
    const ra = a.tier ? TIER_RANK[a.tier] : 9
    const rb = b.tier ? TIER_RANK[b.tier] : 9
    return ra - rb
  })
}

export function getAdjacentKimyaTest(slug: string): { nextTest?: QuizSet; prevTest?: QuizSet } {
  const current = getKimyaTestBySlug(slug)
  if (!current) return {}
  const list = getTestsByTrack(current.trackId)
  const idx = list.findIndex((t) => t.slug === current.slug)
  return {
    prevTest: idx > 0 ? list[idx - 1] : undefined,
    nextTest: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined,
  }
}

export function getTrackMeta(trackId: KimyaTrackId): TrackMeta {
  return KIMYA_TRACKS.find((t) => t.id === trackId) || KIMYA_TRACKS[0]
}

export const KIMYA_STATS = {
  totalUnits: new Set(ALL_KIMYA_TESTS.filter((s) => s.unitSlug).map((s) => s.unitSlug)).size,
  totalSets: ALL_KIMYA_TESTS.length,
  totalQuestions: ALL_KIMYA_TESTS.reduce((acc, s) => acc + s.questions.length, 0),
  totalDeneme: ALL_KIMYA_TESTS.filter((s) => s.format === 'deneme').length,
  totalYazili: ALL_KIMYA_TESTS.filter((s) => s.format === 'yazili').length,
  maarifSets: ALL_KIMYA_TESTS.filter((s) => s.isMaarif).length,
}
