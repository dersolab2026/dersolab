import type { Metadata } from 'next'
import { TestHubClient } from '@/components/tests/TestHubClient'

export const metadata: Metadata = {
  title: 'Kimya Konu Testleri & Online Denemeler (9–10–11 Maarif, 12, TYT, AYT)',
  description:
    'MEB Türkiye Yüzyılı Maarif Modeli (9-10-11. sınıf) ve YKS (TYT-AYT) Kimya konu tarama testleri ile süreli online branş denemeleri. Ücretsiz, çözümlü ve KimyaLab 3D deney bağlantılı.',
  alternates: {
    canonical: '/testler',
  },
}

export default function TestlerPage() {
  return <TestHubClient initialTrack="9-sinif" />
}
