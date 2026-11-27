import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Três compras, três preços desconhecidos: ajuste os preços até as três contas baterem
// Solução: maçã 4, banana 2, laranja 1 (2·4+2+1 = 11; 4+2·2+1 = 9; 4+2+2·1 = 8)
const COMPRAS = [
  { txt: '2 maçãs + 1 banana + 1 laranja', c: [2, 1, 1], total: 11 },
  { txt: '1 maçã + 2 bananas + 1 laranja', c: [1, 2, 1], total: 9 },
  { txt: '1 maçã + 1 banana + 2 laranjas', c: [1, 1, 2], total: 8 },
]

export default function CompraDeFrutas() {
  const [p, setP] = useState([1, 1, 1])
  const confere = COMPRAS.map((c) => c.c.reduce((s, q, i) => s + q * p[i], 0))
  const certos = confere.filter((v, i) => v === COMPRAS[i].total).length
  const set = (i: number, v: number) => setP((o) => o.map((x, k) => (k === i ? v : x)))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Descubra o preço de cada fruta (reais)</p>
      <div className="mt-3 grid grid-cols-3 gap-3">
        <Deslizante rotulo="Maçã" valor={p[0]} min={0} max={6} aoMudar={(v) => set(0, v)} />
        <Deslizante rotulo="Banana" valor={p[1]} min={0} max={6} aoMudar={(v) => set(1, v)} />
        <Deslizante rotulo="Laranja" valor={p[2]} min={0} max={6} aoMudar={(v) => set(2, v)} />
      </div>
      <ul className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        {COMPRAS.map((c, i) => (
          <li key={c.txt} className={confere[i] === c.total ? 'font-semibold text-verde' : ''}>
            {c.txt} = R$ {c.total}: com os seus preços dá R$ {confere[i]} {confere[i] === c.total ? '(confere)' : '(não confere)'}
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {certos === 3 ? <>As três contas batem: maçã R$ {p[0]}, banana R$ {p[1]}, laranja R$ {p[2]}. É a <strong>única</strong> solução, pois o sistema é determinado.</> : <>{certos} de 3 contas batem. Mexer num preço muda as três ao mesmo tempo, e é aí que dá trabalho: o escalonamento resolve isso sem tentativa e erro.</>}
      </p>
    </div>
  )
}
