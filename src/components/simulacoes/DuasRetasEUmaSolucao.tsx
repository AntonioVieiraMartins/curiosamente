import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Sistema 2×2: cada equação ax + by = c é uma reta; a solução é onde elas se cruzam
export default function DuasRetasEUmaSolucao() {
  const [e1, setE1] = useState<[number, number, number]>([1, 1, 6])
  const [e2, setE2] = useState<[number, number, number]>([1, -1, 2])
  const [a1, b1, c1] = e1
  const [a2, b2, c2] = e2
  const D = a1 * b2 - a2 * b1
  const E = 14
  const X = (x: number) => 150 + x * E
  const Y = (y: number) => 100 - y * E

  // reta ax + by = c entre x = −10 e 10 (ou vertical se b = 0)
  const reta = (a: number, b: number, c: number) => {
    if (b === 0 && a === 0) return null
    if (b === 0) return { x1: X(c / a), y1: 0, x2: X(c / a), y2: 200 }
    return { x1: X(-10), y1: Y((c - a * -10) / b), x2: X(10), y2: Y((c - a * 10) / b) }
  }
  const r1 = reta(a1, b1, c1)
  const r2 = reta(a2, b2, c2)

  let msg: string
  if (D !== 0) {
    const x = (c1 * b2 - c2 * b1) / D
    const y = (a1 * c2 - a2 * c1) / D
    msg = `As retas se cruzam em um ponto: x = ${x.toFixed(2).replace('.', ',')} e y = ${y.toFixed(2).replace('.', ',')}. Sistema possível e determinado (SPD).`
  } else if (a1 * c2 === a2 * c1 && b1 * c2 === b2 * c1) {
    msg = 'As retas são a mesma: infinitas soluções. Sistema possível e indeterminado (SPI).'
  } else {
    msg = 'As retas são paralelas e nunca se cruzam: nenhuma solução. Sistema impossível (SI).'
  }
  const cru = D !== 0 ? { x: (c1 * b2 - c2 * b1) / D, y: (a1 * c2 - a2 * c1) / D } : null

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Duas equações, duas retas</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Duas retas no plano">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-borda)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-borda)" />
        {r1 && <line {...r1} stroke="var(--color-azul)" strokeWidth={2.5} />}
        {r2 && <line {...r2} stroke="var(--color-coral)" strokeWidth={2.5} />}
        {cru && Math.abs(cru.x) < 10 && Math.abs(cru.y) < 7 && <circle cx={X(cru.x)} cy={Y(cru.y)} r={5} fill="var(--color-verde)" stroke="white" strokeWidth={1.5} />}
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <Deslizante rotulo="a₁ (azul)" valor={a1} min={-5} max={5} aoMudar={(v) => setE1([v, b1, c1])} />
        <Deslizante rotulo="b₁" valor={b1} min={-5} max={5} aoMudar={(v) => setE1([a1, v, c1])} />
        <Deslizante rotulo="c₁" valor={c1} min={-12} max={12} aoMudar={(v) => setE1([a1, b1, v])} />
        <Deslizante rotulo="a₂ (coral)" valor={a2} min={-5} max={5} aoMudar={(v) => setE2([v, b2, c2])} />
        <Deslizante rotulo="b₂" valor={b2} min={-5} max={5} aoMudar={(v) => setE2([a2, v, c2])} />
        <Deslizante rotulo="c₂" valor={c2} min={-12} max={12} aoMudar={(v) => setE2([a2, b2, v])} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a1}x + {b1}y = {c1} e {a2}x + {b2}y = {c2}. D = {a1}·{b2} − {a2}·{b1} = <strong>{D}</strong>. {msg}
      </p>
    </div>
  )
}
