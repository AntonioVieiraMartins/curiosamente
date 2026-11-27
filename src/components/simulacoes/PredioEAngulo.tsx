import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Altura de um prédio a partir da distância e do ângulo de elevação (olhos a 1,6 m do chão)
export default function PredioEAngulo() {
  const [d, setD] = useState(40)
  const [graus, setGraus] = useState(40)
  const olho = 1.6
  const a = (graus * Math.PI) / 180
  const sobe = d * Math.tan(a)
  const altura = sobe + olho
  const esc = Math.min(250 / d, 130 / altura)
  const x0 = 20
  const chao = 160
  const xp = x0 + d * esc
  const yo = chao - olho * esc
  const yt = chao - altura * esc

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto mede o prédio?</p>
      <svg viewBox="0 0 300 175" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label={`Prédio a ${d} metros visto com ângulo de ${graus} graus`}>
        <line x1={5} y1={chao} x2={295} y2={chao} stroke="var(--color-texto)" strokeOpacity="0.6" />
        <rect x={xp} y={yt} width={22} height={chao - yt} fill="var(--color-azul)" fillOpacity="0.25" stroke="var(--color-azul)" />
        <line x1={x0} y1={yo} x2={xp} y2={yo} stroke="var(--color-suave)" strokeDasharray="4 3" />
        <line x1={x0} y1={yo} x2={xp} y2={yt} stroke="var(--color-coral)" strokeWidth="2" />
        <circle cx={x0} cy={yo} r={3} fill="var(--color-texto)" />
        <text x={x0 + 26} y={yo - 4} fontSize="10" fill="var(--color-coral)" fontWeight="600">{graus}°</text>
        <text x={(x0 + xp) / 2} y={chao + 12} textAnchor="middle" fontSize="9" fill="var(--color-suave)">{d} m</text>
      </svg>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Distância até o prédio (m)" valor={d} min={10} max={100} passo={5} aoMudar={setD} />
        <Deslizante rotulo="Ângulo de elevação (graus)" valor={graus} min={10} max={75} aoMudar={setGraus} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Parte acima dos olhos: {d} × tan {graus}° = {d} × {br(Math.tan(a), 3)} = {br(sobe, 1)} m. Somando 1,6 m dos olhos: <strong>{br(altura, 1)} m</strong> de altura.
      </p>
    </div>
  )
}
