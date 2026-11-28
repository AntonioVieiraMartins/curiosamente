import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Ácido + base → sal + água. O ânion vem do ácido (troca o final do nome) e o cátion vem da base.
const ACIDOS = [
  { nome: 'ácido clorídrico', formula: 'HCl', anion: 'cloreto', simb: 'Cl', carga: 1, h: 1 },
  { nome: 'ácido sulfúrico', formula: 'H₂SO₄', anion: 'sulfato', simb: 'SO₄', carga: 2, h: 2 },
  { nome: 'ácido nítrico', formula: 'HNO₃', anion: 'nitrato', simb: 'NO₃', carga: 1, h: 1 },
  { nome: 'ácido carbônico', formula: 'H₂CO₃', anion: 'carbonato', simb: 'CO₃', carga: 2, h: 2 },
]
const BASES = [
  { nome: 'hidróxido de sódio', formula: 'NaOH', cation: 'sódio', simb: 'Na', carga: 1 },
  { nome: 'hidróxido de cálcio', formula: 'Ca(OH)₂', cation: 'cálcio', simb: 'Ca', carga: 2 },
  { nome: 'hidróxido de magnésio', formula: 'Mg(OH)₂', cation: 'magnésio', simb: 'Mg', carga: 2 },
  { nome: 'hidróxido de potássio', formula: 'KOH', cation: 'potássio', simb: 'K', carga: 1 },
]
const baixo: Record<string, string> = { '2': '₂', '3': '₃' }
const mdc = (a: number, b: number): number => (b === 0 ? a : mdc(b, a % b))
const grupo = (s: string, n: number) => (n === 1 ? s : s.length > 2 ? `(${s})${baixo[n]}` : `${s}${baixo[n]}`)

export default function MontarOSal() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const ac = ACIDOS[a]
  const ba = BASES[b]
  // quantos de cada íon: as cargas se cruzam e simplificam
  const m = mdc(ac.carga, ba.carga)
  const nCation = ac.carga / m
  const nAnion = ba.carga / m
  const sal = `${grupo(ba.simb, nCation)}${grupo(ac.simb, nAnion)}`
  const agua = ba.carga * nCation
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte o sal: ácido + base</p>
      <p className="mt-3 text-sm font-semibold">Ácido</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Ácido">
        {ACIDOS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === a} onClick={() => setA(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === a ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>{x.formula}</button>
        ))}
      </div>
      <p className="mt-2 text-sm font-semibold">Base</p>
      <div className="mt-1 flex flex-wrap gap-2" role="group" aria-label="Base">
        {BASES.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === b} onClick={() => setB(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === b ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.formula}</button>
        ))}
      </div>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-center font-serif text-xl">
        {nAnion > 1 ? nAnion : ''}{ac.formula} + {nCation > 1 ? nCation : ''}{ba.formula} → <strong>{sal}</strong> + {agua > 1 ? agua : ''}H₂O
      </p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        O sal é o <strong>{ac.anion} de {ba.cation}</strong> ({sal}). O ânion {ac.anion} vem do {ac.nome} e tem carga {ac.carga === 1 ? '−1' : '−2'}; o cátion {ba.cation} vem da base e tem carga +{ba.carga}. Para o sal ficar neutro, entram {nCation} {nCation === 1 ? 'cátion' : 'cátions'} e {nAnion} {nAnion === 1 ? 'ânion' : 'ânions'}. Na neutralização completa, formam-se {agua} {agua === 1 ? 'molécula' : 'moléculas'} de água para cada unidade de sal.
      </p>
    </div>
  )
}
