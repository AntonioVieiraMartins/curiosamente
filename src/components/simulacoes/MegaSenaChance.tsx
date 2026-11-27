import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Mega-Sena: sorteiam-se 6 de 60 números. Quem marca k números (6 a 15) joga C(k,6) jogos simples.
function comb(n: number, p: number) {
  let r = 1
  for (let i = 1; i <= p; i++) r = (r * (n - p + i)) / i
  return Math.round(r)
}
const TOTAL = comb(60, 6) // 50.063.860

export default function MegaSenaChance() {
  const [k, setK] = useState(6)
  const jogos = comb(k, 6)
  const chance = TOTAL / jogos
  const fmt = (n: number) => Math.round(n).toLocaleString('pt-BR')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Mega-Sena: marcando mais números</p>
      <div className="mt-3"><Deslizante rotulo="Números marcados" valor={k} min={6} max={15} aoMudar={setK} /></div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Total de sorteios possíveis: C(60, 6) = <strong>{fmt(TOTAL)}</strong>.<br />
        Marcando {k} números, você cobre <strong>{fmt(jogos)}</strong> jogos de 6 números.<br />
        Chance de acertar a sena: <strong>1 em {fmt(chance)}</strong>.
      </p>
      <p className="mt-2 text-sm text-suave">O preço da aposta cresce na mesma proporção dos jogos cobertos, então a chance por real gasto quase não muda.</p>
    </div>
  )
}
