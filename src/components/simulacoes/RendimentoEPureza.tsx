import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// CaCO₃ → CaO + CO₂ (fabricação da cal). 100 g de CaCO₃ puro dariam 56 g de CaO.
export default function RendimentoEPureza() {
  const [calcario, setCalcario] = useState(1000)
  const [pureza, setPureza] = useState(80)
  const [rendimento, setRendimento] = useState(90)
  const puro = (calcario * pureza) / 100
  const teorico = (puro * 56) / 100
  const real = (teorico * rendimento) / 100
  const fmt = (v: number) => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Fazendo cal: pureza e rendimento</p>
      <p className="mt-3 text-center font-serif text-xl">CaCO₃ → CaO + CO₂</p>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Calcário (g)" valor={calcario} min={100} max={2000} passo={100} aoMudar={setCalcario} />
        <Deslizante rotulo="Pureza (%)" valor={pureza} min={50} max={100} passo={5} aoMudar={setPureza} />
        <Deslizante rotulo="Rendimento (%)" valor={rendimento} min={50} max={100} passo={5} aoMudar={setRendimento} />
      </div>
      <ol className="mt-3 space-y-1 text-[15px]">
        <li>1. CaCO₃ de verdade no calcário: {fmt(calcario)} × {pureza}% = <strong>{fmt(puro)} g</strong></li>
        <li>2. Pela equação, 100 g de CaCO₃ dão 56 g de CaO: {fmt(puro)} × 56 ÷ 100 = <strong>{fmt(teorico)} g</strong> (o máximo teórico)</li>
        <li>3. Com rendimento de {rendimento}%: {fmt(teorico)} × {rendimento}% = <strong>{fmt(real)} g de cal</strong></li>
      </ol>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        A <strong>pureza</strong> diz quanto da matéria-prima é a substância que reage (o resto é areia, barro...). O <strong>rendimento</strong> diz quanto do produto máximo se consegue de verdade, porque há perdas e reações incompletas. As duas porcentagens se multiplicam.
      </p>
    </div>
  )
}
