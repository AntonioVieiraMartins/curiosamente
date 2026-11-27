import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Parábola: cada ponto está à mesma distância do foco e da reta diretriz
const E = 10
export default function ParabolaFocoDiretriz() {
  const [p, setP] = useState(2)
  const xmax = Math.min(14, Math.floor(Math.sqrt(48 * p)))
  const [x0, setX0] = useState(6)
  const x = Math.max(-xmax, Math.min(xmax, x0))
  const y = (x * x) / (4 * p)
  const df = Math.hypot(x, y - p)
  const dd = y + p
  const X = (u: number) => 150 + u * E
  const Y = (v: number) => 155 - v * E
  let d = ''
  for (let u = -xmax; u <= xmax + 1e-9; u += 0.25) d += `${d ? 'L' : 'M'}${X(u).toFixed(1)},${Y((u * u) / (4 * p)).toFixed(1)} `

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Parábola: foco e diretriz</p>
      <svg viewBox="0 0 300 210" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Parábola com foco a ${p} unidades do vértice`}>
        <line x1={10} y1={155} x2={290} y2={155} stroke="var(--color-texto)" strokeOpacity="0.3" />
        <line x1={150} y1={5} x2={150} y2={205} stroke="var(--color-texto)" strokeOpacity="0.3" />
        <line x1={10} y1={Y(-p)} x2={290} y2={Y(-p)} stroke="var(--color-amarelo-escuro)" strokeWidth="2" strokeDasharray="5 3" />
        <path d={d} fill="none" stroke="var(--color-azul)" strokeWidth="2.5" />
        <line x1={X(x)} y1={Y(y)} x2={X(x)} y2={Y(-p)} stroke="var(--color-verde)" strokeWidth="2" />
        <line x1={X(x)} y1={Y(y)} x2={150} y2={Y(p)} stroke="var(--color-coral)" strokeWidth="2" />
        <circle cx={150} cy={Y(p)} r={4} fill="var(--color-texto)" />
        <circle cx={X(x)} cy={Y(y)} r={5} fill="var(--color-azul)" />
        <text x={158} y={Y(p) - 4} fontSize="9" fill="var(--color-suave)">foco</text>
        <text x={12} y={Y(-p) - 4} fontSize="9" fill="var(--color-amarelo-escuro)">diretriz</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Distância do foco ao vértice (p)" valor={p} min={1} max={5} passo={0.5} aoMudar={setP} />
        <Deslizante rotulo="Posição do ponto (x)" valor={x} min={-xmax} max={xmax} aoMudar={setX0} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ao foco (vermelha): <strong>{br(df, 2)}</strong>. À diretriz (verde): <strong>{br(dd, 2)}</strong>. Iguais, em qualquer ponto. Equação: y = x² ÷ (4·{br(p, 1)}).
      </p>
    </div>
  )
}
