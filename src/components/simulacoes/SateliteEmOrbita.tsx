import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Órbita circular: v = √(GM ÷ r) e período T = 2π·r ÷ v. Quanto mais alto, mais lento e mais longo o ano.
const GM = 398600 // km³/s²
const R = 6371 // km

export default function SateliteEmOrbita() {
  const [h, setH] = useState(400)
  const r = R + h
  const v = Math.sqrt(GM / r)
  const T = (2 * Math.PI * r) / v // s
  const horas = T / 3600
  const k = 40 / R
  const rp = Math.min(r * k, 90)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Satélite em órbita circular</p>
      <svg viewBox="0 0 290 190" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Satélite orbitando a Terra">
        <circle cx={145} cy={95} r={40} fill="var(--color-azul)" fillOpacity="0.3" stroke="var(--color-azul)" />
        <circle cx={145} cy={95} r={rp} fill="none" stroke="var(--color-texto)" strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx={145 + rp} cy={95} r={4} fill="var(--color-coral)" />
      </svg>
      <div className="mt-3">
        <Controle rotulo={`Altitude: ${h.toLocaleString('pt-BR')} km`} valor={h} min={200} max={36000} passo={200} cor="coral" aoMudar={setH} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A {h.toLocaleString('pt-BR')} km de altura: velocidade ≈ <strong>{br(v, 2)} km/s</strong> ({br(v * 3600, 0)} km/h) e uma volta a cada <strong>{horas < 3 ? `${br(horas * 60, 0)} minutos` : `${br(horas, 1)} horas`}</strong>. Para uma volta de 24 horas (satélite "parado" no céu), a altitude é cerca de 35.800 km. A ISS fica a cerca de 400 km e dá uma volta em aproximadamente 92 minutos.
      </p>
    </div>
  )
}
