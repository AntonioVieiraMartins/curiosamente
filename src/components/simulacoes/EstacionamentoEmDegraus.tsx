import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { brl } from './financas'

// Estacionamento: R$ 8 na primeira hora, R$ 4 por hora que se inicia depois, teto de R$ 28 no dia (valores de exemplo)
const preco = (min: number) => (min <= 0 ? 0 : Math.min(8 + 4 * (Math.ceil(min / 60) - 1), 28))

export default function EstacionamentoEmDegraus() {
  const [min, setMin] = useState(130)
  const p = preco(min)
  const L = 300
  const A = 190
  const X = (m: number) => 36 + (m / 480) * (L - 46)
  const Y = (v: number) => A - 30 - (v / 32) * (A - 44)
  const horas = Array.from({ length: 8 }, (_, i) => i + 1)

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Estacionamento: o preço sobe em degraus</p>
      <svg viewBox={`0 0 ${L} ${A}`} className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Gráfico em degraus do preço do estacionamento pelo tempo">
        <line x1={36} y1={A - 30} x2={L - 8} y2={A - 30} stroke="var(--color-texto)" strokeWidth="1.2" />
        <line x1={36} y1={8} x2={36} y2={A - 30} stroke="var(--color-texto)" strokeWidth="1.2" />
        {[0, 8, 16, 24].map((v) => (
          <text key={v} x={32} y={Y(v) + 3} textAnchor="end" fontSize="8" fill="var(--color-suave)">{v}</text>
        ))}
        {horas.map((h) => (
          <g key={h}>
            <text x={X(h * 60)} y={A - 16} textAnchor="middle" fontSize="8" fill="var(--color-suave)">{h}h</text>
            <line x1={X((h - 1) * 60)} y1={Y(preco(h * 60 - 1))} x2={X(h * 60)} y2={Y(preco(h * 60 - 1))} stroke="var(--color-azul)" strokeWidth="2.5" />
            <circle cx={X((h - 1) * 60)} cy={Y(preco(h * 60 - 1))} r="3" fill="var(--color-fundo)" stroke="var(--color-azul)" strokeWidth="1.5" />
            <circle cx={X(h * 60)} cy={Y(preco(h * 60 - 1))} r="3" fill="var(--color-azul)" />
          </g>
        ))}
        <circle cx={X(min)} cy={Y(p)} r="5" fill="var(--color-coral)" />
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Tempo estacionado (minutos)" valor={min} min={0} max={480} passo={5} aoMudar={setMin} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {min} min → {min <= 0 ? 'nenhuma hora iniciada' : `${Math.ceil(min / 60)} hora(s) iniciada(s)`} → <strong>{brl(p)}</strong>. Passar 1 minuto de uma hora cheia já cobra a próxima.
      </p>
    </div>
  )
}
