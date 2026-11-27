import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Áreas totais aproximadas (cm²) de cada tipo de vaso, ordem de grandeza de livros de fisiologia. Vazão de 5 L/min ≈ 83 cm³/s.
const vasos = [
  { nome: 'Aorta', area: 2.5 },
  { nome: 'Artérias pequenas', area: 20 },
  { nome: 'Arteríolas', area: 40 },
  { nome: 'Capilares', area: 2500 },
  { nome: 'Vênulas', area: 250 },
  { nome: 'Veias', area: 80 },
  { nome: 'Veia cava', area: 8 },
]
const VAZAO = 83

export default function FluxoNosVasos() {
  const [i, setI] = useState(0)
  const v = vasos[i]
  const vel = VAZAO / v.area
  const botao = 'min-h-[44px] rounded-full border border-borda px-3 text-[14px] font-semibold text-suave'
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Velocidade do sangue em cada vaso</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {vasos.map((x, k) => (
          <button key={x.nome} type="button" onClick={() => setI(k)} className={`${botao} ${k === i ? 'bg-fundo text-texto' : ''}`}>{x.nome}</button>
        ))}
      </div>
      <div className="mt-3 h-6 overflow-hidden rounded-full bg-fundo" role="img" aria-label={`Área total: ${v.area} centímetros quadrados`}>
        <div className="h-full" style={{ width: `${Math.max(1.5, (v.area / 2500) * 100)}%`, background: 'var(--color-azul)' }} />
      </div>
      <p className="mt-1 text-sm text-suave">A barra mostra a área total por onde o sangue passa.</p>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        {v.nome}: área total de cerca de <strong>{v.area.toLocaleString('pt-BR')} cm²</strong>. Com 83 cm³ de sangue por segundo, a velocidade é 83 ÷ {v.area.toLocaleString('pt-BR')} ≈ <strong>{vel >= 1 ? `${vel.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} cm/s` : `${(vel * 10).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mm/s`}</strong>. Valores aproximados.
      </p>
    </div>
  )
}
