'use client'

import React from 'react'
import type { GhsIconType, QuestionDiagramSpec } from '@/data/tests/types'
import { ChemText } from './ChemText'

const GHS_ASSET_MAP: Record<GhsIconType, string> = {
  exclamation: '/images/tests/kimya/ghs-exclamation.svg',
  corrosive: '/images/tests/kimya/ghs-corrosive.svg',
  oxidizing: '/images/tests/kimya/ghs-oxidizing.svg',
  flammable: '/images/tests/kimya/ghs-flammable.svg',
  toxic: '/images/tests/kimya/ghs-toxic.svg',
  environment: '/images/tests/kimya/ghs-environment.svg',
}

const MOLECULE_ASSET_MAP: Record<string, { src: string; hint: string }> = {
  'CH₄': { src: '/images/tests/kimya/methane-3d.png', hint: 'C (siyah) • H (beyaz)' },
  'NH₃': { src: '/images/tests/kimya/ammonia-3d.png', hint: 'N (mavi) • H (beyaz)' },
  'Na₂O': { src: '/images/tests/kimya/sodium-oxide-3d.png', hint: 'Na⁺ (mor) • O²⁻ (kırmızı)' },
}

function BeakerColorStyles(color: 'cyan' | 'rose' | 'emerald' | 'amber' | 'violet') {
  switch (color) {
    case 'rose':
      return { liquid: 'rgba(244,63,94,0.34)', stroke: '#fb7185' }
    case 'emerald':
      return { liquid: 'rgba(16,185,129,0.32)', stroke: '#34d399' }
    case 'amber':
      return { liquid: 'rgba(245,158,11,0.32)', stroke: '#fbbf24' }
    case 'violet':
      return { liquid: 'rgba(139,92,246,0.34)', stroke: '#a78bfa' }
    default:
      return { liquid: 'rgba(6,182,212,0.32)', stroke: '#22d3ee' }
  }
}

