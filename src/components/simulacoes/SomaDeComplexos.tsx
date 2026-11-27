import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Soma de complexos = soma de setas (regra do paralelogramo); parte real com parte real, imaginária com imaginária
export default function SomaDeComplexos() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(3)
  const [c, setC] = useState(3)
  const [d, setD] = useState(-1)
  const E = 20
  const X = (x: number) => 150 + x * E
  const Y = (y: number) => 100 - y * E
  const sg = (v: number) => (v < 0 ? `− ${-v}` : `+ ${v}`)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Somar números complexos</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Duas setas e a soma delas">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-suave)" />
        <polygon points={`${X(0)},${Y(0)} ${X(a)},${Y(b)} ${X(a + c)},${Y(b + d)} ${X(c)},${Y(d)}`} fill="var(--color-suave)" opacity={0.1} stroke="var(--color-suave)" strokeDasharray="3 3" />
        <line x1={X(0)} y1={Y(0)} x2={X(a)} y2={Y(b)} stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={X(0)} y1={Y(0)} x2={X(c)} y2={Y(d)} stroke="var(--color-amarelo-escuro)" strokeWidth={2.5} />
        <line x1={X(0)} y1={Y(0)} x2={X(a + c)} y2={Y(b + d)} stroke="var(--color-coral)" strokeWidth={2.5} />
        <circle cx={X(a + c)} cy={Y(b + d)} r={4.5} fill="var(--color-coral)" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="z₁: parte real (azul)" valor={a} min={-4} max={4} aoMudar={setA} />
        <Deslizante rotulo="z₁: parte imaginária" valor={b} min={-4} max={4} aoMudar={setB} />
        <Deslizante rotulo="z₂: parte real (amarelo)" valor={c} min={-4} max={4} aoMudar={setC} />
        <Deslizante rotulo="z₂: parte imaginária" valor={d} min={-4} max={4} aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        ({a} {sg(b)}i) + ({c} {sg(d)}i) = <strong>{a + c} {sg(b + d)}i</strong>. Soma-se parte real com parte real e imaginária com imaginária; o resultado é a diagonal do paralelogramo.
      </p>
    </div>
  )
}
