import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Montanha-russa sem atrito: Ep + Ec = constante. A altura inicial define a energia total.
const altura = (x: number) => 10 + 10 * Math.cos(3 * Math.PI * x) * (1 - 0.3 * x)

export default function MontanhaRussaDeEnergia() {
  const [H, setH] = useState(20)
  const [x, setX] = useState(0.33)
  const g = 9.8
  const m = 100
  const h = altura(x)
  const alcanca = h <= H + 1e-9
  const Etot = m * g * H
  const Ep = m * g * h
  const Ec = Math.max(Etot - Ep, 0)
  const v = Math.sqrt((2 * Ec) / m)
  const px = (u: number) => 15 + u * 260
  const py = (hh: number) => 120 - hh * 4.4
  const pts = Array.from({ length: 61 }, (_, i) => `${px(i / 60)},${py(altura(i / 60))}`).join(' ')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Montanha-russa sem atrito (carrinho de 100 kg)</p>
      <svg viewBox="0 0 290 135" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Carrinho numa pista de montanha-russa">
        <polyline points={pts} fill="none" stroke="var(--color-texto)" strokeOpacity="0.6" strokeWidth="2" />
        <line x1={10} y1={py(H)} x2={280} y2={py(H)} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <text x={280} y={py(H) - 3} fontSize="8" textAnchor="end" fill="var(--color-coral)">energia total (altura {H} m)</text>
        <circle cx={px(x)} cy={py(h) - 5} r={5} fill={alcanca ? 'var(--color-azul)' : 'var(--color-borda)'} />
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Altura da largada: ${H} m`} valor={H} min={10} max={20} passo={1} cor="coral" aoMudar={setH} />
        <Controle rotulo={`Posição na pista: ${br(x * 100, 0)}%`} valor={x} min={0} max={1} passo={0.01} cor="azul" aoMudar={setX} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-center text-sm">
        <div className="rounded-xl bg-fundo p-2"><div className="font-semibold text-azul">Potencial</div><div>{br(Ep / 1000, 1)} kJ</div></div>
        <div className="rounded-xl bg-fundo p-2"><div className="font-semibold text-coral">Cinética</div><div>{br(Ec / 1000, 1)} kJ</div></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {alcanca
          ? `Altura aqui: ${br(h, 1)} m. Ep + Ec = ${br(Etot / 1000, 1)} kJ o tempo todo. A velocidade vem da energia cinética: v = ${br(v, 1)} m/s (${br(v * 3.6, 0)} km/h).`
          : `O carrinho não chega aqui: esta parte da pista (${br(h, 1)} m) é mais alta que a largada (${H} m). A energia não dá.`}
      </p>
    </div>
  )
}
