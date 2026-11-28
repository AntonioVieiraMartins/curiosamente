import { cor, VirusEnvelopado } from './pecas'

// A espícula do vírus só encaixa no receptor certo, como chave em fechadura.
// Esquerda: ponta em V num receptor com entalhe em V (encaixa). Direita: mesmo vírus, entalhe quadrado (não encaixa).
export default function ChaveEFechadura() {
  return (
    <svg viewBox="0 0 320 190" className="h-auto w-full" role="img" aria-label="Dois quadros. No primeiro, a ponta da espícula do vírus encaixa no receptor da célula e o vírus entra. No segundo, o receptor de outra célula tem outro formato, a ponta não encaixa e o vírus não entra.">
      <text x={78} y={16} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.verde}>Encaixa:</text>
      <text x={78} y={31} fontSize={12} textAnchor="middle" fill={cor.texto}>o vírus entra</text>
      <VirusEnvelopado cx={78} cy={72} r={18} semEspiculaEmbaixo />
      <line x1={78} y1={90} x2={78} y2={116} stroke={cor.coral} strokeWidth={2.5} />
      <rect x={6} y={132} width={144} height={50} rx={10} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <path d="M60 132 v -16 h 10 l 8 10 l 8 -10 h 10 v 16 z" fill={cor.verde} />
      <polygon points="70,116 86,116 78,126" fill={cor.coral} />
      <text x={78} y={157} fontSize={12} textAnchor="middle" fill={cor.texto}>Célula com a</text>
      <text x={78} y={172} fontSize={12} textAnchor="middle" fill={cor.texto}>fechadura certa</text>

      <text x={242} y={16} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.coral}>Não encaixa:</text>
      <text x={242} y={31} fontSize={12} textAnchor="middle" fill={cor.texto}>o vírus não entra</text>
      <VirusEnvelopado cx={242} cy={64} r={18} semEspiculaEmbaixo />
      <line x1={242} y1={82} x2={242} y2={100} stroke={cor.coral} strokeWidth={2.5} />
      <polygon points="234,100 250,100 242,110" fill={cor.coral} />
      <rect x={170} y={132} width={144} height={50} rx={10} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <path d="M224 132 v -16 h 10 v 9 h 16 v -9 h 10 v 16 z" fill={cor.verde} />
      <text x={242} y={157} fontSize={12} textAnchor="middle" fill={cor.texto}>Outra célula,</text>
      <text x={242} y={172} fontSize={12} textAnchor="middle" fill={cor.texto}>outra fechadura</text>
    </svg>
  )
}
