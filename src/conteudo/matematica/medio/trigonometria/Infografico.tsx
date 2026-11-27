import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Trigonometria em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-trigonometria"
      titulo="Trigonometria em um olhar"
      desc="Num triângulo retângulo, seno é cateto oposto sobre hipotenusa, cosseno é cateto adjacente sobre hipotenusa e tangente é oposto sobre adjacente. Elas só dependem do ângulo. Os ângulos de 30, 45 e 60 graus têm valores exatos. Vale sen ao quadrado mais cos ao quadrado igual a 1. Para triângulos quaisquer, a lei dos senos e a lei dos cossenos. Aplicações: alturas, rampas, distâncias."
      altura={500}
    >
      <text x={40} y={56} style={t12}>As três razões</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>sen = oposto ÷ hipotenusa · cos = adjacente ÷ hipotenusa</text>
      <text x={52} y={114} style={t12}>tan = oposto ÷ adjacente = sen ÷ cos · sen² + cos² = 1</text>

      <text x={40} y={160} style={t12}>Valores para decorar</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>30°</text>
      <text x={52} y={218} style={t12}>sen 1/2</text>
      <text x={52} y={238} style={t12}>cos √3/2</text>
      <text x={52} y={258} style={t12}>tan √3/3</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>45°</text>
      <text x={257} y={218} style={t12}>sen √2/2</text>
      <text x={257} y={238} style={t12}>cos √2/2</text>
      <text x={257} y={258} style={t12}>tan 1</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>60°</text>
      <text x={462} y={218} style={t12}>sen √3/2</text>
      <text x={462} y={238} style={t12}>cos 1/2</text>
      <text x={462} y={258} style={t12}>tan √3</text>

      <text x={40} y={320} style={t12}>Para qualquer triângulo</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Lei dos senos</text>
      <text x={52} y={378} style={t12}>a ÷ sen A = b ÷ sen B = c ÷ sen C</text>
      <text x={52} y={398} style={t12}>lado e ângulo oposto conhecidos</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={362} y={356} style={t14}>Lei dos cossenos</text>
      <text x={362} y={378} style={t12}>c² = a² + b² − 2ab·cos γ</text>
      <text x={362} y={398} style={t12}>em 90° vira Pitágoras</text>

      <Historia y={470} texto="História: Hiparco, século 2 a.C. (tabela de cordas) · Eratóstenes mede a Terra, c. 240 a.C." />
    </Moldura>
  )
}
