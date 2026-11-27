import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Peso = massa × g: a massa é a mesma em todo lugar, o peso muda
const mundos = [
  { nome: 'Lua', g: 1.6 },
  { nome: 'Marte', g: 3.7 },
  { nome: 'Terra', g: 9.8 },
  { nome: 'Júpiter', g: 24.8 },
]

export default function PesoNosMundos() {
  const [m, setM] = useState(60)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Massa é uma, peso depende do lugar</p>
      <svg viewBox="0 0 290 120" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Barras com o peso em cada mundo">
        <line x1={20} y1={105} x2={280} y2={105} stroke="var(--color-texto)" strokeOpacity="0.4" />
        {mundos.map((w, i) => {
          const peso = m * w.g
          const h = (peso / (100 * 24.8)) * 90
          return (
            <g key={w.nome}>
              <rect x={36 + i * 62} y={105 - h} width={38} height={h} rx={3} fill="var(--color-azul)" fillOpacity={w.nome === 'Terra' ? 0.8 : 0.45} />
              <text x={55 + i * 62} y={115} fontSize="8" textAnchor="middle" fill="var(--color-suave)">{w.nome}</text>
              <text x={55 + i * 62} y={105 - h - 3} fontSize="8" textAnchor="middle" fill="var(--color-texto)">{br(peso, 0)} N</text>
            </g>
          )
        })}
      </svg>
      <div className="mt-3">
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={10} max={100} passo={5} cor="coral" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Sua massa é {m} kg em qualquer lugar. O peso é P = m × g: na Terra (g = 9,8) são <strong>{br(m * 9.8, 0)} N</strong>; na Lua (g = 1,6), {br(m * 1.6, 0)} N; em Marte (g = 3,7), {br(m * 3.7, 0)} N; em Júpiter (g = 24,8), {br(m * 24.8, 0)} N. Valores de g arredondados.
      </p>
    </div>
  )
}
