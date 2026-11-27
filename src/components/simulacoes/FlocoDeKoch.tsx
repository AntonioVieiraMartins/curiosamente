import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Floco de neve de Koch: cada lado ganha uma "ponta" a cada nível. O perímetro cresce sem parar; a área não.
type P = [number, number]

function floco(n: number): P[] {
  let pts: P[] = [[-1, 0], [1, 0], [0, Math.sqrt(3)]] // sentido anti-horário (y para cima)
  for (let k = 0; k < n; k++) {
    const novos: P[] = []
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i]
      const b = pts[(i + 1) % pts.length]
      const dx = (b[0] - a[0]) / 3
      const dy = (b[1] - a[1]) / 3
      const p1: P = [a[0] + dx, a[1] + dy]
      const p2: P = [a[0] + 2 * dx, a[1] + 2 * dy]
      // ponta para fora: gira o terço do meio 60° no sentido horário
      const c = Math.cos(-Math.PI / 3)
      const s = Math.sin(-Math.PI / 3)
      const pico: P = [p1[0] + dx * c - dy * s, p1[1] + dx * s + dy * c]
      novos.push(a, p1, pico, p2)
    }
    pts = novos
  }
  return pts
}

export default function FlocoDeKoch() {
  const [n, setN] = useState(2)
  const pts = floco(n)
  const e = 75
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(150 + x * e).toFixed(1)},${(205 - (y + 0.6) * e).toFixed(1)}`).join('') + 'Z'
  const perimetro = 6 * (4 / 3) ** n // lado inicial = 2
  const area = 1 + 0.6 * (1 - (4 / 9) ** n) // em múltiplos da área do triângulo inicial

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Floco de neve de Koch</p>
      <svg viewBox="0 0 300 220" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Floco de neve de Koch no nível ${n}`}>
        <path d={d} fill="var(--color-azul)" fillOpacity="0.2" stroke="var(--color-azul)" strokeWidth={n > 3 ? 0.8 : 1.5} strokeLinejoin="round" />
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Nível" valor={n} min={0} max={5} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Lados: <strong>{3 * 4 ** n}</strong>. Perímetro (lado inicial 2): <strong>{br(perimetro, 2)}</strong>, multiplicado por 4/3 a cada nível e sem limite. Área: <strong>{br(area, 3)}</strong> vezes a do triângulo inicial, e nunca passa de 1,6 (8/5).
      </p>
    </div>
  )
}
