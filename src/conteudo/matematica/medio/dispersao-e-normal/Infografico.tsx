import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Dispersão e normal em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-dispersao-normal"
      titulo="Dispersão e distribuição normal em um olhar"
      desc="Dispersão mede o espalhamento dos dados. A variância é a média dos desvios ao quadrado e o desvio padrão é a raiz dela. A distribuição normal tem forma de sino: cerca de 68 por cento dos dados ficam a um desvio da média, 95 por cento a dois e 99,7 por cento a três. O escore z conta quantos desvios um valor está da média."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>A média não conta tudo: falta saber o espalhamento</text>
      <text x={52} y={114} style={t12}>turma 5, 5, 5, 5 e turma 0, 10, 0, 10 têm a mesma média 5</text>

      <text x={40} y={160} style={t12}>Medir o espalhamento</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Variância</text>
      <text x={52} y={218} style={t12}>média de (valor − média)²</text>
      <text x={52} y={238} style={t12}>unidade ao quadrado</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Desvio padrão</text>
      <text x={257} y={218} style={t12}>raiz da variância</text>
      <text x={257} y={238} style={t12}>mesma unidade dos dados</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Escore z</text>
      <text x={462} y={218} style={t12}>(valor − média) ÷ desvio</text>
      <text x={462} y={238} style={t12}>quantos desvios do centro</text>

      <text x={40} y={320} style={t12}>A curva normal</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Regra 68–95–99,7</text>
      <text x={52} y={378} style={t12}>±1 desvio: 68% · ±2: 95%</text>
      <text x={52} y={398} style={t12}>±3 desvios: 99,7%</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Por que o sino aparece</text>
      <text x={362} y={378} style={t12}>muitas pequenas causas somadas</text>
      <text x={362} y={398} style={t12}>tabuleiro de Galton, TCL</text>

      <Historia y={470} texto="História: De Moivre, 1733 · Gauss, 1809 · Laplace, 1810 · Pearson, 1893" />
    </Moldura>
  )
}
