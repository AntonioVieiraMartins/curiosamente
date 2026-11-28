import { cor } from './pecas'

// Os quatro primeiros modelos do átomo, lado a lado
export default function ModelosAtomicosLadoALado() {
  const cy = 62
  const elet = [[-14, -10], [10, -18], [16, 8], [-8, 16], [0, -2], [-22, 8]]
  return (
    <svg viewBox="0 0 400 140" className="h-auto w-full" role="img" aria-label="Quatro modelos do átomo. Dalton: uma bola maciça. Thomson: uma esfera com elétrons espalhados dentro, como passas num pudim. Rutherford: um núcleo minúsculo no centro e elétrons longe, com muito vazio. Bohr: núcleo no centro e elétrons em camadas.">
      <circle cx={50} cy={cy} r={38} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      <circle cx={150} cy={cy} r={38} fill={cor.azulClaro} stroke={cor.azul} strokeWidth={3} />
      {elet.map(([dx, dy], i) => <circle key={i} cx={150 + dx} cy={cy + dy} r={3.5} fill={cor.coral} />)}
      <circle cx={250} cy={cy} r={38} fill="none" stroke={cor.suave} strokeWidth={2} strokeDasharray="4 3" />
      <circle cx={250} cy={cy} r={4} fill={cor.coral} />
      {[[-30, -18], [32, 10], [-6, 34]].map(([dx, dy], i) => <circle key={i} cx={250 + dx} cy={cy + dy} r={3.5} fill={cor.azul} />)}
      {[14, 26, 38].map((r) => <circle key={r} cx={350} cy={cy} r={r} fill="none" stroke={cor.suave} strokeWidth={1.4} />)}
      <circle cx={350} cy={cy} r={5} fill={cor.coral} />
      {[[14, 0], [-18, 18], [27, -27], [-30, -24]].map(([dx, dy], i) => <circle key={i} cx={350 + dx} cy={cy + dy} r={3.5} fill={cor.azul} />)}
      {[['Dalton', 'bola maciça'], ['Thomson', 'pudim de passas'], ['Rutherford', 'núcleo e vazio'], ['Bohr', 'camadas']].map(([n, s], i) => (
        <g key={n}>
          <text x={50 + i * 100} y={118} fontSize={13} fontWeight={700} textAnchor="middle" fill={cor.texto}>{n}</text>
          <text x={50 + i * 100} y={134} fontSize={12} textAnchor="middle" fill={cor.suave}>{s}</text>
        </g>
      ))}
    </svg>
  )
}
