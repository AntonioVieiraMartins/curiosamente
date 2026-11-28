import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Química e meio ambiente em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-quimica-ambiental"
      titulo="Química e meio ambiente em um olhar"
      desc="A chuva ácida vem de óxidos de enxofre e nitrogênio e desgasta lagos, florestas e monumentos. Os CFCs soltam cloro, que destrói o ozônio como catalisador; o Protocolo de Montreal os baniu. O CO₂ do ar passou de 280 para mais de 420 ppm. Nutrientes em excesso causam eutrofização e metais pesados se acumulam. A química verde previne a poluição desde o início."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Problemas no ar</text>
      <Caixa x={40} y={68} w={194} h={64} cor="coral" titulo="Chuva ácida" sub="SO₂ e NOx" />
      <Caixa x={242} y={68} w={194} h={64} cor="azul" titulo="Ozônio" sub="CFCs soltam cloro" />
      <Caixa x={444} y={68} w={194} h={64} cor="amarelo" titulo="Efeito estufa" sub="CO₂, metano" />
      <text x={40} y={164} style={t12}>Problemas na água</text>
      <Caixa x={40} y={176} w={296} h={64} cor="verde" titulo="Eutrofização" sub="fósforo e nitrogênio" />
      <Caixa x={344} y={176} w={296} h={64} cor="cinza" titulo="Metais pesados" sub="mercúrio, chumbo" />
      <text x={40} y={272} style={t12}>Soluções</text>
      <Caixa x={40} y={284} w={194} h={64} cor="azul" titulo="Montreal" sub="baniu os CFCs" />
      <Caixa x={242} y={284} w={194} h={64} cor="verde" titulo="Filtros" sub="menos enxofre" />
      <Caixa x={444} y={284} w={194} h={64} cor="amarelo" titulo="Química verde" sub="prevenir resíduos" />
      <text x={40} y={380} style={t12}>Números para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Chuva limpa: pH 5,6. Um ponto a menos: 10 vezes mais ácida.</text>
      <text x={52} y={444} style={t12}>CO₂ no ar: de 280 para mais de 420 ppm.</text>
      <Historia y={498} texto="História: Smith, 1872 · Minamata, 1956 · Molina e Rowland, 1974 · buraco, 1985 · Montreal, 1987 · química verde, 1998" />
    </Moldura>
  )
}
