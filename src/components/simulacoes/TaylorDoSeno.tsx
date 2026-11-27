import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Um polinômio imitando o seno: x − x³/3! + x⁵/5! − … (série de Taylor). Quanto maior o grau, mais longe ele acompanha a curva.
const fat = (n: number): number => (n <= 1 ? 1 : n * fat(n - 1))

export default function TaylorDoSeno() {
  const [n, setN] = useState(3) // grau do polinômio (ímpar)
  const grau = 2 * n - 1
  const poli = (x: number) => {
    let s = 0
    for (let k = 0; k < n; k++) s += ((-1) ** k * x ** (2 * k + 1)) / fat(2 * k + 1)
    return s
  }
  const E = 300 / (4 * Math.PI)
  const px = (x: number) => 150 + x * E
  const py = (y: number) => 100 - y * 40
  const curva = (f: (x: number) => number) => {
    const p: string[] = []
    for (let x = -2 * Math.PI; x <= 2 * Math.PI + 1e-9; x += 0.08) {
      const y = Math.max(-2.4, Math.min(2.4, f(x)))
      p.push(`${px(x).toFixed(1)},${py(y).toFixed(1)}`)
    }
    return p.join(' ')
  }
  const erro1 = Math.abs(poli(1) - Math.sin(1))
  const erro3 = Math.abs(poli(3) - Math.sin(3))

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Um polinômio que imita o seno</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Seno e o polinômio de grau ${grau}`}>
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-suave)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-suave)" />
        <polyline points={curva(Math.sin)} fill="none" stroke="var(--color-borda)" strokeWidth={4} />
        <polyline points={curva(poli)} fill="none" stroke="var(--color-coral)" strokeWidth={2} />
      </svg>
      <div className="mt-3"><Deslizante rotulo="Número de termos" valor={n} min={1} max={8} aoMudar={setN} /></div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Polinômio de grau <strong>{grau}</strong> (coral) sobre a curva do seno (cinza). Em x = 1 o erro é {erro1.toExponential(1).replace('.', ',')}; em x = 3, {erro3.toExponential(1).replace('.', ',')}. Mais termos acompanham o seno por um trecho cada vez maior. É assim que calculadoras e computadores calculam o seno: com polinômios.
      </p>
    </div>
  )
}
