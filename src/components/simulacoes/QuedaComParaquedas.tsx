import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Resistência do ar: R = k·v². Quando R = peso, a velocidade para de crescer (velocidade terminal).
export default function QuedaComParaquedas() {
  const [k, setK] = useState(0.25)
  const [m, setM] = useState(80)
  const g = 9.8
  const vt = Math.sqrt((m * g) / k)
  const dt = 0.05
  const T = 25
  const pts: string[] = []
  let v = 0
  for (let i = 0; i <= T / dt; i++) {
    if (i % 10 === 0) pts.push(`${20 + (i * dt / T) * 250},${105 - Math.min(v, 90) * 0.95}`)
    v += (g - (k * v * v) / m) * dt
  }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Velocidade na queda com resistência do ar</p>
      <svg viewBox="0 0 290 120" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Velocidade em função do tempo na queda com ar">
        <line x1={20} y1={105} x2={275} y2={105} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <line x1={20} y1={10} x2={20} y2={105} stroke="var(--color-texto)" strokeOpacity="0.5" />
        <polyline points={pts.join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth="2.5" />
        <text x={275} y={116} fontSize="8" textAnchor="end" fill="var(--color-suave)">tempo (25 s) →</text>
        <text x={24} y={14} fontSize="8" fill="var(--color-suave)">velocidade (até 90 m/s)</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Resistência do ar (k): ${br(k, 2)}`} valor={k} min={0.05} max={2} passo={0.05} cor="coral" aoMudar={setK} />
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={40} max={120} passo={10} cor="azul" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A resistência do ar cresce com a velocidade (R = k × v²). Quando ela iguala o peso, a força resultante zera e a velocidade para de aumentar: velocidade terminal = √(m × g ÷ k) = <strong>{br(vt, 0)} m/s ({br(vt * 3.6, 0)} km/h)</strong>. Com o paraquedas aberto (k grande), ela cai muito. Valores de k ilustrativos.
      </p>
    </div>
  )
}
