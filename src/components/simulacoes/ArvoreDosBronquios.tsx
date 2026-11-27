import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo de Weibel: cada tubo se divide em dois, ao longo de 23 gerações
const marcos: [number, string][] = [
  [0, 'traqueia'],
  [1, 'brônquios principais'],
  [4, 'brônquios menores'],
  [16, 'bronquíolos terminais'],
  [23, 'sacos de alvéolos'],
]
export default function ArvoreDosBronquios() {
  const [g, setG] = useState(0)
  const tubos = Math.pow(2, g)
  const nome = [...marcos].reverse().find(([n]) => g >= n)?.[1] ?? 'traqueia'
  const larg = Math.max(2, (g / 23) * 100)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A árvore de ar do pulmão</p>
      <div className="mt-3 h-6 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`${g} divisões`}>
        <div className="h-full" style={{ width: `${larg}%`, background: 'var(--color-verde)' }} />
      </div>
      <div className="mt-3">
        <Deslizante rotulo="Divisões desde a traqueia" valor={g} min={0} max={23} passo={1} aoMudar={setG} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Depois de {g} divisões, há 2<sup>{g}</sup> = <strong>{tubos.toLocaleString('pt-BR')} tubos</strong>. Nessa altura, estamos nos {nome}. Cada tubo vai ficando mais fino, e o total de superfície cresce muito. Os pulmões reais têm de 300 a 500 milhões de alvéolos (modelo aproximado).
      </p>
    </div>
  )
}
