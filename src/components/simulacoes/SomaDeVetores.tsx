import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Soma de vetores: regra do paralelogramo (ou "ponta com início"); subtração = somar o oposto
export default function SomaDeVetores() {
  const [ux, setUx] = useState(3)
  const [uy, setUy] = useState(1)
  const [vx, setVx] = useState(1)
  const [vy, setVy] = useState(3)
  const [sub, setSub] = useState(false)
  const wx = sub ? ux - vx : ux + vx
  const wy = sub ? uy - vy : uy + vy
  const E = 20
  const X = (x: number) => 110 + x * E
  const Y = (y: number) => 110 - y * E
  const seta = (x1: number, y1: number, x2: number, y2: number, cor: string, id: string, tracejado = false) => (
    <g>
      <defs><marker id={id} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill={cor} /></marker></defs>
      <line x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} stroke={cor} strokeWidth={2.5} strokeDasharray={tracejado ? '4 3' : undefined} markerEnd={`url(#${id})`} />
    </g>
  )
  const vxe = sub ? -vx : vx
  const vye = sub ? -vy : vy

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Soma e subtração de vetores</p>
      <svg viewBox="0 0 300 180" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Dois vetores e o resultado">
        <line x1={0} y1={110} x2={300} y2={110} stroke="var(--color-borda)" />
        <line x1={110} y1={0} x2={110} y2={180} stroke="var(--color-borda)" />
        {seta(0, 0, ux, uy, 'var(--color-azul)', 'sv1')}
        {seta(ux, uy, ux + vxe, uy + vye, 'var(--color-amarelo-escuro)', 'sv2', true)}
        {seta(0, 0, vxe, vye, 'var(--color-amarelo-escuro)', 'sv3')}
        {seta(0, 0, wx, wy, 'var(--color-coral)', 'sv4')}
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="u: x (azul)" valor={ux} min={-4} max={5} aoMudar={setUx} />
        <Deslizante rotulo="u: y" valor={uy} min={-4} max={5} aoMudar={setUy} />
        <Deslizante rotulo="v: x (amarelo)" valor={vx} min={-4} max={5} aoMudar={setVx} />
        <Deslizante rotulo="v: y" valor={vy} min={-4} max={5} aoMudar={setVy} />
      </div>
      <label className="mt-3 flex min-h-11 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={sub} onChange={(e) => setSub(e.target.checked)} className="h-5 w-5 accent-[var(--color-azul)]" /> Subtrair (u − v)
      </label>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        u {sub ? '−' : '+'} v = ({ux}, {uy}) {sub ? '−' : '+'} ({vx}, {vy}) = <strong>({wx}, {wy})</strong>. Módulo: <strong>{Math.hypot(wx, wy).toFixed(2).replace('.', ',')}</strong>. Soma-se componente com componente; no desenho, coloca-se o início de v na ponta de u.
      </p>
    </div>
  )
}
