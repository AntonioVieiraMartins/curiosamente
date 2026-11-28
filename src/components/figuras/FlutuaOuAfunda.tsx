import { cor, Seta } from './pecas'

// Dois corpos na água: um flutua (empuxo = peso) e outro afunda (peso maior que o empuxo)
export default function FlutuaOuAfunda() {
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Dois tanques de água. À esquerda, um bloco flutua com metade para fora e as setas de peso e empuxo do mesmo tamanho. À direita, um bloco no fundo, com a seta do peso maior que a do empuxo.">
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={10 + i * 200} y={100} width={180} height={100} fill={cor.azulClaro} />
          <path d={`M${10 + i * 200} 50 V200 H${190 + i * 200} V50`} fill="none" stroke={cor.azul} strokeWidth={2.5} />
        </g>
      ))}
      <rect x={60} y={72} width={80} height={60} rx={4} fill={cor.superficie} stroke={cor.coral} strokeWidth={3} />
      <rect x={260} y={134} width={80} height={60} rx={4} fill={cor.superficie} stroke={cor.coral} strokeWidth={3} />
      <Seta x1={100} y1={102} x2={100} y2={160} c={cor.coral} largura={3} />
      <Seta x1={100} y1={102} x2={100} y2={44} c={cor.verde} largura={3} />
      <Seta x1={300} y1={164} x2={300} y2={236} c={cor.coral} largura={3} />
      <Seta x1={300} y1={164} x2={300} y2={120} c={cor.verde} largura={3} />
      <text x={110} y={156} fontSize={12} fill={cor.texto}>P</text>
      <text x={110} y={60} fontSize={12} fill={cor.texto}>E</text>
      <text x={310} y={232} fontSize={12} fill={cor.texto}>P</text>
      <text x={310} y={134} fontSize={12} fill={cor.texto}>E</text>
      <text x={100} y={20} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>Flutua: E = P</text>
      <text x={300} y={20} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>Afunda: P maior que E</text>
    </svg>
  )
}
