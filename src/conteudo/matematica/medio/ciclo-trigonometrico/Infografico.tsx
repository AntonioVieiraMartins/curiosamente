import { Historia, Moldura, cores, t12, t14 } from '../../../../components/capsula/infografico/pecas'

// Infográfico "Ciclo trigonométrico e ondas em um olhar"
export default function Infografico() {
  return (
    <Moldura
      id="info-ciclo"
      titulo="Ciclo trigonométrico e ondas em um olhar"
      desc="No ciclo de raio 1, o ponto que gira tem coordenadas cosseno e seno. Pi radianos valem 180 graus. Os sinais mudam por quadrante. O gráfico do seno é uma onda com período 2 pi e amplitude 1. Em y igual a D mais A seno de B vezes x menos C, A é a amplitude, o período é 2 pi sobre B, C desloca e D sobe. Aplicações: roda-gigante, maré, som e batimentos."
      altura={500}
    >
      <text x={40} y={56} style={t12}>O ciclo</text>
      <rect x={40} y={68} width={600} height={64} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={52} y={92} style={t14}>Ponto (cos θ, sen θ) num círculo de raio 1</text>
      <text x={52} y={114} style={t12}>π rad = 180° · 2π rad = volta inteira · arco = θ·r</text>

      <text x={40} y={160} style={t12}>Quadrantes e valores</text>
      <rect x={40} y={172} width={290} height={118} rx={8} fill={cores.verde.fill} stroke={cores.verde.stroke} />
      <text x={52} y={196} style={t14}>Sinais (seno, cosseno)</text>
      <text x={52} y={218} style={t12}>1º: +, +   2º: +, −</text>
      <text x={52} y={238} style={t12}>3º: −, −   4º: −, +</text>
      <text x={52} y={258} style={t12}>reduza ao 1º quadrante</text>
      <rect x={350} y={172} width={290} height={118} rx={8} fill={cores.amarelo.fill} stroke={cores.amarelo.stroke} />
      <text x={362} y={196} style={t14}>Pontos-chave (sen, cos)</text>
      <text x={362} y={218} style={t12}>0°: 0, 1 · 90°: 1, 0</text>
      <text x={362} y={238} style={t12}>180°: 0, −1 · 270°: −1, 0</text>
      <text x={362} y={258} style={t12}>período 2π, amplitude 1</text>

      <text x={40} y={320} style={t12}>A onda y = D + A·sen(B·(x − C))</text>
      <rect x={40} y={332} width={190} height={96} rx={8} fill={cores.coral.fill} stroke={cores.coral.stroke} />
      <text x={52} y={356} style={t14}>A e D</text>
      <text x={52} y={378} style={t12}>A: altura da onda</text>
      <text x={52} y={398} style={t12}>D: nível do meio</text>
      <rect x={245} y={332} width={190} height={96} rx={8} fill={cores.azul.fill} stroke={cores.azul.stroke} />
      <text x={257} y={356} style={t14}>B e C</text>
      <text x={257} y={378} style={t12}>período = 2π ÷ B</text>
      <text x={257} y={398} style={t12}>C: desloca para o lado</text>
      <rect x={450} y={332} width={190} height={96} rx={8} fill={cores.cinza.fill} stroke={cores.cinza.stroke} />
      <text x={462} y={356} style={t14}>No mundo</text>
      <text x={462} y={378} style={t12}>roda-gigante, maré</text>
      <text x={462} y={398} style={t12}>som: Hz e batimentos</text>

      <Historia y={470} texto="História: Euler, 1748 (seno e cosseno como funções) · Fourier, 1822 (soma de senos)" />
    </Moldura>
  )
}
