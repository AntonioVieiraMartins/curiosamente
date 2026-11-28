import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Lei de Charles (pressão constante): V / T = constante, com T em kelvin. Balão de 3 L a 27 °C (300 K).
export default function BalaoNoFrio() {
  const [c, setC] = useState(27)
  const k = c + 273
  const v = (3 * k) / 300
  const r = 18 + v * 9
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O balão no freezer e no sol</p>
      <svg viewBox="0 0 200 120" className="mx-auto mt-3 h-auto w-full max-w-[260px]" role="img" aria-label={`Balão com ${v.toFixed(1)} litros a ${c} graus`}>
        <ellipse cx={100} cy={58} rx={r} ry={r * 1.12} fill="color-mix(in srgb, var(--color-coral) 45%, white)" stroke="var(--color-coral)" className="transition-all duration-500" />
        <path d={`M100 ${58 + r * 1.12} l -4 8 h 8 z`} fill="var(--color-coral)" />
        <line x1={100} y1={66 + r * 1.12} x2={100} y2={118} stroke="var(--color-suave)" />
      </svg>
      <Deslizante rotulo="Temperatura (°C)" valor={c} min={-73} max={127} passo={10} aoMudar={setC} />
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Celsius</p><p className="font-serif text-xl">{c} °C</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Kelvin</p><p className="font-serif text-xl">{k} K</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Volume</p><p className="font-serif text-xl">{v.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} L</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com a pressão constante, o volume acompanha a temperatura em <strong>kelvin</strong>: V ÷ T = {(v / k).toFixed(3).replace('.', ',')} sempre. {c < 27 ? 'No frio, as moléculas andam mais devagar, batem menos forte por dentro, e o balão murcha.' : c > 27 ? 'No quente, elas andam mais depressa e empurram a borracha para fora: o balão cresce.' : 'Mude a temperatura.'} Atenção: dobrar de 20 °C para 40 °C não dobra o volume; só dobrar a temperatura em kelvin faz isso.
      </p>
    </div>
  )
}
