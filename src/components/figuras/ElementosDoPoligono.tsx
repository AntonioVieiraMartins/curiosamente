import { cor } from './pecas'

// Um pentágono com lado, vértice e ângulo apontados
export default function ElementosDoPoligono() {
  const cx = 110, cy = 100, r = 65
  const v = Array.from({ length: 5 }, (_, k) => {
    const a = ((-90 + 72 * k) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })
  // Arco do ângulo interno no vértice 2 (embaixo, à direita), entre as direções para os vértices 1 e 3
  const dir = (de: number[], para: number[]) => {
    const dx = para[0] - de[0], dy = para[1] - de[1], m = Math.hypot(dx, dy)
    return [de[0] + (dx / m) * 18, de[1] + (dy / m) * 18]
  }
  const [s1, s2] = [dir(v[2], v[1]), dir(v[2], v[3])]
  const meioLado = [(v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2]
  return (
    <svg viewBox="0 0 320 196" className="h-auto w-full" role="img" aria-label="Um pentágono. Uma seta aponta um dos vértices, os cantos; outra aponta um lado, um dos segmentos retos; e um arco marca um ângulo, a abertura entre dois lados num vértice.">
      <polygon points={v.map((p) => p.join(',')).join(' ')} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M${s1[0]} ${s1[1]} A18 18 0 0 0 ${s2[0]} ${s2[1]}`} fill="none" stroke={cor.coral} strokeWidth={2.5} />
      {v.map((p) => <circle key={p.join()} cx={p[0]} cy={p[1]} r={4} fill={cor.texto} />)}
      <line x1={v[0][0] + 6} y1={v[0][1] - 3} x2={206} y2={30} stroke={cor.suave} strokeWidth={1} />
      <text x={210} y={34} fontSize={13} fill={cor.texto}>vértice</text>
      <line x1={meioLado[0] + 5} y1={meioLado[1] + 2} x2={206} y2={84} stroke={cor.suave} strokeWidth={1} />
      <text x={210} y={88} fontSize={13} fill={cor.azul}>lado</text>
      <line x1={v[2][0] - 2} y1={v[2][1] - 12} x2={206} y2={136} stroke={cor.suave} strokeWidth={1} />
      <text x={210} y={140} fontSize={13} fill={cor.coral}>ângulo</text>
      <text x={160} y={188} fontSize={12} textAnchor="middle" fill={cor.suave}>pentágono: 5 lados, 5 vértices e 5 ângulos</text>
    </svg>
  )
}
