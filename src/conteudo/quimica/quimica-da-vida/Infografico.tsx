import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Química da vida em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-quimica-da-vida"
      titulo="Química da vida em um olhar"
      desc="O corpo é feito principalmente de oxigênio, carbono, hidrogênio e nitrogênio, e cerca de 60% é água. As biomoléculas são carboidratos (energia), lipídios (reserva e membranas), proteínas (estrutura, enzimas, transporte) e ácidos nucleicos (informação). Proteínas perdem a forma no calor. Vitaminas são hidrossolúveis ou lipossolúveis. O iodo detecta amido e o biureto, proteínas."
      altura={532}
    >
      <text x={40} y={56} style={t12}>As quatro famílias</text>
      <Caixa x={40} y={68} w={144} h={64} cor="amarelo" titulo="Carboidratos" sub="energia rápida" />
      <Caixa x={192} y={68} w={144} h={64} cor="coral" titulo="Lipídios" sub="reserva e membranas" />
      <Caixa x={344} y={68} w={144} h={64} cor="verde" titulo="Proteínas" sub="estrutura e enzimas" />
      <Caixa x={496} y={68} w={144} h={64} cor="azul" titulo="Ácidos nucleicos" sub="informação" />
      <text x={40} y={164} style={t12}>Carboidratos</text>
      <Caixa x={40} y={176} w={194} h={64} cor="amarelo" titulo="Mono" sub="glicose, frutose" />
      <Caixa x={242} y={176} w={194} h={64} cor="amarelo" titulo="Di" sub="sacarose, lactose" />
      <Caixa x={444} y={176} w={194} h={64} cor="amarelo" titulo="Poli" sub="amido, glicogênio, celulose" />
      <text x={40} y={272} style={t12}>Vitaminas</text>
      <Caixa x={40} y={284} w={296} h={64} cor="azul" titulo="Hidrossolúveis" sub="C e complexo B" />
      <Caixa x={344} y={284} w={296} h={64} cor="coral" titulo="Lipossolúveis" sub="A, D, E e K" />
      <text x={40} y={380} style={t12}>Testes</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Iodo: azul-escuro com amido. Benedict: laranja com açúcares simples.</text>
      <text x={52} y={444} style={t12}>Biureto: violeta com proteínas. Gordura: deixa o papel translúcido.</text>
      <Historia y={498} texto="História: Lind, 1747 · Prout, 1827 · Mulder, 1838 · Miescher, 1869 · Funk, 1912 · DNA, 1953" />
    </Moldura>
  )
}
