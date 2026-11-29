import { cor } from './pecas'

// Gargalo de garrafa: muitos alelos de quatro cores, poucos passam pelo gargalo, a população se refaz só com eles.
const CORES = [cor.azul, cor.coral, cor.verde, cor.amarelo]
const ANTES = [0, 1, 2, 0, 3, 1, 0, 2, 1, 0, 3, 2, 0, 1, 0, 2]
const GARGALO = [0, 0, 1]
const DEPOIS = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0]

function Bolinhas({ lista, x, y }: { lista: number[]; x: number; y: number }) {
  return (
    <g>
      {lista.map((c, k) => <circle key={k} cx={x + (k % 4) * 17} cy={y + Math.floor(k / 4) * 17} r={7} fill={CORES[c]} />)}
    </g>
  )
}

export default function GargaloEFundador() {
  return (
    <svg viewBox="0 0 340 150" className="h-auto w-full" role="img" aria-label="Gargalo de garrafa em três partes. Antes: dezesseis alelos de quatro cores, azul, coral, verde e amarelo. No gargalo, uma catástrofe deixa só três: dois azuis e um coral. Depois, a população volta a crescer, mas só com azul e coral. O verde e o amarelo sumiram por acaso.">
      <text x={50} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>antes</text>
      <rect x={14} y={24} width={74} height={76} rx={12} fill={cor.superficie} stroke={cor.suave} />
      <Bolinhas lista={ANTES} x={25} y={36} />

      <path d="M 100 62 h 30" stroke={cor.texto} strokeWidth={2} />
      <polygon points="130,56 140,62 130,68" fill={cor.texto} />

      <text x={170} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>gargalo</text>
      <path d="M 146 30 L 160 50 V 74 L 146 94" fill="none" stroke={cor.texto} strokeWidth={2} />
      <path d="M 194 30 L 180 50 V 74 L 194 94" fill="none" stroke={cor.texto} strokeWidth={2} />
      {GARGALO.map((c, k) => <circle key={k} cx={170} cy={52 + k * 10} r={4.5} fill={CORES[c]} />)}

      <path d="M 202 62 h 30" stroke={cor.texto} strokeWidth={2} />
      <polygon points="232,56 242,62 232,68" fill={cor.texto} />

      <text x={290} y={16} fontSize={12} textAnchor="middle" fill={cor.texto}>depois</text>
      <rect x={252} y={24} width={74} height={76} rx={12} fill={cor.superficie} stroke={cor.suave} />
      <Bolinhas lista={DEPOIS} x={263} y={36} />

      <text x={170} y={124} fontSize={12} textAnchor="middle" fill={cor.texto}>poucos sobreviventes, sorteados ao acaso,</text>
      <text x={170} y={140} fontSize={12} textAnchor="middle" fill={cor.texto}>refazem a população: verde e amarelo sumiram</text>
    </svg>
  )
}
