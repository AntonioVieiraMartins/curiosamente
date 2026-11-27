import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Curva normal: a média desloca, o desvio padrão alarga. Faixas de 1, 2 e 3 desvios.
export default function CurvaNormalInterativa() {
  const [mu, setMu] = useState(100)
  const [sigma, setSigma] = useState(15)
  const [k, setK] = useState(1)
  const dens = (x: number) => Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI))
  const xmin = 40
  const xmax = 160
  const X = (v: number) => 10 + ((v - xmin) / (xmax - xmin)) * 280
  const pico = dens(mu)
  const Y = (d: number) => 110 - (d / pico) * 85 * Math.min(1, 15 / sigma + 0.25) // reduz o pico quando sigma é grande
  const pts: [number, number][] = []
  for (let x = xmin; x <= xmax; x += 1) pts.push([X(x), Y(dens(x))])
  const linha = pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('')
  const lo = Math.max(mu - k * sigma, xmin)
  const hi = Math.min(mu + k * sigma, xmax)
  const sombra = pts.filter(([a]) => a >= X(lo) && a <= X(hi))
  const area = sombra.length ? `M${X(lo).toFixed(1)},110 ` + sombra.map(([a, b]) => `L${a.toFixed(1)},${b.toFixed(1)}`).join('') + ` L${X(hi).toFixed(1)},110Z` : ''
  const pct = [68.3, 95.4, 99.7][k - 1]

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A curva normal</p>
      <svg viewBox="0 0 300 125" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Curva normal com média ${mu} e desvio padrão ${sigma}`}>
        <path d={area} fill="var(--color-azul)" opacity={0.3} />
        <path d={linha} fill="none" stroke="var(--color-azul)" strokeWidth={2} />
        <line x1={10} y1={110} x2={290} y2={110} stroke="var(--color-suave)" />
        <line x1={X(mu)} y1={20} x2={X(mu)} y2={110} stroke="var(--color-coral)" strokeDasharray="3 3" />
        <text x={X(mu)} y={121} textAnchor="middle" fontSize={9} fill="var(--color-coral)">{mu}</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Média" valor={mu} min={70} max={130} aoMudar={setMu} />
        <Deslizante rotulo="Desvio padrão" valor={sigma} min={5} max={30} aoMudar={setSigma} />
      </div>
      <div className="mt-3 flex gap-2" role="group" aria-label="Quantos desvios">
        {[1, 2, 3].map((n) => (
          <button key={n} type="button" onClick={() => setK(n)} aria-pressed={n === k} className={`min-h-11 flex-1 rounded-full border text-sm font-semibold ${n === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>± {n} desvio{n > 1 ? 's' : ''}</button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        De {mu - k * sigma} a {mu + k * sigma} (média ± {k} × {sigma}) ficam cerca de <strong>{String(pct).replace('.', ',')}%</strong> dos valores. Mudar a média só desloca a curva; aumentar o desvio padrão a deixa mais baixa e larga.
      </p>
    </div>
  )
}
