import { cor } from './pecas'

// Trigo de Nilsson-Ehle com dois pares de genes: 0 a 4 alelos de cor, cinco tons de grão, 1 : 4 : 6 : 4 : 1
const CLASSES = [
  { alelos: 0, gen: 'aabb', n: 1 },
  { alelos: 1, gen: 'Aabb', n: 4 },
  { alelos: 2, gen: 'AaBb', n: 6 },
  { alelos: 3, gen: 'AABb', n: 4 },
  { alelos: 4, gen: 'AABB', n: 1 },
]

export default function TrigoDeNilssonEhle() {
  return (
    <svg viewBox="0 0 340 150" className="h-auto w-full" role="img" aria-label="Grãos de trigo de cinco tons, do branco ao vermelho-escuro. Zero alelos de cor, branco, 1 em 16. Um alelo, 4 em 16. Dois alelos, o tom do meio, 6 em 16. Três alelos, 4 em 16. Quatro alelos, vermelho-escuro, 1 em 16.">
      {CLASSES.map((c, k) => {
        const x = 38 + k * 66
        return (
          <g key={c.alelos}>
            <ellipse cx={x} cy={46} rx={18} ry={26} fill={cor.coral} fillOpacity={c.alelos / 4} stroke={cor.texto} strokeWidth={1.2} />
            <line x1={x} y1={26} x2={x} y2={66} stroke={cor.texto} strokeWidth={0.8} strokeOpacity={0.5} />
            <text x={x} y={92} fontSize={12} textAnchor="middle" fill={cor.texto}>{c.alelos} {c.alelos === 1 ? 'alelo' : 'alelos'}</text>
            <text x={x} y={108} fontSize={12} textAnchor="middle" fill={cor.suave}>{c.gen}</text>
            <text x={x} y={128} fontSize={13} textAnchor="middle" fill={cor.texto}>{c.n}/16</text>
          </g>
        )
      })}
      <text x={170} y={146} fontSize={12} textAnchor="middle" fill={cor.suave}>cada alelo maiúsculo escurece o grão um pouco mais</text>
    </svg>
  )
}
