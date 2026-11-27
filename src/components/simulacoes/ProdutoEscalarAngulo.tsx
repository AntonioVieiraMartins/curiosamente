import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Produto escalar: u·v = |u||v|cos θ. Positivo (ângulo agudo), zero (perpendiculares) ou negativo (ângulo obtuso)
export default function ProdutoEscalarAngulo() {
  const [mu, setMu] = useState(3)
  const [mv, setMv] = useState(2.5)
  const [ang, setAng] = useState(60)
  const E = 28
  const u = { x: mu * E, y: 0 }
  const v = { x: mv * E * Math.cos((ang * Math.PI) / 180), y: mv * E * Math.sin((ang * Math.PI) / 180) }
  const esc = mu * mv * Math.cos((ang * Math.PI) / 180)
  const proj = mv * Math.cos((ang * Math.PI) / 180)
  const cx = 60
  const cy = 120
  const br = (n: number) => n.toFixed(2).replace('.', ',')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Produto escalar e o ângulo</p>
      <svg viewBox="0 0 300 160" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label={`Dois vetores com ângulo de ${ang} graus`}>
        <defs>
          <marker id="pe1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-azul)" /></marker>
          <marker id="pe2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-coral)" /></marker>
        </defs>
        <line x1={cx} y1={cy} x2={cx + u.x} y2={cy} stroke="var(--color-azul)" strokeWidth={2.5} markerEnd="url(#pe1)" />
        <line x1={cx} y1={cy} x2={cx + v.x} y2={cy - v.y} stroke="var(--color-coral)" strokeWidth={2.5} markerEnd="url(#pe2)" />
        <line x1={cx + v.x} y1={cy - v.y} x2={cx + v.x} y2={cy} stroke="var(--color-suave)" strokeDasharray="3 3" />
        <line x1={cx} y1={cy + 6} x2={cx + v.x} y2={cy + 6} stroke="var(--color-verde)" strokeWidth={3} />
        <text x={cx + 4} y={cy + 20} fontSize={9} fill="var(--color-verde)">sombra de v sobre u</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="|u| (azul)" valor={mu} min={1} max={5} passo={0.5} aoMudar={setMu} />
        <Deslizante rotulo="|v| (coral)" valor={mv} min={1} max={5} passo={0.5} aoMudar={setMv} />
        <Deslizante rotulo="Ângulo (°)" valor={ang} min={0} max={180} passo={5} aoMudar={setAng} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        u · v = {br(mu)} × {br(mv)} × cos {ang}° = <strong>{br(esc)}</strong>. {ang === 90 ? 'Perpendiculares: produto escalar zero, a sombra de v sobre u some.' : ang < 90 ? 'Ângulo agudo: produto positivo, v "ajuda" u.' : 'Ângulo obtuso: produto negativo, v "atrapalha" u.'} A sombra de v sobre u mede {br(proj)}.
      </p>
    </div>
  )
}
