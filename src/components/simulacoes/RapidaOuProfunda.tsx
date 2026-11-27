import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Cerca de 150 mL de cada respiração ficam no "espaço morto" (traqueia, brônquios) e não chegam aos alvéolos
const MORTO = 150
export default function RapidaOuProfunda() {
  const [f, setF] = useState(12)
  const [vt, setVt] = useState(500)
  const total = f * vt
  const util = f * Math.max(0, vt - MORTO)
  const pct = total ? Math.round((util / total) * 100) : 0
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Respirar rápido e raso ou devagar e fundo?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Respirações por minuto" valor={f} min={6} max={40} passo={2} aoMudar={setF} />
        <Deslizante rotulo="mL de ar por respiração" valor={vt} min={200} max={1000} passo={50} aoMudar={setVt} />
      </div>
      <div className="mt-3 flex h-8 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`${pct}% do ar chega aos alvéolos`}>
        <div style={{ width: `${pct}%`, background: 'var(--color-verde)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">Verde: parte do ar que chega aos alvéolos.</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ar movimentado: <strong>{(total / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} L por minuto</strong>. Ar que chega aos alvéolos: <strong>{(util / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} L por minuto</strong> ({pct}%). Tente 30 respirações de 200 mL: o total é igual ao de 12 de 500 mL, mas bem menos ar útil.
      </p>
    </div>
  )
}
