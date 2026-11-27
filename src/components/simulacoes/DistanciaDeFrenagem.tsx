import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Frear: a única força horizontal é o atrito, então a = μ·g e d = v² ÷ (2·μ·g)
const pisos = [
  { nome: 'Asfalto seco', mu: 0.8 },
  { nome: 'Asfalto molhado', mu: 0.4 },
  { nome: 'Gelo', mu: 0.1 },
]

export default function DistanciaDeFrenagem() {
  const [kmh, setKmh] = useState(60)
  const [i, setI] = useState(0)
  const v = kmh / 3.6
  const mu = pisos[i].mu
  const d = (v * v) / (2 * mu * 9.8)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Distância de frenagem (rodas travadas)</p>
      <svg viewBox="0 0 290 60" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Distância até o carro parar">
        <rect x={8} y={36} width={274} height={4} fill="var(--color-borda)" />
        <rect x={8} y={22} width={22} height={14} rx={3} fill="var(--color-azul)" />
        <rect x={30} y={29} width={Math.min(d, 150) * 1.7} height={4} fill="var(--color-coral)" />
        <text x={8} y={56} fontSize="8" fill="var(--color-suave)">escala cortada em 150 m</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Velocidade: ${kmh} km/h`} valor={kmh} min={20} max={120} passo={10} cor="azul" aoMudar={setKmh} />
        <label className="block text-sm font-semibold">Pista
          <select value={i} onChange={(e) => setI(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded-xl border border-borda bg-superficie px-3">
            {pisos.map((p, k) => (<option key={p.nome} value={k}>{p.nome} (μ ≈ {br(p.mu)})</option>))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {kmh} km/h = {br(v)} m/s. d = v² ÷ (2 × μ × g) = <strong>{br(d, 0)} m</strong> até parar. Dobrar a velocidade multiplica a distância por 4. Isso não conta o tempo de reação do motorista, que ainda soma metros antes do freio.
      </p>
    </div>
  )
}
