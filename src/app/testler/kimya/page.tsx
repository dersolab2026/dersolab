import type { Metadata } from 'next'
import { TestHubClient } from '@/components/tests/TestHubClient'
import { KIMYA_STATS } from '@/data/tests/kimya'

export const metadata: Metadata = {
  title: 'Kimya Konu Testleri & Branş Denemeleri — Maarif TYMM & YKS',
  description: `9, 10 ve 11. sınıf Maarif Modeli temaları ile OYSS açık uçlu yazılı provaları, 12. sınıf üniteleri, TYT ve AYT Kimya için ${KIMYA_STATS.totalQuestions} özgün çözümlü soru.`,
  alternates: {
    canonical: '/testler/kimya',
  },
}

export default function KimyaTestlerPage() {
  return <TestHubClient initialTrack="9-sinif" />
}
