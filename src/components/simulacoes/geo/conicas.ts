// Cônica em coordenadas polares com o foco na origem: r = p ÷ (1 + e·cos φ)
// e < 1: elipse · e = 1: parábola · e > 1: hipérbole (um ramo). Devolve pontos (x, y) com y para cima.
export function pontosConica(e: number, p: number, rMax = 400): [number, number][] {
  const pts: [number, number][] = []
  const fim = e < 1 ? Math.PI : Math.acos(-1 / Math.max(e, 1)) * 0.985
  const n = 240
  for (let i = -n; i <= n; i++) {
    const f = (i / n) * fim
    const d = 1 + e * Math.cos(f)
    if (d <= 0.02) continue
    const r = p / d
    if (r > rMax) continue
    pts.push([r * Math.cos(f), r * Math.sin(f)])
  }
  return pts
}

// Junta os pontos numa linha de SVG, deslocada e invertida (y da tela cresce para baixo)
export function caminhoConica(pts: [number, number][], dx: number, dy: number): string {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(dx + x).toFixed(1)},${(dy - y).toFixed(1)}`).join(' ')
}
