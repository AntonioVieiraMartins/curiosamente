import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Potenciais padrão de redução (V, a 25 °C). Na pilha, quem tem o menor potencial oxida (ânodo) e o maior se reduz (cátodo).
const METAIS = [
  { s: 'Mg', nome: 'magnésio', e: -2.37, carga: 2 },
  { s: 'Al', nome: 'alumínio', e: -1.66, carga: 3 },
  { s: 'Zn', nome: 'zinco', e: -0.76, carga: 2 },
  { s: 'Fe', nome: 'ferro', e: -0.44, carga: 2 },
  { s: 'Cu', nome: 'cobre', e: 0.34, carga: 2 },
  { s: 'Ag', nome: 'prata', e: 0.8, carga: 1 },
]

export default function PilhaDeDaniell() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(4)
  const m1 = METAIS[a]
  const m2 = METAIS[b]
  const anodo = m1.e < m2.e ? m1 : m2
  const catodo = m1.e < m2.e ? m2 : m1
  const ddp = catodo.e - anodo.e
  const fmt = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const seletor = (rot: string, v: number, set: (n: number) => void) => (
    <div>
      <p className="text-sm font-semibold">{rot}</p>
      <div className="mt-1 flex flex-wrap gap-1" role="group" aria-label={rot}>
        {METAIS.map((m, k) => (
          <button key={m.s} type="button" aria-pressed={k === v} onClick={() => set(k)} className={`min-h-11 min-w-11 rounded-full border px-2 font-mono text-sm font-semibold ${k === v ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{m.s}</button>
        ))}
      </div>
    </div>
  )
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Monte a sua pilha com dois metais</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {seletor('Metal do copo 1', a, setA)}
        {seletor('Metal do copo 2', b, setB)}
      </div>
      <svg viewBox="0 0 300 110" className="mt-3 h-auto w-full" role="img" aria-label={a === b ? 'Mesmos metais: sem corrente' : `Ânodo de ${anodo.nome}, cátodo de ${catodo.nome}`}>
        <rect x={20} y={40} width={90} height={60} rx={6} fill="var(--color-azul-claro)" stroke="var(--color-borda)" />
        <rect x={190} y={40} width={90} height={60} rx={6} fill="var(--color-azul-claro)" stroke="var(--color-borda)" />
        <rect x={55} y={20} width={18} height={70} fill="var(--color-amarelo-escuro)" />
        <rect x={227} y={20} width={18} height={70} fill="color-mix(in srgb, var(--color-coral) 60%, white)" />
        <path d="M95 55 Q150 20 205 55" fill="none" stroke="var(--color-suave)" strokeWidth={8} opacity={0.4} />
        <text x={150} y={34} fontSize={9} textAnchor="middle" fill="var(--color-suave)">ponte salina</text>
        <polyline points="64,20 64,8 236,8 236,20" fill="none" stroke="var(--color-texto)" strokeWidth={1.5} />
        <rect x={130} y={0} width={40} height={16} rx={3} fill="var(--color-superficie)" stroke="var(--color-texto)" />
        <text x={150} y={11} fontSize={9} textAnchor="middle" fill="var(--color-texto)">{a === b ? '0,00 V' : `${fmt(ddp)} V`}</text>
        <text x={64} y={106} fontSize={10} textAnchor="middle" fill="var(--color-texto)">{m1.s}</text>
        <text x={236} y={106} fontSize={10} textAnchor="middle" fill="var(--color-texto)">{m2.s}</text>
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {a === b
          ? 'Com o mesmo metal nos dois copos, não há diferença de potencial: nenhuma corrente.'
          : <>O <strong>{anodo.nome}</strong> ({fmt(anodo.e)} V) tem menor potencial de redução: ele <strong>oxida</strong> (perde elétrons) e é o <strong>ânodo</strong>, o polo negativo. O <strong>{catodo.nome}</strong> ({fmt(catodo.e)} V) recebe os elétrons e se <strong>reduz</strong>: é o <strong>cátodo</strong>, o polo positivo. ddp = {fmt(catodo.e)} − ({fmt(anodo.e)}) = <strong>{fmt(ddp)} V</strong>. Os elétrons andam pelo fio do ânodo para o cátodo.</>}
      </p>
    </div>
  )
}
