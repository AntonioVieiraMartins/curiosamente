import { cor, Seta } from './pecas'

// H₂ + Cl₂ → 2 HCl em três quadros: as ligações velhas se quebram (gasta energia) e as novas se formam (libera energia)
function Atomo({ x, y, cloro = false }: { x: number; y: number; cloro?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={cloro ? 11 : 8} fill={cloro ? cor.verdeClaro : cor.azulClaro} stroke={cloro ? cor.verde : cor.azul} strokeWidth={2} />
      <text x={x} y={y + 4} fontSize={12} textAnchor="middle" fill={cor.texto}>{cloro ? 'Cl' : 'H'}</text>
    </g>
  )
}

export default function QuebrarEFormarLigacoes() {
  return (
    <svg viewBox="0 0 340 130" className="h-auto w-full" role="img" aria-label="Três quadros. No primeiro, uma molécula de H2 e uma de Cl2. Uma seta indica que quebrar essas ligações gasta energia, e os átomos ficam soltos. Outra seta indica que formar as ligações novas libera energia, e surgem duas moléculas de HCl.">
      <Atomo x={33} y={48} /><Atomo x={49} y={48} />
      <Atomo x={31} y={90} cloro /><Atomo x={52} y={90} cloro />
      <Seta x1={84} y1={70} x2={128} y2={70} c={cor.coral} />
      <text x={106} y={60} fontSize={12} textAnchor="middle" fill={cor.texto}>quebrar</text>
      <text x={106} y={88} fontSize={12} textAnchor="middle" fill={cor.coral}>gasta</text>
      <Atomo x={150} y={45} /><Atomo x={190} y={45} />
      <Atomo x={150} y={95} cloro /><Atomo x={190} y={95} cloro />
      <Seta x1={212} y1={70} x2={256} y2={70} c={cor.verde} />
      <text x={234} y={60} fontSize={12} textAnchor="middle" fill={cor.texto}>formar</text>
      <text x={234} y={88} fontSize={12} textAnchor="middle" fill={cor.verde}>libera</text>
      <Atomo x={281} y={48} /><Atomo x={299} y={48} cloro />
      <Atomo x={281} y={92} /><Atomo x={299} y={92} cloro />
      <text x={170} y={125} fontSize={12} textAnchor="middle" fill={cor.suave}>energia para quebrar e energia liberada ao formar</text>
    </svg>
  )
}
