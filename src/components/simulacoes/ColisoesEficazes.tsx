import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Distribuição de energia das partículas (forma de Maxwell-Boltzmann, ilustrativa).
// A fração com energia acima da ativação cresce muito com a temperatura; o catalisador abaixa a linha da ativação.
function dist(e: number, T: number) {
  const kT = T / 300
  return (e / (kT * kT)) * Math.exp(-e / kT)
}

export default function ColisoesEficazes() {
  const [T, setT] = useState(300)
  const [cat, setCat] = useState(false)
  const Ea = cat ? 3 : 5
  const passo = 0.05
  let total = 0
  let acima = 0
  for (let e = 0; e < 20; e += passo) {
    const v = dist(e, T) * passo
    total += v
    if (e >= Ea) acima += v
  }
  const pct = (acima / total) * 100
  const X = (e: number) => 20 + (e / 10) * 270
  const max = Math.max(...Array.from({ length: 200 }, (_, k) => dist(k * 0.05, 200)))
  const Y = (v: number) => 115 - (v / max) * 100
  const pts = Array.from({ length: 201 }, (_, k) => k * 0.05).map((e) => `${X(e)},${Y(dist(e, T))}`).join(' ')
  const area = `M${X(Ea)},115 ` + Array.from({ length: Math.round((10 - Ea) / 0.05) + 1 }, (_, k) => Ea + k * 0.05).map((e) => `L${X(e)},${Y(dist(e, T))}`).join(' ') + ` L${X(10)},115 Z`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantas colisões têm energia suficiente?</p>
      <svg viewBox="0 0 300 125" className="mt-3 h-auto w-full" role="img" aria-label={`${pct.toFixed(1)} por cento das partículas acima da energia de ativação`}>
        <path d={area} fill="color-mix(in srgb, var(--color-coral) 30%, white)" />
        <polyline points={pts} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={20} y1={115} x2={295} y2={115} stroke="var(--color-borda)" />
        <line x1={X(Ea)} y1={10} x2={X(Ea)} y2={115} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <text x={X(Ea) + 4} y={20} fontSize={10} fill="var(--color-coral)">energia de ativação</text>
        <text x={293} y={124} fontSize={10} textAnchor="end" fill="var(--color-suave)">energia da partícula →</text>
      </svg>
      <Deslizante rotulo="Temperatura (K)" valor={T} min={250} max={450} passo={25} aoMudar={setT} />
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={cat} onChange={(e) => setCat(e.target.checked)} className="h-5 w-5 accent-[var(--color-verde)]" />
        Usar um catalisador
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A {T} K, cerca de <strong>{pct.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%</strong> das partículas têm energia para reagir (a área colorida). Esquentar espalha a curva para a direita, e a área cresce muito. {cat ? 'O catalisador abaixou a energia de ativação: muito mais partículas passam a ter energia suficiente, sem precisar esquentar.' : 'Experimente o catalisador.'} Curva ilustrativa.
      </p>
    </div>
  )
}
