import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Digestão em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-digestao"
      titulo="Digestão em um olhar"
      desc="O alimento passa por boca, esôfago, estômago, intestino delgado e intestino grosso. Na boca a amilase começa a digerir o amido, no estômago o ácido e a pepsina atacam as proteínas, e no intestino delgado a bile e as enzimas do pâncreas terminam a digestão e os nutrientes são absorvidos. O intestino grosso absorve água. Amido vira glicose, proteínas viram aminoácidos e gorduras viram ácidos graxos e glicerol."
      altura={520}
    >
      <text x={40} y={56} style={t12}>O caminho do alimento</text>
      <Caixa x={40} y={68} w={116} h={64} cor="amarelo" titulo="Boca" sub="amido começa" />
      <Caixa x={164} y={68} w={116} h={64} cor="coral" titulo="Esôfago" sub="peristaltismo" />
      <Caixa x={288} y={68} w={116} h={64} cor="azul" titulo="Estômago" sub="proteínas, pH 2" />
      <Caixa x={412} y={68} w={116} h={64} cor="verde" titulo="Delgado" sub="absorção" />
      <Caixa x={536} y={68} w={104} h={64} cor="cinza" titulo="Grosso" sub="água" />

      <text x={40} y={164} style={t12}>Os ajudantes</text>
      <Caixa x={40} y={176} w={190} h={56} cor="amarelo" titulo="Fígado" sub="faz a bile" />
      <Caixa x={245} y={176} w={190} h={56} cor="verde" titulo="Pâncreas" sub="enzimas e bicarbonato" />
      <Caixa x={450} y={176} w={190} h={56} cor="coral" titulo="Vesícula" sub="guarda a bile" />

      <text x={40} y={264} style={t12}>Do alimento ao nutriente</text>
      <rect x={40} y={276} width={600} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={304} style={t14}>Amido → glicose</text>
      <text x={52} y={330} style={t14}>Proteínas → aminoácidos</text>
      <text x={52} y={356} style={t14}>Gorduras → ácidos graxos e glicerol</text>

      <text x={40} y={404} style={t12}>Números para guardar</text>
      <rect x={40} y={416} width={600} height={46} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={444} style={t12}>Estômago: pH 1,5 a 3,5.   Intestino delgado: cerca de 30 m² de área de absorção.</text>

      <Historia y={496} texto="História: Beaumont, 1822 · Pavlov, Nobel 1904 · Marshall e Warren, anos 1980" />
    </Moldura>
  )
}
