import { cor, Seta } from './pecas'

// Camadas de rocha: as de baixo são mais antigas, e cada uma guarda fósseis diferentes
export default function CamadasDeRochaDesenho() {
  const camadas = [
    { y: 10, f: cor.verdeClaro, t: 'Osso de mamífero' },
    { y: 62, f: cor.azulClaro, t: 'Amonite' },
    { y: 114, f: cor.superficie, t: 'Peixe' },
    { y: 166, f: cor.verdeClaro, t: 'Trilobita' },
  ]
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="Quatro camadas de rocha empilhadas. A de cima é a mais nova e guarda um osso de mamífero. Em seguida vêm uma amonite, um peixe e, na camada mais funda e antiga, um trilobita.">
      {camadas.map((c) => <rect key={c.y} x={70} y={c.y} width={320} height={50} fill={c.f} stroke={cor.suave} strokeWidth={1.5} />)}
      {/* osso */}
      <g stroke={cor.texto} strokeWidth={4} strokeLinecap="round" fill={cor.superficie}>
        <line x1={150} y1={35} x2={210} y2={35} />
        <circle cx={146} cy={30} r={5} /><circle cx={146} cy={40} r={5} /><circle cx={214} cy={30} r={5} /><circle cx={214} cy={40} r={5} />
      </g>
      {/* amonite */}
      <path d="M180 87 a14 14 0 1 1 0 0.1 M180 87 a8 8 0 1 1 0 0.1" fill="none" stroke={cor.coral} strokeWidth={2.5} />
      {/* peixe */}
      <ellipse cx={180} cy={139} rx={26} ry={11} fill={cor.superficie} stroke={cor.azul} strokeWidth={2.5} />
      <path d="M206 139 l16 -10 v20z" fill={cor.superficie} stroke={cor.azul} strokeWidth={2.5} />
      <circle cx={166} cy={136} r={2.5} fill={cor.azul} />
      {/* trilobita */}
      <ellipse cx={180} cy={191} rx={30} ry={13} fill={cor.superficie} stroke={cor.amarelo} strokeWidth={2.5} />
      {[-12, -4, 4, 12].map((dx) => <line key={dx} x1={180 + dx} y1={180} x2={180 + dx} y2={202} stroke={cor.amarelo} strokeWidth={2} />)}
      {camadas.map((c) => <text key={c.t} x={250} y={c.y + 30} fontSize={12} fill={cor.texto}>{c.t}</text>)}
      <Seta x1={36} y1={190} x2={36} y2={30} c={cor.suave} />
      <text x={36} y={14} fontSize={12} textAnchor="middle" fill={cor.texto}>Novo</text>
      <text x={36} y={214} fontSize={12} textAnchor="middle" fill={cor.texto}>Antigo</text>
    </svg>
  )
}
