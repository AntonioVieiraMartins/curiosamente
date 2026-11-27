import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Figuras semelhantes: razão k nos lados, k² na área, ângulos iguais
export default function AmpliarFigura() {
  const [k, setK] = useState(2)
  const w = 3
  const h = 2
  const u = 18
  const fmt = (n: number) => n.toString().replace('.', ',')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ampliar ou reduzir</p>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" role="img" aria-label={`Retângulo original de 3 por 2 e cópia com razão ${k}`}>
        <rect x={15} y={110 - h * u} width={w * u} height={h * u} fill="var(--color-azul)" opacity={0.7} />
        <rect x={100} y={140 - h * k * u} width={w * k * u} height={h * k * u} fill="var(--color-coral)" opacity={0.6} />
        <text x={15} y={14} fontSize="11" fill="var(--color-suave)">Original 3 × 2</text>
        <text x={100} y={14} fontSize="11" fill="var(--color-suave)">Cópia {fmt(w * k)} × {fmt(h * k)}</text>
      </svg>
      <Deslizante rotulo="Razão de semelhança k" valor={k} min={0.5} max={3} passo={0.5} aoMudar={setK} />
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li>Lados: viram <strong>{fmt(k)} vezes</strong> maiores.</li>
        <li>Perímetro: de 10 para <strong>{fmt(10 * k)}</strong> (também × {fmt(k)}).</li>
        <li>Área: de 6 para <strong>{fmt(6 * k * k)}</strong> (× {fmt(k * k)}, que é k²).</li>
        <li>Ângulos: continuam todos de <strong>90°</strong>.</li>
      </ul>
    </div>
  )
}
