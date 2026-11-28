import { cor } from './pecas'

// Triglicerídeo: um glicerol ligado a três ácidos graxos (cadeias longas de carbono, em zigue-zague)
export default function Triglicerideo() {
  const ys = [52, 92, 132]
  const zigue = (y: number) => `M84 ${y} ` + Array.from({ length: 12 }, (_, i) => `L${104 + i * 18} ${y + (i % 2 === 0 ? -8 : 8)}`).join(' ')
  return (
    <svg viewBox="0 0 330 160" className="h-auto w-full" role="img" aria-label="Um triglicerídeo em forma de E: à esquerda, o glicerol; dele saem três cadeias longas em zigue-zague, os ácidos graxos.">
      <text x={205} y={20} fontSize={12} textAnchor="middle" fill={cor.texto}>três cadeias de ácido graxo</text>
      <rect x={20} y={34} width={64} height={116} rx={10} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <text x={52} y={96} fontSize={12} textAnchor="middle" fill={cor.texto}>glicerol</text>
      {ys.map((y) => <path key={y} d={zigue(y)} fill="none" stroke={cor.amarelo} strokeWidth={2.5} strokeLinejoin="round" />)}
    </svg>
  )
}
