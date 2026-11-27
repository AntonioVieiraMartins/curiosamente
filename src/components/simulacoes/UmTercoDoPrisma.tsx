import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// A pirâmide cabe 3 vezes no prisma de mesma base e mesma altura: volume = (base × altura) ÷ 3
export default function UmTercoDoPrisma() {
  const [lado, setLado] = useState(6)
  const [alt, setAlt] = useState(8)
  const base = lado * lado
  const vPrisma = base * alt
  const vPiramide = vPrisma / 3
  const esc = 120 / Math.max(lado, alt, 6)
  const w = lado * esc
  const h = alt * esc

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Prisma e pirâmide de mesma base e altura</p>
      <svg viewBox="0 0 300 160" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Vista lateral de um prisma e de uma pirâmide com a mesma base e a mesma altura">
        <rect x={40} y={145 - h} width={w} height={h} fill="var(--color-azul)" fillOpacity="0.2" stroke="var(--color-azul)" strokeWidth="2" />
        <polygon points={`${180},145 ${180 + w},145 ${180 + w / 2},${145 - h}`} fill="var(--color-coral)" fillOpacity="0.25" stroke="var(--color-coral)" strokeWidth="2" />
        <text x={40 + w / 2} y={155} textAnchor="middle" fontSize="9" fill="var(--color-suave)">prisma</text>
        <text x={180 + w / 2} y={155} textAnchor="middle" fontSize="9" fill="var(--color-suave)">pirâmide</text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Lado da base quadrada (cm)" valor={lado} min={2} max={12} aoMudar={setLado} />
        <Deslizante rotulo="Altura (cm)" valor={alt} min={2} max={12} aoMudar={setAlt} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Prisma: {lado}² × {alt} = <strong>{br(vPrisma, 0)} cm³</strong>. Pirâmide: um terço disso = <strong>{br(vPiramide, 1)} cm³</strong>. Encher o prisma exige exatamente 3 pirâmides.
      </p>
    </div>
  )
}
