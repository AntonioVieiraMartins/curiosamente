import { cor, Seta } from './pecas'

// Bola lançada em ângulo, mostrada a cada mesmo intervalo de tempo.
// Altura h = 6t - t² (em unidades), então a velocidade vertical é 6 - 2t: cai 2 por quadro e zera no topo (t = 3).
export default function VetoresNoLancamento() {
  const quadros = Array.from({ length: 7 }, (_, t) => ({ t, x: 30 + 45 * t, y: 170 - 14 * (6 * t - t * t), vy: 6 - 2 * t }))
  return (
    <svg viewBox="0 0 340 222" className="h-auto w-full" role="img" aria-label="Uma bola em arco, desenhada a cada instante igual. Em cada ponto, uma seta azul horizontal sempre do mesmo tamanho e uma seta coral vertical que diminui na subida, some no topo e cresce para baixo na descida.">
      <line x1={15} y1={176} x2={325} y2={176} stroke={cor.texto} strokeWidth={2} />
      <path d="M30 170 Q165 -82 300 170" fill="none" stroke={cor.suave} strokeWidth={1.5} strokeDasharray="4 4" />
      <text x={165} y={28} fontSize={12} textAnchor="middle" fill={cor.texto}>no topo, só a seta azul</text>
      {quadros.map((q) => (
        <g key={q.t}>
          {q.t < 6 && <Seta x1={q.x} y1={q.y} x2={q.x + 30} y2={q.y} c={cor.azul} />}
          {q.t < 6 && q.vy !== 0 && <Seta x1={q.x} y1={q.y} x2={q.x} y2={q.y - q.vy * 6} c={cor.coral} />}
          <circle cx={q.x} cy={q.y} r={5} fill={cor.texto} />
        </g>
      ))}
      <line x1={20} y1={198} x2={40} y2={198} stroke={cor.azul} strokeWidth={3} />
      <text x={46} y={202} fontSize={12} fill={cor.texto}>velocidade horizontal: sempre igual</text>
      <line x1={20} y1={214} x2={40} y2={214} stroke={cor.coral} strokeWidth={3} />
      <text x={46} y={218} fontSize={12} fill={cor.texto}>velocidade vertical: muda o tempo todo</text>
    </svg>
  )
}
