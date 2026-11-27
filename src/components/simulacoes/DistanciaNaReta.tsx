import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { num } from './geo/coords'

// O módulo é a distância até o zero; |x − a| é a distância de x até a
export default function DistanciaNaReta() {
  const [a, setA] = useState(2)
  const [x, setX] = useState(-3)
  const X = (v: number) => 20 + ((v + 10) / 20) * 260
  const d = Math.abs(x - a)
  const marcas = Array.from({ length: 21 }, (_, i) => i - 10)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Distância na reta numérica</p>
      <svg viewBox="0 0 300 90" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Pontos a = ${a} e x = ${x} na reta, a distância entre eles é ${d}`}>
        <line x1={20} y1={55} x2={280} y2={55} stroke="var(--color-texto)" strokeWidth="1.5" />
        {marcas.map((k) => (
          <g key={k}>
            <line x1={X(k)} y1={51} x2={X(k)} y2={59} stroke="var(--color-texto)" strokeWidth="1" />
            {k % 2 === 0 && <text x={X(k)} y={73} textAnchor="middle" fontSize="8" fill="var(--color-suave)">{k}</text>}
          </g>
        ))}
        <line x1={X(a)} y1={40} x2={X(x)} y2={40} stroke="var(--color-coral)" strokeWidth="3" />
        <circle cx={X(a)} cy={55} r="6" fill="var(--color-azul)" />
        <circle cx={X(x)} cy={55} r="6" fill="var(--color-coral)" />
        <text x={X(a)} y={24} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--color-azul)">a</text>
        <text x={X(x)} y={24} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--color-coral)">x</text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="a (o ponto de referência)" valor={a} min={-9} max={9} aoMudar={setA} />
        <Deslizante rotulo="x (onde você está)" valor={x} min={-9} max={9} aoMudar={setX} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        x − a = {num(x - a)}. Distância = |x − a| = <strong>{num(d)}</strong>. {x === a ? 'Você está em cima do ponto a.' : x - a < 0 ? 'x está à esquerda de a, e o módulo tira o sinal.' : 'x está à direita de a.'}
      </p>
    </div>
  )
}
