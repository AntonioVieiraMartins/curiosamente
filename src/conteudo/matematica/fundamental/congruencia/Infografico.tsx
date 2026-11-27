import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Congruência de triângulos em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-congruencia"
      titulo="Congruência de triângulos em um olhar"
      desc="Dois triângulos são congruentes quando têm a mesma forma e o mesmo tamanho. Os casos que garantem isso são LLL, três lados; LAL, dois lados e o ângulo entre eles; ALA, dois ângulos e o lado entre eles; LAAo; e, nos triângulos retângulos, hipotenusa e cateto. Os casos que não garantem são AAA, que dá triângulos semelhantes, e LLA, o caso ambíguo. Aplicações: ângulos da base do triângulo isósceles, mediatriz, lados opostos do paralelogramo e a medida da largura de um rio."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Os casos que garantem</text>
      <Caixa x={40} y={68} w={145} h={78} cor="azul" titulo="LLL" sub="3 lados iguais" />
      <Caixa x={195} y={68} w={145} h={78} cor="coral" titulo="LAL" sub="2 lados e o ângulo entre" />
      <Caixa x={350} y={68} w={145} h={78} cor="verde" titulo="ALA" sub="2 ângulos e o lado entre" />
      <Caixa x={505} y={68} w={135} h={78} cor="amarelo" titulo="Retângulo" sub="hipotenusa + cateto" />

      <text x={40} y={176} style={t12}>Dois triângulos, mesma forma e tamanho</text>
      <polygon points="40,290 150,290 90,205" fill={cores.azul.fill} stroke={cores.azul.stroke} strokeWidth={2} />
      <polygon points="190,290 300,290 240,205" fill={cores.azul.fill} stroke={cores.azul.stroke} strokeWidth={2} />
      <text x={170} y={252} textAnchor="middle" style={t14}>≡</text>
      <text x={340} y={224} style={t14}>Elementos correspondentes</text>
      <text x={340} y={246} style={t12}>têm lados e ângulos iguais.</text>
      <text x={340} y={266} style={t12}>Gire, deslize ou espelhe: encaixa.</text>

      <text x={40} y={334} style={t12}>O que NÃO garante</text>
      <Caixa x={40} y={346} w={290} h={70} cor="cinza" titulo="AAA: três ângulos" sub="só semelhança, tamanhos diferem" />
      <Caixa x={350} y={346} w={290} h={70} cor="cinza" titulo="LLA: ângulo fora do meio" sub="pode haver dois triângulos" />

      <text x={40} y={446} style={t12}>Para que serve</text>
      <rect x={40} y={458} width={600} height={50} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={480} style={t12}>Base do triângulo isósceles · mediatriz · paralelogramo · largura de rio</text>
      <text x={52} y={500} style={t12}>E o triângulo é rígido: por isso pontes e telhados usam treliças.</text>

      <Historia y={540} texto="História: Tales de Mileto · Euclides, Livro I (proposições 4, 8 e 26) · triangulação para medir terras" />
    </Moldura>
  )
}
