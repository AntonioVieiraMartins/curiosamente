import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Pressão e empuxo em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-pressao-e-empuxo"
      titulo="Pressão e empuxo em um olhar"
      desc="A pressão é a força dividida pela área, medida em pascal. Num líquido, a pressão cresce com a profundidade: p igual a p zero mais rô g h. O princípio de Pascal diz que a pressão se transmite por todo o líquido, o que permite a prensa hidráulica. O princípio de Arquimedes diz que o empuxo é igual ao peso do líquido deslocado. Um corpo flutua se a densidade dele for menor que a do líquido."
      altura={480}
    >
      <text x={40} y={56} style={t12}>Pressão</text>
      <rect x={40} y={68} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>p = F ÷ A  (pascal, Pa)</text>
      <text x={52} y={114} style={t12}>mesma força, área menor:</text>
      <text x={52} y={134} style={t12}>pressão maior (faca, prego)</text>
      <rect x={350} y={68} width={290} height={96} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={92} style={t14}>No líquido: p = p₀ + ρ·g·h</text>
      <text x={362} y={114} style={t12}>água: +1 atm a cada 10 m</text>
      <text x={362} y={134} style={t12}>1 atm ≈ 101 kPa ≈ 760 mmHg</text>

      <text x={40} y={196} style={t12}>Pascal</text>
      <rect x={40} y={208} width={600} height={70} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={232} style={t14}>A pressão se transmite por todo o líquido</text>
      <text x={52} y={254} style={t12}>prensa hidráulica: F₁ ÷ A₁ = F₂ ÷ A₂ (ganha força, perde distância)</text>

      <text x={40} y={310} style={t12}>Empuxo (Arquimedes)</text>
      <rect x={40} y={322} width={600} height={96} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={346} style={t14}>E = ρ_líquido · V_deslocado · g</text>
      <text x={52} y={368} style={t12}>empuxo maior que o peso: sobe · menor: afunda · igual: flutua parado</text>
      <text x={52} y={388} style={t12}>densidade do corpo menor que a do líquido: flutua</text>
      <text x={52} y={408} style={t12}>navio de aço: casco oco, densidade média menor que a da água</text>

      <Historia y={462} texto="História: Arquimedes, séc. III a.C. · Torricelli, 1643 · Guericke, 1654 · Pascal, séc. 17" />
    </Moldura>
  )
}
