import { cor } from './pecas'

// Mutações pontuais em um trecho de DNA, comparadas com o original
export default function TiposDeMutacao() {
  const linhas: { nome: string; letras: (string | null)[]; marca: number }[] = [
    { nome: 'Original', letras: ['A', 'T', 'G', 'C', 'A', 'T'], marca: -1 },
    { nome: 'Substituição', letras: ['A', 'T', 'C', 'C', 'A', 'T'], marca: 2 },
    { nome: 'Deleção', letras: ['A', 'T', null, 'C', 'A', 'T'], marca: 2 },
    { nome: 'Inserção', letras: ['A', 'T', 'G', 'T', 'C', 'A', 'T'], marca: 3 },
  ]
  return (
    <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Quatro fileiras de letras do DNA. Original: A T G C A T. Substituição: a terceira letra muda de G para C. Deleção: a terceira letra some. Inserção: aparece uma letra T a mais no meio.">
      {linhas.map((l, r) => {
        const y = 12 + r * 44
        return (
          <g key={l.nome}>
            <text x={8} y={y + 22} fontSize={12} fill={cor.texto}>{l.nome}</text>
            {l.letras.map((t, i) => {
              const x = 118 + i * 38
              const mudou = i === l.marca
              return (
                <g key={i}>
                  <rect x={x} y={y} width={32} height={32} rx={6} fill={cor.superficie} stroke={mudou ? cor.coral : cor.azul} strokeWidth={mudou ? 3 : 2} strokeDasharray={t === null ? '4 3' : undefined} />
                  {t && <text x={x + 16} y={y + 22} fontSize={15} fontWeight={700} textAnchor="middle" fill={mudou ? cor.coral : cor.texto}>{t}</text>}
                </g>
              )
            })}
          </g>
        )
      })}
      <text x={200} y={204} fontSize={12} textAnchor="middle" fill={cor.suave}>Em coral, o que mudou em relação ao original</text>
    </svg>
  )
}
