import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InteractiveTestRunner } from '@/components/tests/InteractiveTestRunner'
import {
  ALL_KIMYA_TESTS,
  getAdjacentKimyaTest,
  getKimyaTestBySlug,
  getTrackMeta,
  getUnitTiers,
} from '@/data/tests/kimya'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const seen = new Set<string>()
  const params: Array<{ slug: string }> = []
  for (const t of ALL_KIMYA_TESTS) {
    if (!seen.has(t.slug)) {
      seen.add(t.slug)
      params.push({ slug: t.slug })
    }
    if (t.unitSlug && !seen.has(t.unitSlug)) {
      seen.add(t.unitSlug)
      params.push({ slug: t.unitSlug })
    }
  }
  return params
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const test = getKimyaTestBySlug(slug)
  if (!test) {
    return { title: 'Test Bulunamadı' }
  }
  const track = getTrackMeta(test.trackId)
  return {
    title: `${test.title} — ${track.label} Testi`,
    description: `${track.label} · ${test.unitTitle}: ${test.subtitle}. ${test.questions.length} adet çözümlü özgün kimya sorusu.`,
    alternates: {
      canonical: `/testler/kimya/${test.slug}`,
    },
  }
}

export default async function KimyaTestRunnerPage({ params }: PageProps) {
  const { slug } = await params
  const test = getKimyaTestBySlug(slug)
  if (!test) {
    notFound()
  }
  const trackMeta = getTrackMeta(test.trackId)
  const { nextTest, prevTest } = getAdjacentKimyaTest(test.slug)
  const unitTiers = test.unitSlug ? getUnitTiers(test.unitSlug) : []

  return (
    <InteractiveTestRunner
      test={test}
      trackMeta={trackMeta}
      nextTest={nextTest}
      prevTest={prevTest}
      unitTiers={unitTiers}
    />
  )
}
