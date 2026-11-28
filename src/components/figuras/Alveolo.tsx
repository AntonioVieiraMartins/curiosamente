import { cor, Rotulo, Seta } from './pecas'

// Troca de gases em um alvéolo, cercado por um capilar
export default function Alveolo() {
  return (
    <svg viewBox="0 0 400 240" className="h-auto w-full" role="img" aria-label="Um alvéolo redondo cercado por um capilar sanguíneo. O oxigênio passa do ar do alvéolo para o sangue. O gás carbônico passa do sangue para o ar do alvéolo.">
      <circle cx={200} cy={100} r={52} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <circle cx={200} cy={100} r={62} fill="none" stroke={cor.coral} strokeWidth={10} />
      <text x={200} y={105} fontSize={12} textAnchor="middle" fill={cor.texto}>Alvéolo</text>
      <Seta x1={236} y1={92} x2={282} y2={92} c={cor.azul} />
      <text x={290} y={96} fontSize={12} fill={cor.texto}>O₂ para o sangue</text>
      <Seta x1={118} y1={118} x2={164} y2={118} c={cor.coral} />
      <text x={110} y={122} fontSize={12} textAnchor="end" fill={cor.texto}>CO₂ para o ar</text>
      <Rotulo x={200} y={20} texto="Capilar (vaso fino)" ate={[200, 25, 200, 33]} />
      <text x={200} y={200} fontSize={12} textAnchor="middle" fill={cor.suave}>A parede é finíssima: os gases passam por difusão</text>
    </svg>
  )
}
