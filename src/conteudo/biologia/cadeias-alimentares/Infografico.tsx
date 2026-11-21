import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Cadeias e teias alimentares em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-cadeias-alimentares"
      titulo="Cadeias e teias alimentares em um olhar"
      desc="Produtores fazem o próprio alimento. Consumidores primários comem produtores, secundários comem herbívoros e terciários comem outros carnívoros. Decompositores reciclam os restos. A energia diminui cerca de 90 por cento a cada nível, por isso as cadeias são curtas. Substâncias tóxicas se acumulam no topo. Várias cadeias juntas formam uma teia."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Quem é quem</text>
      <rect x={40} y={68} width={190} height={84} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={92} style={t14}>Produtores</text>
      <text x={52} y={114} style={t12}>plantas e algas</text>
      <text x={52} y={134} style={t12}>fazem o alimento</text>
      <rect x={245} y={68} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={92} style={t14}>Consumidores</text>
      <text x={257} y={114} style={t12}>herbívoros e</text>
      <text x={257} y={134} style={t12}>carnívoros</text>
      <rect x={450} y={68} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={92} style={t14}>Decompositores</text>
      <text x={462} y={114} style={t12}>fungos e bactérias</text>
      <text x={462} y={134} style={t12}>reciclam os restos</text>

      <text x={40} y={182} style={t12}>Energia que passa (regra dos 10%)</text>
      <rect x={40} y={194} width={600} height={34} rx={6} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={216} style={t12}>Produtores: 10.000</text>
      <rect x={40} y={234} width={300} height={34} rx={6} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={256} style={t12}>Primários: 1.000</text>
      <rect x={40} y={274} width={150} height={34} rx={6} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={296} style={t12}>Secundários: 100</text>
      <rect x={40} y={314} width={80} height={34} rx={6} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={130} y={336} style={t12}>Terciários: 10 (as barras aqui são só um desenho)</text>

      <text x={40} y={378} style={t12}>Ideias para levar</text>
      <rect x={40} y={390} width={290} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={414} style={t14}>A energia flui</text>
      <text x={52} y={434} style={t12}>vem do Sol e se perde como calor</text>
      <rect x={350} y={390} width={290} height={64} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={414} style={t14}>O veneno se acumula</text>
      <text x={362} y={434} style={t12}>o topo da cadeia leva a maior dose</text>

      <Historia y={486} texto="História: Haeckel, 1866 · Elton, 1927 · Tansley, 1935 · Lindeman, 1942 · Carson, 1962 · Yellowstone, 1995" />
    </Moldura>
  )
}
