import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Quatro entradas e saídas decidem se a população cresce, fica igual ou diminui
export default function BalancoDaPopulacao() {
  const [nasc, setNasc] = useState(120)
  const [mortes, setMortes] = useState(100)
  const [imig, setImig] = useState(20)
  const [emig, setEmig] = useState(40)
  const saldo = nasc - mortes + imig - emig
  const anos = 10
  const pontos = Array.from({ length: anos + 1 }, (_, t) => 1000 + saldo * t)
  const minimo = Math.min(...pontos, 1000)
  const maximo = Math.max(...pontos, 1000)
  const faixa = Math.max(1, maximo - minimo)
  const x = (t: number) => 30 + (t / anos) * 350
  const y = (v: number) => 165 - ((v - minimo) / faixa) * 140
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Balanço: nascem, morrem, chegam e saem (começo: 1.000)</p>
      <svg viewBox="0 0 400 190" className="mt-3 w-full" role="img" aria-label={`Em ${anos} anos a população chega a ${pontos[anos]}`}>
        <line x1="30" y1="170" x2="385" y2="170" stroke="var(--color-borda)" />
        <polyline fill="none" stroke={saldo >= 0 ? 'var(--color-verde)' : 'var(--color-coral)'} strokeWidth="3" points={pontos.map((v, t) => `${x(t)},${y(v)}`).join(' ')} />
        <text x="34" y="186" fontSize="11" fill="var(--color-suave)">0</text>
        <text x="365" y="186" fontSize="11" fill="var(--color-suave)">{anos} anos</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Nascimentos por ano" valor={nasc} min={0} max={300} passo={10} aoMudar={setNasc} />
        <Deslizante rotulo="Mortes por ano" valor={mortes} min={0} max={300} passo={10} aoMudar={setMortes} />
        <Deslizante rotulo="Imigração por ano (chegam)" valor={imig} min={0} max={200} passo={10} aoMudar={setImig} />
        <Deslizante rotulo="Emigração por ano (saem)" valor={emig} min={0} max={200} passo={10} aoMudar={setEmig} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Saldo por ano: {nasc} − {mortes} + {imig} − {emig} = <strong>{saldo}</strong>. {saldo > 0 ? 'A população cresce.' : saldo < 0 ? 'A população diminui.' : 'A população fica estável.'} Em {anos} anos: {pontos[anos].toLocaleString('pt-BR')}.
      </p>
    </div>
  )
}
