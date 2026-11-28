import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Ácidos, bases e sais em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-funcoes-inorganicas"
      titulo="Ácidos, bases e sais em um olhar"
      desc="Ácidos soltam H⁺ na água e bases soltam OH⁻. Juntos, formam água e sal: é a neutralização. Indicadores como a fenolftaleína e o repolho roxo mudam de cor. Os sais recebem nomes a partir do ácido: -ídrico vira -eto, -ico vira -ato, -oso vira -ito. Óxidos têm dois elementos, um deles oxigênio."
      altura={532}
    >
      <text x={40} y={56} style={t12}>As quatro funções</text>
      <Caixa x={40} y={68} w={144} h={64} cor="coral" titulo="Ácido" sub="solta H⁺" />
      <Caixa x={192} y={68} w={144} h={64} cor="azul" titulo="Base" sub="solta OH⁻" />
      <Caixa x={344} y={68} w={144} h={64} cor="amarelo" titulo="Sal" sub="cátion + ânion" />
      <Caixa x={496} y={68} w={144} h={64} cor="verde" titulo="Óxido" sub="elemento + O" />
      <text x={40} y={164} style={t12}>A neutralização</text>
      <Caixa x={40} y={176} w={194} h={64} cor="coral" titulo="HCl" sub="ácido" />
      <Caixa x={242} y={176} w={194} h={64} cor="azul" titulo="NaOH" sub="base" />
      <Caixa x={444} y={176} w={194} h={64} cor="amarelo" titulo="NaCl + H₂O" sub="sal e água" />
      <text x={40} y={272} style={t12}>Nomes dos sais</text>
      <Caixa x={40} y={284} w={194} h={64} cor="cinza" titulo="-ídrico → -eto" sub="cloreto" />
      <Caixa x={242} y={284} w={194} h={64} cor="cinza" titulo="-ico → -ato" sub="sulfato" />
      <Caixa x={444} y={284} w={194} h={64} cor="cinza" titulo="-oso → -ito" sub="sulfito" />
      <text x={40} y={380} style={t12}>Indicadores</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>Fenolftaleína: incolor no ácido, rosa na base.</text>
      <text x={52} y={444} style={t12}>Repolho roxo: rosa no ácido, roxo no neutro, verde na base.</text>
      <Historia y={498} texto="História: Boyle, 1664 · Lavoisier, 1770s · Davy, 1810 · Arrhenius, 1887 · Brønsted e Lowry, 1923" />
    </Moldura>
  )
}
