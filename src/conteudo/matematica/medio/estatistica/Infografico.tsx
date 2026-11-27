import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Estatística em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-estatistica"
      titulo="Estatística em um olhar"
      desc="Estatística usa uma amostra para conhecer a população. Média, mediana e moda resumem os dados; a média é puxada por extremos. Gráficos podem enganar com o eixo cortado. Uma boa amostra é aleatória. A margem de erro de uma pesquisa é cerca de um sobre a raiz do tamanho da amostra."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Amostra → conclusão sobre a população</text>
      <text x={52} y={114} style={t12}>se a amostra for aleatória e bem escolhida</text>

      <text x={40} y={160} style={t12}>Resumir os dados</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Média</text>
      <text x={52} y={218} style={t12}>soma ÷ quantidade</text>
      <text x={52} y={238} style={t12}>puxada por extremos</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Mediana</text>
      <text x={257} y={218} style={t12}>valor do meio (ordenado)</text>
      <text x={257} y={238} style={t12}>resiste a extremos</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Moda</text>
      <text x={462} y={218} style={t12}>o que mais se repete</text>
      <text x={462} y={238} style={t12}>serve para categorias</text>

      <text x={40} y={320} style={t12}>Cuidados</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Gráficos que enganam</text>
      <text x={52} y={378} style={t12}>eixo cortado exagera a diferença</text>
      <text x={52} y={398} style={t12}>comece as barras do zero</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Margem de erro</text>
      <text x={362} y={378} style={t12}>≈ 1 ÷ √n (95% de confiança)</text>
      <text x={362} y={398} style={t12}>1.000 pessoas: cerca de ±3</text>

      <Historia y={470} texto="História: Graunt, 1662 · Playfair, 1786 · Nightingale, 1850s · Gallup, 1936" />
    </Moldura>
  )
}
