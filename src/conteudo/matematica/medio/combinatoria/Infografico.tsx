import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Análise combinatória em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-combinatoria"
      titulo="Análise combinatória em um olhar"
      desc="Contar sem listar. Etapas independentes se multiplicam. Permutação de n coisas é n fatorial. Arranjo é escolher p de n com ordem: n fatorial sobre n menos p fatorial. Combinação é sem ordem: arranjo dividido por p fatorial. A Mega-Sena tem 50 milhões e 63 mil e 860 sorteios possíveis."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Etapas independentes: multiplique as opções</text>
      <text x={52} y={114} style={t12}>3 camisetas × 2 calças × 2 sapatos = 12 looks</text>

      <text x={40} y={160} style={t12}>Três ferramentas</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Permutação</text>
      <text x={52} y={218} style={t12}>todos, em fila</text>
      <text x={52} y={238} style={t12}>Pₙ = n!</text>
      <text x={52} y={258} style={t12}>5 pessoas: 120</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Arranjo</text>
      <text x={257} y={218} style={t12}>p de n, ordem importa</text>
      <text x={257} y={238} style={t12}>n! ÷ (n − p)!</text>
      <text x={257} y={258} style={t12}>pódio de 8: 336</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Combinação</text>
      <text x={462} y={218} style={t12}>p de n, sem ordem</text>
      <text x={462} y={238} style={t12}>n! ÷ (p! (n − p)!)</text>
      <text x={462} y={258} style={t12}>Mega-Sena: 50.063.860</text>

      <text x={40} y={320} style={t12}>Truques</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Letras repetidas</text>
      <text x={52} y={378} style={t12}>divida por k! de cada repetição</text>
      <text x={52} y={398} style={t12}>BANANA: 6! ÷ (3! 2!) = 60</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>"Pelo menos um"</text>
      <text x={362} y={378} style={t12}>total menos o caso "nenhum"</text>
      <text x={362} y={398} style={t12}>triângulo de Pascal: C(n, k)</text>

      <Historia y={470} texto="História: Pingala, Khayyam, Yang Hui · Pascal e Fermat, 1654 · Leibniz, 1666 · Bernoulli, 1713" />
    </Moldura>
  )
}
