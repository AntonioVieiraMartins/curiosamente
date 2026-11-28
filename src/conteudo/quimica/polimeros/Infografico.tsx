import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Plásticos e polímeros em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-polimeros"
      titulo="Plásticos e polímeros em um olhar"
      desc="Polímeros são moléculas gigantes feitas de muitos monômeros. Podem ser naturais, como celulose, proteínas e DNA, ou sintéticos, como os plásticos. Na adição, monômeros com ligação dupla se ligam sem perder átomos; na condensação, sai água a cada ligação. Termoplásticos amolecem e são recicláveis; termorrígidos não. A vulcanização deixa a borracha elástica. Os códigos de 1 a 7 ajudam a reciclar."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Tipos de polímero</text>
      <Caixa x={40} y={68} w={296} h={64} cor="verde" titulo="Naturais" sub="celulose, proteínas, DNA" />
      <Caixa x={344} y={68} w={296} h={64} cor="azul" titulo="Sintéticos" sub="PE, PVC, náilon, PET" />
      <text x={40} y={164} style={t12}>Como se formam</text>
      <Caixa x={40} y={176} w={296} h={64} cor="azul" titulo="Adição" sub="abre a dupla, nada sai" />
      <Caixa x={344} y={176} w={296} h={64} cor="coral" titulo="Condensação" sub="sai água a cada ligação" />
      <text x={40} y={272} style={t12}>No calor</text>
      <Caixa x={40} y={284} w={194} h={64} cor="azul" titulo="Termoplástico" sub="amolece, recicla" />
      <Caixa x={242} y={284} w={194} h={64} cor="amarelo" titulo="Termorrígido" sub="rede, não amolece" />
      <Caixa x={444} y={284} w={194} h={64} cor="verde" titulo="Elastômero" sub="estica e volta" />
      <text x={40} y={380} style={t12}>Reciclagem</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Códigos: 1 PET, 2 PEAD, 3 PVC, 4 PEBD, 5 PP, 6 PS, 7 outros.</text>
      <text x={52} y={444} style={t12}>Microplásticos: pedaços menores que 5 mm. Reduzir, reutilizar, reciclar.</text>
      <Historia y={498} texto="História: Goodyear, 1839 · Baekeland, 1907 · Staudinger, 1920 · náilon, 1935 · kevlar, 1965" />
    </Moldura>
  )
}
