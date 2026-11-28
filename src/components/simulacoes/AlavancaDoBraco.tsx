import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// O antebraço é uma alavanca: o apoio é o cotovelo, o bíceps puxa perto dele (uns 4 cm) e o peso fica na mão (uns 35 cm).
// Equilíbrio: força do bíceps × 4 = peso × distância do peso.
const BICEPS_CM = 4

export default function AlavancaDoBraco() {
  const [peso, setPeso] = useState(5)
  const [dist, setDist] = useState(35)
  const forca = (peso * dist) / BICEPS_CM
  const vezes = dist / BICEPS_CM
  const X = (cm: number) => 40 + cm * 6.5
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O antebraço é uma alavanca</p>
      <svg viewBox="0 0 300 120" className="mt-3 h-auto w-full" role="img" aria-label={`Peso de ${peso} quilos a ${dist} centímetros do cotovelo`}>
        <line x1={X(0)} y1={70} x2={X(38)} y2={70} stroke="color-mix(in srgb, var(--color-amarelo-escuro) 60%, white)" strokeWidth={10} strokeLinecap="round" />
        <circle cx={X(0)} cy={70} r={9} fill="var(--color-fundo)" stroke="var(--color-texto)" strokeWidth={2} />
        <text x={X(0)} y={100} fontSize={10} textAnchor="middle" fill="var(--color-suave)">cotovelo</text>
        <line x1={X(BICEPS_CM)} y1={70} x2={X(BICEPS_CM) - 6} y2={10} stroke="var(--color-coral)" strokeWidth={4} />
        <text x={X(BICEPS_CM) + 4} y={22} fontSize={10} fill="var(--color-coral)">bíceps</text>
        <rect x={X(dist) - 12} y={76} width={24} height={14 + peso * 1.5} rx={3} fill="var(--color-azul)" />
        <text x={X(dist)} y={112} fontSize={10} textAnchor="middle" fill="var(--color-suave)">{peso} kg</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Peso na mão (kg)" valor={peso} min={1} max={15} aoMudar={setPeso} />
        <Deslizante rotulo="Distância do peso ao cotovelo (cm)" valor={dist} min={10} max={35} passo={5} aoMudar={setDist} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Para segurar {peso} kg a {dist} cm do cotovelo, o bíceps precisa fazer uma força como a de levantar <strong>{forca.toFixed(0)} kg</strong>, ou seja, <strong>{vezes.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes</strong> o peso. Parece mau negócio, mas em troca um encurtamento pequeno do músculo faz a mão andar um caminho grande e rápido. Aproximar o peso do corpo alivia o músculo. Medidas aproximadas.
      </p>
    </div>
  )
}
