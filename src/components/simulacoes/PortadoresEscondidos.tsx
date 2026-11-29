import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Da frequência de uma doença recessiva (q²) até os portadores (2pq), pelo equilíbrio de Hardy-Weinberg.
// Incidências aproximadas, só para comparar ordens de grandeza.
const DOENCAS = [
  { nome: 'Fibrose cística (europeus)', doenca: 'fibrose cística', n: 2500 },
  { nome: 'Fenilcetonúria (europeus)', doenca: 'fenilcetonúria', n: 10000 },
  { nome: 'Albinismo', doenca: 'albinismo', n: 20000 },
  { nome: 'Caso de livro: 1 em 100', doenca: 'a característica', n: 100 },
]
const fmt = (x: number, c = 2) => x.toLocaleString('pt-BR', { maximumFractionDigits: c })

export default function PortadoresEscondidos() {
  const [i, setI] = useState(0)
  const { doenca, n } = DOENCAS[i]
  const q2 = 1 / n
  const q = Math.sqrt(q2)
  const p = 1 - q
  const portadores = 2 * p * q
  const umEm = Math.round(1 / portadores)
  const razao = Math.round(portadores / q2)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quantos portadores escondidos?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Doença">
        {DOENCAS.map((d, k) => (
          <button key={d.nome} type="button" onClick={() => setI(k)} aria-pressed={i === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${i === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{d.nome}</button>
        ))}
      </div>
      <ol aria-live="polite" className="mt-4 space-y-2 rounded-2xl bg-fundo p-4 text-[15px]">
        <li><strong>1.</strong> Afetados (aa): 1 em {n.toLocaleString('pt-BR')}, então q² = {fmt(q2, 6)}.</li>
        <li><strong>2.</strong> q = raiz de q² = <strong>{fmt(q, 4)}</strong> (o alelo está em {fmt(q * 100)}% dos cromossomos).</li>
        <li><strong>3.</strong> p = 1 − q = {fmt(p, 4)}.</li>
        <li><strong>4.</strong> Portadores (Aa) = 2pq = {fmt(portadores, 4)}: cerca de <strong>1 pessoa em {umEm}</strong>.</li>
      </ol>
      <p className="mt-3 rounded-2xl bg-coral/10 p-4 text-[15px]">
        Para cada pessoa com <strong>{doenca}</strong>, existem cerca de <strong>{razao.toLocaleString('pt-BR')} portadores</strong> sem nenhum sinal. Quanto mais rara a doença, mais o alelo vive escondido.
      </p>
    </div>
  )
}
