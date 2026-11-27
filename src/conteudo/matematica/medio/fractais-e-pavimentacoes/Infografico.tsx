import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Fractais e pavimentações em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-fractais"
      titulo="Fractais e pavimentações em um olhar"
      desc="Fractais são figuras autossemelhantes feitas repetindo uma regra. No triângulo de Sierpinski há 3 elevado a n triângulos e a área vai a zero. O floco de Koch tem perímetro que cresce quatro terços a cada nível e área finita. A dimensão é log N sobre log s. O conjunto de Mandelbrot vem de z ao quadrado mais c. Pavimentações cobrem o plano sem falhas: só triângulo, quadrado e hexágono regulares servem sozinhos, porque 360 dividido pelo ângulo interno deve ser inteiro."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Fractais</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Autossemelhança: o zoom mostra o todo de novo</text>
      <text x={52} y={114} style={t12}>regra simples repetida · dimensão D = log N ÷ log s</text>

      <text x={40} y={160} style={t12}>Três exemplos</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Sierpinski</text>
      <text x={52} y={218} style={t12}>3ⁿ triângulos</text>
      <text x={52} y={238} style={t12}>área (3/4)ⁿ → 0</text>
      <text x={52} y={258} style={t12}>D ≈ 1,585</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Floco de Koch</text>
      <text x={257} y={218} style={t12}>perímetro × 4/3 por nível</text>
      <text x={257} y={238} style={t12}>área até 8/5, finita</text>
      <text x={257} y={258} style={t12}>D ≈ 1,262</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Mandelbrot</text>
      <text x={462} y={218} style={t12}>z → z² + c, de z = 0</text>
      <text x={462} y={238} style={t12}>dentro: z não passa de 2</text>
      <text x={462} y={258} style={t12}>fronteira infinita</text>

      <text x={40} y={320} style={t12}>Pavimentações</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Regulares: só 3</text>
      <text x={52} y={378} style={t12}>triângulo, quadrado, hexágono</text>
      <text x={52} y={398} style={t12}>360° ÷ ângulo interno inteiro</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Mais além</text>
      <text x={362} y={378} style={t12}>semirregulares: 8 (ex.: 4.8.8)</text>
      <text x={362} y={398} style={t12}>aperiódicas: Penrose, o "chapéu"</text>

      <Historia y={470} texto="História: Koch, 1904 · Sierpinski, 1915 · Mandelbrot, 1975 · Penrose, 1974" />
    </Moldura>
  )
}
