import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl, parcelaPrice, passoBonito } from './financas'

// Parcela mês a mês: Price é uma reta horizontal; SAC começa mais alta e desce em linha reta
export default function ParcelasPriceVsSac() {
  const [valor, setValor] = useState(100000)
  const [taxa, setTaxa] = useState(1)
  const [n, setN] = useState(60)
  const i = taxa / 100
  const price = parcelaPrice(valor, i, n)
  const sac = (t: number) => valor / n + (valor - (t - 1) * (valor / n)) * i
  const passo = passoBonito(sac(1))
  const topo = Math.ceil(sac(1) / passo) * passo

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto pago por mês: Price × SAC</p>
      <Grafico aria="Parcela mensal: reta horizontal do Price e reta descendente do SAC" xmin={1} xmax={n} ymin={0} ymax={topo} passoX={Math.max(Math.round(n / 6), 1)} passoY={passo} curvas={[{ f: () => price, cor: 'var(--color-azul)' }, { f: sac, cor: 'var(--color-coral)' }]} />
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Valor (R$)" valor={valor} min={20000} max={500000} passo={10000} aoMudar={setValor} />
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={0.5} max={2.5} passo={0.1} aoMudar={setTaxa} />
        <Deslizante rotulo="Prazo (meses)" valor={n} min={12} max={240} passo={12} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <span className="font-semibold text-azul">Price:</span> {brl(price)} todo mês. <span className="font-semibold text-coral">SAC:</span> começa em {brl(sac(1))} e termina em {brl(sac(n))}.{' '}
        {sac(1) > price ? `A primeira parcela do SAC é ${brl(sac(1) - price)} maior.` : ''}
      </p>
    </div>
  )
}
