import { useState } from 'react'
import { cartao } from '../ui/estilos'
import { ang, arco, encontro, pol } from '../../lib/geometriaSvg'

// Ângulos que se fazem só com régua e compasso: 60° (arco), 90° (mediatriz), 30° e 45° (bissetrizes)
type Alvo = 60 | 90 | 30 | 45
const receitas: Record<Alvo, string> = {
  60: 'Arco de raio R no vértice marca P. Com a mesma abertura R, um arco centrado em P corta o primeiro em Q. O ângulo POQ mede 60° (o triângulo OPQ é equilátero).',
  90: 'Marque P e P\' dos dois lados do vértice, à mesma distância. Com abertura maior, arcos em P e P\' se cruzam acima. A reta até o cruzamento é perpendicular: 90°.',
  30: 'Faça o 60° e divida ao meio com a bissetriz. 60° ÷ 2 = 30°.',
  45: 'Faça o 90° e divida ao meio com a bissetriz. 90° ÷ 2 = 45°.',
}

export default function AngulosComCompasso() {
  const [alvo, setAlvo] = useState<Alvo>(60)
  const O = { x: 140, y: 150 }
  const R = 70
  const P = pol(O.x, O.y, R, 0)
  const bisseta = (g1: number, g2: number, r: number) => {
    const p = pol(O.x, O.y, R, g1)
    const q = pol(O.x, O.y, R, g2)
    const e = encontro(p, q, r)
    if (!e) return null
    const m = Math.hypot(e[0].x - O.x, e[0].y - O.y) > Math.hypot(e[1].x - O.x, e[1].y - O.y) ? e[0] : e[1]
    return { p, q, m, r }
  }
  const b = alvo === 30 ? bisseta(0, 60, R) : alvo === 45 ? bisseta(0, 90, R) : alvo === 90 ? bisseta(0, 180, R * 1.3) : null
  const Q60 = pol(O.x, O.y, R, 60)
  const raioFinal = b ? { x: O.x + (b.m.x - O.x) * 1.8, y: O.y + (b.m.y - O.y) * 1.8 } : pol(O.x, O.y, 130, 60)
  const botao = (a: Alvo) => `min-h-[44px] rounded-full px-4 text-[15px] font-semibold ${alvo === a ? 'bg-texto text-superficie' : 'border border-borda text-suave'}`
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Ângulos com régua e compasso</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {([60, 90, 30, 45] as Alvo[]).map((a) => (
          <button key={a} type="button" className={botao(a)} onClick={() => setAlvo(a)}>{a}°</button>
        ))}
      </div>
      <svg viewBox="0 0 280 170" className="mx-auto mt-3 w-full max-w-[360px]" role="img" aria-label={`Construção de um ângulo de ${alvo} graus`}>
        <line x1={O.x - (alvo === 90 ? 130 : 0)} y1={O.y} x2={O.x + 130} y2={O.y} stroke="var(--color-texto)" strokeWidth={2} />
        <path d={arco(O.x, O.y, R, alvo === 90 ? 90 : 30, alvo === 90 ? 90 : 32)} fill="none" stroke="var(--color-suave)" strokeWidth={1.2} />
        {(alvo === 60 || alvo === 30) && <path d={arco(P.x, P.y, R, ang(P.x, P.y, Q60.x, Q60.y), 14)} fill="none" stroke="var(--color-azul)" strokeWidth={1.5} />}
        {b && (
          <>
            <path d={arco(b.p.x, b.p.y, b.r, ang(b.p.x, b.p.y, b.m.x, b.m.y), 16)} fill="none" stroke="var(--color-azul)" strokeWidth={1.5} />
            <path d={arco(b.q.x, b.q.y, b.r, ang(b.q.x, b.q.y, b.m.x, b.m.y), 16)} fill="none" stroke="var(--color-coral)" strokeWidth={1.5} />
            <circle cx={b.m.x} cy={b.m.y} r={3.5} fill="var(--color-verde)" />
          </>
        )}
        <line x1={O.x} y1={O.y} x2={raioFinal.x} y2={raioFinal.y} stroke="var(--color-verde)" strokeWidth={2.5} strokeDasharray="6 3" />
        <circle cx={O.x} cy={O.y} r={3.5} fill="var(--color-texto)" />
        <circle cx={P.x} cy={P.y} r={3.5} fill="var(--color-azul)" />
      </svg>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">{receitas[alvo]}</p>
    </div>
  )
}
