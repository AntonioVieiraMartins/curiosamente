import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Trabalho e energia em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-trabalho-e-energia"
      titulo="Trabalho e energia em um olhar"
      desc="O trabalho de uma força constante é W igual a F vezes d vezes cosseno de teta, medido em joules. A energia cinética é um meio m v ao quadrado. A energia potencial gravitacional é m g h. O trabalho da força resultante é igual à variação da energia cinética. A potência é trabalho dividido pelo tempo, em watts."
      altura={480}
    >
      <text x={40} y={56} style={t12}>Trabalho</text>
      <rect x={40} y={68} width={600} height={80} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={94} style={t14}>W = F · d · cos θ (em joules)</text>
      <text x={52} y={116} style={t12}>só conta a parte da força na direção do movimento</text>
      <text x={52} y={136} style={t12}>sem deslocamento ou a 90°: W = 0 · contra o movimento: W negativo</text>

      <text x={40} y={178} style={t12}>Formas de energia mecânica</text>
      <rect x={40} y={190} width={290} height={88} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={214} style={t14}>Cinética: ½ · m · v²</text>
      <text x={52} y={236} style={t12}>dobrar v: energia × 4</text>
      <text x={52} y={256} style={t12}>dobrar m: energia × 2</text>
      <rect x={350} y={190} width={290} height={88} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={362} y={214} style={t14}>Potencial: m · g · h</text>
      <text x={362} y={236} style={t12}>depende da altura</text>
      <text x={362} y={256} style={t12}>(e na mola: ½ · k · x²)</text>

      <text x={40} y={308} style={t12}>Ligações</text>
      <rect x={40} y={320} width={600} height={86} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={346} style={t14}>W da resultante = ΔEc</text>
      <text x={52} y={368} style={t12}>Potência P = W ÷ t, em watts (1 W = 1 J/s)</text>
      <text x={52} y={388} style={t12}>subir a escada devagar ou depressa: mesmo trabalho, potência diferente</text>

      <text x={40} y={436} style={t12}>Segurar um peso parado: cansa o corpo, mas não faz trabalho (d = 0)</text>

      <Historia y={466} texto="História: Leibniz e a vis viva, fim do séc. 17 · Watt e a potência, séc. 18 · Joule e o calor, década de 1840" />
    </Moldura>
  )
}
