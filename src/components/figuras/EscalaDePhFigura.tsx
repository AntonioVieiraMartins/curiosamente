import { cor } from './pecas'

// Faixa do pH de 0 a 14 com exemplos do dia a dia
export default function EscalaDePhFigura() {
  const x = (p: number) => 20 + (p + 0.5) * 24
  return (
    <svg viewBox="0 0 400 140" className="h-auto w-full" role="img" aria-label="Faixa numerada de 0 a 14. De 0 a 6 é ácido, 7 é neutro e de 8 a 14 é básico. Exemplos: limão perto de 2, água pura em 7, sangue perto de 7,4 e água sanitária perto de 12.">
      {Array.from({ length: 15 }, (_, p) => (
        <g key={p}>
          <rect x={20 + p * 24} y={40} width={24} height={30} fill={p < 7 ? cor.coral : p === 7 ? cor.verdeClaro : cor.azulClaro} fillOpacity={p < 7 ? 0.12 + (6 - p) * 0.1 : 1} stroke={p < 7 ? cor.coral : p === 7 ? cor.verde : cor.azul} strokeWidth={1.5} />
          <text x={x(p)} y={60} fontSize={12} textAnchor="middle" fill={cor.texto}>{p}</text>
        </g>
      ))}
      <text x={x(3)} y={30} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.coral}>Ácido</text>
      <text x={x(7)} y={30} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.verde}>Neutro</text>
      <text x={x(11)} y={30} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.azul}>Básico</text>
      {[[2, 'Limão', 'middle'], [7, 'Água pura', 'end'], [7.4, 'Sangue', 'start'], [12, 'Água sanitária', 'middle']].map(([p, t, a]) => (
        <g key={String(t)}>
          <line x1={x(Number(p))} y1={70} x2={x(Number(p))} y2={92} stroke={cor.suave} />
          <text x={x(Number(p)) + (a === 'end' ? -3 : a === 'start' ? 3 : 0)} y={108} fontSize={12} textAnchor={a as 'middle' | 'end' | 'start'} fill={cor.texto}>{String(t)}</text>
        </g>
      ))}
    </svg>
  )
}
