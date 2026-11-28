import { useState } from 'react'
import { cartao, botaoPrimario, botaoSecundario } from '../ui/estilos'

// Mesma cena, regra diferente: se o apresentador abre uma porta ao acaso, trocar só ganha 1/2 das rodadas válidas
type Placar = { validas: number; anuladas: number; trocaGanha: number }
const ZERO: Placar = { validas: 0, anuladas: 0, trocaGanha: 0 }

export default function ApresentadorDistraido() {
  const [sabe, setSabe] = useState(false)
  const [p, setP] = useState<Placar>(ZERO)

  const jogar = (k: number) => {
    let v = 0, a = 0, t = 0
    for (let r = 0; r < k; r++) {
      const carro = Math.floor(Math.random() * 3)
      const escolha = Math.floor(Math.random() * 3)
      const outras = [0, 1, 2].filter((x) => x !== escolha)
      let aberta: number
      if (sabe) {
        const cabras = outras.filter((x) => x !== carro)
        aberta = cabras[Math.floor(Math.random() * cabras.length)]
      } else {
        aberta = outras[Math.floor(Math.random() * 2)]
      }
      if (aberta === carro) { a++; continue } // mostrou o carro: a rodada não vale
      v++
      const troca = outras.find((x) => x !== aberta)
      if (troca === carro) t++
    }
    setP((x) => ({ validas: x.validas + v, anuladas: x.anuladas + a, trocaGanha: x.trocaGanha + t }))
  }
  const mudar = (s: boolean) => { setSabe(s); setP(ZERO) }

  const pct = p.validas ? ((p.trocaGanha / p.validas) * 100).toFixed(1).replace('.', ',') : '–'

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quem é o apresentador?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tipo de apresentador">
        <button type="button" onClick={() => mudar(true)} aria-pressed={sabe} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${sabe ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Sabe onde está o carro</button>
        <button type="button" onClick={() => mudar(false)} aria-pressed={!sabe} className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${!sabe ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>Distraído: abre ao acaso</button>
      </div>
      <div className="mt-3 h-6 w-full overflow-hidden rounded-full bg-fundo" aria-hidden>
        <div className="h-full bg-azul transition-all" style={{ width: p.validas ? `${(p.trocaGanha / p.validas) * 100}%` : '0%' }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => jogar(100)} className={botaoPrimario}>+100 rodadas</button>
        <button type="button" onClick={() => jogar(1000)} className={botaoPrimario}>+1000</button>
        <button type="button" onClick={() => setP(ZERO)} className={botaoSecundario}>Zerar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {p.validas + p.anuladas === 0
          ? 'Escolha o tipo de apresentador e jogue. Em todas as rodadas que contam, a cena é a mesma: ele abriu uma porta com cabra.'
          : <>Rodadas que valeram (abriu cabra): <strong>{p.validas}</strong>. Rodadas anuladas (abriu o carro): <strong>{p.anuladas}</strong>. Trocando, ganhou em <strong>{pct}%</strong> das que valeram. {sabe ? 'Ele nunca abre o carro, nenhuma rodada é anulada, e trocar ganha cerca de 2/3.' : 'Cerca de 1/3 das rodadas é anulada; nas que sobram, trocar ganha só cerca de 1/2.'}</>}
      </p>
    </div>
  )
}
