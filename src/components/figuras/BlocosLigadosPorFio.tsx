import { cor, Seta } from './pecas'

// Dois blocos numa mesa lisa, ligados por um fio. A força F puxa o bloco B; o fio puxa A para a frente e B para trás.
export default function BlocosLigadosPorFio() {
  return (
    <svg viewBox="0 0 400 165" className="h-auto w-full" role="img" aria-label="Dois blocos sobre uma mesa, ligados por um fio. A força F puxa o bloco B, da direita, para a direita. No fio aparecem duas setas de tração T: uma puxa o bloco A para a direita e a outra puxa o bloco B para a esquerda.">
      <line x1={20} y1={120} x2={380} y2={120} stroke={cor.texto} strokeWidth={3} />
      <rect x={50} y={70} width={80} height={50} rx={4} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2.5} />
      <text x={90} y={100} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>A</text>
      <rect x={230} y={70} width={80} height={50} rx={4} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <text x={270} y={100} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>B</text>
      <line x1={130} y1={95} x2={230} y2={95} stroke={cor.suave} strokeWidth={1.5} />
      <Seta x1={131} y1={95} x2={172} y2={95} c={cor.coral} largura={2.5} />
      <Seta x1={229} y1={95} x2={188} y2={95} c={cor.coral} largura={2.5} />
      <text x={150} y={84} fontSize={13} textAnchor="middle" fill={cor.coral}>T</text>
      <text x={210} y={84} fontSize={13} textAnchor="middle" fill={cor.coral}>T</text>
      <Seta x1={310} y1={95} x2={378} y2={95} c={cor.azul} largura={3} />
      <text x={350} y={84} fontSize={13} textAnchor="middle" fill={cor.azul}>F</text>
      <text x={200} y={150} fontSize={12} textAnchor="middle" fill={cor.texto}>o fio puxa A para a frente e B para trás</text>
    </svg>
  )
}
