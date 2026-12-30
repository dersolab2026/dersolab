import React from 'react'

const SUP_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
}

const SUB_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  'ₗ': 'l',
  'ₛ': 's',
}

function mapRun(s: string, table: Record<string, string>): string {
  let out = ''
  for (const ch of s) {
    out += table[ch] ?? ch
  }
  return out
}

const CHEM_TOKEN_RE =
  /([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)([₀₁₂₃₄₅₆₇₈₉₊₋ₗₛ]+)|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉₊₋ₗₛ]+)/g

interface ChemTextProps {
  text?: string | null
  className?: string
}

export function ChemText({ text, className }: ChemTextProps) {
  if (!text) return null

  const nodes: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  CHEM_TOKEN_RE.lastIndex = 0

  while ((match = CHEM_TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    const key = `ct-${match.index}`
    if (match[1] && match[2]) {
      const sup = mapRun(match[1], SUP_MAP)
      const sub = mapRun(match[2], SUB_MAP)
      nodes.push(
        <span
          key={key}
          className="inline-flex flex-col items-end justify-center leading-[0.92] align-middle mr-[0.07em] -my-[0.2em] text-[0.68em] font-semibold tabular-nums"
        >
          <span>{sup}</span>
          <span>{sub}</span>
        </span>
      )
    } else if (match[3]) {
      nodes.push(
        <sup key={key} className="text-[0.72em] font-semibold leading-none align-super tabular-nums">
          {mapRun(match[3], SUP_MAP)}
        </sup>
      )
    } else if (match[4]) {
      nodes.push(
        <sub key={key} className="text-[0.72em] font-semibold leading-none align-sub tabular-nums">
          {mapRun(match[4], SUB_MAP)}
        </sub>
      )
    }

    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return className ? <span className={className}>{nodes}</span> : <>{nodes}</>
}
