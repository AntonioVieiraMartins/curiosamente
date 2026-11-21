import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Um átomo de carbono passeia entre os reservatórios. As chances são inventadas, só para mostrar a ideia.
const lugares = ['Atmosfera', 'Planta', 'Animal', 'Solo e restos', 'Oceano', 'Combustível fóssil'] as const
type Lugar = (typeof lugares)[number]
const saidas: Record<Lugar, [Lugar, number][]> = {
  Atmosfera: [['Planta', 45], ['Oceano', 40], ['Atmosfera', 15]],
  Planta: [['Animal', 25], ['Solo e restos', 35], ['Atmosfera', 40]],
  Animal: [['Atmosfera', 55], ['Solo e restos', 45]],
  'Solo e restos': [['Atmosfera', 55], ['Planta', 20], ['Combustível fóssil', 5], ['Solo e restos', 20]],
  Oceano: [['Atmosfera', 50], ['Oceano', 45], ['Solo e restos', 5]],
  'Combustível fóssil': [['Combustível fóssil', 90], ['Atmosfera', 10]],
}

export default function AtomoViajante() {
  const [trilha, setTrilha] = useState<Lugar[]>(['Atmosfera'])
  const dar = (n: number) => {
    setTrilha((t) => {
      const novo = [...t]
      for (let k = 0; k < n; k++) {
        const opcoes = saidas[novo[novo.length - 1]]
        let sorteio = Math.random() * 100
        let escolhido = opcoes[opcoes.length - 1][0]
        for (const [lugar, chance] of opcoes) { if (sorteio < chance) { escolhido = lugar; break } sorteio -= chance }
        novo.push(escolhido)
      }
      return novo
    })
  }
  const contagem = lugares.map((l) => ({ l, n: trilha.filter((x) => x === l).length }))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A viagem de um átomo de carbono (chances inventadas)</p>
      <p className="mt-3 text-[15px]">Posição atual: <strong>{trilha[trilha.length - 1]}</strong> (passo {trilha.length - 1})</p>
      <p className="mt-2 break-words text-sm text-suave">Caminho: {trilha.slice(-12).join(' → ')}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => dar(1)} className="min-h-11 rounded-full bg-texto px-5 text-[14px] font-semibold text-white">Dar 1 passo</button>
        <button type="button" onClick={() => dar(10)} className="min-h-11 rounded-full border border-borda bg-superficie px-5 text-[14px] font-semibold">Dar 10 passos</button>
        <button type="button" onClick={() => setTrilha(['Atmosfera'])} className="min-h-11 rounded-full border border-borda bg-superficie px-5 text-[14px] font-semibold">Recomeçar</button>
      </div>
      <ul className="mt-3 grid gap-1 text-[14px] sm:grid-cols-2">
        {contagem.map((c) => <li key={c.l}>{c.l}: <strong>{c.n}</strong> {c.n === 1 ? 'visita' : 'visitas'}</li>)}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O mesmo átomo pode virar ar, folha, bicho, adubo e água do mar, várias vezes. Os átomos do seu corpo já foram de outros seres.
      </p>
    </div>
  )
}
