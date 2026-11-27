import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

const mdc = (a: number, b: number): number => (b === 0 ? a : mdc(b, a % b))

// Graus e radianos: o radiano é o ângulo cujo arco tem o mesmo comprimento do raio
export default function GrausERadianos() {
  const [graus, setGraus] = useState(90)
  const rad = (graus * Math.PI) / 180
  const g = mdc(graus, 180) || 180
  const frac = graus === 0 ? '0' : `${graus / g === 1 ? '' : graus / g}π${180 / g === 1 ? '' : `/${180 / g}`}`
  const cx = 105
  const cy = 100
  const R = 75
  const x1 = cx + R * Math.cos(rad)
  const y1 = cy - R * Math.sin(rad)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Graus e radianos</p>
      <svg viewBox="0 0 210 200" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Ângulo de ${graus} graus, que vale ${br(rad, 2)} radianos`}>
        <line x1={10} y1={cy} x2={200} y2={cy} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--color-texto)" strokeOpacity="0.5" />
        {graus > 0 && (
          <path d={`M${cx + R},${cy} A${R},${R} 0 ${graus > 180 ? 1 : 0} 0 ${x1},${y1}`} fill="none" stroke="var(--color-coral)" strokeWidth="4" />
        )}
        <line x1={cx} y1={cy} x2={x1} y2={y1} stroke="var(--color-texto)" strokeWidth="1.5" />
        <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke="var(--color-azul)" strokeWidth="3" />
        <text x={cx + R / 2} y={cy + 14} textAnchor="middle" fontSize="9" fill="var(--color-azul-texto)" fontWeight="600">raio</text>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Ângulo (graus)" valor={graus} min={0} max={360} passo={15} aoMudar={setGraus} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {graus}° = <strong>{frac} rad</strong> ≈ {br(rad, 3)} rad. O arco vermelho mede {br(rad, 3)} raios. Um radiano (arco igual ao raio) vale cerca de 57,3°.
      </p>
    </div>
  )
}
