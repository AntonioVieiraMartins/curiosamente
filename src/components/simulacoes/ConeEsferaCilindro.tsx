import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Arquimedes: cone, esfera e cilindro de mesma "largura e altura" têm volumes 1 : 2 : 3
export default function ConeEsferaCilindro() {
  const [r, setR] = useState(4)
  const pi = Math.PI
  const vCone = (2 / 3) * pi * r ** 3
  const vEsfera = (4 / 3) * pi * r ** 3
  const vCil = 2 * pi * r ** 3
  const e = 50 / 10 // raio máximo 10 cabe em 50 px
  const rr = r * e

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Cone, esfera e cilindro: 1, 2 e 3</p>
      <svg viewBox="0 0 330 140" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Cone, esfera e cilindro com o mesmo raio e a mesma altura total">
        <g>
          <polygon points={`${55 - rr},${125} ${55 + rr},${125} ${55},${125 - 2 * rr}`} fill="var(--color-verde)" fillOpacity="0.25" stroke="var(--color-verde)" strokeWidth="2" />
          <text x={55} y={137} textAnchor="middle" fontSize="9" fill="var(--color-suave)">cone</text>
        </g>
        <g>
          <circle cx={165} cy={125 - rr} r={rr} fill="var(--color-azul)" fillOpacity="0.25" stroke="var(--color-azul)" strokeWidth="2" />
          <text x={165} y={137} textAnchor="middle" fontSize="9" fill="var(--color-suave)">esfera</text>
        </g>
        <g>
          <rect x={275 - rr} y={125 - 2 * rr} width={2 * rr} height={2 * rr} fill="var(--color-coral)" fillOpacity="0.25" stroke="var(--color-coral)" strokeWidth="2" />
          <text x={275} y={137} textAnchor="middle" fontSize="9" fill="var(--color-suave)">cilindro</text>
        </g>
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Raio (cm); altura do cone e do cilindro = 2 raios" valor={r} min={1} max={10} aoMudar={setR} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Cone: ⅔·π·r³ = <strong>{br(vCone, 1)} cm³</strong>. Esfera: 4/3·π·r³ = <strong>{br(vEsfera, 1)} cm³</strong>. Cilindro: 2·π·r³ = <strong>{br(vCil, 1)} cm³</strong>. Dividindo pelo menor: {br(vCone / vCone, 0)} : {br(vEsfera / vCone, 0)} : {br(vCil / vCone, 0)}.
      </p>
    </div>
  )
}
