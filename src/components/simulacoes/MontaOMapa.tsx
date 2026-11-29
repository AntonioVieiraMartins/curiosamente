import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Três genes e as distâncias entre cada par: o gene do meio é o que não está no par de maior distância.
type Problema = { genes: [string, string, string]; d: [number, number, number] } // d: 1–2, 2–3, 1–3
const PROBLEMAS: Problema[] = [
  { genes: ['A', 'B', 'C'], d: [12, 5, 17] },
  { genes: ['P', 'Q', 'R'], d: [9, 4, 5] },
  { genes: ['X', 'Y', 'Z'], d: [7, 22, 15] },
  { genes: ['D', 'E', 'F'], d: [30, 12, 18] },
]

function meio(p: Problema) {
  const [d12, d23, d13] = p.d
  const maior = Math.max(d12, d23, d13)
  if (maior === d13) return 1
  if (maior === d12) return 2
  return 0
}

export default function MontaOMapa() {
  const [i, setI] = useState(0)
  const [escolha, setEscolha] = useState<number | null>(null)
  const p = PROBLEMAS[i]
  const certo = meio(p)
  const [g1, g2, g3] = p.genes
  const pares = [`${g1}–${g2}`, `${g2}–${g3}`, `${g1}–${g3}`]
  const acertou = escolha === certo

  // ordem no mapa: pontas e meio; distância da ponta da esquerda até cada gene
  const pontas = [0, 1, 2].filter((k) => k !== certo)
  const dist = (a: number, b: number) => {
    const chave = [a, b].sort().join()
    return chave === '0,1' ? p.d[0] : chave === '1,2' ? p.d[1] : p.d[2]
  }
  const total = dist(pontas[0], pontas[1])
  const pos = [pontas[0], certo, pontas[1]].map((k, j) => ({ k, x: j === 0 ? 0 : j === 1 ? dist(pontas[0], certo) : total }))
  const X = (v: number) => 30 + (v / total) * 260

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte o mapa genético</p>
      <p className="mt-2 text-[15px]">Taxas de recombinação medidas: {pares.map((par, k) => <span key={par}><strong>{par}</strong>: {p.d[k]}%{k < 2 ? ' · ' : ''}</span>)}</p>
      <p className="mt-3 text-sm font-semibold">Qual gene fica no meio?</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Gene do meio">
        {p.genes.map((g, k) => (
          <button key={g} type="button" onClick={() => setEscolha(k)} aria-pressed={escolha === k} className={`min-h-11 min-w-14 rounded-full border px-3 text-sm font-semibold ${escolha === k ? (acertou ? 'border-verde bg-verde text-white' : 'border-coral bg-coral text-white') : 'border-borda bg-superficie'}`}>{g}</button>
        ))}
      </div>
      {acertou && (
        <svg viewBox="0 0 320 70" className="mt-3 h-auto w-full rounded-2xl bg-fundo" role="img" aria-label={`Mapa: ${pos.map((q) => `${p.genes[q.k]} na posição ${q.x}`).join(', ')}`}>
          <line x1={X(0)} y1={34} x2={X(total)} y2={34} stroke="var(--color-texto)" strokeWidth={3} strokeLinecap="round" />
          {pos.map((q) => (
            <g key={q.k}>
              <line x1={X(q.x)} y1={24} x2={X(q.x)} y2={44} stroke="var(--color-azul)" strokeWidth={3} />
              <text x={X(q.x)} y={18} fontSize={14} textAnchor="middle" fill="var(--color-texto)">{p.genes[q.k]}</text>
              <text x={X(q.x)} y={60} fontSize={12} textAnchor="middle" fill="var(--color-suave)">{q.x}</text>
            </g>
          ))}
        </svg>
      )}
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {escolha === null
          ? 'Dica: as duas pontas do mapa são o par com a maior distância.'
          : acertou
            ? `Certo! A maior distância é entre ${p.genes[pontas[0]]} e ${p.genes[pontas[1]]} (${total}), então eles ficam nas pontas e ${p.genes[certo]} fica no meio: ${dist(pontas[0], certo)} + ${dist(certo, pontas[1])} = ${total}.`
            : `Ainda não. Se ${p.genes[escolha]} ficasse no meio, as duas distâncias até ele somariam a terceira. Procure o par com a maior distância: ele fica nas pontas.`}
      </p>
      <button type="button" onClick={() => { setI((i + 1) % PROBLEMAS.length); setEscolha(null) }} className="mt-3 min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Outro problema</button>
    </div>
  )
}
