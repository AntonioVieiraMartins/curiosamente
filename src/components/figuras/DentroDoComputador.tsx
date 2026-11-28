import { cor } from './pecas'

// Dentro do gabinete de um computador de mesa: placa-mãe com CPU, pentes de RAM, SSD e placa de vídeo, e a fonte
export default function DentroDoComputador() {
  return (
    <svg viewBox="0 0 340 230" className="h-auto w-full" role="img" aria-label="O interior de um computador de mesa. Uma placa-mãe grande, onde se encaixam a CPU, dois pentes de memória RAM, um SSD e a placa de vídeo. Embaixo, separada, a fonte de energia.">
      <rect x={8} y={8} width={222} height={214} rx={8} fill="none" stroke={cor.suave} strokeWidth={1.5} strokeDasharray="5 4" />
      <rect x={20} y={20} width={196} height={150} rx={6} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <rect x={45} y={40} width={55} height={55} rx={4} fill={cor.superficie} stroke={cor.azul} strokeWidth={2.5} />
      <text x={72} y={72} fontSize={13} fontWeight={600} textAnchor="middle" fill={cor.texto}>CPU</text>
      <rect x={120} y={30} width={8} height={80} rx={2} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <rect x={132} y={30} width={8} height={80} rx={2} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={1.5} />
      <rect x={45} y={108} width={70} height={14} rx={3} fill={cor.superficie} stroke={cor.amarelo} strokeWidth={2} />
      <rect x={30} y={130} width={150} height={24} rx={4} fill={cor.superficie} stroke={cor.coral} strokeWidth={2} />
      <text x={105} y={146} fontSize={12} textAnchor="middle" fill={cor.texto}>GPU (placa de vídeo)</text>
      <text x={30} y={165} fontSize={12} fill={cor.verde}>placa-mãe</text>
      <rect x={20} y={180} width={80} height={34} rx={4} fill={cor.superficie} stroke={cor.suave} strokeWidth={2} />
      <text x={60} y={201} fontSize={12} textAnchor="middle" fill={cor.texto}>fonte</text>
      <line x1={140} y1={70} x2={236} y2={70} stroke={cor.suave} strokeWidth={1} />
      <text x={240} y={74} fontSize={12} fill={cor.texto}>memória RAM</text>
      <line x1={115} y1={115} x2={236} y2={115} stroke={cor.suave} strokeWidth={1} />
      <text x={240} y={119} fontSize={12} fill={cor.texto}>SSD (o disco)</text>
    </svg>
  )
}
