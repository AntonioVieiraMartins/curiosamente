import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Triângulo retângulo com a hipotenusa fixa: ao mexer no ângulo, seno, cosseno e tangente mudam
export default function RazoesDoTriangulo() {
  const [graus, setGraus] = useState(35)
  const a = (graus * Math.PI) / 180
  const H = 150
  const ax = 28
  const ay = 160
  const cx = ax + H * Math.cos(a)
  const by = ay - H * Math.sin(a)
  const sen = Math.sin(a)
  const cos = Math.cos(a)
  const tan = Math.tan(a)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">As razões do triângulo retângulo</p>
      <svg viewBox="0 0 220 185" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Triângulo retângulo com ângulo de ${graus} graus`}>
        <polygon points={`${ax},${ay} ${cx},${ay} ${cx},${by}`} fill="var(--color-azul)" fillOpacity="0.12" stroke="var(--color-texto)" strokeWidth="1.5" />
        <polyline points={`${cx - 9},${ay} ${cx - 9},${ay - 9} ${cx},${ay - 9}`} fill="none" stroke="var(--color-texto)" strokeWidth="1" />
        <path d={`M${ax + 26},${ay} A26,26 0 0 0 ${ax + 26 * Math.cos(a)},${ay - 26 * Math.sin(a)}`} fill="none" stroke="var(--color-coral)" strokeWidth="2" />
        <text x={ax + 32} y={ay - 5} fontSize="10" fill="var(--color-coral)" fontWeight="600">{graus}°</text>
        <text x={(ax + cx) / 2} y={ay + 14} textAnchor="middle" fontSize="9" fill="var(--color-azul-texto)" fontWeight="600">adjacente</text>
        <text x={cx + 4} y={(ay + by) / 2} fontSize="9" fill="var(--color-verde)" fontWeight="600">oposto</text>
        <text x={(ax + cx) / 2 - 6} y={(ay + by) / 2 - 6} textAnchor="end" fontSize="9" fill="var(--color-texto)" fontWeight="600">hipotenusa</text>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Ângulo" valor={graus} min={5} max={85} aoMudar={setGraus} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[15px]">
        <p className="rounded-2xl bg-fundo p-3">seno<br /><strong>{br(sen, 3)}</strong><br /><span className="text-xs text-suave">oposto ÷ hipotenusa</span></p>
        <p className="rounded-2xl bg-fundo p-3">cosseno<br /><strong>{br(cos, 3)}</strong><br /><span className="text-xs text-suave">adjacente ÷ hipotenusa</span></p>
        <p className="rounded-2xl bg-fundo p-3">tangente<br /><strong>{br(tan, 3)}</strong><br /><span className="text-xs text-suave">oposto ÷ adjacente</span></p>
      </div>
    </div>
  )
}
