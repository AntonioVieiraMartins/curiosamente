import { cor } from './pecas'

// Maionese: gotas de óleo na água, cercadas pela lecitina da gema (cabeça na água, cauda no óleo)
export default function GotaDeEmulsao() {
  const cx = 110, cy = 95
  const moleculas = Array.from({ length: 14 }, (_, k) => (k * 2 * Math.PI) / 14)
  return (
    <svg viewBox="0 0 340 190" className="h-auto w-full" role="img" aria-label="Uma gota de óleo dentro da água, cercada por moléculas de lecitina da gema. Cada molécula tem a cabeça virada para a água e a cauda enfiada no óleo, o que impede as gotas de se juntarem.">
      <rect x={0} y={0} width={220} height={190} rx={14} fill={cor.azulClaro} />
      <text x={20} y={26} fontSize={13} fill={cor.texto}>água</text>
      <circle cx={cx} cy={cy} r={50} fill={cor.amarelo} fillOpacity={0.25} stroke={cor.amarelo} strokeWidth={1.5} />
      <text x={cx} y={cy + 5} fontSize={13} textAnchor="middle" fill={cor.texto}>óleo</text>
      {moleculas.map((a) => (
        <g key={a}>
          <line x1={cx + Math.cos(a) * 57} y1={cy + Math.sin(a) * 57} x2={cx + Math.cos(a) * 38} y2={cy + Math.sin(a) * 38} stroke={cor.texto} strokeWidth={2} />
          <circle cx={cx + Math.cos(a) * 62} cy={cy + Math.sin(a) * 62} r={5} fill={cor.coral} />
        </g>
      ))}
      <text x={282} y={30} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.texto}>lecitina (gema)</text>
      <circle cx={242} cy={68} r={5} fill={cor.coral} />
      <text x={254} y={66} fontSize={12} fill={cor.texto}>cabeça: gosta</text>
      <text x={254} y={81} fontSize={12} fill={cor.texto}>de água</text>
      <line x1={234} y1={118} x2={250} y2={118} stroke={cor.texto} strokeWidth={2} />
      <text x={254} y={116} fontSize={12} fill={cor.texto}>cauda: gosta</text>
      <text x={254} y={131} fontSize={12} fill={cor.texto}>de gordura</text>
    </svg>
  )
}
