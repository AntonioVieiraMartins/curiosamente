import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// √2 ≈ 1,41421356…: cercando por baixo e por cima com mais casas decimais
export default function RaizDeDoisNaReta() {
  const [k, setK] = useState(1)
  const f = 10 ** k
  const baixo = Math.floor(Math.SQRT2 * f) / f
  const cima = baixo + 1 / f
  const x = (v: number) => 20 + ((v - 1) / 1) * 260
  const fmt = (v: number, d: number) => v.toFixed(d).replace('.', ',')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cercando a raiz de 2</p>
      <svg viewBox="0 0 300 110" className="mt-3 w-full" role="img" aria-label="Reta numérica entre 1 e 2 com a raiz de 2 cercada">
        <line x1={20} y1={60} x2={280} y2={60} stroke="var(--color-suave)" strokeWidth={2} />
        <text x={20} y={85} textAnchor="middle" fontSize="12" fill="var(--color-suave)">1</text>
        <text x={280} y={85} textAnchor="middle" fontSize="12" fill="var(--color-suave)">2</text>
        <rect x={x(baixo)} y={45} width={Math.max(2, x(cima) - x(baixo))} height={30} fill="var(--color-azul)" opacity={0.4} />
        <circle cx={x(Math.SQRT2)} cy={60} r={4} fill="var(--color-coral)" />
        <text x={x(Math.SQRT2)} y={32} textAnchor="middle" fontSize="12" fill="var(--color-coral)">√2</text>
      </svg>
      <Deslizante rotulo="Casas decimais" valor={k} min={1} max={6} passo={1} aoMudar={setK} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fmt(baixo, k)}² = {fmt(baixo * baixo, 2 * k)} (um pouco menos que 2) e {fmt(cima, k)}² = {fmt(cima * cima, 2 * k)} (um pouco mais que 2).
        <br />
        A raiz de 2 está entre {fmt(baixo, k)} e {fmt(cima, k)}, e sempre sobra espaço para outra casa decimal.
      </p>
    </div>
  )
}
