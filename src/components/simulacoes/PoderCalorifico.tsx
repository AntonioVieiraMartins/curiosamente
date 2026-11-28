import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Poder calorífico inferior aproximado (MJ por kg) e CO₂ emitido na queima completa (kg por kg de combustível).
const COMBUSTIVEIS = [
  { nome: 'Hidrogênio', mj: 120, co2: 0, origem: 'pode ser renovável (hidrogênio verde)' },
  { nome: 'Gás natural (metano)', mj: 50, co2: 2.75, origem: 'fóssil' },
  { nome: 'GLP (gás de cozinha)', mj: 46, co2: 3.0, origem: 'fóssil' },
  { nome: 'Gasolina', mj: 44, co2: 3.1, origem: 'fóssil' },
  { nome: 'Diesel', mj: 43, co2: 3.15, origem: 'fóssil' },
  { nome: 'Etanol', mj: 27, co2: 1.9, origem: 'renovável (cana)' },
  { nome: 'Carvão mineral', mj: 25, co2: 2.4, origem: 'fóssil' },
  { nome: 'Lenha seca', mj: 15, co2: 1.7, origem: 'renovável, se reflorestada' },
]

export default function PoderCalorifico() {
  const [i, setI] = useState(3)
  const c = COMBUSTIVEIS[i]
  const max = 120
  const co2PorMJ = c.co2 / c.mj
  const fmt = (n: number, d = 1) => n.toLocaleString('pt-BR', { maximumFractionDigits: d })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanta energia em 1 kg de combustível?</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Combustível">
        {COMBUSTIVEIS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-azul bg-azul text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        <div>
          <p className="text-sm font-semibold">Energia: {c.mj} MJ por kg</p>
          <div className="h-4 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${(c.mj / max) * 100}%`, background: 'var(--color-amarelo-escuro)' }} /></div>
        </div>
        <div>
          <p className="text-sm font-semibold">CO₂ na queima: {fmt(c.co2, 2)} kg por kg</p>
          <div className="h-4 overflow-hidden rounded-full bg-fundo"><div className="h-full" style={{ width: `${(c.co2 / 3.2) * 100}%`, background: 'var(--color-coral)' }} /></div>
        </div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        <strong>{c.nome}</strong> ({c.origem}): {c.mj} MJ por kg. {c.co2 > 0 ? <>Solta cerca de {fmt(co2PorMJ * 1000, 0)} g de CO₂ para cada MJ de energia.</> : 'Na queima, o hidrogênio forma só água.'} 1 MJ é mais ou menos a energia para aquecer 3 litros de água de 20 °C até ferver. Repare: a massa de CO₂ pode passar da massa do combustível, porque o oxigênio do ar entra na conta. Valores aproximados.
      </p>
    </div>
  )
}
