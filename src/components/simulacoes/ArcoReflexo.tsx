import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Velocidade média de 60 m/s em fibras mielinizadas. O caminho pelo cérebro é mais longo (+1,6 m) e tem muitas sinapses (~100 ms de processamento, ilustrativo).
const V = 60
export default function ArcoReflexo() {
  const [L, setL] = useState(1)
  const reflexo = (L / V) * 1000 + 2
  const cerebro = ((L + 1.6) / V) * 1000 + 100
  const max = 150
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Reflexo ou pensando? A corrida dos sinais</p>
      <div className="mt-3 space-y-2">
        <div>
          <p className="text-sm font-semibold">Reflexo (passa só pela medula): {reflexo.toFixed(0)} ms</p>
          <div className="h-5 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${(reflexo / max) * 100}%`, background: 'var(--color-verde)' }} /></div>
        </div>
        <div>
          <p className="text-sm font-semibold">Decisão pelo cérebro: {cerebro.toFixed(0)} ms</p>
          <div className="h-5 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${Math.min(100, (cerebro / max) * 100)}%`, background: 'var(--color-coral)' }} /></div>
        </div>
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Comprimento do caminho dos nervos (m)" valor={L} min={0.5} max={1.5} passo={0.1} aoMudar={setL} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ao tocar numa chapa quente, o reflexo tira a mão em cerca de <strong>{reflexo.toFixed(0)} ms</strong>, antes de o cérebro "saber". Passando pelo cérebro, levaria cerca de <strong>{cerebro.toFixed(0)} ms</strong>. A diferença é o tempo de ir e voltar mais as muitas sinapses. Valores ilustrativos.
      </p>
    </div>
  )
}
