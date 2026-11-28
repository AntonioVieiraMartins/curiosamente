import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Pontos de ebulição (°C, a 1 atm, valores de tabela arredondados) dos alcanos de cadeia normal.
const ALCANOS = [
  { nome: 'Metano', f: 'CH₄', pe: -162, onde: 'gás natural, biogás' },
  { nome: 'Etano', f: 'C₂H₆', pe: -89, onde: 'parte do gás natural' },
  { nome: 'Propano', f: 'C₃H₈', pe: -42, onde: 'gás de cozinha (GLP)' },
  { nome: 'Butano', f: 'C₄H₁₀', pe: -1, onde: 'gás de cozinha e de isqueiro' },
  { nome: 'Pentano', f: 'C₅H₁₂', pe: 36, onde: 'solventes' },
  { nome: 'Hexano', f: 'C₆H₁₄', pe: 69, onde: 'extração de óleo de soja' },
  { nome: 'Heptano', f: 'C₇H₁₆', pe: 98, onde: 'gasolina' },
  { nome: 'Octano', f: 'C₈H₁₈', pe: 126, onde: 'gasolina' },
]

export default function CadeiaEPontoDeEbulicao() {
  const [i, setI] = useState(2)
  const a = ALCANOS[i]
  const estado = a.pe < 25 ? 'gás' : 'líquido'
  const X = (k: number) => 30 + k * 35
  const Y = (pe: number) => 110 - ((pe + 170) / 300) * 100
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cadeia maior, ponto de ebulição maior</p>
      <svg viewBox="0 0 300 125" className="mt-3 h-auto w-full" role="img" aria-label="Pontos de ebulição dos alcanos de 1 a 8 carbonos">
        <line x1={20} y1={Y(25)} x2={295} y2={Y(25)} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <text x={292} y={Y(25) - 4} fontSize={9} textAnchor="end" fill="var(--color-coral)">25 °C (ambiente)</text>
        {ALCANOS.map((x, k) => (
          <g key={x.nome}>
            <circle cx={X(k)} cy={Y(x.pe)} r={k === i ? 6 : 4} fill={k === i ? 'var(--color-azul)' : 'var(--color-borda)'} />
            <text x={X(k)} y={122} fontSize={9} textAnchor="middle" fill="var(--color-suave)">C{k + 1}</text>
          </g>
        ))}
      </svg>
      <label className="block text-sm font-semibold">Número de carbonos: {i + 1}
        <input type="range" min={0} max={7} value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 w-full accent-[var(--color-azul)]" />
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{a.nome} ({a.f})</strong>: ferve a <strong>{a.pe} °C</strong>, então à temperatura ambiente é <strong>{estado}</strong>. Onde aparece: {a.onde}. Moléculas maiores se atraem mais umas às outras, e é preciso mais calor para separá-las. É assim que as refinarias separam o petróleo: cada fração ferve numa faixa de temperatura.
      </p>
    </div>
  )
}
