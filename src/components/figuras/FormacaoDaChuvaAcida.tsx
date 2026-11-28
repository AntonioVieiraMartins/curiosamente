import { cor, Seta } from './pecas'

// SO₂ e NOₓ de fábricas e carros reagem com a água do ar, viram ácidos e caem com a chuva
export default function FormacaoDaChuvaAcida() {
  const gotas = [180, 195, 210, 225, 240]
  return (
    <svg viewBox="0 0 340 200" className="h-auto w-full" role="img" aria-label="Uma fábrica solta fumaça com SO2 e óxidos de nitrogênio. Esses gases sobem, reagem com a água das nuvens e viram ácidos. A chuva ácida cai sobre um lago e uma árvore.">
      <rect x={15} y={135} width={70} height={40} fill={cor.superficie} stroke={cor.suave} strokeWidth={2} />
      <rect x={60} y={95} width={14} height={40} fill={cor.superficie} stroke={cor.suave} strokeWidth={2} />
      <circle cx={72} cy={82} r={8} fill={cor.suave} opacity={0.35} />
      <circle cx={85} cy={70} r={10} fill={cor.suave} opacity={0.35} />
      <circle cx={100} cy={58} r={11} fill={cor.suave} opacity={0.35} />
      <text x={100} y={38} fontSize={12} textAnchor="middle" fill={cor.texto}>SO₂ e NOₓ</text>
      <Seta x1={118} y1={56} x2={164} y2={48} c={cor.suave} />
      <text x={142} y={76} fontSize={12} textAnchor="middle" fill={cor.texto}>+ água</text>
      <circle cx={190} cy={45} r={16} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <circle cx={232} cy={45} r={16} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <circle cx={210} cy={34} r={20} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <rect x={188} y={38} width={46} height={23} fill={cor.azulClaro} />
      {gotas.map((x) => <line key={x} x1={x} y1={72} x2={x - 4} y2={130} stroke={cor.coral} strokeWidth={2} strokeDasharray="8 7" />)}
      <text x={255} y={100} fontSize={12} fill={cor.coral}>chuva ácida</text>
      <line x1={0} y1={175} x2={340} y2={175} stroke={cor.texto} strokeWidth={2} />
      <ellipse cx={208} cy={178} rx={40} ry={5} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <rect x={297} y={150} width={6} height={25} fill={cor.suave} />
      <circle cx={300} cy={142} r={14} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={1.5} />
      <text x={50} y={194} fontSize={12} textAnchor="middle" fill={cor.texto}>fábricas e carros</text>
      <text x={250} y={194} fontSize={12} textAnchor="middle" fill={cor.texto}>lagos, solo e plantas sofrem</text>
    </svg>
  )
}
