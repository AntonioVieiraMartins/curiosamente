import { cor } from './pecas'

// O quadradinho do sódio na tabela periódica, com o que cada número quer dizer
export default function QuadradinhoDaTabela() {
  const rotulos = [
    { y: 38, de: 112, texto: 'número atômico (Z)' },
    { y: 84, de: 172, texto: 'símbolo' },
    { y: 116, de: 178, texto: 'nome' },
    { y: 138, de: 172, texto: 'massa atômica' },
  ]
  return (
    <svg viewBox="0 0 320 165" className="h-auto w-full" role="img" aria-label="O quadradinho do sódio na tabela periódica: no alto, o número atômico 11; no meio, o símbolo Na; embaixo, o nome sódio e a massa atômica 22,99.">
      <rect x={70} y={18} width={120} height={134} rx={8} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <text x={82} y={42} fontSize={15} fontWeight={600} fill={cor.texto}>11</text>
      <text x={130} y={98} fontSize={40} fontWeight={600} textAnchor="middle" fill={cor.texto}>Na</text>
      <text x={130} y={120} fontSize={13} textAnchor="middle" fill={cor.texto}>Sódio</text>
      <text x={130} y={142} fontSize={13} textAnchor="middle" fill={cor.texto}>22,99</text>
      {rotulos.map((r) => (
        <g key={r.texto}>
          <line x1={r.de} y1={r.y - 4} x2={204} y2={r.y - 4} stroke={cor.suave} strokeWidth={1} />
          <text x={208} y={r.y} fontSize={12} fill={cor.texto}>{r.texto}</text>
        </g>
      ))}
    </svg>
  )
}
