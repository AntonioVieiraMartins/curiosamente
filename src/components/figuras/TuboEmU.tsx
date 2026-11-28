import { cor } from './pecas'

// Tubo em U com água e óleo (800 kg/m³). Acima da linha tracejada, a coluna de óleo é 1,25 vez a de água,
// porque ρ_óleo · h_óleo = ρ_água · h_água. Na linha tracejada (mesmo líquido, mesmo nível), a pressão é igual.
export default function TuboEmU() {
  return (
    <svg viewBox="0 0 300 232" className="h-auto w-full" role="img" aria-label="Um tubo em forma de U. No fundo e no braço direito há água; no braço esquerdo, uma coluna de óleo flutua sobre a água. A coluna de óleo é mais alta que a coluna de água acima da linha de separação. Uma linha tracejada na altura da separação mostra que, no mesmo nível e no mesmo líquido, a pressão é a mesma nos dois braços.">
      <path d="M70 120 H100 V140 A50 50 0 0 0 200 140 V80 H230 V140 A80 80 0 0 1 70 140 Z" fill={cor.azulClaro} />
      <rect x={70} y={70} width={30} height={50} fill={cor.amarelo} fillOpacity={0.35} />
      <path d="M70 30 V140 A80 80 0 0 0 230 140 V30" fill="none" stroke={cor.texto} strokeWidth={2} />
      <path d="M100 30 V140 A50 50 0 0 0 200 140 V30" fill="none" stroke={cor.texto} strokeWidth={2} />
      <line x1={64} y1={120} x2={236} y2={120} stroke={cor.coral} strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={150} y={140} fontSize={12} textAnchor="middle" fill={cor.coral}>mesmo nível,</text>
      <text x={150} y={155} fontSize={12} textAnchor="middle" fill={cor.coral}>mesma pressão</text>
      <text x={85} y={60} fontSize={12} textAnchor="middle" fill={cor.amarelo}>óleo</text>
      <text x={150} y={208} fontSize={12} textAnchor="middle" fill={cor.azul}>água</text>
      <path d="M62 70 H56 V120 H62" fill="none" stroke={cor.amarelo} strokeWidth={1.5} />
      <text x={50} y={99} fontSize={12} textAnchor="end" fill={cor.texto}>h óleo</text>
      <path d="M238 80 H244 V120 H238" fill="none" stroke={cor.azul} strokeWidth={1.5} />
      <text x={250} y={104} fontSize={12} fill={cor.texto}>h água</text>
    </svg>
  )
}
