import { cor } from './pecas'

// Movimento uniforme: o carro anda a mesma distância (20 m) a cada segundo
export function Carrinho({ x, y, opacidade = 1 }: { x: number; y: number; opacidade?: number }) {
  return (
    <g opacity={opacidade}>
      <rect x={x - 8} y={y - 13} width={15} height={8} rx={3} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <rect x={x - 16} y={y - 6} width={32} height={12} rx={4} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <circle cx={x - 9} cy={y + 7} r={4} fill={cor.texto} />
      <circle cx={x + 9} cy={y + 7} r={4} fill={cor.texto} />
    </g>
  )
}

export default function PosicoesNoMru() {
  const posicoes = [0, 1, 2, 3, 4].map((k) => ({ k, x: 40 + 65 * k }))
  return (
    <svg viewBox="0 0 340 105" className="h-auto w-full" role="img" aria-label="Um carro desenhado em cinco instantes, de 0 a 4 segundos. A cada segundo ele avança 20 metros: 0, 20, 40, 60 e 80 metros, com espaços iguais entre as posições.">
      {posicoes.map(({ k, x }) => (
        <g key={k}>
          <text x={x} y={18} fontSize={12} textAnchor="middle" fill={cor.suave}>{k} s</text>
          <Carrinho x={x} y={40} opacidade={0.35 + 0.16 * k} />
          <line x1={x} y1={62} x2={x} y2={70} stroke={cor.texto} strokeWidth={1.5} />
          <text x={x} y={84} fontSize={12} textAnchor="middle" fill={cor.texto}>{k * 20} m</text>
        </g>
      ))}
      <line x1={20} y1={66} x2={320} y2={66} stroke={cor.texto} strokeWidth={1.5} />
      <text x={170} y={101} fontSize={12} textAnchor="middle" fill={cor.suave}>a cada 1 s, o carro anda os mesmos 20 m</text>
    </svg>
  )
}
