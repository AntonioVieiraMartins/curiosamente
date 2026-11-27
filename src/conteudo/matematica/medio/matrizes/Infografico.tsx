import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Matrizes em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-matrizes"
      titulo="Matrizes em um olhar"
      desc="Uma matriz é uma tabela de números com m linhas e n colunas. Soma-se posição por posição, entre matrizes do mesmo tamanho. No produto, a linha de A multiplica a coluna de B e soma. O produto não é comutativo. O determinante 2 por 2 é a vezes d menos b vezes c. Matrizes guardam imagens e transformam figuras."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Matriz m × n: m linhas, n colunas, aᵢⱼ na linha i e coluna j</text>
      <text x={52} y={114} style={t12}>uma foto digital é uma matriz de números (tons de cada pixel)</text>

      <text x={40} y={160} style={t12}>Operações</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Soma e múltiplo</text>
      <text x={52} y={218} style={t12}>posição por posição</text>
      <text x={52} y={238} style={t12}>mesmo tamanho</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Produto A × B</text>
      <text x={257} y={218} style={t12}>linha de A × coluna de B</text>
      <text x={257} y={238} style={t12}>colunas de A = linhas de B</text>
      <text x={257} y={258} style={t12}>A·B ≠ B·A em geral</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Determinante 2 × 2</text>
      <text x={462} y={218} style={t12}>a·d − b·c</text>
      <text x={462} y={238} style={t12}>área do paralelogramo</text>
      <text x={462} y={258} style={t12}>zero: sem inversa</text>

      <text x={40} y={320} style={t12}>Para que servem</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Imagens e filtros</text>
      <text x={52} y={378} style={t12}>borrar e realçar bordas = produto</text>
      <text x={52} y={398} style={t12}>por uma matriz pequena (núcleo)</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Transformações</text>
      <text x={362} y={378} style={t12}>girar, esticar, inclinar, espelhar</text>
      <text x={362} y={398} style={t12}>jogos, animações e gráficos 3D</text>

      <Historia y={470} texto="História: Nove capítulos (China) · Leibniz, 1683 · Sylvester, 1850 · Cayley, 1858" />
    </Moldura>
  )
}
