import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Caso AA: dois ângulos iguais bastam para os triângulos serem semelhantes
const rad = (g: number) => (g * Math.PI) / 180

function pontos(A: number, B: number, esc: number, ox: number, oy: number) {
  const C = 180 - A - B
  const ac = Math.sin(rad(B)) / Math.sin(rad(C))
  const ex = ox + esc
  return `${ox},${oy} ${ex},${oy} ${ox + ac * Math.cos(rad(A)) * esc},${oy - ac * Math.sin(rad(A)) * esc}`
}

export default function AAParaSemelhanca() {
  const [a1, setA1] = useState(50)
  const [b1, setB1] = useState(60)
  const [a2, setA2] = useState(50)
  const [b2, setB2] = useState(60)
  const c1 = 180 - a1 - b1
  const c2 = 180 - a2 - b2
  const ok1 = c1 > 5
  const ok2 = c2 > 5
  const ang1 = [a1, b1, c1].sort((x, y) => x - y).join(',')
  const ang2 = [a2, b2, c2].sort((x, y) => x - y).join(',')
  const semelhantes = ok1 && ok2 && ang1 === ang2
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ângulo, ângulo: semelhantes?</p>
      <svg viewBox="0 0 300 130" className="mt-3 w-full" role="img" aria-label="Dois triângulos construídos a partir de dois ângulos cada">
        {ok1 && <polygon points={pontos(a1, b1, 60, 20, 115)} fill="var(--color-azul)" opacity={0.5} stroke="var(--color-azul)" />}
        {ok2 && <polygon points={pontos(a2, b2, 100, 130, 115)} fill="var(--color-coral)" opacity={0.5} stroke="var(--color-coral)" />}
      </svg>
      <Deslizante rotulo="Triângulo azul: ângulo A (°)" valor={a1} min={20} max={100} passo={5} aoMudar={setA1} />
      <Deslizante rotulo="Triângulo azul: ângulo B (°)" valor={b1} min={20} max={100} passo={5} aoMudar={setB1} />
      <Deslizante rotulo="Triângulo laranja: ângulo A (°)" valor={a2} min={20} max={100} passo={5} aoMudar={setA2} />
      <Deslizante rotulo="Triângulo laranja: ângulo B (°)" valor={b2} min={20} max={100} passo={5} aoMudar={setB2} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Azul: {a1}°, {b1}° e {ok1 ? `${c1}°` : 'impossível'}. Laranja: {a2}°, {b2}° e {ok2 ? `${c2}°` : 'impossível'}.{' '}
        {!ok1 || !ok2 ? 'Os três ângulos precisam somar 180°.' : semelhantes ? <strong>Mesmos ângulos: os triângulos são semelhantes (caso AA).</strong> : 'Ângulos diferentes: não são semelhantes.'}
      </p>
    </div>
  )
}
