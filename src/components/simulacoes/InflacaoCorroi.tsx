import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import Grafico from './geo/Grafico'
import { brl, passoBonito } from './financas'

// Inflação: o preço sobe como uma PG e o poder de compra do mesmo dinheiro cai na mesma proporção
export default function InflacaoCorroi() {
  const [infla, setInfla] = useState(6)
  const [anos, setAnos] = useState(15)
  const f = 1 + infla / 100
  const preco = (t: number) => 100 * Math.pow(f, t)
  const poder = (t: number) => 100 / Math.pow(f, t)
  const passo = passoBonito(preco(anos))
  const topo = Math.ceil(preco(anos) / passo) * passo

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A inflação corrói o dinheiro parado</p>
      <Grafico aria="Preço de uma cesta que custava 100 reais (sobe) e poder de compra de 100 reais (cai)" xmin={0} xmax={anos} ymin={0} ymax={topo} passoX={Math.max(Math.round(anos / 5), 1)} passoY={passo} curvas={[{ f: preco, cor: 'var(--color-coral)' }, { f: poder, cor: 'var(--color-azul)' }]} />
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Inflação (% ao ano)" valor={infla} min={1} max={15} aoMudar={setInfla} />
        <Deslizante rotulo="Anos" valor={anos} min={1} max={30} aoMudar={setAnos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Uma cesta de R$ 100 hoje custará <strong className="text-coral">{brl(preco(anos))}</strong> em {anos} anos. E os R$ 100 guardados debaixo do colchão só comprarão o equivalente a <strong className="text-azul">{brl(poder(anos))}</strong> de hoje.
      </p>
    </div>
  )
}
