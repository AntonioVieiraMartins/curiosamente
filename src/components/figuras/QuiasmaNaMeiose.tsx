import { cor } from './pecas'

// Crossing-over: na prófase I, duas cromátides não irmãs trocam pedaços (o X do quiasma).
// Das quatro cromátides, duas continuam parentais e duas viram recombinantes.
function Cromatide({ y, partes }: { y: number; partes: [string, string, string, string] }) {
  // partes: cor da metade esquerda, alelo da esquerda, cor da metade direita, alelo da direita
  const [c1, a1, c2, a2] = partes
  return (
    <g>
      <rect x={0} y={y} width={50} height={12} rx={6} fill={c1} />
      <rect x={44} y={y} width={56} height={12} rx={6} fill={c2} />
      <text x={18} y={y + 10} fontSize={12} textAnchor="middle" fill="white">{a1}</text>
      <text x={82} y={y + 10} fontSize={12} textAnchor="middle" fill="white">{a2}</text>
    </g>
  )
}

export default function QuiasmaNaMeiose() {
  const A = cor.azul
  const C = cor.coral
  return (
    <svg viewBox="0 0 340 164" className="h-auto w-full" role="img" aria-label="Crossing-over em três passos. Primeiro, um par de homólogos duplicados: duas cromátides azuis com A e B e duas coral com a e b. No meio, duas cromátides não irmãs se cruzam entre os genes A e B, formando um quiasma em X. No fim, quatro cromátides: A B e a b, que são parentais, e A b e a B, que são recombinantes.">
      <text x={50} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>1. homólogos</text>
      <g transform="translate(0 28)">
        <Cromatide y={0} partes={[A, 'A', A, 'B']} />
        <Cromatide y={16} partes={[A, 'A', A, 'B']} />
        <Cromatide y={40} partes={[C, 'a', C, 'b']} />
        <Cromatide y={56} partes={[C, 'a', C, 'b']} />
      </g>

      <text x={170} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>2. quiasma</text>
      <g transform="translate(130 28)">
        <rect x={0} y={0} width={80} height={12} rx={6} fill={A} />
        <path d="M 0 22 h 34 L 50 46 h 30 v 12 h -36 L 28 34 h -28 z" fill={A} />
        <path d="M 0 46 h 28 L 44 22 h 36 v 12 h -30 L 34 58 h -34 z" fill={C} fillOpacity={0.85} />
        <rect x={0} y={64} width={80} height={12} rx={6} fill={C} />
        <text x={14} y={10} fontSize={12} textAnchor="middle" fill="white">A</text>
        <text x={66} y={10} fontSize={12} textAnchor="middle" fill="white">B</text>
        <text x={14} y={74} fontSize={12} textAnchor="middle" fill="white">a</text>
        <text x={66} y={74} fontSize={12} textAnchor="middle" fill="white">b</text>
      </g>

      <text x={290} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>3. resultado</text>
      <g transform="translate(240 28)">
        <Cromatide y={0} partes={[A, 'A', A, 'B']} />
        <Cromatide y={16} partes={[A, 'A', C, 'b']} />
        <Cromatide y={40} partes={[C, 'a', A, 'B']} />
        <Cromatide y={56} partes={[C, 'a', C, 'b']} />
      </g>
      <text x={170} y={130} fontSize={12} textAnchor="middle" fill={cor.texto}>AB e ab: parentais · <tspan fill={cor.coral}>Ab e aB: recombinantes</tspan></text>
      <text x={170} y={154} fontSize={12} textAnchor="middle" fill={cor.suave}>a troca acontece entre cromátides de homólogos diferentes</text>
    </svg>
  )
}
