import { cor, Rotulo } from './pecas'

// Neurônio: dendritos, corpo celular, axônio com mielina e terminais
export default function Neuronio() {
  return (
    <svg viewBox="0 0 400 200" className="h-auto w-full" role="img" aria-label="Neurônio: vários dendritos ramificados à esquerda, o corpo celular com núcleo, um axônio comprido coberto por segmentos de mielina e terminais ramificados à direita.">
      <g stroke={cor.azul} strokeWidth={2.4} fill="none" strokeLinecap="round">
        <path d="M86 90 L40 60 L22 56 M40 60 L30 40 M86 100 L30 100 L16 94 M30 100 L18 112 M90 112 L46 146 L28 156 M46 146 L52 166" />
        <path d="M150 100 H328 M328 100 L368 78 M328 100 L376 100 M328 100 L368 124" />
      </g>
      <circle cx={118} cy={100} r={32} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <circle cx={118} cy={100} r={11} fill={cor.verde} />
      {[168, 214, 260].map((x) => <rect key={x} x={x} y={89} width={38} height={22} rx={10} fill={cor.superficie} stroke={cor.amarelo} strokeWidth={2.4} />)}
      {[[368, 78], [376, 100], [368, 124]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={5} fill={cor.coral} />)}
      <Rotulo x={60} y={22} texto="Dendritos" ate={[56, 28, 40, 54]} />
      <Rotulo x={118} y={174} texto="Corpo celular" ate={[118, 160, 118, 134]} />
      <Rotulo x={214} y={60} texto="Mielina" ate={[214, 66, 214, 88]} />
      <Rotulo x={250} y={150} texto="Axônio" ate={[250, 138, 250, 102]} />
      <Rotulo x={340} y={170} texto="Terminais" ate={[346, 158, 362, 128]} />
    </svg>
  )
}
