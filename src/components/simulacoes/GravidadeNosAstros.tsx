import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// g = G·M ÷ R²: depende da massa e do raio do astro. Valores aproximados.
const G = 6.674e-11
const astros = [
  { nome: 'Mercúrio', M: 3.3e23, R: 2.44e6 },
  { nome: 'Vênus', M: 4.87e24, R: 6.05e6 },
  { nome: 'Terra', M: 5.97e24, R: 6.371e6 },
  { nome: 'Lua', M: 7.35e22, R: 1.737e6 },
  { nome: 'Marte', M: 6.42e23, R: 3.39e6 },
]

export default function GravidadeNosAstros() {
  const [i, setI] = useState(2)
  const [m, setM] = useState(60)
  const a = astros[i]
  const g = (G * a.M) / (a.R * a.R)
  const gTerra = (G * astros[2].M) / (astros[2].R * astros[2].R)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">g = G·M ÷ R² em cada astro</p>
      <svg viewBox="0 0 290 70" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Barras da gravidade em cada astro">
        {astros.map((s, k) => {
          const gg = (G * s.M) / (s.R * s.R)
          const h = (gg / 10) * 45
          return (
            <g key={s.nome}>
              <rect x={20 + k * 52} y={55 - h} width={34} height={h} rx={3} fill="var(--color-azul)" fillOpacity={k === i ? 0.85 : 0.35} />
              <text x={37 + k * 52} y={66} fontSize="8" textAnchor="middle" fill="var(--color-suave)">{s.nome}</text>
            </g>
          )
        })}
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Astro
          <select value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3">
            {astros.map((s, k) => (<option key={s.nome} value={k}>{s.nome}</option>))}
          </select>
        </label>
        <Controle rotulo={`Sua massa: ${m} kg`} valor={m} min={30} max={100} passo={5} cor="coral" aoMudar={setM} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Em {a.nome}: g ≈ <strong>{br(g, 2)} m/s²</strong> ({br(g / gTerra, 2)} vez(es) a da Terra). Seu peso lá: {br(m * g, 0)} N. A sua massa continua {m} kg.
      </p>
    </div>
  )
}
