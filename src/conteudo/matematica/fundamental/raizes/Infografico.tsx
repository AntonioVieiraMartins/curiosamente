import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Raízes em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-raizes"
      titulo="Raízes em um olhar"
      desc="A raiz quadrada de n é o número positivo que multiplicado por ele mesmo dá n, ou o lado de um quadrado de área n. Quadrados perfeitos têm raiz inteira. A raiz de um produto é o produto das raízes, e a raiz de um quociente é o quociente das raízes, mas a raiz de uma soma não é a soma das raízes. Para simplificar, tira-se o maior quadrado perfeito, como em raiz de 72 igual a 6 raiz de 2. A raiz cúbica é o lado de um cubo de dado volume. A raiz de 2 é irracional, perto de 1,414."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Raiz é o caminho de volta da potência</text>
      <Caixa x={40} y={68} w={190} h={64} cor="azul" titulo="√49 = 7" sub="porque 7² = 49" />
      <Caixa x={245} y={68} w={190} h={64} cor="verde" titulo="∛27 = 3" sub="porque 3³ = 27" />
      <Caixa x={450} y={68} w={190} h={64} cor="amarelo" titulo="√2 ≈ 1,414" sub="irracional, não termina" />

      <text x={40} y={162} style={t12}>Quadrados perfeitos</text>
      <text x={40} y={184} style={t14}>1 · 4 · 9 · 16 · 25 · 36 · 49 · 64 · 81 · 100 · 121 · 144</text>

      <text x={40} y={218} style={t12}>Regras (para números positivos)</text>
      <Caixa x={40} y={230} w={290} h={70} cor="verde" titulo="Produto: √(a · b) = √a · √b" sub="√36 = √4 · √9 = 6" />
      <Caixa x={350} y={230} w={290} h={70} cor="verde" titulo="Quociente: √(a / b) = √a / √b" sub="√(9/16) = 3/4" />

      <rect x={40} y={318} width={600} height={70} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={342} style={t14}>Pegadinha: √(a + b) NÃO é √a + √b</text>
      <text x={52} y={364} style={t12}>√(9 + 16) = √25 = 5, mas √9 + √16 = 3 + 4 = 7</text>

      <text x={40} y={418} style={t12}>Simplificar: tirar o maior quadrado perfeito</text>
      <rect x={40} y={430} width={600} height={50} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={460} style={t14}>√72 = √(36 · 2) = √36 · √2 = 6√2</text>

      <text x={40} y={508} style={t12}>Estimar: √20 fica entre √16 = 4 e √25 = 5, perto de 4,5</text>
      <Historia y={542} texto="História: tábula YBC 7289 (babilônios) · método de Heron · Rudolff cria o √ (1525) · Descartes põe a barra" />
    </Moldura>
  )
}
