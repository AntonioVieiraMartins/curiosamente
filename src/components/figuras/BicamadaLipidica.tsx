import { cor, Rotulo } from './pecas'

// Membrana: duas camadas de fosfolipídios com uma proteína atravessando
export default function BicamadaLipidica() {
  const xs = [30, 50, 70, 90, 110, 190, 210, 230, 250]
  return (
    <svg viewBox="0 0 400 210" className="h-auto w-full" role="img" aria-label="Membrana celular em corte: duas fileiras de fosfolipídios com as cabeças redondas voltadas para fora e as caudas para dentro, e uma proteína que atravessa a membrana formando um canal.">
      <text x={20} y={22} fontSize={12} fill={cor.suave}>Fora da célula</text>
      <text x={20} y={200} fontSize={12} fill={cor.suave}>Dentro da célula</text>
      {xs.map((x) => (
        <g key={x}>
          <line x1={x - 3} y1={68} x2={x - 3} y2={104} stroke={cor.amarelo} strokeWidth={2} />
          <line x1={x + 3} y1={68} x2={x + 3} y2={104} stroke={cor.amarelo} strokeWidth={2} />
          <circle cx={x} cy={60} r={9} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
          <line x1={x - 3} y1={106} x2={x - 3} y2={142} stroke={cor.amarelo} strokeWidth={2} />
          <line x1={x + 3} y1={106} x2={x + 3} y2={142} stroke={cor.amarelo} strokeWidth={2} />
          <circle cx={x} cy={150} r={9} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
        </g>
      ))}
      <rect x={126} y={44} width={48} height={122} rx={14} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2.5} />
      <rect x={142} y={52} width={16} height={106} rx={8} fill={cor.superficie} stroke={cor.verde} strokeWidth={1.5} />
      <Rotulo x={280} y={64} texto="Cabeças: gostam de água" ate={[278, 60, 262, 60]} ancora="start" />
      <Rotulo x={280} y={110} texto="Caudas: fogem da água" ate={[278, 106, 258, 106]} ancora="start" />
      <Rotulo x={280} y={154} texto="Cabeças" ate={[278, 150, 262, 150]} ancora="start" />
      <Rotulo x={150} y={188} texto="Proteína-canal" ate={[150, 174, 150, 166]} />
    </svg>
  )
}
