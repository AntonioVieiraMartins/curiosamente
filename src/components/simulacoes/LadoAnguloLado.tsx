import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Caso LAL: dois lados e o ângulo entre eles decidem o terceiro lado
export default function LadoAnguloLado() {
  const [b, setB] = useState(6)
  const [c, setC] = useState(8)
  const [grau, setGrau] = useState(60)
  const rad = (grau * Math.PI) / 180
  const k = 20
  const pa = { x: 30, y: 125 }
  const pb = { x: 30 + c * k, y: 125 }
  const pc = { x: 30 + b * k * Math.cos(rad), y: 125 - b * k * Math.sin(rad) }
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Lado, ângulo, lado (caso LAL)</p>
      <svg viewBox="0 0 320 140" className="mt-3 w-full" role="img" aria-label="Triângulo com dois lados e o ângulo entre eles">
        <polygon points={`${pa.x},${pa.y} ${pb.x},${pb.y} ${pc.x},${pc.y}`} fill="var(--color-azul)" opacity="0.25" stroke="var(--color-texto)" strokeWidth={2} />
        <path d={`M ${pa.x + 24} ${pa.y} A 24 24 0 0 0 ${pa.x + 24 * Math.cos(rad)} ${pa.y - 24 * Math.sin(rad)}`} fill="none" stroke="var(--color-coral)" strokeWidth={2.5} />
        <text x={pa.x + 30} y={pa.y - 8} fontSize="12" fill="var(--color-texto)">{grau}°</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Lado b" valor={b} min={2} max={10} passo={1} aoMudar={setB} />
        <Deslizante rotulo="Lado c" valor={c} min={2} max={14} passo={1} aoMudar={setC} />
        <Deslizante rotulo="Ângulo entre eles" valor={grau} min={20} max={160} passo={5} aoMudar={setGrau} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com lados {b} e {c} e ângulo de {grau}° entre eles, o terceiro lado sai <strong>{a.toFixed(2).replace('.', ',')}</strong>. Quem repetir esses três dados desenha um triângulo <strong>igual</strong> a este.
      </p>
    </div>
  )
}
