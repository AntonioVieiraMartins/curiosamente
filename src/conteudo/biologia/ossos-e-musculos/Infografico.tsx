import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Ossos e músculos em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-ossos-e-musculos"
      titulo="Ossos e músculos em um olhar"
      desc="O adulto tem 206 ossos, que sustentam, protegem, movimentam, fabricam sangue e guardam cálcio. O osso é vivo: osteoclastos desmancham e osteoblastos constroem. Ligamentos ligam ossos e tendões ligam músculos aos ossos. Há músculos esqueléticos, cardíaco e lisos. Os músculos só puxam e trabalham em pares. Os ossos funcionam como alavancas."
      altura={532}
    >
      <text x={40} y={56} style={t12}>O que o esqueleto faz</text>
      <Caixa x={40} y={68} w={144} h={64} cor="amarelo" titulo="Sustenta" sub="e dá forma" />
      <Caixa x={192} y={68} w={144} h={64} cor="azul" titulo="Protege" sub="crânio, costelas" />
      <Caixa x={344} y={68} w={144} h={64} cor="verde" titulo="Move" sub="com os músculos" />
      <Caixa x={496} y={68} w={144} h={64} cor="coral" titulo="Fabrica sangue" sub="medula vermelha" />
      <text x={40} y={164} style={t12}>Os três músculos</text>
      <Caixa x={40} y={176} w={194} h={64} cor="coral" titulo="Esquelético" sub="voluntário" />
      <Caixa x={242} y={176} w={194} h={64} cor="azul" titulo="Cardíaco" sub="involuntário" />
      <Caixa x={444} y={176} w={194} h={64} cor="verde" titulo="Liso" sub="involuntário" />
      <text x={40} y={272} style={t12}>As alavancas</text>
      <Caixa x={40} y={284} w={194} h={64} cor="amarelo" titulo="Interfixa" sub="cabeça na coluna" />
      <Caixa x={242} y={284} w={194} h={64} cor="verde" titulo="Inter-resistente" sub="ponta dos pés" />
      <Caixa x={444} y={284} w={194} h={64} cor="coral" titulo="Interpotente" sub="antebraço" />
      <text x={40} y={380} style={t12}>Para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Ligamento: osso com osso. Tendão: músculo com osso.</text>
      <text x={52} y={444} style={t12}>Força × distância da força = peso × distância do peso. Mochila: até cerca de 10% do peso.</text>
      <Historia y={498} texto="História: Vesalius, 1543 · Borelli, 1680 · Galvani, 1791 · Röntgen, 1895 · filamentos, 1954" />
    </Moldura>
  )
}
