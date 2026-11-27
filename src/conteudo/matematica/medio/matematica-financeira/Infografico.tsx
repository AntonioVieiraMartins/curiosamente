import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Matemática financeira em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-matematica-financeira"
      titulo="Matemática financeira em um olhar"
      desc="Juros são o aluguel do dinheiro. Com capital C, taxa i e tempo n, os juros simples dão o montante C vezes 1 mais i n, uma progressão aritmética. Os juros compostos dão C vezes 1 mais i elevado a n, uma progressão geométrica, porque há juros sobre juros. Taxas se acumulam multiplicando os fatores, não somando as porcentagens. Para comparar parcelado e à vista, descubra a taxa escondida. A inflação reduz o poder de compra do dinheiro parado."
      altura={500}
    >
      <text x={40} y={56} style={t12}>As palavras</text>
      <rect x={40} y={68} width={600} height={50} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={90} style={t14}>Capital C · taxa i · tempo n · juros J · montante M = C + J</text>
      <text x={52} y={108} style={t12}>juros = aluguel do dinheiro, sempre ligado a um período (ao mês, ao ano)</text>

      <text x={40} y={146} style={t12}>Dois jeitos de crescer</text>
      <rect x={40} y={158} width={290} height={108} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={182} style={t14}>Simples (PA)</text>
      <text x={52} y={204} style={t12}>J = C·i·n</text>
      <text x={52} y={224} style={t12}>M = C·(1 + i·n)</text>
      <text x={52} y={244} style={t12}>juros sempre sobre o capital inicial</text>
      <rect x={350} y={158} width={290} height={108} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={182} style={t14}>Composto (PG)</text>
      <text x={362} y={204} style={t12}>M = C·(1 + i)ⁿ</text>
      <text x={362} y={224} style={t12}>1000 a 10% por 2 meses: 1.210</text>
      <text x={362} y={244} style={t12}>juros sobre juros: cresce mais</text>

      <text x={40} y={296} style={t12}>Cuidados</text>
      <rect x={40} y={308} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={332} style={t14}>Taxas acumulam</text>
      <text x={52} y={354} style={t12}>(1 + i)ᵏ − 1, não k·i</text>
      <text x={52} y={374} style={t12}>2% a.m. = 26,8% a.a.</text>
      <rect x={245} y={308} width={190} height={84} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={257} y={332} style={t14}>Parcelado × à vista</text>
      <text x={257} y={354} style={t12}>ache a taxa escondida</text>
      <text x={257} y={374} style={t12}>400 + 660 em 30 dias: 10%</text>
      <rect x={450} y={308} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={332} style={t14}>Inflação</text>
      <text x={462} y={354} style={t12}>preço sobe, dinheiro parado</text>
      <text x={462} y={374} style={t12}>perde poder de compra</text>

      <text x={40} y={420} style={t12}>Guardar todo mês: M = A·((1 + i)ⁿ − 1) ÷ i (soma de uma PG)</text>

      <Historia y={470} texto="História: Hamurabi, c. 1750 a.C. (juros regulados) · Bernoulli, 1683 (juros compostos e o número e)" />
    </Moldura>
  )
}
