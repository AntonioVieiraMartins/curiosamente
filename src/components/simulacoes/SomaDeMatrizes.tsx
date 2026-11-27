import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Soma, subtração e multiplicação por número: entrada por entrada
type M = [[number, number], [number, number]]
const A: M = [[2, 1], [0, 3]]
const B: M = [[1, 4], [2, 5]]

function Mat({ m, rot }: { m: M; rot: string }) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold text-suave">{rot}</p>
      <div className="mt-1 inline-grid grid-cols-2 gap-x-3 gap-y-1 rounded-lg border-x-2 border-texto px-2 py-1 font-mono text-sm">
        {m.flat().map((v, i) => <span key={i} className="min-w-6">{v}</span>)}
      </div>
    </div>
  )
}

export default function SomaDeMatrizes() {
  const [op, setOp] = useState<'soma' | 'sub' | 'mult'>('soma')
  const [k, setK] = useState(2)
  const r = A.map((l, i) => l.map((v, j) => (op === 'soma' ? v + B[i][j] : op === 'sub' ? v - B[i][j] : k * v))) as M

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Soma, subtração e múltiplo de matrizes</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Operação">
        {([['soma', 'A + B'], ['sub', 'A − B'], ['mult', 'k · A']] as const).map(([id, nome]) => (
          <button key={id} type="button" onClick={() => setOp(id)} aria-pressed={op === id} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${op === id ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{nome}</button>
        ))}
      </div>
      {op === 'mult' && <div className="mt-3"><Deslizante rotulo="k" valor={k} min={-3} max={5} aoMudar={setK} /></div>}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <Mat m={A} rot="A" />
        <span className="text-xl font-semibold">{op === 'soma' ? '+' : op === 'sub' ? '−' : '×'}</span>
        {op === 'mult' ? <span className="text-xl font-semibold">{k}</span> : <Mat m={B} rot="B" />}
        <span className="text-xl font-semibold">=</span>
        <Mat m={r} rot="resultado" />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {op === 'mult' ? <>Multiplicar por {k} multiplica <strong>cada entrada</strong> por {k}.</> : <>A conta é feita <strong>posição por posição</strong>: a entrada da linha 1, coluna 1 do resultado é {A[0][0]} {op === 'soma' ? '+' : '−'} {B[0][0]} = {r[0][0]}. Só dá para {op === 'soma' ? 'somar' : 'subtrair'} matrizes do <strong>mesmo tamanho</strong>.</>}
      </p>
    </div>
  )
}
