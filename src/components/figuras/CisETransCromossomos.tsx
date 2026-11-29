import { cor } from './pecas'

// Um par de homólogos com os genes A e B no mesmo cromossomo: em cis os dominantes estão juntos, em trans separados
function Par({ x, cima, baixo, titulo, gen }: { x: number; cima: [string, string]; baixo: [string, string]; titulo: string; gen: string }) {
  const barra = (y: number, alelos: [string, string], c: string) => (
    <g>
      <rect x={x} y={y} width={120} height={18} rx={9} fill={c} />
      <text x={x + 34} y={y + 13} fontSize={13} textAnchor="middle" fill="white">{alelos[0]}</text>
      <text x={x + 86} y={y + 13} fontSize={13} textAnchor="middle" fill="white">{alelos[1]}</text>
    </g>
  )
  return (
    <g>
      <text x={x + 60} y={22} fontSize={13} textAnchor="middle" fill={cor.texto}>{titulo}</text>
      {barra(36, cima, cor.azul)}
      {barra(62, baixo, cor.coral)}
      <text x={x + 60} y={104} fontSize={13} textAnchor="middle" fill={cor.texto}>{gen}</text>
    </g>
  )
}

export default function CisETransCromossomos() {
  return (
    <svg viewBox="0 0 320 116" className="h-auto w-full" role="img" aria-label="Dois jeitos de um di-híbrido AaBb guardar genes ligados. Em cis, um cromossomo tem A e B e o homólogo tem a e b: AB sobre ab. Em trans, um cromossomo tem A e b e o outro tem a e B: Ab sobre aB.">
      <Par x={20} cima={['A', 'B']} baixo={['a', 'b']} titulo="cis (atração)" gen="AB/ab" />
      <Par x={180} cima={['A', 'b']} baixo={['a', 'B']} titulo="trans (repulsão)" gen="Ab/aB" />
    </svg>
  )
}
