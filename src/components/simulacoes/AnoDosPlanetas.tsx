import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// 3ª lei de Kepler: T² = a³ (T em anos, a em unidades astronômicas)
const planetas = [
  { nome: 'Mercúrio', a: 0.39 },
  { nome: 'Vênus', a: 0.72 },
  { nome: 'Terra', a: 1 },
  { nome: 'Marte', a: 1.52 },
  { nome: 'Júpiter', a: 5.2 },
  { nome: 'Saturno', a: 9.58 },
]

export default function AnoDosPlanetas() {
  const [a, setA] = useState(1.52)
  const T = Math.pow(a, 1.5)
  const X = (u: number) => 20 + (u / 10) * 250
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Terceira lei de Kepler: T² = a³</p>
      <svg viewBox="0 0 290 70" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Planetas ao longo da distância ao Sol">
        <circle cx={14} cy={30} r={7} fill="var(--color-amarelo)" />
        <line x1={20} y1={30} x2={275} y2={30} stroke="var(--color-texto)" strokeOpacity="0.25" />
        {planetas.map((p) => (
          <g key={p.nome}>
            <circle cx={X(p.a)} cy={30} r={3} fill="var(--color-azul)" />
            <text x={X(p.a)} y={46 + (p.a < 1 ? (p.a < 0.5 ? 0 : 10) : 0)} fontSize="7" textAnchor="middle" fill="var(--color-suave)">{p.nome}</text>
          </g>
        ))}
        <circle cx={X(a)} cy={30} r={5} fill="none" stroke="var(--color-coral)" strokeWidth="2" />
      </svg>
      <div className="mt-3">
        <Controle rotulo={`Distância ao Sol: ${br(a, 2)} UA`} valor={a} min={0.4} max={10} passo={0.1} cor="coral" aoMudar={setA} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com a = {br(a, 2)} UA (1 UA é a distância Terra–Sol), T = √(a³) = <strong>{br(T, 2)} anos</strong>. Quanto mais longe do Sol, mais devagar o planeta anda e mais comprido é o seu ano. Marte (1,52 UA) leva cerca de 1,9 ano; Júpiter (5,2 UA), cerca de 12 anos.
      </p>
    </div>
  )
}
