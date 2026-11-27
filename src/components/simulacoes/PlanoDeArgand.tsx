import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Plano de Argand: z = a + bi é o ponto (a, b); o módulo é a distância à origem e o argumento é o ângulo
export default function PlanoDeArgand() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)
  const E = 22
  const X = (x: number) => 150 + x * E
  const Y = (y: number) => 100 - y * E
  const mod = Math.hypot(a, b)
  const arg = (Math.atan2(b, a) * 180) / Math.PI
  const br = (n: number, c = 2) => n.toFixed(c).replace('.', ',')
  const sinal = b < 0 ? '−' : '+'

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O plano complexo</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Número complexo ${a} ${sinal} ${Math.abs(b)}i no plano`}>
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-suave)" />
        <text x={286} y={95} fontSize={9} fill="var(--color-suave)">real</text>
        <text x={154} y={10} fontSize={9} fill="var(--color-suave)">imaginário</text>
        <circle cx={150} cy={100} r={mod * E} fill="none" stroke="var(--color-borda)" strokeDasharray="3 3" />
        <line x1={150} y1={100} x2={X(a)} y2={Y(b)} stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={X(a)} y1={100} x2={X(a)} y2={Y(b)} stroke="var(--color-azul)" strokeDasharray="3 3" opacity={0.5} />
        <circle cx={X(a)} cy={Y(b)} r={5} fill="var(--color-azul)" />
        <circle cx={X(a)} cy={Y(-b)} r={4} fill="var(--color-coral)" opacity={0.8} />
        <text x={X(a) + 7} y={Y(-b) + 3} fontSize={9} fill="var(--color-coral)">conjugado</text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Parte real (a)" valor={a} min={-6} max={6} aoMudar={setA} />
        <Deslizante rotulo="Parte imaginária (b)" valor={b} min={-4} max={4} aoMudar={setB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        z = {a} {sinal} {Math.abs(b)}i. Módulo |z| = √({a}² + {b}²) = <strong>{br(mod)}</strong>. Argumento ≈ <strong>{br(arg, 1)}°</strong>. Conjugado: {a} {b < 0 ? '+' : '−'} {Math.abs(b)}i, o espelho de z em relação ao eixo real.
      </p>
    </div>
  )
}
