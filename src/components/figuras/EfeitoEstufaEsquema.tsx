import { cor, Seta } from './pecas'

// Efeito estufa: a luz entra, o calor sobe e parte dele volta
export default function EfeitoEstufaEsquema() {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="Esquema do efeito estufa. A luz do sol atravessa a atmosfera e aquece a superfície. A superfície devolve calor para cima. Parte desse calor escapa para o espaço e parte é segurada pelos gases da atmosfera e volta para a superfície.">
      <text x={10} y={20} fontSize={12} fill={cor.suave}>Espaço</text>
      <rect x={4} y={96} width={392} height={48} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <text x={150} y={125} fontSize={12} textAnchor="middle" fill={cor.texto}>Atmosfera com gases estufa</text>
      <rect x={4} y={206} width={392} height={58} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <text x={14} y={252} fontSize={12} fill={cor.texto}>Superfície da Terra</text>
      <Seta x1={60} y1={30} x2={90} y2={202} c={cor.amarelo} largura={3} />
      <Seta x1={104} y1={30} x2={134} y2={202} c={cor.amarelo} largura={3} />
      <text x={80} y={14} fontSize={12} textAnchor="middle" fill={cor.texto}>Luz do sol</text>
      <Seta x1={382} y1={204} x2={382} y2={34} c={cor.coral} largura={3} />
      <text x={396} y={22} fontSize={12} textAnchor="end" fill={cor.texto}>Calor que escapa</text>
      <Seta x1={266} y1={204} x2={266} y2={146} c={cor.coral} largura={3} />
      <Seta x1={254} y1={146} x2={218} y2={202} c={cor.coral} largura={3} />
      <text x={282} y={180} fontSize={12} textAnchor="start" fill={cor.texto}>Calor que volta</text>
    </svg>
  )
}
