import { useState } from 'react'
import { cartao, botaoPrimario } from '../ui/estilos'
import Deslizante from './Deslizante'

// Estrelas e barras: cada fila com k estrelas e n − 1 barras é uma escolha com repetição de k itens entre n tipos
const comb = (n: number, k: number) => {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}
const sortearFila = (n: number, k: number) => {
  // escolhe ao acaso quais posições são barras
  const total = n + k - 1
  const pos = Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, n - 1)
  return Array.from({ length: total }, (_, i) => (pos.includes(i) ? '|' : '★'))
}

export default function EstrelasEBarras() {
  const [n, setN] = useState(5)
  const [k, setK] = useState(3)
  const [fila, setFila] = useState<string[]>(() => sortearFila(5, 3))

  const mudarN = (v: number) => { setN(v); setFila(sortearFila(v, k)) }
  const mudarK = (v: number) => { setK(v); setFila(sortearFila(n, v)) }

  // conta as estrelas de cada compartimento
  const grupos: number[] = [0]
  fila.forEach((c) => (c === '|' ? grupos.push(0) : (grupos[grupos.length - 1] += 1)))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Estrelas (itens) e barras (divisórias entre os tipos)</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Tipos (sabores)" valor={n} min={2} max={6} aoMudar={mudarN} />
        <Deslizante rotulo="Itens escolhidos (bolas)" valor={k} min={1} max={8} aoMudar={mudarK} />
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-1 rounded-2xl bg-fundo p-3 font-mono text-2xl" aria-label={`Fila: ${fila.join(' ')}`}>
        {fila.map((c, i) => <span key={i} className={c === '|' ? 'text-suave' : 'text-amarelo-escuro'}>{c}</span>)}
      </div>
      <button type="button" onClick={() => setFila(sortearFila(n, k))} className={`${botaoPrimario} mt-3`}>Outra arrumação</button>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Esta fila quer dizer: {grupos.map((g, i) => `${g} do tipo ${i + 1}`).join(', ')}. São {k} estrelas e {n - 1} barras em {n + k - 1} posições. Total de escolhas diferentes: C({n + k - 1}, {k}) = <strong>{comb(n + k - 1, k).toLocaleString('pt-BR')}</strong>.
      </p>
    </div>
  )
}
