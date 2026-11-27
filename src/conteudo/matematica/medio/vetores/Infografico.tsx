import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Vetores em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-vetores"
      titulo="Vetores em um olhar"
      desc="Um vetor tem módulo, direção e sentido, e se escreve com componentes x e y. O vetor AB é B menos A. A soma é feita componente a componente, pela regra do paralelogramo. O produto escalar é x1 vezes x2 mais y1 vezes y2, ou módulo vezes módulo vezes cosseno. Se for zero, os vetores são perpendiculares."
      altura={500}
    >
      <text x={40} y={56} style={t12}>Ideia central</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Vetor = seta: módulo, direção e sentido</text>
      <text x={52} y={114} style={t12}>u = (x, y) · AB = B − A · módulo √(x² + y²)</text>

      <text x={40} y={160} style={t12}>Operações</text>
      <rect x={40} y={172} width={190} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Soma</text>
      <text x={52} y={218} style={t12}>componente a componente</text>
      <text x={52} y={238} style={t12}>regra do paralelogramo</text>
      <rect x={245} y={172} width={190} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={257} y={196} style={t14}>Vezes um número k</text>
      <text x={257} y={218} style={t12}>|k| &gt; 1 estica</text>
      <text x={257} y={238} style={t12}>k negativo inverte o sentido</text>
      <rect x={450} y={172} width={190} height={118} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={462} y={196} style={t14}>Produto escalar</text>
      <text x={462} y={218} style={t12}>x₁x₂ + y₁y₂ = |u||v| cos θ</text>
      <text x={462} y={238} style={t12}>zero: perpendiculares</text>

      <text x={40} y={320} style={t12}>Usos</text>
      <rect x={40} y={332} width={290} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={52} y={356} style={t14}>Vento e navegação</text>
      <text x={52} y={378} style={t12}>solo = ar + vento (soma)</text>
      <text x={52} y={398} style={t12}>o piloto corrige o rumo</text>
      <rect x={350} y={332} width={290} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={362} y={356} style={t14}>Forças e trabalho</text>
      <text x={362} y={378} style={t12}>F cos θ e F sen θ</text>
      <text x={362} y={398} style={t12}>trabalho = F · deslocamento</text>

      <Historia y={470} texto="História: Stevin, 1586 · Newton, 1687 · Hamilton, 1843 · Gibbs e Heaviside, anos 1880" />
    </Moldura>
  )
}
