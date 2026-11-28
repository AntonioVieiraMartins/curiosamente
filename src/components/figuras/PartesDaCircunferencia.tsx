import { cor } from './pecas'

// Centro, raio, diâmetro, corda e arco numa circunferência
export default function PartesDaCircunferencia() {
  const cx = 110, cy = 100, r = 80
  const p = (graus: number) => [cx + r * Math.cos((graus * Math.PI) / 180), cy + r * Math.sin((graus * Math.PI) / 180)]
  const raio = p(-40)
  const [c1, c2] = [p(110), p(160)]
  const [a1, a2] = [p(-150), p(-100)]
  return (
    <svg viewBox="0 0 320 200" className="h-auto w-full" role="img" aria-label="Uma circunferência com o centro marcado. Um raio vai do centro até a borda; um diâmetro atravessa de borda a borda passando pelo centro; uma corda liga dois pontos da borda sem passar pelo centro; e um arco é um pedaço da borda, destacado.">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={cor.suave} strokeWidth={2} />
      <path d={`M${a1[0]} ${a1[1]} A${r} ${r} 0 0 1 ${a2[0]} ${a2[1]}`} fill="none" stroke={cor.amarelo} strokeWidth={5} strokeLinecap="round" />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke={cor.azul} strokeWidth={2.5} />
      <line x1={cx} y1={cy} x2={raio[0]} y2={raio[1]} stroke={cor.coral} strokeWidth={2.5} />
      <line x1={c1[0]} y1={c1[1]} x2={c2[0]} y2={c2[1]} stroke={cor.verde} strokeWidth={2.5} />
      <circle cx={cx} cy={cy} r={4} fill={cor.texto} />
      <text x={cx} y={cy + 18} fontSize={12} textAnchor="middle" fill={cor.texto}>centro</text>
      <text x={214} y={40} fontSize={13} fill={cor.coral}>raio (r)</text>
      <line x1={raio[0] + 4} y1={raio[1] + 10} x2={210} y2={38} stroke={cor.suave} strokeWidth={1} />
      <text x={214} y={104} fontSize={13} fill={cor.azul}>diâmetro (d = 2r)</text>
      <text x={214} y={160} fontSize={13} fill={cor.verde}>corda</text>
      <line x1={(c1[0] + c2[0]) / 2 + 4} y1={(c1[1] + c2[1]) / 2 + 2} x2={210} y2={156} stroke={cor.suave} strokeWidth={1} />
      <text x={20} y={22} fontSize={13} fill={cor.amarelo}>arco</text>
    </svg>
  )
}
