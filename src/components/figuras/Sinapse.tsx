import { cor, Rotulo } from './pecas'

// Sinapse química: o neurotransmissor atravessa a fenda e encaixa nos receptores
export default function Sinapse() {
  return (
    <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Sinapse: à esquerda o fim do neurônio que envia, com bolsinhas de neurotransmissor. No meio, a fenda sináptica com as moléculas soltas. À direita, o neurônio que recebe, com receptores onde as moléculas se encaixam.">
      <ellipse cx={110} cy={110} rx={80} ry={56} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <ellipse cx={310} cy={110} rx={80} ry={56} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={3} />
      {[[130, 90], [145, 118], [124, 136]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={9} fill={cor.superficie} stroke={cor.amarelo} strokeWidth={2} />)}
      {[[204, 92], [212, 110], [203, 126]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={3.5} fill={cor.coral} />)}
      {[92, 108, 124].map((y) => <rect key={y} x={224} y={y} width={8} height={11} rx={3} fill={cor.coral} />)}
      <Rotulo x={110} y={20} texto="Neurônio que envia" />
      <Rotulo x={310} y={20} texto="Neurônio que recebe" />
      <Rotulo x={200} y={54} texto="Neurotransmissor" ate={[204, 60, 206, 86]} />
      <Rotulo x={110} y={204} texto="Bolsinhas" ate={[116, 190, 132, 142]} />
      <Rotulo x={200} y={204} texto="Fenda" ate={[200, 190, 200, 134]} />
      <Rotulo x={310} y={204} texto="Receptores" ate={[300, 190, 234, 126]} />
    </svg>
  )
}
