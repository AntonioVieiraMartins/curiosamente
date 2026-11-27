import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Efeito estufa e clima em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-efeito-estufa"
      titulo="Efeito estufa e clima em um olhar"
      desc="A luz do Sol aquece a Terra, que devolve calor em infravermelho. Gases como CO2, metano e vapor de água seguram parte desse calor. Sem esse efeito natural a Terra teria cerca de menos 18 graus, e com ele tem cerca de 15. Queimar combustíveis e desmatar aumentam os gases, e a Terra já esquentou cerca de 1,1 a 1,2 grau desde 1850. O Acordo de Paris busca limitar o aquecimento a 1,5 grau."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Como funciona</text>
      <rect x={40} y={68} width={190} height={84} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={92} style={t14}>1. Luz do Sol</text>
      <text x={52} y={114} style={t12}>atravessa o ar e</text>
      <text x={52} y={134} style={t12}>aquece a superfície</text>
      <rect x={245} y={68} width={190} height={84} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={257} y={92} style={t14}>2. Calor sai</text>
      <text x={257} y={114} style={t12}>a Terra devolve calor</text>
      <text x={257} y={134} style={t12}>em infravermelho</text>
      <rect x={450} y={68} width={190} height={84} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={462} y={92} style={t14}>3. Gases seguram</text>
      <text x={462} y={114} style={t12}>parte volta para</text>
      <text x={462} y={134} style={t12}>baixo: aquece mais</text>

      <text x={40} y={182} style={t12}>O natural e o excesso</text>
      <rect x={40} y={194} width={290} height={84} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={218} style={t14}>Natural: +33 °C</text>
      <text x={52} y={240} style={t12}>sem ele: cerca de −18 °C</text>
      <text x={52} y={260} style={t12}>com ele: cerca de 15 °C</text>
      <rect x={350} y={194} width={290} height={84} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={218} style={t14}>Excesso: gases a mais</text>
      <text x={362} y={240} style={t12}>CO₂ de 280 para mais de 420 ppm</text>
      <text x={362} y={260} style={t12}>cerca de +1,1 a 1,2 °C desde 1850</text>

      <text x={40} y={308} style={t12}>Gases e fontes</text>
      <rect x={40} y={320} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={344} style={t14}>CO₂</text>
      <text x={52} y={366} style={t12}>combustíveis,</text>
      <text x={52} y={386} style={t12}>queimadas</text>
      <rect x={245} y={320} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={257} y={344} style={t14}>Metano (28 vezes)</text>
      <text x={257} y={366} style={t12}>gado, lixões,</text>
      <text x={257} y={386} style={t12}>arrozais</text>
      <rect x={450} y={320} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={344} style={t14}>N₂O (265 vezes)</text>
      <text x={462} y={366} style={t12}>adubos</text>
      <text x={462} y={386} style={t12}>nitrogenados</text>

      <text x={40} y={428} style={t12}>Meta global</text>
      <rect x={40} y={440} width={600} height={34} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={462} style={t14}>Acordo de Paris (2015): bem abaixo de 2 °C, tentando 1,5 °C</text>

      <Historia y={492} texto="História: Fourier, 1824 · Foote, 1856 · Tyndall, 1859 · Arrhenius, 1896 · Keeling, 1958 · IPCC, 1988 · Paris, 2015" />
    </Moldura>
  )
}
