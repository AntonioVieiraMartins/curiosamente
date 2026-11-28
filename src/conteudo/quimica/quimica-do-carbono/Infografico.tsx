import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Química do carbono em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-quimica-do-carbono"
      titulo="Química do carbono em um olhar"
      desc="O carbono faz quatro ligações e forma cadeias com outros carbonos, por isso há milhões de compostos orgânicos. As cadeias são abertas ou fechadas, normais ou ramificadas, saturadas ou insaturadas. Hidrocarbonetos têm só carbono e hidrogênio. O nome orgânico junta prefixo, infixo e sufixo. As funções orgânicas dependem dos grupos, e isômeros têm a mesma fórmula com estruturas diferentes."
      altura={532}
    >
      <text x={40} y={56} style={t12}>O carbono</text>
      <Caixa x={40} y={68} w={194} h={64} cor="amarelo" titulo="4 ligações" sub="tetravalente" />
      <Caixa x={242} y={68} w={194} h={64} cor="verde" titulo="Cadeias" sub="C com C" />
      <Caixa x={444} y={68} w={194} h={64} cor="azul" titulo="Variedade" sub="milhões de compostos" />
      <text x={40} y={164} style={t12}>Hidrocarbonetos</text>
      <Caixa x={40} y={176} w={144} h={64} cor="azul" titulo="Alcano" sub="CₙH₂ₙ₊₂" />
      <Caixa x={192} y={176} w={144} h={64} cor="verde" titulo="Alceno" sub="CₙH₂ₙ" />
      <Caixa x={344} y={176} w={144} h={64} cor="coral" titulo="Alcino" sub="CₙH₂ₙ₋₂" />
      <Caixa x={496} y={176} w={144} h={64} cor="cinza" titulo="Aromático" sub="anel benzênico" />
      <text x={40} y={272} style={t12}>Funções</text>
      <Caixa x={40} y={284} w={144} h={64} cor="amarelo" titulo="Álcool" sub="−OH: etanol" />
      <Caixa x={192} y={284} w={144} h={64} cor="coral" titulo="Ácido" sub="−COOH: vinagre" />
      <Caixa x={344} y={284} w={144} h={64} cor="azul" titulo="Cetona" sub="C=O: acetona" />
      <Caixa x={496} y={284} w={144} h={64} cor="verde" titulo="Éster" sub="−COO−: aromas" />
      <text x={40} y={380} style={t12}>O nome</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Prefixo (met, et, prop, but...) + infixo (an, en, in) + sufixo (o, ol, al, ona, oico).</text>
      <text x={52} y={444} style={t12}>Isômeros: mesma fórmula, estrutura diferente. C₂H₆O = etanol ou éter dimetílico.</text>
      <Historia y={498} texto="História: Wöhler, 1828 · Kekulé e Couper, 1858 · benzeno, 1865 · van 't Hoff, 1874" />
    </Moldura>
  )
}
