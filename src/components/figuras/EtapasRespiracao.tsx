import { cor, Caixa, Seta } from './pecas'

// As três etapas da respiração celular e onde cada uma acontece
export default function EtapasRespiracao() {
  const caixas: { x: number; linhas: string[] }[] = [
    { x: 10, linhas: ['Glicólise', 'no citoplasma'] },
    { x: 150, linhas: ['Ciclo de Krebs', 'na matriz'] },
    { x: 290, linhas: ['Cadeia', 'respiratória', 'nas cristas'] },
  ]
  return (
    <svg viewBox="0 0 400 200" className="h-auto w-full" role="img" aria-label="Três caixas em sequência. Glicólise, no citoplasma, recebe glicose. Ciclo de Krebs, na matriz da mitocôndria, libera gás carbônico. Cadeia respiratória, nas cristas, recebe oxigênio e produz muita energia em ATP e água.">
      {caixas.map((c) => <Caixa key={c.x} x={c.x} y={44} w={100} h={68} linhas={c.linhas} borda={cor.coral} />)}
      <Seta x1={110} y1={78} x2={150} y2={78} />
      <Seta x1={250} y1={78} x2={290} y2={78} />
      <text x={130} y={70} fontSize={12} textAnchor="middle" fill={cor.suave}>piruvato</text>
      <text x={270} y={70} fontSize={12} textAnchor="middle" fill={cor.suave}>NADH</text>
      <text x={60} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>Glicose</text>
      <Seta x1={60} y1={22} x2={60} y2={42} c={cor.azul} />
      <text x={340} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>Oxigênio (O₂)</text>
      <Seta x1={340} y1={22} x2={340} y2={42} c={cor.azul} />
      <Seta x1={200} y1={114} x2={200} y2={140} c={cor.suave} />
      <text x={200} y={158} fontSize={12} textAnchor="middle" fill={cor.texto}>CO₂ sai</text>
      <Seta x1={340} y1={114} x2={340} y2={140} c={cor.verde} />
      <text x={340} y={158} fontSize={12} textAnchor="middle" fill={cor.texto}>Água e muito ATP</text>
      <Seta x1={60} y1={114} x2={60} y2={140} c={cor.verde} />
      <text x={60} y={158} fontSize={12} textAnchor="middle" fill={cor.texto}>Pouco ATP</text>
      <text x={200} y={190} fontSize={12} textAnchor="middle" fill={cor.suave}>Quase todo o ATP sai na última etapa</text>
    </svg>
  )
}
