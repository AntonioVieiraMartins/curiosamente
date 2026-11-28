import { cor, Seta } from './pecas'

// Bloco puxado por uma força inclinada: só a parte horizontal (F·cos θ) faz trabalho no deslocamento horizontal
export default function TrabalhoForcaInclinada() {
  const a = (35 * Math.PI) / 180
  const o = [130, 110]
  const f = [o[0] + 120 * Math.cos(a), o[1] - 120 * Math.sin(a)]
  return (
    <svg viewBox="0 0 340 185" className="h-auto w-full" role="img" aria-label="Um bloco no chão puxado por uma força inclinada para cima. A força se divide numa parte horizontal, que move o bloco e faz trabalho, e numa parte vertical, que não faz trabalho porque o bloco não sobe. Embaixo, uma seta mostra o deslocamento para a direita.">
      <line x1={20} y1={140} x2={320} y2={140} stroke={cor.texto} strokeWidth={3} />
      <rect x={60} y={95} width={70} height={45} rx={4} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <line x1={o[0]} y1={o[1]} x2={f[0]} y2={o[1]} stroke={cor.verde} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={f[0]} y1={o[1]} x2={f[0]} y2={f[1]} stroke={cor.amarelo} strokeWidth={2} strokeDasharray="5 4" />
      <Seta x1={o[0]} y1={o[1]} x2={f[0]} y2={f[1]} c={cor.coral} largura={3} />
      <path d={`M${o[0] + 30} ${o[1]} A30 30 0 0 0 ${o[0] + 30 * Math.cos(a)} ${o[1] - 30 * Math.sin(a)}`} fill="none" stroke={cor.texto} strokeWidth={1.5} />
      <text x={166} y={104} fontSize={13} fill={cor.texto}>θ</text>
      <text x={f[0] + 6} y={f[1]} fontSize={13} fontWeight={600} fill={cor.coral}>F</text>
      <text x={f[0] + 8} y={72} fontSize={12} fill={cor.texto}>F·sen θ:</text>
      <text x={f[0] + 8} y={87} fontSize={12} fill={cor.texto}>não faz trabalho</text>
      <text x={205} y={128} fontSize={12} textAnchor="middle" fill={cor.texto}>F·cos θ: move o bloco</text>
      <Seta x1={60} y1={165} x2={200} y2={165} c={cor.texto} />
      <text x={206} y={169} fontSize={12} fill={cor.texto}>deslocamento d</text>
    </svg>
  )
}
