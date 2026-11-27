import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Classifica sistemas 3×3 por escalonamento: SPD (uma solução), SPI (infinitas), SI (nenhuma)
const EXEMPLOS = [
  { nome: 'Sistema A', m: [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]] },
  { nome: 'Sistema B', m: [[1, 1, 1, 6], [2, 2, 2, 12], [1, -1, 0, 0]] },
  { nome: 'Sistema C', m: [[1, 1, 1, 6], [2, 2, 2, 10], [1, -1, 0, 0]] },
]

function classificar(m0: number[][]) {
  const m = m0.map((l) => [...l])
  let rank = 0
  for (let c = 0; c < 3 && rank < 3; c++) {
    let p = rank
    while (p < 3 && Math.abs(m[p][c]) < 1e-9) p++
    if (p === 3) continue
    ;[m[rank], m[p]] = [m[p], m[rank]]
    for (let r = 0; r < 3; r++) {
      if (r === rank) continue
      const f = m[r][c] / m[rank][c]
      for (let k = 0; k < 4; k++) m[r][k] -= f * m[rank][k]
    }
    rank++
  }
  const impossivel = m.some((l) => l.slice(0, 3).every((v) => Math.abs(v) < 1e-9) && Math.abs(l[3]) > 1e-9)
  if (impossivel) return { tipo: 'SI', texto: 'Sistema impossível: uma linha vira "0 = número diferente de zero". Nenhuma solução.' }
  if (rank < 3) return { tipo: 'SPI', texto: `Sistema possível e indeterminado: só ${rank} equações realmente independentes para 3 incógnitas. Infinitas soluções.` }
  const sol = [0, 1, 2].map((i) => Math.round((m[i][3] / m[i][i]) * 1000) / 1000)
  return { tipo: 'SPD', texto: `Sistema possível e determinado: solução única, x = ${sol[0]}, y = ${sol[1]}, z = ${sol[2]}.` }
}

export default function ClassificaSistema() {
  const [i, setI] = useState(0)
  const { m } = EXEMPLOS[i]
  const r = classificar(m)
  const eq = (l: number[]) => `${l[0]}x ${l[1] < 0 ? '−' : '+'} ${Math.abs(l[1])}y ${l[2] < 0 ? '−' : '+'} ${Math.abs(l[2])}z = ${l[3]}`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantas soluções tem o sistema?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Escolha um sistema">
        {EXEMPLOS.map((e, k) => (
          <button key={e.nome} type="button" onClick={() => setI(k)} aria-pressed={k === i} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{e.nome}</button>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-fundo p-3 font-mono text-sm">{m.map((l, k) => <div key={k}>{eq(l)}</div>)}</div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{r.tipo}.</strong> {r.texto}
      </p>
    </div>
  )
}
