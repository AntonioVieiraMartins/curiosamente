import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Respiração e pulmões em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-respiracao"
      titulo="Respiração e pulmões em um olhar"
      desc="O ar passa por nariz, faringe, laringe, traqueia, brônquios e bronquíolos até os alvéolos. Na inspiração, o diafragma desce, o volume do peito aumenta, a pressão cai e o ar entra. Nos alvéolos, o oxigênio passa ao sangue e o gás carbônico passa ao ar. O ar inspirado tem cerca de 21% de oxigênio e o expirado, cerca de 16%. A área dos alvéolos é de uns 70 metros quadrados. O gás carbônico no sangue é o principal sinal que comanda a respiração."
      altura={540}
    >
      <text x={40} y={56} style={t12}>O caminho do ar</text>
      <Caixa x={40} y={68} w={116} h={64} cor="amarelo" titulo="Nariz" sub="filtra e aquece" />
      <Caixa x={164} y={68} w={116} h={64} cor="coral" titulo="Traqueia" sub="tubo com anéis" />
      <Caixa x={288} y={68} w={116} h={64} cor="azul" titulo="Brônquios" sub="dois ramos" />
      <Caixa x={412} y={68} w={116} h={64} cor="verde" titulo="Bronquíolos" sub="tubos finos" />
      <Caixa x={536} y={68} w={104} h={64} cor="cinza" titulo="Alvéolos" sub="trocas" />

      <text x={40} y={164} style={t12}>Inspirar e expirar</text>
      <Caixa x={40} y={176} w={290} h={64} cor="azul" titulo="Inspirar" sub="diafragma desce, volume sobe, pressão cai" />
      <Caixa x={350} y={176} w={290} h={64} cor="coral" titulo="Expirar" sub="diafragma sobe, volume cai, pressão sobe" />

      <text x={40} y={272} style={t12}>A troca no alvéolo</text>
      <rect x={40} y={284} width={600} height={80} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={312} style={t14}>O₂ passa do ar para o sangue e se liga à hemoglobina.</text>
      <text x={52} y={338} style={t14}>CO₂ passa do sangue para o ar e sai na expiração.</text>
      <text x={52} y={356} style={t12}>Por difusão, na parede finíssima.</text>

      <text x={40} y={396} style={t12}>Números para guardar</text>
      <rect x={40} y={408} width={600} height={64} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={434} style={t12}>Ar inspirado: 21% de O₂. Ar expirado: cerca de 16% de O₂ e 4% de CO₂.</text>
      <text x={52} y={458} style={t12}>Em repouso: 12 a 20 respirações por minuto, uns 500 mL cada.</text>

      <Historia y={506} texto="História: Vesalius, 1543 · Boyle, 1662 · Lavoisier, 1770-80 · Hutchinson, 1846" />
    </Moldura>
  )
}
