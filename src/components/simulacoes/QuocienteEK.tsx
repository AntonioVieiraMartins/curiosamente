import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// H₂ + I₂ ⇌ 2 HI, com K = 50 (valor aproximado perto de 450 °C). Q = [HI]² / ([H₂][I₂]).
const K = 50

export default function QuocienteEK() {
  const [h2, setH2] = useState(0.1)
  const [i2, setI2] = useState(0.1)
  const [hi, setHi] = useState(0.5)
  const q = (hi * hi) / (h2 * i2)
  const fmt = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
  const perto = Math.abs(q - K) / K < 0.1
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Já chegou ao equilíbrio? Compare Q com K</p>
      <p className="mt-3 text-center font-serif text-xl">H₂ + I₂ ⇌ 2 HI  (K = {K})</p>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="[H₂] (mol/L)" valor={h2} min={0.05} max={1} passo={0.05} aoMudar={setH2} />
        <Deslizante rotulo="[I₂] (mol/L)" valor={i2} min={0.05} max={1} passo={0.05} aoMudar={setI2} />
        <Deslizante rotulo="[HI] (mol/L)" valor={hi} min={0.05} max={2} passo={0.05} aoMudar={setHi} />
      </div>
      <p className="mt-3 rounded-2xl bg-fundo p-4 text-center text-[15px]">
        Q = [HI]² ÷ ([H₂] × [I₂]) = {hi.toLocaleString('pt-BR')}² ÷ ({h2.toLocaleString('pt-BR')} × {i2.toLocaleString('pt-BR')}) = <strong>{fmt(q)}</strong>
      </p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {perto ? <><strong>Q ≈ K: a mistura está em equilíbrio.</strong> Ida e volta acontecem na mesma velocidade.</>
          : q < K ? <><strong>Q &lt; K:</strong> ainda há pouco produto. A reação anda para a <strong>direita</strong>, formando HI, até Q chegar a {K}.</>
          : <><strong>Q &gt; K:</strong> há produto demais. A reação anda para a <strong>esquerda</strong>, desfazendo HI, até Q cair para {K}.</>}
      </p>
    </div>
  )
}
