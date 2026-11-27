import { Caixa, Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Coração e circulação em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-circulacao"
      titulo="Coração e circulação em um olhar"
      desc="O coração tem quatro câmaras, dois átrios e dois ventrículos. O sangue pobre em oxigênio vai do corpo ao átrio direito, ao ventrículo direito e aos pulmões. O sangue rico em oxigênio volta ao átrio esquerdo, ao ventrículo esquerdo e sai pela aorta para o corpo. Artérias levam o sangue para longe do coração, veias trazem de volta, e as trocas ocorrem nos capilares. O sangue tem plasma, hemácias, leucócitos e plaquetas. Em repouso, o coração bombeia cerca de 5 litros por minuto."
      altura={540}
    >
      <text x={40} y={56} style={t12}>As quatro câmaras</text>
      <Caixa x={40} y={68} w={190} h={56} cor="azul" titulo="Átrio direito" sub="recebe do corpo" />
      <Caixa x={245} y={68} w={190} h={56} cor="coral" titulo="Átrio esquerdo" sub="recebe dos pulmões" />
      <Caixa x={40} y={132} w={190} h={56} cor="azul" titulo="Ventrículo direito" sub="bombeia aos pulmões" />
      <Caixa x={245} y={132} w={190} h={56} cor="coral" titulo="Ventrículo esquerdo" sub="bombeia ao corpo" />
      <rect x={450} y={68} width={190} height={120} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={96} style={t14}>Azul: pouco oxigênio</text>
      <text x={462} y={122} style={t14}>Laranja: muito oxigênio</text>
      <text x={462} y={152} style={t12}>Válvulas fazem o sangue</text>
      <text x={462} y={172} style={t12}>andar em um sentido só.</text>

      <text x={40} y={220} style={t12}>Os vasos</text>
      <Caixa x={40} y={232} w={190} h={56} cor="coral" titulo="Artérias" sub="saem do coração" />
      <Caixa x={245} y={232} w={190} h={56} cor="verde" titulo="Capilares" sub="trocas com as células" />
      <Caixa x={450} y={232} w={190} h={56} cor="azul" titulo="Veias" sub="voltam ao coração" />

      <text x={40} y={320} style={t12}>O sangue</text>
      <rect x={40} y={332} width={600} height={64} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={358} style={t14}>Plasma (cerca de 55%) e células</text>
      <text x={52} y={382} style={t12}>Hemácias levam oxigênio, leucócitos defendem, plaquetas ajudam a coagular.</text>

      <text x={40} y={428} style={t12}>Números para guardar</text>
      <rect x={40} y={440} width={600} height={46} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={468} style={t12}>Cerca de 70 batimentos por minuto, 5 litros por minuto, pressão em torno de 120 por 80.</text>

      <Historia y={518} texto="História: Harvey, 1628 · Landsteiner, 1901 · Barnard, 1967" />
    </Moldura>
  )
}
