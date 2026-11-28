import { cor, Rotulo } from './pecas'

// Destilação simples: aquece, o vapor passa pelo condensador e vira líquido de novo
export default function DestilacaoSimplesDesenho() {
  return (
    <svg viewBox="0 0 400 240" className="h-auto w-full" role="img" aria-label="Aparelho de destilação simples: um balão com a mistura sendo aquecido, um tubo que leva o vapor ao condensador resfriado e, na ponta, um copo que recolhe o líquido destilado.">
      <path d="M90 110 V66 L130 52" fill="none" stroke={cor.texto} strokeWidth={3} />
      <circle cx={90} cy={150} r={38} fill={cor.azulClaro} stroke={cor.texto} strokeWidth={3} />
      <rect x={80} y={100} width={20} height={20} fill={cor.superficie} stroke={cor.texto} strokeWidth={3} />
      <path d="M52 162 q38 8 76 0" fill="none" stroke={cor.azul} strokeWidth={2} />
      <path d="M72 200 q8 -16 18 -2 q10 -12 18 2 q-8 12 -18 8 q-10 4 -18 -8z" fill={cor.coral} />
      <polygon points="130,50 270,108 262,134 124,76" fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <line x1={127} y1={63} x2={266} y2={121} stroke={cor.suave} strokeWidth={2} strokeDasharray="5 4" />
      <path d="M266 121 L300 138 V156" fill="none" stroke={cor.texto} strokeWidth={3} />
      <path d="M270 158 H330 V214 Q330 220 324 220 H276 Q270 220 270 214z" fill={cor.superficie} stroke={cor.texto} strokeWidth={3} />
      <rect x={273} y={190} width={54} height={27} fill={cor.azulClaro} />
      <Rotulo x={4} y={146} texto="Mistura" ancora="start" ate={[50, 148, 54, 148]} />
      <Rotulo x={90} y={236} texto="Calor" />
      <Rotulo x={200} y={44} texto="Condensador (resfriado)" ate={[200, 50, 200, 80]} />
      <Rotulo x={170} y={116} texto="vapor" ancora="start" />
      <Rotulo x={300} y={236} texto="Destilado" />
    </svg>
  )
}
