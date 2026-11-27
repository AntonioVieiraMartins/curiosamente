import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Caso LLL: três lados escolhidos decidem o triângulo (ou não deixam fechar)
export default function TresPalitos() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(6)
  const [c, setC] = useState(7)
  const fecha = a + b > c && a + c > b && b + c > a
  // lado c na base; ponto C pela lei dos cossenos
  const cosA = (b * b + c * c - a * a) / (2 * b * c)
  const k = 16
  const pa = { x: 30, y: 120 }
  const pb = { x: 30 + c * k, y: 120 }
  const ang = Math.acos(Math.max(-1, Math.min(1, cosA)))
  const pc = { x: 30 + b * k * Math.cos(ang), y: 120 - b * k * Math.sin(ang) }
  const grau = (cos: number) => Math.round((Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI)
  const angA = grau(cosA)
  const angB = grau((a * a + c * c - b * b) / (2 * a * c))
  const angC = 180 - angA - angB
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Três palitos (caso LLL)</p>
      <svg viewBox="0 0 320 140" className="mt-3 w-full" role="img" aria-label="Triângulo montado com três palitos">
        {fecha ? (
          <polygon points={`${pa.x},${pa.y} ${pb.x},${pb.y} ${pc.x},${pc.y}`} fill="var(--color-verde)" opacity="0.3" stroke="var(--color-texto)" strokeWidth={2} />
        ) : (
          <g stroke="var(--color-coral)" strokeWidth={4} strokeLinecap="round">
            <line x1={20} y1={30} x2={20 + a * k} y2={30} />
            <line x1={20} y1={70} x2={20 + b * k} y2={70} />
            <line x1={20} y1={110} x2={20 + c * k} y2={110} />
          </g>
        )}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Palito a" valor={a} min={1} max={12} passo={1} aoMudar={setA} />
        <Deslizante rotulo="Palito b" valor={b} min={1} max={12} passo={1} aoMudar={setB} />
        <Deslizante rotulo="Palito c" valor={c} min={1} max={12} passo={1} aoMudar={setC} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {fecha
          ? <>Com lados {a}, {b} e {c}, só existe <strong>um</strong> triângulo (sem contar giros e espelhos). Os ângulos ficam decididos: cerca de {angB}°, {angC}° e {angA}°.</>
          : <>Com lados {a}, {b} e {c}, o triângulo <strong>não fecha</strong>: o maior palito precisa ser menor que a soma dos outros dois.</>}
      </p>
    </div>
  )
}
