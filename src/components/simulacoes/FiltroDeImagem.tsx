import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Filtro de foto: cada pixel novo é uma soma ponderada do pixel e dos vizinhos (média 3×3 borra; "nitidez" realça)
const IMG = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 9, 9, 0, 0, 0],
  [0, 0, 9, 9, 9, 9, 0, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 9, 9, 9, 9, 9, 9, 0],
  [0, 0, 9, 9, 9, 9, 0, 0],
  [0, 0, 0, 9, 9, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
]
const FILTROS = {
  original: { nome: 'Original', k: [[0, 0, 0], [0, 1, 0], [0, 0, 0]], div: 1 },
  borrar: { nome: 'Borrar', k: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], div: 9 },
  bordas: { nome: 'Bordas', k: [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]], div: 1 },
} as const
type Id = keyof typeof FILTROS

const tom = (v: number) => `rgb(${Math.round(v * 28)},${Math.round(v * 28)},${Math.round(v * 28)})`
function Grade({ m, rot }: { m: number[][]; rot: string }) {
  return (
    <div>
      <p className="text-center text-xs font-semibold text-suave">{rot}</p>
      <div className="mt-1 grid grid-cols-8 gap-px rounded bg-borda p-px">
        {m.flat().map((v, i) => <div key={i} className="aspect-square" style={{ background: tom(v) }} />)}
      </div>
    </div>
  )
}

export default function FiltroDeImagem() {
  const [id, setId] = useState<Id>('borrar')
  const { k, div } = FILTROS[id]
  const pix = (i: number, j: number) => (i < 0 || j < 0 || i > 7 || j > 7 ? 0 : IMG[i][j])
  const out = IMG.map((l, i) => l.map((_, j) => {
    let s = 0
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) s += k[a + 1][b + 1] * pix(i + a, j + b)
    return Math.max(0, Math.min(9, s / div))
  }))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Filtro de foto = multiplicar por uma matriz pequena</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filtro">
        {(Object.keys(FILTROS) as Id[]).map((f) => (
          <button key={f} type="button" onClick={() => setId(f)} aria-pressed={f === id} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${f === id ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{FILTROS[f].nome}</button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-4"><Grade m={IMG} rot="Antes" /><Grade m={out} rot="Depois" /></div>
      <div className="mt-3 inline-grid grid-cols-3 gap-1 rounded-lg border-x-2 border-texto px-2 py-1 font-mono text-sm">
        {k.flat().map((v, i) => <span key={i} className="min-w-6 text-center">{v}</span>)}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A matriz 3 × 3 acima (o "núcleo") desliza sobre a imagem: em cada pixel, multiplica-se cada vizinho pelo número correspondente e soma-se{div > 1 ? `, dividindo por ${div}` : ''}. {id === 'borrar' ? 'Média dos vizinhos: os contrastes se suavizam.' : id === 'bordas' ? 'Onde todos os vizinhos são iguais a soma dá 0 (preto); só as mudanças de tom aparecem.' : 'Núcleo neutro: a imagem não muda.'}
      </p>
    </div>
  )
}
