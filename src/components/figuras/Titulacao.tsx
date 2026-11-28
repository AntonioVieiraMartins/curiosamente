import { cor } from './pecas'

// Montagem da titulação: bureta com a base (concentração conhecida) pingando no frasco com o ácido e o indicador
export default function Titulacao() {
  const marcas = Array.from({ length: 11 }, (_, k) => 40 + k * 12)
  return (
    <svg viewBox="0 0 340 274" className="h-auto w-full" role="img" aria-label="Montagem de uma titulação. Uma bureta, um tubo de vidro comprido e graduado, presa num suporte, contém a base de concentração conhecida. Embaixo dela há uma torneira, de onde cai uma gota. A gota cai num frasco erlenmeyer, que contém o ácido e algumas gotas de fenolftaleína.">
      <rect x={40} y={264} width={150} height={8} rx={2} fill={cor.suave} />
      <line x1={60} y1={18} x2={60} y2={264} stroke={cor.suave} strokeWidth={4} />
      <line x1={60} y1={62} x2={132} y2={62} stroke={cor.suave} strokeWidth={3} />
      <rect x={132} y={22} width={16} height={150} fill={cor.superficie} stroke={cor.texto} strokeWidth={1.8} />
      <rect x={133} y={50} width={14} height={121} fill={cor.azulClaro} />
      {marcas.map((y) => <line key={y} x1={142} y1={y} x2={148} y2={y} stroke={cor.texto} strokeWidth={1} />)}
      <rect x={126} y={174} width={28} height={6} rx={2} fill={cor.texto} />
      <polygon points="136,180 144,180 140,194" fill={cor.texto} />
      <circle cx={140} cy={204} r={3} fill={cor.azul} />
      <polygon points="133,212 147,212 147,226 178,264 102,264 133,226" fill={cor.superficie} stroke={cor.texto} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="119,244 161,244 178,264 102,264" fill={cor.coral} fillOpacity={0.3} />
      <text x={162} y={80} fontSize={12} fill={cor.texto}>bureta: a base,</text>
      <text x={162} y={95} fontSize={12} fill={cor.texto}>de concentração</text>
      <text x={162} y={110} fontSize={12} fill={cor.texto}>conhecida</text>
      <text x={162} y={181} fontSize={12} fill={cor.texto}>torneira: gota a gota</text>
      <text x={184} y={238} fontSize={12} fill={cor.texto}>frasco: o ácido</text>
      <text x={184} y={253} fontSize={12} fill={cor.texto}>e o indicador</text>
    </svg>
  )
}
