import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Rins e excreção em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-rins-e-excrecao"
      titulo="Rins e excreção em um olhar"
      desc="A excreção elimina resíduos das células. O fígado faz a ureia e os rins a eliminam. A urina passa por rins, ureteres, bexiga e uretra. No néfron, o glomérulo filtra uns 180 litros por dia e o túbulo devolve mais de 99%: sobra cerca de 1,5 litro de urina. O ADH guarda água e a aldosterona guarda sal. Quando os rins param, há hemodiálise ou transplante."
      altura={532}
    >
      <text x={40} y={56} style={t12}>O caminho da urina</text>
      <Caixa x={40} y={68} w={144} h={64} cor="coral" titulo="Rins" sub="fazem a urina" />
      <Caixa x={192} y={68} w={144} h={64} cor="amarelo" titulo="Ureteres" sub="levam à bexiga" />
      <Caixa x={344} y={68} w={144} h={64} cor="azul" titulo="Bexiga" sub="guarda" />
      <Caixa x={496} y={68} w={144} h={64} cor="verde" titulo="Uretra" sub="leva para fora" />
      <text x={40} y={164} style={t12}>O trabalho do néfron</text>
      <Caixa x={40} y={176} w={194} h={64} cor="amarelo" titulo="Filtração" sub="no glomérulo" />
      <Caixa x={242} y={176} w={194} h={64} cor="verde" titulo="Reabsorção" sub="o útil volta" />
      <Caixa x={444} y={176} w={194} h={64} cor="coral" titulo="Secreção" sub="tira mais lixo" />
      <text x={40} y={272} style={t12}>Quem manda</text>
      <Caixa x={40} y={284} w={296} h={64} cor="azul" titulo="ADH" sub="guarda água" />
      <Caixa x={344} y={284} w={296} h={64} cor="amarelo" titulo="Aldosterona" sub="guarda sal" />
      <text x={40} y={380} style={t12}>Números para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Filtrado: cerca de 180 litros por dia. Urina: cerca de 1,5 litro.</text>
      <text x={52} y={444} style={t12}>Cada rim: cerca de 1 milhão de néfrons. Recebem uns 20% do sangue bombeado.</text>
      <Historia y={498} texto="História: Malpighi, 1666 · Wöhler, 1828 · Bowman, 1842 · Kolff, 1943 · transplante, 1954" />
    </Moldura>
  )
}
