import { cor } from './pecas'

// Eratóstenes: o Sol a pino em Siena e uma sombra de 7,2° em Alexandria. Como os raios chegam paralelos,
// o mesmo ângulo aparece no centro da Terra. No desenho o ângulo está exagerado (25°) para dar para ver.
export default function EratostenesMedeATerra() {
  const cx = 110, cy = 125, R = 80, f = (25 * Math.PI) / 180
  const siena = [cx, cy - R]
  const alex = [cx - R * Math.sin(f), cy - R * Math.cos(f)]
  const haste = [alex[0] - 22 * Math.sin(f), alex[1] - 22 * Math.cos(f)]
  const raios = [haste[0], cx, 150, 172]
  const solo = (x: number) => cy - Math.sqrt(R * R - (x - cx) ** 2)
  return (
    <svg viewBox="0 0 320 218" className="h-auto w-full" role="img" aria-label="A Terra vista de lado, com os raios do Sol chegando paralelos, de cima. Em Siena o Sol está a pino e não há sombra. Em Alexandria, uma vareta faz sombra, com 7,2 graus entre a vareta e o raio de Sol. Duas linhas tracejadas do centro da Terra até as cidades formam o mesmo ângulo de 7,2 graus, e o arco entre as cidades mede 800 km.">
      <circle cx={cx} cy={cy} r={R} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={2} />
      {raios.map((x) => <line key={x} x1={x} y1={4} x2={x} y2={x === haste[0] ? haste[1] : solo(x)} stroke={cor.amarelo} strokeWidth={2} />)}
      <line x1={cx} y1={cy} x2={siena[0]} y2={siena[1]} stroke={cor.suave} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={alex[0]} y2={alex[1]} stroke={cor.suave} strokeWidth={1.5} strokeDasharray="4 3" />
      <path d={`M${cx} ${cy - 26} A26 26 0 0 0 ${cx - 26 * Math.sin(f)} ${cy - 26 * Math.cos(f)}`} fill="none" stroke={cor.coral} strokeWidth={2} />
      <text x={cx + 6} y={cy - 12} fontSize={12} fill={cor.coral}>7,2°</text>
      <line x1={alex[0]} y1={alex[1]} x2={haste[0]} y2={haste[1]} stroke={cor.texto} strokeWidth={3} />
      <text x={haste[0] - 4} y={16} fontSize={12} textAnchor="end" fill={cor.coral}>7,2°</text>
      <path d={`M${siena[0]} ${siena[1]} A${R} ${R} 0 0 0 ${alex[0]} ${alex[1]}`} fill="none" stroke={cor.coral} strokeWidth={4} />
      <text x={cx + 6} y={siena[1] + 24} fontSize={12} fill={cor.coral}>arco: 800 km</text>
      <text x={cx + 6} y={siena[1] - 6} fontSize={12} fill={cor.texto}>Siena</text>
      <text x={alex[0] - 14} y={alex[1] + 14} fontSize={12} textAnchor="end" fill={cor.texto}>Alexandria</text>
      <text x={200} y={60} fontSize={12} fill={cor.texto}>Siena: Sol a pino,</text>
      <text x={200} y={75} fontSize={12} fill={cor.texto}>sem sombra</text>
      <text x={200} y={102} fontSize={12} fill={cor.texto}>Alexandria: sombra</text>
      <text x={200} y={117} fontSize={12} fill={cor.texto}>de 7,2°</text>
      <text x={200} y={144} fontSize={12} fill={cor.texto}>o mesmo ângulo</text>
      <text x={200} y={159} fontSize={12} fill={cor.texto}>aparece no centro</text>
      <text x={160} y={214} fontSize={12} textAnchor="middle" fill={cor.suave}>(ângulos exagerados no desenho)</text>
    </svg>
  )
}
