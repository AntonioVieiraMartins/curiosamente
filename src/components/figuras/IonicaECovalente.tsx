import { cor, Seta } from './pecas'

// Ligação iônica (um átomo doa elétron) e covalente (dois átomos compartilham)
export default function IonicaECovalente() {
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="À esquerda, ligação iônica: o sódio doa um elétron ao cloro e viram íons Na mais e Cl menos que se atraem. À direita, ligação covalente: dois átomos de hidrogênio compartilham um par de elétrons.">
      <text x={100} y={18} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>Iônica: um doa</text>
      <text x={300} y={18} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>Covalente: dividem</text>
      <line x1={200} y1={30} x2={200} y2={220} stroke={cor.suave} strokeDasharray="3 4" />
      <circle cx={50} cy={80} r={24} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <text x={50} y={85} fontSize={13} textAnchor="middle" fill={cor.texto}>Na</text>
      <circle cx={140} cy={80} r={28} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <text x={140} y={85} fontSize={13} textAnchor="middle" fill={cor.texto}>Cl</text>
      <circle cx={94} cy={52} r={4} fill={cor.coral} />
      <Seta x1={80} y1={44} x2={120} y2={44} c={cor.coral} />
      <text x={100} y={36} fontSize={12} textAnchor="middle" fill={cor.suave}>elétron</text>
      <Seta x1={100} y1={118} x2={100} y2={140} />
      <circle cx={70} cy={176} r={20} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <text x={70} y={181} fontSize={13} textAnchor="middle" fill={cor.texto}>Na⁺</text>
      <circle cx={125} cy={176} r={26} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <text x={125} y={181} fontSize={13} textAnchor="middle" fill={cor.texto}>Cl⁻</text>
      <text x={100} y={220} fontSize={12} textAnchor="middle" fill={cor.suave}>cargas opostas se atraem</text>
      <circle cx={282} cy={86} r={30} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <circle cx={322} cy={86} r={30} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <circle cx={302} cy={80} r={4} fill={cor.coral} />
      <circle cx={302} cy={92} r={4} fill={cor.coral} />
      <text x={266} y={91} fontSize={13} textAnchor="middle" fill={cor.texto}>H</text>
      <text x={338} y={91} fontSize={13} textAnchor="middle" fill={cor.texto}>H</text>
      <text x={302} y={142} fontSize={12} textAnchor="middle" fill={cor.suave}>par de elétrons</text>
      <text x={302} y={158} fontSize={12} textAnchor="middle" fill={cor.suave}>compartilhado</text>
      <text x={302} y={196} fontSize={14} fontWeight={700} textAnchor="middle" fill={cor.texto}>H – H</text>
    </svg>
  )
}
