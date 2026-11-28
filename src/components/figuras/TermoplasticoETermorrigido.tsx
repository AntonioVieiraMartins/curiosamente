import { cor } from './pecas'

// Termoplástico: cadeias soltas, que escorregam ao aquecer. Termorrígido: cadeias presas umas às outras por ligações cruzadas.
function Cadeias({ x0, pontes }: { x0: number; pontes: boolean }) {
  const ys = [48, 74, 100, 126]
  const onda = (y: number) => `M${x0} ${y} q 12 -9 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0`
  return (
    <g>
      {ys.map((y) => <path key={y} d={onda(y)} fill="none" stroke={cor.azul} strokeWidth={2.5} strokeLinecap="round" />)}
      {pontes && ys.slice(0, 3).map((y, i) => [24, 72, 120].map((dx) => {
        const x = x0 + dx + (i % 2) * 24
        return <line key={`${y}-${dx}`} x1={x} y1={y + 1} x2={x} y2={y + 25} stroke={cor.coral} strokeWidth={2.5} />
      }))}
    </g>
  )
}

export default function TermoplasticoETermorrigido() {
  return (
    <svg viewBox="0 0 340 182" className="h-auto w-full" role="img" aria-label="À esquerda, um termoplástico: quatro cadeias longas e soltas, que escorregam umas sobre as outras quando aquecidas. À direita, um termorrígido: as mesmas cadeias presas umas às outras por ligações cruzadas, formando uma rede que não amolece.">
      <text x={85} y={20} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Termoplástico</text>
      <Cadeias x0={13} pontes={false} />
      <text x={85} y={158} fontSize={12} textAnchor="middle" fill={cor.texto}>cadeias soltas:</text>
      <text x={85} y={173} fontSize={12} textAnchor="middle" fill={cor.texto}>amolece no calor</text>
      <text x={255} y={20} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Termorrígido</text>
      <Cadeias x0={183} pontes />
      <text x={255} y={158} fontSize={12} textAnchor="middle" fill={cor.texto}>cadeias amarradas:</text>
      <text x={255} y={173} fontSize={12} textAnchor="middle" fill={cor.texto}>não amolece</text>
    </svg>
  )
}
