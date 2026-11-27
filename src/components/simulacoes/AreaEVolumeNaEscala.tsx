import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Cubo ampliado k vezes: lado × k, área × k², volume × k³
export default function AreaEVolumeNaEscala() {
  const [k, setK] = useState(2)
  const u = 12
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Comprimento, área e volume</p>
      <svg viewBox="0 0 300 120" className="mt-3 w-full" role="img" aria-label={`Cubo pequeno e cubo ${k} vezes maior`}>
        <rect x={20} y={100 - u} width={u} height={u} fill="var(--color-azul)" />
        <rect x={80} y={100 - u * k} width={u * k} height={u * k} fill="var(--color-coral)" opacity={0.65} />
        {Array.from({ length: k - 1 }).map((_, i) => (
          <line key={`v${i}`} x1={80 + u * (i + 1)} y1={100 - u * k} x2={80 + u * (i + 1)} y2={100} stroke="var(--color-superficie)" />
        ))}
        {Array.from({ length: k - 1 }).map((_, i) => (
          <line key={`h${i}`} x1={80} y1={100 - u * (i + 1)} x2={80 + u * k} y2={100 - u * (i + 1)} stroke="var(--color-superficie)" />
        ))}
      </svg>
      <Deslizante rotulo="Ampliação k" valor={k} min={1} max={6} passo={1} aoMudar={setK} />
      <ul aria-live="polite" className="mt-3 space-y-1 rounded-2xl bg-fundo p-4 text-[15px]">
        <li>Aresta: × {k} (de 1 para {k}).</li>
        <li>Área de uma face: × {k * k} (de 1 para {k * k}). Cabem {k * k} quadradinhos.</li>
        <li>Volume: × {k ** 3} (de 1 para {k ** 3}). Cabem {k ** 3} cubinhos.</li>
      </ul>
    </div>
  )
}
