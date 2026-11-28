import { cor } from './pecas'

// Divisão binária em quatro quadros: uma bactéria, copia o DNA, cresce e estrangula no meio, viram duas
function Dna({ x }: { x: number }) {
  return <circle cx={x} cy={45} r={6} fill="none" stroke={cor.amarelo} strokeWidth={2} />
}
function Seta({ x }: { x: number }) {
  return <path d={`M${x} 45 h 8 m -4 -4 l 4 4 l -4 4`} fill="none" stroke={cor.suave} strokeWidth={1.6} />
}

export default function DivisaoBinaria() {
  const celula = { fill: cor.verdeClaro, stroke: cor.verde, strokeWidth: 2.5 }
  const rotulos = [['1. Uma', 'bactéria', 35], ['2. Copia', 'o DNA', 116], ['3. Cresce e', 'se divide', 209], ['4. Duas', 'bactérias', 305]] as const
  return (
    <svg viewBox="0 0 350 105" className="h-auto w-full" role="img" aria-label="Divisão binária em quatro passos: uma bactéria; ela copia o DNA; cresce e se estrangula no meio; e vira duas bactérias iguais.">
      <rect x={10} y={32} width={50} height={26} rx={13} {...celula} />
      <Dna x={35} />
      <Seta x={67} />
      <rect x={86} y={32} width={60} height={26} rx={13} {...celula} />
      <Dna x={104} />
      <Dna x={128} />
      <Seta x={154} />
      <path d="M185 32 h 10 q 14 0 14 6 q 0 -6 14 -6 h 10 a 13 13 0 0 1 0 26 h -10 q -14 0 -14 -6 q 0 6 -14 6 h -10 a 13 13 0 0 1 0 -26 z" {...celula} />
      <Dna x={195} />
      <Dna x={223} />
      <Seta x={254} />
      <rect x={272} y={32} width={30} height={26} rx={13} {...celula} />
      <rect x={308} y={32} width={30} height={26} rx={13} {...celula} />
      <Dna x={287} />
      <Dna x={323} />
      {rotulos.map(([a, b, x]) => (
        <g key={a}>
          <text x={x} y={80} fontSize={12} textAnchor="middle" fill={cor.texto}>{a}</text>
          <text x={x} y={95} fontSize={12} textAnchor="middle" fill={cor.texto}>{b}</text>
        </g>
      ))}
    </svg>
  )
}
