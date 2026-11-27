import { useState } from 'react'
import { cartao } from '../ui/estilos'
import Deslizante from './Deslizante'

// Medir a largura de um rio sem atravessar: dois triângulos congruentes (ALA)
export default function LarguraDoRio() {
  const [w, setW] = useState(8)
  const [d, setD] = useState(5)
  const k = Math.min(160 / (2 * w), 260 / (2 * d))
  const ox = 30, oy = 50
  const A = { x: ox, y: oy + w * k }
  const T = { x: ox, y: oy }
  const B = { x: ox + d * k, y: A.y }
  const C = { x: ox + 2 * d * k, y: A.y }
  const D = { x: C.x, y: A.y + w * k }
  return (
    <div data-sem-narracao className={`${cartao} p-4 sm:p-6`}>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-suave">Quanto mede a largura do rio?</p>
      <svg viewBox="0 0 320 230" className="mt-3 w-full" role="img" aria-label="Rio entre uma árvore e a pessoa, com dois triângulos congruentes">
        <rect x={0} y={oy + 4} width={320} height={w * k - 8} fill="var(--color-azul)" opacity="0.12" />
        <polygon points={`${A.x},${A.y} ${T.x},${T.y} ${B.x},${B.y}`} fill="var(--color-azul)" opacity="0.3" stroke="var(--color-texto)" />
        <polygon points={`${C.x},${C.y} ${D.x},${D.y} ${B.x},${B.y}`} fill="var(--color-coral)" opacity="0.3" stroke="var(--color-texto)" />
        <line x1={T.x} y1={T.y} x2={D.x} y2={D.y} stroke="var(--color-texto)" strokeDasharray="4 3" />
        {[['T', T, 8, -6], ['A', A, -14, 14], ['B', B, 0, 16], ['C', C, 4, 16], ['D', D, 6, 4]].map(([n, p, dx, dy]) => (
          <g key={n as string}>
            <circle cx={(p as { x: number }).x} cy={(p as { y: number }).y} r={4} fill="var(--color-texto)" />
            <text x={(p as { x: number }).x + (dx as number)} y={(p as { y: number }).y + (dy as number)} fontSize="12" fill="var(--color-texto)">{n as string}</text>
          </g>
        ))}
      </svg>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Deslizante rotulo="Largura real do rio" valor={w} min={4} max={14} passo={1} aoMudar={setW} />
        <Deslizante rotulo="Passos AB = BC" valor={d} min={3} max={8} passo={1} aoMudar={setD} />
      </div>
      <p aria-live="polite" className="mt-3 rounded-2xl bg-fundo p-4 text-[15px]">
        T é a árvore na outra margem. Você anda de A até B, continua até C (mesma distância), vira e anda até D, onde T, B e D ficam em linha. Os triângulos ABT e CBD têm ângulo reto, AB = CB e ângulos opostos pelo vértice iguais: são <strong>congruentes (ALA)</strong>. Logo, CD = AT = <strong>{w}</strong>, a largura do rio, e você mediu sem atravessar.
      </p>
    </div>
  )
}
