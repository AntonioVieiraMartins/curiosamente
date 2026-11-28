import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Tronco de cone = cone grande − cone pequeno que foi cortado da ponta (semelhança de triângulos dá a altura que falta)
export default function TroncoDeCone() {
  const [R, setR] = useState(6)
  const [r, setRr] = useState(3)
  const [h, setH] = useState(8)
  const rr = Math.min(r, R - 1)
  // altura total do cone grande: H / R = (H − h) / r  →  H = h · R / (R − r)
  const H = (h * R) / (R - rr)
  const vGrande = (Math.PI * R * R * H) / 3
  const vPequeno = (Math.PI * rr * rr * (H - h)) / 3
  const vTronco = vGrande - vPequeno
  const vFormula = (Math.PI * h * (R * R + R * rr + rr * rr)) / 3

  // desenho: base em y = 190, escala para caber
  const esc = Math.min(150 / H, 12)
  const cx = 150
  const yBase = 190
  const yTopo = yBase - h * esc
  const yVertice = yBase - H * esc

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Tronco de cone: um cone com a ponta cortada</p>
      <svg viewBox="0 0 300 200" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Tronco de cone de raios ${R} e ${rr} e altura ${h}`}>
        <polygon points={`${cx - rr * esc},${yTopo} ${cx},${yVertice} ${cx + rr * esc},${yTopo}`} fill="none" stroke="var(--color-suave)" strokeDasharray="4 3" />
        <polygon points={`${cx - R * esc},${yBase} ${cx - rr * esc},${yTopo} ${cx + rr * esc},${yTopo} ${cx + R * esc},${yBase}`} fill="var(--color-azul-claro)" stroke="var(--color-azul)" strokeWidth={1.5} />
        <ellipse cx={cx} cy={yBase} rx={R * esc} ry={R * esc * 0.18} fill="none" stroke="var(--color-azul)" />
        <ellipse cx={cx} cy={yTopo} rx={rr * esc} ry={rr * esc * 0.18} fill="none" stroke="var(--color-azul)" />
        <line x1={cx} y1={yBase} x2={cx} y2={yTopo} stroke="var(--color-coral)" strokeDasharray="3 2" />
        <text x={cx + 4} y={(yBase + yTopo) / 2} fontSize={9} fill="var(--color-coral)">h</text>
      </svg>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <Deslizante rotulo="Raio de baixo (R)" valor={R} min={3} max={10} aoMudar={setR} />
        <Deslizante rotulo="Raio de cima (r)" valor={rr} min={1} max={R - 1} aoMudar={setRr} />
        <Deslizante rotulo="Altura (h)" valor={h} min={2} max={12} aoMudar={setH} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Completando a ponta (tracejado), o cone grande teria altura {br(H, 2)}. Volume do tronco = cone grande − cone pequeno = {br(vGrande, 1)} − {br(vPequeno, 1)} = <strong>{br(vTronco, 1)}</strong>. Pela fórmula direta, π · h · (R² + R·r + r²) ÷ 3 = <strong>{br(vFormula, 1)}</strong>: o mesmo valor.
      </p>
    </div>
  )
}
