import { cor, Caixa, Seta } from './pecas'

// DNA -> RNA -> proteína, com o lugar onde cada passo acontece
export default function FluxoDnaProteina() {
  return (
    <svg viewBox="0 0 400 190" className="h-auto w-full" role="img" aria-label="Três caixas em sequência: DNA, que fica no núcleo, vira RNA na transcrição, e o RNA vira proteína no ribossomo, na tradução.">
      <rect x={4} y={10} width={176} height={120} rx={16} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} strokeDasharray="5 3" />
      <text x={14} y={28} fontSize={12} fill={cor.suave}>Núcleo</text>
      <Caixa x={20} y={56} w={64} h={44} linhas={['DNA']} borda={cor.verde} />
      <Caixa x={104} y={56} w={64} h={44} linhas={['RNA']} borda={cor.amarelo} />
      <Caixa x={296} y={56} w={96} h={44} linhas={['Proteína']} borda={cor.coral} />
      <Seta x1={84} y1={78} x2={104} y2={78} />
      <Seta x1={168} y1={78} x2={294} y2={78} />
      <text x={94} y={150} fontSize={12} textAnchor="middle" fill={cor.texto}>Transcrição</text>
      <text x={232} y={68} fontSize={12} textAnchor="middle" fill={cor.texto}>Tradução</text>
      <text x={232} y={100} fontSize={12} textAnchor="middle" fill={cor.suave}>no ribossomo</text>
      <text x={200} y={182} fontSize={12} textAnchor="middle" fill={cor.suave}>Copiar a receita, depois montar o prato</text>
    </svg>
  )
}
