import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Polinômio a(x − r1)(x − r2)(x − r3): as raízes são onde o gráfico cruza o eixo; Girard liga raízes e coeficientes
export default function RaizesEFatores() {
  const [r, setR] = useState([-2, 1, 3])
  const [a, setA] = useState(1)
  const p = (x: number) => a * (x - r[0]) * (x - r[1]) * (x - r[2])
  const E = 30
  const yMax = 40
  const px = (x: number) => 150 + x * E
  const py = (y: number) => 100 - (y / yMax) * 90
  const pts: string[] = []
  for (let x = -5; x <= 5.001; x += 0.05) pts.push(`${px(x).toFixed(1)},${py(Math.max(-yMax * 1.2, Math.min(yMax * 1.2, p(x)))).toFixed(1)}`)
  const s1 = r[0] + r[1] + r[2]
  const s2 = r[0] * r[1] + r[0] * r[2] + r[1] * r[2]
  const s3 = r[0] * r[1] * r[2]
  const sinal = (v: number) => (v >= 0 ? `+ ${v}` : `− ${-v}`)
  const set = (i: number, v: number) => setR((o) => o.map((x, k) => (k === i ? v : x)))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Raízes e fatores</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Polinômio com três raízes marcadas">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={px(0)} y1={0} x2={px(0)} y2={200} stroke="var(--color-suave)" />
        <polyline points={pts.join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
        {r.map((v, i) => <circle key={i} cx={px(v)} cy={100} r={5} fill="var(--color-coral)" />)}
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Raiz 1" valor={r[0]} min={-4} max={4} aoMudar={(v) => set(0, v)} />
        <Deslizante rotulo="Raiz 2" valor={r[1]} min={-4} max={4} aoMudar={(v) => set(1, v)} />
        <Deslizante rotulo="Raiz 3" valor={r[2]} min={-4} max={4} aoMudar={(v) => set(2, v)} />
        <Deslizante rotulo="Coeficiente a" valor={a} min={-2} max={2} aoMudar={setA} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Forma fatorada: p(x) = {a}·(x {sinal(-r[0])})(x {sinal(-r[1])})(x {sinal(-r[2])}).<br />
        Desenvolvendo: p(x) = {a}x³ {sinal(-a * s1)}x² {sinal(a * s2)}x {sinal(-a * s3)}.<br />
        Soma das raízes = {s1} (= −b ÷ a), produto = {s3} (= −d ÷ a).
      </p>
    </div>
  )
}
