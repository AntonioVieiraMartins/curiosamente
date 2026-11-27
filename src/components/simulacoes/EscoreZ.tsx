import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Escore z = (valor − média) ÷ desvio padrão; a posição na curva normal vira um percentil
function fi(z: number) {
  // aproximação clássica da função de distribuição normal (erro menor que 1e-7)
  const t = 1 / (1 + 0.2316419 * Math.abs(z))
  const d = 0.3989423 * Math.exp((-z * z) / 2)
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))))
  return z > 0 ? 1 - p : p
}

export default function EscoreZ() {
  const [mu, setMu] = useState(100)
  const [sigma, setSigma] = useState(15)
  const [x, setX] = useState(125)
  const z = (x - mu) / sigma
  const perc = fi(z) * 100
  const pos = Math.max(10, Math.min(290, 150 + z * 45))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos desvios acima ou abaixo da média?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Média" valor={mu} min={50} max={150} aoMudar={setMu} />
        <Deslizante rotulo="Desvio padrão" valor={sigma} min={5} max={30} aoMudar={setSigma} />
        <Deslizante rotulo="Seu valor" valor={x} min={20} max={200} aoMudar={setX} />
      </div>
      <svg viewBox="0 0 300 50" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Escore z igual a ${z.toFixed(2)}`}>
        <line x1={10} y1={30} x2={290} y2={30} stroke="var(--color-borda)" strokeWidth={3} />
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
          <g key={k}><line x1={150 + k * 45} y1={25} x2={150 + k * 45} y2={35} stroke="var(--color-suave)" /><text x={150 + k * 45} y={46} textAnchor="middle" fontSize={8} fill="var(--color-suave)">{k}</text></g>
        ))}
        <circle cx={pos} cy={30} r={6} fill="var(--color-coral)" />
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        z = ({x} − {mu}) ÷ {sigma} = <strong>{z.toFixed(2).replace('.', ',')}</strong>. Cerca de <strong>{perc.toFixed(1).replace('.', ',')}%</strong> dos valores ficam abaixo do seu (se os dados seguirem a curva normal).
      </p>
    </div>
  )
}
