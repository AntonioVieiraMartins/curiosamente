import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Diluição: a quantidade de soluto não muda, só o volume. C₁ × V₁ = C₂ × V₂.
export default function DiluirOSuco() {
  const [c1, setC1] = useState(200) // g/L de açúcar no concentrado
  const [v1, setV1] = useState(100) // mL de concentrado
  const [agua, setAgua] = useState(400) // mL de água
  const v2 = v1 + agua
  const c2 = (c1 * v1) / v2
  const gramas = (c1 * v1) / 1000
  const fmt = (v: number) => v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })
  const alt = (v: number) => (v / 1000) * 90
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Diluindo um suco concentrado</p>
      <svg viewBox="0 0 220 110" className="mx-auto mt-3 h-auto w-full max-w-[320px]" role="img" aria-label={`Concentrado de ${v1} mL vira ${v2} mL de suco`}>
        <rect x={20} y={10} width={60} height={92} rx={6} fill="var(--color-fundo)" stroke="var(--color-borda)" />
        <rect x={22} y={100 - alt(v1)} width={56} height={alt(v1)} fill="color-mix(in srgb, var(--color-amarelo-escuro) 85%, white)" />
        <text x={50} y={108} fontSize={9} textAnchor="middle" fill="var(--color-suave)">antes</text>
        <text x={110} y={60} fontSize={18} textAnchor="middle" fill="var(--color-texto)">→</text>
        <rect x={140} y={10} width={60} height={92} rx={6} fill="var(--color-fundo)" stroke="var(--color-borda)" />
        <rect x={142} y={100 - alt(v2)} width={56} height={alt(v2)} fill={`color-mix(in srgb, var(--color-amarelo-escuro) ${Math.max(10, Math.round((c2 / c1) * 85))}%, white)`} />
        <text x={170} y={108} fontSize={9} textAnchor="middle" fill="var(--color-suave)">depois</text>
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Concentração inicial (g/L)" valor={c1} min={50} max={400} passo={50} aoMudar={setC1} />
        <Deslizante rotulo="Concentrado (mL)" valor={v1} min={50} max={300} passo={50} aoMudar={setV1} />
        <Deslizante rotulo="Água acrescentada (mL)" valor={agua} min={0} max={700} passo={50} aoMudar={setAgua} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Há <strong>{fmt(gramas)} g de açúcar</strong> antes e depois: a água não tira açúcar nenhum. Mas eles se espalham em {v2} mL, e a concentração cai para <strong>{fmt(c2)} g/L</strong>. Conta: {c1} × {v1} = {fmt(c2)} × {v2}, ou seja, C₁ × V₁ = C₂ × V₂.
      </p>
    </div>
  )
}
