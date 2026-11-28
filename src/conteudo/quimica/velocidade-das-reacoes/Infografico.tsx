import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Velocidade e catalisadores em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-velocidade-das-reacoes"
      titulo="Velocidade e catalisadores em um olhar"
      desc="A velocidade de uma reação é quanto reagente some por unidade de tempo. Para reagir, as partículas precisam se chocar com energia acima da ativação e na posição certa. Temperatura, concentração e superfície de contato aumentam os choques eficazes. O catalisador abaixa a energia de ativação e não é consumido. Inibidores retardam as reações."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Os fatores</text>
      <Caixa x={40} y={68} w={144} h={64} cor="coral" titulo="Temperatura" sub="mais choques fortes" />
      <Caixa x={192} y={68} w={144} h={64} cor="azul" titulo="Concentração" sub="mais choques" />
      <Caixa x={344} y={68} w={144} h={64} cor="amarelo" titulo="Superfície" sub="mais partículas expostas" />
      <Caixa x={496} y={68} w={144} h={64} cor="verde" titulo="Catalisador" sub="morro mais baixo" />
      <text x={40} y={164} style={t12}>Choque eficaz</text>
      <Caixa x={40} y={176} w={296} h={64} cor="amarelo" titulo="Energia" sub="≥ energia de ativação" />
      <Caixa x={344} y={176} w={296} h={64} cor="azul" titulo="Orientação" sub="na posição certa" />
      <text x={40} y={272} style={t12}>No dia a dia</text>
      <Caixa x={40} y={284} w={144} h={64} cor="azul" titulo="Geladeira" sub="freia" />
      <Caixa x={192} y={284} w={144} h={64} cor="coral" titulo="Panela de pressão" sub="acelera" />
      <Caixa x={344} y={284} w={144} h={64} cor="verde" titulo="Enzimas" sub="catalisam" />
      <Caixa x={496} y={284} w={144} h={64} cor="cinza" titulo="Conservantes" sub="inibem" />
      <text x={40} y={380} style={t12}>Para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Velocidade média = variação da concentração ÷ tempo.</text>
      <text x={52} y={444} style={t12}>Regra aproximada: +10 °C, cerca do dobro da velocidade.</text>
      <Historia y={498} texto="História: Berzelius, 1835 · Wilhelmy, 1850 · Arrhenius, 1889 · Ostwald, 1909" />
    </Moldura>
  )
}
