import { cor, VirusEnvelopado } from './pecas'

// Bactéria e vírus lado a lado. O vírus está ampliado; o pontinho coral mostra o tamanho dele na escala da bactéria
// (bactéria de 2 µm = 160 unidades, então um vírus de 0,1 µm = 8 unidades).
export default function BacteriaEVirus() {
  const ribossomos = [[40, 62], [48, 86], [140, 60], [150, 86], [118, 88], [62, 74]]
  return (
    <svg viewBox="0 0 320 150" className="h-auto w-full" role="img" aria-label="À esquerda, uma bactéria em forma de bastão, com DNA, ribossomos e um flagelo. À direita, um vírus redondo com espículas, desenhado bem maior do que é.">
      <text x={95} y={24} fontSize={14} fontWeight={600} textAnchor="middle" fill={cor.texto}>Bactéria</text>
      <rect x={15} y={45} width={160} height={54} rx={27} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={3} />
      <path d="M70 72 c 8 -14 20 10 30 -2 s 18 14 26 0 s -14 -10 -26 4 s -22 -8 -30 -2" fill="none" stroke={cor.amarelo} strokeWidth={1.8} />
      {ribossomos.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} fill={cor.azul} />)}
      <path d="M175 72 q 7 -8 14 0 t 14 0 t 14 0" fill="none" stroke={cor.verde} strokeWidth={2} />
      <circle cx={196} cy={98} r={4} fill={cor.coral} />
      <text x={95} y={124} fontSize={13} textAnchor="middle" fill={cor.texto}>uma célula completa</text>
      <text x={95} y={140} fontSize={13} textAnchor="middle" fill={cor.suave}>cerca de 2 µm</text>

      <text x={268} y={24} fontSize={14} fontWeight={600} textAnchor="middle" fill={cor.texto}>Vírus (ampliado)</text>
      <VirusEnvelopado cx={268} cy={72} r={24} />
      <text x={268} y={124} fontSize={13} textAnchor="middle" fill={cor.texto}>não é uma célula</text>
      <text x={268} y={140} fontSize={13} textAnchor="middle" fill={cor.suave}>cerca de 0,1 µm</text>
    </svg>
  )
}
