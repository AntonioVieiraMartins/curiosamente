import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Hormônios em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-hormonios"
      titulo="Hormônios em um olhar"
      desc="Os hormônios são mensagens químicas soltas no sangue pelas glândulas endócrinas e agem nas células com o receptor certo. O hipotálamo comanda a hipófise, que comanda outras glândulas. A tireoide usa iodo. A insulina baixa a glicose e o glucagon sobe. A adrenalina prepara para lutar ou fugir. Quase todos são controlados por retroalimentação negativa."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Os chefes</text>
      <Caixa x={40} y={68} w={194} h={64} cor="azul" titulo="Hipotálamo" sub="liga nervos e hormônios" />
      <Caixa x={242} y={68} w={194} h={64} cor="verde" titulo="Hipófise" sub="GH, TSH, ADH, ocitocina" />
      <Caixa x={444} y={68} w={194} h={64} cor="cinza" titulo="Pineal" sub="melatonina" />
      <text x={40} y={164} style={t12}>As glândulas do corpo</text>
      <Caixa x={40} y={176} w={144} h={64} cor="amarelo" titulo="Tireoide" sub="T3 e T4 com iodo" />
      <Caixa x={192} y={176} w={144} h={64} cor="coral" titulo="Suprarrenais" sub="adrenalina, cortisol" />
      <Caixa x={344} y={176} w={144} h={64} cor="azul" titulo="Pâncreas" sub="insulina, glucagon" />
      <Caixa x={496} y={176} w={144} h={64} cor="verde" titulo="Gônadas" sub="estrogênio, testosterona" />
      <text x={40} y={272} style={t12}>O açúcar do sangue</text>
      <Caixa x={40} y={284} w={296} h={64} cor="verde" titulo="Insulina" sub="baixa a glicose" />
      <Caixa x={344} y={284} w={296} h={64} cor="coral" titulo="Glucagon" sub="sobe a glicose" />
      <text x={40} y={380} style={t12}>Números para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Glicemia em jejum: 70 a 99 mg/dL. Diabetes: 126 ou mais.</text>
      <text x={52} y={444} style={t12}>Retroalimentação negativa: o efeito desliga a causa, como a boia da caixa-d'água.</text>
      <Historia y={498} texto="História: Addison, 1855 · secretina, 1902 · &quot;hormônio&quot;, 1905 · insulina, 1921" />
    </Moldura>
  )
}
