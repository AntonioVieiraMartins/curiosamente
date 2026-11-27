import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl } from './financas'

// Dois aumentos a partir de R$ 1.000: somar um valor fixo (PA) ou multiplicar por uma taxa (PG)
export default function SalarioPAouPG() {
  const [d, setD] = useState(100)
  const [g, setG] = useState(5)
  const [mes, setMes] = useState(24)
  const pa = (t: number) => 1000 + d * t
  const pg = (t: number) => 1000 * Math.pow(1 + g / 100, t)
  let cruz: number | null = null
  for (let t = 1; t <= 200; t++) {
    if (pg(t) > pa(t)) {
      cruz = t
      break
    }
  }
  const topo = Math.max(pa(36), pg(36), 2000)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Somar um valor fixo ou multiplicar por uma taxa?</p>
      <Grafico aria="Reta da PA e curva da PG a partir de mil reais" xmin={0} xmax={36} ymin={0} ymax={Math.ceil(topo / 1000) * 1000} passoX={6} passoY={Math.ceil(topo / 4000) * 1000} curvas={[{ f: pa, cor: 'var(--color-azul)' }, { f: pg, cor: 'var(--color-coral)' }]}>
        {({ X, Y }) => (
          <>
            <circle cx={X(mes)} cy={Y(pa(mes))} r="4" fill="var(--color-azul)" />
            <circle cx={X(mes)} cy={Y(pg(mes))} r="4" fill="var(--color-coral)" />
          </>
        )}
      </Grafico>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Azul: soma por mês (R$)" valor={d} min={0} max={300} passo={10} aoMudar={setD} />
        <Deslizante rotulo="Coral: cresce por mês (%)" valor={g} min={0} max={10} passo={0.5} aoMudar={setG} />
        <Deslizante rotulo="Mês" valor={mes} min={0} max={36} aoMudar={setMes} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        No mês {mes}: azul (PA) = <strong>{brl(pa(mes))}</strong> e coral (PG) = <strong>{brl(pg(mes))}</strong>.{' '}
        {cruz === null ? 'A curva coral não passa da reta azul nesse intervalo.' : `A curva coral passa da reta azul a partir do mês ${cruz}.`}
      </p>
    </div>
  )
}
