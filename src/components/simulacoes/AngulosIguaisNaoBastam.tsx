import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// AAA: mesmos ângulos, tamanhos diferentes: semelhantes, mas não congruentes
export default function AngulosIguaisNaoBastam() {
  const [escala, setEscala] = useState(2)
  const lados = [3, 4, 5]
  const k = 14
  const tri = (e: number, x0: number) => {
    const w = 4 * e * k
    const h = 3 * e * k
    return `${x0},${130} ${x0 + w},${130} ${x0},${130 - h}`
  }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ângulos iguais, tamanhos diferentes</p>
      <svg viewBox="0 0 320 140" className="mt-3 w-full" role="img" aria-label="Um triângulo pequeno e outro ampliado com os mesmos ângulos">
        <polygon points={tri(1, 15)} fill="var(--color-azul)" opacity="0.3" stroke="var(--color-texto)" strokeWidth={2} />
        <polygon points={tri(escala, 100)} fill="var(--color-coral)" opacity="0.25" stroke="var(--color-texto)" strokeWidth={2} />
      </svg>
      <Deslizante rotulo="Ampliação" valor={escala} min={1} max={3} passo={0.5} aoMudar={setEscala} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Azul: lados {lados.join(', ')}. Coral: lados {lados.map((l) => String(l * escala).replace('.', ',')).join(', ')}. Os ângulos são <strong>os mesmos</strong> (cerca de 37°, 53° e 90°).
        {escala === 1 ? ' Com ampliação 1, os dois são congruentes.' : ' Com ampliação diferente de 1, são semelhantes, mas não congruentes.'}
      </p>
    </div>
  )
}
