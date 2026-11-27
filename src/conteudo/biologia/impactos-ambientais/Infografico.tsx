import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Impactos ambientais e sustentabilidade em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-impactos-ambientais"
      titulo="Impactos ambientais e sustentabilidade em um olhar"
      desc="As atividades humanas poluem o ar, a água e o solo e geram lixo. Desenvolvimento sustentável atende ao presente sem prejudicar o futuro, com pilares ambiental, social e econômico. Os 5 Rs são repensar, recusar, reduzir, reutilizar e reciclar. Energia limpa, saneamento, compostagem e coleta seletiva reduzem os impactos. O Protocolo de Montreal mostrou que a cooperação mundial funciona."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Principais impactos</text>
      <rect x={40} y={68} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={92} style={t14}>Ar</text>
      <text x={52} y={114} style={t12}>fumaça, chuva ácida,</text>
      <text x={52} y={134} style={t12}>gases de estufa</text>
      <rect x={245} y={68} width={190} height={84} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={257} y={92} style={t14}>Água</text>
      <text x={257} y={114} style={t12}>esgoto, lixo, adubo</text>
      <text x={257} y={134} style={t12}>em excesso (algas)</text>
      <rect x={450} y={68} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={462} y={92} style={t14}>Solo e mata</text>
      <text x={462} y={114} style={t12}>lixo, desmatamento,</text>
      <text x={462} y={134} style={t12}>erosão</text>

      <text x={40} y={182} style={t12}>Os 5 Rs (do que mais ajuda ao que menos ajuda)</text>
      <rect x={40} y={194} width={116} height={64} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={50} y={222} style={t14}>Repensar</text>
      <rect x={164} y={194} width={116} height={64} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={174} y={222} style={t14}>Recusar</text>
      <rect x={288} y={194} width={116} height={64} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={298} y={222} style={t14}>Reduzir</text>
      <rect x={412} y={194} width={116} height={64} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={422} y={222} style={t14}>Reutilizar</text>
      <rect x={536} y={194} width={104} height={64} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={546} y={222} style={t14}>Reciclar</text>
      <text x={40} y={280} style={t12}>Quanto antes na lista, menos lixo e menos energia gasta.</text>

      <text x={40} y={314} style={t12}>Sustentabilidade: três pilares</text>
      <rect x={40} y={326} width={190} height={64} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={354} style={t14}>Ambiental</text>
      <rect x={245} y={326} width={190} height={64} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={257} y={354} style={t14}>Social</text>
      <rect x={450} y={326} width={190} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={462} y={354} style={t14}>Econômico</text>

      <text x={40} y={420} style={t12}>Soluções</text>
      <rect x={40} y={432} width={600} height={42} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={458} style={t14}>Energia limpa, saneamento, compostagem, coleta seletiva</text>

      <Historia y={492} texto="História: Carson, 1962 · Brundtland, 1987 · Montreal, 1987 · Eco-92 · Lei do lixo, 2010 · ODS, 2015" />
    </Moldura>
  )
}
