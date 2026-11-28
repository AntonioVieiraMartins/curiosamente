import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Energias de ligação médias (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 431, O=O 498, O–H 463, N≡N 945, N–H 391, C–H 413, C=O (no CO₂) 799.
const REACOES = [
  { eq: 'H₂ + Cl₂ → 2 HCl', quebra: [['1 H–H', 436], ['1 Cl–Cl', 243]], forma: [['2 H–Cl', 862]] },
  { eq: '2 H₂ + O₂ → 2 H₂O (vapor)', quebra: [['2 H–H', 872], ['1 O=O', 498]], forma: [['4 O–H', 1852]] },
  { eq: 'N₂ + 3 H₂ → 2 NH₃', quebra: [['1 N≡N', 945], ['3 H–H', 1308]], forma: [['6 N–H', 2346]] },
  { eq: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O (vapor)', quebra: [['4 C–H', 1652], ['2 O=O', 996]], forma: [['2 C=O', 1598], ['4 O–H', 1852]] },
] as const

export default function EnergiaDeLigacao() {
  const [i, setI] = useState(0)
  const r = REACOES[i]
  const gasto = r.quebra.reduce((s, [, v]) => s + v, 0)
  const ganho = r.forma.reduce((s, [, v]) => s + v, 0)
  const dH = gasto - ganho
  const max = Math.max(gasto, ganho)
  const barra = (v: number, cor: string) => <div className="h-4 rounded-full" style={{ width: `${(v / max) * 100}%`, background: cor }} />
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quebrar custa, formar rende</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Reação">
        {REACOES.map((x, k) => (
          <button key={x.eq} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.eq}</button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        <div>
          <p className="text-sm font-semibold">Energia gasta para quebrar: {r.quebra.map(([n, v]) => `${n} (${v})`).join(' + ')} = {gasto.toLocaleString('pt-BR')} kJ</p>
          {barra(gasto, 'var(--color-azul)')}
        </div>
        <div>
          <p className="text-sm font-semibold">Energia liberada ao formar: {r.forma.map(([n, v]) => `${n} (${v})`).join(' + ')} = {ganho.toLocaleString('pt-BR')} kJ</p>
          {barra(ganho, 'var(--color-coral)')}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        ΔH ≈ {gasto.toLocaleString('pt-BR')} − {ganho.toLocaleString('pt-BR')} = <strong>{dH.toLocaleString('pt-BR')} kJ</strong>. {dH < 0 ? 'Formar as ligações novas rende mais do que custou quebrar as velhas: sobra energia, e a reação é exotérmica.' : 'Custou mais quebrar do que rendeu formar: a reação é endotérmica.'} Valores médios de energia de ligação, por isso o resultado é aproximado.
      </p>
    </div>
  )
}
