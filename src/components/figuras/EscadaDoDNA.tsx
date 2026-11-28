import { cor, Rotulo } from './pecas'

// DNA esticado como uma escada: dois lados de açúcar e fosfato, degraus de bases que combinam
export default function EscadaDoDNA() {
  const pares: [string, string][] = [['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G'], ['A', 'T']]
  const c: Record<string, string> = { A: cor.azul, T: cor.coral, G: cor.amarelo, C: cor.verde }
  return (
    <svg viewBox="0 0 400 260" className="h-auto w-full" role="img" aria-label="DNA desenhado como uma escada: dois lados de açúcar e fosfato e degraus feitos de pares de bases. A sempre com T, e G sempre com C.">
      <line x1={110} y1={40} x2={110} y2={230} stroke={cor.suave} strokeWidth={5} />
      <line x1={230} y1={40} x2={230} y2={230} stroke={cor.suave} strokeWidth={5} />
      {pares.map(([a, b], i) => {
        const y = 52 + i * 38
        return (
          <g key={i}>
            <rect x={116} y={y} width={50} height={24} rx={6} fill={cor.superficie} stroke={c[a]} strokeWidth={2.5} />
            <rect x={174} y={y} width={50} height={24} rx={6} fill={cor.superficie} stroke={c[b]} strokeWidth={2.5} />
            <text x={141} y={y + 17} fontSize={14} fontWeight={700} textAnchor="middle" fill={c[a]}>{a}</text>
            <text x={199} y={y + 17} fontSize={14} fontWeight={700} textAnchor="middle" fill={c[b]}>{b}</text>
          </g>
        )
      })}
      <Rotulo x={170} y={18} texto="Açúcar + fosfato" />
      <line x1={130} y1={24} x2={110} y2={36} stroke={cor.suave} />
      <line x1={210} y1={24} x2={230} y2={36} stroke={cor.suave} />
      <Rotulo x={252} y={146} texto="Par de bases" ancora="start" ate={[250, 142, 226, 140]} />
      <Rotulo x={170} y={254} texto="A só liga com T. G só liga com C." />
    </svg>
  )
}
