import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Vinagre + bicarbonato: NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂.
// 4,2 g de bicarbonato (0,05 mol) soltam 2,2 g de CO₂. Frasco aberto: o gás escapa. Frasco fechado com tampa rígida: a massa se mantém.
// (Com um balão que infla, o empuxo do ar faria a balança marcar um pouco menos, por isso usamos tampa.)
const INICIAL = 154.2 // frasco + vinagre + bicarbonato, em gramas (valores ilustrativos)
const CO2 = 2.2

export default function BalancaDeLavoisier() {
  const [fechado, setFechado] = useState(false)
  const [reagiu, setReagiu] = useState(false)
  const massa = reagiu && !fechado ? INICIAL - CO2 : INICIAL
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">A balança de Lavoisier: vinagre + bicarbonato</p>
      <svg viewBox="0 0 220 130" className="mx-auto mt-3 h-auto w-full max-w-[300px]" role="img" aria-label={`Balança marcando ${massa.toFixed(1)} gramas`}>
        <rect x={40} y={104} width={140} height={18} rx={4} fill="var(--color-fundo)" stroke="var(--color-borda)" />
        <text x={110} y={117} fontSize={12} textAnchor="middle" fontWeight={700} fill="var(--color-texto)">{massa.toFixed(1).replace('.', ',')} g</text>
        <path d="M88 100 L88 60 L80 40 L140 40 L132 60 L132 100 Z" fill="var(--color-azul-claro)" stroke="var(--color-azul)" />
        <path d="M84 40 L136 40" stroke="var(--color-azul)" />
        {fechado && <rect x={82} y={30} width={56} height={10} rx={3} fill="var(--color-coral)" />}
        {reagiu && !fechado && [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={95 + k * 8} cy={30 - (k % 2) * 10} r={3} fill="none" stroke="var(--color-suave)" />)}
        {reagiu && [0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={94 + k * 6} cy={80 - (k % 3) * 8} r={2.5} fill="var(--color-superficie)" stroke="var(--color-azul)" />)}
      </svg>
      <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={fechado} onChange={(e) => { setFechado(e.target.checked); setReagiu(false) }} className="h-5 w-5 accent-[var(--color-coral)]" />
        Fechar o frasco com uma tampa bem firme
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => setReagiu(true)} disabled={reagiu} className="min-h-11 rounded-full bg-azul px-4 text-sm font-semibold text-white disabled:opacity-50">Misturar</button>
        <button type="button" onClick={() => setReagiu(false)} className="min-h-11 rounded-full border-2 border-azul px-4 text-sm font-semibold text-azul">Recomeçar</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {!reagiu ? 'Antes de misturar: a balança marca a massa do frasco com tudo dentro. O que vai acontecer com o número?' : fechado ? <>A massa <strong>não mudou</strong>. O gás carbônico ficou preso dentro do frasco (a pressão lá dentro aumenta, por isso a tampa precisa ser firme). Nada sumiu: os átomos só se rearrumaram. É a lei de Lavoisier.</> : <>A massa <strong>caiu {CO2.toLocaleString('pt-BR')} g</strong>. Parece que algo sumiu, mas foi o gás carbônico que escapou para o ar. Se o frasco estivesse fechado, a balança não mudaria.</>}{' '}
        Valores ilustrativos.
      </p>
    </div>
  )
}
