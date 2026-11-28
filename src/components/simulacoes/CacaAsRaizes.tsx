import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { br } from './formatoFisica'

// Pesquisa de raízes racionais: as candidatas são p/q, com p dividindo o termo independente e q dividindo o coeficiente líder
type Poli = { nome: string; coef: number[]; candidatas: { rot: string; v: number }[] }
const fr = (rot: string, v: number) => ({ rot, v })
const POLIS: Poli[] = [
  {
    nome: 'x³ − 6x² + 11x − 6',
    coef: [1, -6, 11, -6],
    candidatas: [fr('1', 1), fr('−1', -1), fr('2', 2), fr('−2', -2), fr('3', 3), fr('−3', -3), fr('6', 6), fr('−6', -6)],
  },
  {
    nome: '2x³ − 3x² − 3x + 2',
    coef: [2, -3, -3, 2],
    candidatas: [fr('1', 1), fr('−1', -1), fr('2', 2), fr('−2', -2), fr('1/2', 0.5), fr('−1/2', -0.5)],
  },
  {
    nome: 'x³ − 2x² − 5x + 6',
    coef: [1, -2, -5, 6],
    candidatas: [fr('1', 1), fr('−1', -1), fr('2', 2), fr('−2', -2), fr('3', 3), fr('−3', -3), fr('6', 6), fr('−6', -6)],
  },
]
const valor = (coef: number[], x: number) => coef.reduce((acc, c) => acc * x + c, 0)

export default function CacaAsRaizes() {
  const [i, setI] = useState(0)
  const [testadas, setTestadas] = useState<number[]>([])
  const { nome, coef, candidatas } = POLIS[i]
  const ultima = testadas.length ? testadas[testadas.length - 1] : null
  const raizesAchadas = candidatas.filter((c) => testadas.includes(c.v) && Math.abs(valor(coef, c.v)) < 1e-9)
  const mudar = (k: number) => { setI(k); setTestadas([]) }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Caça às raízes: teste as candidatas</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Polinômio">
        {POLIS.map((q, k) => (
          <button key={q.nome} type="button" aria-pressed={k === i} onClick={() => mudar(k)} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{q.nome}</button>
        ))}
      </div>
      <p className="mt-3 text-sm text-suave">Candidatas (p/q):</p>
      <div className="mt-1 flex flex-wrap gap-2">
        {candidatas.map((c) => {
          const feita = testadas.includes(c.v)
          const zera = Math.abs(valor(coef, c.v)) < 1e-9
          return (
            <button
              key={c.rot}
              type="button"
              onClick={() => setTestadas((t) => (t.includes(c.v) ? t : [...t, c.v]))}
              aria-label={`Testar ${c.rot}`}
              className={`min-h-11 min-w-11 rounded-xl border-2 px-3 font-mono font-bold ${!feita ? 'border-borda bg-superficie' : zera ? 'border-verde bg-verde text-white' : 'border-borda bg-fundo text-suave line-through'}`}
            >
              {c.rot}
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {ultima === null
          ? 'Toque numa candidata para calcular o polinômio nela. Se der 0, achou uma raiz.'
          : <>p({candidatas.find((c) => c.v === ultima)?.rot}) = <strong>{br(valor(coef, ultima), 3)}</strong>. {Math.abs(valor(coef, ultima)) < 1e-9 ? 'É raiz!' : 'Não é raiz.'} Raízes achadas: <strong>{raizesAchadas.length ? raizesAchadas.map((c) => c.rot).join(', ') : 'nenhuma ainda'}</strong> de 3. {raizesAchadas.length === 3 ? 'Todas! Grau 3, três raízes.' : ''}</>}
      </p>
    </div>
  )
}
