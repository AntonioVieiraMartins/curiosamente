import { cor, Rotulo } from './pecas'

// Corte de uma bactéria em forma de bastão (bacilo), com as partes citadas no texto
export default function PartesDaBacteria() {
  const ribossomos = [[100, 85], [108, 112], [125, 78], [140, 120], [175, 122], [190, 80], [201, 107]]
  const pelos = [115, 140, 165, 190]
  return (
    <svg viewBox="0 0 340 200" className="h-auto w-full" role="img" aria-label="Bactéria em corte: parede celular por fora, membrana logo abaixo, citoplasma, DNA enrolado no meio, dois plasmídeos, ribossomos espalhados, pelos curtos e um flagelo comprido.">
      {pelos.map((x) => (
        <g key={x}>
          <line x1={x} y1={60} x2={x - 2} y2={49} stroke={cor.verde} strokeWidth={1.6} />
          <line x1={x} y1={140} x2={x + 2} y2={151} stroke={cor.verde} strokeWidth={1.6} />
        </g>
      ))}
      <path d="M250 100 q 10 -10 20 0 t 20 0 t 20 0 t 20 0" fill="none" stroke={cor.verde} strokeWidth={2.2} />
      <rect x={70} y={60} width={180} height={80} rx={40} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={4} />
      <rect x={77} y={67} width={166} height={66} rx={33} fill="none" stroke={cor.azul} strokeWidth={1.4} strokeDasharray="4 2" />
      <path d="M128 98 c 6 -16 22 -10 30 0 s 24 10 30 -4 s -10 -14 -22 -4 s -30 18 -38 8" fill="none" stroke={cor.amarelo} strokeWidth={2} />
      <circle cx={214} cy={84} r={7} fill="none" stroke={cor.amarelo} strokeWidth={1.8} />
      <circle cx={222} cy={114} r={5} fill="none" stroke={cor.amarelo} strokeWidth={1.8} />
      {ribossomos.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} fill={cor.azul} />)}

      <Rotulo x={150} y={26} texto="Pelos" ate={[148, 31, 140, 47]} />
      <Rotulo x={250} y={38} texto="Plasmídeo" ate={[244, 43, 218, 78]} />
      <Rotulo x={300} y={82} texto="Flagelo" />
      <Rotulo x={64} y={62} texto="Parede" ancora="end" />
      <Rotulo x={64} y={76} texto="celular" ancora="end" ate={[66, 70, 80, 74]} />
      <Rotulo x={64} y={104} texto="Membrana" ancora="end" ate={[66, 100, 77, 100]} />
      <Rotulo x={64} y={142} texto="Citoplasma" ancora="end" ate={[66, 137, 98, 120]} />
      <Rotulo x={150} y={186} texto="DNA (nucleoide)" ate={[155, 174, 156, 106]} />
      <Rotulo x={262} y={186} texto="Ribossomos" ate={[250, 174, 203, 110]} />
    </svg>
  )
}
