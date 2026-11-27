import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Ordem de grandeza (valores aproximados): carro 0,17 kg de CO₂ por km, ônibus 0,07 por passageiro e km,
// uma refeição com carne bovina cerca de 7 kg de CO₂ equivalente.
export default function PegadaDoDia() {
  const [carro, setCarro] = useState(20)
  const [onibus, setOnibus] = useState(0)
  const [carne, setCarne] = useState(7)
  const transporte = carro * 0.17 + onibus * 0.07
  const comida = (carne * 7) / 7
  const total = transporte + comida
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pegada de carbono do dia (ordem de grandeza)</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Km de carro por dia" valor={carro} min={0} max={80} passo={5} aoMudar={setCarro} />
        <Deslizante rotulo="Km de ônibus por dia" valor={onibus} min={0} max={80} passo={5} aoMudar={setOnibus} />
        <Deslizante rotulo="Refeições com carne bovina por semana" valor={carne} min={0} max={14} passo={1} aoMudar={setCarne} />
      </div>
      <div className="mt-3 space-y-2">
        {[
          { rot: 'Transporte', v: transporte, c: 'var(--color-azul)' },
          { rot: 'Alimentação (carne)', v: comida, c: 'var(--color-coral)' },
        ].map((b) => (
          <div key={b.rot}>
            <p className="text-[13px] text-suave">{b.rot}: <strong className="text-texto">{b.v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} kg de CO₂/dia</strong></p>
            <div className="h-5 rounded-full bg-fundo"><div className="h-full rounded-full" style={{ width: `${Math.min(100, (b.v / 20) * 100)}%`, background: b.c }} /></div>
          </div>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Total destas duas partes: <strong>{total.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} kg de CO₂ equivalente por dia</strong>. Trocar o carro pelo ônibus ou pela bicicleta, e comer menos carne bovina, costumam ser os cortes que mais pesam. Os valores são só ordens de grandeza.
      </p>
    </div>
  )
}
