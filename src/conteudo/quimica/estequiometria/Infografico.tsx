import { Caixa, Historia, Moldura, cores, t12 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Estequiometria em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-estequiometria"
      titulo="Estequiometria em um olhar"
      desc="A equação balanceada é uma receita: os coeficientes dão a proporção em mol. Para fazer contas com a balança, converte-se gramas em mol, usa-se a proporção e converte-se de volta. Um mol de gás ocupa 22,4 litros nas condições normais. O reagente que acaba primeiro é o limitante. Pureza e rendimento diminuem o produto real."
      altura={532}
    >
      <text x={40} y={56} style={t12}>O caminho</text>
      <Caixa x={40} y={68} w={144} h={64} cor="amarelo" titulo="Gramas" sub="balança" />
      <Caixa x={192} y={68} w={144} h={64} cor="azul" titulo="Mol" sub="÷ massa molar" />
      <Caixa x={344} y={68} w={144} h={64} cor="verde" titulo="Proporção" sub="coeficientes" />
      <Caixa x={496} y={68} w={144} h={64} cor="coral" titulo="Produto" sub="mol → g ou L" />
      <text x={40} y={164} style={t12}>Gases</text>
      <Caixa x={40} y={176} w={296} h={64} cor="azul" titulo="22,4 L/mol" sub="0 °C e 1 atm" />
      <Caixa x={344} y={176} w={296} h={64} cor="verde" titulo="24,5 L/mol" sub="25 °C e 1 atm" />
      <text x={40} y={272} style={t12}>No mundo real</text>
      <Caixa x={40} y={284} w={194} h={64} cor="coral" titulo="Limitante" sub="acaba primeiro" />
      <Caixa x={242} y={284} w={194} h={64} cor="amarelo" titulo="Pureza" sub="quanto reage" />
      <Caixa x={444} y={284} w={194} h={64} cor="verde" titulo="Rendimento" sub="quanto se obtém" />
      <text x={40} y={380} style={t12}>Exemplo</text>
      <rect x={40} y={392} width={600} height={68} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={420} style={t12}>CH₄ + 2 O₂ → CO₂ + 2 H₂O: 16 g de metano (1 mol) formam 44 g de CO₂ e 36 g de água.</text>
      <text x={52} y={444} style={t12}>Limitante: divida os mols pelo coeficiente; o menor resultado manda.</text>
      <Historia y={498} texto="História: Lavoisier, 1789 · Richter, 1792 · Gay-Lussac, 1808 · Avogadro, 1811" />
    </Moldura>
  )
}
