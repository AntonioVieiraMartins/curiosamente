import { cor } from './pecas'

// Triângulo retângulo em A com a altura h até a hipotenusa a. As projeções são m = 180 e n = 100,
// então h = √(m·n) ≈ 134 e o ângulo em A é reto de verdade.
export default function RelacoesMetricas() {
  const B = [30, 158], C = [310, 158]
  const H = [130, 158]
  const A = [130, 158 - Math.sqrt(180 * 100)]
  return (
    <svg viewBox="0 0 340 212" className="h-auto w-full" role="img" aria-label="Um triângulo retângulo deitado sobre a hipotenusa a, com o ângulo reto em cima, no vértice A. Do vértice A desce a altura h até a hipotenusa, dividindo-a nos pedaços n, do lado do cateto c, e m, do lado do cateto b.">
      <polygon points={`${A.join(',')} ${B.join(',')} ${C.join(',')}`} fill={cor.azulClaro} stroke={cor.texto} strokeWidth={2} strokeLinejoin="round" />
      <line x1={A[0]} y1={A[1]} x2={H[0]} y2={H[1]} stroke={cor.coral} strokeWidth={2.5} strokeDasharray="6 4" />
      <path d={`M${H[0] + 10} ${H[1]} V${H[1] - 10} H${H[0]}`} fill="none" stroke={cor.texto} strokeWidth={1.4} />
      <path d={`M${A[0] - 7.5} ${A[1] + 10} L${A[0] + 2.5} ${A[1] + 17.5} L${A[0] + 10} ${A[1] + 7.5}`} fill="none" stroke={cor.texto} strokeWidth={1.4} />
      <text x={A[0]} y={A[1] - 6} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>A</text>
      <text x={B[0] - 6} y={B[1] + 4} fontSize={13} fontWeight={600} textAnchor="end" fill={cor.texto}>B</text>
      <text x={C[0] + 6} y={C[1] + 4} fontSize={13} fontWeight={600} fill={cor.texto}>C</text>
      <text x={H[0]} y={176} fontSize={12} textAnchor="middle" fill={cor.texto}>H</text>
      <text x={72} y={84} fontSize={14} textAnchor="end" fill={cor.verde}>c</text>
      <text x={228} y={84} fontSize={14} fill={cor.verde}>b</text>
      <text x={137} y={100} fontSize={14} fill={cor.coral}>h</text>
      <text x={80} y={176} fontSize={14} textAnchor="middle" fill={cor.azul}>n</text>
      <text x={220} y={176} fontSize={14} textAnchor="middle" fill={cor.azul}>m</text>
      <path d={`M${B[0]} 186 V192 H${C[0]} V186`} fill="none" stroke={cor.suave} strokeWidth={1.2} />
      <text x={170} y={204} fontSize={13} textAnchor="middle" fill={cor.texto}>a = m + n</text>
    </svg>
  )
}
