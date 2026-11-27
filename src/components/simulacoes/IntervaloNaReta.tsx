import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Intervalos reais: bolinha fechada inclui a ponta, aberta exclui
const tipos = [
  { nome: 'Fechado [a, b]', fa: true, fb: true },
  { nome: 'Aberto (a, b)', fa: false, fb: false },
  { nome: 'Semiaberto [a, b)', fa: true, fb: false },
  { nome: 'Semiaberto (a, b]', fa: false, fb: true },
]

export default function IntervaloNaReta() {
  const [t, setT] = useState(0)
  const [a, setA] = useState(-2)
  const [b, setB] = useState(3)
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  const { fa, fb } = tipos[t]
  const x = (v: number) => 150 + v * 24
  const botao = (ativo: boolean) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${ativo ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Intervalos na reta</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tipos.map((x2, i) => <button key={x2.nome} type="button" className={botao(i === t)} onClick={() => setT(i)}>{x2.nome}</button>)}
      </div>
      <svg viewBox="0 0 300 80" className="mt-3 w-full" role="img" aria-label={`Intervalo de ${lo} a ${hi}`}>
        <line x1={10} y1={45} x2={290} y2={45} stroke="var(--color-suave)" strokeWidth={2} />
        {Array.from({ length: 11 }, (_, i) => i - 5).map((v) => (
          <g key={v}>
            <line x1={x(v)} y1={41} x2={x(v)} y2={49} stroke="var(--color-suave)" />
            <text x={x(v)} y={66} textAnchor="middle" fontSize="10" fill="var(--color-suave)">{v}</text>
          </g>
        ))}
        <line x1={x(lo)} y1={45} x2={x(hi)} y2={45} stroke="var(--color-verde)" strokeWidth={6} />
        <circle cx={x(lo)} cy={45} r={6} fill={fa ? 'var(--color-verde)' : 'var(--color-superficie)'} stroke="var(--color-verde)" strokeWidth={2.5} />
        <circle cx={x(hi)} cy={45} r={6} fill={fb ? 'var(--color-verde)' : 'var(--color-superficie)'} stroke="var(--color-verde)" strokeWidth={2.5} />
      </svg>
      <Deslizante rotulo="Extremo a" valor={a} min={-5} max={5} passo={1} aoMudar={setA} />
      <Deslizante rotulo="Extremo b" valor={b} min={-5} max={5} passo={1} aoMudar={setB} />
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Notação: <strong>{fa ? '[' : '('}{lo}, {hi}{fb ? ']' : ')'}</strong>. Em desigualdades: {lo} {fa ? '≤' : '<'} x {fb ? '≤' : '<'} {hi}.
        <br />
        Bolinha cheia inclui o extremo; bolinha vazia não inclui.
      </p>
    </div>
  )
}
