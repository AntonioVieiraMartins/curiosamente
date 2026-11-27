import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Neurônio ilustrativo: repouso em −70 mV, limiar em −55 mV e pico em +40 mV
const REPOUSO = -70
const LIMIAR = -55
const y = (mv: number) => 110 - ((mv + 80) / 130) * 100

export default function LimiarDoNeuronio() {
  const [est, setEst] = useState(5)
  const dispara = REPOUSO + est >= LIMIAR
  const pontos = dispara
    ? [[10, REPOUSO], [70, REPOUSO], [90, LIMIAR], [105, 40], [130, -80], [155, REPOUSO], [250, REPOUSO]]
    : [[10, REPOUSO], [70, REPOUSO], [100, REPOUSO + est], [130, REPOUSO + est], [170, REPOUSO], [250, REPOUSO]]
  const freq = dispara ? Math.round(10 + (REPOUSO + est - LIMIAR) * 10) : 0
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Tudo ou nada: o limiar do neurônio</p>
      <svg viewBox="0 0 260 125" className="mt-3 w-full" role="img" aria-label="Gráfico da voltagem do neurônio ao longo do tempo">
        <line x1={10} y1={y(LIMIAR)} x2={250} y2={y(LIMIAR)} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <text x={252} y={y(LIMIAR) + 3} fontSize="8" fill="var(--color-coral)">limiar</text>
        <line x1={10} y1={y(REPOUSO)} x2={250} y2={y(REPOUSO)} stroke="var(--color-borda)" />
        <polyline points={pontos.map(([x, mv]) => `${x},${y(mv)}`).join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        <text x={10} y={10} fontSize="9" fill="var(--color-suave)">+40 mV</text>
        <text x={10} y={122} fontSize="9" fill="var(--color-suave)">−70 mV (repouso)</text>
      </svg>
      <Deslizante rotulo="Estímulo recebido (mV a mais)" valor={est} min={0} max={30} passo={1} aoMudar={setEst} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {dispara ? <>O estímulo passou do limiar de −55 mV: o neurônio <strong>dispara</strong>, com o pico de sempre (+40 mV). Um estímulo mais forte não faz um pico maior, e sim <strong>mais picos por segundo</strong>: cerca de <strong>{freq} por segundo</strong>.</> : <>Com esse estímulo o neurônio chega a {REPOUSO + est} mV, abaixo do limiar de −55 mV. <strong>Nada acontece</strong>, e a voltagem volta ao repouso.</>} Valores ilustrativos.
      </p>
    </div>
  )
}
