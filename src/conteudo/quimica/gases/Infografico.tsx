import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Os gases em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-gases"
      titulo="Os gases em um olhar"
      desc="Um gás é feito de moléculas afastadas e em movimento. A pressão vem das batidas nas paredes, e a temperatura, sempre em kelvin, mede a agitação. Boyle: P vezes V constante. Charles: V sobre T constante. Gay-Lussac: P sobre T constante. Para qualquer quantidade, PV = nRT. Numa mistura, a pressão total é a soma das parciais."
      altura={532}
    >
      <text x={40} y={56} style={t12}>As três grandezas</text>
      <Caixa x={40} y={68} w={194} h={64} cor="coral" titulo="Pressão" sub="batidas nas paredes" />
      <Caixa x={242} y={68} w={194} h={64} cor="azul" titulo="Volume" sub="espaço ocupado" />
      <Caixa x={444} y={68} w={194} h={64} cor="amarelo" titulo="Temperatura" sub="em kelvin" />
      <text x={40} y={164} style={t12}>As três leis</text>
      <Caixa x={40} y={176} w={194} h={64} cor="azul" titulo="Boyle" sub="P₁V₁ = P₂V₂" />
      <Caixa x={242} y={176} w={194} h={64} cor="coral" titulo="Charles" sub="V₁/T₁ = V₂/T₂" />
      <Caixa x={444} y={176} w={194} h={64} cor="verde" titulo="Gay-Lussac" sub="P₁/T₁ = P₂/T₂" />
      <text x={40} y={272} style={t12}>Tudo junto</text>
      <Caixa x={40} y={284} w={194} h={64} cor="amarelo" titulo="PV = nRT" sub="R = 0,082" />
      <Caixa x={242} y={284} w={194} h={64} cor="verde" titulo="22,4 L" sub="1 mol a 1 atm e 273 K" />
      <Caixa x={444} y={284} w={194} h={64} cor="cinza" titulo="Dalton" sub="soma das parciais" />
      <text x={40} y={380} style={t12}>Para guardar</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>K = °C + 273. 1 atm = 760 mmHg.</text>
      <text x={52} y={444} style={t12}>Ar: 78% de N₂ e 21% de O₂. Massa molar média: cerca de 29 g/mol.</text>
      <Historia y={498} texto="História: Torricelli, 1643 · Boyle, 1662 · Charles, 1787 · Dalton, 1801 · Clapeyron, 1834" />
    </Moldura>
  )
}
