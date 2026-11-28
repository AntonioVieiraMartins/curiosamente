import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Balanceamento em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-balanceamento"
      titulo="Balanceamento em um olhar"
      desc="Uma equação balanceada tem o mesmo número de cada átomo dos dois lados, porque os átomos não somem. Só os coeficientes mudam; os índices fazem parte da substância. O método das tentativas segue a ordem MACHO. Frações são resolvidas multiplicando tudo. O método algébrico monta um sistema. Em equações com íons, as cargas também se conservam."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Os dois números</text>
      <Caixa x={40} y={68} w={296} h={64} cor="azul" titulo="Coeficiente" sub="quantas moléculas: muda" />
      <Caixa x={344} y={68} w={296} h={64} cor="coral" titulo="Índice" sub="faz parte da fórmula: não muda" />
      <text x={40} y={164} style={t12}>Ordem MACHO</text>
      <Caixa x={40} y={176} w={113} h={64} cor="amarelo" titulo="Metais" sub="1º" />
      <Caixa x={161} y={176} w={113} h={64} cor="verde" titulo="Ametais" sub="2º" />
      <Caixa x={282} y={176} w={113} h={64} cor="cinza" titulo="Carbono" sub="3º" />
      <Caixa x={403} y={176} w={113} h={64} cor="azul" titulo="Hidrogênio" sub="4º" />
      <Caixa x={524} y={176} w={113} h={64} cor="coral" titulo="Oxigênio" sub="5º" />
      <text x={40} y={272} style={t12}>Exemplos</text>
      <Caixa x={40} y={284} w={194} h={64} cor="verde" titulo="2 H₂ + O₂" sub="→ 2 H₂O" />
      <Caixa x={242} y={284} w={194} h={64} cor="azul" titulo="N₂ + 3 H₂" sub="→ 2 NH₃" />
      <Caixa x={444} y={284} w={194} h={64} cor="coral" titulo="CH₄ + 2 O₂" sub="→ CO₂ + 2 H₂O" />
      <text x={40} y={380} style={t12}>Para conferir</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Conte cada elemento dos dois lados: coeficiente × índice.</text>
      <text x={52} y={444} style={t12}>Use os menores inteiros. Com íons, a carga total também precisa bater.</text>
      <Historia y={498} texto="História: Lavoisier, 1789 · Richter, 1792 · Dalton, 1808 · Berzelius, 1813" />
    </Moldura>
  )
}
