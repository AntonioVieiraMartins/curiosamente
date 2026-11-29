import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Cubo ABCDEFGH (base ABCD, topo EFGH, E em cima de A). Escolhendo duas arestas, a simulação diz
// se as retas que as contêm são concorrentes, paralelas ou reversas. No cubo, toda aresta que não
// é paralela a outra é perpendicular (se cruza) ou ortogonal (se é reversa) a ela.
const V: Record<string, [number, number, number]> = {
  A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0],
  E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1],
}
const ARESTAS = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH']

const px = ([x, y, z]: [number, number, number]) => [40 + 150 * x + 70 * y, 230 - 150 * z - 50 * y]
const dir = (a: string) => {
  const p = V[a[0]]
  const q = V[a[1]]
  return [q[0] - p[0], q[1] - p[1], q[2] - p[2]].map(Math.abs).join()
}

function relacao(a: string, b: string) {
  if (a === b) return { nome: 'Coincidentes', texto: 'É a mesma reta escolhida duas vezes: todos os pontos são comuns.' }
  const comum = [...a].find((v) => b.includes(v))
  if (comum) return { nome: 'Concorrentes (e perpendiculares)', texto: `Elas se cruzam no ponto ${comum}, formando um ângulo reto. Estão no mesmo plano.` }
  if (dir(a) === dir(b)) return { nome: 'Paralelas', texto: 'Têm a mesma direção, estão no mesmo plano e nunca se encontram.' }
  return { nome: 'Reversas (e ortogonais)', texto: 'Não se cruzam e não são paralelas: não existe plano que contenha as duas. Mudam de direção em 90°, então são ortogonais.' }
}

export default function RetasNoCubo() {
  const [r1, setR1] = useState('AB')
  const [r2, setR2] = useState('CG')
  const res = relacao(r1, r2)

  const fila = (atual: string, set: (s: string) => void, rotulo: string, c: string) => (
    <div>
      <p className="text-sm font-semibold">{rotulo}</p>
      <div className="mt-1 flex flex-wrap gap-1.5" role="group" aria-label={rotulo}>
        {ARESTAS.map((a) => (
          <button key={a} type="button" onClick={() => set(a)} aria-pressed={atual === a} className={`min-h-11 min-w-11 rounded-full border px-2 text-sm font-semibold ${atual === a ? `${c} text-white` : 'border-borda bg-superficie'}`}>{a}</button>
        ))}
      </div>
    </div>
  )

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Duas retas no cubo</p>
      <svg viewBox="0 0 280 262" className="mx-auto mt-3 h-auto w-full max-w-sm" role="img" aria-label={`Cubo com as arestas ${r1} e ${r2} destacadas`}>
        {ARESTAS.map((a) => {
          const [x1, y1] = px(V[a[0]])
          const [x2, y2] = px(V[a[1]])
          // D fica atrás, embaixo e à esquerda: as arestas que saem dele ficam tracejadas
          const escondida = ['CD', 'DA', 'DH'].includes(a)
          return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-suave)" strokeWidth={1.5} strokeDasharray={escondida ? '4 4' : undefined} />
        })}
        {[[r2, 'var(--color-azul)'], [r1, 'var(--color-coral)']].map(([a, c]) => {
          const [x1, y1] = px(V[a[0]])
          const [x2, y2] = px(V[a[1]])
          const dx = (x2 - x1) * 0.12
          const dy = (y2 - y1) * 0.12
          return <line key={`${a}${c}`} x1={x1 - dx} y1={y1 - dy} x2={x2 + dx} y2={y2 + dy} stroke={c} strokeWidth={4} strokeLinecap="round" />
        })}
        {Object.entries(V).map(([nome, p]) => {
          const [x, y] = px(p)
          const dx = p[0] === 0 ? -12 : 12
          // rótulos longe das arestas: F fica embaixo à direita, D em cima à esquerda
          const dy = nome === 'F' ? 16 : nome === 'D' ? -6 : p[2] === 0 ? 18 : -8
          return (
            <g key={nome}>
              <circle cx={x} cy={y} r={3} fill="var(--color-texto)" />
              <text x={x + dx} y={y + dy} fontSize={13} textAnchor="middle" fill="var(--color-texto)">{nome}</text>
            </g>
          )
        })}
      </svg>
      <div className="mt-3 space-y-3">
        {fila(r1, setR1, 'Reta 1 (coral)', 'border-coral bg-coral')}
        {fila(r2, setR2, 'Reta 2 (azul)', 'border-azul bg-azul')}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{res.nome}.</strong> {res.texto}
      </p>
    </div>
  )
}
