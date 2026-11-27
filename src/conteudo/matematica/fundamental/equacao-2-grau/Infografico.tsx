import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Equação do 2º grau em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-equacao-2-grau"
      titulo="Equação do 2º grau em um olhar"
      desc="Uma equação do segundo grau tem a forma a x ao quadrado mais b x mais c igual a zero. A fórmula de Bhaskara dá x igual a menos b mais ou menos a raiz de delta, dividido por 2a, com delta igual a b ao quadrado menos 4 a c. Delta positivo dá duas raízes, zero dá uma, e negativo dá nenhuma real. A soma das raízes é menos b sobre a, e o produto é c sobre a."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Quatro caminhos</text>
      <Caixa x={40} y={68} w={140} h={78} cor="azul" titulo="Raiz direta" sub="x² = k" />
      <Caixa x={195} y={68} w={140} h={78} cor="coral" titulo="Fatorar" sub="x(ax + b) = 0" />
      <Caixa x={350} y={68} w={140} h={78} cor="verde" titulo="Soma e produto" sub="x² − Sx + P" />
      <Caixa x={505} y={68} w={135} h={78} cor="amarelo" titulo="Bhaskara" sub="serve sempre" />

      <text x={40} y={176} style={t12}>A fórmula</text>
      <rect x={40} y={188} width={600} height={74} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={214} style={t14}>Δ = b² − 4ac</text>
      <text x={52} y={242} style={t14}>x = (−b ± √Δ) ÷ 2a</text>
      <text x={360} y={214} style={t12}>Δ positivo: 2 raízes</text>
      <text x={360} y={234} style={t12}>Δ = 0: 1 raiz</text>
      <text x={360} y={254} style={t12}>Δ negativo: nenhuma real</text>

      <text x={40} y={296} style={t12}>Exemplo: x² − 5x + 6 = 0</text>
      <rect x={40} y={308} width={600} height={82} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={332} style={t12}>Δ = 25 − 24 = 1, então √Δ = 1.</text>
      <text x={52} y={354} style={t12}>x = (5 ± 1) ÷ 2: x = 3 ou x = 2.</text>
      <text x={52} y={378} style={t14}>Soma = 5 e produto = 6. Confere!</text>

      <text x={40} y={422} style={t12}>Em problemas, descarte a raiz que não faz sentido (medida negativa).</text>
      <rect x={40} y={434} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={456} style={t12}>Terreno de lados x e x + 3 com 40 m²: x = 5 m.</text>

      <Historia y={540} texto="História: Babilônia · al-Khwarizmi, cerca de 820 · Brahmagupta, 628 · Bhaskara II · Viète" />
    </Moldura>
  )
}
