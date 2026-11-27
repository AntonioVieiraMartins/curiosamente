import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// 3ª lei: duas pessoas de patins se empurram. Forças iguais, acelerações diferentes.
export default function ParDeAcaoEReacao() {
  const [mA, setMA] = useState(40)
  const [mB, setMB] = useState(80)
  const F = 100 // newtons, durante o empurrão
  const aA = F / mA
  const aB = F / mB
  const dt = 0.4
  const vA = aA * dt
  const vB = aB * dt
  const cx = 145
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ação e reação: o empurrão</p>
      <svg viewBox="0 0 290 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Duas pessoas de patins se afastando">
        <line x1={8} y1={64} x2={282} y2={64} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <circle cx={cx - 30 - vA * 14} cy={42} r={8 + mA / 12} fill="var(--color-azul)" fillOpacity="0.6" />
        <circle cx={cx + 30 + vB * 14} cy={42} r={8 + mB / 12} fill="var(--color-coral)" fillOpacity="0.6" />
        <text x={cx - 30 - vA * 14} y={20} fontSize="8" textAnchor="middle" fill="var(--color-suave)">A: {mA} kg</text>
        <text x={cx + 30 + vB * 14} y={20} fontSize="8" textAnchor="middle" fill="var(--color-suave)">B: {mB} kg</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Massa de A: ${mA} kg`} valor={mA} min={20} max={100} passo={10} cor="azul" aoMudar={setMA} />
        <Controle rotulo={`Massa de B: ${mB} kg`} valor={mB} min={20} max={100} passo={10} cor="coral" aoMudar={setMB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        As duas forças valem {F} N (iguais e opostas). Mas a = F ÷ m: A ganha {br(aA, 2)} m/s² e B, {br(aB, 2)} m/s². Depois de 0,4 s de empurrão, A sai a {br(vA, 2)} m/s e B a {br(vB, 2)} m/s. <strong>Quem tem menos massa sai mais rápido.</strong>
      </p>
    </div>
  )
}
