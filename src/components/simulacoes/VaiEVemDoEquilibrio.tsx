import { useState } from 'react'
import { cartao } from '../ui/estilos'

// A ⇌ B com velocidades v₁ = k₁[A] e v₂ = k₂[B] (k₁ = 0,10; k₂ = 0,05 por minuto). No equilíbrio, [B]/[A] = k₁/k₂ = 2.
const K1 = 0.1
const K2 = 0.05
const PASSOS = 80

function simular(a0: number, b0: number, extraA: number, quando: number) {
  let a = a0
  let b = b0
  const pa: number[] = []
  const pb: number[] = []
  for (let t = 0; t <= PASSOS; t++) {
    if (t === quando && extraA) a += extraA
    pa.push(a)
    pb.push(b)
    const ida = K1 * a
    const volta = K2 * b
    a += volta - ida
    b += ida - volta
  }
  return { pa, pb }
}

export default function VaiEVemDoEquilibrio() {
  const [extra, setExtra] = useState(0)
  const { pa, pb } = simular(1.2, 0, extra, 40)
  const X = (t: number) => 25 + (t / PASSOS) * 265
  const Y = (c: number) => 115 - (c / 1.8) * 100
  const linha = (v: number[]) => v.map((c, t) => `${X(t)},${Y(c)}`).join(' ')
  const aFim = pa[PASSOS]
  const bFim = pb[PASSOS]
  const fmt = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A ⇌ B: o vaivém que chega ao equilíbrio</p>
      <svg viewBox="0 0 300 130" className="mt-3 h-auto w-full" role="img" aria-label="Concentrações de A e de B ao longo do tempo">
        <line x1={25} y1={115} x2={295} y2={115} stroke="var(--color-borda)" />
        <line x1={25} y1={10} x2={25} y2={115} stroke="var(--color-borda)" />
        <polyline points={linha(pa)} fill="none" stroke="var(--color-coral)" strokeWidth={2.5} />
        <polyline points={linha(pb)} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        {extra > 0 && <line x1={X(40)} y1={10} x2={X(40)} y2={115} stroke="var(--color-suave)" strokeDasharray="3 3" />}
        <text x={30} y={20} fontSize={10} fill="var(--color-coral)">[A] reagente</text>
        <text x={110} y={20} fontSize={10} fill="var(--color-azul)">[B] produto</text>
        <text x={293} y={127} fontSize={10} textAnchor="end" fill="var(--color-suave)">tempo →</text>
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => setExtra(0.6)} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Acrescentar A no meio</button>
        <button type="button" onClick={() => setExtra(0)} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        No começo só há A, e a ida (A → B) é rápida. Conforme B se forma, a volta (B → A) acelera. Quando as duas velocidades ficam iguais, as concentrações <strong>param de mudar</strong>: [A] ≈ {fmt(aFim)} e [B] ≈ {fmt(bFim)} mol/L. Repare que elas não ficam iguais: a razão [B]/[A] fica perto de <strong>{fmt(bFim / aFim)}</strong>, que é o K desta reação.{' '}
        {extra > 0 ? 'Quando você acrescentou A, a ida acelerou e formou mais B, até a razão voltar ao mesmo K: é o princípio de Le Chatelier.' : ''} Modelo ilustrativo.
      </p>
    </div>
  )
}
