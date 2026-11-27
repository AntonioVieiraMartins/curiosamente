import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// (a + b)² = a² + 2ab + b²: um quadrado grande cortado em quatro pedaços
export default function QuadradoDaSoma() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(2)
  const total = a + b
  const k = 200 / total
  const x0 = 20, y0 = 10
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quadrado de lado a + b</p>
      <svg viewBox="0 0 240 230" className="mx-auto mt-3 w-full max-w-[280px]" role="img" aria-label={`Quadrado de lado ${total} cortado em a ao quadrado, dois retângulos ab e b ao quadrado`}>
        <rect x={x0} y={y0} width={a * k} height={a * k} fill="var(--color-azul)" opacity="0.55" stroke="var(--color-texto)" />
        <rect x={x0 + a * k} y={y0} width={b * k} height={a * k} fill="var(--color-verde)" opacity="0.6" stroke="var(--color-texto)" />
        <rect x={x0} y={y0 + a * k} width={a * k} height={b * k} fill="var(--color-verde)" opacity="0.6" stroke="var(--color-texto)" />
        <rect x={x0 + a * k} y={y0 + a * k} width={b * k} height={b * k} fill="var(--color-coral)" opacity="0.6" stroke="var(--color-texto)" />
        <text x={x0 + (a * k) / 2} y={y0 + (a * k) / 2 + 4} textAnchor="middle" fontSize="13" fill="var(--color-texto)">a²</text>
        <text x={x0 + a * k + (b * k) / 2} y={y0 + (a * k) / 2 + 4} textAnchor="middle" fontSize="11" fill="var(--color-texto)">ab</text>
        <text x={x0 + (a * k) / 2} y={y0 + a * k + (b * k) / 2 + 4} textAnchor="middle" fontSize="11" fill="var(--color-texto)">ab</text>
        <text x={x0 + a * k + (b * k) / 2} y={y0 + a * k + (b * k) / 2 + 4} textAnchor="middle" fontSize="11" fill="var(--color-texto)">b²</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="a" valor={a} min={1} max={10} passo={1} aoMudar={setA} />
        <Deslizante rotulo="b" valor={b} min={1} max={10} passo={1} aoMudar={setB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        ({a} + {b})² = {total}² = <strong>{total * total}</strong>. Pelos pedaços: {a}² + 2 · {a} · {b} + {b}² = {a * a} + {2 * a * b} + {b * b} = <strong>{a * a + 2 * a * b + b * b}</strong>. Já {a}² + {b}² = {a * a + b * b} deixa de fora os dois retângulos verdes, de área {a * b} cada.
      </p>
    </div>
  )
}
