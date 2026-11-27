import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl, parcelaPrice, passoBonito } from './financas'

// Saldo devedor: no SAC cai em linha reta; no Price cai devagar no começo (quase tudo vai para juros)
export default function SaldoDevedorNoTempo() {
  const [valor, setValor] = useState(100000)
  const [taxa, setTaxa] = useState(1.5)
  const [n, setN] = useState(120)
  const [mes, setMes] = useState(60)
  const i = taxa / 100
  const p = parcelaPrice(valor, i, n)
  const price = (t: number) => Math.max(valor * Math.pow(1 + i, t) - (p * (Math.pow(1 + i, t) - 1)) / i, 0)
  const sac = (t: number) => valor * (1 - t / n)
  const passo = passoBonito(valor)
  const topo = Math.ceil(valor / passo) * passo
  const m = Math.min(mes, n)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto ainda falta pagar</p>
      <Grafico aria="Saldo devedor ao longo do tempo: reta do SAC e curva do Price" xmin={0} xmax={n} ymin={0} ymax={topo} passoX={Math.max(Math.round(n / 6), 1)} passoY={passo} curvas={[{ f: price, cor: 'var(--color-azul)' }, { f: sac, cor: 'var(--color-coral)' }]}>
        {({ X, Y }) => (
          <>
            <circle cx={X(m)} cy={Y(price(m))} r="4" fill="var(--color-azul)" />
            <circle cx={X(m)} cy={Y(sac(m))} r="4" fill="var(--color-coral)" />
          </>
        )}
      </Grafico>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Valor (R$)" valor={valor} min={20000} max={500000} passo={10000} aoMudar={setValor} />
        <Deslizante rotulo="Juros (% ao mês)" valor={taxa} min={0.5} max={2.5} passo={0.1} aoMudar={setTaxa} />
        <Deslizante rotulo="Prazo (meses)" valor={n} min={24} max={240} passo={12} aoMudar={setN} />
        <Deslizante rotulo="Olhar o mês" valor={m} min={0} max={n} aoMudar={setMes} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        No mês {m}, ainda falta pagar: <span className="font-semibold text-azul">Price {brl(price(m))}</span> e <span className="font-semibold text-coral">SAC {brl(sac(m))}</span>. {m > 0 && price(m) > sac(m) ? 'O Price demora mais para reduzir a dívida: no começo a parcela vai quase toda para os juros.' : ''}
      </p>
    </div>
  )
}
