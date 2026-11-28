import { cor, Rotulo } from './pecas'

// Cromossomo duplicado (X) e um par de homólogos
function Braco({ x, c }: { x: number; c: string }) {
  return (
    <g stroke={c} strokeWidth={10} strokeLinecap="round" fill="none">
      <path d={`M${x - 12} 40 L${x} 90`} /><path d={`M${x + 12} 40 L${x} 90`} />
      <path d={`M${x} 90 L${x - 12} 140`} /><path d={`M${x} 90 L${x + 12} 140`} />
    </g>
  )
}
export default function CromossomoDuplicado() {
  return (
    <svg viewBox="0 0 400 190" className="h-auto w-full" role="img" aria-label="À esquerda, um cromossomo duplicado em forma de X, com duas cromátides unidas pelo centrômero. À direita, dois cromossomos homólogos lado a lado, um herdado da mãe e outro do pai.">
      <Braco x={70} c={cor.coral} />
      <circle cx={70} cy={90} r={7} fill={cor.superficie} stroke={cor.texto} strokeWidth={2} />
      <Rotulo x={130} y={44} texto="Cromátide" ancora="start" ate={[128, 40, 82, 50]} />
      <Rotulo x={130} y={94} texto="Centrômero" ancora="start" ate={[128, 90, 80, 90]} />
      <Rotulo x={100} y={172} texto="Cromossomo duplicado" />
      <Braco x={290} c={cor.azul} /><Braco x={340} c={cor.coral} />
      <Rotulo x={290} y={22} texto="da mãe" />
      <Rotulo x={340} y={22} texto="do pai" />
      <Rotulo x={315} y={172} texto="Homólogos" />
    </svg>
  )
}
