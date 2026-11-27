import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Notação científica em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-notacao-cientifica"
      titulo="Notação científica em um olhar"
      desc="Notação científica escreve um número como m vezes 10 elevado a n, com m entre 1 e 10. A vírgula anda n casas: para a direita se n é positivo, para a esquerda se negativo. Para multiplicar, multiplica-se as partes e somam-se os expoentes. Para dividir, dividem-se as partes e subtraem-se os expoentes. Para somar, iguala-se o expoente. A velocidade da luz é 3 vezes 10 elevado a 8 metros por segundo. Cada ordem de grandeza é um fator de 10."
      altura={560}
    >
      <text x={40} y={56} style={t12}>A forma: m × 10ⁿ, com 1 ≤ m {'<'} 10</text>
      <Caixa x={40} y={68} w={290} h={64} cor="azul" titulo="4.500.000 = 4,5 × 10⁶" sub="vírgula 6 casas para a esquerda" />
      <Caixa x={350} y={68} w={290} h={64} cor="coral" titulo="0,0003 = 3 × 10⁻⁴" sub="vírgula 4 casas para a direita" />

      <text x={40} y={162} style={t12}>Operações</text>
      <Caixa x={40} y={174} w={190} h={78} cor="verde" titulo="Multiplicar" sub="partes × partes, soma expoentes" />
      <Caixa x={245} y={174} w={190} h={78} cor="verde" titulo="Dividir" sub="partes ÷ partes, subtrai expoentes" />
      <Caixa x={450} y={174} w={190} h={78} cor="amarelo" titulo="Somar" sub="primeiro iguale os expoentes" />
      <text x={40} y={274} style={t12}>(2 × 10³)(3 × 10⁴) = 6 × 10⁷ · (8 × 10⁶) ÷ (2 × 10²) = 4 × 10⁴</text>

      <text x={40} y={308} style={t12}>Prefixos do sistema métrico</text>
      <rect x={40} y={320} width={600} height={50} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={342} style={t12}>quilo 10³ · mega 10⁶ · giga 10⁹ · tera 10¹²</text>
      <text x={52} y={362} style={t12}>mili 10⁻³ · micro 10⁻⁶ · nano 10⁻⁹</text>

      <text x={40} y={398} style={t12}>Escalas (metros)</text>
      <rect x={40} y={410} width={600} height={62} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={432} style={t12}>átomo 10⁻¹⁰ · vírus 10⁻⁷ · formiga 5 × 10⁻³ · pessoa 1,7</text>
      <text x={52} y={452} style={t12}>Terra 1,3 × 10⁷ · Sol 1,4 × 10⁹ · Terra–Sol 1,5 × 10¹¹</text>

      <rect x={40} y={486} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={508} style={t14}>Luz: 3 × 10⁸ m/s. Do Sol à Terra: 1,5 × 10¹¹ ÷ 3 × 10⁸ = 500 s</text>

      <Historia y={546} texto="História: Arquimedes e a areia · Descartes e os expoentes · Cosmic View (1957) · Powers of Ten (1977)" />
    </Moldura>
  )
}
