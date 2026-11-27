import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Volume em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-volume"
      titulo="Volume em um olhar"
      desc="Volume é o espaço que um sólido ocupa. Para blocos e prismas, é a área da base vezes a altura. Para o cilindro, pi vezes raio ao quadrado vezes altura. Um decímetro cúbico é um litro, e um metro cúbico são mil litros. Exemplo: uma caixa de 2 por 1,5 por 1 metro tem 3 metros cúbicos, ou 3 mil litros."
      altura={560}
    >
      <text x={40} y={56} style={t12}>As fórmulas</text>
      <Caixa x={40} y={68} w={190} h={78} cor="azul" titulo="Bloco" sub="c × l × a" />
      <Caixa x={245} y={68} w={190} h={78} cor="coral" titulo="Prisma" sub="área da base × altura" />
      <Caixa x={450} y={68} w={190} h={78} cor="verde" titulo="Cilindro" sub="π · r² · h" />

      <text x={40} y={176} style={t12}>Do cubinho ao litro</text>
      <rect x={60} y={196} width={50} height={50} fill={cores.azul.fill} stroke={cores.azul.stroke} strokeWidth={2} />
      <text x={85} y={272} textAnchor="middle" style={t12}>1 dm³</text>
      <text x={150} y={226} style={t14}>=</text>
      <rect x={180} y={196} width={50} height={50} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} strokeWidth={2} />
      <text x={205} y={272} textAnchor="middle" style={t12}>1 litro</text>
      <text x={270} y={226} style={t14}>=</text>
      <rect x={300} y={196} width={50} height={50} fill={cores.verde.fill} stroke={cores.verde.stroke} strokeWidth={2} />
      <text x={325} y={272} textAnchor="middle" style={t12}>1.000 cm³</text>
      <text x={400} y={226} style={t14}>1 m³ = 1.000 L</text>

      <text x={40} y={314} style={t12}>Exemplo: caixa d’água de 2 m × 1,5 m × 1 m</text>
      <rect x={40} y={326} width={600} height={82} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={350} style={t12}>Volume = 2 · 1,5 · 1 = 3 m³.</text>
      <text x={52} y={372} style={t12}>Como 1 m³ = 1.000 litros, são 3.000 litros.</text>
      <text x={52} y={396} style={t14}>Com 50 L por minuto, enche em 60 minutos.</text>

      <text x={40} y={444} style={t12}>Cuidado: dobrar a aresta do cubo multiplica o volume por 8.</text>
      <rect x={40} y={456} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={478} style={t12}>Área cresce com o quadrado; volume cresce com o cubo.</text>

      <Historia y={540} texto="História: Papiro de Moscou (Egito) · Arquimedes e a esfera · Cavalieri, 1635 · sistema métrico" />
    </Moldura>
  )
}
