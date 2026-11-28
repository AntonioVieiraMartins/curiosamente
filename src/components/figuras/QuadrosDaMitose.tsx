import { cor } from './pecas'

// Cinco quadros da mitose; cada cromossomo duplicado é um X (duas cromátides unidas)
function X({ x, y, giro = 0 }: { x: number; y: number; giro?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`} stroke={cor.coral} strokeWidth={2.4} strokeLinecap="round">
      <line x1={-5} y1={-7} x2={5} y2={7} />
      <line x1={5} y1={-7} x2={-5} y2={7} />
    </g>
  )
}
function V({ x, y, dir }: { x: number; y: number; dir: 1 | -1 }) {
  return <path d={`M${x - dir * 6} ${y - 6} L${x} ${y} L${x - dir * 6} ${y + 6}`} fill="none" stroke={cor.coral} strokeWidth={2.4} strokeLinecap="round" />
}
export default function QuadrosDaMitose() {
  const nomes = ['Interfase', 'Prófase', 'Metáfase', 'Anáfase', 'Telófase']
  const cx = (i: number) => 40 + i * 80
  return (
    <svg viewBox="0 0 400 130" className="h-auto w-full" role="img" aria-label="Cinco quadros da mitose. Interfase: núcleo inteiro. Prófase: cromossomos aparecem. Metáfase: alinhados no meio. Anáfase: cada metade vai para um lado. Telófase: dois núcleos e a célula se estrangula no meio.">
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={cx(i)} cy={55} r={32} fill={cor.superficie} stroke={cor.azul} strokeWidth={2.4} />)}
      <ellipse cx={cx(4)} cy={55} rx={36} ry={28} fill={cor.superficie} stroke={cor.azul} strokeWidth={2.4} />
      <line x1={cx(4)} y1={28} x2={cx(4)} y2={40} stroke={cor.azul} strokeWidth={2.4} />
      <line x1={cx(4)} y1={70} x2={cx(4)} y2={82} stroke={cor.azul} strokeWidth={2.4} />
      <circle cx={cx(0)} cy={55} r={17} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={1.6} />
      <path d="M30 52 q5 -8 10 0 t10 2" fill="none" stroke={cor.coral} strokeWidth={1.4} />
      <circle cx={cx(1)} cy={55} r={20} fill="none" stroke={cor.verde} strokeWidth={1.4} strokeDasharray="3 2" />
      <X x={cx(1) - 8} y={48} giro={20} /><X x={cx(1) + 6} y={46} giro={-30} /><X x={cx(1)} y={62} giro={50} />
      <line x1={cx(2) - 24} y1={55} x2={cx(2) - 8} y2={55} stroke={cor.suave} /><line x1={cx(2) + 8} y1={55} x2={cx(2) + 24} y2={55} stroke={cor.suave} />
      <X x={cx(2)} y={36} /><X x={cx(2)} y={55} /><X x={cx(2)} y={74} />
      {[40, 55, 70].map((y) => <g key={y}><V x={cx(3) - 14} y={y} dir={-1} /><V x={cx(3) + 14} y={y} dir={1} /></g>)}
      {[44, 55, 66].map((y) => <g key={y}><circle cx={cx(4) - 20} cy={y} r={3} fill={cor.coral} /><circle cx={cx(4) + 20} cy={y} r={3} fill={cor.coral} /></g>)}
      {nomes.map((n, i) => <text key={n} x={cx(i)} y={112} fontSize={12} textAnchor="middle" fill={cor.texto}>{n}</text>)}
    </svg>
  )
}
