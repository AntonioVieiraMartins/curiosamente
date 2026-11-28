import { cor } from './pecas'

// HCl é molecular e se quebra em íons na água (ionização). NaOH já é feito de íons, que só se separam (dissociação).
function Ion({ x, y, texto, positivo }: { x: number; y: number; texto: string; positivo: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} fill={cor.superficie} stroke={positivo ? cor.azul : cor.coral} strokeWidth={2} />
      <text x={x} y={y + 4} fontSize={12} textAnchor="middle" fill={cor.texto}>{texto}</text>
    </g>
  )
}
function Bequer({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 65 V145 Q${x} 155 ${x + 10} 155 H${x + 110} Q${x + 120} 155 ${x + 120} 145 V65 Z`} fill={cor.azulClaro} />
      <path d={`M${x} 45 V145 Q${x} 155 ${x + 10} 155 H${x + 110} Q${x + 120} 155 ${x + 120} 145 V45`} fill="none" stroke={cor.suave} strokeWidth={2} />
    </g>
  )
}

export default function IonizacaoEDissociacao() {
  return (
    <svg viewBox="0 0 340 165" className="h-auto w-full" role="img" aria-label="Dois copos com água. No primeiro, o HCl se quebrou em íons H mais e Cl menos: é a ionização. No segundo, o NaOH, que já era feito de íons, teve os íons Na mais e OH menos separados: é a dissociação.">
      <text x={85} y={16} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>HCl: ionização</text>
      <text x={85} y={32} fontSize={12} textAnchor="middle" fill={cor.suave}>forma íons na água</text>
      <Bequer x={25} />
      <Ion x={55} y={95} texto="H⁺" positivo /><Ion x={98} y={88} texto="Cl⁻" positivo={false} />
      <Ion x={112} y={128} texto="H⁺" positivo /><Ion x={62} y={133} texto="Cl⁻" positivo={false} />

      <text x={255} y={16} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>NaOH: dissociação</text>
      <text x={255} y={32} fontSize={12} textAnchor="middle" fill={cor.suave}>os íons se separam</text>
      <Bequer x={195} />
      <Ion x={225} y={95} texto="Na⁺" positivo /><Ion x={268} y={88} texto="OH⁻" positivo={false} />
      <Ion x={282} y={128} texto="Na⁺" positivo /><Ion x={232} y={133} texto="OH⁻" positivo={false} />
    </svg>
  )
}
