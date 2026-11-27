import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Números complexos em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-complexos"
      titulo="Números complexos em um olhar"
      desc="O número i é definido por i ao quadrado igual a menos um. Um complexo é a mais b i, um ponto no plano. O módulo é a raiz de a ao quadrado mais b ao quadrado. Na forma polar, multiplicar é multiplicar os módulos e somar os ângulos. As raízes enésimas da unidade formam um polígono regular."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>i² = −1 · z = a + bi é um ponto (a, b) do plano</text>
      <text x={52} y={114} style={t12}>eixo horizontal: parte real · eixo vertical: parte imaginária</text>

      <text x={40} y={160} style={t12}>Contas</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Soma e produto</text>
      <text x={52} y={218} style={t12}>soma: parte a parte</text>
      <text x={52} y={238} style={t12}>produto: distribui, i² = −1</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Conjugado e módulo</text>
      <text x={257} y={218} style={t12}>conj(a + bi) = a − bi</text>
      <text x={257} y={238} style={t12}>|z| = √(a² + b²)</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Potências de i</text>
      <text x={462} y={218} style={t12}>ciclo de 4: i, −1, −i, 1</text>
      <text x={462} y={238} style={t12}>use o resto da divisão por 4</text>

      <text x={40} y={320} style={t12}>Forma polar</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>z = r(cos θ + i sen θ)</text>
      <text x={52} y={378} style={t12}>produto: módulos × e ângulos +</text>
      <text x={52} y={398} style={t12}>multiplicar é esticar e girar</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Raízes da unidade</text>
      <text x={362} y={378} style={t12}>n raízes de zⁿ = 1</text>
      <text x={362} y={398} style={t12}>polígono regular de n lados</text>

      <Historia y={470} texto="História: Cardano, 1545 · Bombelli, 1572 · Euler, 1748 · Gauss, 1799 e 1831" />
    </Moldura>
  )
}
