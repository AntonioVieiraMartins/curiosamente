import { cor, Rotulo } from './pecas'

// Célula eucarionte em corte: animal (sem parede) ou vegetal (parede, vacúolo grande, cloroplastos)
export default function CelulaEucarionte({ vegetal = false }: { vegetal?: boolean }) {
  if (vegetal) {
    return (
      <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Célula vegetal em corte: parede celular retangular por fora, membrana logo abaixo, vacúolo grande no centro, núcleo, cloroplastos verdes e mitocôndria.">
        <rect x={100} y={35} width={200} height={180} rx={14} fill={cor.superficie} stroke={cor.verde} strokeWidth={6} />
        <rect x={107} y={42} width={186} height={166} rx={10} fill="none" stroke={cor.azul} strokeWidth={2} />
        <ellipse cx={205} cy={125} rx={52} ry={55} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
        <circle cx={135} cy={78} r={20} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
        <circle cx={135} cy={78} r={6} fill={cor.verde} />
        {[[268, 75], [272, 170]].map(([x, y]) => (
          <g key={y}>
            <ellipse cx={x} cy={y} rx={16} ry={10} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
            <line x1={x - 8} y1={y} x2={x + 8} y2={y} stroke={cor.verde} strokeWidth={2} strokeDasharray="3 2" />
          </g>
        ))}
        <ellipse cx={130} cy={170} rx={14} ry={8} fill={cor.superficie} stroke={cor.coral} strokeWidth={2} />
        <path d="M121 170 q4 -5 8 0 t8 0" fill="none" stroke={cor.coral} strokeWidth={1.4} />
        <Rotulo x={94} y={70} texto="Núcleo" ancora="end" ate={[96, 66, 115, 74]} />
        <Rotulo x={94} y={176} texto="Mitocôndria" ancora="end" ate={[96, 172, 114, 171]} />
        <Rotulo x={94} y={124} texto="Parede celular" ancora="end" ate={[96, 120, 101, 120]} />
        <Rotulo x={312} y={125} texto="Vacúolo" ate={[310, 121, 257, 121]} ancora="start" />
        <Rotulo x={312} y={80} texto="Cloroplasto" ate={[310, 76, 284, 75]} ancora="start" />
        <Rotulo x={312} y={176} texto="Cloroplasto" ate={[310, 172, 288, 171]} ancora="start" />
        <Rotulo x={312} y={228} texto="Membrana" ate={[310, 224, 292, 207]} ancora="start" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 400 250" className="h-auto w-full" role="img" aria-label="Célula animal em corte: membrana redonda por fora, núcleo com nucléolo, mitocôndria, complexo de Golgi, retículo endoplasmático, ribossomos e lisossomo.">
      <ellipse cx={200} cy={125} rx={108} ry={88} fill={cor.superficie} stroke={cor.azul} strokeWidth={3} />
      <circle cx={185} cy={118} r={30} fill={cor.verdeClaro} stroke={cor.verde} strokeWidth={2} />
      <circle cx={185} cy={118} r={8} fill={cor.verde} />
      <g transform="rotate(-25 255 92)">
        <ellipse cx={255} cy={92} rx={19} ry={10} fill={cor.superficie} stroke={cor.coral} strokeWidth={2} />
        <path d="M241 92 q4 -6 8 0 t8 0 t8 0" fill="none" stroke={cor.coral} strokeWidth={1.4} />
      </g>
      {[148, 156, 164].map((y, i) => (
        <path key={y} d={`M${234 + i * 2} ${y} q16 -8 32 0`} fill="none" stroke={cor.amarelo} strokeWidth={2.4} />
      ))}
      <path d="M135 150 q10 -8 20 0 t20 0 t20 0 M135 160 q10 -8 20 0 t20 0 t20 0" fill="none" stroke={cor.azul} strokeWidth={1.8} />
      {[[228, 124], [237, 132], [226, 138]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.6} fill={cor.azul} />)}
      <circle cx={140} cy={85} r={8} fill={cor.coral} />
      <Rotulo x={92} y={122} texto="Núcleo" ancora="end" ate={[94, 118, 155, 118]} />
      <Rotulo x={92} y={72} texto="Lisossomo" ancora="end" ate={[94, 70, 133, 82]} />
      <Rotulo x={92} y={178} texto="Retículo" ancora="end" ate={[94, 174, 140, 160]} />
      <Rotulo x={312} y={68} texto="Mitocôndria" ancora="start" ate={[310, 64, 266, 86]} />
      <Rotulo x={312} y={124} texto="Ribossomos" ancora="start" ate={[310, 120, 240, 126]} />
      <Rotulo x={312} y={176} texto="Golgi" ancora="start" ate={[310, 172, 268, 160]} />
      <Rotulo x={200} y={20} texto="Membrana" ate={[200, 24, 200, 37]} />
      <Rotulo x={200} y={240} texto="Citoplasma" ate={[200, 227, 200, 190]} />
    </svg>
  )
}
