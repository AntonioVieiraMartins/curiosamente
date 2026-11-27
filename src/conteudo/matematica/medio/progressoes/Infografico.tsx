import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Progressões em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-progressoes"
      titulo="Progressões em um olhar"
      desc="Na progressão aritmética, cada termo é o anterior mais a razão r: o termo geral é a1 mais n menos 1 vezes r, e a soma é n vezes a1 mais an, dividido por 2. Na progressão geométrica, cada termo é o anterior vezes a razão q: o termo geral é a1 vezes q elevado a n menos 1. A soma finita é a1 vezes q elevado a n menos 1, dividido por q menos 1. Se q está entre menos 1 e 1, a soma infinita é a1 dividido por 1 menos q."
      altura={500}
    >
      <text x={40} y={56} style={t12}>PA: soma sempre o mesmo</text>
      <rect x={40} y={68} width={290} height={118} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>3, 7, 11, 15, ...  (r = 4)</text>
      <text x={52} y={114} style={t12}>aₙ = a₁ + (n − 1)·r</text>
      <text x={52} y={134} style={t12}>Sₙ = n·(a₁ + aₙ) ÷ 2</text>
      <text x={52} y={154} style={t12}>meio = média dos vizinhos</text>
      <text x={52} y={174} style={t12}>gráfico: pontos em linha reta</text>
      <rect x={350} y={68} width={290} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={92} style={t14}>PG: multiplica sempre pelo mesmo</text>
      <text x={362} y={114} style={t12}>2, 6, 18, 54, ...  (q = 3)</text>
      <text x={362} y={134} style={t12}>aₙ = a₁·qⁿ⁻¹</text>
      <text x={362} y={154} style={t12}>Sₙ = a₁·(qⁿ − 1) ÷ (q − 1)</text>
      <text x={362} y={174} style={t12}>gráfico: pontos numa exponencial</text>

      <text x={40} y={216} style={t12}>Soma sem fim</text>
      <rect x={40} y={228} width={290} height={84} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={252} style={t14}>Só se −1 &lt; q &lt; 1</text>
      <text x={52} y={274} style={t12}>S = a₁ ÷ (1 − q)</text>
      <text x={52} y={294} style={t12}>8 + 4 + 2 + ... = 16</text>
      <rect x={350} y={228} width={290} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={362} y={252} style={t14}>Razão e comportamento</text>
      <text x={362} y={274} style={t12}>PA: r &gt; 0 sobe, r &lt; 0 desce</text>
      <text x={362} y={294} style={t12}>PG: q &gt; 1 explode, q &lt; 0 alterna</text>

      <text x={40} y={342} style={t12}>Na vida real</text>
      <rect x={40} y={354} width={600} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={378} style={t14}>PA: salário com aumento fixo, prestações fixas, degraus</text>
      <text x={52} y={400} style={t12}>PG: juros compostos, populações, dobrar o papel, xadrez e arroz</text>
      <text x={52} y={420} style={t12}>dízima periódica: 0,666... = 2/3 (soma de uma PG)</text>

      <Historia y={470} texto="História: papiro de Rhind, c. 1650 a.C. (PA) · lenda de Gauss, fim do séc. 18 · lenda do xadrez, Idade Média" />
    </Moldura>
  )
}
