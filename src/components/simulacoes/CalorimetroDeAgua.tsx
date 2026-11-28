import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Calorímetro simples: queima-se 1 g de alimento sob uma lata com 200 g de água.
// q = m × c × ΔT, com c = 1 cal/(g·°C). Valores típicos por grama (Atwater), supondo que todo o calor vai para a água.
const ALIMENTOS = [
  { nome: 'Açúcar (carboidrato)', kcalPorG: 4 },
  { nome: 'Clara de ovo seca (proteína)', kcalPorG: 4 },
  { nome: 'Amendoim (rico em gordura)', kcalPorG: 6 },
  { nome: 'Óleo (gordura)', kcalPorG: 9 },
]
const AGUA = 200

export default function CalorimetroDeAgua() {
  const [i, setI] = useState(0)
  const a = ALIMENTOS[i]
  const cal = a.kcalPorG * 1000
  const dT = cal / AGUA
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Queimando 1 grama de alimento sob 200 g de água</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Alimento">
        {ALIMENTOS.map((x, k) => (
          <button key={x.nome} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`min-h-11 rounded-full border px-3 text-sm font-semibold ${k === i ? 'border-coral bg-coral text-white' : 'border-borda bg-superficie'}`}>{x.nome}</button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">A água esquentou</p><p className="font-serif text-xl">{dT} °C</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">Calor (q)</p><p className="font-serif text-xl">{cal.toLocaleString('pt-BR')} cal</p></div>
        <div className="rounded-2xl bg-fundo p-3"><p className="text-sm text-suave">No rótulo</p><p className="font-serif text-xl">{a.kcalPorG} kcal</p></div>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Conta: q = m × c × ΔT = {AGUA} g × 1 cal/(g·°C) × {dT} °C = {cal.toLocaleString('pt-BR')} cal = {a.kcalPorG} kcal. As "calorias" dos rótulos são, na verdade, <strong>quilocalorias</strong>. As gorduras soltam mais que o dobro de energia por grama que os carboidratos e as proteínas. Num experimento caseiro, parte do calor se perde no ar, e o resultado sai menor.
      </p>
    </div>
  )
}
