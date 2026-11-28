import { cor } from './pecas'

// Átomo de carbono: 6 prótons e 6 nêutrons no núcleo, 6 elétrons em duas camadas
export default function EstruturaDoAtomo() {
  const cx = 130
  const cy = 125
  const nucleo = [[-8, -8], [8, -8], [-12, 4], [0, 0], [12, 4], [-5, 12], [6, 12], [0, -14], [-14, -2], [14, -2], [-8, 18], [8, 18]]
  const ang = (n: number, i: number, r: number, off = 0) => [cx + r * Math.cos(off + (i * 2 * Math.PI) / n), cy + r * Math.sin(off + (i * 2 * Math.PI) / n)]
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Átomo de carbono: no centro um núcleo pequeno com 6 prótons e 6 nêutrons, e em volta duas camadas, a primeira com 2 elétrons e a segunda com 4 elétrons.">
      <circle cx={cx} cy={cy} r={44} fill="none" stroke={cor.suave} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={cx} cy={cy} r={78} fill="none" stroke={cor.suave} strokeWidth={1.5} strokeDasharray="4 3" />
      {nucleo.map(([dx, dy], i) => <circle key={i} cx={cx + dx} cy={cy + dy} r={5.5} fill={i % 2 === 0 ? cor.coral : cor.suave} />)}
      {[0, 1].map((i) => { const [x, y] = ang(2, i, 44, 0.6); return <circle key={`a${i}`} cx={x} cy={y} r={6} fill={cor.azul} /> })}
      {[0, 1, 2, 3].map((i) => { const [x, y] = ang(4, i, 78, 0.3); return <circle key={`b${i}`} cx={x} cy={y} r={6} fill={cor.azul} /> })}
      <text x={250} y={70} fontSize={13} fontWeight={700} fill={cor.texto}>Átomo de carbono</text>
      <circle cx={258} cy={100} r={6} fill={cor.coral} /><text x={272} y={104} fontSize={12} fill={cor.texto}>Próton (+), 6</text>
      <circle cx={258} cy={128} r={6} fill={cor.suave} /><text x={272} y={132} fontSize={12} fill={cor.texto}>Nêutron, 6</text>
      <circle cx={258} cy={156} r={6} fill={cor.azul} /><text x={272} y={160} fontSize={12} fill={cor.texto}>Elétron (−), 6</text>
      <text x={250} y={196} fontSize={12} fill={cor.suave}>Núcleo no centro,</text>
      <text x={250} y={212} fontSize={12} fill={cor.suave}>elétrons nas camadas</text>
      <text x={250} y={228} fontSize={12} fill={cor.suave}>(fora de escala)</text>
    </svg>
  )
}
