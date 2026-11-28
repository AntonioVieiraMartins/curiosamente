import { cor } from './pecas'

// Cone com altura h, raio r e geratriz g: os três formam um triângulo retângulo (g² = r² + h²)
export default function GeratrizDoCone() {
  const topo = [160, 24], centro = [160, 160], borda = [240, 160]
  return (
    <svg viewBox="0 0 320 192" className="h-auto w-full" role="img" aria-label="Um cone. Do bico desce a altura h até o centro da base; do centro sai o raio r até a borda; e a geratriz g vai do bico até a borda, pela lateral. Os três formam um triângulo retângulo.">
      <path d={`M80 160 L${topo[0]} ${topo[1]} L240 160`} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} strokeLinejoin="round" />
      <path d="M80 160 A80 18 0 0 0 240 160" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      <path d="M80 160 A80 18 0 0 1 240 160" fill="none" stroke={cor.azul} strokeWidth={1.2} strokeDasharray="4 4" />
      <line x1={topo[0]} y1={topo[1]} x2={centro[0]} y2={centro[1]} stroke={cor.texto} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={centro[0]} y1={centro[1]} x2={borda[0]} y2={borda[1]} stroke={cor.verde} strokeWidth={2.5} />
      <line x1={topo[0]} y1={topo[1]} x2={borda[0]} y2={borda[1]} stroke={cor.coral} strokeWidth={3.5} />
      <path d="M170 160 V150 H160" fill="none" stroke={cor.texto} strokeWidth={1.4} />
      <circle cx={centro[0]} cy={centro[1]} r={3} fill={cor.texto} />
      <text x={152} y={100} fontSize={14} textAnchor="end" fill={cor.texto}>h</text>
      <text x={200} y={154} fontSize={14} textAnchor="middle" fill={cor.verde}>r</text>
      <text x={210} y={86} fontSize={14} fontWeight={600} fill={cor.coral}>g</text>
      <text x={252} y={86} fontSize={12} fill={cor.texto}>g² = r² + h²</text>
    </svg>
  )
}
