import { cor, Rotulo } from './pecas'

// Anticorpo em forma de Y segurando dois antígenos
export default function AnticorpoEAntigenoDesenho() {
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="Um anticorpo em forma de Y. Na ponta de cada braço do Y encaixa um antígeno, a peça que o anticorpo reconhece.">
      <g stroke={cor.azul} strokeWidth={16} strokeLinecap="round" fill="none">
        <line x1={200} y1={200} x2={200} y2={128} />
        <line x1={200} y1={128} x2={150} y2={70} />
        <line x1={200} y1={128} x2={250} y2={70} />
      </g>
      <polygon points="118,36 150,20 150,52" fill={cor.coral} transform="rotate(-20 134 36)" />
      <polygon points="282,36 250,20 250,52" fill={cor.coral} transform="rotate(20 266 36)" />
      <Rotulo x={90} y={18} texto="Antígeno" ancora="end" ate={[92, 16, 118, 30]} />
      <Rotulo x={310} y={18} texto="Antígeno" ancora="start" ate={[308, 16, 284, 30]} />
      <Rotulo x={300} y={104} texto="Ponta que se encaixa" ancora="start" ate={[298, 100, 262, 80]} />
      <Rotulo x={228} y={190} texto="Anticorpo (proteína em Y)" ancora="start" ate={[226, 186, 208, 186]} />
    </svg>
  )
}
