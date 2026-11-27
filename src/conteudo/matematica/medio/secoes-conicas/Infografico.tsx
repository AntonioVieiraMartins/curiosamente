import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Seções cônicas em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-conicas"
      titulo="Seções cônicas em um olhar"
      desc="Cortando um cone com um plano saem o círculo, a elipse, a parábola e a hipérbole. A elipse é o conjunto de pontos cuja soma das distâncias a dois focos é constante; a hipérbole, a diferença; a parábola, os pontos à mesma distância de um foco e de uma reta. A excentricidade mede o achatamento: 0 círculo, menor que 1 elipse, 1 parábola, maior que 1 hipérbole. Aplicações: órbitas, antenas, faróis e navegação."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Quatro curvas de um cone</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Círculo · elipse · parábola · hipérbole</text>
      <text x={52} y={114} style={t12}>depende da inclinação do corte · excentricidade e: 0, entre 0 e 1, 1, maior que 1</text>

      <text x={40} y={160} style={t12}>Cada uma por uma regra de distâncias</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Elipse</text>
      <text x={52} y={218} style={t12}>d₁ + d₂ = 2a</text>
      <text x={52} y={238} style={t12}>x²/a² + y²/b² = 1</text>
      <text x={52} y={258} style={t12}>a² = b² + c²</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Parábola</text>
      <text x={257} y={218} style={t12}>distância ao foco =</text>
      <text x={257} y={238} style={t12}>distância à diretriz</text>
      <text x={257} y={258} style={t12}>y = x² ÷ (4p)</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Hipérbole</text>
      <text x={462} y={218} style={t12}>|d₁ − d₂| = 2a</text>
      <text x={462} y={238} style={t12}>x²/a² − y²/b² = 1</text>
      <text x={462} y={258} style={t12}>c² = a² + b²</text>

      <text x={40} y={320} style={t12}>No mundo</text>
      <rect x={40} y={332} width={190} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Órbitas</text>
      <text x={52} y={378} style={t12}>planetas: elipses</text>
      <text x={52} y={398} style={t12}>Sol num dos focos</text>
      <rect x={245} y={332} width={190} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={257} y={356} style={t14}>Reflexão</text>
      <text x={257} y={378} style={t12}>antena e farol: parábola</text>
      <text x={257} y={398} style={t12}>raios vão ao foco</text>
      <rect x={450} y={332} width={190} height={96} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={462} y={356} style={t14}>Navegação</text>
      <text x={462} y={378} style={t12}>diferença de tempo de</text>
      <text x={462} y={398} style={t12}>dois sinais: hipérbole</text>

      <Historia y={470} texto="História: Menecmo, séc. 4 a.C. · Apolônio dá os nomes, c. 200 a.C. · Kepler, 1609" />
    </Moldura>
  )
}
