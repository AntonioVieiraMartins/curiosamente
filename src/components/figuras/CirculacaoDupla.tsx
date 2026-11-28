import { cor, Caixa, Rotulo, Seta } from './pecas'

// Circulação dupla: o coração bombeia para os pulmões e para o corpo
export default function CirculacaoDupla() {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="Dois circuitos saindo do coração. Na pequena circulação, o sangue com pouco oxigênio vai do coração aos pulmões e volta com oxigênio. Na grande circulação, o sangue com oxigênio vai do coração ao corpo e volta com pouco oxigênio.">
      <Caixa x={140} y={10} w={120} h={40} linhas={['Pulmões']} borda={cor.verde} />
      <Caixa x={140} y={110} w={120} h={50} linhas={['Coração']} borda={cor.coral} />
      <Caixa x={140} y={220} w={120} h={40} linhas={['Corpo']} borda={cor.verde} />
      <Seta x1={170} y1={110} x2={170} y2={52} c={cor.azul} />
      <Seta x1={230} y1={52} x2={230} y2={108} c={cor.coral} />
      <Seta x1={230} y1={160} x2={230} y2={218} c={cor.coral} />
      <Seta x1={170} y1={218} x2={170} y2={162} c={cor.azul} />
      <Rotulo x={130} y={84} texto="Pequena circulação" ancora="end" />
      <Rotulo x={130} y={194} texto="Grande circulação" ancora="end" />
      <rect x={278} y={90} width={14} height={14} rx={3} fill={cor.azul} />
      <text x={298} y={102} fontSize={12} fill={cor.texto}>pouco O₂</text>
      <rect x={278} y={116} width={14} height={14} rx={3} fill={cor.coral} />
      <text x={298} y={128} fontSize={12} fill={cor.texto}>muito O₂</text>
    </svg>
  )
}
