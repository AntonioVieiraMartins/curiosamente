import { cor } from './pecas'

// Contando os átomos de uma molécula de glicose, C₆H₁₂O₆: 6 + 12 + 6 = 24
export default function AtomosDaGlicose() {
  const linhas = [
    { simbolo: 'C', n: 6, fundo: cor.superficie, borda: cor.texto, y: 50 },
    { simbolo: 'H', n: 12, fundo: cor.azulClaro, borda: cor.azul, y: 85 },
    { simbolo: 'O', n: 6, fundo: cor.superficie, borda: cor.coral, y: 120 },
  ]
  return (
    <svg viewBox="0 0 330 160" className="h-auto w-full" role="img" aria-label="A fórmula da glicose, C6H12O6, desmontada em átomos: uma fila com 6 carbonos, uma com 12 hidrogênios e uma com 6 oxigênios. No total, 24 átomos por molécula.">
      <text x={165} y={18} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>Uma molécula de glicose: C₆H₁₂O₆</text>
      {linhas.map((l) => (
        <g key={l.simbolo}>
          {Array.from({ length: l.n }, (_, i) => (
            <g key={i}>
              <circle cx={22 + i * 21} cy={l.y} r={9} fill={l.fundo} stroke={l.borda} strokeWidth={1.8} />
              <text x={22 + i * 21} y={l.y + 4} fontSize={12} textAnchor="middle" fill={cor.texto}>{l.simbolo}</text>
            </g>
          ))}
          <text x={l.n === 12 ? 272 : 150} y={l.y + 4} fontSize={12} fill={cor.texto}>{l.n} átomos</text>
        </g>
      ))}
      <text x={165} y={152} fontSize={12} textAnchor="middle" fill={cor.suave}>6 + 12 + 6 = 24 átomos em cada molécula</text>
    </svg>
  )
}
