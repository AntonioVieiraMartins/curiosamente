import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Cubo de aresta em dm: 1 dm³ = 1 litro = 1.000 cm³ e 1 m³ = 1.000 litros
const fmt = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 3 })

export default function ConversaoDeVolumes() {
  const [dm, setDm] = useState(1)
  const v = dm ** 3 // em dm³
  const s = 20 + dm * 12
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cubo: dm³, litros, cm³ e m³</p>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" role="img" aria-label={`Cubo de ${dm} decímetros de aresta`}>
        <rect x={40} y={140 - s} width={s} height={s} fill="var(--color-azul)" opacity={0.55} stroke="var(--color-azul)" />
        <polygon points={`${40},${140 - s} ${40 + s * 0.4},${140 - s - s * 0.4} ${40 + s + s * 0.4},${140 - s - s * 0.4} ${40 + s},${140 - s}`} fill="var(--color-azul)" opacity={0.3} stroke="var(--color-azul)" />
        <polygon points={`${40 + s},${140 - s} ${40 + s + s * 0.4},${140 - s - s * 0.4} ${40 + s + s * 0.4},${140 - s * 0.4} ${40 + s},140`} fill="var(--color-azul)" opacity={0.7} stroke="var(--color-azul)" />
        <text x={40 + s / 2} y={146} textAnchor="middle" fontSize="11" fill="var(--color-texto)">{dm} dm</text>
      </svg>
      <Deslizante rotulo="Aresta do cubo (dm)" valor={dm} min={1} max={10} passo={1} aoMudar={setDm} />
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li>Volume: <strong>{fmt(v)} dm³</strong></li>
        <li>Em litros: <strong>{fmt(v)} L</strong> (1 dm³ = 1 L)</li>
        <li>Em cm³: <strong>{fmt(v * 1000)} cm³</strong></li>
        <li>Em m³: <strong>{fmt(v / 1000)} m³</strong></li>
      </ul>
    </div>
  )
}
