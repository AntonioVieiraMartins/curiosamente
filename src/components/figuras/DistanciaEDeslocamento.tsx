import { cor, Seta } from './pecas'

// Caminho curvo de A até B (distância percorrida) e a seta reta de A até B (deslocamento)
export default function DistanciaEDeslocamento() {
  return (
    <svg viewBox="0 0 320 172" className="h-auto w-full" role="img" aria-label="Um caminho cheio de curvas vai do ponto A ao ponto B; o comprimento dele é a distância percorrida. Uma seta reta liga A a B; ela é o deslocamento, sempre menor ou igual ao caminho.">
      <path d="M30 110 C60 10, 140 10, 160 80 S260 150, 290 110" fill="none" stroke={cor.coral} strokeWidth={3} strokeDasharray="7 5" />
      <Seta x1={30} y1={110} x2={290} y2={110} c={cor.azul} largura={3} />
      <circle cx={30} cy={110} r={5} fill={cor.texto} />
      <circle cx={290} cy={110} r={5} fill={cor.texto} />
      <text x={22} y={115} fontSize={13} fontWeight={600} textAnchor="end" fill={cor.texto}>A</text>
      <text x={298} y={115} fontSize={13} fontWeight={600} fill={cor.texto}>B</text>
      <text x={100} y={20} fontSize={12} textAnchor="middle" fill={cor.coral}>caminho: a distância percorrida</text>
      <text x={160} y={164} fontSize={12} textAnchor="middle" fill={cor.azul}>deslocamento: de A até B em linha reta</text>
    </svg>
  )
}
