import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Produtos notáveis e fatoração em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-produtos-notaveis"
      titulo="Produtos notáveis e fatoração em um olhar"
      desc="Três produtos notáveis: o quadrado da soma, a mais b ao quadrado, é a ao quadrado mais 2ab mais b ao quadrado. O quadrado da diferença é a ao quadrado menos 2ab mais b ao quadrado. O produto da soma pela diferença é a ao quadrado menos b ao quadrado. Fatorar é o caminho de volta: fator comum em evidência, diferença de quadrados, trinômio quadrado perfeito e trinômio de soma e produto. A pegadinha: a mais b ao quadrado não é a ao quadrado mais b ao quadrado."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Os três produtos notáveis</text>
      <Caixa x={40} y={68} w={190} h={78} cor="azul" titulo="(a + b)²" sub="= a² + 2ab + b²" />
      <Caixa x={245} y={68} w={190} h={78} cor="coral" titulo="(a − b)²" sub="= a² − 2ab + b²" />
      <Caixa x={450} y={68} w={190} h={78} cor="verde" titulo="(a + b)(a − b)" sub="= a² − b²" />

      <text x={40} y={176} style={t12}>O desenho de (a + b)²</text>
      <rect x={40} y={188} width={80} height={80} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={80} y={232} textAnchor="middle" style={t14}>a²</text>
      <rect x={120} y={188} width={36} height={80} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={138} y={232} textAnchor="middle" style={t12}>ab</text>
      <rect x={40} y={268} width={80} height={36} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={80} y={291} textAnchor="middle" style={t12}>ab</text>
      <rect x={120} y={268} width={36} height={36} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={138} y={291} textAnchor="middle" style={t12}>b²</text>
      <text x={190} y={216} style={t14}>Pegadinha:</text>
      <text x={190} y={238} style={t12}>(a + b)² não é a² + b².</text>
      <text x={190} y={258} style={t12}>(3 + 4)² = 49, mas 3² + 4² = 25.</text>
      <text x={190} y={278} style={t12}>Faltam os dois retângulos: 2 · 12 = 24.</text>

      <text x={40} y={334} style={t12}>Fatorar: o caminho de volta</text>
      <Caixa x={40} y={346} w={145} h={70} cor="amarelo" titulo="Fator comum" sub="6x²+9x = 3x(2x+3)" />
      <Caixa x={195} y={346} w={145} h={70} cor="verde" titulo="Dif. de quadrados" sub="x²−49=(x+7)(x−7)" />
      <Caixa x={350} y={346} w={145} h={70} cor="azul" titulo="Quadrado perfeito" sub="x²+10x+25=(x+5)²" />
      <Caixa x={505} y={346} w={135} h={70} cor="coral" titulo="Soma e produto" sub="x²+7x+12=(x+3)(x+4)" />

      <text x={40} y={446} style={t12}>Atalhos de cálculo</text>
      <rect x={40} y={458} width={600} height={50} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={480} style={t12}>99² = (100 − 1)² = 9.801 · 52 · 48 = (50 + 2)(50 − 2) = 2.496</text>
      <text x={52} y={500} style={t12}>Conferir: distribua e veja se volta à expressão original.</text>

      <Historia y={540} texto="História: Euclides, Livro II (séc. 3 a.C.) · Al-Khwarizmi · Pascal e Newton · Fermat usa a² − b² (1643)" />
    </Moldura>
  )
}
