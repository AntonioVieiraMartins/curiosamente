import { cor } from './pecas'

// Hexágono regular cortado do centro em 6 triângulos iguais; a altura de cada um é o apótema
export default function HexagonoEmTriangulos() {
  const cx = 110, cy = 105, R = 80
  const v = Array.from({ length: 6 }, (_, k) => [cx + R * Math.cos((k * Math.PI) / 3), cy + R * Math.sin((k * Math.PI) / 3)])
  return (
    <svg viewBox="0 0 340 205" className="h-auto w-full" role="img" aria-label="Um hexágono regular dividido em seis triângulos iguais, todos com um vértice no centro. Um dos triângulos está destacado, e a altura dele, do centro até o meio do lado, é o apótema. A área do hexágono é seis vezes a área de um triângulo, ou seja, o perímetro vezes o apótema dividido por dois.">
      <polygon points={`${cx},${cy} ${v[1].join(',')} ${v[2].join(',')}`} fill={cor.amarelo} fillOpacity={0.3} />
      <polygon points={v.map((p) => p.join(',')).join(' ')} fill="none" stroke={cor.texto} strokeWidth={2.5} strokeLinejoin="round" />
      {v.map((p) => <line key={p.join()} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke={cor.suave} strokeWidth={1.2} />)}
      <line x1={cx} y1={cy} x2={cx} y2={v[1][1]} stroke={cor.coral} strokeWidth={2.5} strokeDasharray="5 3" />
      <text x={cx + 6} y={150} fontSize={13} fontWeight={600} fill={cor.coral}>a</text>
      <text x={cx} y={v[1][1] + 18} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>l</text>
      <text x={212} y={70} fontSize={12} fill={cor.texto}>6 triângulos iguais</text>
      <text x={212} y={92} fontSize={12} fill={cor.texto}>cada um: l × a ÷ 2</text>
      <text x={212} y={124} fontSize={12} fontWeight={600} fill={cor.texto}>área total:</text>
      <text x={212} y={144} fontSize={12} fill={cor.texto}>perímetro × a ÷ 2</text>
      <text x={212} y={170} fontSize={12} fill={cor.coral}>a = apótema</text>
    </svg>
  )
}
