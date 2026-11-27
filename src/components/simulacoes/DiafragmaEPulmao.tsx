import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Modelo da lei de Boyle: gás preso, pressão × volume constante. Números ilustrativos (pulmão em repouso com cerca de 2.400 mL).
const V0 = 2400
export default function DiafragmaEPulmao() {
  const [c, setC] = useState(0) // 0 = diafragma relaxado, 100 = contraído
  const vol = V0 + (500 * c) / 100
  const queda = Math.round((1 - V0 / vol) * 100)
  const r = 26 + (c / 100) * 8
  const baixo = 100 + (c / 100) * 14
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Respirar é mudar o volume do peito</p>
      <svg viewBox="0 0 300 140" className="mt-3 w-full" role="img" aria-label="Pulmão que aumenta de tamanho quando o diafragma desce">
        <ellipse cx={150} cy={64} rx={r + 6} ry={r + 14} fill="var(--color-azul)" opacity={0.25} stroke="var(--color-azul)" strokeWidth={2} />
        <path d={`M 80 ${baixo} Q 150 ${baixo - 28} 220 ${baixo}`} fill="none" stroke="var(--color-coral)" strokeWidth={5} strokeLinecap="round" />
        <text x={228} y={baixo + 4} fontSize="10" fill="var(--color-suave)">diafragma</text>
        <text x={150} y={68} fontSize="11" textAnchor="middle" fill="var(--color-texto)">pulmão</text>
        <text x={150} y={20} fontSize="11" textAnchor="middle" fill="var(--color-suave)">{c > 5 ? 'ar entrando ↓' : 'ar parado'}</text>
      </svg>
      <Deslizante rotulo="Diafragma contraído (%)" valor={c} min={0} max={100} passo={10} aoMudar={setC} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Volume do pulmão: <strong>{Math.round(vol).toLocaleString('pt-BR')} mL</strong>. {queda > 0 ? `Se o ar ficasse preso, a pressão cairia uns ${queda}%. Como fica abaixo da pressão de fora, o ar entra até igualar.` : 'Sem mudança de volume, não há diferença de pressão e o ar não se move.'} Ao relaxar o diafragma, o processo se inverte e o ar sai.
      </p>
    </div>
  )
}
