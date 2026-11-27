import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { ang, arco, encontro, pol } from '../../lib/geometriaSvg'
import Deslizante from './Deslizante'

// Bissetriz: um arco no vértice marca P e Q; dois arcos iguais a partir deles se cruzam sobre a bissetriz
export default function BissetrizComCompasso() {
  const [grau, setGrau] = useState(80)
  const O = { x: 40, y: 190 }
  const R = 60
  const P = pol(O.x, O.y, R, 0)
  const Q = pol(O.x, O.y, R, grau)
  const r2 = Math.max(R * 0.7, Math.hypot(P.x - Q.x, P.y - Q.y) / 2 + 12)
  const pts = encontro(P, Q, r2)
  // o ponto de encontro que fica longe do vértice está sobre a bissetriz, dentro do ângulo
  const M = pts ? (Math.hypot(pts[0].x - O.x, pts[0].y - O.y) > Math.hypot(pts[1].x - O.x, pts[1].y - O.y) ? pts[0] : pts[1]) : null
  const fim = (g: number) => pol(O.x, O.y, 220, g)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Bissetriz com compasso</p>
      <svg viewBox="0 0 280 210" className="mt-3 w-full" role="img" aria-label="Ângulo dividido ao meio por uma bissetriz traçada com compasso">
        <line x1={O.x} y1={O.y} x2={fim(0).x} y2={fim(0).y} stroke="var(--color-texto)" strokeWidth={2} />
        <line x1={O.x} y1={O.y} x2={Math.min(fim(grau).x, 270)} y2={fim(grau).y} stroke="var(--color-texto)" strokeWidth={2} />
        <path d={arco(O.x, O.y, R, grau / 2, grau / 2 + 4)} fill="none" stroke="var(--color-suave)" strokeWidth={1.5} />
        {M && (
          <>
            <path d={arco(P.x, P.y, r2, ang(P.x, P.y, M.x, M.y), 16)} fill="none" stroke="var(--color-azul)" strokeWidth={1.5} />
            <path d={arco(Q.x, Q.y, r2, ang(Q.x, Q.y, M.x, M.y), 16)} fill="none" stroke="var(--color-coral)" strokeWidth={1.5} />
            <line x1={O.x} y1={O.y} x2={O.x + (M.x - O.x) * 2.2} y2={O.y + (M.y - O.y) * 2.2} stroke="var(--color-verde)" strokeWidth={2.5} strokeDasharray="6 3" />
            <circle cx={M.x} cy={M.y} r={3.5} fill="var(--color-verde)" />
          </>
        )}
        <circle cx={P.x} cy={P.y} r={3.5} fill="var(--color-azul)" />
        <circle cx={Q.x} cy={Q.y} r={3.5} fill="var(--color-coral)" />
        <text x={O.x + 90} y={O.y - 6} fontSize="12" fill="var(--color-texto)">{grau / 2}°</text>
      </svg>
      <Deslizante rotulo="Ângulo (graus)" valor={grau} min={30} max={150} passo={10} aoMudar={setGrau} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O ângulo de {grau}° foi cortado em dois de <strong>{grau / 2}°</strong>. Os triângulos OPM e OQM têm os três lados iguais (OP = OQ, PM = QM, e OM em comum): são congruentes por LLL, e por isso os dois ângulos são iguais.
      </p>
    </div>
  )
}
