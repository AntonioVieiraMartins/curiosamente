import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Ciclos da natureza em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-ciclos-da-natureza"
      titulo="Ciclos da natureza em um olhar"
      desc="A matéria circula e a energia flui. No ciclo da água, o Sol evapora a água, que condensa, cai como chuva e escorre ou se infiltra. No ciclo do carbono, plantas tiram CO2 do ar na fotossíntese e a respiração, a decomposição e a queima o devolvem. No ciclo do nitrogênio, bactérias fixam o nitrogênio do ar, e outras o devolvem. Queimar combustíveis fósseis aumenta o CO2."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ciclo da água</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Evaporação → nuvem → chuva → rio, solo e mar</text>
      <text x={52} y={114} style={t12}>só cerca de 2,5% da água da Terra é doce</text>

      <text x={40} y={162} style={t12}>Ciclo do carbono</text>
      <rect x={40} y={174} width={290} height={104} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={198} style={t14}>Entra nos seres vivos</text>
      <text x={52} y={220} style={t12}>fotossíntese pega CO₂ do ar</text>
      <text x={52} y={240} style={t12}>o carbono passa por quem come</text>
      <rect x={350} y={174} width={290} height={104} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={198} style={t14}>Volta para o ar</text>
      <text x={362} y={220} style={t12}>respiração e decomposição</text>
      <text x={362} y={240} style={t12}>queimadas e combustíveis</text>

      <text x={40} y={308} style={t12}>Ciclo do nitrogênio</text>
      <rect x={40} y={320} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={344} style={t14}>Fixação</text>
      <text x={52} y={366} style={t12}>bactérias pegam o</text>
      <text x={52} y={386} style={t12}>N₂ do ar (78%)</text>
      <rect x={245} y={320} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={344} style={t14}>Plantas e animais</text>
      <text x={257} y={366} style={t12}>usam o nitrato para</text>
      <text x={257} y={386} style={t12}>fazer proteínas</text>
      <rect x={450} y={320} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={344} style={t14}>Devolução</text>
      <text x={462} y={366} style={t12}>decompositores e</text>
      <text x={462} y={386} style={t12}>desnitrificação</text>

      <text x={40} y={428} style={t12}>Regra de ouro</text>
      <rect x={40} y={440} width={600} height={34} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={462} style={t14}>A matéria circula. A energia só passa, e vem do Sol.</text>

      <Historia y={492} texto="História: Lavoisier, 1789 · Hellriegel e Wilfarth, 1886 · Haber, 1909 · Bosch, 1913 · Keeling, 1958" />
    </Moldura>
  )
}
