import { cor } from './pecas'

// A evolução humana não é uma escada (um degrau virando o outro), e sim um arbusto com muitos galhos.
// Bolinha cheia: espécie viva hoje. Bolinha vazia: espécie extinta.
const DEGRAUS = ['chimpanzé', 'Lucy', 'H. erectus', 'nós']

export default function ArvoreNaoEscada() {
  return (
    <svg viewBox="0 0 380 236" className="h-auto w-full" role="img" aria-label="Duas imagens lado a lado. À esquerda, a ideia errada: uma escada em que o chimpanzé vira Lucy, que vira Homo erectus, que vira nós. À direita, a ideia certa: um arbusto. De um ancestral comum saem dois galhos. Um leva aos chimpanzés de hoje. O outro se divide várias vezes: um galho de Paranthropus, que se extinguiu; outro de Homo, que se divide em neandertais, extintos, e nós, vivos.">
      <text x={80} y={18} fontSize={13} textAnchor="middle" fill={cor.coral}>escada: errado</text>
      {DEGRAUS.map((d, k) => {
        const x = 34 + k * 30
        const y = 190 - k * 46
        return (
          <g key={d}>
            {k > 0 && <line x1={x - 24} y1={y + 38} x2={x - 6} y2={y + 10} stroke={cor.suave} strokeWidth={2} />}
            <circle cx={x} cy={y} r={8} fill={cor.suave} />
            <text x={x + 14} y={y + 4} fontSize={12} fill={cor.texto}>{d}</text>
          </g>
        )
      })}

      <line x1={184} y1={28} x2={184} y2={226} stroke={cor.suave} strokeWidth={1} strokeDasharray="3 4" />

      <text x={285} y={16} fontSize={13} textAnchor="middle" fill={cor.verde}>arbusto: certo</text>
      <g fill="none" stroke={cor.azul} strokeWidth={3} strokeLinecap="round">
        <path d="M 310 210 Q 350 150 366 60" />
        <path d="M 310 210 Q 290 185 276 165" />
        <path d="M 276 165 Q 250 150 228 126" />
        <path d="M 276 165 Q 280 135 276 110" />
        <path d="M 276 110 Q 256 98 246 76" />
        <path d="M 276 110 Q 288 80 290 44" />
      </g>
      <circle cx={366} cy={60} r={6} fill={cor.verde} />
      <text x={376} y={46} fontSize={12} textAnchor="end" fill={cor.texto}>chimpanzés</text>
      <circle cx={228} cy={126} r={6} fill={cor.superficie} stroke={cor.texto} strokeWidth={1.5} />
      <text x={228} y={112} fontSize={12} textAnchor="middle" fill={cor.texto}>Paranthropus</text>
      <circle cx={246} cy={76} r={6} fill={cor.superficie} stroke={cor.texto} strokeWidth={1.5} />
      <text x={246} y={62} fontSize={12} textAnchor="middle" fill={cor.texto}>neandertais</text>
      <circle cx={290} cy={44} r={6} fill={cor.verde} />
      <text x={290} y={32} fontSize={12} textAnchor="middle" fill={cor.texto}>nós</text>
      <text x={310} y={228} fontSize={12} textAnchor="middle" fill={cor.suave}>ancestral comum</text>
    </svg>
  )
}
