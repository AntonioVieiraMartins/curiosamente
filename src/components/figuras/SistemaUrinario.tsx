import { cor, Rotulo } from './pecas'

// Sistema urinário: rins, ureteres, bexiga e uretra (esquema)
function Rim({ x }: { x: number }) {
  return <path d={`M${x} 40 q-30 6 -30 40 q0 36 30 42 q-12 -20 -2 -42 q-8 -22 2 -40z`} fill={cor.coral} fillOpacity={0.25} stroke={cor.coral} strokeWidth={3} />
}
export default function SistemaUrinario() {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="Esquema do sistema urinário: dois rins em forma de feijão, um tubo fino de cada rim chamado ureter descendo até a bexiga, e a uretra saindo da bexiga.">
      <Rim x={160} />
      <g transform="translate(400 0) scale(-1 1)"><Rim x={160} /></g>
      <path d="M156 94 q-8 50 36 90 M244 94 q8 50 -36 90" fill="none" stroke={cor.azul} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={200} cy={206} rx={34} ry={26} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <line x1={200} y1={232} x2={200} y2={262} stroke={cor.azul} strokeWidth={5} strokeLinecap="round" />
      <Rotulo x={90} y={70} texto="Rim" ancora="end" ate={[92, 66, 128, 76]} />
      <Rotulo x={296} y={70} texto="Rim" ancora="start" ate={[294, 66, 272, 76]} />
      <Rotulo x={296} y={150} texto="Ureter" ancora="start" ate={[294, 146, 238, 140]} />
      <Rotulo x={254} y={210} texto="Bexiga" ancora="start" ate={[252, 206, 234, 206]} />
      <Rotulo x={226} y={256} texto="Uretra" ancora="start" ate={[224, 252, 206, 250]} />
    </svg>
  )
}
