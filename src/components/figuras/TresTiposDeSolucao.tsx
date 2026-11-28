import { cor } from './pecas'

// Insaturada (abaixo do limite), saturada (no limite; a sobra vai ao fundo) e supersaturada (acima do limite, instável)
// Casas de uma grade 6 × 4, numa ordem embaralhada fixa, para os pontinhos ficarem espalhados
const ordem = [0, 9, 14, 3, 19, 6, 22, 11, 1, 16, 7, 20, 13, 4, 23, 10, 2, 17, 8, 21, 15, 5, 12, 18]

export default function TresTiposDeSolucao() {
  const copos = [
    { x0: 7, n: 6, fundo: false, titulo: 'Insaturada', l1: 'abaixo do limite', l2: 'dissolve mais' },
    { x0: 122, n: 14, fundo: true, titulo: 'Saturada', l1: 'no limite', l2: 'a sobra vai ao fundo' },
    { x0: 237, n: 22, fundo: false, titulo: 'Supersaturada', l1: 'acima do limite', l2: 'instável' },
  ]
  return (
    <svg viewBox="0 0 345 192" className="h-auto w-full" role="img" aria-label="Três copos com água e soluto dissolvido. O insaturado tem poucos pontinhos. O saturado tem mais pontinhos e um montinho de soluto no fundo, a sobra. O supersaturado tem ainda mais pontinhos, todos dissolvidos, e é instável.">
      {copos.map((c) => (
        <g key={c.titulo}>
          <path d={`M${c.x0} 55 V130 Q${c.x0} 140 ${c.x0 + 10} 140 H${c.x0 + 90} Q${c.x0 + 100} 140 ${c.x0 + 100} 130 V55 Z`} fill={cor.azulClaro} />
          <path d={`M${c.x0} 30 V130 Q${c.x0} 140 ${c.x0 + 10} 140 H${c.x0 + 90} Q${c.x0 + 100} 140 ${c.x0 + 100} 130 V30`} fill="none" stroke={cor.suave} strokeWidth={2} />
          {ordem.slice(0, c.n).map((k) => (
            <circle key={k} cx={c.x0 + 14 + (k % 6) * 14 + (Math.floor(k / 6) % 2) * 6} cy={70 + Math.floor(k / 6) * 16} r={2.6} fill={cor.coral} />
          ))}
          {c.fundo && <polygon points={`${c.x0 + 30},138 ${c.x0 + 50},126 ${c.x0 + 70},138`} fill={cor.suave} />}
          <text x={c.x0 + 50} y={160} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>{c.titulo}</text>
          <text x={c.x0 + 50} y={175} fontSize={12} textAnchor="middle" fill={cor.texto}>{c.l1}</text>
          <text x={c.x0 + 50} y={189} fontSize={12} textAnchor="middle" fill={cor.suave}>{c.l2}</text>
        </g>
      ))}
    </svg>
  )
}
