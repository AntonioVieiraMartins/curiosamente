import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Fileira de quadrados feitos de palitos: n quadrados usam 3n + 1 palitos
export default function PalitosEQuadrados() {
  const [n, setN] = useState(4)
  const lado = n > 8 ? 300 / n : 36
  const palitos = 3 * n + 1
  const traco = { stroke: 'var(--color-coral)', strokeWidth: 3, strokeLinecap: 'round' as const }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Palitos e quadrados</p>
      <svg viewBox="0 0 320 70" className="mt-3 w-full" role="img" aria-label={`${n} quadrados lado a lado, feitos com ${palitos} palitos`}>
        {Array.from({ length: n }, (_, i) => {
          const x = 10 + i * lado
          return (
            <g key={i}>
              <line x1={x} y1={15} x2={x + lado} y2={15} {...traco} />
              <line x1={x} y1={15 + lado} x2={x + lado} y2={15 + lado} {...traco} />
              {i === 0 && <line x1={x} y1={15} x2={x} y2={15 + lado} {...traco} />}
              <line x1={x + lado} y1={15} x2={x + lado} y2={15 + lado} {...traco} />
            </g>
          )
        })}
      </svg>
      <Deslizante rotulo="Quadrados" valor={n} min={1} max={30} passo={1} aoMudar={setN} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O primeiro quadrado gasta 4 palitos. Cada quadrado novo gasta mais <strong>3</strong>. Então, para {n} quadrados: 4 + 3 · ({n} − 1) = <strong>{palitos} palitos</strong>. Ou, direto: 3 · {n} + 1 = {palitos}.
      </p>
    </div>
  )
}
