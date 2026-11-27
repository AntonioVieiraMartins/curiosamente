import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Determinante 2×2 = área (com sinal) do paralelogramo formado pelas duas colunas da matriz
export default function DeterminanteDois() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(1)
  const [c, setC] = useState(1)
  const [d, setD] = useState(2)
  const det = a * d - b * c
  const E = 22
  const P = (x: number, y: number) => `${(40 + x * E).toFixed(1)},${(150 - y * E).toFixed(1)}`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Determinante = área do paralelogramo</p>
      <svg viewBox="0 0 300 170" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Paralelogramo com colunas (${a}, ${c}) e (${b}, ${d})`}>
        <line x1={40} y1={150} x2={290} y2={150} stroke="var(--color-borda)" />
        <line x1={40} y1={10} x2={40} y2={150} stroke="var(--color-borda)" />
        <polygon points={`${P(0, 0)} ${P(a, c)} ${P(a + b, c + d)} ${P(b, d)}`} fill={det >= 0 ? 'var(--color-azul)' : 'var(--color-coral)'} opacity={0.3} stroke={det >= 0 ? 'var(--color-azul)' : 'var(--color-coral)'} strokeWidth={2} />
        <line x1={40} y1={150} x2={40 + a * E} y2={150 - c * E} stroke="var(--color-verde)" strokeWidth={2.5} />
        <line x1={40} y1={150} x2={40 + b * E} y2={150 - d * E} stroke="var(--color-amarelo-escuro)" strokeWidth={2.5} />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a (verde: x)" valor={a} min={0} max={6} aoMudar={setA} />
        <Deslizante rotulo="c (verde: y)" valor={c} min={0} max={6} aoMudar={setC} />
        <Deslizante rotulo="b (amarelo: x)" valor={b} min={0} max={6} aoMudar={setB} />
        <Deslizante rotulo="d (amarelo: y)" valor={d} min={0} max={6} aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        det = {a}·{d} − {b}·{c} = <strong>{det}</strong>. {det === 0 ? 'As duas setas apontam para a mesma direção: a área é zero e a matriz não tem inversa.' : det > 0 ? `A área do paralelogramo é ${det}.` : `A área é ${-det}, e o sinal negativo indica que a ordem das setas está "trocada" (espelhamento).`}
      </p>
    </div>
  )
}
