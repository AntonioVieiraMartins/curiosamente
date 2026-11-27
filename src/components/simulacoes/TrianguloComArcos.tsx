import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { ang, arco } from '../../lib/geometriaSvg'
import Deslizante from './Deslizante'

// Construir um triângulo dados os três lados: um arco em cada ponta da base
export default function TrianguloComArcos() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(6)
  const [c, setC] = useState(7)
  const k = 22
  const A = { x: 20, y: 150 }
  const B = { x: 20 + c * k, y: 150 }
  const x = (b * b + c * c - a * a) / (2 * c)
  const h2 = b * b - x * x
  const fecha = h2 > 0
  const C = fecha ? { x: A.x + x * k, y: A.y - Math.sqrt(h2) * k } : null
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Triângulo com três lados e compasso</p>
      <svg viewBox="0 0 320 170" className="mt-3 w-full" role="img" aria-label="Base AB com dois arcos que se cruzam no vértice C">
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="var(--color-texto)" strokeWidth={2.5} />
        {C && (
          <>
            <path d={arco(A.x, A.y, b * k, ang(A.x, A.y, C.x, C.y), 14)} fill="none" stroke="var(--color-azul)" strokeWidth={1.5} />
            <path d={arco(B.x, B.y, a * k, ang(B.x, B.y, C.x, C.y), 14)} fill="none" stroke="var(--color-coral)" strokeWidth={1.5} />
            <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="var(--color-verde)" opacity="0.2" stroke="var(--color-texto)" strokeWidth={2} />
            <circle cx={C.x} cy={C.y} r={4} fill="var(--color-verde)" />
          </>
        )}
        <circle cx={A.x} cy={A.y} r={4} fill="var(--color-azul)" />
        <circle cx={B.x} cy={B.y} r={4} fill="var(--color-coral)" />
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Lado a (de B a C)" valor={a} min={1} max={10} passo={1} aoMudar={setA} />
        <Deslizante rotulo="Lado b (de A a C)" valor={b} min={1} max={10} passo={1} aoMudar={setB} />
        <Deslizante rotulo="Base c (AB)" valor={c} min={1} max={10} passo={1} aoMudar={setC} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fecha
          ? <>Abertura {b} em A e abertura {a} em B: os arcos se cruzam em C, e o triângulo com lados {a}, {b} e {c} está feito.</>
          : <>Os arcos <strong>não se cruzam</strong>: com lados {a}, {b} e {c}, o triângulo não existe (o maior lado precisa ser menor que a soma dos outros dois).</>}
      </p>
    </div>
  )
}
