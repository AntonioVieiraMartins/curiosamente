import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Contagem em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-contagem"
      titulo="Contagem em um olhar"
      desc="O princípio multiplicativo diz que, se uma escolha tem m jeitos e outra tem n jeitos, as duas têm m vezes n. Três camisas e duas calças dão seis roupas. Com repetição, cada posição tem as mesmas opções. Sem repetição, cada escolha tira uma opção da próxima, e a fila de n pessoas tem n fatorial jeitos. Quatro dígitos dão dez mil senhas."
      altura={560}
    >
      <text x={40} y={56} style={t12}>Três ideias</text>
      <Caixa x={40} y={68} w={190} h={78} cor="azul" titulo="Multiplicar" sub="escolha depois de escolha" />
      <Caixa x={245} y={68} w={190} h={78} cor="coral" titulo="Com repetição" sub="n · n · n · n" />
      <Caixa x={450} y={68} w={190} h={78} cor="verde" titulo="Sem repetição" sub="n · (n − 1) · (n − 2)" />

      <text x={40} y={176} style={t12}>Árvore: 3 camisas e 2 calças</text>
      <circle cx={340} cy={196} r={5} fill={cores.cinza.stroke} />
      {[170, 340, 510].map((x, i) => (
        <g key={x}>
          <line x1={340} y1={196} x2={x} y2={236} stroke={cores.cinza.stroke} />
          <circle cx={x} cy={236} r={5} fill={cores.azul.stroke} />
          <line x1={x} y1={236} x2={x - 30} y2={284} stroke={cores.cinza.stroke} />
          <line x1={x} y1={236} x2={x + 30} y2={284} stroke={cores.cinza.stroke} />
          <circle cx={x - 30} cy={284} r={5} fill={cores.coral.stroke} />
          <circle cx={x + 30} cy={284} r={5} fill={cores.coral.stroke} />
          <text x={x} y={226} textAnchor="middle" style={t12}>Camisa {i + 1}</text>
        </g>
      ))}
      <text x={340} y={314} textAnchor="middle" style={t14}>3 × 2 = 6 roupas</text>

      <text x={40} y={350} style={t12}>Exemplos do dia a dia</text>
      <rect x={40} y={362} width={600} height={82} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={386} style={t12}>Senha de 4 dígitos: 10 · 10 · 10 · 10 = 10.000.</text>
      <text x={52} y={408} style={t12}>Fila de 5 pessoas: 5 · 4 · 3 · 2 · 1 = 120 (5!).</text>
      <text x={52} y={430} style={t14}>Placa Mercosul: 26⁴ · 10³ = 456.976.000.</text>

      <text x={40} y={474} style={t12}>Para somar, as escolhas devem ser excludentes (ou uma, ou outra).</text>
      <rect x={40} y={484} width={600} height={34} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={506} style={t12}>3 sucos ou 2 refrigerantes: 3 + 2 = 5 bebidas.</text>

      <Historia y={540} texto="História: Pingala (Índia) · Pascal e Fermat, 1654 · Leibniz, 1666 · fatorial n!, Kramp, 1808" />
    </Moldura>
  )
}
