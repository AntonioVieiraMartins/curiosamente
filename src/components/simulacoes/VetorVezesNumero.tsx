import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Multiplicar um vetor por um número k estica (|k| > 1), encolhe (|k| < 1) e inverte o sentido (k < 0)
export default function VetorVezesNumero() {
  const [k, setK] = useState(2)
  const u = { x: 2, y: 1 }
  const E = 25
  const X = (x: number) => 150 + x * E
  const Y = (y: number) => 100 - y * E

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">k · u: esticar, encolher e inverter</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Vetor u e o vetor ${k} vezes u`}>
        <defs>
          <marker id="vk1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-azul)" /></marker>
          <marker id="vk2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-coral)" /></marker>
        </defs>
        <line x1={0} y1={100} x2={300} y2={100} stroke="var(--color-borda)" />
        <line x1={150} y1={0} x2={150} y2={200} stroke="var(--color-borda)" />
        <line x1={X(0)} y1={Y(0)} x2={X(k * u.x)} y2={Y(k * u.y)} stroke="var(--color-coral)" strokeWidth={3} markerEnd="url(#vk2)" />
        <line x1={X(0)} y1={Y(0)} x2={X(u.x)} y2={Y(u.y)} stroke="var(--color-azul)" strokeWidth={3} markerEnd="url(#vk1)" />
      </svg>
      <div className="mt-3"><Deslizante rotulo="k" valor={k} min={-3} max={3} passo={0.5} aoMudar={setK} /></div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        u = (2, 1) em azul. {String(k).replace('.', ',')} · u = (<strong>{String(k * 2).replace('.', ',')}</strong>, <strong>{String(k * 1).replace('.', ',')}</strong>) em coral. {k === 0 ? 'k = 0: vira o vetor nulo, só um ponto.' : Math.abs(k) > 1 ? 'Esticou.' : Math.abs(k) < 1 ? 'Encolheu.' : 'Mesmo tamanho.'} {k < 0 ? 'O sinal negativo inverte o sentido, mantendo a direção.' : ''}
      </p>
    </div>
  )
}
