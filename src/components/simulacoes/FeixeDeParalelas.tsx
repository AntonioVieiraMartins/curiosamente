import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Teorema de Tales: retas paralelas cortam transversais em segmentos proporcionais
export default function FeixeDeParalelas() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(5)
  const [c, setC] = useState(6)
  const d = (b * c) / a
  const k = 180 / (a + b)
  const y1 = 20
  const y2 = y1 + a * k
  const y3 = y2 + b * k
  const fmt = (n: number) => (Math.round(n * 100) / 100).toString().replace('.', ',')
  // transversal da direita inclinada: x varia linearmente com y, então as razões se mantêm
  const xr = (y: number) => 170 + ((y - y1) / (y3 - y1)) * 90
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Teorema de Tales</p>
      <svg viewBox="0 0 300 220" className="mt-3 w-full" role="img" aria-label="Três retas paralelas cortando duas transversais">
        {[y1, y2, y3].map((y) => <line key={y} x1={20} y1={y} x2={290} y2={y} stroke="var(--color-suave)" strokeWidth={2} />)}
        <line x1={60} y1={y1 - 10} x2={60} y2={y3 + 10} stroke="var(--color-azul)" strokeWidth={2.5} />
        <line x1={xr(y1 - 10)} y1={y1 - 10} x2={xr(y3 + 10)} y2={y3 + 10} stroke="var(--color-coral)" strokeWidth={2.5} />
        <text x={68} y={(y1 + y2) / 2 + 4} fontSize="13" fill="var(--color-azul)">{a}</text>
        <text x={68} y={(y2 + y3) / 2 + 4} fontSize="13" fill="var(--color-azul)">{b}</text>
        <text x={xr((y1 + y2) / 2) + 8} y={(y1 + y2) / 2 + 4} fontSize="13" fill="var(--color-coral)">{c}</text>
        <text x={xr((y2 + y3) / 2) + 8} y={(y2 + y3) / 2 + 4} fontSize="13" fill="var(--color-coral)">x</text>
      </svg>
      <Deslizante rotulo="Segmento a (esquerda, em cima)" valor={a} min={1} max={6} passo={1} aoMudar={setA} />
      <Deslizante rotulo="Segmento b (esquerda, embaixo)" valor={b} min={1} max={8} passo={1} aoMudar={setB} />
      <Deslizante rotulo="Segmento c (direita, em cima)" valor={c} min={1} max={9} passo={1} aoMudar={setC} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a}/{b} = {c}/x, então x = {b} · {c} ÷ {a} = <strong>{fmt(d)}</strong>.
      </p>
    </div>
  )
}
