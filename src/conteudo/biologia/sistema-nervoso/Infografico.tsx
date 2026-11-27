import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Sistema nervoso em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-sistema-nervoso"
      titulo="Sistema nervoso em um olhar"
      desc="O sistema nervoso central é feito do encéfalo e da medula espinhal, e o periférico, dos nervos. O neurônio tem dendritos, corpo celular e axônio. Se o estímulo passa do limiar, ele dispara um potencial de ação de tudo ou nada. Na sinapse, o sinal passa de um neurônio a outro por neurotransmissores. A mielina acelera o impulso até uns 100 metros por segundo. Reflexos passam só pela medula. O cérebro tem cerca de 86 bilhões de neurônios."
      altura={540}
    >
      <text x={40} y={56} style={t12}>Duas partes</text>
      <Caixa x={40} y={68} w={290} h={56} cor="azul" titulo="Central (SNC)" sub="encéfalo e medula espinhal" />
      <Caixa x={350} y={68} w={290} h={56} cor="verde" titulo="Periférico (SNP)" sub="nervos pelo corpo todo" />

      <text x={40} y={156} style={t12}>O neurônio</text>
      <Caixa x={40} y={168} w={190} h={56} cor="amarelo" titulo="Dendritos" sub="recebem o sinal" />
      <Caixa x={245} y={168} w={190} h={56} cor="coral" titulo="Corpo celular" sub="decide se dispara" />
      <Caixa x={450} y={168} w={190} h={56} cor="azul" titulo="Axônio" sub="leva o sinal adiante" />

      <text x={40} y={256} style={t12}>Como o sinal viaja</text>
      <rect x={40} y={268} width={600} height={92} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={294} style={t14}>Passou do limiar: o neurônio dispara (tudo ou nada).</text>
      <text x={52} y={318} style={t14}>Na sinapse, o sinal passa por neurotransmissores.</text>
      <text x={52} y={342} style={t12}>Com mielina, o impulso chega a uns 100 m/s; sem ela, uns 1 m/s.</text>

      <text x={40} y={392} style={t12}>Principais regiões do encéfalo</text>
      <Caixa x={40} y={404} w={190} h={52} cor="azul" titulo="Cérebro" sub="pensar, sentir, mover" />
      <Caixa x={245} y={404} w={190} h={52} cor="verde" titulo="Cerebelo" sub="equilíbrio" />
      <Caixa x={450} y={404} w={190} h={52} cor="coral" titulo="Tronco" sub="respiração, batimentos" />

      <rect x={40} y={472} width={600} height={30} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={492} style={t12}>Cerca de 86 bilhões de neurônios, em 2% do peso e uns 20% da energia.</text>

      <Historia y={526} texto="História: Galvani, 1780 · Gage, 1848 · Cajal, Nobel 1906 · Hodgkin e Huxley, 1952" />
    </Moldura>
  )
}
