import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Energia da mola vira energia de altura: ½·k·x² = m·g·h (sem atrito e sem ar)
export default function MolaLancaBola() {
  const [k, setK] = useState(400)
  const [x, setX] = useState(0.1)
  const [m, setM] = useState(0.1)
  const g = 9.8
  const Ep = 0.5 * k * x * x
  const h = Ep / (m * g)
  const v = Math.sqrt((2 * Ep) / m)
  const py = (hh: number) => 120 - Math.min(hh, 10) * 10
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Mola que lança uma bolinha para cima</p>
      <svg viewBox="0 0 290 130" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Mola lançando uma bolinha">
        <line x1={10} y1={120} x2={280} y2={120} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <polyline points={`145,120 138,113 152,106 138,99 152,92 145,${100 - x * 80}`} fill="none" stroke="var(--color-verde)" strokeWidth="2" />
        <line x1={200} y1={120} x2={200} y2={py(h)} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <circle cx={200} cy={py(h)} r={6} fill="var(--color-coral)" />
        <text x={208} y={py(h) + 3} fontSize="8" fill="var(--color-suave)">sobe {br(h, 2)} m{h > 10 ? ' (cortado)' : ''}</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Controle rotulo={`Rigidez k: ${k} N/m`} valor={k} min={100} max={1000} passo={100} cor="verde" aoMudar={setK} />
        <Controle rotulo={`Compressão: ${br(x * 100, 0)} cm`} valor={x} min={0.02} max={0.2} passo={0.02} cor="azul" aoMudar={setX} />
        <Controle rotulo={`Massa: ${br(m * 1000, 0)} g`} valor={m} min={0.05} max={0.5} passo={0.05} cor="coral" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Energia da mola: ½ × {k} × {br(x, 2)}² = <strong>{br(Ep, 2)} J</strong>. Tudo vira altura: m·g·h = {br(Ep, 2)}, então h = <strong>{br(h, 2)} m</strong>. Na saída, a velocidade é {br(v, 1)} m/s.
      </p>
    </div>
  )
}
