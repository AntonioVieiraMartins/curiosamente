import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Hidrocarbonetos de cadeia aberta e normal, com no máximo uma ligação dupla ou tripla (entre os carbonos 1 e 2).
const PREFIXOS = ['met', 'et', 'prop', 'but', 'pent', 'hex', 'hept', 'oct']
const TIPOS = [
  { nome: 'só simples', infixo: 'an', h: (n: number) => 2 * n + 2, grupo: 'alcano' },
  { nome: 'uma dupla', infixo: 'en', h: (n: number) => 2 * n, grupo: 'alceno' },
  { nome: 'uma tripla', infixo: 'in', h: (n: number) => 2 * n - 2, grupo: 'alcino' },
]
const baixo = (n: number) => String(n).split('').map((c) => '₀₁₂₃₄₅₆₇₈₉'[Number(c)]).join('')

export default function MonteOHidrocarboneto() {
  const [n, setN] = useState(3)
  const [t, setT] = useState(0)
  const tipo = TIPOS[t]
  const invalido = t > 0 && n < 2
  const hs = tipo.h(n)
  const nome = `${PREFIXOS[n - 1]}${tipo.infixo}o`
  const ligacao = t === 0 ? '−' : t === 1 ? '=' : '≡'
  const cadeia = Array(n).fill('C').join(' − ').replace(' − ', ` ${ligacao} `)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte o hidrocarboneto</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">Carbonos:</span>
        <button type="button" aria-label="Menos carbonos" onClick={() => setN((x) => Math.max(1, x - 1))} className="h-11 w-11 rounded-full border border-borda">−</button>
        <span className="w-6 text-center font-semibold">{n}</span>
        <button type="button" aria-label="Mais carbonos" onClick={() => setN((x) => Math.min(8, x + 1))} className="h-11 w-11 rounded-full border border-borda">+</button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Tipo de ligação">
        {TIPOS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === t} onClick={() => setT(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === t ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-center font-mono text-lg">{invalido ? 'C' : cadeia}</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {invalido
          ? 'Com um carbono só não existe ligação dupla nem tripla entre carbonos. Coloque pelo menos 2.'
          : <>Nome: <strong>{nome}</strong> ({tipo.grupo}). Fórmula: <strong>C{n > 1 ? baixo(n) : ''}H{baixo(hs)}</strong>. Prefixo <em>{PREFIXOS[n - 1]}-</em> = {n} {n === 1 ? 'carbono' : 'carbonos'}; infixo <em>-{tipo.infixo}-</em> = {tipo.nome}; sufixo <em>-o</em> = hidrocarboneto. Cada carbono faz 4 ligações: os hidrogênios completam o que falta.</>}
      </p>
    </div>
  )
}
