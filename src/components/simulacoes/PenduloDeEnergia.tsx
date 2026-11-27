import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Pêndulo de 1 m solto de um ângulo inicial: a energia total fica igual em todos os pontos
export default function PenduloDeEnergia() {
  const [a0, setA0] = useState(60)
  const [pos, setPos] = useState(0)
  const g = 9.8
  const L = 1
  const a = Math.min(Math.abs(pos), a0)
  const rad = (a * Math.PI) / 180
  const rad0 = (a0 * Math.PI) / 180
  const hMax = L * (1 - Math.cos(rad0))
  const h = L * (1 - Math.cos(rad))
  const m = 1
  const Ep = m * g * h
  const Ec = m * g * (hMax - h)
  const v = Math.sqrt((2 * Ec) / m)
  const sinal = pos < 0 ? -1 : 1
  const bx = 145 + sinal * Math.sin(rad) * 80
  const by = 20 + Math.cos(rad) * 80
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pêndulo de 1 m e 1 kg</p>
      <svg viewBox="0 0 290 120" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Pêndulo balançando">
        <line x1={145} y1={20} x2={bx} y2={by} stroke="var(--color-texto)" strokeOpacity="0.6" />
        <circle cx={145} cy={20} r={3} fill="var(--color-texto)" />
        <circle cx={bx} cy={by} r={8} fill="var(--color-coral)" />
        <line x1={10} y1={100} x2={280} y2={100} stroke="var(--color-texto)" strokeOpacity="0.2" strokeDasharray="3 3" />
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Ângulo de largada: ${a0}°`} valor={a0} min={10} max={80} passo={5} cor="coral" aoMudar={(v2) => { setA0(v2); setPos(0) }} />
        <Controle rotulo={`Posição agora: ${pos}°`} valor={pos} min={-a0} max={a0} passo={5} cor="azul" aoMudar={setPos} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm">
        <div className="rounded-xl bg-fundo p-2"><div className="font-semibold text-azul">Potencial</div><div>{br(Ep, 2)} J</div></div>
        <div className="rounded-xl bg-fundo p-2"><div className="font-semibold text-coral">Cinética</div><div>{br(Ec, 2)} J</div></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Soma Ep + Ec = {br(Ep + Ec, 2)} J em qualquer ponto (sem ar). Nas pontas, tudo é potencial e a velocidade é zero. Embaixo, tudo é cinético: v = <strong>{br(v, 2)} m/s</strong> nesta posição. Note que a massa não aparece na velocidade.
      </p>
    </div>
  )
}
