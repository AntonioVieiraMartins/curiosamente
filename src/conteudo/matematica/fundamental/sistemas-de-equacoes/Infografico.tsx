import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Sistemas de equações em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-sistemas-de-equacoes"
      titulo="Sistemas de equações em um olhar"
      desc="Um sistema tem duas equações com duas incógnitas, e a solução é o par que satisfaz as duas. Há três jeitos de resolver: substituição, adição e gráfico. Duas retas podem se cruzar em um ponto, uma solução; ser paralelas, nenhuma solução; ou ser a mesma, infinitas soluções. Exemplo: x mais y igual a 10 e x menos y igual a 2 dá x igual a 6 e y igual a 4. Sempre confira nas duas equações."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Os três métodos</text>
      <Caixa x={40} y={68} w={190} h={78} cor="azul" titulo="Substituição" sub="isole uma letra e troque" />
      <Caixa x={245} y={68} w={190} h={78} cor="coral" titulo="Adição" sub="some para uma letra sumir" />
      <Caixa x={450} y={68} w={190} h={78} cor="verde" titulo="Gráfico" sub="onde as retas se cruzam" />

      <text x={40} y={176} style={t12}>Quantas soluções?</text>
      <line x1={50} y1={290} x2={190} y2={210} stroke={cores.coral.stroke} strokeWidth={3} />
      <line x1={50} y1={220} x2={190} y2={290} stroke={cores.azul.stroke} strokeWidth={3} />
      <circle cx={120} cy={250} r={5} fill={cores.verde.stroke} />
      <text x={120} y={314} textAnchor="middle" style={t12}>Cruzam: 1 solução</text>
      <line x1={250} y1={290} x2={390} y2={220} stroke={cores.coral.stroke} strokeWidth={3} />
      <line x1={250} y1={262} x2={390} y2={192} stroke={cores.azul.stroke} strokeWidth={3} />
      <text x={320} y={314} textAnchor="middle" style={t12}>Paralelas: nenhuma</text>
      <line x1={450} y1={290} x2={590} y2={210} stroke={cores.coral.stroke} strokeWidth={5} />
      <line x1={450} y1={290} x2={590} y2={210} stroke={cores.azul.stroke} strokeWidth={2} />
      <text x={520} y={314} textAnchor="middle" style={t12}>Mesma reta: infinitas</text>

      <text x={40} y={350} style={t12}>Exemplo: x + y = 10 e x − y = 2</text>
      <rect x={40} y={362} width={600} height={82} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={386} style={t12}>Somando: 2x = 12, então x = 6.</text>
      <text x={52} y={408} style={t12}>Volte: y = 10 − 6 = 4.</text>
      <text x={52} y={430} style={t14}>Solução: (6, 4). Confira nas duas equações.</text>

      <text x={40} y={474} style={t12}>Problemas: dê letras, escreva duas equações, resolva e confira.</text>
      <rect x={40} y={484} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={506} style={t12}>Planos de celular: 20 + 3g = 50 + g → 15 GB.</text>

      <Historia y={540} texto="História: Nove Capítulos (China) · Sunzi, galinhas e coelhos · Descartes, 1637 · método de Gauss" />
    </Moldura>
  )
}
