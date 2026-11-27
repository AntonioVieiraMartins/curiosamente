import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Soma de a₁ + a₁q + a₁q² + ... com |q| menor que 1: as somas parciais se aproximam de a₁ ÷ (1 − q)
export default function SomaSemFim() {
  const [q, setQ] = useState(0.5)
  const [n, setN] = useState(6)
  const a1 = 1
  const limite = a1 / (1 - q)
  const parciais: number[] = []
  let s = 0
  for (let i = 0; i < n; i++) {
    s += a1 * Math.pow(q, i)
    parciais.push(s)
  }
  const topo = Math.max(limite, ...parciais) * 1.1
  const larg = 280 / n

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Somar infinitos termos e dar um número só</p>
      <svg viewBox="0 0 300 160" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Somas parciais se aproximando do limite ${br(limite, 2)}`}>
        {parciais.map((p, i) => (
          <rect key={i} x={14 + i * larg} y={140 - (p / topo) * 120} width={larg - 3} height={(p / topo) * 120} fill="var(--color-verde)" fillOpacity="0.7" />
        ))}
        <line x1={10} y1={140 - (limite / topo) * 120} x2={295} y2={140 - (limite / topo) * 120} stroke="var(--color-coral)" strokeWidth="2" strokeDasharray="5 4" />
        <text x={292} y={140 - (limite / topo) * 120 - 4} textAnchor="end" fontSize="9" fill="var(--color-coral)">limite {br(limite, 2)}</text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Razão (q), com a₁ = 1" valor={q} min={0.1} max={0.9} passo={0.1} aoMudar={setQ} />
        <Deslizante rotulo="Quantos termos somados" valor={n} min={1} max={20} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Soma dos {n} primeiros termos: <strong>{br(parciais[n - 1], 4)}</strong>. Soma de todos, sem fim: a₁ ÷ (1 − q) = 1 ÷ {br(1 - q, 1)} = <strong>{br(limite, 4)}</strong>. Faltam {br(limite - parciais[n - 1], 4)}.
      </p>
    </div>
  )
}
