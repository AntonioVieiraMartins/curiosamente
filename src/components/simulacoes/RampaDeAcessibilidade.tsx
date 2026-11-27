import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Rampa: altura e distância no chão dão o ângulo, a inclinação em % e o comprimento
export default function RampaDeAcessibilidade() {
  const [h, setH] = useState(0.6)
  const [d, setD] = useState(6)
  const graus = (Math.atan(h / d) * 180) / Math.PI
  const incl = (h / d) * 100
  const comp = Math.hypot(h, d)
  const ok = incl <= 8.33
  const esc = Math.min(250 / d, 100 / h)
  const x0 = 20
  const chao = 135

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Rampa: ângulo, inclinação e comprimento</p>
      <svg viewBox="0 0 300 160" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Rampa com ${br(h, 2)} metros de altura e ${d} metros de distância`}>
        <polygon points={`${x0},${chao} ${x0 + d * esc},${chao} ${x0 + d * esc},${chao - h * esc}`} fill={ok ? 'var(--color-verde)' : 'var(--color-coral)'} fillOpacity="0.2" stroke={ok ? 'var(--color-verde)' : 'var(--color-coral)'} strokeWidth="2" />
        <text x={x0 + d * esc + 4} y={chao - (h * esc) / 2} fontSize="9" fill="var(--color-suave)">{br(h, 2)} m</text>
        <text x={x0 + (d * esc) / 2} y={chao + 13} textAnchor="middle" fontSize="9" fill="var(--color-suave)">{d} m</text>
        <text x={x0 + 34} y={chao - 4} fontSize="10" fill="var(--color-texto)" fontWeight="600">{br(graus, 1)}°</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Altura a vencer (m)" valor={h} min={0.1} max={2} passo={0.05} aoMudar={setH} />
        <Deslizante rotulo="Distância no chão (m)" valor={d} min={1} max={30} passo={0.5} aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ângulo: <strong>{br(graus, 1)}°</strong>. Inclinação (tangente): <strong>{br(incl, 1)}%</strong>. Comprimento da rampa: <strong>{br(comp, 2)} m</strong>.{' '}
        {ok ? 'Dentro do limite usual de 8,33% para rampas de acessibilidade.' : 'Acima de 8,33%: íngreme demais para uma rampa de acessibilidade comum.'}
      </p>
    </div>
  )
}
