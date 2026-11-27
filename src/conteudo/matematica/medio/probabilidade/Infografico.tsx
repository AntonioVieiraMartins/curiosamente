import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Probabilidade em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-probabilidade"
      titulo="Probabilidade em um olhar"
      desc="Probabilidade é casos favoráveis sobre casos possíveis, um número entre zero e um. O complementar é um menos a probabilidade. A união soma e desconta a interseção. Eventos independentes se multiplicam. A condicional é P de A e B sobre P de B. Com 23 pessoas há 50 por cento de chance de dois aniversários iguais."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Definição</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>P(A) = casos favoráveis ÷ casos possíveis</text>
      <text x={52} y={114} style={t12}>sempre entre 0 (impossível) e 1 (certo) · dois dados: 36 casos</text>

      <text x={40} y={160} style={t12}>Regras</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Complementar</text>
      <text x={52} y={218} style={t12}>P(não A) = 1 − P(A)</text>
      <text x={52} y={238} style={t12}>"pelo menos um":</text>
      <text x={52} y={258} style={t12}>1 − P(nenhum)</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>União ("ou")</text>
      <text x={257} y={218} style={t12}>P(A) + P(B) − P(A e B)</text>
      <text x={257} y={238} style={t12}>exclusivos: só soma</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Independentes ("e")</text>
      <text x={462} y={218} style={t12}>P(A e B) = P(A) × P(B)</text>
      <text x={462} y={238} style={t12}>moeda não tem memória</text>

      <text x={40} y={320} style={t12}>Ideias que enganam</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Condicional</text>
      <text x={52} y={378} style={t12}>P(A | B) = P(A e B) ÷ P(B)</text>
      <text x={52} y={398} style={t12}>teste positivo ≠ doente certo</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Aniversário</text>
      <text x={362} y={378} style={t12}>23 pessoas: cerca de 50,7%</text>
      <text x={362} y={398} style={t12}>valor esperado do dado: 3,5</text>

      <Historia y={470} texto="História: Pascal e Fermat, 1654 · Huygens, 1657 · Bernoulli, 1713 · Bayes, 1763 · Laplace, 1812" />
    </Moldura>
  )
}
