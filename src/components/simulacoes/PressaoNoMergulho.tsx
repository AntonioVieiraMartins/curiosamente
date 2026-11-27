import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Pressão num líquido: p = p0 + ρ·g·h (p0 é a pressão da atmosfera sobre a superfície)
const liquidos = [
  { nome: 'Água doce', rho: 1000 },
  { nome: 'Água do mar', rho: 1025 },
  { nome: 'Mercúrio', rho: 13600 },
]

export default function PressaoNoMergulho() {
  const [h, setH] = useState(10)
  const [i, setI] = useState(0)
  const p0 = 101325
  const rho = liquidos[i].rho
  const p = p0 + rho * 9.8 * h
  const atm = p / p0
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pressão no fundo de um líquido: p₀ + ρ · g · h</p>
      <svg viewBox="0 0 290 130" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Mergulhador numa certa profundidade">
        <rect x={10} y={20} width={270} height={100} fill="var(--color-azul)" fillOpacity="0.15" />
        <line x1={10} y1={20} x2={280} y2={20} stroke="var(--color-azul)" strokeWidth="2" />
        <circle cx={145} cy={20 + Math.min(h / 60, 1) * 92} r={7} fill="var(--color-coral)" />
        <text x={152} y={20 + Math.min(h / 60, 1) * 92 + 3} fontSize="8" fill="var(--color-suave)">{h} m</text>
        <text x={14} y={14} fontSize="8" fill="var(--color-suave)">superfície: 1 atm</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Profundidade: ${h} m`} valor={h} min={0} max={60} passo={1} cor="coral" aoMudar={setH} />
        <label className="block text-sm font-semibold">Líquido
          <select value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3">
            {liquidos.map((l, k) => (<option key={l.nome} value={k}>{l.nome} ({l.rho} kg/m³)</option>))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A {h} m de profundidade: p = 101.325 + {rho} × 9,8 × {h} = <strong>{br(p / 1000, 0)} kPa</strong> ≈ <strong>{br(atm, 1)} atm</strong>. Na água, a pressão sobe cerca de 1 atm a cada 10 m. No mercúrio, que é bem mais denso, sobe muito mais depressa.
      </p>
    </div>
  )
}
