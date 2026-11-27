import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Produto de matrizes: a entrada (i, j) é a linha i de A "casada" com a coluna j de B
const A = [[1, 2], [3, 4]]
const B = [[2, 0], [1, 5]]

export default function ProdutoDeMatrizes() {
  const [pos, setPos] = useState<[number, number]>([0, 0])
  const [i, j] = pos
  const R = A.map((l) => B[0].map((_, c) => l.reduce((s, v, k) => s + v * B[k][c], 0)))
  const termos = A[i].map((v, k) => `${v}×${B[k][j]}`).join(' + ')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Produto A × B: toque numa entrada do resultado</p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 font-mono text-sm">
        <div className="grid grid-cols-2 gap-1 rounded-lg border-x-2 border-texto p-1">
          {A.map((l, r) => l.map((v, c) => <span key={`${r}${c}`} className={`min-w-8 rounded p-1 text-center ${r === i ? 'bg-azul-claro font-bold text-azul-texto' : ''}`}>{v}</span>))}
        </div>
        <span>×</span>
        <div className="grid grid-cols-2 gap-1 rounded-lg border-x-2 border-texto p-1">
          {B.map((l, r) => l.map((v, c) => <span key={`${r}${c}`} className={`min-w-8 rounded p-1 text-center ${c === j ? 'bg-azul-claro font-bold text-azul-texto' : ''}`}>{v}</span>))}
        </div>
        <span>=</span>
        <div className="grid grid-cols-2 gap-1 rounded-lg border-x-2 border-texto p-1">
          {R.map((l, r) => l.map((v, c) => (
            <button key={`${r}${c}`} type="button" onClick={() => setPos([r, c])} aria-label={`Entrada linha ${r + 1}, coluna ${c + 1}: ${v}`} className={`min-h-11 min-w-11 rounded font-bold ${r === i && c === j ? 'bg-azul text-white' : 'bg-fundo'}`}>{v}</button>
          )))}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Entrada da linha {i + 1}, coluna {j + 1}: linha {i + 1} de A com coluna {j + 1} de B: {termos} = <strong>{R[i][j]}</strong>. Cada produto é "linha × coluna", e a ordem importa: B × A daria outro resultado.
      </p>
    </div>
  )
}
