import { cor } from './pecas'

// As três posições de uma reta em relação a um plano: contida, paralela e secante (furando o plano num ponto)
function Plano({ x }: { x: number }) {
  return <polygon points={`${x + 4},${130} ${x + 84},${130} ${x + 108},${88} ${x + 28},${88}`} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
}

export default function RetaEPlano() {
  return (
    <svg viewBox="0 0 340 170" className="h-auto w-full" role="img" aria-label="Três quadros com um plano azul e uma reta coral. No primeiro, a reta está deitada dentro do plano: contida. No segundo, a reta passa acima do plano, sem tocá-lo: paralela. No terceiro, a reta atravessa o plano num único ponto: secante, ou concorrente.">
      <Plano x={0} />
      <line x1={14} y1={122} x2={100} y2={96} stroke={cor.coral} strokeWidth={2.5} />
      <text x={56} y={156} fontSize={12} textAnchor="middle" fill={cor.texto}>contida</text>

      <Plano x={115} />
      <line x1={129} y1={62} x2={215} y2={36} stroke={cor.coral} strokeWidth={2.5} />
      <line x1={172} y1={50} x2={172} y2={110} stroke={cor.suave} strokeWidth={1} strokeDasharray="3 3" />
      <text x={171} y={156} fontSize={12} textAnchor="middle" fill={cor.texto}>paralela</text>

      <Plano x={230} />
      <line x1={286} y1={20} x2={286} y2={109} stroke={cor.coral} strokeWidth={2.5} />
      <line x1={286} y1={109} x2={286} y2={160} stroke={cor.coral} strokeWidth={2.5} strokeDasharray="4 3" />
      <circle cx={286} cy={109} r={4} fill={cor.texto} />
      <text x={278} y={30} fontSize={12} textAnchor="end" fill={cor.texto}>secante</text>
    </svg>
  )
}
