import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { ang, arco, pol } from '../../lib/geometriaSvg'
import Deslizante from './Deslizante'

// Hexágono regular: o compasso, com a mesma abertura do raio, "caminha" seis vezes pela circunferência
export default function HexagonoComCompasso() {
  const [passos, setPassos] = useState(3)
  const O = { x: 140, y: 110 }
  const R = 80
  const pts = Array.from({ length: 7 }, (_, i) => pol(O.x, O.y, R, 60 * i))
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Hexágono com um compasso só</p>
      <svg viewBox="0 0 280 220" className="mx-auto mt-3 w-full max-w-[340px]" role="img" aria-label={`Circunferência com ${passos} marcas feitas pelo compasso`}>
        <circle cx={O.x} cy={O.y} r={R} fill="none" stroke="var(--color-suave)" strokeWidth={1} />
        {Array.from({ length: passos }, (_, i) => (
          <path key={i} d={arco(pts[i].x, pts[i].y, R, ang(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y), 12)} fill="none" stroke="var(--color-coral)" strokeWidth={1.5} />
        ))}
        {passos > 0 && (
          <polyline points={pts.slice(0, passos + 1).map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="var(--color-azul)" strokeWidth={3} strokeLinejoin="round" />
        )}
        {passos === 6 && <polygon points={pts.slice(0, 6).map((p) => `${p.x},${p.y}`).join(' ')} fill="var(--color-verde)" opacity="0.25" />}
        {passos === 6 && pts.slice(0, 6).map((p, i) => <line key={i} x1={O.x} y1={O.y} x2={p.x} y2={p.y} stroke="var(--color-verde)" strokeWidth={1} strokeDasharray="3 3" />)}
        {pts.slice(0, passos + 1).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={4} fill="var(--color-azul)" />)}
        <circle cx={O.x} cy={O.y} r={3} fill="var(--color-texto)" />
      </svg>
      <Deslizante rotulo="Marcas feitas" valor={passos} min={0} max={6} passo={1} aoMudar={setPassos} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {passos < 6
          ? <>Cada marca fica a uma distância igual ao raio da anterior. Faltam {6 - passos} {6 - passos === 1 ? 'marca' : 'marcas'} para fechar.</>
          : <>Sexta marca: voltamos ao ponto de partida. Os seis triângulos entre o centro e os lados têm três lados iguais ao raio (<strong>equiláteros</strong>), por isso o lado do hexágono é igual ao raio e cada ângulo central mede 60°.</>}
      </p>
    </div>
  )
}
