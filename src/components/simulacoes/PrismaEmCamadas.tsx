import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Qualquer prisma: área da base vezes a altura
const bases = [
  { nome: 'Retângulo 5 × 4', area: 20, conta: '5 · 4' },
  { nome: 'Triângulo (base 6, altura 5)', area: 15, conta: '6 · 5 ÷ 2' },
  { nome: 'Trapézio (7 e 3, altura 4)', area: 20, conta: '(7 + 3) · 4 ÷ 2' },
  { nome: 'Quadrado 3 × 3', area: 9, conta: '3 · 3' },
]

export default function PrismaEmCamadas() {
  const [i, setI] = useState(1)
  const [h, setH] = useState(4)
  const b = bases[i]
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Prisma: base empilhada</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {bases.map((x, k) => (
          <button key={x.nome} type="button" className={botao(k === i)} onClick={() => setI(k)}>{x.nome}</button>
        ))}
      </div>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" role="img" aria-label={`Prisma com ${h} camadas iguais à base`}>
        {Array.from({ length: h }).map((_, k) => (
          <ellipse key={k} cx={150} cy={130 - k * 14} rx={70} ry={14} fill="var(--color-verde)" opacity={0.35 + (k / (h + 1)) * 0.5} stroke="var(--color-verde)" />
        ))}
        <text x={150} y={20} textAnchor="middle" fontSize="12" fill="var(--color-suave)">{h} camadas, cada uma com área {b.area}</text>
      </svg>
      <Deslizante rotulo="Altura" valor={h} min={1} max={8} passo={1} aoMudar={setH} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Área da base = {b.conta} = {b.area}. Volume = {b.area} × {h} = <strong>{b.area * h}</strong> unidades cúbicas.
      </p>
    </div>
  )
}
