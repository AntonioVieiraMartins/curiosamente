import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { br } from './formatoFisica'

// Os três ângulos que valem a pena decorar (30°, 45° e 60°) e o triângulo de onde vêm
const DADOS = {
  30: { opo: '1', adj: '√3', hip: '2', sen: '1/2', cos: '√3/2', tan: '√3/3', origem: 'metade de um triângulo equilátero de lado 2 (cortado pela altura)' },
  45: { opo: '1', adj: '1', hip: '√2', sen: '√2/2', cos: '√2/2', tan: '1', origem: 'metade de um quadrado de lado 1 (cortado pela diagonal)' },
  60: { opo: '√3', adj: '1', hip: '2', sen: '√3/2', cos: '1/2', tan: '√3', origem: 'metade de um triângulo equilátero de lado 2 (cortado pela altura)' },
} as const

export default function AngulosNotaveis() {
  const [g, setG] = useState<30 | 45 | 60>(30)
  const d = DADOS[g]
  const a = (g * Math.PI) / 180
  const H = 140
  const ax = 30
  const ay = 150
  const cx = ax + H * Math.cos(a)
  const by = ay - H * Math.sin(a)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Os ângulos notáveis</p>
      <div className="mt-3 flex gap-2">
        {([30, 45, 60] as const).map((k) => (
          <button key={k} type="button" onClick={() => setG(k)} aria-pressed={g === k} className={`min-h-11 flex-1 rounded-full border px-4 text-sm font-semibold ${g === k ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>
            {k}°
          </button>
        ))}
      </div>
      <svg viewBox="0 0 220 170" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Triângulo retângulo com ângulo de ${g} graus`}>
        <polygon points={`${ax},${ay} ${cx},${ay} ${cx},${by}`} fill="var(--color-azul)" fillOpacity="0.12" stroke="var(--color-texto)" strokeWidth="1.5" />
        <text x={(ax + cx) / 2} y={ay + 14} textAnchor="middle" fontSize="11" fill="var(--color-azul-texto)" fontWeight="600">{d.adj}</text>
        <text x={cx + 5} y={(ay + by) / 2} fontSize="11" fill="var(--color-verde)" fontWeight="600">{d.opo}</text>
        <text x={(ax + cx) / 2 - 8} y={(ay + by) / 2 - 6} textAnchor="end" fontSize="11" fill="var(--color-texto)" fontWeight="600">{d.hip}</text>
        <text x={ax + 30} y={ay - 5} fontSize="10" fill="var(--color-coral)" fontWeight="600">{g}°</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Origem: {d.origem}.<br />
        sen {g}° = <strong>{d.sen}</strong> ≈ {br(Math.sin(a), 3)} · cos {g}° = <strong>{d.cos}</strong> ≈ {br(Math.cos(a), 3)} · tan {g}° = <strong>{d.tan}</strong> ≈ {br(Math.tan(a), 3)}
      </p>
    </div>
  )
}
