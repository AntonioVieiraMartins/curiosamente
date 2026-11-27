import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// f = μ · N: o atrito depende da superfície (μ) e do peso (N), não da área de contato
const superficies = [
  { nome: 'Gelo', mu: 0.1 },
  { nome: 'Madeira', mu: 0.4 },
  { nome: 'Borracha no asfalto seco', mu: 0.8 },
]

export default function SuperficiesEAtrito() {
  const [i, setI] = useState(1)
  const [m, setM] = useState(20)
  const mu = superficies[i].mu
  const N = m * 10
  const f = mu * N
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Atrito = μ × normal (valores aproximados)</p>
      <svg viewBox="0 0 290 90" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Bloco sobre a superfície escolhida">
        <rect x={10} y={62} width={270} height={14} fill="var(--color-borda)" />
        <rect x={110} y={62 - 14 - m / 4} width={70} height={14 + m / 4} rx={4} fill="var(--color-azul)" fillOpacity="0.5" />
        <line x1={110} y1={62 - 7 - m / 8} x2={110 - f / 3} y2={62 - 7 - m / 8} stroke="var(--color-coral)" strokeWidth="4" />
        <text x={10} y={14} fontSize="8" fill="var(--color-suave)">seta coral = atrito (opõe-se ao movimento)</text>
        <text x={145} y={86} fontSize="8" textAnchor="middle" fill="var(--color-suave)">{superficies[i].nome}</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Superfície
          <select value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3">
            {superficies.map((s, k) => (<option key={s.nome} value={k}>{s.nome} (μ ≈ {br(s.mu)})</option>))}
          </select>
        </label>
        <Controle rotulo={`Massa do bloco: ${m} kg`} valor={m} min={5} max={100} passo={5} cor="azul" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        N = m × g = {m} × 10 = {N} N. Atrito = {br(mu)} × {N} = <strong>{br(f, 0)} N</strong>. Mais peso aperta mais as superfícies e aumenta o atrito; uma superfície mais "grudenta" (μ maior) também.
      </p>
    </div>
  )
}
