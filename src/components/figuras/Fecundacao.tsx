import { cor, Seta } from './pecas'

// Óvulo + espermatozoide = zigoto
export default function Fecundacao() {
  return (
    <svg viewBox="0 0 400 180" className="h-auto w-full" role="img" aria-label="Um óvulo grande e redondo, um espermatozoide pequeno com cabeça e cauda, e uma seta que leva ao zigoto, a primeira célula do novo ser, com os dois conjuntos de genes juntos.">
      <circle cx={60} cy={80} r={42} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={3} />
      <circle cx={60} cy={80} r={13} fill={cor.superficie} stroke={cor.verde} strokeWidth={2} />
      <text x={120} y={86} fontSize={20} textAnchor="middle" fill={cor.texto}>+</text>
      <ellipse cx={150} cy={80} rx={11} ry={8} fill={cor.azul} />
      <path d="M161 80 q8 -9 16 0 t16 0 t16 0" fill="none" stroke={cor.azul} strokeWidth={2.4} strokeLinecap="round" />
      <Seta x1={226} y1={80} x2={262} y2={80} />
      <circle cx={332} cy={80} r={42} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={3} />
      <circle cx={332} cy={80} r={14} fill={cor.superficie} stroke={cor.texto} strokeWidth={2} />
      <text x={60} y={150} fontSize={12} textAnchor="middle" fill={cor.texto}>Óvulo (n)</text>
      <text x={172} y={150} fontSize={12} textAnchor="middle" fill={cor.texto}>Espermatozoide (n)</text>
      <text x={332} y={150} fontSize={12} textAnchor="middle" fill={cor.texto}>Zigoto (2n)</text>
      <text x={200} y={174} fontSize={12} textAnchor="middle" fill={cor.suave}>Fora de escala: o óvulo é muito maior</text>
    </svg>
  )
}
