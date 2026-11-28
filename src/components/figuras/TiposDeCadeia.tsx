import { cor } from './pecas'

// Cadeias de carbono: aberta e normal, ramificada e fechada. Cada bolinha é um carbono; os hidrogênios foram omitidos.
function Esqueleto({ pontos, ligacoes }: { pontos: number[][]; ligacoes: number[][] }) {
  return (
    <g>
      {ligacoes.map(([a, b]) => <line key={`${a}-${b}`} x1={pontos[a][0]} y1={pontos[a][1]} x2={pontos[b][0]} y2={pontos[b][1]} stroke={cor.texto} strokeWidth={2} />)}
      {pontos.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={6} fill={cor.azul} />)}
    </g>
  )
}

export default function TiposDeCadeia() {
  const hexagono = Array.from({ length: 6 }, (_, k) => [280 + 28 * Math.cos(((30 + 60 * k) * Math.PI) / 180), 55 + 28 * Math.sin(((30 + 60 * k) * Math.PI) / 180)])
  return (
    <svg viewBox="0 0 340 122" className="h-auto w-full" role="img" aria-label="Três esqueletos de carbono. Uma cadeia aberta e normal, em fila; uma cadeia ramificada, com um galho saindo do meio; e uma cadeia fechada, em forma de anel com seis carbonos.">
      <Esqueleto pontos={[[15, 62], [40, 47], [65, 62], [90, 47]]} ligacoes={[[0, 1], [1, 2], [2, 3]]} />
      <Esqueleto pontos={[[125, 62], [150, 47], [175, 62], [200, 47], [150, 20]]} ligacoes={[[0, 1], [1, 2], [2, 3], [1, 4]]} />
      <Esqueleto pontos={hexagono} ligacoes={[[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]} />
      <text x={52} y={108} fontSize={12} textAnchor="middle" fill={cor.texto}>aberta e normal</text>
      <text x={162} y={108} fontSize={12} textAnchor="middle" fill={cor.texto}>ramificada</text>
      <text x={280} y={108} fontSize={12} textAnchor="middle" fill={cor.texto}>fechada (cíclica)</text>
    </svg>
  )
}
