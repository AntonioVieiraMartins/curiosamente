import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Padrões e sequências em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-padroes-e-sequencias"
      titulo="Padrões e sequências em um olhar"
      desc="Uma sequência é uma lista em ordem. Na aritmética se soma sempre o mesmo número, e o termo geral é a n igual a a 1 mais n menos 1 vezes r. Na geométrica se multiplica sempre pelo mesmo número, e o termo geral é a n igual a a 1 vezes q elevado a n menos 1. Palitos formando quadrados seguem 3n mais 1. A soma de 1 a n é n vezes n mais 1 sobre 2. Fibonacci soma os dois termos anteriores. Cuidado: três termos nem sempre bastam, porque o círculo cortado por cordas dá 1, 2, 4, 8, 16 e depois 31."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Dois jeitos de crescer</text>
      <Caixa x={40} y={68} w={290} h={78} cor="azul" titulo="Soma sempre o mesmo" sub="3, 7, 11, 15…  aₙ = a₁ + (n − 1)·r" />
      <Caixa x={350} y={68} w={290} h={78} cor="coral" titulo="Multiplica sempre" sub="2, 6, 18, 54…  aₙ = a₁ · qⁿ⁻¹" />

      <text x={40} y={176} style={t12}>Palitos e quadrados: 3n + 1</text>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={40 + i * 44} y={190} width={44} height={44} fill="none" stroke={cores.coral.stroke} strokeWidth={3} />
      ))}
      <text x={240} y={206} style={t14}>4, 7, 10, 13…</text>
      <text x={240} y={228} style={t12}>10 quadrados = 3 · 10 + 1 = 31 palitos</text>

      <text x={40} y={268} style={t12}>Somas e Fibonacci</text>
      <Caixa x={40} y={280} w={190} h={78} cor="verde" titulo="Gauss" sub="1 + … + n = n(n + 1)/2" />
      <Caixa x={245} y={280} w={190} h={78} cor="amarelo" titulo="Fibonacci" sub="1, 1, 2, 3, 5, 8, 13…" />
      <Caixa x={450} y={280} w={190} h={78} cor="azul" titulo="Quadrados" sub="1, 4, 9, 16, 25… = n²" />

      <text x={40} y={392} style={t12}>Cuidado: o padrão que engana</text>
      <rect x={40} y={404} width={600} height={90} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={430} style={t12}>Círculo cortado por cordas entre n pontos:</text>
      <text x={52} y={454} style={t14}>1, 2, 4, 8, 16 … e o próximo é 31, não 32.</text>
      <text x={52} y={478} style={t12}>Três ou quatro termos não provam nada: procure a regra.</text>

      <Historia y={540} texto="História: pitagóricos (números figurados) · Fibonacci, 1202 · a lenda de Gauss e a soma de 1 a 100" />
    </Moldura>
  )
}
