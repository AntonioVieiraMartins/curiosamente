import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Biomas do Brasil em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-biomas-do-brasil"
      titulo="Biomas do Brasil em um olhar"
      desc="O Brasil tem seis biomas. A Amazônia ocupa cerca de 49 por cento do território, o Cerrado 24, a Mata Atlântica 13, a Caatinga 10, o Pampa 2 e o Pantanal 2. A Amazônia é floresta úmida, o Cerrado é savana, a Mata Atlântica é floresta do litoral e muito reduzida, a Caatinga é semiárida, o Pampa tem campos e o Pantanal alterna cheia e seca."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Tamanho de cada bioma (% do território)</text>
      <rect x={40} y={68} width={294} height={28} rx={6} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={50} y={87} style={t12}>Amazônia 49%</text>
      <rect x={334} y={68} width={144} height={28} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={342} y={87} style={t12}>Cerrado 24%</text>
      <rect x={478} y={68} width={78} height={28} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={484} y={87} style={t12}>M. Atl. 13%</text>
      <rect x={556} y={68} width={60} height={28} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={560} y={87} style={t12}>Caat. 10%</text>
      <rect x={616} y={68} width={24} height={28} rx={0} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />

      <text x={40} y={126} style={t12}>Cada bioma, em poucas palavras</text>
      <rect x={40} y={138} width={190} height={84} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={162} style={t14}>Amazônia</text>
      <text x={52} y={184} style={t12}>floresta densa e úmida</text>
      <text x={52} y={204} style={t12}>maior bacia de rios</text>
      <rect x={245} y={138} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={162} style={t14}>Cerrado</text>
      <text x={257} y={184} style={t12}>savana, raízes fundas</text>
      <text x={257} y={204} style={t12}>berço das águas</text>
      <rect x={450} y={138} width={190} height={84} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={462} y={162} style={t14}>Mata Atlântica</text>
      <text x={462} y={184} style={t12}>floresta do litoral</text>
      <text x={462} y={204} style={t12}>sobrou pouco dela</text>
      <rect x={40} y={236} width={190} height={84} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={260} style={t14}>Caatinga</text>
      <text x={52} y={282} style={t12}>semiárido, só no Brasil</text>
      <text x={52} y={302} style={t12}>plantas que perdem folhas</text>
      <rect x={245} y={236} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={257} y={260} style={t14}>Pampa</text>
      <text x={257} y={282} style={t12}>campos do sul</text>
      <text x={257} y={302} style={t12}>geadas no inverno</text>
      <rect x={450} y={236} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={260} style={t14}>Pantanal</text>
      <text x={462} y={282} style={t12}>planície que alaga</text>
      <text x={462} y={302} style={t12}>cheia e seca</text>

      <text x={40} y={350} style={t12}>Ameaças em comum</text>
      <rect x={40} y={362} width={600} height={84} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={386} style={t14}>Desmatamento, fogo, fragmentação</text>
      <text x={52} y={408} style={t12}>Pedaços pequenos e isolados de mata sustentam</text>
      <text x={52} y={428} style={t12}>poucos bichos grandes. Proteger conectado é melhor.</text>

      <Historia y={486} texto="História: Caminha, 1500 · Spix e Martius, 1817 · Darwin, 1832 · Wallace, 1848 · Chico Mendes, 1988 · Eco-92" />
    </Moldura>
  )
}
