export type KimyaTrackId =
  | '9-sinif'
  | '10-sinif'
  | '11-sinif'
  | '12-sinif'
  | 'tyt'
  | 'ayt'

export type TestTier = 'kolay' | 'orta' | 'zor'

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E'

export const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E']

export type TymmSpiralTheme = 'Etkileşim' | 'Çeşitlilik' | 'Sürdürülebilirlik'

export interface RubricCriterion {
  id: string
  label: string
  points: number
}

export interface QuizTable {
  headers: string[]
  rows: string[][]
}

export type GhsIconType =
  | 'exclamation'
  | 'corrosive'
  | 'oxidizing'
  | 'flammable'
  | 'toxic'
  | 'environment'

export type QuestionDiagramSpec =
  | {
      type: 'ghs-pictograms'
      caption?: string
      items: Array<{
        title: string
        subtitle?: string
        icons: GhsIconType[]
      }>
      showDilutionBench?: boolean
    }
  | {
      type: 'orbital-ladder'
      caption?: string
      elements: Array<{ symbol: string; atomicNumber: number }>
      showEmptyBoxes?: boolean
    }
  | {
      type: 'molecular-polarity'
      caption?: string
      species: Array<{ formula: string; tag?: string }>
    }
  | {
      type: 'boiling-comparison'
      caption?: string
      bars: Array<{ formula: string; name: string; bpC: number; molarMass: number }>
    }
  | {
      type: 'nano-cube'
      caption?: string
      initialEdgeLabel: string
      subdividedEdgeLabel: string
      photoSrc?: string
      photoAlt?: string
      photoCredit?: string
    }
  | {
      type: 'reaction-vessel'
      caption?: string
      mode: 'limiting' | 'equilibrium'
      volumeLabel?: string
      leftItems: string[]
      rightLabel: string
      equation?: string
      badge?: string
    }
  | {
      type: 'gas-apparatus'
      caption?: string
      mode: 'fixed-tank' | 'movable-piston'
      volumeLabel: string
      tempLabel: string
      pressureLabel: string
      gasLabel: string
      extraNote?: string
    }
  | {
      type: 'graham-tube'
      caption?: string
      lengthCm: number
      leftGas: { label: string; molarMass: number }
      rightGas: { label: string; molarMass: number }
    }
  | {
      type: 'beaker-mix'
      caption?: string
      beakers: Array<{
        label: string
        volumeLabel?: string
        content: string
        color: 'cyan' | 'rose' | 'emerald' | 'amber' | 'violet'
      }>
      resultLabel?: string
    }
  | {
      type: 'atom-economy-flow'
      caption?: string
      routes: Array<{ title: string; reactants: string; products: string; note?: string }>
    }
  | {
      type: 'enthalpy-profile'
      caption?: string
      reactantsLabel: string
      productsLabel: string
      bondNotes: string[]
      isExothermic: boolean
    }
  | {
      type: 'galvanic-cell'
      caption?: string
      leftElectrode: string
      leftSolution: string
      rightElectrode: string
      rightSolution: string
      saltBridgeLabel?: string
    }
  | {
      type: 'bioreactor-nanoplastic'
      caption?: string
      showBioreactor?: boolean
      showPlasticScale?: boolean
    }

export interface QuizQuestion {
  id: string
  questionType?: 'mcq' | 'open-ended'
  stem: string
  contextTitle?: string
  contextText?: string
  diagram?: QuestionDiagramSpec
  statements?: string[]
  table?: QuizTable
  options?: Record<OptionKey, string>
  correctKey?: OptionKey
  maxPoints?: number
  modelAnswer?: string
  rubric?: RubricCriterion[]
  answerPlaceholder?: string
  difficulty: 'temel' | 'orta' | 'tuzak'
  kazanim: string
  explanation: string
  commonTrap?: string
  labHint?: {
    href: string
    label: string
  }
}

export interface QuizSet {
  slug: string
  unitSlug?: string
  tier?: TestTier
  trackId: KimyaTrackId
  order: number
  unitTitle: string
  title: string
  subtitle: string
  format: 'konu-tarama' | 'deneme' | 'yazili'
  isMaarif: boolean
  tymmTheme?: TymmSpiralTheme
  durationMin: number
  labHref: string
  labLabel: string
  questions: QuizQuestion[]
}

export interface TrackMeta {
  id: KimyaTrackId
  label: string
  shortLabel: string
  badge: string
  curriculumTag: string
  accent: 'cyan' | 'emerald' | 'violet' | 'amber' | 'orange' | 'rose'
  description: string
}
