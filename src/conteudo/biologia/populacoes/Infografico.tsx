import { Historia, Moldura, cores, t12, t14 } from '../../../components/capsula/infografico/pecas'

// Infográfico "Populações e crescimento em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-populacoes"
      titulo="Populações e crescimento em um olhar"
      desc="O tamanho de uma população muda com nascimentos, mortes, imigração e emigração. Sem limites, o crescimento é exponencial, uma curva em J. Com limites de comida e espaço, vira logístico, uma curva em S que se estabiliza na capacidade de suporte K. Predadores e presas sobem e descem em ondas. A marca e recaptura estima o total a partir de uma amostra."
      altura={500}
    >
      <text x={40} y={56} style={t12}>O que muda o tamanho</text>
      <rect x={40} y={68} width={290} height={84} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={92} style={t14}>Fazem crescer</text>
      <text x={52} y={114} style={t12}>nascimentos (natalidade)</text>
      <text x={52} y={134} style={t12}>quem chega (imigração)</text>
      <rect x={350} y={68} width={290} height={84} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={362} y={92} style={t14}>Fazem diminuir</text>
      <text x={362} y={114} style={t12}>mortes (mortalidade)</text>
      <text x={362} y={134} style={t12}>quem sai (emigração)</text>

      <text x={40} y={182} style={t12}>Dois jeitos de crescer</text>
      <rect x={40} y={194} width={290} height={104} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={52} y={218} style={t14}>Exponencial (curva em J)</text>
      <text x={52} y={240} style={t12}>sem limites, sobe cada</text>
      <text x={52} y={260} style={t12}>vez mais rápido</text>
      <text x={52} y={282} style={t12}>N = N0 vezes (1 + taxa) ao ano</text>
      <rect x={350} y={194} width={290} height={104} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={218} style={t14}>Logístico (curva em S)</text>
      <text x={362} y={240} style={t12}>desacelera perto de K</text>
      <text x={362} y={260} style={t12}>mais rápido na metade (K/2)</text>
      <text x={362} y={282} style={t12}>K = capacidade de suporte</text>

      <text x={40} y={328} style={t12}>Ferramentas</text>
      <rect x={40} y={340} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={364} style={t14}>Densidade</text>
      <text x={52} y={386} style={t12}>indivíduos por área</text>
      <rect x={245} y={340} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={257} y={364} style={t14}>Presa e predador</text>
      <text x={257} y={386} style={t12}>sobem e descem em ondas</text>
      <rect x={450} y={340} width={190} height={84} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={364} style={t14}>Marca e recaptura</text>
      <text x={462} y={386} style={t12}>N = M · C ÷ R</text>

      <Historia y={486} texto="História: Malthus, 1798 · Verhulst, 1838 · Lotka e Volterra, 1925 e 1926 · Coelhos na Austrália, 1859" />
    </Moldura>
  )
}
