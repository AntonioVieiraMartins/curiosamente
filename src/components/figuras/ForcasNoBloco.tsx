import { cor, Seta } from './pecas'

// Forças num bloco sendo puxado numa mesa
export default function ForcasNoBloco() {
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="Um bloco sobre uma mesa com quatro setas saindo dele: o peso para baixo, a força normal para cima, uma força que puxa para a direita e o atrito para a esquerda.">
      <line x1={20} y1={150} x2={380} y2={150} stroke={cor.texto} strokeWidth={3} />
      <rect x={150} y={90} width={100} height={60} rx={4} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <Seta x1={200} y1={120} x2={200} y2={34} c={cor.verde} largura={3} />
      <text x={212} y={42} fontSize={13} fill={cor.texto}>Normal (N)</text>
      <Seta x1={200} y1={120} x2={200} y2={206} c={cor.coral} largura={3} />
      <text x={212} y={204} fontSize={13} fill={cor.texto}>Peso (P)</text>
      <Seta x1={250} y1={120} x2={350} y2={120} c={cor.azul} largura={3} />
      <text x={352} y={106} fontSize={13} textAnchor="end" fill={cor.texto}>Força (F)</text>
      <Seta x1={150} y1={134} x2={80} y2={134} c={cor.amarelo} largura={3} />
      <text x={78} y={120} fontSize={13} textAnchor="end" fill={cor.texto}>Atrito</text>
    </svg>
  )
}
