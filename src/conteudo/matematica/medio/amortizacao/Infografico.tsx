import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Sistemas de amortização em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-amortizacao"
      titulo="Sistemas de amortização em um olhar"
      desc="Cada parcela de um financiamento é feita de juros mais amortização. Os juros são o saldo devedor vezes a taxa. No SAC, a amortização é constante, então a parcela começa maior e diminui, formando uma progressão aritmética. No Price, a parcela é fixa: no começo quase tudo é juros e a amortização cresce. Com mesma taxa e prazo, o SAC paga menos juros no total, e o Price tem parcela inicial menor. Prazo maior reduz a parcela mas aumenta o total pago."
      altura={500}
    >
      <text x={40} y={56} style={t12}>De que a parcela é feita</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={92} style={t14}>Parcela = juros + amortização</text>
      <text x={52} y={114} style={t12}>juros = saldo × taxa · saldo novo = saldo − amortização</text>

      <text x={40} y={160} style={t12}>Dois sistemas</text>
      <rect x={40} y={172} width={290} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={196} style={t14}>SAC: amortização fixa</text>
      <text x={52} y={218} style={t12}>amortização = V ÷ n</text>
      <text x={52} y={238} style={t12}>parcela começa alta e cai (PA)</text>
      <text x={52} y={258} style={t12}>3.000 a 10%: 1.300, 1.200, 1.100</text>
      <text x={52} y={278} style={t12}>total de juros: i·V·(n + 1) ÷ 2</text>
      <rect x={350} y={172} width={290} height={118} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={196} style={t14}>Price: parcela fixa</text>
      <text x={362} y={218} style={t12}>P = V·i ÷ (1 − (1 + i)⁻ⁿ)</text>
      <text x={362} y={238} style={t12}>no início quase tudo é juro</text>
      <text x={362} y={258} style={t12}>amortização cresce ×(1 + i)</text>
      <text x={362} y={278} style={t12}>3.000 a 10%: 3 × 1.206,34</text>

      <text x={40} y={320} style={t12}>Para decidir</text>
      <rect x={40} y={332} width={190} height={96} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={356} style={t14}>Menor custo total</text>
      <text x={52} y={378} style={t12}>SAC paga menos juros</text>
      <text x={52} y={398} style={t12}>(dívida cai mais rápido)</text>
      <rect x={245} y={332} width={190} height={96} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={356} style={t14}>Parcela inicial menor</text>
      <text x={257} y={378} style={t12}>Price cabe mais fácil</text>
      <text x={257} y={398} style={t12}>no orçamento do começo</text>
      <rect x={450} y={332} width={190} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={462} y={356} style={t14}>Prazo e extras</text>
      <text x={462} y={378} style={t12}>prazo maior: mais juros</text>
      <text x={462} y={398} style={t12}>extra cedo: economiza</text>

      <Historia y={470} texto="História: Richard Price, 1771 (juros compostos e anuidades) · SFH no Brasil, 1964" />
    </Moldura>
  )
}
