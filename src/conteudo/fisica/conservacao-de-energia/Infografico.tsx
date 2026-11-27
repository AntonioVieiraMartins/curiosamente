import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Conservação de energia em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-conservacao-de-energia"
      titulo="Conservação de energia em um olhar"
      desc="A energia total de um sistema isolado se conserva: não é criada nem destruída, só muda de forma. Sem atrito, a energia mecânica, soma da cinética e da potencial, é constante. Um corpo solto de altura h chega com velocidade raiz de dois g h. Com atrito, parte da energia vira calor, mas a soma total não muda."
      altura={480}
    >
      <text x={40} y={56} style={t12}>A grande regra</text>
      <rect x={40} y={68} width={600} height={80} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={94} style={t14}>A energia não some e não aparece: muda de forma</text>
      <text x={52} y={116} style={t12}>energia total antes = energia total depois</text>
      <text x={52} y={136} style={t12}>(em um sistema isolado)</text>

      <text x={40} y={178} style={t12}>Sem atrito</text>
      <rect x={40} y={190} width={290} height={100} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={214} style={t14}>Em = Ec + Ep = constante</text>
      <text x={52} y={236} style={t12}>alto: potencial · baixo: cinética</text>
      <text x={52} y={256} style={t12}>solto de h: v = √(2·g·h)</text>
      <text x={52} y={276} style={t12}>mola: ½·k·x² = m·g·h</text>
      <rect x={350} y={190} width={290} height={100} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={362} y={214} style={t14}>Com atrito</text>
      <text x={362} y={236} style={t12}>parte vira calor e som</text>
      <text x={362} y={256} style={t12}>Em diminui, mas</text>
      <text x={362} y={276} style={t12}>Em + calor = constante</text>

      <text x={40} y={322} style={t12}>Exemplos</text>
      <rect x={40} y={334} width={600} height={78} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={358} style={t14}>montanha-russa, pêndulo, bola quicando, mola</text>
      <text x={52} y={380} style={t12}>moto-perpétuo é impossível: as perdas sempre existem</text>
      <text x={52} y={400} style={t12}>cada rebote devolve só uma fração da energia (progressão geométrica)</text>

      <text x={40} y={440} style={t12}>Ideia de fundo: as leis da Física não mudam com o tempo (Noether)</text>

      <Historia y={466} texto="História: Mayer, Joule e Helmholtz, anos 1840 · Noether, 1918" />
    </Moldura>
  )
}
