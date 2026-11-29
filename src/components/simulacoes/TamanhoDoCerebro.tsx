import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Volume médio aproximado do cérebro (cm³), medido pelo espaço dentro do crânio. Cada espécie varia bastante.
const LISTA = [
  { nome: 'Chimpanzé', cm3: 400, quando: 'hoje', nota: 'Nosso parente vivo mais próximo.' },
  { nome: 'A. afarensis', cm3: 450, quando: '3,9 a 2,9 milhões de anos', nota: 'Lucy andava em pé com um cérebro de chimpanzé: o andar veio antes do cérebro grande.' },
  { nome: 'H. habilis', cm3: 610, quando: '2,4 a 1,5 milhão de anos', nota: 'Um pouco maior, e já associado a ferramentas de pedra lascada.' },
  { nome: 'H. erectus', cm3: 900, quando: '1,9 milhão a 110 mil anos', nota: 'Corpo parecido com o nosso, foi o primeiro a sair da África.' },
  { nome: 'H. floresiensis', cm3: 420, quando: '100 a 50 mil anos', nota: 'Um humano pequeno, de uma ilha da Indonésia, com cérebro de chimpanzé e ferramentas de pedra.' },
  { nome: 'Neandertal', cm3: 1450, quando: '400 a 40 mil anos', nota: 'Em média, um pouco maior que o nosso.' },
  { nome: 'H. sapiens', cm3: 1350, quando: '300 mil anos até hoje', nota: 'Cerca de 2% do peso do corpo, mas uns 20% da energia que gastamos em repouso.' },
]
const MAX = 1500

export default function TamanhoDoCerebro() {
  const [i, setI] = useState(6)
  const e = LISTA[i]
  const vezes = (e.cm3 / LISTA[0].cm3).toLocaleString('pt-BR', { maximumFractionDigits: 1 })

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O tamanho do cérebro</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Espécie">
        {LISTA.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} aria-pressed={i === k} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${i === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <div className="mt-4 space-y-1.5" aria-hidden="true">
        {LISTA.map((x, k) => (
          <div key={x.nome} className="flex items-center gap-2 text-sm">
            <span className={`w-28 shrink-0 ${k === i ? 'font-semibold' : 'text-suave'}`}>{x.nome}</span>
            <div className="h-4 flex-1 rounded-full bg-fundo">
              <div className={`h-4 rounded-full ${k === i ? 'bg-coral' : 'bg-azul/40'}`} style={{ width: `${(x.cm3 / MAX) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{e.nome}</strong> ({e.quando}): cerca de <strong>{e.cm3.toLocaleString('pt-BR')} cm³</strong>{i > 0 ? `, ${vezes} vezes o de um chimpanzé` : ''}. {e.nota}
      </p>
    </div>
  )
}
