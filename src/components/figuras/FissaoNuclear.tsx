import { cor, Seta } from './pecas'

// Fissão: um nêutron atinge o urânio-235, que se parte em bário-141 e criptônio-92, soltando 3 nêutrons e energia
function Neutron({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={6} fill={cor.suave} />
}

export default function FissaoNuclear() {
  return (
    <svg viewBox="0 0 340 210" className="h-auto w-full" role="img" aria-label="Um nêutron vem da esquerda e atinge um núcleo grande de urânio-235. O núcleo se parte em dois núcleos menores, bário-141 e criptônio-92, e solta três nêutrons novos e muita energia. Cada nêutron novo pode partir outro núcleo de urânio.">
      <Neutron x={22} y={100} />
      <text x={4} y={124} fontSize={12} fill={cor.texto}>nêutron</text>
      <Seta x1={32} y1={100} x2={62} y2={100} c={cor.texto} largura={1.5} />

      <circle cx={100} cy={100} r={34} fill={cor.coral} fillOpacity={0.35} stroke={cor.coral} strokeWidth={2} />
      <text x={100} y={97} fontSize={12} textAnchor="middle" fill={cor.texto}>urânio</text>
      <text x={100} y={112} fontSize={12} textAnchor="middle" fill={cor.texto}>235</text>

      <Seta x1={140} y1={86} x2={196} y2={52} c={cor.texto} largura={1.5} />
      <Seta x1={140} y1={114} x2={194} y2={146} c={cor.texto} largura={1.5} />

      <circle cx={226} cy={42} r={33} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <text x={226} y={39} fontSize={12} textAnchor="middle" fill={cor.texto}>bário</text>
      <text x={226} y={53} fontSize={12} textAnchor="middle" fill={cor.texto}>141</text>

      <circle cx={226} cy={166} r={30} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <text x={226} y={163} fontSize={12} textAnchor="middle" fill={cor.texto}>criptônio</text>
      <text x={226} y={177} fontSize={12} textAnchor="middle" fill={cor.texto}>92</text>

      <Neutron x={290} y={78} />
      <Neutron x={306} y={102} />
      <Neutron x={290} y={126} />
      <Seta x1={152} y1={100} x2={276} y2={100} c={cor.suave} largura={1.2} />
      <text x={302} y={146} fontSize={12} textAnchor="middle" fill={cor.texto}>3 nêutrons</text>
      <text x={186} y={96} fontSize={12} textAnchor="middle" fill={cor.amarelo}>energia</text>
    </svg>
  )
}
