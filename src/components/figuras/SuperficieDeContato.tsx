import { cor } from './pecas'

// O mesmo material inteiro ou picado em 9 pedaços: picado, muito mais superfície fica exposta para as colisões
export default function SuperficieDeContato() {
  const pedacos = Array.from({ length: 9 }, (_, i) => [200 + (i % 3) * 24, 34 + Math.floor(i / 3) * 24])
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full" role="img" aria-label="À esquerda, um bloco inteiro: só a superfície de fora, marcada em coral, pode reagir. À direita, o mesmo bloco picado em nove pedaços separados: as bordas de todos ficam expostas e a reação é mais rápida.">
      <rect x={50} y={34} width={66} height={66} fill={cor.azulClaro} stroke={cor.coral} strokeWidth={3} />
      {pedacos.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={18} height={18} fill={cor.azulClaro} stroke={cor.coral} strokeWidth={3} />)}
      <text x={83} y={124} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Inteiro</text>
      <text x={83} y={140} fontSize={12} textAnchor="middle" fill={cor.texto}>pouca superfície</text>
      <text x={233} y={124} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Picado</text>
      <text x={233} y={140} fontSize={12} textAnchor="middle" fill={cor.texto}>muito mais superfície</text>
    </svg>
  )
}
