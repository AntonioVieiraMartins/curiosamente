import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Multiplicar complexos: os módulos se multiplicam e os ângulos se somam (cada número em forma polar)
export default function ProdutoComoRotacao() {
  const [m1, setM1] = useState(1.5)
  const [a1, setA1] = useState(30)
  const [m2, setM2] = useState(1.2)
  const [a2, setA2] = useState(50)
  const m = m1 * m2
  const ang = a1 + a2
  const E = 22
  const P = (mod: number, g: number) => ({ x: 150 + mod * E * Math.cos((g * Math.PI) / 180), y: 100 - mod * E * Math.sin((g * Math.PI) / 180) })
  const p1 = P(m1, a1)
  const p2 = P(m2, a2)
  const p3 = P(m, ang)
  const br = (n: number) => n.toFixed(2).replace('.', ',')
  const seta = (p: { x: number; y: number }, cor: string) => <line x1={150} y1={100} x2={p.x} y2={p.y} stroke={cor} strokeWidth={2.5} />

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Multiplicar é esticar e girar</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Dois números complexos e o produto">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-suave)" />
        {seta(p1, 'var(--color-azul)')}
        {seta(p2, 'var(--color-amarelo-escuro)')}
        {seta(p3, 'var(--color-coral)')}
        <circle cx={p3.x} cy={p3.y} r={4} fill="var(--color-coral)" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Módulo de z₁ (azul)" valor={m1} min={0.5} max={2} passo={0.1} aoMudar={setM1} />
        <Deslizante rotulo="Ângulo de z₁ (°)" valor={a1} min={0} max={180} passo={5} aoMudar={setA1} />
        <Deslizante rotulo="Módulo de z₂ (amarelo)" valor={m2} min={0.5} max={2} passo={0.1} aoMudar={setM2} />
        <Deslizante rotulo="Ângulo de z₂ (°)" valor={a2} min={0} max={180} passo={5} aoMudar={setA2} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        z₁ · z₂ (coral): módulo {br(m1)} × {br(m2)} = <strong>{br(m)}</strong> e ângulo {a1}° + {a2}° = <strong>{ang}°</strong>. Multiplicar por um complexo é <em>esticar</em> pelo módulo e <em>girar</em> pelo ângulo.
      </p>
    </div>
  )
}
