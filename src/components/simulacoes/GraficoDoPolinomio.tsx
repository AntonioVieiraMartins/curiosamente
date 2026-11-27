import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Gráfico de p(x) = a·x³ + b·x² + c·x + d: grau, raízes reais e formato
export default function GraficoDoPolinomio() {
  const [co, setCo] = useState({ a: 1, b: 0, c: -3, d: 1 })
  const p = (x: number) => co.a * x ** 3 + co.b * x ** 2 + co.c * x + co.d
  const X0 = -4
  const X1 = 4
  const E = 300 / (X1 - X0)
  const yMax = 12
  const px = (x: number) => (x - X0) * E
  const py = (y: number) => 100 - (y / yMax) * 90
  const pts: string[] = []
  const passo = 0.05
  let raizes = 0
  for (let x = X0; x <= X1 + 1e-9; x += passo) {
    const y = p(x)
    const yc = Math.max(-yMax * 1.2, Math.min(yMax * 1.2, y))
    pts.push(`${px(x).toFixed(1)},${py(yc).toFixed(1)}`)
    if (x > X0 && p(x - passo) * y < 0) raizes++
  }
  const grau = co.a !== 0 ? 3 : co.b !== 0 ? 2 : co.c !== 0 ? 1 : 0
  const set = (k: 'a' | 'b' | 'c' | 'd', v: number) => setCo((o) => ({ ...o, [k]: v }))
  const termo = (v: number, s: string) => (v === 0 ? '' : ` ${v > 0 ? '+' : '−'} ${Math.abs(v) === 1 && s ? '' : Math.abs(v)}${s}`)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Gráfico de um polinômio de grau até 3</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Gráfico do polinômio">
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={px(0)} y1={0} x2={px(0)} y2={200} stroke="var(--color-suave)" />
        <polyline points={pts.join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={2.5} />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a (x³)" valor={co.a} min={-3} max={3} aoMudar={(v) => set('a', v)} />
        <Deslizante rotulo="b (x²)" valor={co.b} min={-3} max={3} aoMudar={(v) => set('b', v)} />
        <Deslizante rotulo="c (x)" valor={co.c} min={-6} max={6} aoMudar={(v) => set('c', v)} />
        <Deslizante rotulo="d (termo livre)" valor={co.d} min={-6} max={6} aoMudar={(v) => set('d', v)} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        p(x) ={termo(co.a, 'x³') || ''}{termo(co.b, 'x²')}{termo(co.c, 'x')}{termo(co.d, '') || (grau === 0 ? ' 0' : '')}. Grau: <strong>{grau}</strong>. Cruza o eixo horizontal (raízes reais entre −4 e 4): <strong>{raizes}</strong> vez{raizes === 1 ? '' : 'es'}. Um polinômio de grau n tem no máximo n raízes reais.
      </p>
    </div>
  )
}
