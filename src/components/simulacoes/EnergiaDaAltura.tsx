import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Energia potencial gravitacional: Ep = m · g · h
const lugares = [
  { nome: 'Terra', g: 9.8 },
  { nome: 'Lua', g: 1.6 },
  { nome: 'Marte', g: 3.7 },
]

export default function EnergiaDaAltura() {
  const [m, setM] = useState(10)
  const [h, setH] = useState(5)
  const [i, setI] = useState(0)
  const g = lugares[i].g
  const Ep = m * g * h
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Energia potencial gravitacional: m · g · h</p>
      <svg viewBox="0 0 290 120" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Corpo a uma altura h acima do chão">
        <line x1={10} y1={108} x2={280} y2={108} stroke="var(--color-texto)" strokeOpacity="0.4" />
        <circle cx={145} cy={108 - h * 12 - 8} r={8} fill="var(--color-azul)" />
        <line x1={175} y1={108} x2={175} y2={108 - h * 12 - 8} stroke="var(--color-verde)" strokeWidth="2" />
        <text x={180} y={104 - (h * 12) / 2} fontSize="8" fill="var(--color-suave)">h = {h} m</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Controle rotulo={`Massa: ${m} kg`} valor={m} min={1} max={50} passo={1} cor="azul" aoMudar={setM} />
        <Controle rotulo={`Altura: ${h} m`} valor={h} min={1} max={8} passo={1} cor="verde" aoMudar={setH} />
        <label className="block text-sm font-semibold">Onde
          <select value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3">
            {lugares.map((l, k) => (<option key={l.nome} value={k}>{l.nome} (g = {br(l.g)})</option>))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Ep = {m} × {br(g)} × {h} = <strong>{br(Ep, 0)} J</strong>. Essa é a energia que fica "guardada" na altura e que vira movimento se o corpo cair. A altura é medida a partir de um nível de referência que a gente escolhe.
      </p>
    </div>
  )
}
