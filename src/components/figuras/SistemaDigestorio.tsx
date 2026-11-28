import { cor, Rotulo } from './pecas'

// O caminho do alimento, da boca ao ânus (esquema, fora de escala)
export default function SistemaDigestorio() {
  return (
    <svg viewBox="0 0 400 270" className="h-auto w-full" role="img" aria-label="Esquema do tubo digestório em ordem: boca, esôfago, estômago, intestino delgado enrolado no meio e intestino grosso em volta.">
      <path d="M64 240 V132 H136 V240" fill="none" stroke={cor.verde} strokeWidth={12} strokeLinejoin="round" />
      <path d="M96 146 H126 V160 H72 V174 H128 V188 H72 V202 H128 V216 H100" fill="none" stroke={cor.azul} strokeWidth={6} strokeLinejoin="round" />
      <path d="M80 66 q-14 20 6 40 q24 14 44 -6 q10 -18 -14 -22 q-12 -4 -14 -14z" fill={cor.superficie} stroke={cor.coral} strokeWidth={3} />
      <line x1={100} y1={36} x2={100} y2={68} stroke={cor.suave} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={100} cy={22} rx={28} ry={14} fill={cor.superficie} stroke={cor.coral} strokeWidth={3} />
      <Rotulo x={172} y={26} texto="Boca: mastiga e mistura com saliva" ancora="start" ate={[130, 22, 170, 22]} />
      <Rotulo x={172} y={56} texto="Esôfago: empurra o bolo" ancora="start" ate={[108, 52, 170, 52]} />
      <Rotulo x={172} y={96} texto="Estômago: ácido e pepsina" ancora="start" ate={[138, 92, 170, 92]} />
      <Rotulo x={172} y={180} texto="Intestino delgado: absorve" ancora="start" ate={[130, 176, 170, 176]} />
      <Rotulo x={172} y={226} texto="Intestino grosso: água e fezes" ancora="start" ate={[144, 222, 170, 222]} />
    </svg>
  )
}
