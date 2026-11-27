import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Rampa de 30° com atrito: parte da energia potencial vira calor, e o resto vira energia cinética
export default function RampaEPerdaDeEnergia() {
  const [h, setH] = useState(5)
  const [mu, setMu] = useState(0.2)
  const m = 10
  const g = 9.8
  const ang = (30 * Math.PI) / 180
  const L = h / Math.sin(ang)
  const Ep = m * g * h
  const calor = Math.min(mu * m * g * Math.cos(ang) * L, Ep)
  const Ec = Ep - calor
  const v = Math.sqrt((2 * Ec) / m)
  const total = Ep || 1
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Rampa de 30° com atrito (bloco de 10 kg)</p>
      <svg viewBox="0 0 290 90" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Barra de energia dividida em energia cinética e calor">
        <rect x={20} y={20} width={250} height={22} rx={4} fill="var(--color-borda)" />
        <rect x={20} y={20} width={(Ec / total) * 250} height={22} rx={4} fill="var(--color-coral)" />
        <rect x={20 + (Ec / total) * 250} y={20} width={(calor / total) * 250} height={22} rx={4} fill="var(--color-amarelo)" />
        <text x={20} y={58} fontSize="8" fill="var(--color-suave)">vermelho: energia cinética no fim · amarelo: virou calor</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Altura da rampa: ${h} m`} valor={h} min={1} max={10} passo={1} cor="azul" aoMudar={setH} />
        <Controle rotulo={`Atrito μ: ${br(mu, 2)}`} valor={mu} min={0} max={0.5} passo={0.05} cor="coral" aoMudar={setMu} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Energia de partida: {br(Ep, 0)} J. O atrito transforma <strong>{br(calor, 0)} J</strong> em calor ao longo dos {br(L, 1)} m de rampa. Sobram <strong>{br(Ec, 0)} J</strong> de energia cinética: v = {br(v, 1)} m/s. A energia total (cinética + calor) continua igual à inicial.
      </p>
    </div>
  )
}
