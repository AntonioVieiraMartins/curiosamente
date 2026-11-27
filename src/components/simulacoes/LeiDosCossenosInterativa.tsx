import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Lei dos cossenos: dois lados e o ângulo entre eles dão o terceiro lado
export default function LeiDosCossenosInterativa() {
  const [a, setA] = useState(6)
  const [b, setB] = useState(8)
  const [g, setG] = useState(60)
  const r = (g * Math.PI) / 180
  const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(r))
  // vértice C na origem, B sobre o eixo x, A no ângulo g
  const pts = { C: [0, 0], B: [a, 0], A: [b * Math.cos(r), b * Math.sin(r)] }
  const xs = [pts.C[0], pts.B[0], pts.A[0]]
  const ys = [pts.C[1], pts.B[1], pts.A[1]]
  const minx = Math.min(...xs)
  const maxy = Math.max(...ys)
  const esc = Math.min(240 / (Math.max(...xs) - minx || 1), 120 / (maxy || 1))
  const P = (p: number[]) => `${20 + (p[0] - minx) * esc},${150 - p[1] * esc}`

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Lei dos cossenos: o Pitágoras que aceita qualquer ângulo</p>
      <svg viewBox="0 0 280 170" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Triângulo com lados ${a} e ${b} e ângulo de ${g} graus entre eles`}>
        <polygon points={`${P(pts.C)} ${P(pts.B)} ${P(pts.A)}`} fill="var(--color-azul)" fillOpacity="0.12" stroke="var(--color-texto)" strokeWidth="1.5" />
        <line x1={20 + (pts.B[0] - minx) * esc} y1={150} x2={20 + (pts.A[0] - minx) * esc} y2={150 - pts.A[1] * esc} stroke="var(--color-coral)" strokeWidth="3" />
        <text x={20 + (-minx) * esc + 14} y={146} fontSize="10" fill="var(--color-coral)" fontWeight="600">{g}°</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Lado a" valor={a} min={3} max={10} aoMudar={setA} />
        <Deslizante rotulo="Lado b" valor={b} min={3} max={10} aoMudar={setB} />
        <Deslizante rotulo="Ângulo entre eles (graus)" valor={g} min={10} max={170} passo={5} aoMudar={setG} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        c² = {a}² + {b}² − 2·{a}·{b}·cos {g}° = {br(c * c, 2)}, então o lado oposto (em vermelho) mede <strong>c ≈ {br(c, 2)}</strong>.{' '}
        {g === 90 ? 'Em 90°, cos = 0 e sobra o Pitágoras puro.' : g < 90 ? 'Abaixo de 90°, o termo final subtrai: c fica menor que a hipotenusa de Pitágoras.' : 'Acima de 90°, o termo final soma: c fica maior que a hipotenusa de Pitágoras.'}
      </p>
    </div>
  )
}
