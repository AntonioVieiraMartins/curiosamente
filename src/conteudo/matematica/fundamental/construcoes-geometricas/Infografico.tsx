import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Construções com régua e compasso em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-construcoes-geometricas"
      titulo="Construções com régua e compasso em um olhar"
      desc="Com uma régua sem marcas e um compasso, constroem-se a mediatriz de um segmento, a bissetriz de um ângulo, o triângulo equilátero, ângulos de 60, 90, 45 e 30 graus, o hexágono regular, cujo lado é igual ao raio, e um triângulo dados os três lados. Três problemas clássicos são impossíveis: duplicar o cubo, trisseccionar um ângulo qualquer e quadrar o círculo."
      altura={560}
    >
      <text x={40} y={56} style={t12}>As ferramentas</text>
      <Caixa x={40} y={68} w={290} h={70} cor="azul" titulo="Régua sem marcas" sub="só liga dois pontos" />
      <Caixa x={350} y={68} w={290} h={70} cor="coral" titulo="Compasso" sub="só traça arcos e circunferências" />

      <text x={40} y={168} style={t12}>Mediatriz e bissetriz</text>
      <line x1={60} y1={260} x2={200} y2={260} stroke={cores.azul.stroke} strokeWidth={3} />
      <circle cx={60} cy={260} r={4} fill={cores.azul.stroke} />
      <circle cx={200} cy={260} r={4} fill={cores.azul.stroke} />
      <path d="M 130 205 A 90 90 0 0 0 130 215" fill="none" stroke={cores.coral.stroke} strokeWidth={2} />
      <line x1={130} y1={190} x2={130} y2={330} stroke={cores.verde.stroke} strokeWidth={2} strokeDasharray="5 3" />
      <text x={130} y={354} textAnchor="middle" style={t12}>Mediatriz: corta ao meio e a 90°</text>
      <line x1={390} y1={320} x2={600} y2={320} stroke={cores.azul.stroke} strokeWidth={3} />
      <line x1={390} y1={320} x2={560} y2={210} stroke={cores.azul.stroke} strokeWidth={3} />
      <line x1={390} y1={320} x2={600} y2={262} stroke={cores.verde.stroke} strokeWidth={2} strokeDasharray="5 3" />
      <text x={490} y={354} textAnchor="middle" style={t12}>Bissetriz: divide o ângulo ao meio</text>

      <text x={40} y={392} style={t12}>Hexágono: o lado é igual ao raio</text>
      <polygon points="120,440 150,440 165,466 150,492 120,492 105,466" fill={cores.verde.fill} stroke={cores.verde.stroke} strokeWidth={2} />
      <text x={200} y={452} style={t14}>6 triângulos equiláteros</text>
      <text x={200} y={474} style={t12}>Ângulo central 60° · lado = raio</text>
      <text x={200} y={494} style={t12}>Do 60° saem 30° e 15° (bissetrizes) e o 90° (mediatriz)</text>

      <rect x={420} y={420} width={220} height={78} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={432} y={444} style={t14}>Impossíveis</text>
      <text x={432} y={464} style={t12}>Duplicar o cubo · Trisseccionar</text>
      <text x={432} y={484} style={t12}>um ângulo qualquer · Quadrar o círculo</text>

      <Historia y={540} texto="História: Euclides, Livro I · Gauss constrói o 17-gono (1796) · impossibilidade provada no século XIX" />
    </Moldura>
  )
}
