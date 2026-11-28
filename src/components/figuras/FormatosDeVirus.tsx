import { cor, VirusEnvelopado } from './pecas'

// Três tipos de vírus: sem envelope (icosaédrico), com envelope e bacteriófago. Legenda de cores embaixo.
export default function FormatosDeVirus() {
  const hex = Array.from({ length: 6 }, (_, k) => {
    const a = (k * Math.PI) / 3
    return [60 + 32 * Math.cos(a), 80 + 32 * Math.sin(a)]
  })
  const nomes = [['Sem envelope', 'ex.: o do resfriado', 60], ['Com envelope', 'ex.: gripe, HIV', 170], ['Bacteriófago', 'ataca bactérias', 285]] as const
  const legenda = [[cor.coral, 'Envelope e espículas', 14], [cor.azul, 'Capsídeo', 156], [cor.amarelo, 'DNA ou RNA', 240]] as const
  return (
    <svg viewBox="0 0 340 215" className="h-auto w-full" role="img" aria-label="Três tipos de vírus. Sem envelope: uma capa de proteína com faces de triângulos. Com envelope: uma bola de gordura cheia de espículas, com a capa de proteína dentro. Bacteriófago: uma cabeça com o DNA, uma cauda e pernas finas.">
      <polygon points={hex.map((p) => p.join(',')).join(' ')} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      {hex.map(([x, y]) => <line key={`${x}-${y}`} x1={60} y1={80} x2={x} y2={y} stroke={cor.azul} strokeWidth={1} opacity={0.5} />)}
      <circle cx={60} cy={80} r={11} fill={cor.superficie} stroke={cor.azul} strokeWidth={1} />
      <path d="M52 80 q 2 -5 4 0 t 4 0 t 4 0 t 4 0" fill="none" stroke={cor.amarelo} strokeWidth={1.8} />

      <VirusEnvelopado cx={170} cy={80} r={30} />

      <polygon points="285,33 303,44 303,66 285,77 267,66 267,44" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <path d="M276 50 q 9 -8 18 0 q -9 8 -18 4 q 9 -2 16 8" fill="none" stroke={cor.amarelo} strokeWidth={1.8} />
      <rect x={281} y={77} width={8} height={32} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.6} />
      {[83, 89, 95, 101].map((y) => <line key={y} x1={281} y1={y} x2={289} y2={y} stroke={cor.azul} strokeWidth={1} />)}
      <rect x={273} y={109} width={24} height={5} fill={cor.azul} />
      <polyline points="275,114 262,126 262,140" fill="none" stroke={cor.azul} strokeWidth={1.6} />
      <polyline points="295,114 308,126 308,140" fill="none" stroke={cor.azul} strokeWidth={1.6} />
      <polyline points="281,114 274,130 276,142" fill="none" stroke={cor.azul} strokeWidth={1.6} />
      <polyline points="289,114 296,130 294,142" fill="none" stroke={cor.azul} strokeWidth={1.6} />

      {nomes.map(([n, e, x]) => (
        <g key={n}>
          <text x={x} y={164} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>{n}</text>
          <text x={x} y={180} fontSize={12} textAnchor="middle" fill={cor.suave}>{e}</text>
        </g>
      ))}
      {legenda.map(([c, t, x]) => (
        <g key={t}>
          <rect x={x} y={198} width={10} height={10} rx={2} fill={c} />
          <text x={x + 15} y={207} fontSize={12} fill={cor.texto}>{t}</text>
        </g>
      ))}
    </svg>
  )
}
