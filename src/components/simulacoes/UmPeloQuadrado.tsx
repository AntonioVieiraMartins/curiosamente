import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// sen² + cos² = 1: as duas fatias do quadrado sempre completam a barra inteira
export default function UmPeloQuadrado() {
  const [graus, setGraus] = useState(30)
  const a = (graus * Math.PI) / 180
  const s2 = Math.sin(a) ** 2
  const c2 = Math.cos(a) ** 2
  const L = 260

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">sen² + cos² = 1</p>
      <svg viewBox="0 0 290 80" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Barra dividida em seno ao quadrado, ${br(s2, 2)}, e cosseno ao quadrado, ${br(c2, 2)}`}>
        <rect x={15} y={20} width={L * s2} height={36} fill="var(--color-coral)" fillOpacity="0.8" />
        <rect x={15 + L * s2} y={20} width={L * c2} height={36} fill="var(--color-azul)" fillOpacity="0.8" />
        <rect x={15} y={20} width={L} height={36} fill="none" stroke="var(--color-texto)" />
        <text x={15} y={14} fontSize="9" fill="var(--color-suave)">0</text>
        <text x={15 + L} y={14} fontSize="9" textAnchor="end" fill="var(--color-suave)">1</text>
        <text x={15 + (L * s2) / 2} y={43} fontSize="10" textAnchor="middle" fill="#fff" fontWeight="600">{s2 > 0.12 ? 'sen²' : ''}</text>
        <text x={15 + L * s2 + (L * c2) / 2} y={43} fontSize="10" textAnchor="middle" fill="#fff" fontWeight="600">{c2 > 0.12 ? 'cos²' : ''}</text>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Ângulo (graus)" valor={graus} min={0} max={90} aoMudar={setGraus} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        sen {graus}° = {br(Math.sin(a), 3)} e cos {graus}° = {br(Math.cos(a), 3)}.<br />
        Ao quadrado: {br(s2, 3)} + {br(c2, 3)} = <strong>{br(s2 + c2, 3)}</strong>. Mude o ângulo: a soma nunca sai de 1.
      </p>
    </div>
  )
}
