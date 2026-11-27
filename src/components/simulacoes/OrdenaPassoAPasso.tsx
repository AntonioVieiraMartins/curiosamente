import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'

// Ordenação por trocas (bubble sort): compara vizinhos e troca se estiverem fora de ordem
const INICIAL = [5, 2, 8, 1, 9, 3, 7]

function gerarPassos(v0: number[]) {
  const v = [...v0]
  const passos: { v: number[]; i: number; trocou: boolean; comps: number; trocas: number }[] = [{ v: [...v], i: -1, trocou: false, comps: 0, trocas: 0 }]
  let comps = 0
  let trocas = 0
  for (let a = 0; a < v.length - 1; a++) {
    for (let i = 0; i < v.length - 1 - a; i++) {
      comps++
      const t = v[i] > v[i + 1]
      if (t) { [v[i], v[i + 1]] = [v[i + 1], v[i]]; trocas++ }
      passos.push({ v: [...v], i, trocou: t, comps, trocas })
    }
  }
  return passos
}
const PASSOS = gerarPassos(INICIAL)

export default function OrdenaPassoAPasso() {
  const [p, setP] = useState(0)
  const s = PASSOS[p]
  const fim = p === PASSOS.length - 1

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ordenar comparando vizinhos</p>
      <svg viewBox="0 0 300 130" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Barras: ${s.v.join(', ')}`}>
        {s.v.map((x, k) => (
          <g key={k}>
            <rect x={20 + k * 38} y={115 - x * 11} width={30} height={x * 11} rx={4} fill={k === s.i || k === s.i + 1 ? (s.trocou ? 'var(--color-coral)' : 'var(--color-amarelo-escuro)') : 'var(--color-azul)'} />
            <text x={35 + k * 38} y={110 - x * 11} textAnchor="middle" fontSize={11} fontWeight={700}>{x}</text>
          </g>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setP((v) => Math.min(PASSOS.length - 1, v + 1))} disabled={fim} className={botaoPrimario}>Próxima comparação</button>
        <button type="button" onClick={() => setP(PASSOS.length - 1)} className={botaoSecundario}>Ir ao fim</button>
        <button type="button" onClick={() => setP(0)} className={botaoSecundario}>Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {p === 0 ? 'Lista desordenada. O algoritmo compara cada par de vizinhos e, se o da esquerda for maior, troca os dois.' : s.trocou ? `Comparou ${s.v[s.i + 1]} e ${s.v[s.i]}: estavam fora de ordem, então trocou.` : `Comparou ${s.v[s.i]} e ${s.v[s.i + 1]}: já em ordem, nada a fazer.`}{' '}
        Comparações: <strong>{s.comps}</strong>. Trocas: <strong>{s.trocas}</strong>. {fim ? 'Ordenada! Para n itens, esse método faz cerca de n²/2 comparações.' : ''}
      </p>
    </div>
  )
}
