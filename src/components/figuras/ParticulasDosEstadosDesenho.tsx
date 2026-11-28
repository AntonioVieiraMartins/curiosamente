import { cor } from './pecas'

// Partículas no sólido (organizadas), no líquido (juntas e soltas) e no gás (afastadas)
export default function ParticulasDosEstadosDesenho() {
  const solido = Array.from({ length: 16 }, (_, k) => [20 + (k % 4) * 23, 20 + Math.floor(k / 4) * 23])
  const liquido = [[16, 52], [38, 60], [60, 50], [82, 62], [28, 80], [52, 76], [74, 86], [96, 74], [20, 100], [44, 98], [68, 104], [90, 96]]
  const gas = [[20, 24], [74, 18], [48, 52], [92, 60], [18, 82], [64, 94]]
  const paineis = [{ n: 'Sólido', s: 'presas no lugar', p: solido }, { n: 'Líquido', s: 'escorregam', p: liquido }, { n: 'Gás', s: 'voam livres', p: gas }]
  return (
    <svg viewBox="0 0 400 190" className="h-auto w-full" role="img" aria-label="Três quadros com bolinhas. No sólido, as partículas estão arrumadas em fileiras e coladas. No líquido, estão juntas mas desarrumadas. No gás, estão bem afastadas.">
      {paineis.map((pn, i) => (
        <g key={pn.n} transform={`translate(${8 + i * 132} 8)`}>
          <rect width={116} height={118} rx={10} fill={cor.superficie} stroke={cor.azul} strokeWidth={2} />
          {pn.p.map(([x, y], k) => <circle key={k} cx={x + 4} cy={y + 4} r={7.5} fill={cor.coral} fillOpacity={0.85} />)}
          <text x={58} y={146} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>{pn.n}</text>
          <text x={58} y={164} fontSize={12} textAnchor="middle" fill={cor.suave}>{pn.s}</text>
        </g>
      ))}
    </svg>
  )
}
