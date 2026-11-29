import { cor } from './pecas'

// Pressão de vapor contra temperatura (esquema, fora de escala): a curva da solução fica abaixo da do solvente puro,
// então ela só alcança 1 atm a uma temperatura maior (ebulioscopia).
const px = (t: number) => 50 + (t - 60) * 5.5 // 60 a 110 °C
const py = (p: number) => 170 - p * 120 // 0 a 1,2 atm

function curva(desloc: number) {
  const pts: string[] = []
  for (let t = 60; t <= 110; t += 1) {
    const p = Math.exp(0.045 * (t - desloc - 100)) // vale 1 atm em t = 100 + desloc
    if (p <= 1.2) pts.push(`${px(t).toFixed(1)},${py(p).toFixed(1)}`)
  }
  return pts.join(' ')
}

export default function CurvasDePressaoDeVapor() {
  return (
    <svg viewBox="0 0 340 210" className="h-auto w-full" role="img" aria-label="Gráfico esquemático da pressão de vapor contra a temperatura. Há duas curvas que sobem com a temperatura. A da água pura, em azul, fica acima; a da solução, em coral, fica abaixo. Uma linha tracejada marca 1 atmosfera. A água pura chega a 1 atmosfera a 100 graus; a solução só chega um pouco depois, acima de 100 graus.">
      <line x1={50} y1={170} x2={330} y2={170} stroke={cor.texto} strokeWidth={1.2} />
      <line x1={50} y1={170} x2={50} y2={20} stroke={cor.texto} strokeWidth={1.2} />
      <text x={56} y={186} fontSize={12} fill={cor.texto}>temperatura →</text>
      <text x={56} y={24} fontSize={12} fill={cor.texto}>pressão de vapor</text>

      <line x1={50} y1={py(1)} x2={330} y2={py(1)} stroke={cor.suave} strokeWidth={1} strokeDasharray="4 4" />
      <text x={44} y={py(1) + 4} fontSize={12} textAnchor="end" fill={cor.texto}>1 atm</text>

      <polyline points={curva(0)} fill="none" stroke={cor.azul} strokeWidth={2.5} />
      <polyline points={curva(8)} fill="none" stroke={cor.coral} strokeWidth={2.5} />

      <line x1={px(100)} y1={py(1)} x2={px(100)} y2={170} stroke={cor.azul} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={px(108)} y1={py(1)} x2={px(108)} y2={170} stroke={cor.coral} strokeWidth={1} strokeDasharray="3 3" />
      <text x={px(100)} y={186} fontSize={12} textAnchor="middle" fill={cor.azul}>100 °C</text>
      <text x={334} y={202} fontSize={12} textAnchor="end" fill={cor.coral}>acima de 100 °C</text>

      <text x={px(76)} y={py(0.62)} fontSize={12} fill={cor.azul}>água pura</text>
      <text x={px(86)} y={py(0.2)} fontSize={12} fill={cor.coral}>solução</text>
    </svg>
  )
}
