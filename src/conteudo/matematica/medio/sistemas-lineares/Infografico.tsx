import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Sistemas lineares em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-sistemas-lineares"
      titulo="Sistemas lineares em um olhar"
      desc="Um sistema linear tem várias equações com as mesmas incógnitas. Pode ter uma solução, infinitas ou nenhuma. O escalonamento transforma a matriz ampliada em escada, para resolver de baixo para cima. A regra de Cramer usa determinantes: x é Dx sobre D. Linha zero igual a número diferente de zero indica sistema impossível."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Várias pistas ao mesmo tempo, mesmas incógnitas</text>
      <text x={52} y={114} style={t12}>solução = valores que satisfazem todas as equações</text>

      <text x={40} y={160} style={t12}>Quantas soluções?</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>SPD</text>
      <text x={52} y={218} style={t12}>uma solução</text>
      <text x={52} y={238} style={t12}>retas se cruzam</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>SPI</text>
      <text x={257} y={218} style={t12}>infinitas soluções</text>
      <text x={257} y={238} style={t12}>retas coincidem</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>SI</text>
      <text x={462} y={218} style={t12}>nenhuma solução</text>
      <text x={462} y={238} style={t12}>retas paralelas</text>

      <text x={40} y={320} style={t12}>Como resolver</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Escalonamento (Gauss)</text>
      <text x={52} y={378} style={t12}>zere abaixo da diagonal</text>
      <text x={52} y={398} style={t12}>resolva de baixo para cima</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Regra de Cramer</text>
      <text x={362} y={378} style={t12}>x = Dx ÷ D, y = Dy ÷ D</text>
      <text x={362} y={398} style={t12}>só se D ≠ 0</text>

      <Historia y={470} texto="História: Nove capítulos (China) · Cramer, 1750 · Gauss, séc. 19 · Jordan, 1888" />
    </Moldura>
  )
}
