import { cor } from './pecas'

// Óleo (~0,92 g/mL), água (1,0) e mel (~1,4) se empilham do menos ao mais denso.
// A rolha (~0,2 g/mL) boia no topo; a moeda (metal, ~8 g/mL) vai ao fundo.
export default function ColunaDeDensidade() {
  return (
    <svg viewBox="0 0 320 218" className="h-auto w-full" role="img" aria-label="Um copo alto com três camadas: óleo em cima, água no meio e mel embaixo. Uma rolha boia no topo e uma moeda está no fundo. O menos denso fica por cima.">
      <rect x={52} y={40} width={76} height={50} fill={cor.amarelo} fillOpacity={0.2} />
      <rect x={52} y={90} width={76} height={50} fill={cor.azulClaro} />
      <rect x={52} y={140} width={76} height={63} fill={cor.amarelo} fillOpacity={0.55} />
      <rect x={50} y={22} width={80} height={183} rx={6} fill="none" stroke={cor.suave} strokeWidth={2.5} />
      <rect x={76} y={32} width={28} height={14} rx={3} fill={cor.superficie} stroke={cor.amarelo} strokeWidth={2} />
      <ellipse cx={90} cy={198} rx={14} ry={4} fill={cor.suave} />
      <text x={42} y={44} fontSize={12} textAnchor="end" fill={cor.texto}>rolha</text>
      <text x={42} y={202} fontSize={12} textAnchor="end" fill={cor.texto}>moeda</text>
      <text x={142} y={69} fontSize={12} fill={cor.texto}>óleo: cerca de 0,92 g/mL</text>
      <text x={142} y={119} fontSize={12} fill={cor.texto}>água: 1,0 g/mL</text>
      <text x={142} y={176} fontSize={12} fill={cor.texto}>mel: cerca de 1,4 g/mL</text>
    </svg>
  )
}
