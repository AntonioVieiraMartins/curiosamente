import { cor } from './pecas'

// Bloco em perspectiva: a diagonal da base (Pitágoras na base) e a diagonal do bloco (Pitágoras de novo, com a altura)
export default function DiagonalDoBloco() {
  const f1 = [40, 170], f2 = [210, 170], f3 = [210, 70], f4 = [40, 70]
  const d = [60, -40]
  const t = (p: number[]) => [p[0] + d[0], p[1] + d[1]]
  const [b1, b2, b3, b4] = [t(f1), t(f2), t(f3), t(f4)]
  const linha = (p: number[], q: number[], escondida = false) => (
    <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={cor.texto} strokeWidth={escondida ? 1.2 : 2} strokeDasharray={escondida ? '4 4' : undefined} />
  )
  return (
    <svg viewBox="0 0 340 196" className="h-auto w-full" role="img" aria-label="Um bloco retangular em perspectiva, com comprimento a, largura b e altura c. Uma linha amarela cruza o fundo do bloco de um canto ao canto oposto: é a diagonal da base. Uma linha coral sai do mesmo canto e atravessa o bloco por dentro até o canto de cima mais distante: é a diagonal do bloco, d.">
      <polygon points={[f1, f2, f3, f4].map((p) => p.join(',')).join(' ')} fill={cor.azulClaro} fillOpacity={0.5} />
      {linha(f1, b1, true)}{linha(b1, b2, true)}{linha(b1, b4, true)}
      <line x1={f1[0]} y1={f1[1]} x2={b2[0]} y2={b2[1]} stroke={cor.amarelo} strokeWidth={2.5} strokeDasharray="7 4" />
      <line x1={f1[0]} y1={f1[1]} x2={b3[0]} y2={b3[1]} stroke={cor.coral} strokeWidth={3} />
      {linha(f1, f2)}{linha(f2, f3)}{linha(f3, f4)}{linha(f4, f1)}
      {linha(f2, b2)}{linha(f3, b3)}{linha(f4, b4)}{linha(b2, b3)}{linha(b3, b4)}
      <text x={125} y={188} fontSize={14} textAnchor="middle" fill={cor.texto}>a</text>
      <text x={250} y={160} fontSize={14} fill={cor.texto}>b</text>
      <text x={30} y={124} fontSize={14} textAnchor="end" fill={cor.texto}>c</text>
      <text x={150} y={96} fontSize={14} fontWeight={600} textAnchor="end" fill={cor.coral}>d</text>
      <text x={276} y={128} fontSize={12} fill={cor.amarelo}>√(a² + b²)</text>
    </svg>
  )
}
