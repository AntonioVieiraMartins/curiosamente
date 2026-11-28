import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Soluções e concentração em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-solucoes-e-concentracao"
      titulo="Soluções e concentração em um olhar"
      desc="Uma solução é uma mistura homogênea de soluto e solvente. A solubilidade é o máximo que se dissolve, e muda com a temperatura. A concentração pode ser medida em gramas por litro, porcentagem, partes por milhão ou mol por litro. Na diluição, a quantidade de soluto não muda: C1 vezes V1 é igual a C2 vezes V2. O soro fisiológico tem 9 gramas de sal por litro."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Os tipos de solução</text>
      <Caixa x={40} y={68} w={194} h={64} cor="verde" titulo="Insaturada" sub="abaixo do limite" />
      <Caixa x={242} y={68} w={194} h={64} cor="amarelo" titulo="Saturada" sub="no limite" />
      <Caixa x={444} y={68} w={194} h={64} cor="coral" titulo="Supersaturada" sub="acima, instável" />
      <text x={40} y={164} style={t12}>Medidas de concentração</text>
      <Caixa x={40} y={176} w={144} h={64} cor="azul" titulo="g/L" sub="massa ÷ volume" />
      <Caixa x={192} y={176} w={144} h={64} cor="verde" titulo="%" sub="partes em 100" />
      <Caixa x={344} y={176} w={144} h={64} cor="amarelo" titulo="ppm" sub="partes em 1 milhão" />
      <Caixa x={496} y={176} w={144} h={64} cor="coral" titulo="mol/L" sub="mol ÷ volume" />
      <text x={40} y={272} style={t12}>Diluição e mistura</text>
      <Caixa x={40} y={284} w={296} h={64} cor="azul" titulo="C₁V₁ = C₂V₂" sub="o soluto não muda" />
      <Caixa x={344} y={284} w={296} h={64} cor="verde" titulo="Mistura" sub="some soluto e volume" />
      <text x={40} y={380} style={t12}>Números para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Soro fisiológico: 0,9%, ou 9 g/L.</text>
      <text x={52} y={444} style={t12}>Sal de cozinha: cerca de 36 g por 100 g de água a 20 °C.</text>
      <Historia y={498} texto="História: Arrhenius, 1887 · Raoult e van 't Hoff, 1880s · reidratação oral, 1971" />
    </Moldura>
  )
}
