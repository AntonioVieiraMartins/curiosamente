import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'

// Caixa de Bertrand (1889): vendo uma moeda de ouro, a chance de a outra também ser de ouro é 2/3, não 1/2
const CAIXAS = [
  { nome: 'Ouro + ouro', moedas: ['o', 'o'] },
  { nome: 'Prata + prata', moedas: ['p', 'p'] },
  { nome: 'Ouro + prata', moedas: ['o', 'p'] },
] as const

type Ultima = { caixa: number; moeda: number } | null

export default function CaixaDeBertrand() {
  const [comOuro, setComOuro] = useState(0) // rodadas em que a moeda tirada foi de ouro
  const [outraOuro, setOutraOuro] = useState(0) // dessas, quantas a outra também era de ouro
  const [descartadas, setDescartadas] = useState(0) // saiu prata: não conta
  const [ultima, setUltima] = useState<Ultima>(null)

  const sortear = (k: number) => {
    let a = 0, b = 0, d = 0
    let u: Ultima = null
    for (let r = 0; r < k; r++) {
      const caixa = Math.floor(Math.random() * 3)
      const moeda = Math.floor(Math.random() * 2)
      u = { caixa, moeda }
      if (CAIXAS[caixa].moedas[moeda] === 'o') {
        a++
        if (CAIXAS[caixa].moedas[1 - moeda] === 'o') b++
      } else d++
    }
    setComOuro((x) => x + a)
    setOutraOuro((x) => x + b)
    setDescartadas((x) => x + d)
    setUltima(u)
  }
  const zerar = () => { setComOuro(0); setOutraOuro(0); setDescartadas(0); setUltima(null) }

  const pct = comOuro ? ((outraOuro / comOuro) * 100).toFixed(1).replace('.', ',') : '–'

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A caixa de Bertrand: sorteie uma caixa e tire uma moeda</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {CAIXAS.map((c, i) => (
          <div key={c.nome} className={`rounded-2xl border p-2 text-center ${ultima?.caixa === i ? 'border-azul bg-azul-claro' : 'border-borda bg-fundo'}`}>
            <div className="flex justify-center gap-1">
              {c.moedas.map((m, j) => (
                <span
                  key={j}
                  className={`inline-block h-7 w-7 rounded-full border-2 ${m === 'o' ? 'border-amarelo bg-amarelo' : 'border-suave bg-superficie'} ${ultima?.caixa === i && ultima.moeda === j ? 'ring-2 ring-azul ring-offset-2' : ''}`}
                  aria-label={m === 'o' ? 'moeda de ouro' : 'moeda de prata'}
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-suave">{c.nome}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => sortear(1)} className={botaoPrimario}>Sortear 1</button>
        <button type="button" onClick={() => sortear(100)} className={botaoPrimario}>+100</button>
        <button type="button" onClick={() => sortear(1000)} className={botaoPrimario}>+1000</button>
        <button type="button" onClick={zerar} className={botaoSecundario}>Zerar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {comOuro + descartadas === 0
          ? 'Sorteie: a caixa escolhida fica azul e a moeda tirada ganha um anel. Só contam as rodadas em que a moeda tirada é de ouro.'
          : <>A moeda tirada foi de ouro em <strong>{comOuro}</strong> rodadas ({descartadas} rodadas com prata foram descartadas). Nelas, a outra moeda também era de ouro <strong>{outraOuro}</strong> vezes: <strong>{pct}%</strong>. O palpite "metade" seria 50%; a conta certa é 2/3, cerca de 66,7%.</>}
      </p>
    </div>
  )
}
