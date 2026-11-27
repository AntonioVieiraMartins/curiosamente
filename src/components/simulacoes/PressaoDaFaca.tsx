import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Controle from './Controle'
import { br } from './formatoFisica'

// Pressão = força ÷ área: a mesma força pode ser suave ou cortante, dependendo da área
export default function PressaoDaFaca() {
  const [F, setF] = useState(50)
  const [A, setA] = useState(10) // cm²
  const p = F / (A / 10000) // Pa
  const kPa = p / 1000
  const larg = Math.max(4, Math.sqrt(A) * 10)
  const nivel = Math.min(kPa / 5000, 1)
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pressão: força ÷ área</p>
      <svg viewBox="0 0 290 100" className="mx-auto mt-3 w-full max-w-md rounded-2xl bg-fundo" role="img" aria-label="Objeto apertando uma superfície">
        <rect x={10} y={72} width={270} height={18} fill="var(--color-borda)" />
        <line x1={145} y1={8} x2={145} y2={46} stroke="var(--color-coral)" strokeWidth="3" />
        <rect x={145 - larg / 2} y={46} width={larg} height={26} fill="var(--color-azul)" fillOpacity="0.6" />
        <rect x={20} y={92} width={250 * nivel} height={5} rx={2} fill="var(--color-coral)" />
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Controle rotulo={`Força: ${F} N`} valor={F} min={10} max={500} passo={10} cor="coral" aoMudar={setF} />
        <Controle rotulo={`Área de contato: ${A} cm²`} valor={A} min={1} max={400} passo={1} cor="azul" aoMudar={setA} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        p = F ÷ A = {F} ÷ {br(A / 10000, 4)} m² = <strong>{p.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} Pa</strong> ({br(kPa, 0)} kPa). Com a mesma força, uma área pequena (faca afiada, ponta de prego) dá pressão enorme; uma área grande (sapato de neve) espalha o peso e dá pressão pequena.
      </p>
    </div>
  )
}
