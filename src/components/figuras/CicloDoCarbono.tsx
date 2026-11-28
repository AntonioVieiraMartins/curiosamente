import { cor, Caixa, Seta } from './pecas'

// Ciclo do carbono em esquema: quem tira CO₂ do ar e quem devolve
export default function CicloDoCarbono() {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="Ciclo do carbono. As plantas tiram gás carbônico da atmosfera na fotossíntese. Os animais comem as plantas. Plantas, animais e decompositores devolvem gás carbônico à atmosfera pela respiração, e a queima de combustíveis também libera gás carbônico.">
      <Caixa x={120} y={8} w={150} h={40} linhas={['Atmosfera', 'gás carbônico (CO₂)']} borda={cor.azul} />
      <Caixa x={290} y={8} w={104} h={40} linhas={['Queima de', 'combustíveis']} borda={cor.suave} />
      <Caixa x={10} y={116} w={100} h={38} linhas={['Plantas']} borda={cor.verde} fundo={cor.verdeClaro} />
      <Caixa x={290} y={116} w={100} h={38} linhas={['Animais']} borda={cor.coral} />
      <Caixa x={140} y={216} w={120} h={38} linhas={['Decompositores']} borda={cor.amarelo} />
      <Seta x1={150} y1={50} x2={78} y2={114} c={cor.verde} />
      <text x={96} y={72} fontSize={12} textAnchor="end" fill={cor.texto}>Fotossíntese</text>
      <Seta x1={112} y1={132} x2={288} y2={132} c={cor.verde} />
      <text x={150} y={124} fontSize={12} textAnchor="middle" fill={cor.texto}>Alimento</text>
      <Seta x1={340} y1={114} x2={262} y2={50} c={cor.coral} />
      <text x={312} y={92} fontSize={12} fill={cor.texto}>Respiração</text>
      <Seta x1={290} y1={28} x2={272} y2={28} c={cor.suave} />
      <Seta x1={60} y1={156} x2={150} y2={214} c={cor.suave} />
      <text x={70} y={196} fontSize={12} fill={cor.texto}>Restos</text>
      <Seta x1={340} y1={156} x2={250} y2={214} c={cor.suave} />
      <text x={330} y={196} fontSize={12} fill={cor.texto}>Restos</text>
      <Seta x1={200} y1={214} x2={200} y2={52} c={cor.amarelo} />
      <text x={208} y={182} fontSize={12} fill={cor.texto}>Respiração</text>
    </svg>
  )
}
