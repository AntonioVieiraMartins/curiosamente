import { cor, Seta } from './pecas'

// Recipientes fechados: na água pura, muitas moléculas escapam da superfície; na solução, as partículas
// de soluto ocupam parte da superfície e menos moléculas de água escapam (menor pressão de vapor).
function Frasco({ x, soluto, titulo }: { x: number; soluto: boolean; titulo: string }) {
  const agua = [[30, 120], [55, 135], [80, 118], [105, 132], [130, 120], [42, 150], [70, 155], [98, 150], [124, 156]]
  const solutoPos = [[45, 122], [92, 125], [118, 145], [60, 147]]
  const vapor = soluto ? [[50, 60], [110, 52]] : [[40, 50], [70, 66], [100, 46], [125, 70], [58, 36]]
  return (
    <g>
      <rect x={x + 10} y={20} width={140} height={150} rx={12} fill={cor.superficie} stroke={cor.texto} strokeWidth={2} />
      <rect x={x + 12} y={104} width={136} height={64} rx={10} fill={cor.azulClaro} fillOpacity={0.6} />
      {agua.map(([ax, ay], k) => <circle key={k} cx={x + ax} cy={ay} r={5} fill={cor.azul} />)}
      {soluto && solutoPos.map(([sx, sy], k) => <circle key={k} cx={x + sx} cy={sy} r={7} fill={cor.coral} />)}
      {vapor.map(([vx, vy], k) => <circle key={k} cx={x + vx} cy={vy} r={5} fill={cor.azul} />)}
      <Seta x1={x + 80} y1={100} x2={x + 80} y2={soluto ? 80 : 66} c={cor.suave} largura={1.5} />
      <text x={x + 80} y={190} fontSize={12} textAnchor="middle" fill={cor.texto}>{titulo}</text>
    </g>
  )
}

export default function PressaoDeVapor() {
  return (
    <svg viewBox="0 0 340 200" className="h-auto w-full" role="img" aria-label="Dois frascos fechados, com líquido no fundo e vapor em cima. À esquerda, água pura: cinco moléculas de água já escaparam para o vapor. À direita, água com soluto: as partículas de soluto, maiores e em coral, ficam no líquido, e só duas moléculas de água escaparam. A solução tem menor pressão de vapor.">
      <Frasco x={0} soluto={false} titulo="água pura: mais vapor" />
      <Frasco x={170} soluto titulo="solução: menos vapor" />
    </svg>
  )
}
