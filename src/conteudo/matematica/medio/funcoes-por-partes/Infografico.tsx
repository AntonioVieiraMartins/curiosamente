import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Funções por partes em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-funcoes-por-partes"
      titulo="Funções por partes em um olhar"
      desc="Uma função por partes tem várias regras, cada uma para um pedaço do domínio. Para calcular, ache a casa em que o x cai. No gráfico, bolinha vazia significa que o ponto não pertence ao pedaço e bolinha cheia significa que pertence. O gráfico é contínuo se os pedaços se encontram. Imposto por faixas: cada faixa paga sua alíquota só sobre a parte da renda que cai nela. Funções em degraus, como o estacionamento, dão saltos."
      altura={500}
    >
      <text x={40} y={56} style={t12}>A ideia</text>
      <rect x={40} y={68} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Várias regras, uma função</text>
      <text x={52} y={114} style={t12}>cada regra vale num pedaço</text>
      <text x={52} y={134} style={t12}>f(x) = 2x + 1 se x &lt; 3</text>
      <text x={52} y={152} style={t12}>f(x) = x² se x ≥ 3</text>
      <rect x={350} y={68} width={290} height={96} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={92} style={t14}>Para calcular f(a)</text>
      <text x={362} y={114} style={t12}>1) ache o pedaço do a</text>
      <text x={362} y={134} style={t12}>2) use só a regra dele</text>
      <text x={362} y={152} style={t12}>3) f(3) = 3² = 9, f(1) = 3</text>

      <text x={40} y={194} style={t12}>No gráfico</text>
      <rect x={40} y={206} width={190} height={88} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={230} style={t14}>Bolinha vazia</text>
      <text x={52} y={252} style={t12}>o ponto não pertence</text>
      <text x={52} y={272} style={t12}>(x &lt; 3: o 3 fica de fora)</text>
      <rect x={245} y={206} width={190} height={88} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={257} y={230} style={t14}>Bolinha cheia</text>
      <text x={257} y={252} style={t12}>o ponto pertence</text>
      <text x={257} y={272} style={t12}>(x ≥ 3: o 3 entra)</text>
      <rect x={450} y={206} width={190} height={88} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={230} style={t14}>Sem pulo?</text>
      <text x={462} y={252} style={t12}>os pedaços precisam</text>
      <text x={462} y={272} style={t12}>se encontrar no ponto</text>

      <text x={40} y={324} style={t12}>Na vida real</text>
      <rect x={40} y={336} width={600} height={100} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={360} style={t14}>Faixas: conta de luz, imposto, frete, táxi</text>
      <text x={52} y={382} style={t12}>cada faixa paga o preço dela só sobre o que cai nela</text>
      <text x={52} y={402} style={t12}>gráfico: linha quebrada, cada vez mais inclinada</text>
      <text x={52} y={422} style={t12}>degraus: estacionamento, preço por hora iniciada (teto ⌈x⌉)</text>

      <Historia y={474} texto="História: Gauss, 1808 (colchetes) · Pitt, 1799 (imposto) · Dirichlet, 1837 (função geral)" />
    </Moldura>
  )
}
