import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Lei da gravitação: F = G·m1·m2 ÷ d². Mostra a força relativa (1 = situação inicial).
export default function ForcaEDistancia() {
  const [m1, setM1] = useState(1)
  const [m2, setM2] = useState(1)
  const [d, setD] = useState(1)
  const F = (m1 * m2) / (d * d)
  const r1 = 10 + m1 * 6
  const r2 = 10 + m2 * 6
  const dist = 40 + d * 60
  const x1 = 145 - dist / 2
  const x2 = 145 + dist / 2
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Força de gravidade entre dois corpos</p>
      <svg viewBox="0 0 290 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Dois corpos a uma certa distância">
        <circle cx={x1} cy={40} r={r1} fill="var(--color-azul)" fillOpacity="0.5" />
        <circle cx={x2} cy={40} r={r2} fill="var(--color-coral)" fillOpacity="0.5" />
        <line x1={x1 + r1} y1={40} x2={x1 + r1 + Math.min(F, 8) * 8} y2={40} stroke="var(--color-texto)" strokeWidth="2" />
        <line x1={x2 - r2} y1={40} x2={x2 - r2 - Math.min(F, 8) * 8} y2={40} stroke="var(--color-texto)" strokeWidth="2" />
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Controle rotulo={`Massa A: ${m1}×`} valor={m1} min={1} max={4} passo={1} cor="azul" aoMudar={setM1} />
        <Controle rotulo={`Massa B: ${m2}×`} valor={m2} min={1} max={4} passo={1} cor="coral" aoMudar={setM2} />
        <Controle rotulo={`Distância: ${br(d)}×`} valor={d} min={0.5} max={4} passo={0.5} cor="verde" aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        F = G·m₁·m₂ ÷ d²: com massas {m1}× e {m2}× e distância {br(d)}×, a força fica <strong>{br(F, 2)} vez(es)</strong> a força inicial. Dobrar a distância divide a força por 4; dobrar uma das massas dobra a força. As setas têm tamanho limitado na figura.
      </p>
    </div>
  )
}
