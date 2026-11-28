import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "pH em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-ph"
      titulo="pH em um olhar"
      desc="O pH mede os íons H⁺. Abaixo de 7 é ácido, 7 é neutro, acima de 7 é básico. pH = −log[H⁺], e cada ponto vale 10 vezes. pH + pOH = 14. O sangue fica entre 7,35 e 7,45 graças aos tampões. Diluir um ácido sobe o pH, mas ele nunca passa de 7."
      altura={532}
    >
      <text x={40} y={56} style={t12}>A escala</text>
      <Caixa x={40} y={68} w={194} h={64} cor="coral" titulo="Ácido" sub="pH < 7" />
      <Caixa x={242} y={68} w={194} h={64} cor="verde" titulo="Neutro" sub="pH = 7" />
      <Caixa x={444} y={68} w={194} h={64} cor="azul" titulo="Básico" sub="pH > 7" />
      <text x={40} y={164} style={t12}>Exemplos</text>
      <Caixa x={40} y={176} w={144} h={64} cor="coral" titulo="Limão" sub="pH 2" />
      <Caixa x={192} y={176} w={144} h={64} cor="coral" titulo="Café" sub="pH 5" />
      <Caixa x={344} y={176} w={144} h={64} cor="verde" titulo="Água" sub="pH 7" />
      <Caixa x={496} y={176} w={144} h={64} cor="azul" titulo="Sabão" sub="pH 10" />
      <text x={40} y={272} style={t12}>As contas</text>
      <Caixa x={40} y={284} w={194} h={64} cor="amarelo" titulo="pH = −log[H⁺]" sub="10⁻³ → pH 3" />
      <Caixa x={242} y={284} w={194} h={64} cor="amarelo" titulo="pH + pOH = 14" sub="a 25 °C" />
      <Caixa x={444} y={284} w={194} h={64} cor="amarelo" titulo="1 ponto = 10×" sub="3 pontos = 1.000×" />
      <text x={40} y={380} style={t12}>No corpo</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Estômago: 1,5 a 3,5. Pele: perto de 5,5. Sangue: 7,35 a 7,45.</text>
      <text x={52} y={444} style={t12}>Tampão do sangue: ácido carbônico e bicarbonato.</text>
      <Historia y={498} texto="História: Boyle, 1664 · Arrhenius, 1887 · Sørensen, 1909 · Beckman, 1934" />
    </Moldura>
  )
}
