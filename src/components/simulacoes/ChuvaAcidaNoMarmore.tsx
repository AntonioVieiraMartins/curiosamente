import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Desgaste ilustrativo de uma estátua de mármore (CaCO₃): proporcional à quantidade de H⁺ da chuva.
// Chuva normal (pH 5,6) já desgasta um pouquinho; cada ponto a menos de pH = 10 vezes mais H⁺.
export default function ChuvaAcidaNoMarmore() {
  const [ph, setPh] = useState(5.6)
  const [anos, setAnos] = useState(50)
  const h = Math.pow(10, -ph)
  const hNormal = Math.pow(10, -5.6)
  const desgaste = Math.min(100, (h / hNormal) * anos * 0.04) // % de detalhe perdido
  const vezes = h / hNormal
  const detalhe = 1 - desgaste / 100
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A estátua de mármore na chuva</p>
      <svg viewBox="0 0 120 130" className="mx-auto mt-3 h-auto w-full max-w-[180px]" role="img" aria-label={`Estátua com ${Math.round(desgaste)}% de desgaste`}>
        <rect x={30} y={110} width={60} height={14} fill="var(--color-borda)" />
        <path d={`M45 110 L48 60 Q60 ${50 - 6 * detalhe} 72 60 L75 110 Z`} fill="var(--color-fundo)" stroke="var(--color-suave)" />
        <circle cx={60} cy={40} r={14 * (0.8 + 0.2 * detalhe)} fill="var(--color-fundo)" stroke="var(--color-suave)" />
        {detalhe > 0.5 && <><circle cx={55} cy={38} r={1.5} fill="var(--color-suave)" /><circle cx={65} cy={38} r={1.5} fill="var(--color-suave)" /><path d="M55 46 q5 3 10 0" fill="none" stroke="var(--color-suave)" /></>}
        {Array.from({ length: 8 }, (_, k) => <line key={k} x1={10 + k * 14} y1={4 + (k % 3) * 6} x2={6 + k * 14} y2={16 + (k % 3) * 6} stroke="var(--color-azul)" strokeWidth={1.5} />)}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="pH da chuva" valor={ph} min={3.6} max={5.6} passo={0.5} aoMudar={setPh} />
        <Deslizante rotulo="Anos de chuva" valor={anos} min={10} max={200} passo={10} aoMudar={setAnos} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Esta chuva tem <strong>{vezes.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} {vezes < 1.5 ? 'vez' : 'vezes'}</strong> o H⁺ da chuva normal. Em {anos} anos, a estátua perdeu cerca de <strong>{Math.round(desgaste)}%</strong> dos detalhes. O ácido ataca o carbonato de cálcio: CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂. Por isso monumentos antigos em cidades poluídas perdem nariz, dedos e inscrições. Modelo ilustrativo.
      </p>
    </div>
  )
}
