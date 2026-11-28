import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo ilustrativo: cada dose leva a proteção a 100% e ela cai pela metade a cada "meia-vida" (em anos)
const ANOS = 30
const LIMITE = 25 // abaixo disso, consideramos a proteção fraca

export default function ReforcoDaVacina() {
  const [meiaVida, setMeiaVida] = useState(5)
  const [intervalo, setIntervalo] = useState(10)
  const nivel = (t: number) => {
    const ultima = Math.floor(t / intervalo) * intervalo
    return 100 * Math.pow(0.5, (t - ultima) / meiaVida)
  }
  const pts = Array.from({ length: ANOS * 4 + 1 }, (_, k) => {
    const t = k / 4
    return `${20 + (t / ANOS) * 280},${130 - nivel(t)}`
  }).join(' ')
  const minimo = 100 * Math.pow(0.5, intervalo / meiaVida)
  const doses = Math.floor(ANOS / intervalo) + 1
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Por que algumas vacinas pedem reforço?</p>
      <svg viewBox="0 0 310 140" className="mt-3 h-auto w-full" role="img" aria-label="Nível de proteção ao longo de 30 anos">
        <rect x={20} y={130 - LIMITE} width={280} height={LIMITE} fill="color-mix(in srgb, var(--color-coral) 12%, white)" />
        <line x1={20} y1={130} x2={300} y2={130} stroke="var(--color-borda)" />
        <polyline points={pts} fill="none" stroke="var(--color-verde)" strokeWidth={2.5} />
        <text x={24} y={126} fontSize={10} fill="var(--color-coral)">proteção fraca</text>
        <text x={298} y={139} fontSize={10} textAnchor="end" fill="var(--color-suave)">30 anos</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Anos para a proteção cair pela metade" valor={meiaVida} min={2} max={20} aoMudar={setMeiaVida} />
        <Deslizante rotulo="Anos entre as doses" valor={intervalo} min={2} max={30} aoMudar={setIntervalo} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Com {doses} {doses === 1 ? 'dose' : 'doses'} em 30 anos, a proteção mais baixa antes de cada reforço chega a <strong>{minimo.toFixed(0)}%</strong>.{' '}
        {minimo < LIMITE ? 'Ela entra na faixa vermelha: os reforços estão espaçados demais para essa vacina.' : 'Ela nunca entra na faixa vermelha: o intervalo está bom.'}{' '}
        É por isso que a vacina do tétano pede reforço a cada 10 anos. Modelo ilustrativo.
      </p>
    </div>
  )
}
