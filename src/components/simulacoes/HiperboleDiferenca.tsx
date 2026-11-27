import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Hipérbole: a diferença das distâncias aos focos é constante (2a)
const E = 7
export default function HiperboleDiferenca() {
  const [a, setA] = useState(4)
  const [c0, setC] = useState(7)
  const [u, setU] = useState(0.8)
  const c = Math.max(c0, a + 1)
  const b = Math.sqrt(c * c - a * a)
  const P = { x: a * Math.cosh(u), y: b * Math.sinh(u) }
  const d1 = Math.hypot(P.x + c, P.y)
  const d2 = Math.hypot(P.x - c, P.y)
  const X = (v: number) => 150 + v * E
  const Y = (v: number) => 108 - v * E
  const ramo = (s: number) => {
    let d = ''
    for (let t = -1.8; t <= 1.8001; t += 0.05) d += `${d ? 'L' : 'M'}${X(s * a * Math.cosh(t)).toFixed(1)},${Y(b * Math.sinh(t)).toFixed(1)} `
    return d
  }

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Hipérbole: a diferença das distâncias é constante</p>
      <svg viewBox="0 0 300 216" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Hipérbole com a igual a ${a} e c igual a ${c}`}>
        <clipPath id="recorteHiperbole"><rect x={3} y={3} width={294} height={210} /></clipPath>
        <g clipPath="url(#recorteHiperbole)">
          <line x1={10} y1={108} x2={290} y2={108} stroke="var(--color-texto)" strokeOpacity="0.3" />
          <line x1={150} y1={5} x2={150} y2={211} stroke="var(--color-texto)" strokeOpacity="0.3" />
          <line x1={X(-30)} y1={Y((-30 * b) / a)} x2={X(30)} y2={Y((30 * b) / a)} stroke="var(--color-suave)" strokeDasharray="4 3" />
          <line x1={X(-30)} y1={Y((30 * b) / a)} x2={X(30)} y2={Y((-30 * b) / a)} stroke="var(--color-suave)" strokeDasharray="4 3" />
          <path d={ramo(1)} fill="none" stroke="var(--color-azul)" strokeWidth="2.5" />
          <path d={ramo(-1)} fill="none" stroke="var(--color-azul)" strokeWidth="2.5" />
          <line x1={X(-c)} y1={108} x2={X(P.x)} y2={Y(P.y)} stroke="var(--color-coral)" strokeWidth="2" />
          <line x1={X(c)} y1={108} x2={X(P.x)} y2={Y(P.y)} stroke="var(--color-verde)" strokeWidth="2" />
          <circle cx={X(-c)} cy={108} r={4} fill="var(--color-texto)" />
          <circle cx={X(c)} cy={108} r={4} fill="var(--color-texto)" />
          <circle cx={X(P.x)} cy={Y(P.y)} r={5} fill="var(--color-amarelo-escuro)" />
        </g>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Vértice (a)" valor={a} min={2} max={8} aoMudar={setA} />
        <Deslizante rotulo="Foco (c)" valor={c} min={3} max={10} aoMudar={setC} />
        <Deslizante rotulo="Posição do ponto" valor={u} min={-1.2} max={1.2} passo={0.1} aoMudar={setU} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Distâncias: {br(d1, 2)} e {br(d2, 2)}. Diferença: <strong>{br(Math.abs(d1 - d2), 2)}</strong> = 2a = {2 * a}. Aqui b² = c² − a² = {br(b * b, 0)}. As linhas tracejadas (assíntotas) são o "esqueleto" que a curva se aproxima.
      </p>
    </div>
  )
}
