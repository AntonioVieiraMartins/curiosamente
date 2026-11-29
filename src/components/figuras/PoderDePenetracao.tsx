import { cor, Seta } from './pecas'

// Alfa para numa folha de papel; beta atravessa o papel e para numa placa fina de alumínio;
// gama atravessa os dois e só é bem freada por chumbo grosso ou concreto.
export default function PoderDePenetracao() {
  return (
    <svg viewBox="0 0 340 200" className="h-auto w-full" role="img" aria-label="Três setas saem de uma fonte radioativa, à esquerda, em direção a três barreiras. A seta alfa para na folha de papel. A seta beta atravessa o papel e para na placa de alumínio. A seta gama atravessa o papel e o alumínio e só é freada pelo bloco de chumbo, perdendo força dentro dele.">
      <rect x={8} y={50} width={36} height={100} rx={8} fill={cor.amarelo} fillOpacity={0.35} stroke={cor.amarelo} strokeWidth={2} />
      <text x={26} y={170} fontSize={12} textAnchor="middle" fill={cor.texto}>fonte</text>

      <rect x={120} y={30} width={6} height={140} fill={cor.superficie} stroke={cor.texto} strokeWidth={1.5} />
      <rect x={180} y={30} width={14} height={140} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <rect x={248} y={30} width={50} height={140} fill={cor.suave} fillOpacity={0.35} stroke={cor.texto} strokeWidth={1.5} />
      <text x={123} y={190} fontSize={12} textAnchor="middle" fill={cor.texto}>papel</text>
      <text x={187} y={190} fontSize={12} textAnchor="middle" fill={cor.texto}>alumínio</text>
      <text x={273} y={190} fontSize={12} textAnchor="middle" fill={cor.texto}>chumbo</text>

      <Seta x1={46} y1={66} x2={118} y2={66} c={cor.coral} largura={3} />
      <text x={56} y={56} fontSize={13} fill={cor.coral}>alfa (α)</text>

      <Seta x1={46} y1={100} x2={178} y2={100} c={cor.azul} largura={3} />
      <text x={56} y={92} fontSize={13} fill={cor.azul}>beta (β)</text>

      <line x1={46} y1={136} x2={248} y2={136} stroke={cor.verde} strokeWidth={3} />
      <line x1={248} y1={136} x2={290} y2={136} stroke={cor.verde} strokeWidth={2} strokeDasharray="5 4" />
      <text x={56} y={128} fontSize={13} fill={cor.verde}>gama (γ)</text>
    </svg>
  )
}
