import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Elipse do jardineiro: um barbante de 20 cm preso em dois pregos (focos); a soma das distâncias é fixa
const A = 10
const E = 10 // pixels por unidade
export default function ElipseDoBarbante() {
  const [c, setC] = useState(6)
  const [graus, setGraus] = useState(50)
  const b = Math.sqrt(A * A - c * c)
  const t = (graus * Math.PI) / 180
  const P = { x: A * Math.cos(t), y: b * Math.sin(t) }
  const d1 = Math.hypot(P.x + c, P.y)
  const d2 = Math.hypot(P.x - c, P.y)
  const X = (x: number) => 150 + x * E
  const Y = (y: number) => 105 - y * E

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Elipse: a soma das distâncias aos focos é constante</p>
      <svg viewBox="0 0 300 210" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Elipse com focos a ${c} unidades do centro`}>
        <line x1={10} y1={105} x2={290} y2={105} stroke="var(--color-texto)" strokeOpacity="0.3" />
        <line x1={150} y1={5} x2={150} y2={205} stroke="var(--color-texto)" strokeOpacity="0.3" />
        <ellipse cx={150} cy={105} rx={A * E} ry={b * E} fill="var(--color-azul)" fillOpacity="0.08" stroke="var(--color-azul)" strokeWidth="2.5" />
        <line x1={X(-c)} y1={105} x2={X(P.x)} y2={Y(P.y)} stroke="var(--color-coral)" strokeWidth="2" />
        <line x1={X(c)} y1={105} x2={X(P.x)} y2={Y(P.y)} stroke="var(--color-verde)" strokeWidth="2" />
        <circle cx={X(-c)} cy={105} r={4} fill="var(--color-texto)" />
        <circle cx={X(c)} cy={105} r={4} fill="var(--color-texto)" />
        <circle cx={X(P.x)} cy={Y(P.y)} r={5} fill="var(--color-amarelo-escuro)" />
        <text x={X(-c)} y={120} fontSize="9" textAnchor="middle" fill="var(--color-suave)">F₁</text>
        <text x={X(c)} y={120} fontSize="9" textAnchor="middle" fill="var(--color-suave)">F₂</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Distância do foco ao centro (c)" valor={c} min={0} max={9} aoMudar={setC} />
        <Deslizante rotulo="Posição do ponto (graus)" valor={graus} min={0} max={360} passo={10} aoMudar={setGraus} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Distâncias: {br(d1, 2)} (vermelha) + {br(d2, 2)} (verde) = <strong>{br(d1 + d2, 2)}</strong>, o comprimento do barbante (2a = {2 * A}). Semieixos: a = {A} e b = {br(b, 2)}; b² = a² − c². {c === 0 ? 'Com os dois focos juntos, a elipse vira um círculo.' : ''}
      </p>
    </div>
  )
}
