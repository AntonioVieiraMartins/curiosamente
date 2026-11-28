import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Oxirredução e pilhas em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-oxirreducao-e-pilhas"
      titulo="Oxirredução e pilhas em um olhar"
      desc="Na oxirredução, uma espécie perde elétrons (oxida) e outra ganha (reduz). O Nox mostra quem é quem. Na pilha, a oxidação acontece no ânodo e a redução no cátodo, e os elétrons passam pelo fio. A ddp é o potencial do cátodo menos o do ânodo. A eletrólise força reações com corrente. A corrosão do ferro é evitada com barreiras, zinco e metal de sacrifício."
      altura={532}
    >
      <text x={40} y={56} style={t12}>Perder e ganhar</text>
      <Caixa x={40} y={68} w={296} h={64} cor="coral" titulo="Oxidação" sub="perde elétrons, Nox sobe" />
      <Caixa x={344} y={68} w={296} h={64} cor="azul" titulo="Redução" sub="ganha elétrons, Nox desce" />
      <text x={40} y={164} style={t12}>A pilha de Daniell</text>
      <Caixa x={40} y={176} w={144} h={64} cor="coral" titulo="Ânodo (−)" sub="Zn → Zn²⁺ + 2e⁻" />
      <Caixa x={192} y={176} w={144} h={64} cor="amarelo" titulo="Fio" sub="elétrons passam" />
      <Caixa x={344} y={176} w={144} h={64} cor="azul" titulo="Cátodo (+)" sub="Cu²⁺ + 2e⁻ → Cu" />
      <Caixa x={496} y={176} w={144} h={64} cor="cinza" titulo="Ponte salina" sub="íons passam" />
      <text x={40} y={272} style={t12}>No dia a dia</text>
      <Caixa x={40} y={284} w={144} h={64} cor="verde" titulo="Alcalina" sub="1,5 V" />
      <Caixa x={192} y={284} w={144} h={64} cor="amarelo" titulo="Carro" sub="6 × 2 V = 12 V" />
      <Caixa x={344} y={284} w={144} h={64} cor="azul" titulo="Lítio" sub="cerca de 3,7 V" />
      <Caixa x={496} y={284} w={144} h={64} cor="coral" titulo="Eletrólise" sub="alumínio, cromagem" />
      <text x={40} y={380} style={t12}>Para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>ddp = E° do cátodo − E° do ânodo. Zn e Cu: 1,10 V.</text>
      <text x={52} y={444} style={t12}>Ferro protegido por tinta, zinco (galvanização) ou magnésio (sacrifício).</text>
      <Historia y={498} texto="História: Galvani, 1791 · Volta, 1800 · Daniell, 1836 · Planté, 1859 · lítio, 1991" />
    </Moldura>
  )
}
