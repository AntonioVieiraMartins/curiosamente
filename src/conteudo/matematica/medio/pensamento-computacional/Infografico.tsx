import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Pensamento computacional em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-pensamento-computacional"
      titulo="Pensamento computacional em um olhar"
      desc="O pensamento computacional tem quatro pilares: decomposição, padrões, abstração e algoritmos. Um algoritmo é uma sequência finita de passos claros. Os blocos básicos são sequência, condição e repetição. A busca binária corta as possibilidades pela metade a cada passo. A Torre de Hanói com n discos exige dois elevado a n menos um movimentos."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Os quatro pilares</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Decompor · achar padrões · abstrair · escrever algoritmos</text>
      <text x={52} y={114} style={t12}>problema grande → partes → regra geral → passos que um robô entende</text>

      <text x={40} y={160} style={t12}>Blocos de todo algoritmo</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Sequência</text>
      <text x={52} y={218} style={t12}>passos em ordem</text>
      <text x={52} y={238} style={t12}>variáveis guardam valores</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Condição</text>
      <text x={257} y={218} style={t12}>SE … ENTÃO … SENÃO</text>
      <text x={257} y={238} style={t12}>losango do fluxograma</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Repetição</text>
      <text x={462} y={218} style={t12}>PARA … / ENQUANTO …</text>
      <text x={462} y={238} style={t12}>cuidado com laço infinito</text>

      <text x={40} y={320} style={t12}>Eficiência</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Busca binária</text>
      <text x={52} y={378} style={t12}>corta pela metade a cada passo</text>
      <text x={52} y={398} style={t12}>1 a 100: no máximo 7 palpites</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Hanói e crescimento</text>
      <text x={362} y={378} style={t12}>n discos: 2ⁿ − 1 movimentos</text>
      <text x={362} y={398} style={t12}>algoritmos lentos não escalam</text>

      <Historia y={470} texto="História: Euclides, c. 300 a.C. · Al-Khwarizmi, séc. 9 · Lovelace, 1843 · Turing, 1936 · Papert, anos 1960" />
    </Moldura>
  )
}
