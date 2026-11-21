import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Crescimento sem limites: a cada ano a população multiplica por (1 + taxa)
export default function CrescimentoExponencial() {
  const [n0, setN0] = useState(10)
  const [taxa, setTaxa] = useState(30)
  const anos = 20
  const pontos = Array.from({ length: anos + 1 }, (_, t) => n0 * (1 + taxa / 100) ** t)
  const maximo = Math.max(...pontos)
  const x = (t: number) => 30 + (t / anos) * 350
  const y = (v: number) => 170 - (v / maximo) * 150
  const dobra = Math.log(2) / Math.log(1 + taxa / 100)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Crescimento sem limites</p>
      <svg viewBox="0 0 400 190" className="mt-3 w-full" role="img" aria-label={`Em ${anos} anos a população chega a ${Math.round(pontos[anos])}`}>
        <line x1="30" y1="170" x2="385" y2="170" stroke="var(--color-borda)" />
        <line x1="30" y1="15" x2="30" y2="170" stroke="var(--color-borda)" />
        <polyline fill="none" stroke="var(--color-coral)" strokeWidth="3" points={pontos.map((v, t) => `${x(t)},${y(v)}`).join(' ')} />
        <text x="30" y="186" fontSize="11" fill="var(--color-suave)">0</text>
        <text x="372" y="186" fontSize="11" fill="var(--color-suave)">{anos} anos</text>
        <text x="34" y="24" fontSize="11" fill="var(--color-suave)">{Math.round(maximo).toLocaleString('pt-BR')}</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="População inicial" valor={n0} min={2} max={100} passo={1} aoMudar={setN0} />
        <Deslizante rotulo="Crescimento por ano (%)" valor={taxa} min={5} max={100} passo={5} aoMudar={setTaxa} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {taxa}% ao ano, a população dobra a cada {dobra.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} anos e chega a cerca de <strong>{Math.round(pontos[anos]).toLocaleString('pt-BR')}</strong> em {anos} anos. Sem limite, a curva sobe cada vez mais rápido.
      </p>
    </div>
  )
}
