import { useState } from 'react'
import { cartao } from '../ui/estilos'

// 2 H₂ + O₂ → 2 H₂O: quem acaba primeiro limita quanto produto se forma.
export default function ReagenteLimitante() {
  const [h2, setH2] = useState(6)
  const [o2, setO2] = useState(5)
  const reacoes = Math.min(Math.floor(h2 / 2), o2) // cada "rodada" usa 2 H₂ e 1 O₂
  const agua = 2 * reacoes
  const sobraH = h2 - 2 * reacoes
  const sobraO = o2 - reacoes
  const limitante = sobraH === 0 && sobraO === 0 ? 'nenhum (proporção exata)' : sobraH < 2 && sobraO > 0 ? 'o H₂' : 'o O₂'
  const bolas = (n: number, cor: string, rot: string) => (
    <div className="flex flex-wrap gap-1" aria-label={`${n} ${rot}`}>
      {Array.from({ length: n }, (_, k) => <span key={k} className="inline-block h-5 w-8 rounded-full border border-borda" style={{ background: cor }} />)}
    </div>
  )
  const controle = (rot: string, v: number, set: (n: number) => void) => (
    <div className="flex items-center gap-2">
      <span className="w-12 font-serif text-lg">{rot}</span>
      <button type="button" aria-label={`Menos ${rot}`} onClick={() => set(Math.max(0, v - 1))} className="h-11 w-11 rounded-full border border-borda">−</button>
      <span className="w-6 text-center font-semibold">{v}</span>
      <button type="button" aria-label={`Mais ${rot}`} onClick={() => set(Math.min(12, v + 1))} className="h-11 w-11 rounded-full border border-borda">+</button>
    </div>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem acaba primeiro? 2 H₂ + O₂ → 2 H₂O</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {controle('H₂', h2, setH2)}
        {controle('O₂', o2, setO2)}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm font-semibold">Água formada: {agua}</p>{bolas(agua, 'var(--color-azul-claro)', 'moléculas de água')}</div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm font-semibold">Sobra de H₂: {sobraH}</p>{bolas(sobraH, 'var(--color-superficie)', 'H₂ sobrando')}</div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm font-semibold">Sobra de O₂: {sobraO}</p>{bolas(sobraO, 'color-mix(in srgb, var(--color-coral) 40%, white)', 'O₂ sobrando')}</div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Reagente limitante: <strong>{limitante}</strong>. A receita pede 2 H₂ para cada O₂. Com {h2} H₂ e {o2} O₂, a reação acontece {reacoes} {reacoes === 1 ? 'vez' : 'vezes'} e para quando {limitante === 'nenhum (proporção exata)' ? 'os dois acabam juntos' : `${limitante} acaba`}. {sobraH + sobraO > 0 ? 'O que sobra é o reagente em excesso.' : ''}
      </p>
    </div>
  )
}
