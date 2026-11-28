import { cor, Seta } from './pecas'

// Pilha de Daniell: zinco, cobre, fio, ponte salina
export default function PilhaDeDaniellDesenho() {
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Pilha de Daniell: dois copos, um com uma placa de zinco em solução de sulfato de zinco e outro com uma placa de cobre em solução de sulfato de cobre. Um fio liga as placas passando por um voltímetro e os elétrons correm do zinco para o cobre. Uma ponte salina liga as duas soluções.">
      <rect x={40} y={116} width={120} height={104} rx={8} fill={cor.azulClaro} stroke={cor.texto} strokeWidth={2.5} />
      <rect x={240} y={116} width={120} height={104} rx={8} fill={cor.azulClaro} stroke={cor.texto} strokeWidth={2.5} />
      <rect x={72} y={64} width={16} height={110} fill={cor.superficie} stroke={cor.suave} strokeWidth={2.5} />
      <rect x={312} y={64} width={16} height={110} fill={cor.superficie} stroke={cor.coral} strokeWidth={2.5} />
      <path d="M80 64 V40 H184 M216 40 H320 V64" fill="none" stroke={cor.texto} strokeWidth={2.5} />
      <circle cx={200} cy={40} r={16} fill={cor.superficie} stroke={cor.texto} strokeWidth={2.5} />
      <text x={200} y={45} fontSize={14} fontWeight={700} textAnchor="middle" fill={cor.texto}>V</text>
      <path d="M130 150 V98 H270 V150" fill="none" stroke={cor.amarelo} strokeWidth={10} strokeLinejoin="round" />
      <Seta x1={100} y1={26} x2={160} y2={26} c={cor.coral} />
      <text x={130} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>elétrons</text>
      <text x={200} y={88} fontSize={12} textAnchor="middle" fill={cor.texto}>ponte salina</text>
      <text x={100} y={206} fontSize={12} textAnchor="middle" fill={cor.texto}>ZnSO₄</text>
      <text x={300} y={206} fontSize={12} textAnchor="middle" fill={cor.texto}>CuSO₄</text>
      <text x={100} y={242} fontSize={12} textAnchor="middle" fill={cor.texto}>Zn: ânodo (−)</text>
      <text x={300} y={242} fontSize={12} textAnchor="middle" fill={cor.texto}>Cu: cátodo (+)</text>
    </svg>
  )
}
