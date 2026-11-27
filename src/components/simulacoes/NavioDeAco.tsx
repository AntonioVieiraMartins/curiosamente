import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Navio: o aço é mais denso que a água, mas o casco OCO desloca muita água. Flutua enquanto o empuxo máximo ≥ peso total.
export default function NavioDeAco() {
  const [vol, setVol] = useState(200) // m³ do casco (capacidade de deslocar água)
  const [carga, setCarga] = useState(20) // toneladas
  const massaAco = 60 // toneladas de aço do casco
  const rho = 1000
  const massaTotal = (massaAco + carga) * 1000 // kg
  const volNecessario = massaTotal / rho // m³ de água a deslocar
  const flutua = volNecessario <= vol
  const calado = Math.min(volNecessario / vol, 1)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Um casco de aço de 60 toneladas</p>
      <svg viewBox="0 0 290 110" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Navio flutuando ou afundando">
        <rect x={10} y={60} width={270} height={44} fill="var(--color-azul)" fillOpacity="0.2" />
        <line x1={10} y1={60} x2={280} y2={60} stroke="var(--color-azul)" strokeWidth="2" />
        <path d={`M70 ${60 - 40 * (1 - calado)} H220 L205 ${60 - 40 * (1 - calado) + 40} H85 Z`} fill={flutua ? 'var(--color-coral)' : 'var(--color-borda)'} fillOpacity="0.8" transform={flutua ? '' : 'translate(0 22)'} />
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Volume do casco: ${vol} m³`} valor={vol} min={50} max={400} passo={10} cor="azul" aoMudar={setVol} />
        <Controle rotulo={`Carga: ${carga} t`} valor={carga} min={0} max={300} passo={10} cor="coral" aoMudar={setCarga} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Massa total: {massaAco} t de aço + {carga} t de carga = {massaAco + carga} t. Para flutuar, o navio precisa deslocar {br(volNecessario, 0)} m³ de água (1 m³ de água tem 1 tonelada). O casco desloca no máximo {vol} m³.{' '}
        {flutua ? `Flutua, com ${br(calado * 100, 0)}% do casco submerso.` : <strong>Afunda: faltou volume (ou sobrou carga).</strong>}
      </p>
    </div>
  )
}
