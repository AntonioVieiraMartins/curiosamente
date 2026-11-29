import { cor } from './pecas'

// Esterificação: o OH do ácido e o H do álcool saem juntos como água; o resto se une e forma o éster
export default function Esterificacao() {
  return (
    <svg viewBox="0 0 340 170" className="h-auto w-full" role="img" aria-label="Esterificação. Ácido etanoico, CH3 C O O H, mais etanol, H O C H2 C H3. O grupo O H do ácido e o H do álcool, destacados em coral, saem juntos e formam uma molécula de água. O resto das duas moléculas se une e forma o etanoato de etila, um éster.">
      <text x={10} y={40} fontSize={15} fill={cor.texto}>CH₃–CO–<tspan fill={cor.coral}>OH</tspan></text>
      <text x={114} y={40} fontSize={15} fill={cor.texto}>+</text>
      <text x={130} y={40} fontSize={15} fill={cor.texto}><tspan fill={cor.coral}>H</tspan>–O–CH₂–CH₃</text>
      <text x={10} y={60} fontSize={12} fill={cor.suave}>ácido etanoico</text>
      <text x={150} y={60} fontSize={12} fill={cor.suave}>etanol</text>


      <text x={170} y={86} fontSize={20} textAnchor="middle" fill={cor.texto}>⇌</text>

      <text x={10} y={128} fontSize={15} fill={cor.texto}>CH₃–CO–O–CH₂–CH₃</text>
      <text x={168} y={128} fontSize={15} fill={cor.texto}>+</text>
      <text x={186} y={128} fontSize={15} fill={cor.coral}>H₂O</text>
      <text x={10} y={148} fontSize={12} fill={cor.suave}>etanoato de etila (éster)</text>
      <text x={186} y={148} fontSize={12} fill={cor.suave}>água</text>
    </svg>
  )
}
