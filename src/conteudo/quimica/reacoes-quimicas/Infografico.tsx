import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Reações químicas em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-reacoes-quimicas"
      titulo="Reações químicas em um olhar"
      desc="Numa reação química, substâncias se transformam em outras, mas os átomos se conservam. A lei de Lavoisier diz que a massa se conserva em sistema fechado, e a de Proust, que as proporções são fixas. Os tipos são síntese, decomposição, simples troca, dupla troca e combustão. O fogo precisa de combustível, comburente e calor."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Sinais de reação</text>
      <Caixa x={40} y={68} w={144} h={64} cor="coral" titulo="Cor" sub="muda" />
      <Caixa x={192} y={68} w={144} h={64} cor="azul" titulo="Gás" sub="bolhas" />
      <Caixa x={344} y={68} w={144} h={64} cor="amarelo" titulo="Precipitado" sub="sólido novo" />
      <Caixa x={496} y={68} w={144} h={64} cor="verde" titulo="Calor e luz" sub="solta ou absorve" />
      <text x={40} y={164} style={t12}>As duas leis</text>
      <Caixa x={40} y={176} w={296} h={64} cor="verde" titulo="Lavoisier" sub="a massa se conserva" />
      <Caixa x={344} y={176} w={296} h={64} cor="azul" titulo="Proust" sub="proporção fixa" />
      <text x={40} y={272} style={t12}>Tipos de reação</text>
      <Caixa x={40} y={284} w={144} h={64} cor="amarelo" titulo="Síntese" sub="A + B → AB" />
      <Caixa x={192} y={284} w={144} h={64} cor="coral" titulo="Decomposição" sub="AB → A + B" />
      <Caixa x={344} y={284} w={144} h={64} cor="azul" titulo="Simples troca" sub="A + BC → AC + B" />
      <Caixa x={496} y={284} w={144} h={64} cor="verde" titulo="Dupla troca" sub="AB + CD → AD + CB" />
      <text x={40} y={380} style={t12}>Para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Coeficiente conta moléculas; índice conta átomos de cada molécula.</text>
      <text x={52} y={444} style={t12}>Triângulo do fogo: combustível, comburente (oxigênio) e calor.</text>
      <Historia y={498} texto="História: flogisto, 1667 · Lavoisier, 1789 · Proust, 1797 · Berzelius, 1813" />
    </Moldura>
  )
}
