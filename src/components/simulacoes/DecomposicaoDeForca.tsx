import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Decomposição de uma força em duas componentes perpendiculares (horizontal e vertical)
export default function DecomposicaoDeForca() {
  const [f, setF] = useState(100)
  const [ang, setAng] = useState(30)
  const rad = (ang * Math.PI) / 180
  const fx = f * Math.cos(rad)
  const fy = f * Math.sin(rad)
  const E = 1.3
  const cx = 50
  const cy = 130
  const br = (n: number) => n.toFixed(1).replace('.', ',')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Puxando um bloco: componentes da força</p>
      <svg viewBox="0 0 300 160" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Força de ${f} N a ${ang} graus, com componentes horizontal e vertical`}>
        <defs><marker id="df1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-coral)" /></marker></defs>
        <line x1={20} y1={cy} x2={290} y2={cy} stroke="var(--color-suave)" />
        <rect x={cx - 14} y={cy - 12} width={28} height={12} fill="var(--color-suave)" opacity={0.5} />
        <line x1={cx} y1={cy - 6} x2={cx + fx * E} y2={cy - 6 - fy * E} stroke="var(--color-coral)" strokeWidth={3} markerEnd="url(#df1)" />
        <line x1={cx} y1={cy - 6} x2={cx + fx * E} y2={cy - 6} stroke="var(--color-azul)" strokeWidth={2.5} strokeDasharray="4 3" />
        <line x1={cx + fx * E} y1={cy - 6} x2={cx + fx * E} y2={cy - 6 - fy * E} stroke="var(--color-verde)" strokeWidth={2.5} strokeDasharray="4 3" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Força (N)" valor={f} min={20} max={100} passo={10} aoMudar={setF} />
        <Deslizante rotulo="Ângulo com o chão (°)" valor={ang} min={0} max={90} passo={5} aoMudar={setAng} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Componente horizontal (azul, arrasta o bloco): {f} · cos {ang}° = <strong>{br(fx)} N</strong>. Componente vertical (verde, levanta o bloco): {f} · sen {ang}° = <strong>{br(fy)} N</strong>. Quanto mais inclinada a corda, menos força vai para a frente.
      </p>
    </div>
  )
}
