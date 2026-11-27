import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// CO2 equivalente: cada gás vale "tantos CO2" em 100 anos (valores aproximados do IPCC)
const gases = [
  { nome: 'Gás carbônico (CO₂)', fator: 1, vida: 'séculos', fonte: 'combustíveis, queimadas, desmatamento' },
  { nome: 'Metano (CH₄)', fator: 28, vida: 'cerca de 12 anos', fonte: 'gado, arrozais, lixões, gás natural' },
  { nome: 'Óxido nitroso (N₂O)', fator: 265, vida: 'cerca de 110 anos', fonte: 'adubos nitrogenados, esgoto' },
]

export default function GasesEstufa() {
  const [t, setT] = useState([100, 5, 1])
  const mudar = (i: number, v: number) => setT((a) => a.map((x, k) => (k === i ? v : x)))
  const equiv = t.map((x, i) => x * gases[i].fator)
  const total = equiv.reduce((a, b) => a + b, 0)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Calculadora de CO₂ equivalente (toneladas)</p>
      <div className="mt-3 space-y-3">
        {gases.map((g, i) => (
          <div key={g.nome}>
            <Deslizante rotulo={`${g.nome}: toneladas emitidas`} valor={t[i]} min={0} max={200} passo={1} aoMudar={(v) => mudar(i, v)} />
            <p className="text-sm text-suave">Vale {g.fator} vez{g.fator > 1 ? 'es' : ''} o CO₂ · fica no ar {g.vida} · vem de {g.fonte}.</p>
          </div>
        ))}
      </div>
      <ul className="mt-3 space-y-1 text-[15px]">
        {gases.map((g, i) => <li key={g.nome}>{g.nome}: {t[i]} · {g.fator} = <strong>{equiv[i].toLocaleString('pt-BR')}</strong> t de CO₂ equivalente</li>)}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Total: <strong>{total.toLocaleString('pt-BR')} t de CO₂ equivalente</strong>. Uma tonelada de metano esquenta, em 100 anos, cerca de 28 vezes mais que uma de CO₂. Por isso reduzir pouco metano pesa bastante.
      </p>
    </div>
  )
}
