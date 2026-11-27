import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Vetor AB = B − A: quanto andar na horizontal e na vertical para ir de A até B
export default function VetorEntreDoisPontos() {
  const [ax, setAx] = useState(1)
  const [ay, setAy] = useState(2)
  const [bx, setBx] = useState(5)
  const [by, setBy] = useState(5)
  const E = 22
  const X = (x: number) => 20 + (x + 1) * E
  const Y = (y: number) => 175 - (y + 1) * E
  const vx = bx - ax
  const vy = by - ay
  const mod = Math.hypot(vx, vy)
  const br = (n: number) => n.toFixed(2).replace('.', ',')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Vetor de A até B</p>
      <svg viewBox="0 0 300 190" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Vetor de A(${ax}, ${ay}) até B(${bx}, ${by})`}>
        <defs><marker id="pta" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-azul)" /></marker></defs>
        {Array.from({ length: 11 }, (_, i) => <line key={`h${i}`} x1={20} y1={Y(i - 1)} x2={280} y2={Y(i - 1)} stroke="var(--color-borda)" />)}
        {Array.from({ length: 12 }, (_, i) => <line key={`v${i}`} x1={X(i - 1)} y1={175 - 11 * E} x2={X(i - 1)} y2={175} stroke="var(--color-borda)" />)}
        <line x1={X(ax)} y1={Y(ay)} x2={X(bx)} y2={Y(ay)} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <line x1={X(bx)} y1={Y(ay)} x2={X(bx)} y2={Y(by)} stroke="var(--color-coral)" strokeDasharray="4 3" />
        <line x1={X(ax)} y1={Y(ay)} x2={X(bx)} y2={Y(by)} stroke="var(--color-azul)" strokeWidth={2.5} markerEnd="url(#pta)" />
        <circle cx={X(ax)} cy={Y(ay)} r={4.5} fill="var(--color-verde)" /><text x={X(ax) - 12} y={Y(ay) - 6} fontSize={11} fontWeight={700}>A</text>
        <circle cx={X(bx)} cy={Y(by)} r={4.5} fill="var(--color-coral)" /><text x={X(bx) + 6} y={Y(by) - 4} fontSize={11} fontWeight={700}>B</text>
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="A: x" valor={ax} min={-1} max={9} aoMudar={setAx} />
        <Deslizante rotulo="A: y" valor={ay} min={-1} max={8} aoMudar={setAy} />
        <Deslizante rotulo="B: x" valor={bx} min={-1} max={9} aoMudar={setBx} />
        <Deslizante rotulo="B: y" valor={by} min={-1} max={8} aoMudar={setBy} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        AB = B − A = ({bx} − {ax}, {by} − {ay}) = <strong>({vx}, {vy})</strong>. Módulo (comprimento): √({vx}² + {vy}²) = <strong>{br(mod)}</strong>. O vetor guarda "quanto andar de lado e quanto subir", e não onde começa.
      </p>
    </div>
  )
}
