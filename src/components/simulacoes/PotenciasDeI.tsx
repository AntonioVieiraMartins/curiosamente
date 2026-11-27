import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// As potências de i repetem em ciclo de 4: i, −1, −i, 1. O expoente só importa pelo resto da divisão por 4.
const CICLO = ['1', 'i', '−1', '−i']
const PONTOS: [number, number][] = [[1, 0], [0, 1], [-1, 0], [0, -1]]

export default function PotenciasDeI() {
  const [n, setN] = useState(10)
  const r = n % 4
  const E = 55

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Potências de i</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full max-w-sm mx-auto rounded-2xl bg-fundo" role="img" aria-label="Ciclo de quatro posições: 1, i, menos 1 e menos i">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-borda)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-borda)" />
        <circle cx={150} cy={100} r={E} fill="none" stroke="var(--color-suave)" strokeDasharray="3 3" />
        {PONTOS.map(([x, y], i) => (
          <g key={i}>
            <circle cx={150 + x * E} cy={100 - y * E} r={i === r ? 9 : 5} fill={i === r ? 'var(--color-coral)' : 'var(--color-azul)'} />
            <text x={150 + x * E * 1.35} y={104 - y * E * 1.35} textAnchor="middle" fontSize={12} fontWeight={700}>{CICLO[i]}</text>
          </g>
        ))}
      </svg>
      <div className="mt-3"><Deslizante rotulo="Expoente n" valor={n} min={0} max={100} aoMudar={setN} /></div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        i<sup>{n}</sup>: {n} ÷ 4 dá resto <strong>{r}</strong>, então i<sup>{n}</sup> = i<sup>{r}</sup> = <strong>{CICLO[r]}</strong>. Cada multiplicação por i gira o ponto 90° no sentido anti-horário, e quatro giros dão a volta completa.
      </p>
    </div>
  )
}
