import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Semelhança e Tales em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-semelhanca"
      titulo="Semelhança e Tales em um olhar"
      desc="Figuras semelhantes têm os mesmos ângulos e lados proporcionais, com razão k. O perímetro multiplica por k, a área por k ao quadrado e o volume por k ao cubo. Dois ângulos iguais bastam para triângulos serem semelhantes. O Teorema de Tales diz que retas paralelas cortam transversais em segmentos proporcionais. Uma pessoa de 1,8 metro com sombra de 2,4 metros mede uma árvore de sombra 8 metros: 6 metros."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Semelhantes: mesma forma, tamanhos diferentes</text>
      <polygon points="60,160 140,160 60,100" fill={cores.azul.fill} stroke={cores.azul.stroke} strokeWidth={2} />
      <polygon points="200,160 360,160 200,40" fill={cores.coral.fill} stroke={cores.coral.stroke} strokeWidth={2} />
      <text x={100} y={180} textAnchor="middle" style={t12}>original</text>
      <text x={280} y={180} textAnchor="middle" style={t12}>cópia, k = 2</text>
      <Caixa x={410} y={70} w={230} h={44} cor="verde" titulo="Lados × k" sub="" />
      <Caixa x={410} y={122} w={230} h={44} cor="amarelo" titulo="Área × k²" sub="" />
      <Caixa x={410} y={174} w={230} h={44} cor="coral" titulo="Volume × k³" sub="" />

      <text x={40} y={230} style={t12}>Teorema de Tales</text>
      <line x1={60} y1={250} x2={300} y2={250} stroke={cores.cinza.stroke} strokeWidth={2} />
      <line x1={60} y1={290} x2={300} y2={290} stroke={cores.cinza.stroke} strokeWidth={2} />
      <line x1={60} y1={350} x2={300} y2={350} stroke={cores.cinza.stroke} strokeWidth={2} />
      <line x1={100} y1={240} x2={100} y2={360} stroke={cores.azul.stroke} strokeWidth={3} />
      <line x1={180} y1={240} x2={240} y2={360} stroke={cores.coral.stroke} strokeWidth={3} />
      <text x={108} y={274} style={t12}>a</text>
      <text x={108} y={324} style={t12}>b</text>
      <text x={330} y={290} style={t14}>a/b = c/d</text>
      <text x={330} y={314} style={t12}>paralelas cortam transversais</text>
      <text x={330} y={334} style={t12}>em partes proporcionais</text>

      <text x={40} y={392} style={t12}>Medir pela sombra</text>
      <rect x={40} y={404} width={600} height={82} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={428} style={t12}>Pessoa: 1,8 m, sombra 2,4 m. Árvore: sombra 8 m.</text>
      <text x={52} y={450} style={t12}>H ÷ 8 = 1,8 ÷ 2,4, então H = 6 m.</text>
      <text x={52} y={474} style={t14}>Dois ângulos iguais (AA) bastam.</text>

      <text x={40} y={510} style={t12}>Mapa 1:50.000: 3 cm viram 1,5 km.</text>

      <Historia y={540} texto="História: Tales e a pirâmide · Euclides, Livro VI · Eratóstenes · triangulação, 1533" />
    </Moldura>
  )
}
