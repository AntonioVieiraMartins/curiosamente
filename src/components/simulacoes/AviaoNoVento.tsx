import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Velocidade em relação ao solo = velocidade do avião no ar + velocidade do vento (soma de vetores)
export default function AviaoNoVento() {
  const [v, setV] = useState(200)
  const [rumo, setRumo] = useState(90) // 0 = norte, 90 = leste
  const [w, setW] = useState(60)
  const [dir, setDir] = useState(0) // direção para onde o vento sopra, mesma convenção
  const comp = (m: number, g: number) => ({ x: m * Math.sin((g * Math.PI) / 180), y: m * Math.cos((g * Math.PI) / 180) })
  const a = comp(v, rumo)
  const b = comp(w, dir)
  const r = { x: a.x + b.x, y: a.y + b.y }
  const mod = Math.hypot(r.x, r.y)
  const rumoReal = (((Math.atan2(r.x, r.y) * 180) / Math.PI) + 360) % 360
  const E = 0.3
  const P = (p: { x: number; y: number }, o = { x: 0, y: 0 }) => ({ x: 150 + (o.x + p.x) * E - 60 * 0, y: 100 - (o.y + p.y) * E })
  const pa = P(a)
  const pr = P(r)
  const pw = P(b, a)
  const br = (n: number, c = 0) => n.toFixed(c).replace('.', ',')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">O avião e o vento</p>
      <svg viewBox="0 0 300 200" className="mt-3 w-full rounded-2xl bg-fundo" role="img" aria-label="Vetores do avião, do vento e da velocidade em relação ao solo">
        <defs>
          <marker id="av1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-azul)" /></marker>
          <marker id="av2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-amarelo-escuro)" /></marker>
          <marker id="av3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="var(--color-coral)" /></marker>
        </defs>
        <text x={146} y={12} fontSize={10} fill="var(--color-suave)">N</text>
        <line x1={150} y1={100} x2={pa.x} y2={pa.y} stroke="var(--color-azul)" strokeWidth={2.5} markerEnd="url(#av1)" />
        <line x1={pa.x} y1={pa.y} x2={pw.x} y2={pw.y} stroke="var(--color-amarelo-escuro)" strokeWidth={2.5} markerEnd="url(#av2)" />
        <line x1={150} y1={100} x2={pr.x} y2={pr.y} stroke="var(--color-coral)" strokeWidth={2.5} markerEnd="url(#av3)" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Deslizante rotulo="Velocidade do avião (km/h)" valor={v} min={100} max={300} passo={10} aoMudar={setV} />
        <Deslizante rotulo="Rumo do avião (° do norte)" valor={rumo} min={0} max={350} passo={10} aoMudar={setRumo} />
        <Deslizante rotulo="Velocidade do vento (km/h)" valor={w} min={0} max={120} passo={10} aoMudar={setW} />
        <Deslizante rotulo="Vento sopra para (°)" valor={dir} min={0} max={350} passo={10} aoMudar={setDir} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Azul: avião no ar. Amarelo: vento. Coral: o que realmente acontece em relação ao chão: <strong>{br(mod)} km/h</strong> no rumo <strong>{br(rumoReal)}°</strong>. O vento não só acelera ou freia: também <em>desvia</em> o avião, e o piloto precisa corrigir o rumo.
      </p>
    </div>
  )
}
