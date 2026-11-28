import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Retroalimentação negativa ilustrativa: a hipófise solta TSH quando o T4 está baixo, e a tireoide só faz T4 se tiver iodo.
function equilibrio(iodo: number) {
  let t4 = 1
  let tsh = 1
  for (let k = 0; k < 400; k++) {
    tsh = Math.max(0.05, Math.min(20, tsh + 0.05 * (1 - t4) * 4))
    const producao = Math.min(tsh, 4) * (iodo / 100)
    t4 = t4 + 0.05 * (producao - t4)
  }
  return { t4, tsh }
}

export default function TermostatoDaTireoide() {
  const [iodo, setIodo] = useState(100)
  const { t4, tsh } = equilibrio(iodo)
  const barra = (v: number, max: number) => `${Math.min(100, (v / max) * 100)}%`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O termostato da tireoide</p>
      <Deslizante rotulo="Iodo na alimentação (% do necessário)" valor={iodo} min={10} max={100} passo={10} aoMudar={setIodo} />
      <div className="mt-3 space-y-2">
        <div>
          <p className="text-sm font-semibold">TSH (o pedido da hipófise): {tsh.toFixed(1)}× o normal</p>
          <div className="h-4 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: barra(tsh, 10), background: 'var(--color-coral)' }} /></div>
        </div>
        <div>
          <p className="text-sm font-semibold">Hormônio da tireoide (T4): {(t4 * 100).toFixed(0)}% do normal</p>
          <div className="h-4 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: barra(t4, 1.2), background: 'var(--color-azul)' }} /></div>
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {tsh < 1.2
          ? 'Com iodo suficiente, a tireoide produz o hormônio, e a hipófise pede só o normal. Quando o T4 sobe, o pedido diminui: é a retroalimentação negativa.'
          : <>Com pouco iodo, a tireoide tem dificuldade de fazer hormônio. A hipófise percebe e <strong>aumenta o pedido</strong> (TSH). {t4 > 0.95 ? 'Com muito esforço, a glândula ainda consegue o normal,' : 'Mesmo assim falta hormônio, e'} o estímulo constante faz a tireoide crescer: é o <strong>bócio</strong>. Por isso o sal de cozinha no Brasil recebe iodo.</>}{' '}
        Modelo ilustrativo.
      </p>
    </div>
  )
}
