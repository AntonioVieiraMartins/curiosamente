import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Funções modulares em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-funcoes-modulares"
      titulo="Funções modulares em um olhar"
      desc="O módulo de x é a distância dele até o zero, por isso nunca é negativo. O módulo de x menos a é a distância entre x e a. Equação: o módulo de A igual a b dá A igual a b ou A igual a menos b. Inequação: o módulo de x menor que b fica entre menos b e b; maior que b fica nas duas pontas. O gráfico de y igual ao módulo de x é um V com a ponta na origem."
      altura={500}
    >
      <text x={40} y={56} style={t12}>A ideia</text>
      <rect x={40} y={68} width={290} height={84} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>|x| = distância até o zero</text>
      <text x={52} y={114} style={t12}>|−5| = 5 e |5| = 5</text>
      <text x={52} y={134} style={t12}>nunca é negativo</text>
      <rect x={350} y={68} width={290} height={84} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={92} style={t14}>|x − a| = distância de x a a</text>
      <text x={362} y={114} style={t12}>|x − a| = |a − x|</text>
      <text x={362} y={134} style={t12}>√(x²) = |x|</text>

      <text x={40} y={182} style={t12}>Equações e inequações</text>
      <rect x={40} y={194} width={190} height={96} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={218} style={t14}>|A| = b  (b ≥ 0)</text>
      <text x={52} y={240} style={t12}>A = b  ou  A = −b</text>
      <text x={52} y={260} style={t12}>b negativo: sem solução</text>
      <rect x={245} y={194} width={190} height={96} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={218} style={t14}>|x − a| menor que b</text>
      <text x={257} y={240} style={t12}>perto: a − b &lt; x &lt; a + b</text>
      <text x={257} y={260} style={t12}>um intervalo no miolo</text>
      <rect x={450} y={194} width={190} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={218} style={t14}>|x − a| maior que b</text>
      <text x={462} y={240} style={t12}>longe: x &lt; a − b</text>
      <text x={462} y={260} style={t12}>ou x &gt; a + b</text>

      <text x={40} y={320} style={t12}>O gráfico</text>
      <rect x={40} y={332} width={600} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={356} style={t14}>y = k·|x − a| + c  é um V com a ponta em (a; c)</text>
      <text x={52} y={378} style={t12}>k positivo: V de pé · k negativo: V de cabeça para baixo</text>
      <text x={52} y={398} style={t12}>|f(x)|: a parte de f abaixo do eixo x é rebatida para cima</text>
      <text x={52} y={418} style={t12}>uso real: tolerância de peças, erro de medida, distâncias</text>

      <Historia y={470} texto="História: Argand, 1806 (módulo) · Weierstrass, 1841 (barras |x|)" />
    </Moldura>
  )
}
