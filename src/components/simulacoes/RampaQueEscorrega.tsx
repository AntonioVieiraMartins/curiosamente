import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Rampa: o bloco escorrega quando tan(ângulo) passa de μ (estático)
export default function RampaQueEscorrega() {
  const [ang, setAng] = useState(20)
  const [mu, setMu] = useState(0.5)
  const rad = (ang * Math.PI) / 180
  const g = 9.8
  const desliza = Math.tan(rad) > mu
  const a = desliza ? g * (Math.sin(rad) - mu * Math.cos(rad)) : 0
  const angCrit = (Math.atan(mu) * 180) / Math.PI
  const L = 200
  const x1 = 40 + L * Math.cos(rad)
  const y1 = 105 - L * Math.sin(rad)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Rampa e atrito</p>
      <svg viewBox="0 0 290 120" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Bloco numa rampa inclinada">
        <line x1={40} y1={105} x2={x1} y2={y1} stroke="var(--color-texto)" strokeWidth="3" />
        <line x1={40} y1={105} x2={x1} y2={105} stroke="var(--color-texto)" strokeOpacity="0.25" strokeDasharray="3 3" />
        <circle cx={x1 - 70 * Math.cos(rad) - 8 * Math.sin(rad)} cy={y1 + 70 * Math.sin(rad) - 8 * Math.cos(rad)} r={8} fill={desliza ? 'var(--color-coral)' : 'var(--color-verde)'} />
        <text x={60} y={100} fontSize="8" fill="var(--color-suave)">{ang}°</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Ângulo da rampa: ${ang}°`} valor={ang} min={0} max={60} passo={1} cor="azul" aoMudar={setAng} />
        <Controle rotulo={`Coeficiente de atrito μ: ${br(mu, 2)}`} valor={mu} min={0.1} max={1} passo={0.05} cor="coral" aoMudar={setMu} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O bloco começa a escorregar quando tan(ângulo) passa de μ, ou seja, acima de <strong>{br(angCrit, 0)}°</strong>.{' '}
        {desliza
          ? `Aqui ele escorrega, com aceleração de cerca de ${br(a, 1)} m/s² (a = g × (sen − μ × cos)).`
          : 'Aqui o atrito segura o bloco: ele fica parado.'}
      </p>
    </div>
  )
}
