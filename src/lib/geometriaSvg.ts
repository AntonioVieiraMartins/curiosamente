// Ajudantes para desenhar construções com compasso em SVG (ângulos em graus, sentido anti-horário, como na matemática)
const rad = (g: number) => (g * Math.PI) / 180

// Ponto a uma distância r do centro, num certo ângulo (o eixo y do SVG desce, por isso o sinal)
export function pol(cx: number, cy: number, r: number, graus: number) {
  return { x: cx + r * Math.cos(rad(graus)), y: cy - r * Math.sin(rad(graus)) }
}

// Ângulo, em graus, do ponto (px, py) visto do centro (cx, cy)
export function ang(cx: number, cy: number, px: number, py: number) {
  return (Math.atan2(-(py - cy), px - cx) * 180) / Math.PI
}

// Pequeno trecho de circunferência (o "arquinho" do compasso) em volta de um ângulo
export function arco(cx: number, cy: number, r: number, graus: number, meia = 18) {
  const a = pol(cx, cy, r, graus - meia)
  const b = pol(cx, cy, r, graus + meia)
  return `M ${a.x} ${a.y} A ${r} ${r} 0 0 0 ${b.x} ${b.y}`
}

// Dois círculos de mesmo raio r, centrados em P e Q: devolve os dois pontos de encontro (ou null se não se tocam)
export function encontro(p: { x: number; y: number }, q: { x: number; y: number }, r: number) {
  const dx = q.x - p.x
  const dy = q.y - p.y
  const d = Math.hypot(dx, dy)
  if (r <= d / 2 || d === 0) return null
  const h = Math.sqrt(r * r - (d / 2) ** 2)
  const mx = (p.x + q.x) / 2
  const my = (p.y + q.y) / 2
  return [
    { x: mx - (dy / d) * h, y: my + (dx / d) * h },
    { x: mx + (dy / d) * h, y: my - (dx / d) * h },
  ]
}
