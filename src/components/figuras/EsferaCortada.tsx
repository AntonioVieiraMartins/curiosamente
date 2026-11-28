import { cor } from './pecas'

// Corte plano de uma esfera a uma distância d do centro: o raio R da esfera, d e o raio r do círculo
// formam um triângulo retângulo (r² = R² − d²). Aqui R = 90 e d = 50, então r ≈ 74,8.
export default function EsferaCortada() {
  const cx = 130, cy = 112, R = 90, d = 50
  const r = Math.sqrt(R * R - d * d)
  const yc = cy - d
  return (
    <svg viewBox="0 0 320 210" className="h-auto w-full" role="img" aria-label="Uma esfera cortada por um plano acima do centro. O corte é um círculo. Do centro da esfera sobe a distância d até o centro do corte; do centro do corte sai o raio r do círculo; e o raio R da esfera liga o centro à borda do corte. Os três formam um triângulo retângulo.">
      <circle cx={cx} cy={cy} r={R} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <ellipse cx={cx} cy={cy} rx={R} ry={16} fill="none" stroke={cor.azul} strokeWidth={1} strokeDasharray="4 4" />
      <ellipse cx={cx} cy={yc} rx={r} ry={14} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx} y2={yc} stroke={cor.azul} strokeWidth={2.5} />
      <line x1={cx} y1={yc} x2={cx + r} y2={yc} stroke={cor.verde} strokeWidth={2.5} />
      <line x1={cx} y1={cy} x2={cx + r} y2={yc} stroke={cor.coral} strokeWidth={2.5} />
      <path d={`M${cx + 9} ${yc} V${yc + 9} H${cx}`} fill="none" stroke={cor.texto} strokeWidth={1.3} />
      <circle cx={cx} cy={cy} r={3.5} fill={cor.texto} />
      <text x={cx - 6} y={cy - 20} fontSize={14} textAnchor="end" fill={cor.azul}>d</text>
      <text x={cx + 40} y={yc - 4} fontSize={14} textAnchor="middle" fill={cor.verde}>r</text>
      <text x={cx + 46} y={cy - 12} fontSize={14} fill={cor.coral}>R</text>
      <text x={232} y={56} fontSize={12} fill={cor.texto}>o corte é</text>
      <text x={232} y={71} fontSize={12} fill={cor.texto}>um círculo</text>
      <text x={232} y={120} fontSize={12} fill={cor.texto}>r² = R² − d²</text>
    </svg>
  )
}
