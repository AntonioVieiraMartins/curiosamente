import { cor } from './pecas'

// Molécula de água: forma de V e cargas parciais
export default function MoleculaDeAgua() {
  return (
    <svg viewBox="0 0 400 220" className="h-auto w-full" role="img" aria-label="Molécula de água em forma de V: um átomo de oxigênio no alto, maior, com carga parcial negativa, e dois átomos de hidrogênio embaixo, com carga parcial positiva, formando um ângulo de cerca de 104,5 graus.">
      <line x1={140} y1={80} x2={91} y2={118} stroke={cor.texto} strokeWidth={4} />
      <line x1={140} y1={80} x2={189} y2={118} stroke={cor.texto} strokeWidth={4} />
      <circle cx={140} cy={80} r={30} fill={cor.coral} fillOpacity={0.25} stroke={cor.coral} strokeWidth={3} />
      <circle cx={91} cy={118} r={17} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <circle cx={189} cy={118} r={17} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <text x={140} y={85} fontSize={14} fontWeight={700} textAnchor="middle" fill={cor.texto}>O</text>
      <text x={91} y={123} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>H</text>
      <text x={189} y={123} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>H</text>
      <path d="M118 104 a22 22 0 0 0 44 0" fill="none" stroke={cor.suave} strokeWidth={1.5} transform="translate(0 -4)" />
      <text x={140} y={152} fontSize={12} textAnchor="middle" fill={cor.suave}>≈ 104,5°</text>
      <text x={140} y={36} fontSize={14} textAnchor="middle" fill={cor.coral}>δ−</text>
      <text x={62} y={150} fontSize={14} textAnchor="middle" fill={cor.azul}>δ+</text>
      <text x={218} y={150} fontSize={14} textAnchor="middle" fill={cor.azul}>δ+</text>
      <text x={250} y={72} fontSize={12} fill={cor.texto}>Oxigênio puxa os elétrons:</text>
      <text x={250} y={88} fontSize={12} fill={cor.texto}>lado do O fica negativo (δ−)</text>
      <text x={250} y={118} fontSize={12} fill={cor.texto}>Lado dos H fica</text>
      <text x={250} y={134} fontSize={12} fill={cor.texto}>positivo (δ+)</text>
      <text x={250} y={170} fontSize={12} fill={cor.suave}>Por ser torta, a molécula é polar</text>
    </svg>
  )
}
