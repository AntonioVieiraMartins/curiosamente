import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Gráficos e pesquisas em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-graficos-e-pesquisas"
      titulo="Gráficos e pesquisas em um olhar"
      desc="Uma pesquisa pergunta a uma amostra para conhecer a população. A amostra deve ser sorteada, para ser representativa. A margem de erro é cerca de 1 sobre a raiz de n: 400 pessoas dão 5 pontos. Linha serve para tempo, barras para comparar categorias, pizza para partes de um todo, histograma para distribuição e dispersão para relação entre duas variáveis. Eixo cortado e perguntas induzidas enganam."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Qual gráfico para quê?</text>
      <Caixa x={40} y={68} w={116} h={64} cor="azul" titulo="Linha" sub="tempo" />
      <Caixa x={164} y={68} w={116} h={64} cor="coral" titulo="Barras" sub="categorias" />
      <Caixa x={288} y={68} w={116} h={64} cor="verde" titulo="Pizza" sub="partes de um todo" />
      <Caixa x={412} y={68} w={116} h={64} cor="amarelo" titulo="Histograma" sub="faixas" />
      <Caixa x={536} y={68} w={104} h={64} cor="cinza" titulo="Dispersão" sub="duas variáveis" />

      <text x={40} y={164} style={t12}>População e amostra</text>
      <circle cx={140} cy={236} r={64} fill={cores.cinza.fill} stroke={cores.cinza.stroke} strokeWidth={2} />
      {[[110, 216], [150, 206], [130, 246], [170, 240], [112, 252]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={7} fill={cores.azul.stroke} />)}
      <text x={140} y={322} textAnchor="middle" style={t12}>amostra sorteada</text>
      <Caixa x={260} y={190} w={380} h={44} cor="verde" titulo="Sorteada: cada pessoa tem chance" />
      <Caixa x={260} y={244} w={380} h={44} cor="coral" titulo="Só quem está perto: enviesada" />

      <text x={40} y={356} style={t12}>Margem de erro ≈ 1 ÷ √n</text>
      <rect x={40} y={368} width={600} height={64} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={394} style={t12}>400 pessoas: ± 5 pontos.   2.500 pessoas: ± 2 pontos.</text>
      <text x={52} y={420} style={t14}>Para dividir o erro por 2, é preciso 4 vezes mais gente.</text>

      <text x={40} y={462} style={t12}>Cuidado: eixo cortado, pergunta induzida e amostra enviesada.</text>
      <rect x={40} y={474} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={496} style={t12}>Barras sempre começam em zero.</text>

      <Historia y={540} texto="História: Playfair, 1786 · Nightingale, 1858 · Pearson, histograma, 1891 · Literary Digest, 1936" />
    </Moldura>
  )
}
