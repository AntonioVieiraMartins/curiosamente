import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Triângulos semelhantes formados por objeto e sombra sob o mesmo sol
export default function AlturaPelaSombra() {
  const [h, setH] = useState(2)
  const [s, setS] = useState(3)
  const [S, setBig] = useState(60)
  const H = (h * S) / s
  const esc = 200 / Math.max(S + 10, 70)
  const base = 120
  const fmt = (n: number) => (Math.round(n * 10) / 10).toString().replace('.', ',')
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Medir pela sombra</p>
      <svg viewBox="0 0 300 140" className="mt-3 w-full" role="img" aria-label="Pessoa e prédio com suas sombras, formando triângulos semelhantes">
        <line x1={10} y1={base} x2={290} y2={base} stroke="var(--color-suave)" />
        <polygon points={`20,${base} 20,${base - H * esc} ${20 + S * esc},${base}`} fill="var(--color-azul)" opacity={0.2} stroke="var(--color-azul)" />
        <polygon points={`${20 + S * esc + 15},${base} ${20 + S * esc + 15},${base - h * esc} ${20 + S * esc + 15 + s * esc},${base}`} fill="var(--color-coral)" opacity={0.3} stroke="var(--color-coral)" />
        <text x={24} y={Math.max(14, base - H * esc - 4)} fontSize="11" fill="var(--color-azul)">{fmt(H)} m</text>
      </svg>
      <Deslizante rotulo="Altura da pessoa (m)" valor={h} min={1} max={2} passo={0.1} aoMudar={setH} />
      <Deslizante rotulo="Sombra da pessoa (m)" valor={s} min={1} max={5} passo={0.5} aoMudar={setS} />
      <Deslizante rotulo="Sombra do prédio (m)" valor={S} min={10} max={100} passo={5} aoMudar={setBig} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Mesma razão: H ÷ {fmt(S)} = {fmt(h)} ÷ {fmt(s)}. Então H = {fmt(h)} · {fmt(S)} ÷ {fmt(s)} ≈ <strong>{fmt(H)} m</strong>.
      </p>
    </div>
  )
}
