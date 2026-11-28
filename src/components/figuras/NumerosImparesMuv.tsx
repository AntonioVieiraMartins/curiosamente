import { cor } from './pecas'

// Movimento com aceleração constante, saindo do repouso: posição proporcional a t² (0, 1, 4, 9, 16),
// então as distâncias em segundos seguidos são 1, 3, 5, 7 (o padrão de Galileu)
export default function NumerosImparesMuv() {
  const xs = [0, 1, 2, 3, 4].map((k) => 20 + 19 * k * k)
  return (
    <svg viewBox="0 0 340 120" className="h-auto w-full" role="img" aria-label="Uma bola desenhada a cada segundo, saindo do repouso e acelerando. Os espaços entre as posições crescem na proporção 1, 3, 5 e 7, os números ímpares.">
      <text x={170} y={18} fontSize={12} textAnchor="middle" fill={cor.suave}>uma posição a cada 1 segundo</text>
      {xs.map((x, k) => <circle key={x} cx={x} cy={40} r={6} fill={cor.coral} opacity={0.4 + 0.15 * k} />)}
      {xs.slice(1).map((x, i) => (
        <g key={x}>
          <path d={`M${xs[i] + 1} 54 V60 H${x - 1} V54`} fill="none" stroke={cor.suave} strokeWidth={1.5} />
          <text x={(xs[i] + x) / 2} y={76} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>{2 * i + 1}</text>
        </g>
      ))}
      <text x={170} y={98} fontSize={12} textAnchor="middle" fill={cor.texto}>em cada segundo, a distância cresce:</text>
      <text x={170} y={113} fontSize={12} textAnchor="middle" fill={cor.texto}>1, 3, 5, 7 (os números ímpares)</text>
    </svg>
  )
}
