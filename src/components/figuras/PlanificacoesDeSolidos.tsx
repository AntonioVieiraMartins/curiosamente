import { cor } from './pecas'

// Planificações em escala: o retângulo do cilindro tem largura 2πr (r = 14 → 88);
// o setor do cone tem raio g = 60 e abre 360° · r/g = 108° para r = 18 (arco = 2π·18 ≈ 113)
export default function PlanificacoesDeSolidos() {
  const q = 22
  const cubo = [[35, 20], [35, 42], [35, 64], [35, 86], [13, 42], [57, 42]]
  const ap = [285, 30], g = 60
  const ponto = (graus: number) => [ap[0] + g * Math.cos((graus * Math.PI) / 180), ap[1] + g * Math.sin((graus * Math.PI) / 180)]
  const [s1, s2] = [ponto(36), ponto(144)]
  const estilo = { fill: cor.azulClaro, stroke: cor.azul, strokeWidth: 2 }
  return (
    <svg viewBox="0 0 340 196" className="h-auto w-full" role="img" aria-label="Três sólidos abertos e esticados no papel. O cubo vira uma cruz de 6 quadrados. O cilindro vira 2 círculos e 1 retângulo. O cone vira 1 círculo e 1 setor, que parece uma fatia de pizza larga.">
      {cubo.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={q} height={q} {...estilo} />)}
      <circle cx={169} cy={41} r={14} {...estilo} />
      <rect x={125} y={55} width={88} height={60} {...estilo} />
      <circle cx={169} cy={129} r={14} {...estilo} />
      <path d={`M${ap[0]} ${ap[1]} L${s1[0]} ${s1[1]} A${g} ${g} 0 0 1 ${s2[0]} ${s2[1]} Z`} {...estilo} />
      <circle cx={285} cy={108} r={18} {...estilo} />
      {[[46, 'Cubo', '6 quadrados', ''], [169, 'Cilindro', '2 círculos e', '1 retângulo'], [285, 'Cone', '1 círculo e', '1 setor']].map(([x, nome, l1, l2]) => (
        <g key={nome}>
          <text x={x} y={160} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>{nome}</text>
          <text x={x} y={176} fontSize={12} textAnchor="middle" fill={cor.texto}>{l1}</text>
          {l2 && <text x={x} y={191} fontSize={12} textAnchor="middle" fill={cor.texto}>{l2}</text>}
        </g>
      ))}
    </svg>
  )
}
