import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Fermento químico: bicarbonato (base) + um ácido em pó, na massa úmida e no calor, soltam CO₂.
// Só bicarbonato, sem ácido, solta pouco gás e deixa gosto de sabão. Modelo ilustrativo.
export default function FermentoNoBolo() {
  const [bicarb, setBicarb] = useState(1)
  const [acido, setAcido] = useState(true)
  const [forno, setForno] = useState(false)
  const gas = forno ? (acido ? bicarb : bicarb * 0.4) : acido ? bicarb * 0.3 : 0
  const altura = 30 + Math.min(3, gas) * 18
  const sabao = bicarb > 2 || (!acido && bicarb > 0)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Por que o bolo cresce?</p>
      <svg viewBox="0 0 200 110" className="mx-auto mt-3 h-auto w-full max-w-[280px]" role="img" aria-label={`Bolo com altura ${Math.round(altura)}`}>
        <rect x={40} y={100 - altura} width={120} height={altura} rx={10} fill="color-mix(in srgb, var(--color-amarelo-escuro) 45%, white)" stroke="var(--color-amarelo-escuro)" />
        {Array.from({ length: Math.round(gas * 6) }, (_, k) => <circle key={k} cx={52 + ((k * 37) % 96)} cy={100 - altura + 10 + ((k * 23) % Math.max(10, altura - 20))} r={3} fill="var(--color-superficie)" stroke="var(--color-borda)" />)}
        <rect x={30} y={100} width={140} height={6} rx={2} fill="var(--color-suave)" />
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">Colheres de bicarbonato:</span>
        <button type="button" aria-label="Menos bicarbonato" onClick={() => setBicarb((b) => Math.max(0, b - 1))} className="h-11 w-11 rounded-full border border-borda">−</button>
        <span className="w-6 text-center font-semibold">{bicarb}</span>
        <button type="button" aria-label="Mais bicarbonato" onClick={() => setBicarb((b) => Math.min(4, b + 1))} className="h-11 w-11 rounded-full border border-borda">+</button>
      </div>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={acido} onChange={(e) => setAcido(e.target.checked)} className="h-5 w-5 accent-[var(--color-azul)]" />
        Com um ácido junto (o fermento em pó já traz; ou iogurte, limão)
      </label>
      <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={forno} onChange={(e) => setForno(e.target.checked)} className="h-5 w-5 accent-[var(--color-coral)]" />
        Levar ao forno quente
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {bicarb === 0 ? 'Sem bicarbonato, não há gás: o bolo fica baixo e pesado.' : <>O bicarbonato reage com o ácido e solta <strong>gás carbônico</strong>: NaHCO₃ + ácido → sal + água + CO₂. As bolhas ficam presas na massa, e o calor do forno as faz crescer até a massa firmar. {forno ? '' : 'Ainda fora do forno, só uma parte reagiu. '}{!acido ? 'Sem ácido, o bicarbonato só se decompõe no calor, solta menos gás e deixa a massa amarelada. ' : ''}{sabao ? 'Bicarbonato em excesso deixa gosto de sabão (sobra base).' : ''}</>} Modelo ilustrativo.
      </p>
    </div>
  )
}
