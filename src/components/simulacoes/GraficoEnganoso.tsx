import { useState } from 'react'
import { cartao } from '../ui/estilos'

// O mesmo dado em dois gráficos: eixo cortado exagera uma diferença pequena
export default function GraficoEnganoso() {
  const [cortado, setCortado] = useState(true)
  const a = 50
  const b = 52
  const base = cortado ? 49 : 0
  const topo = cortado ? 53 : 60
  const h = (v: number) => ((v - base) / (topo - base)) * 100

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Vendas do produto A e do produto B (mil unidades)</p>
      <svg viewBox="0 0 300 140" className="mt-3 w-full max-w-sm mx-auto rounded-2xl bg-fundo" role="img" aria-label={`Barras: A ${a} e B ${b}. Eixo começa em ${base}`}>
        <line x1={40} y1={120} x2={280} y2={120} stroke="var(--color-borda)" />
        <rect x={80} y={120 - h(a)} width={60} height={h(a)} fill="var(--color-azul)" />
        <rect x={180} y={120 - h(b)} width={60} height={h(b)} fill="var(--color-coral)" />
        <text x={110} y={132} textAnchor="middle" fontSize={11}>A: {a}</text>
        <text x={210} y={132} textAnchor="middle" fontSize={11}>B: {b}</text>
        <text x={4} y={124} fontSize={9} fill="var(--color-suave)">{base}</text>
        <text x={4} y={20} fontSize={9} fill="var(--color-suave)">{topo}</text>
      </svg>
      <label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={cortado} onChange={(e) => setCortado(e.target.checked)} className="h-5 w-5 accent-[var(--color-azul)]" /> Cortar o eixo (começar em 49)
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {cortado ? <>Com o eixo cortado, B parece <strong>{(h(b) / h(a)).toFixed(1).replace('.', ',')} vezes</strong> maior que A.</> : <>Com o eixo desde o zero, B parece só <strong>{(h(b) / h(a)).toFixed(2).replace('.', ',')} vez</strong> o tamanho de A.</>}{' '}
        Na verdade, B vende {(((b - a) / a) * 100).toFixed(0)}% a mais. Sempre olhe onde o eixo começa.
      </p>
    </div>
  )
}
