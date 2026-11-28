import { cor, Seta } from './pecas'

// y = x² e y = (x − 3)² + 2: a mesma parábola, levada 3 para a direita e 2 para cima
const px = (x: number) => 100 + x * 30
const py = (y: number) => 170 - y * 20

function curva(h: number, k: number) {
  const pts: string[] = []
  for (let x = h - 2.75; x <= h + 2.75 + 1e-9; x += 0.05) pts.push(`${px(x).toFixed(1)},${py((x - h) ** 2 + k).toFixed(1)}`)
  return pts.join(' ')
}

export default function DeslocarOGrafico() {
  return (
    <svg viewBox="0 0 300 200" className="h-auto w-full" role="img" aria-label="Dois gráficos de parábola. A azul, y igual a x ao quadrado, tem o vértice na origem. A coral, y igual a x menos 3, ao quadrado, mais 2, tem exatamente a mesma forma, mas o vértice no ponto 3, 2: foi levada 3 unidades para a direita e 2 para cima.">
      <line x1={30} y1={170} x2={290} y2={170} stroke={cor.texto} strokeWidth={1.2} />
      <line x1={100} y1={190} x2={100} y2={8} stroke={cor.texto} strokeWidth={1.2} />
      <polyline points={curva(0, 0)} fill="none" stroke={cor.azul} strokeWidth={2.5} />
      <polyline points={curva(3, 2)} fill="none" stroke={cor.coral} strokeWidth={2.5} />
      <line x1={px(3)} y1={py(2)} x2={px(3)} y2={170} stroke={cor.suave} strokeWidth={1} strokeDasharray="3 3" />
      <circle cx={px(0)} cy={py(0)} r={4} fill={cor.azul} />
      <circle cx={px(3)} cy={py(2)} r={4} fill={cor.coral} />
      <Seta x1={px(0) + 6} y1={py(0) - 3} x2={px(3) - 6} y2={py(2) + 3} c={cor.suave} largura={1.5} />
      <text x={px(3)} y={185} fontSize={12} textAnchor="middle" fill={cor.texto}>3</text>
      <text x={94} y={188} fontSize={12} textAnchor="end" fill={cor.azul}>y = x²</text>
      <text x={px(3) + 4} y={152} fontSize={12} fill={cor.coral}>y = (x − 3)² + 2</text>
    </svg>
  )
}
