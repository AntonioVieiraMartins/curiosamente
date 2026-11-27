import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'
import { br } from './formatoFisica'

// Triângulo de Sierpinski: a cada nível, tira-se o triângulo do meio de cada triângulo restante
type Tri = [number, number, number, number, number, number]

function gerar(n: number): Tri[] {
  let tris: Tri[] = [[10, 245, 290, 245, 150, 3]]
  for (let k = 0; k < n; k++) {
    const novos: Tri[] = []
    for (const [ax, ay, bx, by, cx, cy] of tris) {
      const ab = [(ax + bx) / 2, (ay + by) / 2]
      const bc = [(bx + cx) / 2, (by + cy) / 2]
      const ca = [(cx + ax) / 2, (cy + ay) / 2]
      novos.push([ax, ay, ab[0], ab[1], ca[0], ca[1]], [ab[0], ab[1], bx, by, bc[0], bc[1]], [ca[0], ca[1], bc[0], bc[1], cx, cy])
    }
    tris = novos
  }
  return tris
}

export default function SierpinskiPorNiveis() {
  const [n, setN] = useState(3)
  const tris = gerar(n)
  const d = tris.map(([a, b, c, e, f, g]) => `M${a.toFixed(1)},${b.toFixed(1)}L${c.toFixed(1)},${e.toFixed(1)}L${f.toFixed(1)},${g.toFixed(1)}Z`).join('')

  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Triângulo de Sierpinski</p>
      <svg viewBox="0 0 300 250" className="mx-auto mt-3 w-full max-w-sm rounded-2xl bg-fundo" role="img" aria-label={`Triângulo de Sierpinski no nível ${n}, com ${3 ** n} triângulos`}>
        <path d={d} fill="var(--color-azul)" fillOpacity="0.85" />
      </svg>
      <div className="mt-3">
        <Deslizante rotulo="Nível" valor={n} min={0} max={6} aoMudar={setN} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        Triângulos pintados: 3<sup>{n}</sup> = <strong>{3 ** n}</strong>. Área que sobra: (3/4)<sup>{n}</sup> = <strong>{br(100 * 0.75 ** n, 1)}%</strong> da original. Quanto mais níveis, menos área: no limite, ela tende a zero, mas a figura nunca desaparece.
      </p>
    </div>
  )
}
