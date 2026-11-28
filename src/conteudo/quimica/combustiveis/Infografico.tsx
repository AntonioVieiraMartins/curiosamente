import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Combustíveis em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-combustiveis"
      titulo="Combustíveis em um olhar"
      desc="Combustíveis liberam energia ao reagir com o oxigênio, formando gás carbônico e água. A energia veio do Sol, guardada por fotossíntese. Os fósseis levaram milhões de anos para se formar; os renováveis se repõem. O petróleo é separado por destilação fracionada. O etanol compensa se custar menos de 70% da gasolina. Biodiesel, biogás e hidrogênio verde são alternativas."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Fósseis e renováveis</text>
      <Caixa x={40} y={68} w={144} h={64} cor="cinza" titulo="Petróleo" sub="fóssil" />
      <Caixa x={192} y={68} w={144} h={64} cor="cinza" titulo="Gás natural" sub="fóssil" />
      <Caixa x={344} y={68} w={144} h={64} cor="verde" titulo="Etanol" sub="cana" />
      <Caixa x={496} y={68} w={144} h={64} cor="verde" titulo="Biodiesel" sub="óleos" />
      <text x={40} y={164} style={t12}>A torre de destilação</text>
      <Caixa x={40} y={176} w={144} h={64} cor="azul" titulo="Gases" sub="GLP, no topo" />
      <Caixa x={192} y={176} w={144} h={64} cor="amarelo" titulo="Gasolina" sub="5 a 12 C" />
      <Caixa x={344} y={176} w={144} h={64} cor="coral" titulo="Diesel" sub="14 a 20 C" />
      <Caixa x={496} y={176} w={144} h={64} cor="cinza" titulo="Asfalto" sub="embaixo" />
      <text x={40} y={272} style={t12}>Energia (MJ/kg)</text>
      <Caixa x={40} y={284} w={144} h={64} cor="azul" titulo="Hidrogênio" sub="120" />
      <Caixa x={192} y={284} w={144} h={64} cor="amarelo" titulo="Gasolina" sub="44" />
      <Caixa x={344} y={284} w={144} h={64} cor="verde" titulo="Etanol" sub="27" />
      <Caixa x={496} y={284} w={144} h={64} cor="coral" titulo="Lenha" sub="15" />
      <text x={40} y={380} style={t12}>No posto</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Etanol compensa se custar menos de 70% do preço da gasolina.</text>
      <text x={52} y={444} style={t12}>Queima completa: CO₂ e água. Incompleta: CO tóxico e fuligem.</text>
      <Historia y={498} texto="História: Drake, 1859 · Diesel, 1900 · Petrobras, 1953 · Proálcool, 1975 · flex, 2003" />
    </Moldura>
  )
}
