import { cor, Rotulo, Seta } from './pecas'

// Mesma célula em três meios: pouco sal fora (incha), igual (normal) e muito sal fora (murcha)
export default function OsmoseCelulas() {
  return (
    <svg viewBox="0 0 400 200" className="h-auto w-full" role="img" aria-label="Três células. À esquerda, em meio com pouco sal, a água entra e a célula incha. No meio, com a mesma concentração de sal, a célula fica do mesmo tamanho. À direita, em meio com muito sal, a água sai e a célula murcha.">
      <g>
        <circle cx={66} cy={80} r={46} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
        <Seta x1={66} y1={8} x2={66} y2={28} c={cor.coral} />
        <Rotulo x={66} y={160} texto="Pouco sal fora" />
        <Rotulo x={66} y={178} texto="Água entra: incha" />
      </g>
      <g>
        <circle cx={200} cy={80} r={36} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
        <Rotulo x={200} y={160} texto="Mesmo sal fora" />
        <Rotulo x={200} y={178} texto="Fica igual" />
      </g>
      <g>
        <path d="M334 48 q-30 12 -24 32 q-10 22 24 36 q36 -10 26 -34 q8 -22 -26 -34z" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
        <Seta x1={334} y1={36} x2={334} y2={10} c={cor.coral} />
        <Rotulo x={334} y={160} texto="Muito sal fora" />
        <Rotulo x={334} y={178} texto="Água sai: murcha" />
      </g>
    </svg>
  )
}
