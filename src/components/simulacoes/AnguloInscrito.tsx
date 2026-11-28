import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Ângulo inscrito: com o arco fixo, o vértice pode andar pela circunferência e o ângulo continua sendo metade do central
export default function AnguloInscrito() {
  const [arco, setArco] = useState(80) // ângulo central, em graus
  const [pos, setPos] = useState(240) // posição do vértice do inscrito, em graus
  const cx = 110, cy = 105, R = 80
  const p = (g: number) => [cx + R * Math.cos((g * Math.PI) / 180), cy - R * Math.sin((g * Math.PI) / 180)]
  const ini = 90 - arco / 2
  const fim = 90 + arco / 2
  const [ax, ay] = p(ini)
  const [bx, by] = p(fim)
  // o vértice precisa ficar fora do arco AB
  const vert = Math.min(Math.max(pos, fim + 5), ini + 355)
  const [vx, vy] = p(vert)
  const ang = (x1: number, y1: number, x2: number, y2: number) => {
    const a1 = Math.atan2(y1 - vy, x1 - vx), a2 = Math.atan2(y2 - vy, x2 - vx)
    let d = Math.abs(a1 - a2) * (180 / Math.PI)
    if (d > 180) d = 360 - d
    return d
  }
  const inscrito = ang(ax, ay, bx, by)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ângulo central e ângulo inscrito no mesmo arco</p>
      <svg viewBox="0 0 220 210" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Arco de ${arco} graus; ângulo inscrito de ${Math.round(inscrito)} graus`}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--color-texto)" strokeOpacity="0.5" />
        <path d={`M${ax},${ay} A${R},${R} 0 0 0 ${bx},${by}`} fill="none" stroke="var(--color-amarelo-escuro)" strokeWidth={4} />
        <polyline points={`${ax},${ay} ${cx},${cy} ${bx},${by}`} fill="none" stroke="var(--color-azul)" strokeWidth={2} />
        <polyline points={`${ax},${ay} ${vx},${vy} ${bx},${by}`} fill="none" stroke="var(--color-coral)" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={3} fill="var(--color-azul)" />
        <circle cx={vx} cy={vy} r={4} fill="var(--color-coral)" />
        <circle cx={ax} cy={ay} r={3} fill="var(--color-texto)" />
        <circle cx={bx} cy={by} r={3} fill="var(--color-texto)" />
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Ângulo central (graus)" valor={arco} min={20} max={160} passo={10} aoMudar={setArco} />
        <Deslizante rotulo="Posição do vértice vermelho" valor={pos} min={0} max={360} passo={5} aoMudar={setPos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ângulo central (azul, vértice no centro): <strong>{arco}°</strong>. Ângulo inscrito (vermelho, vértice na circunferência): <strong>{br(inscrito, 1)}°</strong>. Mova o vértice vermelho: enquanto ele não entra no arco amarelo, o ângulo inscrito fica sempre na <strong>metade</strong> do central.
      </p>
    </div>
  )
}
