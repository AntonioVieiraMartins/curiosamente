import { cor } from './pecas'

// O trabalho é a área sob o gráfico força × deslocamento: retângulo para força constante, triângulo para a mola
function Eixos({ dx }: { dx: number }) {
  return (
    <g>
      <line x1={dx + 40} y1={150} x2={dx + 155} y2={150} stroke={cor.texto} strokeWidth={1.5} />
      <line x1={dx + 40} y1={150} x2={dx + 40} y2={30} stroke={cor.texto} strokeWidth={1.5} />
      <text x={dx + 44} y={26} fontSize={12} fill={cor.suave}>força</text>    </g>
  )
}

export default function TrabalhoComoArea() {
  return (
    <svg viewBox="0 0 340 192" className="h-auto w-full" role="img" aria-label="Dois gráficos de força por deslocamento. No primeiro, a força é constante e a área embaixo da linha é um retângulo, de área F vezes d. No segundo, a força da mola cresce em linha reta desde zero até k vezes x, e a área embaixo é um triângulo, de área meio vezes k vezes x ao quadrado.">
      <Eixos dx={0} />
      <rect x={40} y={90} width={90} height={60} fill={cor.azulClaro} />
      <line x1={40} y1={90} x2={130} y2={90} stroke={cor.azul} strokeWidth={3} />
      <line x1={130} y1={90} x2={130} y2={150} stroke={cor.azul} strokeWidth={1} strokeDasharray="3 3" />
      <text x={34} y={94} fontSize={12} textAnchor="end" fill={cor.texto}>F</text>
      <text x={130} y={166} fontSize={12} textAnchor="middle" fill={cor.texto}>d</text>
      <text x={85} y={124} fontSize={12} textAnchor="middle" fill={cor.texto}>F · d</text>
      <text x={95} y={186} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.azul}>força constante</text>

      <Eixos dx={180} />
      <polygon points="220,150 310,150 310,60" fill={cor.verdeClaro} />
      <line x1={220} y1={150} x2={310} y2={60} stroke={cor.coral} strokeWidth={3} />
      <line x1={220} y1={60} x2={310} y2={60} stroke={cor.suave} strokeWidth={1} strokeDasharray="3 3" />
      <text x={214} y={64} fontSize={12} textAnchor="end" fill={cor.texto}>k·x</text>
      <text x={310} y={166} fontSize={12} textAnchor="middle" fill={cor.texto}>x</text>
      <text x={282} y={140} fontSize={12} textAnchor="middle" fill={cor.texto}>½·k·x²</text>
      <text x={275} y={186} fontSize={12} fontWeight={600} textAnchor="middle" fill={cor.coral}>mola: F = k · x</text>
    </svg>
  )
}
