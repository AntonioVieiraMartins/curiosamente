import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Histograma: o formato depende da largura escolhida para as classes
const IDADES = [12, 14, 15, 15, 16, 17, 18, 18, 19, 20, 21, 21, 22, 22, 23, 24, 24, 25, 25, 26, 27, 28, 28, 29, 30, 31, 33, 34, 36, 38, 40, 41, 45, 47, 52, 55, 58, 63, 67, 72]

export default function HistogramaDeIntervalos() {
  const [larg, setLarg] = useState(10)
  const inicio = 10
  const n = Math.ceil((75 - inicio) / larg)
  const cont = Array.from({ length: n }, (_, i) => IDADES.filter((v) => v >= inicio + i * larg && v < inicio + (i + 1) * larg).length)
  const max = Math.max(...cont, 1)
  const w = 260 / n

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Idades de 40 frequentadores de uma biblioteca</p>
      <div className="mt-3"><Deslizante rotulo="Largura da classe (anos)" valor={larg} min={2} max={20} aoMudar={setLarg} /></div>
      <svg viewBox="0 0 300 130" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Histograma de idades">
        {cont.map((c, i) => (
          <g key={i}>
            <rect x={20 + i * w + 0.5} y={105 - (c / max) * 80} width={w - 1} height={(c / max) * 80} fill="var(--color-azul)" />
            {w > 14 && c > 0 && <text x={20 + i * w + w / 2} y={101 - (c / max) * 80} textAnchor="middle" fontSize={9}>{c}</text>}
          </g>
        ))}
        <line x1={20} y1={105} x2={280} y2={105} stroke="var(--color-suave)" />
        <text x={20} y={120} fontSize={9} fill="var(--color-suave)">{inicio}</text>
        <text x={268} y={120} fontSize={9} fill="var(--color-suave)">{75}</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {n} classes de {larg} anos. A classe mais cheia tem <strong>{max} pessoas</strong>. Classes muito largas escondem o formato; muito estreitas viram "poeira". A maioria dos dados está nas idades mais baixas, com uma cauda longa à direita.
      </p>
    </div>
  )
}
