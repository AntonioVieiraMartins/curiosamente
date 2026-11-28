import { cor, Rotulo } from './pecas'

// Cloroplasto em corte: membranas, pilhas de tilacoides (granum) e estroma
function Granum({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 1, 2, 3].map((k) => (
        <ellipse key={k} cx={x} cy={y + k * 9} rx={22} ry={5} fill={cor.superficie} stroke={cor.verde} strokeWidth={2} />
      ))}
    </g>
  )
}
export default function Cloroplasto() {
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Cloroplasto em corte: uma membrana dupla por fora, pilhas de discos achatados chamadas grana, ligadas entre si, mergulhadas no líquido do estroma.">
      <ellipse cx={200} cy={120} rx={150} ry={82} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={4} />
      <ellipse cx={200} cy={120} rx={142} ry={74} fill="none" stroke={cor.verde} strokeWidth={1.5} />
      <path d="M130 100 L200 90 L270 108 M200 90 L180 140 M130 100 L150 140 M270 108 L250 145" fill="none" stroke={cor.verde} strokeWidth={1.4} />
      <Granum x={125} y={86} />
      <Granum x={200} y={75} />
      <Granum x={272} y={94} />
      <Granum x={175} y={132} />
      <Granum x={250} y={138} />
      <Rotulo x={200} y={18} texto="Membrana dupla" ate={[200, 23, 200, 40]} />
      <Rotulo x={60} y={228} texto="Granum (pilha de tilacoides)" ancora="start" ate={[130, 216, 148, 160]} />
      <Rotulo x={340} y={60} texto="Estroma" ancora="start" ate={[338, 56, 312, 80]} />
    </svg>
  )
}
