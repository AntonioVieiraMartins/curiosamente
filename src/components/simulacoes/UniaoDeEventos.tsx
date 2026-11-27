import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Regra da união: P(A ou B) = P(A) + P(B) − P(A e B). Dois círculos que se sobrepõem num universo de 100 casos.
export default function UniaoDeEventos() {
  const [a, setA] = useState(50)
  const [b, setB] = useState(40)
  const [inter, setInter] = useState(20)
  const i = Math.min(inter, a, b)
  const uniao = a + b - i
  // distância entre centros: quanto maior a interseção, mais perto
  const ra = 18 + (a / 100) * 28
  const rb = 18 + (b / 100) * 28
  const fracao = i / Math.max(Math.min(a, b), 1)
  const d = (ra + rb) * (1.05 - fracao * 1.0)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Evento A ou evento B</p>
      <svg viewBox="0 0 300 130" className="mt-3 w-full max-w-sm mx-auto rounded-2xl bg-fundo" role="img" aria-label={`P(A) ${a}%, P(B) ${b}%, interseção ${i}%`}>
        <circle cx={150 - d / 2} cy={65} r={ra} fill="var(--color-azul)" fillOpacity={0.35} stroke="var(--color-azul)" />
        <circle cx={150 + d / 2} cy={65} r={rb} fill="var(--color-coral)" fillOpacity={0.35} stroke="var(--color-coral)" />
        <text x={150 - d / 2 - ra * 0.55} y={69} fontSize={12} fontWeight={700}>A</text>
        <text x={150 + d / 2 + rb * 0.4} y={69} fontSize={12} fontWeight={700}>B</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="P(A) em %" valor={a} min={5} max={90} aoMudar={setA} />
        <Deslizante rotulo="P(B) em %" valor={b} min={5} max={90} aoMudar={setB} />
        <Deslizante rotulo="P(A e B) em %" valor={i} min={0} max={Math.min(a, b)} aoMudar={setInter} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        P(A ou B) = {a}% + {b}% − {i}% = <strong>{uniao}%</strong>. Se somasse sem descontar, a parte em comum seria contada duas vezes.
        {i === 0 ? ' Sem interseção, os eventos são mutuamente exclusivos.' : ''}
      </p>
    </div>
  )
}
