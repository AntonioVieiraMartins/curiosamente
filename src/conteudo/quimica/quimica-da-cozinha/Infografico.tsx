import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Química da cozinha em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-quimica-da-cozinha"
      titulo="Química da cozinha em um olhar"
      desc="Cozinhar é química: temperatura, tempo e pH controlam as reações. A reação de Maillard e a caramelização douram os alimentos acima de 140 e 160 graus. Fermentos soltam gás carbônico. Enzimas escurecem a maçã com o oxigênio. Proteínas desnaturam no calor, o amido gelatiniza, e emulsificantes misturam óleo e água. Frio, calor, sal, açúcar e acidez conservam os alimentos."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Dourar</text>
      <Caixa x={40} y={68} w={194} h={64} cor="amarelo" titulo="Maillard" sub="açúcar + aminoácido" />
      <Caixa x={242} y={68} w={194} h={64} cor="coral" titulo="Caramelização" sub="açúcar sozinho" />
      <Caixa x={444} y={68} w={194} h={64} cor="cinza" titulo="Queimado" sub="carvão, amargo" />
      <text x={40} y={164} style={t12}>Crescer</text>
      <Caixa x={40} y={176} w={296} h={64} cor="azul" titulo="Fermento químico" sub="bicarbonato + ácido" />
      <Caixa x={344} y={176} w={296} h={64} cor="verde" titulo="Fermento biológico" sub="leveduras" />
      <text x={40} y={272} style={t12}>No fogo</text>
      <Caixa x={40} y={284} w={194} h={64} cor="amarelo" titulo="Proteínas" sub="desnaturam" />
      <Caixa x={242} y={284} w={194} h={64} cor="azul" titulo="Amido" sub="gelatiniza" />
      <Caixa x={444} y={284} w={194} h={64} cor="verde" titulo="Emulsão" sub="lecitina na maionese" />
      <text x={40} y={380} style={t12}>Conservar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Frio e calor; sal e açúcar (osmose); acidez (vinagre); vácuo; secagem.</text>
      <text x={52} y={444} style={t12}>A maçã escurece por uma enzima com oxigênio: limão retarda.</text>
      <Historia y={498} texto="História: Appert, 1810 · Bird, 1843 · Pasteur, 1857 · Maillard, 1912 · gastronomia molecular, 1988" />
    </Moldura>
  )
}
