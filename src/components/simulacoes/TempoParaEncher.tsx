import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Caixa d'água de 2 m × 1,5 m × 1 m de altura = 3 m³ = 3.000 L
export default function TempoParaEncher() {
  const [vazao, setVazao] = useState(20)
  const [nivel, setNivel] = useState(0.5)
  const cap = 2 * 1.5 * 1 * 1000
  const falta = cap * (1 - nivel)
  const min = falta / vazao
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto tempo para encher?</p>
      <svg viewBox="0 0 300 150" className="mt-3 w-full" role="img" aria-label={`Caixa d'água com ${Math.round(nivel * 100)}% cheia`}>
        <rect x={90} y={20} width={120} height={110} fill="none" stroke="var(--color-texto)" strokeWidth={2} />
        <rect x={91} y={130 - nivel * 108} width={118} height={nivel * 108} fill="var(--color-azul)" opacity={0.6} />
        <text x={220} y={80} fontSize="12" fill="var(--color-suave)">{Math.round(nivel * 100)}%</text>
        <text x={150} y={145} textAnchor="middle" fontSize="11" fill="var(--color-suave)">2 m × 1,5 m × 1 m = 3.000 L</text>
      </svg>
      <Deslizante rotulo="Nível atual (%)" valor={Math.round(nivel * 100)} min={0} max={95} passo={5} aoMudar={(v) => setNivel(v / 100)} />
      <Deslizante rotulo="Vazão da torneira (L por minuto)" valor={vazao} min={5} max={60} passo={5} aoMudar={setVazao} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Faltam {Math.round(falta).toLocaleString('pt-BR')} L. Com {vazao} L por minuto: {falta} ÷ {vazao} ≈ <strong>{h > 0 ? `${h} h ` : ''}{m} min</strong>.
      </p>
    </div>
  )
}
