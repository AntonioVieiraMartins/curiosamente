import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Gravitação em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-gravitacao"
      titulo="Gravitação em um olhar"
      desc="A força gravitacional entre dois corpos é G vezes m um vezes m dois sobre d ao quadrado. A gravidade na superfície de um astro é G M sobre R ao quadrado. Em órbita, o corpo cai em volta do astro. A velocidade circular é a raiz de G M sobre r. Kepler: o quadrado do período é proporcional ao cubo do raio médio."
      altura={480}
    >
      <text x={40} y={56} style={t12}>A lei</text>
      <rect x={40} y={68} width={600} height={90} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={94} style={t14}>F = G · m₁ · m₂ ÷ d²</text>
      <text x={52} y={116} style={t12}>distância dobra: força ÷ 4 · uma massa dobra: força × 2</text>
      <text x={52} y={136} style={t12}>as duas forças são iguais e opostas (3ª lei de Newton)</text>

      <text x={40} y={190} style={t12}>g e órbitas</text>
      <rect x={40} y={202} width={290} height={100} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={226} style={t14}>g = G · M ÷ R²</text>
      <text x={52} y={248} style={t12}>Terra 9,8 · Lua 1,6 · Marte 3,7</text>
      <text x={52} y={268} style={t12}>peso = m · g muda;</text>
      <text x={52} y={288} style={t12}>massa não muda</text>
      <rect x={350} y={202} width={290} height={100} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={362} y={226} style={t14}>Órbita = queda sem fim</text>
      <text x={362} y={248} style={t12}>v = √(G·M ÷ r)</text>
      <text x={362} y={268} style={t12}>ISS: ~7,7 km/s, volta em ~92 min</text>
      <text x={362} y={288} style={t12}>mais alto: mais lento</text>

      <text x={40} y={334} style={t12}>Kepler</text>
      <rect x={40} y={346} width={600} height={76} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={370} style={t14}>T² = a³ (T em anos, a em UA)</text>
      <text x={52} y={392} style={t12}>planetas em elipses, com o Sol num dos focos</text>
      <text x={52} y={412} style={t12}>quanto mais longe do Sol, mais comprido é o ano</text>

      <Historia y={462} texto="História: Kepler, 1609 e 1619 · Newton, 1687 · Cavendish mede G, 1798" />
    </Moldura>
  )
}
