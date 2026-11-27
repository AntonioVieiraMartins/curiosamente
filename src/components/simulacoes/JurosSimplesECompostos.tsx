import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl, passoBonito } from './financas'

// Juros simples (reta, uma PA) contra juros compostos (curva, uma PG)
export default function JurosSimplesECompostos() {
  const [c, setC] = useState(1000)
  const [taxa, setTaxa] = useState(5)
  const [n, setN] = useState(24)
  const i = taxa / 100
  const simples = (t: number) => c * (1 + i * t)
  const composto = (t: number) => c * Math.pow(1 + i, t)
  const maximo = Math.max(simples(n), composto(n))
  const passo = passoBonito(maximo)
  const topo = Math.ceil(maximo / passo) * passo

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Juros simples × juros compostos</p>
      <Grafico aria="Reta dos juros simples e curva dos juros compostos ao longo dos meses" xmin={0} xmax={n} ymin={0} ymax={topo} passoX={Math.max(Math.round(n / 6), 1)} passoY={passo} curvas={[{ f: simples, cor: 'var(--color-azul)' }, { f: composto, cor: 'var(--color-coral)' }]} />
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Capital (R$)" valor={c} min={100} max={10000} passo={100} aoMudar={setC} />
        <Deslizante rotulo="Taxa (% ao mês)" valor={taxa} min={1} max={15} aoMudar={setTaxa} />
        <Deslizante rotulo="Tempo (meses)" valor={n} min={6} max={60} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Em {n} meses, <span className="font-semibold text-azul">simples</span>: {brl(simples(n))} (ganho de {brl(simples(n) - c)}). <span className="font-semibold text-coral">Composto</span>: {brl(composto(n))} (ganho de {brl(composto(n) - c)}). Diferença: <strong>{brl(composto(n) - simples(n))}</strong>.
      </p>
    </div>
  )
}
