import { cor, Rotulo } from './pecas'

// Mitocôndria em corte: duas membranas, cristas (dobras da interna) e matriz
export default function Mitocondria() {
  const dobras = [110, 150, 190, 230, 270]
  return (
    <svg viewBox="0 0 400 230" className="h-auto w-full" role="img" aria-label="Mitocôndria em corte: membrana externa lisa, membrana interna cheia de dobras chamadas cristas, e o espaço interno, a matriz.">
      <ellipse cx={200} cy={110} rx={150} ry={76} fill={cor.superficie} stroke={cor.coral} strokeWidth={4} />
      <ellipse cx={200} cy={110} rx={140} ry={66} fill={cor.azulClaro} stroke={cor.amarelo} strokeWidth={2.4} />
      {dobras.map((x, i) => (
        <rect key={x} x={x - 8} y={i % 2 === 0 ? 46 : 80} width={16} height={84} rx={8} fill={cor.superficie} stroke={cor.amarelo} strokeWidth={2.4} />
      ))}
      <circle cx={140} cy={150} r={7} fill="none" stroke={cor.azul} strokeWidth={1.8} />
      <Rotulo x={200} y={18} texto="Membrana externa" ate={[200, 23, 200, 34]} />
      <Rotulo x={30} y={214} texto="Crista" ancora="start" ate={[56, 200, 108, 150]} />
      <Rotulo x={200} y={216} texto="Matriz" ate={[200, 202, 180, 150]} />
      <Rotulo x={370} y={214} texto="Membrana interna" ancora="end" ate={[300, 200, 322, 150]} />
    </svg>
  )
}
