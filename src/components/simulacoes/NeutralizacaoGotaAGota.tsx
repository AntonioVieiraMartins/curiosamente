import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Titulação: 20 mL de HCl 0,1 mol/L recebem NaOH 0,1 mol/L de 1 em 1 mL, com fenolftaleína.
// A neutralização completa acontece com 20 mL de base (mesma quantidade de H⁺ e OH⁻).
const ACIDO_ML = 20
const C = 0.1

export default function NeutralizacaoGotaAGota() {
  const [base, setBase] = useState(0)
  const molH = ACIDO_ML * C - base * C
  const volume = (ACIDO_ML + base) / 1000
  let ph: number
  if (Math.abs(molH) < 1e-9) ph = 7
  else if (molH > 0) ph = -Math.log10(molH / 1000 / volume)
  else ph = 14 + Math.log10(-molH / 1000 / volume)
  const rosa = ph > 8.2
  const estado = molH > 1e-9 ? 'Ainda sobra ácido: a fenolftaleína fica incolor.' : Math.abs(molH) < 1e-9 ? 'Ponto de equivalência: todo H⁺ encontrou um OH⁻ e virou água. Sobrou só sal (NaCl) e água.' : 'Passou do ponto: agora sobra base, e a fenolftaleína fica rosa.'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Neutralização gota a gota</p>
      <div className="mt-3 flex items-center gap-4">
        <svg viewBox="0 0 70 90" className="h-32 w-auto shrink-0" role="img" aria-label={rosa ? 'Líquido rosa' : 'Líquido incolor'}>
          <path d="M20 6 L50 6 L50 30 L66 84 L4 84 L20 30 Z" fill="var(--color-fundo)" stroke="var(--color-borda)" strokeWidth={2} />
          <path d={`M${14 - base * 0.2} 56 L${56 + base * 0.2} 56 L66 84 L4 84 Z`} fill={rosa ? 'color-mix(in srgb, var(--color-coral) 45%, white)' : 'var(--color-azul-claro)'} className="transition-all duration-500" />
        </svg>
        <div className="text-sm">
          <p>Ácido no frasco: <strong>{ACIDO_ML} mL de HCl</strong></p>
          <p>Base pingada: <strong>{base} mL de NaOH</strong></p>
          <p>pH agora: <strong>{ph.toFixed(1).replace('.', ',')}</strong></p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setBase((b) => Math.min(30, b + 1))} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white">Pingar 1 mL de base</button>
        <button type="button" onClick={() => setBase((b) => Math.min(30, b + 5))} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Pingar 5 mL</button>
        <button type="button" onClick={() => setBase(0)} className="min-h-11 rounded-full border-2 border-borda px-4 text-sm font-semibold">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {estado} Repare como o pH quase não muda no começo e dá um salto perto dos 20 mL. HCl + NaOH → NaCl + H₂O.
      </p>
    </div>
  )
}
