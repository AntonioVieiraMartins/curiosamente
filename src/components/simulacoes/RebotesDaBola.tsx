import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Cada rebote devolve só uma fração da energia (o resto vira calor e som): as alturas formam uma PG
export default function RebotesDaBola() {
  const [h0, setH0] = useState(2)
  const [f, setF] = useState(0.7)
  const alturas = Array.from({ length: 8 }, (_, n) => h0 * Math.pow(f, n))
  let n1 = 0
  while (h0 * Math.pow(f, n1) > 0.01 && n1 < 200) n1++
  const X = (n: number) => 20 + n * 32
  const Y = (h: number) => 105 - (h / 5) * 90
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Rebotes: a energia vai virando calor</p>
      <svg viewBox="0 0 290 115" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Alturas da bola em cada rebote">
        <line x1={10} y1={105} x2={280} y2={105} stroke="var(--color-texto)" strokeOpacity="0.4" />
        {alturas.map((h, n) => (
          <g key={n}>
            <rect x={X(n)} y={Y(h)} width={22} height={105 - Y(h)} rx={3} fill="var(--color-azul)" fillOpacity={0.75 - n * 0.06} />
            <text x={X(n) + 11} y={Y(h) - 3} fontSize="7" textAnchor="middle" fill="var(--color-suave)">{br(h, 2)}</text>
          </g>
        ))}
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Altura inicial: ${br(h0, 1)} m`} valor={h0} min={1} max={5} passo={0.5} cor="azul" aoMudar={setH0} />
        <Controle rotulo={`Energia mantida em cada rebote: ${br(f * 100, 0)}%`} valor={f} min={0.3} max={0.9} passo={0.05} cor="coral" aoMudar={setF} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Depois de cada rebote, a bola sobe {br(f * 100, 0)}% da altura anterior: a energia guardada na altura é multiplicada por {br(f, 2)}. A energia não some: o resto vira calor, som e deformação. Depois de {n1} rebotes, a bola sobe menos de 1 cm.
      </p>
    </div>
  )
}
