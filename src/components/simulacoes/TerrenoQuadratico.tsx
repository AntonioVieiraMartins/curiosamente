import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Terreno com lados x e x + 3 e área de 40 m²: x² + 3x = 40, então x = 5
export default function TerrenoQuadratico() {
  const [x, setX] = useState(2)
  const area = x * (x + 3)
  const u = 17
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O terreno de 40 m²</p>
      <svg viewBox="0 0 300 130" className="mt-3 w-full" role="img" aria-label={`Retângulo de ${x} por ${x + 3} metros`}>
        <rect x={20} y={20} width={(x + 3) * u} height={x * u} fill={area === 40 ? 'var(--color-verde)' : 'var(--color-azul)'} opacity={0.6} stroke="var(--color-texto)" />
        <text x={20 + ((x + 3) * u) / 2} y={14} textAnchor="middle" fontSize="11" fill="var(--color-suave)">x + 3 = {x + 3} m</text>
        <text x={14} y={20 + (x * u) / 2} textAnchor="end" fontSize="11" fill="var(--color-suave)">{x}</text>
      </svg>
      <Deslizante rotulo="Largura x (m)" valor={x} min={1} max={8} passo={1} aoMudar={setX} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Área = {x} · {x + 3} = <strong>{area} m²</strong>.{' '}
        {area === 40 ? 'Acertou! É a solução positiva de x² + 3x − 40 = 0.' : area < 40 ? 'Pequeno demais: aumente x.' : 'Grande demais: diminua x.'}
      </p>
    </div>
  )
}
