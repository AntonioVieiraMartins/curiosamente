import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { ang, arco, encontro } from '../../lib/geometriaSvg'
import Deslizante from './Deslizante'

// Mediatriz: dois arcos de mesma abertura, um em cada ponta
export default function MediatrizComCompasso() {
  const [abertura, setAbertura] = useState(5)
  const A = { x: 60, y: 120 }
  const B = { x: 180, y: 120 }
  const r = abertura * 20
  const pts = encontro(A, B, r)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Mediatriz com compasso</p>
      <svg viewBox="0 0 240 240" className="mx-auto mt-3 w-full max-w-[300px]" role="img" aria-label="Segmento AB com arcos de mesma abertura que se cruzam em dois pontos">
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="var(--color-texto)" strokeWidth={2.5} />
        {pts && (
          <>
            {pts.map((p, i) => (
              <g key={i}>
                <path d={arco(A.x, A.y, r, ang(A.x, A.y, p.x, p.y), 14)} fill="none" stroke="var(--color-azul)" strokeWidth={1.5} />
                <path d={arco(B.x, B.y, r, ang(B.x, B.y, p.x, p.y), 14)} fill="none" stroke="var(--color-coral)" strokeWidth={1.5} />
                <circle cx={p.x} cy={p.y} r={3.5} fill="var(--color-verde)" />
              </g>
            ))}
            <line x1={pts[0].x} y1={pts[0].y} x2={pts[1].x} y2={pts[1].y} stroke="var(--color-verde)" strokeWidth={2} strokeDasharray="5 3" />
            <rect x={120} y={110} width={10} height={10} fill="none" stroke="var(--color-texto)" />
          </>
        )}
        <circle cx={A.x} cy={A.y} r={4} fill="var(--color-azul)" />
        <circle cx={B.x} cy={B.y} r={4} fill="var(--color-coral)" />
        <text x={A.x - 14} y={A.y + 16} fontSize="12" fill="var(--color-texto)">A</text>
        <text x={B.x + 6} y={B.y + 16} fontSize="12" fill="var(--color-texto)">B</text>
      </svg>
      <Deslizante rotulo="Abertura do compasso" valor={abertura} min={2} max={6} passo={0.5} aoMudar={setAbertura} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {pts
          ? <>Com a mesma abertura nas duas pontas, os arcos se cruzam em dois pontos. A reta que passa por eles é a <strong>mediatriz</strong>: corta AB ao meio e forma 90° com ele.</>
          : <>Abertura pequena demais: ela precisa ser <strong>maior que a metade de AB</strong> (3 unidades) para os arcos se encontrarem.</>}
      </p>
    </div>
  )
}
