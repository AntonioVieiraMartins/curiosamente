import { useState } from 'react'
import { cartao } from '../ui/estilos'

// Pilha de limão com um prego galvanizado (zinco) e uma moeda ou fio de cobre: cerca de 0,9 V cada (valor típico medido).
// Em série, as tensões se somam. Um LED vermelho precisa de uns 1,8 V para acender (e de corrente suficiente).
const V_LIMAO = 0.9
const LED = 1.8

export default function PilhaDeLimoes() {
  const [n, setN] = useState(1)
  const v = n * V_LIMAO
  const acende = v >= LED
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Pilha de limões ligada em série</p>
      <svg viewBox="0 0 300 90" className="mt-3 h-auto w-full" role="img" aria-label={`${n} limões, ${v.toFixed(1)} volts, LED ${acende ? 'aceso' : 'apagado'}`}>
        {Array.from({ length: n }, (_, k) => (
          <g key={k} transform={`translate(${12 + k * 46} 30)`}>
            <ellipse cx={20} cy={25} rx={20} ry={16} fill="var(--color-amarelo)" stroke="var(--color-amarelo-escuro)" />
            <rect x={8} y={2} width={4} height={22} fill="var(--color-suave)" />
            <rect x={28} y={2} width={4} height={22} fill="color-mix(in srgb, var(--color-coral) 60%, white)" />
          </g>
        ))}
        <circle cx={280} cy={24} r={10} fill={acende ? 'var(--color-coral)' : 'var(--color-fundo)'} stroke="var(--color-texto)" />
        <text x={280} y={48} fontSize={9} textAnchor="middle" fill="var(--color-suave)">LED</text>
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setN((x) => Math.max(1, x - 1))} className="h-11 w-11 rounded-full border border-borda" aria-label="Tirar um limão">−</button>
        <span className="font-semibold">{n} {n === 1 ? 'limão' : 'limões'}</span>
        <button type="button" onClick={() => setN((x) => Math.min(5, x + 1))} className="h-11 w-11 rounded-full border border-borda" aria-label="Pôr mais um limão">+</button>
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Tensão total: <strong>{v.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} V</strong>. {acende ? 'O LED acende (fraquinho): a corrente de um limão é muito pequena.' : `Ainda não acende: o LED precisa de cerca de ${LED.toLocaleString('pt-BR')} V.`} Em cada limão, o zinco do prego oxida e solta elétrons; o suco ácido conduz íons, e o cobre é o outro polo. A energia vem do zinco, e não do limão! Valores típicos.
      </p>
    </div>
  )
}
