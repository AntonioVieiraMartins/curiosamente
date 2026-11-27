import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Polinômios em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-polinomios"
      titulo="Polinômios em um olhar"
      desc="Um polinômio é uma soma de potências de x com coeficientes. O grau é o maior expoente. Raiz é o valor que zera o polinômio. O teorema do resto diz que o resto da divisão por x menos a é p de a. Com as raízes, escreve-se a forma fatorada. As relações de Girard ligam raízes e coeficientes."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>p(x) = aₙxⁿ + … + a₁x + a₀</text>
      <text x={52} y={114} style={t12}>grau = maior expoente · raiz: p(a) = 0 · gráfico cruza o eixo</text>

      <text x={40} y={160} style={t12}>Contas</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Soma e produto</text>
      <text x={52} y={218} style={t12}>junte termos parecidos</text>
      <text x={52} y={238} style={t12}>grau do produto: soma dos graus</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Divisão</text>
      <text x={257} y={218} style={t12}>D = d·q + r</text>
      <text x={257} y={238} style={t12}>Briot-Ruffini: por x − a</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Teorema do resto</text>
      <text x={462} y={218} style={t12}>resto de ÷ (x − a) = p(a)</text>
      <text x={462} y={238} style={t12}>resto 0: a é raiz</text>

      <text x={40} y={320} style={t12}>Raízes e coeficientes</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Forma fatorada</text>
      <text x={52} y={378} style={t12}>a·(x − r₁)(x − r₂)…</text>
      <text x={52} y={398} style={t12}>grau n: n raízes complexas</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Girard (grau 2)</text>
      <text x={362} y={378} style={t12}>soma = −b ÷ a</text>
      <text x={362} y={398} style={t12}>produto = c ÷ a</text>

      <Historia y={470} texto="História: Cardano, 1545 · Descartes, 1637 · Gauss, 1799 · Ruffini, 1799 e 1809 · Abel, 1824" />
    </Moldura>
  )
}
