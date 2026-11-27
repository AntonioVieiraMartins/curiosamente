import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Débito cardíaco = batimentos por minuto × volume ejetado por batimento
export default function DebitoDoCoracao() {
  const [bpm, setBpm] = useState(70)
  const [vol, setVol] = useState(70)
  const litrosMin = (bpm * vol) / 1000
  const porDia = bpm * 60 * 24
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto sangue o coração bombeia?</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Batimentos por minuto" valor={bpm} min={40} max={200} passo={10} aoMudar={setBpm} />
        <Deslizante rotulo="mL por batimento" valor={vol} min={40} max={120} passo={10} aoMudar={setVol} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O coração bombeia <strong>{litrosMin.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} litros por minuto</strong>. Um adulto tem uns 5 litros de sangue, então todo o sangue passa pelo coração a cada {(5 / litrosMin).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} min, mais ou menos. Em um dia, são cerca de <strong>{porDia.toLocaleString('pt-BR')}</strong> batimentos. No exercício, tanto os batimentos quanto o volume sobem (valores ilustrativos).
      </p>
    </div>
  )
}
