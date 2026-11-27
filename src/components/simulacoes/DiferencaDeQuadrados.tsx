import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// a² − b²: um quadrado com um canto cortado vira um retângulo (a + b) por (a − b)
export default function DiferencaDeQuadrados() {
  const [a, setA] = useState(7)
  const [bBruto, setB] = useState(3)
  const b = Math.min(bBruto, a - 1)
  const k = 100 / a
  const largura = (a + b) * k
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Diferença de quadrados: a² − b²</p>
      <svg viewBox="0 0 330 130" className="mt-3 w-full" role="img" aria-label="Um quadrado com um canto retirado e o retângulo de mesma área">
        <path d={`M10 10 H${10 + a * k} V${10 + (a - b) * k} H${10 + (a - b) * k} V${10 + a * k} H10 Z`} fill="var(--color-azul)" opacity="0.55" stroke="var(--color-texto)" />
        <rect x={10 + (a - b) * k} y={10 + (a - b) * k} width={b * k} height={b * k} fill="none" stroke="var(--color-coral)" strokeDasharray="4 3" />
        <text x="10" y="126" fontSize="11" fill="var(--color-suave)">quadrado a por a, sem o canto b por b</text>
        <rect x={150} y={10} width={Math.min(largura, 170)} height={(a - b) * k * (Math.min(largura, 170) / largura)} fill="var(--color-verde)" opacity="0.6" stroke="var(--color-texto)" />
        <text x="150" y="126" fontSize="11" fill="var(--color-suave)">mesma área: (a + b) por (a − b)</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="a" valor={a} min={2} max={12} passo={1} aoMudar={setA} />
        <Deslizante rotulo="b (menor que a)" valor={b} min={1} max={11} passo={1} aoMudar={setB} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a}² − {b}² = {a * a} − {b * b} = <strong>{a * a - b * b}</strong>. E ({a} + {b}) · ({a} − {b}) = {a + b} · {a - b} = <strong>{(a + b) * (a - b)}</strong>. Os dois dão o mesmo resultado: a² − b² = (a + b)(a − b).
      </p>
    </div>
  )
}
