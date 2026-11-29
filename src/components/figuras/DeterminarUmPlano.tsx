import { cor } from './pecas'

// Os quatro jeitos de determinar (fixar) um plano
function Plano({ x, y }: { x: number; y: number }) {
  return <polygon points={`${x + 10},${y + 82} ${x + 125},${y + 82} ${x + 160},${y + 30} ${x + 45},${y + 30}`} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
}
function Ponto({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={4} fill={cor.coral} />
}

export default function DeterminarUmPlano() {
  return (
    <svg viewBox="0 0 340 236" className="h-auto w-full" role="img" aria-label="Quatro quadros, cada um com um plano desenhado como um paralelogramo azul. No primeiro, três pontos que não estão na mesma reta. No segundo, uma reta e um ponto fora dela. No terceiro, duas retas que se cruzam. No quarto, duas retas paralelas. Cada uma dessas situações fixa um único plano.">
      <Plano x={0} y={0} />
      <Ponto x={50} y={64} />
      <Ponto x={95} y={44} />
      <Ponto x={118} y={70} />
      <text x={85} y={104} fontSize={12} textAnchor="middle" fill={cor.texto}>3 pontos não colineares</text>

      <Plano x={170} y={0} />
      <line x1={195} y1={72} x2={318} y2={42} stroke={cor.coral} strokeWidth={2.5} />
      <Ponto x={250} y={72} />
      <text x={255} y={104} fontSize={12} textAnchor="middle" fill={cor.texto}>reta e ponto fora dela</text>

      <Plano x={0} y={118} />
      <line x1={30} y1={190} x2={140} y2={155} stroke={cor.coral} strokeWidth={2.5} />
      <line x1={50} y1={155} x2={125} y2={192} stroke={cor.verde} strokeWidth={2.5} />
      <text x={85} y={222} fontSize={12} textAnchor="middle" fill={cor.texto}>duas retas concorrentes</text>

      <Plano x={170} y={118} />
      <line x1={192} y1={188} x2={312} y2={160} stroke={cor.coral} strokeWidth={2.5} />
      <line x1={205} y1={172} x2={312} y2={152} stroke={cor.verde} strokeWidth={2.5} />
      <text x={255} y={222} fontSize={12} textAnchor="middle" fill={cor.texto}>duas retas paralelas</text>
    </svg>
  )
}
