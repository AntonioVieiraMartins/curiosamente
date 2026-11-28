import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Reprodução e puberdade em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-reproducao-e-puberdade"
      titulo="Reprodução e puberdade em um olhar"
      desc="Na puberdade, o hipotálamo e a hipófise estimulam ovários e testículos. Os gametas têm 23 cromossomos e o zigoto tem 46. O ciclo menstrual dura cerca de 28 dias, com ovulação uns 14 dias antes da próxima menstruação. A gestação dura cerca de 40 semanas e a placenta faz as trocas. Só a camisinha protege da gravidez e das infecções sexualmente transmissíveis."
      altura={532}
    >
      <text x={40} y={56} style={t12}>A puberdade</text>
      <Caixa x={40} y={68} w={144} h={64} cor="azul" titulo="Hipotálamo" sub="dá a ordem" />
      <Caixa x={192} y={68} w={144} h={64} cor="verde" titulo="Hipófise" sub="chama as gônadas" />
      <Caixa x={344} y={68} w={144} h={64} cor="coral" titulo="Ovários" sub="estrogênio, progesterona" />
      <Caixa x={496} y={68} w={144} h={64} cor="amarelo" titulo="Testículos" sub="testosterona" />
      <text x={40} y={164} style={t12}>O ciclo menstrual</text>
      <Caixa x={40} y={176} w={144} h={64} cor="coral" titulo="Menstruação" sub="dias 1 a 5" />
      <Caixa x={192} y={176} w={144} h={64} cor="azul" titulo="Folicular" sub="estrogênio" />
      <Caixa x={344} y={176} w={144} h={64} cor="verde" titulo="Ovulação" sub="pico de LH" />
      <Caixa x={496} y={176} w={144} h={64} cor="amarelo" titulo="Lútea" sub="progesterona" />
      <text x={40} y={272} style={t12}>Da fecundação ao parto</text>
      <Caixa x={40} y={284} w={194} h={64} cor="verde" titulo="Fecundação" sub="na tuba: 46 cromossomos" />
      <Caixa x={242} y={284} w={194} h={64} cor="azul" titulo="Implantação" sub="no útero, dia 6" />
      <Caixa x={444} y={284} w={194} h={64} cor="coral" titulo="Gestação" sub="cerca de 40 semanas" />
      <text x={40} y={380} style={t12}>Saúde</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Camisinha: a única proteção contra gravidez e ISTs.</text>
      <text x={52} y={444} style={t12}>Vacinas: HPV (9 a 14 anos) e hepatite B. Testes rápidos de graça no SUS.</text>
      <Historia y={498} texto="História: Leeuwenhoek, 1677 · von Baer, 1827 · Hertwig, 1876 · bebê de proveta, 1978" />
    </Moldura>
  )
}
