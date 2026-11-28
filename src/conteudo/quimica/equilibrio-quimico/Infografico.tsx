import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Equilíbrio químico em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-equilibrio-quimico"
      titulo="Equilíbrio químico em um olhar"
      desc="Numa reação reversível, a ida e a volta acontecem ao mesmo tempo. No equilíbrio, as duas têm a mesma velocidade e as concentrações ficam constantes. A constante K tem produtos em cima e reagentes embaixo. Pelo princípio de Le Chatelier, o equilíbrio se desloca para diminuir uma perturbação. Só a temperatura muda o K, e o catalisador não desloca."
      altura={532}
    >
      <text x={40} y={56} style={t12}>O equilíbrio</text>
      <Caixa x={40} y={68} w={194} h={64} cor="azul" titulo="Reversível" sub="vai e volta: ⇌" />
      <Caixa x={242} y={68} w={194} h={64} cor="verde" titulo="Dinâmico" sub="velocidades iguais" />
      <Caixa x={444} y={68} w={194} h={64} cor="amarelo" titulo="Constante K" sub="produtos ÷ reagentes" />
      <text x={40} y={164} style={t12}>Q x K</text>
      <Caixa x={40} y={176} w={194} h={64} cor="coral" titulo="Q < K" sub="vai para a direita" />
      <Caixa x={242} y={176} w={194} h={64} cor="verde" titulo="Q = K" sub="equilíbrio" />
      <Caixa x={444} y={176} w={194} h={64} cor="azul" titulo="Q > K" sub="vai para a esquerda" />
      <text x={40} y={272} style={t12}>Le Chatelier</text>
      <Caixa x={40} y={284} w={144} h={64} cor="amarelo" titulo="Concentração" sub="consome o excesso" />
      <Caixa x={192} y={284} w={144} h={64} cor="azul" titulo="Pressão" sub="menos mols de gás" />
      <Caixa x={344} y={284} w={144} h={64} cor="coral" titulo="Temperatura" sub="calor → endotérmico" />
      <Caixa x={496} y={284} w={144} h={64} cor="cinza" titulo="Catalisador" sub="não desloca" />
      <text x={40} y={380} style={t12}>Exemplos</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Amônia (Haber-Bosch): pressão alta e catalisador.</text>
      <text x={52} y={444} style={t12}>Refrigerante, hemoglobina e altitude, estalactites nas cavernas.</text>
      <Historia y={498} texto="História: Berthollet, 1803 · Guldberg e Waage, 1864 · Le Chatelier, 1884 · Haber, 1909" />
    </Moldura>
  )
}
