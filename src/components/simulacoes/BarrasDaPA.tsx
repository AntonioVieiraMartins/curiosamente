import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { num } from './geo/coords'

// Termos de uma PA como barras: cada barra é a anterior mais r
export default function BarrasDaPA() {
  const [a1, setA1] = useState(3)
  const [r, setR] = useState(4)
  const [n, setN] = useState(8)
  const termos = Array.from({ length: n }, (_, i) => a1 + i * r)
  const an = a1 + (n - 1) * r
  const soma = (n * (a1 + an)) / 2
  const m = Math.max(...termos.map(Math.abs), 1)
  const larg = 280 / n
  const zero = 100

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Progressão aritmética: soma a mesma coisa a cada passo</p>
      <svg viewBox="0 0 300 200" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Barras dos ${n} primeiros termos da PA`}>
        <line x1={10} y1={zero} x2={295} y2={zero} stroke="var(--color-texto)" strokeOpacity="0.6" />
        {termos.map((t, i) => {
          const h = (Math.abs(t) / m) * 80
          return (
            <g key={i}>
              <rect x={14 + i * larg} y={t >= 0 ? zero - h : zero} width={larg - 3} height={Math.max(h, 1)} fill={i === n - 1 ? 'var(--color-coral)' : 'var(--color-azul)'} fillOpacity="0.75" />
              {n <= 12 && <text x={14 + i * larg + (larg - 3) / 2} y={t >= 0 ? zero - h - 3 : zero + h + 9} textAnchor="middle" fontSize="8" fill="var(--color-texto)">{num(t)}</text>}
            </g>
          )
        })}
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Primeiro termo (a₁)" valor={a1} min={-10} max={20} aoMudar={setA1} />
        <Deslizante rotulo="Razão (r)" valor={r} min={-6} max={10} aoMudar={setR} />
        <Deslizante rotulo="Quantos termos (n)" valor={n} min={2} max={20} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        aₙ = a₁ + (n − 1)·r = {num(a1)} + {n - 1}·{num(r)} = <strong>{num(an)}</strong>. Soma dos {n} termos: n·(a₁ + aₙ) ÷ 2 = <strong>{num(soma)}</strong>.{' '}
        {r > 0 ? 'Razão positiva: cresce.' : r < 0 ? 'Razão negativa: decresce.' : 'Razão zero: todos iguais.'}
      </p>
    </div>
  )
}
