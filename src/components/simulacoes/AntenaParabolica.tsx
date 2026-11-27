import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Antena parabólica: raios paralelos que chegam de cima refletem todos no foco
const E = 10
export default function AntenaParabolica() {
  const [p, setP] = useState(3)
  const [h, setH] = useState(3)
  const meia = Math.min(12, Math.sqrt(4 * p * 12))
  const raios = [-3, -2, -1, 1, 2, 3].map((k) => (k * meia) / 3.2)
  const X = (u: number) => 150 + u * E
  const Y = (v: number) => 195 - v * E
  let d = ''
  for (let u = -meia; u <= meia + 1e-9; u += 0.25) d += `${d ? 'L' : 'M'}${X(u).toFixed(1)},${Y((u * u) / (4 * p)).toFixed(1)} `
  const erro = Math.abs(h - p)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Antena parabólica: todos os raios vão ao foco</p>
      <svg viewBox="0 0 300 210" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Raios paralelos refletindo numa parábola e se encontrando no foco">
        {raios.map((u) => {
          const v = (u * u) / (4 * p)
          return (
            <g key={u}>
              <line x1={X(u)} y1={8} x2={X(u)} y2={Y(v)} stroke="var(--color-amarelo-escuro)" strokeWidth="1.5" />
              <line x1={X(u)} y1={Y(v)} x2={X(0)} y2={Y(p)} stroke="var(--color-coral)" strokeWidth="1.5" />
            </g>
          )
        })}
        <path d={d} fill="none" stroke="var(--color-azul)" strokeWidth="3" />
        <circle cx={X(0)} cy={Y(p)} r={3} fill="var(--color-coral)" />
        <rect x={X(0) - 7} y={Y(h) - 5} width={14} height={10} rx={2} fill="var(--color-texto)" fillOpacity={erro < 0.05 ? 1 : 0.5} />
        <text x={X(0) + 12} y={Y(h) + 3} fontSize="9" fill="var(--color-suave)">receptor</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Profundidade da antena (foco p)" valor={p} min={1} max={5} passo={0.5} aoMudar={setP} />
        <Deslizante rotulo="Altura do receptor" valor={h} min={0.5} max={6} passo={0.5} aoMudar={setH} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O foco está a {br(p, 1)} do fundo. {erro < 0.05 ? 'O receptor está no foco: todo o sinal da antena chega nele ao mesmo tempo.' : `O receptor está ${br(erro, 1)} fora do foco: o sinal chega espalhado e fraco.`}
      </p>
    </div>
  )
}