export function QuestionDiagram({ diagram }: { diagram: QuestionDiagramSpec }) {
  return (
    <figure className="rounded-2xl border border-slate-800/90 bg-slate-950/90 p-4 space-y-2.5 overflow-x-auto">
      {diagram.caption && (
        <figcaption className="text-[11px] font-black uppercase tracking-wider text-slate-400">
          <ChemText text={diagram.caption} />
        </figcaption>
      )}

      {diagram.type === 'ghs-pictograms' && (
        <div className="flex flex-wrap items-center justify-center gap-6 py-1">
          {diagram.items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-900/75 px-5 py-3.5"
            >
              <div className="text-center">
                <div className="text-xs font-extrabold text-cyan-300">
                  <ChemText text={item.title} />
                </div>
                {item.subtitle && (
                  <div className="text-[11px] text-slate-400">
                    <ChemText text={item.subtitle} />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                {item.icons.map((ic, k) => (
                  <img
                    key={k}
                    src={GHS_ASSET_MAP[ic]}
                    alt="GHS güvenlik uyarı piktogramı"
                    width={84}
                    height={84}
                    className="w-[84px] h-[84px] object-contain drop-shadow-md select-none"
                  />
                ))}
              </div>
            </div>
          ))}

          {diagram.showDilutionBench && (
            <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/75 p-3">
              <img
                src="/images/tests/kimya/lab-glassware.jpg"
                alt="Kimya laboratuvarında dereceli silindir ve beherler"
                width={220}
                height={145}
                className="w-[220px] h-[136px] object-cover rounded-xl border border-slate-700/80"
              />
              <div className="text-center">
                <div className="text-xs font-extrabold text-slate-200">
                  Beher &amp; Dereceli Silindir (Mezür)
                </div>
                <div className="text-[10px] text-slate-500">
                  Kaynak: Wikimedia Commons (CC BY 2.0)
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {diagram.type === 'orbital-ladder' && (
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 py-1">
          <div className="flex flex-wrap justify-center gap-3">
            {diagram.elements.map((el) => (
              <div
                key={el.symbol}
                className="w-24 h-24 rounded-2xl border border-cyan-500/40 bg-slate-900/90 flex flex-col items-center justify-center relative"
              >
                <span className="absolute top-2 left-2.5 text-xs font-black text-cyan-300">
                  Z = {el.atomicNumber}
                </span>
                <span className="text-3xl font-black text-white mt-2">{el.symbol}</span>
              </div>
            ))}
          </div>

          <svg width="360" height="122" viewBox="0 0 360 122" className="max-w-full">
            <text x="8" y="16" fill="#94a3b8" fontSize="11" fontWeight="700">
              Aufbau Enerji Sırası (Boş Orbital Şeması)
            </text>
            {[
              { label: '1s', x: 10, y: 30, count: 1 },
              { label: '2s', x: 52, y: 30, count: 1 },
              { label: '2p', x: 96, y: 30, count: 3 },
              { label: '3s', x: 184, y: 30, count: 1 },
              { label: '3p', x: 228, y: 30, count: 3 },
              { label: '4s', x: 316, y: 30, count: 1 },
            ].map((orb) => (
              <g key={orb.label}>
                {Array.from({ length: orb.count }).map((_, i) => (
                  <rect
                    key={i}
                    x={orb.x + i * 24}
                    y={orb.y}
                    width="21"
                    height="21"
                    rx="4"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                  />
                ))}
                <text
                  x={orb.x + (orb.count * 24 - 3) / 2}
                  y={orb.y + 38}
                  textAnchor="middle"
                  fill="#cbd5e1"
                  fontSize="11"
                  fontWeight="800"
                >
                  {orb.label}
                </text>
              </g>
            ))}
            <line x1="12" y1="92" x2="335" y2="92" stroke="#475569" strokeWidth="1.8" />
            <polygon points="335,88 345,92 335,96" fill="#22d3ee" />
            <text x="175" y="110" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
              Artan Orbital Enerjisi →
            </text>
          </svg>
        </div>
      )}

      {diagram.type === 'molecular-polarity' && (
        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {diagram.species.map((sp) => {
              const asset = MOLECULE_ASSET_MAP[sp.formula]
              return (
                <div
                  key={sp.formula}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-3 flex flex-col items-center gap-2"
                >
                  <div className="text-sm font-black text-cyan-300">
                    <ChemText text={sp.formula} />
                  </div>
                  {asset && (
                    <div className="w-full h-32 rounded-xl bg-slate-100/95 p-2 flex items-center justify-center">
                      <img
                        src={asset.src}
                        alt={`${sp.formula} 3B moleküler modeli`}
                        width={120}
                        height={120}
                        className="max-h-full w-auto object-contain"
                      />
                    </div>
                  )}
                  {asset && (
                    <div className="text-[11px] font-semibold text-slate-400">
                      <ChemText text={asset.hint} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <div className="text-right text-[10px] text-slate-500">
            3B Modeller: Wikimedia Commons (Public Domain)
          </div>
        </div>
      )}

      {diagram.type === 'boiling-comparison' && (
        <svg width="560" height="136" viewBox="0 0 560 136" className="w-full max-w-xl mx-auto">
          <line x1="350" y1="14" x2="350" y2="115" stroke="#475569" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="350" y="128" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
            0 °C
          </text>
          {diagram.bars.map((b, idx) => {
            const y = 22 + idx * 32
            const scale = 0.85
            const zeroX = 350
            const barWidth = Math.max(16, Math.abs(b.bpC) * scale)
            const x = b.bpC >= 0 ? zeroX : zeroX - barWidth
            const fill = b.bpC >= 0 ? '#22d3ee' : '#f59e0b'
            return (
              <g key={b.formula}>
                <text x="14" y={y + 14} fill="#e2e8f0" fontSize="12" fontWeight="800">
                  {b.formula}
                </text>
                <text x="64" y={y + 14} fill="#94a3b8" fontSize="10.5" fontWeight="600">
                  ({b.molarMass} g/mol)
                </text>
                <rect x={x} y={y + 2} width={barWidth} height="16" rx="4" fill={fill} opacity="0.82" />
                <text
                  x={b.bpC >= 0 ? x + barWidth + 8 : x - 8}
                  y={y + 14}
                  textAnchor={b.bpC >= 0 ? 'start' : 'end'}
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="800"
                >
                  {b.bpC > 0 ? `+${b.bpC}` : b.bpC} °C
                </text>
              </g>
            )
          })}
        </svg>
      )}

      {diagram.type === 'nano-cube' && (
        diagram.photoSrc ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 py-1">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-2.5 flex flex-col items-center gap-1.5">
              <img
                src={diagram.photoSrc}
                alt={diagram.photoAlt || 'Nanoparçacık boyuta bağlı renk değişimi'}
                width={200}
                height={180}
                className="w-[190px] h-[165px] object-contain rounded-xl bg-white"
              />
              {diagram.photoCredit && (
                <span className="text-[10px] text-slate-500">Kaynak: {diagram.photoCredit}</span>
              )}
            </div>
            <div className="space-y-2 text-center sm:text-left max-w-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/35 text-xs font-extrabold text-cyan-300">
                <span><ChemText text={diagram.initialEdgeLabel} /></span>
                <span>→</span>
                <span><ChemText text={diagram.subdividedEdgeLabel} /></span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Soldan sağa nanoparçacık boyutu değiştikçe çözeltinin ışığı soğurma rengi de değişir.
              </p>
            </div>
          </div>
        ) : (
          <svg width="560" height="140" viewBox="0 0 560 140" className="w-full max-w-xl mx-auto">
            <g transform="translate(55,22)">
              <polygon points="35,0 85,0 68,18 18,18" fill="#0891b2" stroke="#67e8f9" strokeWidth="1.6" />
              <rect x="18" y="18" width="50" height="50" fill="#0e7490" stroke="#67e8f9" strokeWidth="1.6" />
              <polygon points="68,18 85,0 85,50 68,68" fill="#155e75" stroke="#67e8f9" strokeWidth="1.6" />
              <text x="50" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="800">
                {diagram.initialEdgeLabel}
              </text>
              <text x="50" y="108" textAnchor="middle" fill="#94a3b8" fontSize="10">
                Yığın Katı Küp
              </text>
            </g>
            <g transform="translate(195,55)">
              <line x1="0" y1="0" x2="110" y2="0" stroke="#fbbf24" strokeWidth="2.5" />
              <polygon points="110,-5 122,0 110,5" fill="#fbbf24" />
              <text x="56" y="-10" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="800">
                Toplam Hacim Sabit
              </text>
              <text x="56" y="17" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="800">
                Yüzey Alanı ↑↑
              </text>
            </g>
            <g transform="translate(360,22)">
              <polygon points="35,0 85,0 68,18 18,18" fill="#059669" stroke="#6ee7b7" strokeWidth="1.5" />
              <rect x="18" y="18" width="50" height="50" fill="#047857" stroke="#6ee7b7" strokeWidth="1.5" />
              <polygon points="68,18 85,0 85,50 68,68" fill="#065f46" stroke="#6ee7b7" strokeWidth="1.5" />
              {[1, 2, 3].map((n) => (
                <React.Fragment key={n}>
                  <line
                    x1={18 + n * 12.5}
                    y1="18"
                    x2={18 + n * 12.5}
                    y2="68"
                    stroke="#a7f3d0"
                    strokeWidth="0.9"
                  />
                  <line
                    x1="18"
                    y1={18 + n * 12.5}
                    x2="68"
                    y2={18 + n * 12.5}
                    stroke="#a7f3d0"
                    strokeWidth="0.9"
                  />
                </React.Fragment>
              ))}
              <text x="50" y="92" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="800">
                {diagram.subdividedEdgeLabel}
              </text>
              <text x="50" y="108" textAnchor="middle" fill="#94a3b8" fontSize="10">
                Çok Sayıda Nanoküp
              </text>
            </g>
          </svg>
        )
      )}

      {diagram.type === 'gas-apparatus' && (
        <svg width="520" height="148" viewBox="0 0 520 148" className="w-full max-w-lg mx-auto">
          {diagram.mode === 'fixed-tank' ? (
            <g>
              <rect
                x="110"
                y="34"
                width="200"
                height="96"
                rx="18"
                fill="rgba(15,23,42,0.85)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />
              <line x1="165" y1="34" x2="165" y2="22" stroke="#94a3b8" strokeWidth="3" />
              <circle cx="165" cy="14" r="12" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
              <text x="165" y="17.5" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="900">
                P?
              </text>
              <line x1="255" y1="34" x2="255" y2="14" stroke="#34d399" strokeWidth="3" />
              <line x1="245" y1="14" x2="265" y2="14" stroke="#34d399" strokeWidth="3" />
              {diagram.extraNote && (
                <text x="322" y="20" fill="#6ee7b7" fontSize="11" fontWeight="800">
                  ↓ {diagram.extraNote}
                </text>
              )}
              {[
                [145, 62],
                [185, 86],
                [235, 58],
                [270, 95],
                [160, 108],
                [215, 70],
              ].map(([px, py], i) => (
                <circle key={i} cx={px} cy={py} r="4" fill="#38bdf8" opacity="0.8" />
              ))}
              <text x="210" y="78" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">
                {diagram.gasLabel}
              </text>
              <text x="210" y="102" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">
                {diagram.volumeLabel} • {diagram.tempLabel}
              </text>
              <text x="380" y="80" fill="#e2e8f0" fontSize="12" fontWeight="800">
                Sabit Hacimli Kap
              </text>
              <text x="380" y="98" fill="#fbbf24" fontSize="11.5" fontWeight="700">
                {diagram.pressureLabel}
              </text>
            </g>
          ) : (
            <g>
              <rect x="70" y="24" width="140" height="106" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
              <rect x="72" y="54" width="136" height="10" fill="#cbd5e1" />
              <line x1="140" y1="8" x2="140" y2="54" stroke="#cbd5e1" strokeWidth="4" />
              <text x="225" y="34" fill="#fbbf24" fontSize="11.5" fontWeight="800">
                ↓ {diagram.pressureLabel}
              </text>
              <text x="140" y="92" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">
                {diagram.gasLabel}
              </text>
              <text x="140" y="112" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
                {diagram.volumeLabel} • {diagram.tempLabel}
              </text>
              {diagram.extraNote && (
                <text x="235" y="92" fill="#34d399" fontSize="12" fontWeight="800">
                  → {diagram.extraNote}
                </text>
              )}
            </g>
          )}
        </svg>
      )}

      {diagram.type === 'graham-tube' && (
        <svg width="620" height="122" viewBox="0 0 620 122" className="w-full max-w-2xl mx-auto">
          <rect x="14" y="30" width="96" height="44" rx="10" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
          <text x="62" y="50" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="900">
            A: {diagram.leftGas.label}
          </text>
          <text x="62" y="65" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
            Mₐ = {diagram.leftGas.molarMass}
          </text>
          <rect x="110" y="40" width="400" height="24" fill="rgba(30,41,59,0.75)" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="52" x2="225" y2="52" stroke="#22d3ee" strokeWidth="2.4" strokeDasharray="5 3" />
          <polygon points="225,48 235,52 225,56" fill="#22d3ee" />
          <line x1="492" y1="52" x2="425" y2="52" stroke="#fbbf24" strokeWidth="2.4" strokeDasharray="5 3" />
          <polygon points="425,48 415,52 425,56" fill="#fbbf24" />
          <line x1="360" y1="26" x2="360" y2="76" stroke="#f472b6" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="360" cy="20" r="9" fill="#be185d" />
          <text x="360" y="23.5" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">
            ?
          </text>
          <line x1="110" y1="88" x2="510" y2="88" stroke="#64748b" strokeWidth="1.5" />
          <text x="110" y="106" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="700">
            0 cm
          </text>
          <text x="310" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800">
            Toplam Uzunluk = {diagram.lengthCm} cm
          </text>
          <text x="510" y="106" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="700">
            {diagram.lengthCm} cm
          </text>
          <rect x="510" y="30" width="96" height="44" rx="10" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
          <text x="558" y="50" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="900">
            B: {diagram.rightGas.label}
          </text>
          <text x="558" y="65" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
            Mₐ = {diagram.rightGas.molarMass}
          </text>
        </svg>
      )}

      {diagram.type === 'reaction-vessel' && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-1">
          <div className="rounded-2xl border border-cyan-500/35 bg-slate-900/90 px-4 py-3 space-y-1.5 min-w-[200px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase text-cyan-300">
                {diagram.mode === 'equilibrium' ? 'Denge Kabı (Başlangıç/An)' : 'Tepkime Kabı'}
              </span>
              {diagram.volumeLabel && (
                <span className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-bold text-slate-300 border border-slate-800">
                  {diagram.volumeLabel}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {diagram.leftItems.map((it) => (
                <span
                  key={it}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-bold text-slate-100"
                >
                  <ChemText text={it} />
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-xl font-black text-amber-300">→</span>
            {diagram.equation && (
              <span className="text-[11px] font-bold text-slate-400">
                <ChemText text={diagram.equation} />
              </span>
            )}
          </div>
          <div className="rounded-2xl border border-violet-500/35 bg-slate-900/90 px-4 py-3 text-center min-w-[180px]">
            <div className="text-[11px] font-black uppercase text-violet-300">Sonuç / İstenen</div>
            <div className="text-xs sm:text-sm font-extrabold text-white mt-1">
              <ChemText text={diagram.rightLabel} />
            </div>
            {diagram.badge && (
              <div className="mt-1 inline-block px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-[10px] font-bold text-amber-300">
                <ChemText text={diagram.badge} />
              </div>
            )}
          </div>
        </div>
      )}

      {diagram.type === 'beaker-mix' && (
        <div className="flex flex-wrap items-center justify-center gap-4 py-1">
          {diagram.beakers.map((bk, idx) => {
            const st = BeakerColorStyles(bk.color)
            return (
              <React.Fragment key={idx}>
                {idx > 0 && !diagram.resultLabel ? null : idx > 0 ? (
                  <span className="text-lg font-black text-slate-400">+</span>
                ) : null}
                <div className="flex flex-col items-center gap-1.5">
                  <svg width="96" height="84" viewBox="0 0 96 84">
                    <path
                      d="M16 12 L16 74 C16 77 19 80 22 80 L74 80 C77 80 80 77 80 74 L80 12"
                      fill="rgba(15,23,42,0.7)"
                      stroke="#94a3b8"
                      strokeWidth="2"
                    />
                    <rect x="18" y="34" width="60" height="44" rx="3" fill={st.liquid} />
                    <line x1="18" y1="34" x2="78" y2="34" stroke={st.stroke} strokeWidth="2" />
                    <text x="48" y="58" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
                      {bk.volumeLabel || bk.label}
                    </text>
                  </svg>
                  <div className="text-center">
                    <div className="text-xs font-extrabold text-white">
                      <ChemText text={bk.label} />
                    </div>
                    <div className="text-[11px] text-slate-400">
                      <ChemText text={bk.content} />
                    </div>
                  </div>
                </div>
              </React.Fragment>
            )
          })}
          {diagram.resultLabel && (
            <>
              <span className="text-xl font-black text-amber-300">→</span>
              <div className="rounded-2xl border border-violet-500/40 bg-violet-950/25 px-4 py-3 text-center">
                <div className="text-[11px] font-black uppercase text-violet-300">Son Çözelti</div>
                <div className="text-xs sm:text-sm font-black text-white mt-0.5">
                  <ChemText text={diagram.resultLabel} />
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {diagram.type === 'atom-economy-flow' && (
        <div className="grid sm:grid-cols-2 gap-3">
          {diagram.routes.map((rt) => (
            <div
              key={rt.title}
              className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-emerald-300">
                  <ChemText text={rt.title} />
                </span>
                {rt.note && (
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-bold text-slate-300 border border-slate-800">
                    <ChemText text={rt.note} />
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <span className="px-2 py-1 rounded bg-slate-950 border border-slate-800">
                  <ChemText text={rt.reactants} />
                </span>
                <span className="text-amber-300">→</span>
                <span className="px-2 py-1 rounded bg-slate-950 border border-slate-800">
                  <ChemText text={rt.products} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {diagram.type === 'enthalpy-profile' && (
        <svg width="560" height="160" viewBox="0 0 560 160" className="w-full max-w-xl mx-auto">
          <line x1="48" y1="16" x2="48" y2="136" stroke="#64748b" strokeWidth="2" />
          <line x1="48" y1="136" x2="365" y2="136" stroke="#64748b" strokeWidth="2" />
          <text
            x="22"
            y="82"
            transform="rotate(-90 22 82)"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="10.5"
            fontWeight="700"
          >
            Potansiyel Enerji
          </text>
          <text x="206" y="152" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontWeight="700">
            Tepkime Koordinatı →
          </text>
          <path
            d={
              diagram.isExothermic
                ? 'M60 56 L125 56 C155 56 175 24 205 24 C235 24 255 112 285 112 L345 112'
                : 'M60 110 L125 110 C155 110 175 24 205 24 C235 24 255 56 285 56 L345 56'
            }
            fill="none"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text x="92" y={diagram.isExothermic ? 47 : 101} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="800">
            {diagram.reactantsLabel}
          </text>
          <text x="312" y={diagram.isExothermic ? 103 : 47} textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800">
            {diagram.productsLabel}
          </text>
          <line x1="125" y1="56" x2="290" y2="56" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="290" y1="58" x2="290" y2="108" stroke="#fbbf24" strokeWidth="2" />
          <text x="304" y="86" fill="#fbbf24" fontSize="11.5" fontWeight="900">
            ΔH = ?
          </text>
          <g transform="translate(382,22)">
            <rect width="166" height="106" rx="12" fill="#0f172a" stroke="#1e293b" strokeWidth="1.5" />
            <text x="83" y="22" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="800">
              Bağ Enerjileri
            </text>
            {diagram.bondNotes.map((note, idx) => (
              <text key={idx} x="14" y={46 + idx * 22} fill="#e2e8f0" fontSize="11" fontWeight="700">
                • {note}
              </text>
            ))}
          </g>
        </svg>
      )}

      {diagram.type === 'galvanic-cell' && (
        <svg width="520" height="168" viewBox="0 0 520 168" className="w-full max-w-lg mx-auto">
          <path d="M135 50 L135 22 L238 22 M282 22 L385 22 L385 50" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="260" cy="22" r="18" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.2" />
          <text x="260" y="27" textAnchor="middle" fill="#fbbf24" fontSize="14" fontWeight="900">
            V
          </text>
          <path
            d="M80 68 L80 144 C80 148 83 150 86 150 L184 150 C187 150 190 148 190 144 L190 68"
            fill="rgba(15,23,42,0.7)"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <rect x="82" y="96" width="106" height="52" rx="3" fill="rgba(6,182,212,0.22)" />
          <rect x="125" y="50" width="20" height="82" rx="3" fill="#64748b" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="135" y="45" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">
            {diagram.leftElectrode}
          </text>
          <text x="135" y="163" textAnchor="middle" fill="#67e8f9" fontSize="10.5" fontWeight="700">
            {diagram.leftSolution}
          </text>
          <path
            d="M168 118 L168 72 C168 62 176 56 186 56 L334 56 C344 56 352 62 352 72 L352 118"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M168 118 L168 72 C168 62 176 56 186 56 L334 56 C344 56 352 62 352 72 L352 118"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="1.6"
          />
          <text x="260" y="76" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="800">
            {diagram.saltBridgeLabel || 'Tuz Köprüsü'}
          </text>
          <path
            d="M330 68 L330 144 C330 148 333 150 336 150 L434 150 C437 150 440 148 440 144 L440 68"
            fill="rgba(15,23,42,0.7)"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <rect x="332" y="96" width="106" height="52" rx="3" fill="rgba(245,158,11,0.22)" />
          <rect x="375" y="50" width="20" height="82" rx="3" fill="#b45309" stroke="#fde68a" strokeWidth="1.5" />
          <text x="385" y="45" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="900">
            {diagram.rightElectrode}
          </text>
          <text x="385" y="163" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700">
            {diagram.rightSolution}
          </text>
        </svg>
      )}

      {diagram.type === 'bioreactor-nanoplastic' && (
        <div className="flex flex-wrap items-center justify-center gap-4 py-1">
          {diagram.showBioreactor && (
            <svg width="265" height="126" viewBox="0 0 265 126" className="shrink-0">
              <rect x="18" y="24" width="120" height="86" rx="16" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
              <rect x="20" y="58" width="116" height="50" rx="12" fill="rgba(16,185,129,0.24)" />
              <text x="78" y="44" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontWeight="800">
                Anaerobik (O₂ Yok)
              </text>
              <text x="78" y="84" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
                Biyokütle + Bakteri
              </text>
              <text x="78" y="99" textAnchor="middle" fill="#a7f3d0" fontSize="9.5">
                pH / Sıcaklık Kontrolü
              </text>
              <path d="M138 38 L190 38" stroke="#22d3ee" strokeWidth="2.5" />
              <polygon points="190,34 200,38 190,42" fill="#22d3ee" />
              <circle cx="222" cy="38" r="18" fill="rgba(6,182,212,0.18)" stroke="#22d3ee" strokeWidth="1.8" />
              <text x="222" y="42" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="900">
                H₂(g)
              </text>
              <text x="132" y="122" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
                Karanlık Fermantasyon Reaktörü
              </text>
            </svg>
          )}

          {diagram.showPlasticScale && (
            <div className="flex flex-col sm:flex-row items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 p-3">
              <div className="flex flex-col items-center gap-1">
                <img
                  src="/images/tests/kimya/microplastics.jpg"
                  alt="Sediman örneklerinden alınmış gerçek mikroplastik mikroskop görüntüsü"
                  width={180}
                  height={120}
                  className="w-[180px] h-[120px] object-cover rounded-xl border border-slate-700"
                />
                <span className="text-[10px] text-slate-500">
                  Mikroskop: Wikimedia Commons (CC BY 4.0)
                </span>
              </div>

              <svg width="290" height="106" viewBox="0 0 290 106" className="shrink-0 max-w-full">
                <rect x="4" y="14" width="78" height="54" rx="10" fill="#0f172a" stroke="#64748b" strokeWidth="1.8" />
                <text x="43" y="37" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="800">
                  Makroplastik
                </text>
                <text x="43" y="54" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                  &gt; 5 mm
                </text>
                <text x="93" y="45" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="900">
                  →
                </text>
                <rect x="104" y="14" width="78" height="54" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8" />
                <text x="143" y="37" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="800">
                  Mikroplastik
                </text>
                <text x="143" y="54" textAnchor="middle" fill="#fcd34d" fontSize="9.5">
                  &lt; 5 mm
                </text>
                <text x="193" y="45" textAnchor="middle" fill="#fb7185" fontSize="13" fontWeight="900">
                  →
                </text>
                <rect x="204" y="14" width="78" height="54" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth="1.8" />
                <text x="243" y="37" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="800">
                  Nanoplastik
                </text>
                <text x="243" y="54" textAnchor="middle" fill="#fda4af" fontSize="9.5">
                  &lt; 100 nm
                </text>
                <text x="145" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="700">
                  Yüzey / Hacim &amp; Biyobirikim Riski Artar
                </text>
              </svg>
            </div>
          )}
        </div>
      )}
    </figure>
  )
}
